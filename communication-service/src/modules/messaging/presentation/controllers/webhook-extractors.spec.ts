import { extractWhatsappMessages } from "./whatsapp-webhook.controller";
import { extractMetaMessagingMessages } from "./meta-messaging-webhook.controller";

describe("extractWhatsappMessages", () => {
  it("merr vetem mesazhet me tekst dhe ndert celesin e deduplikimit nga wamid", () => {
    const drafts = extractWhatsappMessages({
      object: "whatsapp_business_account",
      entry: [{
        id: "waba",
        changes: [{
          field: "messages",
          value: {
            metadata: { phone_number_id: "pn-1" },
            messages: [
              { id: "wamid.A", from: "355691", type: "text", text: { body: "Hi" } },
              { id: "wamid.B", from: "355691", type: "image" },
            ],
          },
        }],
      }],
    });
    expect(drafts).toEqual([
      { channel: "WHATSAPP", dedupKey: "WHATSAPP:wamid.A", providerId: "wamid.A", receivingAccountId: "pn-1", senderExternalId: "355691", text: "Hi" },
    ]);
  });

  it("injoron payload-e qe s'jane te WhatsApp", () => {
    expect(extractWhatsappMessages({ object: "page" })).toEqual([]);
  });
});

describe("extractMetaMessagingMessages", () => {
  const event = (overrides: Record<string, unknown> = {}) => ({
    sender: { id: "psid-1" },
    recipient: { id: "page-1" },
    timestamp: 1761150000000,
    message: { mid: "m_1", text: "Pershendetje" },
    ...overrides,
  });

  it("Instagram/Messenger: celesi nga mid; echo-t injorohen", () => {
    const drafts = extractMetaMessagingMessages({
      object: "instagram",
      entry: [{ id: "ig", messaging: [event(), event({ message: { mid: "m_2", text: "echo", is_echo: true } })] }],
    });
    expect(drafts).toHaveLength(1);
    expect(drafts[0]).toMatchObject({ channel: "INSTAGRAM", dedupKey: "INSTAGRAM:m_1", providerId: "m_1" });
  });

  it("pa mid: celes i qendrueshem nga sender+recipient+timestamp+teksti", () => {
    const onMissing = jest.fn();
    const payload = { object: "page" as const, entry: [{ id: "p", messaging: [event({ message: { text: "pa mid" } })] }] };
    const a = extractMetaMessagingMessages(payload, onMissing);
    const b = extractMetaMessagingMessages(payload, onMissing);
    const other = extractMetaMessagingMessages({ object: "page", entry: [{ id: "p", messaging: [event({ message: { text: "tjeter" } })] }] });

    expect(a[0].dedupKey).toMatch(/^MESSENGER:nomid:[0-9a-f]{64}$/);
    expect(a[0].dedupKey).toBe(b[0].dedupKey);
    expect(other[0].dedupKey).not.toBe(a[0].dedupKey);
    expect(a[0].providerId).toBeNull();
    expect(onMissing).toHaveBeenCalledTimes(2);
  });
});