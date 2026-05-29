export type ContactMessage = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export type ContactMessageResponse = {
  success: boolean;
  error?: string;
  errors?: Record<string, string>;
};

export async function submitContactMessage(
  data: ContactMessage
): Promise<ContactMessageResponse> {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const json = (await res.json()) as ContactMessageResponse;

  if (!res.ok) {
    throw new Error(json.error ?? "Failed to send message");
  }

  return json;
}
