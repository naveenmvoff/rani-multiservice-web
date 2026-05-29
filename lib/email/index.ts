import { getEmailConfig } from "@/lib/email/config";
import { sendViaGmail } from "@/lib/email/providers/gmail";
import { sendViaResend } from "@/lib/email/providers/resend";
import { validateSendEmailInput } from "@/lib/email/validation";
import type {
  EmailAttachmentInput,
  SendEmailInput,
  SendEmailResult,
} from "@/lib/email/types";

export type {
  EmailAttachmentInput,
  EmailContentType,
  SendEmailInput,
  SendEmailResult,
} from "@/lib/email/types";

export {
  validateSendEmailInput,
  validateAttachment,
  normalizeToRecipients,
  EMAIL_ATTACHMENT_MAX_BYTES,
  EMAIL_ATTACHMENT_MAX_COUNT,
  EMAIL_MAX_RECIPIENTS,
} from "@/lib/email/validation";

export { extractEmailAddress, getEmailConfig } from "@/lib/email/config";

/**
 * Centralized email sender.
 *
 * Gmail SMTP (default):
 *   EMAIL_PROVIDER=gmail
 *   EMAIL_FROM=Your Name <you@gmail.com>
 *   EMAIL_SMTP_USER=you@gmail.com
 *   EMAIL_APP_KEY=<16-char Google App Password>
 *
 * Resend:
 *   EMAIL_PROVIDER=resend
 *   EMAIL_APP_KEY=<Resend API key>
 *
 * Recipients: one address, an array, or comma-separated string in `toEmail`.
 */
export async function sendEmail(input: SendEmailInput): Promise<SendEmailResult> {
  const validation = validateSendEmailInput(input);
  if (!validation.ok) {
    throw new Error(validation.error);
  }

  const { from, appKey, provider, smtpUser } = getEmailConfig();
  const payload = validation.data;

  switch (provider) {
    case "gmail":
      return sendViaGmail(smtpUser, appKey, from, payload);
    case "resend":
      return sendViaResend(appKey, from, payload);
    default:
      throw new Error(`Unsupported EMAIL_PROVIDER: ${provider}`);
  }
}
