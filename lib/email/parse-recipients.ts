/** Parse toEmail / toEmails from JSON or FormData bodies. */
export function parseRecipientsFromBody(body: Record<string, unknown>): string | string[] {
  if (Array.isArray(body.toEmails)) {
    return body.toEmails.map((e) => String(e).trim()).filter(Boolean);
  }
  if (body.toEmail != null) {
    if (Array.isArray(body.toEmail)) {
      return body.toEmail.map((e) => String(e).trim()).filter(Boolean);
    }
    return String(body.toEmail);
  }
  return "";
}

export function parseRecipientsFromFormData(form: FormData): string | string[] {
  const list = form
    .getAll("toEmails")
    .concat(form.getAll("toEmail"))
    .map((v) => String(v).trim())
    .filter(Boolean);

  if (list.length > 1) return list;

  const single = String(form.get("toEmail") ?? form.get("toEmails") ?? "").trim();
  return single || list;
}
