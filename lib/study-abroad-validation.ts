import type { StudyAbroadEnquiry } from "@/lib/study-abroad-form";
import {
  validateEmailField,
  validateNameField,
  validatePhoneField,
  normalizePhone,
  sanitizePhoneInput,
  PHONE_INPUT_MAX_LENGTH,
} from "@/lib/form-validation";

export {
  NAME_REGEX,
  EMAIL_REGEX,
  PHONE_REGEX,
  sanitizePhoneInput,
  PHONE_INPUT_MAX_LENGTH,
  normalizePhone,
} from "@/lib/form-validation";

export const MESSAGE_MIN_LENGTH = 10;
export const MESSAGE_MAX_LENGTH = 1000;

export const COUNTRY_MIN_LENGTH = 2;
export const COUNTRY_MAX_LENGTH = 100;

export type StudyAbroadField = keyof StudyAbroadEnquiry;
export type StudyAbroadFieldErrors = Partial<Record<StudyAbroadField, string>>;

export function validateStudyAbroadEnquiry(
  data: StudyAbroadEnquiry
): { ok: true; data: StudyAbroadEnquiry } | { ok: false; errors: StudyAbroadFieldErrors; message: string } {
  const errors: StudyAbroadFieldErrors = {};
  const name = data.name.trim();
  const email = data.email.trim();
  const phone = data.phone.trim();
  const country = data.country.trim();
  const message = data.message.trim();

  const nameError = validateNameField(name);
  if (nameError) errors.name = nameError;

  const emailError = validateEmailField(email);
  if (emailError) errors.email = emailError;

  const phoneError = validatePhoneField(phone);
  if (phoneError) errors.phone = phoneError;

  if (!country) {
    errors.country = "Country of interest is required.";
  } else if (country.length < COUNTRY_MIN_LENGTH) {
    errors.country = `Country must be at least ${COUNTRY_MIN_LENGTH} characters.`;
  } else if (country.length > COUNTRY_MAX_LENGTH) {
    errors.country = `Country must be at most ${COUNTRY_MAX_LENGTH} characters.`;
  }

  if (!message) {
    errors.message = "Message is required.";
  } else if (message.length < MESSAGE_MIN_LENGTH) {
    errors.message = `Message must be at least ${MESSAGE_MIN_LENGTH} characters.`;
  } else if (message.length > MESSAGE_MAX_LENGTH) {
    errors.message = `Message must be at most ${MESSAGE_MAX_LENGTH} characters.`;
  }

  const firstError = errors.name ?? errors.email ?? errors.phone ?? errors.country ?? errors.message;
  if (firstError) {
    return { ok: false, errors, message: firstError };
  }

  return {
    ok: true,
    data: { name, email, phone: normalizePhone(phone), country, message },
  };
}
