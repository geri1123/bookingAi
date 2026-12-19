import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { QueueName } from '../../infrastructure/queue/queue-names.enum';
import { KafkaModule } from '../../infrastructure/kafka/kafka.module';

import { EmailSender } from './domain/services/email-sender';
import { ResendEmailSender } from './infrastructure/resend/resend-email-sender';

import { SendVerificationEmailHandler } from './application/handlers/send-verification-email.handler';
import { SendWelcomeEmailHandler } from './application/handlers/send-wellcome-email.handler';

import { EmailQueueProducer } from './infrastructure/queue/email-queue.producer';
import { EmailQueueProcessor } from './infrastructure/queue/email-queue.processor';
import { EmailEventsConsumer } from './infrastructure/kafka/email-events.consumer';
import { SendBusinessCreatedEmailHandler } from './application/handlers/send-business-created-email.handler';
import { SendInvitationEmailHandler } from './application/handlers/send-invite-email.handler';
import { SendInvitationAcceptedEmailHandler } from './application/handlers/send-invitation-accepted-email.handler';
import { SendBusinessActivatedEmailHandler } from './application/handlers/send-business-activated-email.handler';
import { SendBusinessSetupReminderEmailHandler } from './application/handlers/send-business-setup-reminder-email.handler';
import { SendReservationCreatedEmailHandler } from './application/handlers/send-reservation-created-email.handler';
import { SendReservationCancelledEmailHandler } from './application/handlers/send-reservation-cancelled-email.handler';
import { SendReservationRescheduledEmailHandler } from './application/handlers/send-reservation-rescheduled-email.handler';
import { SendPasswordResetRequestedEmailHandler } from './application/handlers/send-password-reset-requested-email.handler';
import { SendSubscriptionLimitReachedEmailHandler } from './application/handlers/send-subscription-limit-reached-email.handler';
import { SendSubscriptionExpiredEmailHandler } from './application/handlers/send-subscription-expired-email.handler';
import { SendSubscriptionExpiringSoonEmailHandler } from './application/handlers/send-subscription-expiring-soon-email.handler';
import { SendSubscriptionCreatedEmailHandler } from './application/handlers/send-subscription-created-email.handler';
import { SendSubscriptionCanceledEmailHandler } from './application/handlers/send-subscription-canceled-email.handler';

@Module({
  imports: [
    KafkaModule, 
    BullModule.registerQueue({ name: QueueName.EMAIL }), 
  ],
  providers: [
    { provide: EmailSender, useClass: ResendEmailSender },
    SendVerificationEmailHandler,
    SendWelcomeEmailHandler,
    SendInvitationAcceptedEmailHandler,
    SendBusinessActivatedEmailHandler,
    SendBusinessSetupReminderEmailHandler,
    SendBusinessCreatedEmailHandler,
    SendInvitationEmailHandler,
    SendReservationCreatedEmailHandler,
    SendReservationCancelledEmailHandler,
    SendReservationRescheduledEmailHandler,
    SendPasswordResetRequestedEmailHandler,
    SendSubscriptionLimitReachedEmailHandler,
    SendSubscriptionExpiredEmailHandler,
    SendSubscriptionExpiringSoonEmailHandler,
    SendSubscriptionCreatedEmailHandler,
    SendSubscriptionCanceledEmailHandler,
    EmailQueueProducer,
    EmailQueueProcessor,
    EmailEventsConsumer,
  ],
})
export class EmailModule {}