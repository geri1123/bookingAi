export enum QueueName {
  EMAIL = 'email',
}

export enum EmailJobName {
  SEND_VERIFICATION_EMAIL = 'send-verification-email',
  SEND_PASSWORD_RESET_EMAIL = 'send-password-reset-email',
  SEND_WELCOME_EMAIL = 'send-welcome-email',
  SEND_BUSINESS_CREATET_EMAIL='send-business-created-email',
  SEND_INVITE_EMAIL='send-invite-email',
  SEND_INVITATION_ACCEPTED_EMAIL='send-accepted-email',
  SEND_BUSINESS_ACTIVATED_EMAIL='send-activated-email',
  SEND_BUSINESS_SETUP_REMINDER_EMAIL='send-setup-reminder',
  SEND_RESERVATION_CREATED_EMAIL = 'send-reservation-created-email',
  SEND_RESERVATION_CANCELLED_EMAIL = 'send-reservation-cancelled-email',
  SEND_RESERVATION_RESCHEDULED_EMAIL = 'send-reservation-rescheduled-email',
  SEND_REQUEST_PASSWORD_RESET_EMAIL = 'send-request-password-reset-email',
  SEND_SUBSCRIPTION_LIMIT_REACHED_EMAIL = 'send-subscription-limit-reached-email',
   SEND_SUBSCRIPTION_EXPIRED_EMAIL = 'send-subscription-expired-email',
   SEND_SUBSCRIPTION_EXPIRING_SOON_EMAIL = 'send-subscription-expiring-soon-email',
   SEND_SUBSCRIPTION_CREATED_EMAIL = 'send-subscription-created-email',
     SEND_SUBSCRIPTION_CANCELED_EMAIL = 'send-subscription-canceled-email',
}