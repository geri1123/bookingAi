import { Injectable, Logger } from "@nestjs/common";
import { AppConfigService } from "../../../config/config.service";
import { CommunicationChannel, ConversationRepository } from "../domain/repositories/conversation.repository";
import { AiSettingsRepository } from "../domain/repositories/ai-settings.repository";
import { BookingIntentRepository } from "../domain/repositories/booking-intent.repository";
import { CoreServiceClient } from "../infrastructure/http/core-service.client";
import { BillingServiceClient } from "../infrastructure/http/billing-service.client";
import {
  AnthropicClient,
  AnthropicContentBlock,
  AnthropicMessage,
  AnthropicTextBlock,
  AnthropicToolResultContent,
} from "../infrastructure/http/anthropic.client";
import { GeminiClient } from "../infrastructure/http/gemini.client";
import { resolveToolsForBusiness } from "./tools";
import { DistributedLockService } from "../../../infrastructure/redis/distributed-lock.service";
import { ProcessedMessageStore } from "../../../infrastructure/redis/processed-message.store";
import { SystemPromptBuilderService } from "./services/system-prompt-builder.service";
import { ToolExecutorService } from "./services/tool-executor.service";

export interface HandleIncomingMessageInput {
  businessId: string;
  customerExternalId: string; // nr. telefoni per WhatsApp; PSID/IGSID per Messenger/Instagram
  channel: CommunicationChannel;
  text: string;
  messageId?: string; // per idempotency (vjen nga communication-service)
}

export interface HandleIncomingMessageOutput {
  replyText: string;
}

const MAX_TOOL_ROUNDS = 4;

// Kur mbarojne rundet me vegla, Claude pyetet edhe nje here PA vegla qe te pergjigjet
// vete klientit, ne gjuhen e klientit (sipas system prompt-it).
const FINAL_ROUND_INSTRUCTION =
  "[Shenim i sistemit, jo nga klienti] Nuk mund te perdoresh me vegla per kete mesazh. " +
  "Pergjigju klientit tani, shkurt, NE GJUHEN E KLIENTIT, me ate qe di deri tani. " +
  "Nese kerkesa (p.sh. rezervimi) nuk u perfundua, thuaj sinqerisht qe dikush nga ekipi do ta kontaktoje se shpejti. " +
  "Mos thuaj qe po kontrollon ose po pret dicka.";

// Perdoret vetem nese edhe pergjigja e fundit del bosh. Zgjidhet sipas gjuhes se biznesit.
const FALLBACK_REPLIES: Record<string, string> = {
  sq: "Më fal, po më duhet pak më shumë kohë për këtë kërkesë. Dikush nga ekipi do t'ju kontaktojë shpejt.",
  en: "Sorry, I need a bit more time for this request. Someone from our team will contact you shortly.",
  it: "Mi scusi, ho bisogno di un po' più di tempo per questa richiesta. Qualcuno del nostro team la contatterà a breve.",
  de: "Entschuldigung, ich brauche für diese Anfrage etwas mehr Zeit. Jemand aus unserem Team meldet sich in Kürze bei Ihnen.",
  fr: "Désolé, j'ai besoin d'un peu plus de temps pour cette demande. Un membre de notre équipe vous contactera rapidement.",
  el: "Συγγνώμη, χρειάζομαι λίγο περισσότερο χρόνο για αυτό το αίτημα. Κάποιος από την ομάδα μας θα επικοινωνήσει σύντομα μαζί σας.",
};

@Injectable()
export class HandleIncomingMessageUseCase {
  private readonly logger = new Logger(HandleIncomingMessageUseCase.name);

  constructor(
    private readonly conversationRepo: ConversationRepository,
    private readonly aiSettingsRepo: AiSettingsRepository,
    private readonly bookingIntentRepo: BookingIntentRepository,
    private readonly coreServiceClient: CoreServiceClient,
    private readonly billingServiceClient: BillingServiceClient,
    private readonly anthropicClient: AnthropicClient,
    private readonly appConfig: AppConfigService,
    private readonly lockService: DistributedLockService,
    private readonly systemPromptBuilder: SystemPromptBuilderService,
    private readonly toolExecutor: ToolExecutorService,
    private readonly processedMessages: ProcessedMessageStore,
  ) {}

  async execute(input: HandleIncomingMessageInput): Promise<HandleIncomingMessageOutput> {
    const lockKey = `conversation:${input.businessId}:${input.channel}:${input.customerExternalId}`;
    return this.lockService.withLock(lockKey, async () => {
      // Brenda lock-ut: dy kopje te te njejtit mesazh s'mund ta kalojne kete kontroll njekohesisht.
      if (input.messageId) {
        const cached = await this.processedMessages.getReply(input.businessId, input.messageId);
        if (cached !== null) {
          this.logger.log(`Mesazhi ${input.messageId} eshte perpunuar tashme - kthehet pergjigjja e ruajtur.`);
          return { replyText: cached };
        }
      }

      const result = await this.handleLocked(input);

      if (input.messageId) {
        await this.processedMessages.saveReply(input.businessId, input.messageId, result.replyText);
      }
      return result;
    });
  }

  private async handleLocked(input: HandleIncomingMessageInput): Promise<HandleIncomingMessageOutput> {
    const conversation = await this.conversationRepo.findOrCreate(
      input.businessId,
      input.customerExternalId,
      input.channel,
    );

    if (conversation.handedOff) {
      return { replyText: "" };
    }

    const settings = await this.aiSettingsRepo.findByBusinessId(input.businessId);
    if (settings && !settings.isEnabled) {
      return { replyText: "" };
    }

    const usage = await this.billingServiceClient.consumeMessageSafe(input.businessId);
    if (!usage.allowed) {
      this.logger.warn(
        `Limiti i mesazheve u arrit per biznesin ${input.businessId} (${usage.messageCount}/${usage.messageLimit}).`,
      );
      return { replyText: "" };
    }

    const business = await this.coreServiceClient.getBusinessInfo(input.businessId);
    const services = await this.coreServiceClient.getServices(input.businessId);

    const nowIso = new Date().toISOString();
    await this.conversationRepo.appendMessages(conversation.id, [
      { role: "user", content: input.text, at: nowIso },
    ]);

    const history = [...conversation.messages, { role: "user" as const, content: input.text, at: nowIso }].slice(
      -this.appConfig.maxContextMessages,
    );

    const messages: AnthropicMessage[] = history.map((m) => ({ role: m.role, content: m.content }));

  const systemPrompt = this.systemPromptBuilder.build(
  business,
  settings?.systemPrompt,
  conversation.channel,
  services,
);
    const tools = resolveToolsForBusiness(business);

    const fallbackLanguage = business.language ?? this.appConfig.defaultLanguage;
    const replyText = await this.runConversationLoop(
      messages,
      systemPrompt,
      tools,
      input,
      conversation.id,
      fallbackLanguage,
    );

    await this.conversationRepo.appendMessages(conversation.id, [
      { role: "assistant", content: replyText, at: new Date().toISOString() },
    ]);

    return { replyText };
  }

  private async runConversationLoop(
    messages: AnthropicMessage[],
    systemPrompt: string,
    tools: ReturnType<typeof resolveToolsForBusiness>,
    input: HandleIncomingMessageInput,
    conversationId: string,
    fallbackLanguage: string,
  ): Promise<string> {
    // Rundet 0..MAX_TOOL_ROUNDS-1 lejojne vegla; rundi i fundit (MAX_TOOL_ROUNDS) eshte pa vegla.
    for (let round = 0; round <= MAX_TOOL_ROUNDS; round++) {
      const isFinalRound = round === MAX_TOOL_ROUNDS;

      if (isFinalRound) {
        this.logger.warn(`U arrit limiti i rundeve te tool-use per bisedën ${conversationId}; pergjigje pa vegla.`);
        this.appendFinalRoundInstruction(messages);
      }

      const response = await this.anthropicClient.createMessage({
        system: systemPrompt,
        messages,
        tools,
        toolChoice: isFinalRound ? "none" : "auto",
      });

      const toolUseBlocks = response.content.filter((b) => b.type === "tool_use");

      if (toolUseBlocks.length === 0 || isFinalRound) {
        const text = this.extractText(response.content);
        if (text) return text;
        break;
      }

      messages.push({ role: "assistant", content: response.content });

      const toolResults: AnthropicToolResultContent[] = [];
      for (const block of toolUseBlocks) {
        if (block.type !== "tool_use") continue;
        const resultText = await this.toolExecutor.execute(block.name, block.input, input, conversationId);
        toolResults.push({ type: "tool_result", tool_use_id: block.id, content: resultText });
      }

      messages.push({ role: "user", content: toolResults });
    }

    return this.fallbackReply(fallbackLanguage);
  }

  // Shton udhezimin e rundit te fundit ne mesazhin e fundit (ai me rezultatet e veglave).
  private appendFinalRoundInstruction(messages: AnthropicMessage[]): void {
    const last = messages[messages.length - 1];
    if (last?.role === "user" && Array.isArray(last.content)) {
      (last.content as (AnthropicToolResultContent | AnthropicTextBlock)[]).push({
        type: "text",
        text: FINAL_ROUND_INSTRUCTION,
      });
    } else {
      messages.push({ role: "user", content: FINAL_ROUND_INSTRUCTION });
    }
  }

  private fallbackReply(language: string): string {
    const code = (language || "").toLowerCase().slice(0, 2);
    return FALLBACK_REPLIES[code] ?? FALLBACK_REPLIES.en;
  }

  private extractText(content: AnthropicContentBlock[]): string {
    return content
      .filter((b) => b.type === "text")
      .map((b) => (b.type === "text" ? b.text : ""))
      .join("\n")
      .trim();
  }
}