import type { SendEmailInput, SendEmailResult } from "@/lib/email/types";
import { toBase64 } from "@/lib/email/validation";

type ResendResponse = {
  id?: string;
  message?: string;
  name?: string;
};

export async function sendViaResend(
  apiKey: string,
  from: string,
  input: SendEmailInput
): Promise<SendEmailResult> {
  const to = Array.isArray(input.toEmail) ? input.toEmail : [input.toEmail];

  const payload: Record<string, unknown> = {
    from,
    to,
    subject: input.subject,
  };

  if (input.contentType === "text") {
    payload.text = input.content;
  } else {
    payload.html = input.content;
  }

  if (input.attachments && input.attachments.length > 0) {
    payload.attachments = input.attachments.map((file) => ({
      filename: file.filename,
      content: toBase64(file.content),
      ...(file.contentType ? { content_type: file.contentType } : {}),
    }));
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  let body: ResendResponse = {};
  try {
    body = (await res.json()) as ResendResponse;
  } catch {
    // non-JSON error body
  }

  if (!res.ok) {
    throw new Error(body.message ?? `Resend API returned ${res.status}`);
  }

  return {
    success: true,
    id: body.id,
    provider: "resend",
  };
}
