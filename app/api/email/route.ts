import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/email";
import type { EmailAttachmentInput } from "@/lib/email";
import { validateSendEmailInput } from "@/lib/email/validation";
import {
  parseRecipientsFromBody,
  parseRecipientsFromFormData,
} from "@/lib/email/parse-recipients";

export const runtime = "nodejs";

async function parseJsonBody(request: Request) {
  const body = await request.json();
  const attachments: EmailAttachmentInput[] = Array.isArray(body.attachments)
    ? body.attachments.map((item: EmailAttachmentInput) => ({
        filename: String(item.filename ?? ""),
        content: String(item.content ?? ""),
        contentType: item.contentType ? String(item.contentType) : undefined,
      }))
    : [];

  return {
    toEmail: parseRecipientsFromBody(body as Record<string, unknown>),
    subject: String(body.subject ?? ""),
    content: String(body.content ?? ""),
    contentType: body.contentType === "text" ? "text" as const : "html" as const,
    attachments,
  };
}

async function parseMultipartBody(request: Request) {
  const form = await request.formData();
  const attachments: EmailAttachmentInput[] = [];

  const files = form.getAll("attachments");
  for (const entry of files) {
    if (!(entry instanceof File) || entry.size === 0) continue;
    attachments.push({
      filename: entry.name,
      content: Buffer.from(await entry.arrayBuffer()),
      contentType: entry.type || undefined,
    });
  }

  const singleFile = form.get("file");
  if (singleFile instanceof File && singleFile.size > 0) {
    attachments.push({
      filename: singleFile.name,
      content: Buffer.from(await singleFile.arrayBuffer()),
      contentType: singleFile.type || undefined,
    });
  }

  return {
    toEmail: parseRecipientsFromFormData(form),
    subject: String(form.get("subject") ?? ""),
    content: String(form.get("content") ?? ""),
    contentType: form.get("contentType") === "text" ? "text" as const : "html" as const,
    attachments,
  };
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") ?? "";
    const payload =
      contentType.includes("multipart/form-data")
        ? await parseMultipartBody(request)
        : await parseJsonBody(request);

    const validation = validateSendEmailInput(payload);
    if (!validation.ok) {
      return NextResponse.json({ success: false, error: validation.error }, { status: 400 });
    }

    const result = await sendEmail(validation.data);
    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to send email";
    const status = message.includes("not configured")
      ? 500
      : message.includes("required") ||
          message.includes("Invalid") ||
          message.includes("must be") ||
          message.includes("allowed")
        ? 400
        : 502;
    return NextResponse.json({ success: false, error: message }, { status });
  }
}
