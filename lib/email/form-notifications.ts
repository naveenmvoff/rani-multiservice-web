import { sendEmail } from "@/lib/email";
import type { EmailAttachmentInput } from "@/lib/email/types";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function row(label: string, value: string): string {
  return `<tr><td style="padding:8px 12px;font-weight:600;color:#064e3b;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:8px 12px;color:#374151;">${escapeHtml(value)}</td></tr>`;
}

function wrapTable(title: string, rows: string): string {
  return `
    <div style="font-family:sans-serif;max-width:600px;">
      <h2 style="color:#064e3b;margin:0 0 16px;">${escapeHtml(title)}</h2>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;">
        ${rows}
      </table>
    </div>
  `;
}

/** Optional helpers — you must pass `toEmail` every time. */
export async function notifyContactSubmission(
  toEmail: string | string[],
  data: {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
  }
) {
  const html = wrapTable(
    "New contact form message",
    [
      row("Name", data.name),
      row("Email", data.email),
      row("Phone", data.phone),
      row("Subject", data.subject),
      row("Message", data.message),
    ].join("")
  );

  return sendEmail({
    toEmail,
    subject: `[Contact] ${data.subject}`,
    content: html,
    contentType: "html",
  });
}

export async function notifyStudyAbroadEnquiry(
  toEmail: string | string[],
  data: {
    name: string;
    email: string;
    phone: string;
    country: string;
    message: string;
  }
) {
  const html = wrapTable(
    "New study abroad enquiry",
    [
      row("Name", data.name),
      row("Email", data.email),
      row("Phone", data.phone),
      row("Country", data.country),
      row("Message", data.message),
    ].join("")
  );

  return sendEmail({
    toEmail,
    subject: `[Study Abroad] ${data.name} — ${data.country}`,
    content: html,
    contentType: "html",
  });
}

export async function notifyWorkAbroadApplication(
  toEmail: string | string[],
  data: {
    name: string;
    email: string;
    phone: string;
    yearsOfExp: string;
    position: string;
    resume: string;
  },
  resumeAttachment?: EmailAttachmentInput
) {
  const html = wrapTable(
    "New work abroad application",
    [
      row("Name", data.name),
      row("Email", data.email),
      row("Phone", data.phone),
      row("Years of experience", data.yearsOfExp),
      row("Position", data.position),
      row("Resume", resumeAttachment ? `${data.resume} (attached)` : data.resume),
    ].join("")
  );

  return sendEmail({
    toEmail,
    subject: `[Work Abroad] ${data.position} — ${data.name}`,
    content: html,
    contentType: "html",
    attachments: resumeAttachment ? [resumeAttachment] : undefined,
  });
}
