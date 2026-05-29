import type { ContactMessage } from "@/lib/contact-form";
import {
  validateEmailField,
  validateNameField,
  validatePhoneField,
  normalizePhone,
} from "@/lib/form-validation";

/** Subject line: 2–120 chars */
export const SUBJECT_REGEX =
  /^[a-zA-Z0-9][a-zA-Z0-9\s.,'!?()#&+-]{0,118}[a-zA-Z0-9!?.)]?$/;

export const MESSAGE_MIN_LENGTH = 10;
export const MESSAGE_MAX_LENGTH = 1000;

export type ContactField = keyof ContactMessage;
export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export function validateContactMessage(
  data: ContactMessage
): { ok: true; data: ContactMessage } | { ok: false; errors: ContactFieldErrors; message: string } {
  const errors: ContactFieldErrors = {};
  const name = data.name.trim();
  const email = data.email.trim();
  const phone = data.phone.trim();
  const subject = data.subject.trim();
  const message = data.message.trim();

  const nameError = validateNameField(name);
  if (nameError) {
    errors.name = nameError === "Full name is required." ? "Name is required." : nameError;
  }

  const emailError = validateEmailField(email);
  if (emailError) errors.email = emailError;

  const phoneError = validatePhoneField(phone);
  if (phoneError) errors.phone = phoneError;

  if (!subject) {
    errors.subject = "Subject is required.";
  } else if (subject.length < 2 || subject.length > 120) {
    errors.subject = "Subject must be 2–120 characters.";
  } else if (!SUBJECT_REGEX.test(subject)) {
    errors.subject = "Use letters, numbers, and common punctuation only.";
  }

  if (!message) {
    errors.message = "Message is required.";
  } else if (message.length < MESSAGE_MIN_LENGTH) {
    errors.message = `Message must be at least ${MESSAGE_MIN_LENGTH} characters.`;
  } else if (message.length > MESSAGE_MAX_LENGTH) {
    errors.message = `Message must be at most ${MESSAGE_MAX_LENGTH} characters.`;
  }

  const firstError =
    errors.name ?? errors.email ?? errors.phone ?? errors.subject ?? errors.message;

  if (firstError) {
    return { ok: false, errors, message: firstError };
  }

  return {
    ok: true,
    data: { name, email, phone: normalizePhone(phone), subject, message },
  };
}
