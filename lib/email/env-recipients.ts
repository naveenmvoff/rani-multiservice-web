import { normalizeToRecipients } from "@/lib/email/validation";

/** Read comma/semicolon-separated recipient list from an env var. */
export function getNotifyRecipientsFromEnv(envKey: string): string[] {
  const value = process.env[envKey]?.trim();
  if (!value) return [];
  return normalizeToRecipients(value);
}

export function isEmailServiceConfigured(): boolean {
  return Boolean(
    process.env.EMAIL_FROM?.trim() &&
      process.env.EMAIL_APP_KEY?.trim()
  );
}
