export type EmailContentType = "html" | "text";

export type EmailAttachmentInput = {
  filename: string;
  /** Raw bytes or base64-encoded string */
  content: string | Buffer;
  contentType?: string;
};

export type SendEmailInput = {
  /** One address, comma/semicolon-separated string, or array of addresses */
  toEmail: string | string[];
  subject: string;
  content: string;
  contentType?: EmailContentType;
  attachments?: EmailAttachmentInput[];
};

export type SendEmailResult = {
  success: true;
  id?: string;
  provider: string;
};

export type SendEmailError = {
  success: false;
  error: string;
};
