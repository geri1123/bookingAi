import { OnWorkerEvent, Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { QueueName, EmailJobName } from '../../../../infrastructure/queue/queue-names.enum';
import { SendVerificationEmailHandler } from '../../application/handlers/send-verification-email.handler';
import { SendWelcomeEmailHandler } from '../../application/handlers/send-wellcome-email.handler';
import { BusinessActivatedPayload, BusinessCreatedPayload, BusinessSetupReminderPayload, InvitationAcceptedPayload, InvitationSentPayload, PasswordResetEmailPayload, ReservationCancelledEmailPayload, ReservationCreatedEmailPayload, ReservationRescheduledEmailPayload, SubscriptionCanceledPayload, SubscriptionCreatedPayload, SubscriptionExpiredPayload, SubscriptionExpiringSoonPayload, SubscriptionLimitReachedPayload, VerificationEmailPayload, WelcomeEmailPayload } from '../../domain/types/email-job.types';
import { SendBusinessCreatedEmailHandler } from '../../application/handlers/send-business-created-email.handler';
import { SendInvitationEmailHandler } from '../../application/handlers/send-invite-email.handler';
import { SendInvitationAcceptedEmailHandler } from '../../application/handlers/send-invitation-accepted-email.handler';
import { SendBusinessActivatedEmailHandler } from '../../application/handlers/send-business-activated-email.handler';
import { SendBusinessSetupReminderEmailHandler } from '../../application/handlers/send-business-setup-reminder-email.handler';
import { SendReservationCreatedEmailHandler } from '../../application/handlers/send-reservation-created-email.handler';
import { SendReservationCancelledEmailHandler } from '../../application/handlers/send-reservation-cancelled-email.handler';
import { SendReservationRescheduledEmailHandler } from '../../application/handlers/send-reservation-rescheduled-email.handler';
import { SendPasswordResetRequestedEmailHandler } from '../../application/handlers/send-password-reset-requested-email.handler';
import { SendSubscriptionLimitReachedEmailHandler } from '../../application/handlers/send-subscription-limit-reached-email.handler';
import { SendSubscriptionExpiredEmailHandler } from '../../application/handlers/send-subscription-expired-email.handler';
import { SendSubscriptionExpiringSoonEmailHandler } from '../../application/handlers/send-subscription-expiring-soon-email.handler';
import { SendSubscriptionCreatedEmailHandler } from '../../application/handlers/send-subscription-created-email.handler';
import { SendSubscriptionCanceledEmailHandler } from '../../application/handlers/send-subscription-canceled-email.handler';

@Processor(QueueName.EMAIL, {
  concurrency: 10, 
  limiter: {
    max: 10, // max 10 jobs...
    duration: 1000, 
  },
})
export class EmailQueueProcessor extends WorkerHost {
  private readonly logger = new Logger(EmailQueueProcessor.name);

  constructor(
    private readonly verificationHandler: SendVerificationEmailHandler,
    private readonly welcomeHandler: SendWelcomeEmailHandler,
    private readonly businessCreatedHandler:SendBusinessCreatedEmailHandler,
    private readonly sendInvitationEmailHandler:SendInvitationEmailHandler,
    private readonly sendInvitationAcceptedEmailHandler:SendInvitationAcceptedEmailHandler,
    private readonly sendBusinessActivatedEmailHandler:SendBusinessActivatedEmailHandler,
    private readonly sendBusinessSetupReminderEmailHandler:SendBusinessSetupReminderEmailHandler,
    private readonly sendReservationCreatedEmailHandler:SendReservationCreatedEmailHandler,
    private readonly sendReservationCancelledEmailHandler:SendReservationCancelledEmailHandler,
    private readonly sendReservationRescheduledEmailHandler:SendReservationRescheduledEmailHandler,
    private readonly sendPasswordResetRequestedEmailHandler:SendPasswordResetRequestedEmailHandler,
    private readonly sendSubscriptionLimitReachedEmailHandler:SendSubscriptionLimitReachedEmailHandler,
    private readonly sendSubscriptionExpiredEmailHandler:SendSubscriptionExpiredEmailHandler,
    private readonly sendSubscriptionExpiringSoonEmailHandler:SendSubscriptionExpiringSoonEmailHandler,
    private readonly sendSubscriptionCreatedEmailHandler:SendSubscriptionCreatedEmailHandler,
    private readonly sendSubscriptionCanceledEmailHandler:SendSubscriptionCanceledEmailHandler,
  ) {
    super();
  }

  async process(job: Job): Promise<void> {
    switch (job.name) {
      case EmailJobName.SEND_VERIFICATION_EMAIL:
        return this.verificationHandler.handle(job.data as VerificationEmailPayload);

      case EmailJobName.SEND_WELCOME_EMAIL:
        return this.welcomeHandler.handle(job.data as WelcomeEmailPayload);
      case EmailJobName.SEND_BUSINESS_CREATET_EMAIL:
        return this.businessCreatedHandler.handle(job.data as BusinessCreatedPayload);
      case EmailJobName.SEND_INVITE_EMAIL:
        return this.sendInvitationEmailHandler.handle(job.data as InvitationSentPayload);
      case EmailJobName.SEND_INVITATION_ACCEPTED_EMAIL:
        return this.sendInvitationAcceptedEmailHandler.handle(job.data as InvitationAcceptedPayload);
      case EmailJobName.SEND_BUSINESS_ACTIVATED_EMAIL: 
         return this.sendBusinessActivatedEmailHandler.handle(job.data as BusinessActivatedPayload);
      case EmailJobName.SEND_BUSINESS_SETUP_REMINDER_EMAIL:
      return this.sendBusinessSetupReminderEmailHandler.handle(job.data as BusinessSetupReminderPayload);
      case EmailJobName.SEND_RESERVATION_CREATED_EMAIL:
        return this.sendReservationCreatedEmailHandler.handle(job.data as ReservationCreatedEmailPayload); 
      case EmailJobName.SEND_RESERVATION_CANCELLED_EMAIL:
        return this.sendReservationCancelledEmailHandler.handle(job.data as ReservationCancelledEmailPayload);
      case EmailJobName.SEND_RESERVATION_RESCHEDULED_EMAIL:
        return this.sendReservationRescheduledEmailHandler.handle(job.data as ReservationRescheduledEmailPayload);

      case EmailJobName.SEND_REQUEST_PASSWORD_RESET_EMAIL:
        return this.sendPasswordResetRequestedEmailHandler.handle(job.data as PasswordResetEmailPayload);
          case EmailJobName.SEND_SUBSCRIPTION_LIMIT_REACHED_EMAIL:
        return this.sendSubscriptionLimitReachedEmailHandler.handle(job.data as SubscriptionLimitReachedPayload);
        case EmailJobName.SEND_SUBSCRIPTION_EXPIRED_EMAIL:
        return this.sendSubscriptionExpiredEmailHandler.handle(job.data as SubscriptionExpiredPayload);
      case EmailJobName.SEND_SUBSCRIPTION_EXPIRING_SOON_EMAIL:
        return this.sendSubscriptionExpiringSoonEmailHandler.handle(job.data as SubscriptionExpiringSoonPayload);
      case EmailJobName.SEND_SUBSCRIPTION_CREATED_EMAIL:
        return this.sendSubscriptionCreatedEmailHandler.handle(job.data as SubscriptionCreatedPayload);
      case EmailJobName.SEND_SUBSCRIPTION_CANCELED_EMAIL:
        return this.sendSubscriptionCanceledEmailHandler.handle(job.data as SubscriptionCanceledPayload);
        default:
        this.logger.warn(`Unknown job name: ${job.name}`);
    }
  }

  @OnWorkerEvent('completed')
  onCompleted(job: Job) {
    this.logger.log(`Job ${job.id} (${job.name}) completed`);
  }

  @OnWorkerEvent('failed')
  onFailed(job: Job, error: Error) {
    this.logger.error(
      `Job ${job?.id} (${job?.name}) failed on attempt ${job?.attemptsMade}: ${error.message}`,
    );
  }
}