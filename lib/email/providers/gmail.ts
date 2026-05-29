import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";
import type { SendEmailInput, SendEmailResult } from "@/lib/email/types";
import type { EmailAttachmentInput } from "@/lib/email/types";

let cachedTransporter: Transporter | null = null;
let cachedAuthKey = "";

function toAttachmentBuffer(content: string | Buffer): Buffer {
  if (Buffer.isBuffer(content)) return content;
  const trimmed = content.replace(/\s/g, "");
  if (/^[A-Za-z0-9+/=]+$/.test(trimmed) && trimmed.length % 4 === 0) {
    return Buffer.from(trimmed, "base64");
  }
  return Buffer.from(content, "utf8");
}

function mapAttachments(attachments: EmailAttachmentInput[] | undefined) {
  if (!attachments?.length) return undefined;
  return attachments.map((file) => ({
    filename: file.filename,
    content: toAttachmentBuffer(file.content),
    contentType: file.contentType,
  }));
}

function getGmailTransporter(smtpUser: string, appPassword: string): Transporter {
  const authKey = `${smtpUser}:${appPassword}`;
  if (cachedTransporter && cachedAuthKey === authKey) {
    return cachedTransporter;
  }

  cachedTransporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    pool: true,
    maxConnections: 3,
    auth: {
      user: smtpUser,
      pass: appPassword,
    },
  });
  cachedAuthKey = authKey;
  return cachedTransporter;
}

export async function sendViaGmail(
  smtpUser: string,
  appPassword: string,
  from: string,
  input: SendEmailInput
): Promise<SendEmailResult> {
  const transporter = getGmailTransporter(smtpUser, appPassword);

  const mailOptions: nodemailer.SendMailOptions = {
    from,
    to: input.toEmail,
    subject: input.subject,
    attachments: mapAttachments(input.attachments),
  };

  if (input.contentType === "text") {
    mailOptions.text = input.content;
  } else {
    mailOptions.html = input.content;
  }

  const info = await transporter.sendMail(mailOptions);

  return {
    success: true,
    id: info.messageId,
    provider: "gmail",
  };
}
