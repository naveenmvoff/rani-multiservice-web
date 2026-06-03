import type { WorkAbroadApplication } from "@/lib/work-abroad-form";
import {
  validateEmailField,
  validateNameField,
  validatePhoneField,
  normalizePhone,
} from "@/lib/form-validation";

/** Job title / position: 2–100 chars */
export const POSITION_REGEX =
  /^[a-zA-Z0-9][a-zA-Z0-9\s.,'()/&+#-]{0,98}[a-zA-Z0-9.)]?$/;

/** Whole years of experience: 0–50 */
export const YEARS_OF_EXP_REGEX = /^([0-9]|[1-4][0-9]|50)$/;

export const RESUME_FILENAME_REGEX = /^[\w\s.-]+\.(pdf|doc|docx)$/i;
export const RESUME_MAX_BYTES = 5 * 1024 * 1024;
export const RESUME_ACCEPT = ".pdf,.doc,.docx";

export type WorkAbroadField = keyof WorkAbroadApplication;
export type WorkAbroadFieldErrors = Partial<Record<WorkAbroadField, string>>;

export function sanitizeYearsOfExpInput(value: string): string {
  return value.replace(/\D/g, "").slice(0, 2);
}

export function getResumeContentType(filename: string, fileType?: string): string {
  if (fileType) return fileType;
  const ext = filename.split(".").pop()?.toLowerCase();
  switch (ext) {
    case "pdf":
      return "application/pdf";
    case "doc":
      return "application/msword";
    case "docx":
      return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    default:
      return "application/octet-stream";
  }
}

export function validateResumeFile(file: File | null): string | null {
  if (!file || file.size === 0) return "Resume is required.";
  if (file.size > RESUME_MAX_BYTES) return "Resume must be 5 MB or smaller.";
  if (!RESUME_FILENAME_REGEX.test(file.name)) {
    return "Upload a PDF, DOC, or DOCX file.";
  }
  const ext = file.name.split(".").pop()?.toLowerCase();
  if (!ext || !["pdf", "doc", "docx"].includes(ext)) {
    return "Upload a PDF, DOC, or DOCX file.";
  }
  return null;
}

export function validateWorkAbroadApplication(
  data: WorkAbroadApplication
): { ok: true; data: WorkAbroadApplication } | { ok: false; errors: WorkAbroadFieldErrors; message: string } {
  const errors: WorkAbroadFieldErrors = {};
  const name = data.name.trim();
  const email = data.email.trim();
  const phone = data.phone.trim();
  const yearsOfExp = data.yearsOfExp.trim();
  const position = data.position.trim();
  const resume = data.resume.trim();

  const nameError = validateNameField(name);
  if (nameError) errors.name = nameError;

  const emailError = validateEmailField(email);
  if (emailError) errors.email = emailError;

  const phoneError = validatePhoneField(phone);
  if (phoneError) errors.phone = phoneError;

  if (!yearsOfExp) {
    errors.yearsOfExp = "Years of experience is required.";
  } else if (!YEARS_OF_EXP_REGEX.test(yearsOfExp)) {
    errors.yearsOfExp = "Enter whole years from 0 to 50.";
  }

  if (!position) {
    errors.position = "Position is required.";
  } else if (position.length < 2 || position.length > 100) {
    errors.position = "Position must be 2–100 characters.";
  } else if (!POSITION_REGEX.test(position)) {
    errors.position =
      "Use letters, numbers, and common punctuation only for the position title.";
  }

  if (!resume) {
    errors.resume = "Resume is required.";
  } else if (!RESUME_FILENAME_REGEX.test(resume)) {
    errors.resume = "Resume must be a PDF, DOC, or DOCX file.";
  }

  const firstError =
    errors.name ??
    errors.email ??
    errors.phone ??
    errors.yearsOfExp ??
    errors.position ??
    errors.resume;

  if (firstError) {
    return { ok: false, errors, message: firstError };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      phone: normalizePhone(phone),
      yearsOfExp,
      position,
      resume,
    },
  };
}
