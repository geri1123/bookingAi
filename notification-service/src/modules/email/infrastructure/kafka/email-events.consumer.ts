// notification-service/src/modules/email/infrastructure/kafka/email-events.consumer.ts (FILE I PLOTË)
import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { KafkaConsumerService } from '../../../../infrastructure/kafka/kafka-consumer.service';
import { EmailQueueProducer } from '../queue/email-queue.producer';
import { BusinessActivatedPayload,SubscriptionCreatedPayload, BusinessCreatedPayload, BusinessSetupReminderPayload, InvitationAcceptedPayload, InvitationSentPayload, PasswordResetEmailPayload, ReservationCancelledEmailPayload, ReservationCreatedEmailPayload, ReservationRescheduledEmailPayload, SubscriptionExpiredPayload, SubscriptionExpiringSoonPayload, SubscriptionLimitReachedPayload, VerificationEmailPayload, WelcomeEmailPayload, SubscriptionCanceledPayload } from '../../domain/types/email-job.types';
import { getErrorMessage } from '../../../../common/utils/error.utils';

const TOPICS = {
  EMAIL_VERIFICATION_REQUESTED: 'user.email-verification.requested',
  WELCOME_EMAIL_REQUESTED: 'user.welcome-email.requested',
  BUSINESS_CREATED:'business.created',
  BUSINESS_ACTIVATED: 'business.activated',          
  BUSINESS_SETUP_REMINDER: 'business.setup-reminder',  
  INVITATION_SEND:'invitation.sent',
  INVITATION_ACCEPTED:'invitation.accepted',
  RESERVATION_CREATED: 'reservation.created',
  RESERVATION_CANCELLED: 'reservation.cancelled',
  RESERVATION_RESCHEDULED: 'reservation.rescheduled',
 PASSWORD_RESET_REQUESTED: 'user.password-reset.requested',
  SUBSCRIPTION_MESSAGE_LIMIT_REACHED: 'subscription.message-limit-reached',
  SUBSCRIPTION_EXPIRED: 'subscription.expired',
  SUBSCRIPTION_EXPIRING_SOON: 'subscription.expiring-soon',
  SUBSCRIPTION_CREATED: 'subscription.created',
  SUBSCRIPTION_CANCELED: 'subscription.canceled'
  
} as const;

@Injectable()
export class EmailEventsConsumer implements OnModuleInit {
  private readonly logger = new Logger(EmailEventsConsumer.name);

  constructor(
    private readonly kafkaConsumer: KafkaConsumerService,
    private readonly emailQueueProducer: EmailQueueProducer,
  ) {}

  async onModuleInit() {
    await this.kafkaConsumer.subscribe(
      
      [
        TOPICS.EMAIL_VERIFICATION_REQUESTED, 
        TOPICS.WELCOME_EMAIL_REQUESTED , 
        TOPICS.BUSINESS_CREATED , 
        TOPICS.INVITATION_SEND ,
        TOPICS.INVITATION_ACCEPTED , 
        TOPICS.BUSINESS_SETUP_REMINDER ,
        TOPICS.BUSINESS_ACTIVATED,
        TOPICS.RESERVATION_CREATED,
        TOPICS.RESERVATION_CANCELLED,
        TOPICS.RESERVATION_RESCHEDULED,
        TOPICS.PASSWORD_RESET_REQUESTED,
         TOPICS.SUBSCRIPTION_MESSAGE_LIMIT_REACHED,
         TOPICS.SUBSCRIPTION_EXPIRED,
         TOPICS.SUBSCRIPTION_EXPIRING_SOON,
         TOPICS.SUBSCRIPTION_CREATED,
         TOPICS.SUBSCRIPTION_CANCELED
      ],
      async ({ topic, partition, message }) => {
        if (!message.value) return;

        // Id unike e eventit nga outbox-i (e njejte edhe kur eventi vjen dy here).
        // Rezerve: topic+partition+offset, unike per cdo mesazh ne Kafka.
        const eventId = message.headers?.['x-event-id']?.toString() ?? `${topic}-${partition}-${message.offset}`;

        try {
          switch (topic) {
            case TOPICS.EMAIL_VERIFICATION_REQUESTED: {
              const payload = JSON.parse(message.value.toString()) as VerificationEmailPayload;
              await this.emailQueueProducer.enqueueVerificationEmail(payload);
              break;
            }

            case TOPICS.WELCOME_EMAIL_REQUESTED: {
              const payload = JSON.parse(message.value.toString()) as WelcomeEmailPayload;
              await this.emailQueueProducer.enqueueWelcomeEmail(payload);
              break;
            }
            case TOPICS.BUSINESS_CREATED:{
              const payload=JSON.parse(message.value.toString()) as BusinessCreatedPayload;
              await this.emailQueueProducer.enqueueBusinessCreatedEmail(payload);
              break;

            }
            case TOPICS.INVITATION_SEND:{
              const payload=JSON.parse(message.value.toString()) as InvitationSentPayload;
              await this.emailQueueProducer.enqueueInvitationEmail(payload);
              break;
            }
            case TOPICS.INVITATION_ACCEPTED:{
              const payload=JSON.parse(message.value.toString()) as InvitationAcceptedPayload;
              await this.emailQueueProducer.enqueueInvitationAcceptedEmail(payload);
              break
            }
            case TOPICS.BUSINESS_ACTIVATED:{
              const payload=JSON.parse(message.value.toString()) as BusinessActivatedPayload;
              await this.emailQueueProducer.enqueueBusinessActivatedEmail(payload);
              break 
            }
            
           case TOPICS.BUSINESS_SETUP_REMINDER: {
             const payload = JSON.parse(message.value.toString()) as BusinessSetupReminderPayload;
              await this.emailQueueProducer.enqueueBusinessSetUpReminder(payload);
              break;
            }
            case TOPICS.RESERVATION_CREATED:{
              const payload =JSON.parse(message.value.toString()) as ReservationCreatedEmailPayload;
              await this.emailQueueProducer.enqueueReservationCreatedEmail(payload);
              break;

            }
            case TOPICS.RESERVATION_CANCELLED:{
              const payload = JSON.parse(message.value.toString()) as ReservationCancelledEmailPayload;
              await this.emailQueueProducer.enqueueReservationCancelledEmail(payload);
              break;
            }
            case TOPICS.RESERVATION_RESCHEDULED:{
              const payload = JSON.parse(message.value.toString()) as ReservationRescheduledEmailPayload;
              await this.emailQueueProducer.enqueueReservationRescheduledEmail(payload, eventId);
              break;
            }
            case TOPICS.PASSWORD_RESET_REQUESTED: {
              const payload = JSON.parse(message.value.toString()) as PasswordResetEmailPayload;
              await this.emailQueueProducer.enqueuePasswordResetRequestedEmail(payload);
              break;
            }
            case TOPICS.SUBSCRIPTION_MESSAGE_LIMIT_REACHED: {
              const payload = JSON.parse(message.value.toString()) as SubscriptionLimitReachedPayload;
              await this.emailQueueProducer.enqueueSubscriptionLimitReachedEmail(payload, eventId);
              break;
            }
            case TOPICS.SUBSCRIPTION_EXPIRED: {
              const payload = JSON.parse(message.value.toString()) as SubscriptionExpiredPayload;
              await this.emailQueueProducer.enqueueSubscriptionExpiredEmail(payload, eventId);
              break;
            }
            case TOPICS.SUBSCRIPTION_EXPIRING_SOON: {
              const payload = JSON.parse(message.value.toString()) as SubscriptionExpiringSoonPayload;
              await this.emailQueueProducer.enqueueSubscriptionExpiringSoonEmail(payload, eventId);
              break;
            }
            case TOPICS.SUBSCRIPTION_CREATED: {
              const payload = JSON.parse(message.value.toString()) as SubscriptionCreatedPayload;
              await this.emailQueueProducer.enqueueSubscriptionCreatedEmail(payload, eventId);
              break;
            }
             case TOPICS.SUBSCRIPTION_CANCELED: {
              const payload = JSON.parse(message.value.toString()) as SubscriptionCanceledPayload;
              await this.emailQueueProducer.enqueueSubscriptionCanceledEmail(payload, eventId);
              break;
            }
            default:
              this.logger.warn(`No handler wired for topic: ${topic}`);
          }
        } catch (err) {
          this.logger.error(`Failed to process message from ${topic}: ${getErrorMessage(err)}`);
          // Mos e gelltit gabimin: KafkaConsumerService e provon perseri (5 here) dhe ne fund
          // e ruan ne "<topic>.dlq". Me pare gabimi vetem logohej dhe email-i humbiste.
          throw err;
        }
      },
    );
  }
}