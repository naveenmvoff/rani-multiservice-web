/** Full name: 2–80 chars, letters with optional spaces, hyphens, apostrophes, periods */
export const NAME_REGEX = /^[a-zA-Z](?:[a-zA-Z\s.'-]{0,78}[a-zA-Z.])?$/;

export const NAME_INPUT_MAX_LENGTH = 80;

const NAME_CHAR_REGEX = /^[a-zA-Z\s.'-]$/;

const NAME_CONTROL_KEYS = new Set([
  "Backspace",
  "Delete",
  "Tab",
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "ArrowDown",
  "Home",
  "End",
]);

/** Strip digits and other non-name characters while typing or pasting. */
export function sanitizeNameInput(value: string): string {
  return value.replace(/[^a-zA-Z\s.'-]/g, "").slice(0, NAME_INPUT_MAX_LENGTH);
}

export function shouldBlockNameKeyEvent(event: {
  key: string;
  ctrlKey: boolean;
  metaKey: boolean;
  altKey: boolean;
}): boolean {
  if (event.ctrlKey || event.metaKey || event.altKey) return false;
  if (NAME_CONTROL_KEYS.has(event.key)) return false;
  if (event.key.length === 1 && NAME_CHAR_REGEX.test(event.key)) return false;
  if (event.key.length > 1) return false;
  return true;
}

export function applyNamePaste(
  input: HTMLInputElement,
  pastedText: string
): void {
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? input.value.length;
  input.value = sanitizeNameInput(
    input.value.slice(0, start) + pastedText + input.value.slice(end)
  );
}

/** Standard email format */
export const EMAIL_REGEX =
  /^[a-zA-Z0-9](?:[a-zA-Z0-9._%+-]*[a-zA-Z0-9])?@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z]{2,})+$/;

/** Digits only: 10-digit Indian, optional 91 prefix, or 11–15 digit international */
export const PHONE_REGEX =
  /^(?:91)?[6-9]\d{9}$|^[1-9]\d{10,14}$/;

export const PHONE_INPUT_MAX_LENGTH = 15;

export function sanitizePhoneInput(value: string): string {
  return value.replace(/\D/g, "").slice(0, PHONE_INPUT_MAX_LENGTH);
}

export function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function isValidPhone(phone: string): boolean {
  return PHONE_REGEX.test(normalizePhone(phone));
}

export function validateNameField(name: string): string | null {
  const trimmed = name.trim();
  if (!trimmed) return "Full name is required.";
  if (trimmed.length < 2 || trimmed.length > 80) return "Name must be 2–80 characters.";
  if (!NAME_REGEX.test(trimmed)) {
    return "Use letters only; spaces, hyphens, apostrophes, and periods are allowed.";
  }
  return null;
}

export function validateEmailField(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) return "Email is required.";
  if (!EMAIL_REGEX.test(trimmed)) return "Enter a valid email address.";
  return null;
}

export function validatePhoneField(phone: string): string | null {
  const trimmed = phone.trim();
  if (!trimmed) return "Phone number is required.";
  if (!isValidPhone(trimmed)) {
    return "Enter a valid 10-digit mobile (e.g. 9876543210) or number with country code digits (e.g. 919876543210).";
  }
  return null;
}
