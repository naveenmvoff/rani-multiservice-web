import { EMAIL_REGEX } from "@/lib/form-validation";
import type { EmailAttachmentInput, SendEmailInput } from "@/lib/email/types";

export const EMAIL_SUBJECT_MAX_LENGTH = 200;
export const EMAIL_CONTENT_MAX_LENGTH = 100_000;
export const EMAIL_ATTACHMENT_MAX_BYTES = 10 * 1024 * 1024;
export const EMAIL_ATTACHMENT_MAX_COUNT = 5;
export const EMAIL_MAX_RECIPIENTS = 20;

const SAFE_FILENAME_REGEX = /^[\w\s.-]+\.[a-zA-Z0-9]{1,10}$/;

/** Normalize one string, CSV, or array into unique recipient list. */
export function normalizeToRecipients(toEmail: string | string[] | undefined): string[] {
  const raw = Array.isArray(toEmail)
    ? toEmail.map((e) => String(e).trim())
    : String(toEmail ?? "")
        .split(/[,;]/)
        .map((e) => e.trim());

  return Array.from(new Set(raw.filter(Boolean)));
}

export function validateSendEmailInput(
  input: SendEmailInput
): { ok: true; data: SendEmailInput & { toEmail: string[] } } | { ok: false; error: string } {
  const recipients = normalizeToRecipients(input.toEmail);
  const subject = input.subject?.trim();
  const content = input.content ?? "";
  const contentType = input.contentType ?? "html";

  if (recipients.length === 0) {
    return { ok: false, error: "At least one recipient email (toEmail) is required." };
  }

  if (recipients.length > EMAIL_MAX_RECIPIENTS) {
    return {
      ok: false,
      error: `At most ${EMAIL_MAX_RECIPIENTS} recipient addresses are allowed.`,
    };
  }

  for (const address of recipients) {
    if (!EMAIL_REGEX.test(address)) {
      return { ok: false, error: `Invalid recipient email address: ${address}` };
    }
  }

  if (!subject) return { ok: false, error: "Subject is required." };
  if (subject.length > EMAIL_SUBJECT_MAX_LENGTH) {
    return { ok: false, error: `Subject must be at most ${EMAIL_SUBJECT_MAX_LENGTH} characters.` };
  }

  if (!content.trim() && (!input.attachments || input.attachments.length === 0)) {
    return { ok: false, error: "Email content or at least one attachment is required." };
  }

  if (content.length > EMAIL_CONTENT_MAX_LENGTH) {
    return {
      ok: false,
      error: `Email content must be at most ${EMAIL_CONTENT_MAX_LENGTH} characters.`,
    };
  }

  if (contentType !== "html" && contentType !== "text") {
    return { ok: false, error: 'contentType must be "html" or "text".' };
  }

  const attachments = input.attachments ?? [];
  if (attachments.length > EMAIL_ATTACHMENT_MAX_COUNT) {
    return {
      ok: false,
      error: `At most ${EMAIL_ATTACHMENT_MAX_COUNT} attachments are allowed.`,
    };
  }

  for (const attachment of attachments) {
    const err = validateAttachment(attachment);
    if (err) return { ok: false, error: err };
  }

  return {
    ok: true,
    data: {
      toEmail: recipients,
      subject,
      content,
      contentType,
      attachments,
    },
  };
}

export function validateAttachment(attachment: EmailAttachmentInput): string | null {
  const filename = attachment.filename?.trim();
  if (!filename) return "Attachment filename is required.";
  if (!SAFE_FILENAME_REGEX.test(filename)) {
    return "Attachment filename must be safe (letters, numbers, spaces, dots, hyphens).";
  }

  const size = getAttachmentSize(attachment.content);
  if (size === 0) return `Attachment "${filename}" is empty.`;
  if (size > EMAIL_ATTACHMENT_MAX_BYTES) {
    return `Attachment "${filename}" exceeds 10 MB.`;
  }

  return null;
}

export function getAttachmentSize(content: string | Buffer): number {
  if (Buffer.isBuffer(content)) return content.length;
  const trimmed = content.trim();
  if (!trimmed) return 0;
  try {
    return Buffer.from(trimmed, "base64").length;
  } catch {
    return Buffer.byteLength(trimmed, "utf8");
  }
}

export function toBase64(content: string | Buffer): string {
  if (Buffer.isBuffer(content)) return content.toString("base64");
  const trimmed = content.trim();
  if (/^[A-Za-z0-9+/=\s]+$/.test(trimmed) && trimmed.length % 4 === 0) {
    try {
      Buffer.from(trimmed, "base64");
      return trimmed.replace(/\s/g, "");
    } catch {
      // fall through
    }
  }
  return Buffer.from(content, "utf8").toString("base64");
}
