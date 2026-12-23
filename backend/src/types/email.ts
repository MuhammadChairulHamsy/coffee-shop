export type SendEmailParams = {
  to: string;
  subject: string;
  html: string;
  text?: string;
};