/** Public contact details shown on Contact page and Footer. */
export const CONTACT = {
  email: "ranimultiservice@gmail.com",
  phone: "+91 79043 35340",
  addressLines: [
    "AVR COMPLEX,",
    "#254/103,Bhartha Matha Street,",
    "East Tambaram, Chennai - 59",
  ],
} as const;


/** WhatsApp numbers in E.164 digits (country code + number, no + or spaces). */
export const WHATSAPP_NUMBERS = {
  studyAbroad: "917904335340",
  workAbroad: "919444723778",
} as const;

export const WHATSAPP_MESSAGES = {
  studyAbroadConsult:
    "Hi, I would like to get a free consultation for studying abroad.",
  workAbroadConsult:
    "Hi, I am interested in Work Abroad opportunities. Please guide me.",
  about: "Hi, I would like to know more about Rani Multi Services.",
} as const;

export function whatsappUrl(
  phone: (typeof WHATSAPP_NUMBERS)[keyof typeof WHATSAPP_NUMBERS],
  message: string,
): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_LINKS = {
  studyAbroadConsult: whatsappUrl(
    WHATSAPP_NUMBERS.studyAbroad,
    WHATSAPP_MESSAGES.studyAbroadConsult,
  ),
  workAbroadConsult: whatsappUrl(
    WHATSAPP_NUMBERS.workAbroad,
    WHATSAPP_MESSAGES.workAbroadConsult,
  ),
  about: whatsappUrl(WHATSAPP_NUMBERS.workAbroad, WHATSAPP_MESSAGES.about),
  /** Work Abroad page CTA (uses study-abroad line). */
  workAbroadPageConsult: whatsappUrl(
    WHATSAPP_NUMBERS.workAbroad,
    WHATSAPP_MESSAGES.workAbroadConsult,
  ),
} as const;
