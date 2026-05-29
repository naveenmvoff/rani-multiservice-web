/** Extract bare email from `Name <user@gmail.com>` or `user@gmail.com`. */
export function extractEmailAddress(from: string): string {
  const trimmed = from.trim();
  const angle = trimmed.match(/<([^>]+)>/);
  if (angle?.[1]) return angle[1].trim();
  return trimmed;
}

/** Gmail app passwords are 16 chars; Google often displays them with spaces. */
export function normalizeAppKey(appKey: string, provider: string): string {
  const trimmed = appKey.trim();
  if (provider === "gmail") {
    return trimmed.replace(/\s/g, "");
  }
  return trimmed;
}

export function getEmailConfig() {
  const from = process.env.EMAIL_FROM?.trim();
  const rawAppKey = process.env.EMAIL_APP_KEY?.trim() ?? "";
  const provider = (process.env.EMAIL_PROVIDER ?? "gmail").trim().toLowerCase();
  const appKey = normalizeAppKey(rawAppKey, provider);
  const smtpUser =
    process.env.EMAIL_SMTP_USER?.trim() ||
    (from ? extractEmailAddress(from) : "");

  if (!from || !appKey) {
    throw new Error("Email service is not configured (EMAIL_FROM / EMAIL_APP_KEY).");
  }

  if (provider === "gmail" && !smtpUser) {
    throw new Error("Gmail SMTP requires EMAIL_SMTP_USER or a valid EMAIL_FROM address.");
  }

  return { from, appKey, provider, smtpUser };
}
