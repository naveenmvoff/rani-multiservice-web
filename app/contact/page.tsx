"use client";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { submitContactMessage } from "@/lib/contact-form";
import {
  validateContactMessage,
  type ContactFieldErrors,
  MESSAGE_MIN_LENGTH,
  MESSAGE_MAX_LENGTH,
} from "@/lib/contact-validation";
import {
  sanitizePhoneInput,
  sanitizeNameInput,
  shouldBlockNameKeyEvent,
  applyNamePaste,
  PHONE_INPUT_MAX_LENGTH,
  NAME_INPUT_MAX_LENGTH,
} from "@/lib/form-validation";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});

  const clearFieldError = (field: keyof ContactFieldErrors) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      subject: String(data.get("subject") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    const validation = validateContactMessage(payload);
    if (!validation.ok) {
      setFieldErrors(validation.errors);
      setSubmitError(validation.message);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      await submitContactMessage(validation.data);
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-cream text-navy font-sans">

      {/* Hero Banner */}
      <section className="relative pt-40 pb-6 md:pb-24 px-6 md:px-12 bg-navy text-white overflow-hidden text-center">
        <div className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none flex items-center justify-center">
          <svg viewBox="0 0 1000 500" className="w-[150%] md:w-full h-auto max-w-none text-gold fill-current">
            <path d="M250,150 C300,100 400,120 450,180 C500,240 400,300 350,280 C300,260 200,200 250,150 Z" />
            <path d="M600,120 C650,80 750,100 800,160 C850,220 800,300 700,280 C600,260 550,160 600,120 Z" />
          </svg>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <Reveal>
            <h1 className="font-[family:var(--font-playfair)] text-3xl md:text-6xl font-bold mb-6">Contact Us</h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-6 md:mb-10">Get in touch with our team of experts.</p>
          </Reveal>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-20 items-start py-14 md:py-24">

        {/* Contact Info (Left) */}
        <Reveal>
          <div className="space-y-12">
            <div>
              <h1 className="text-4xl md:text-5xl font-[family:var(--font-playfair)] font-bold mb-6 text-navy">Get in Touch</h1>
              <div className="h-1 w-16 bg-gold mb-8"></div>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                We&apos;re here to help you take the next step toward your global education or international career.
              </p>
            </div>

            <div className="space-y-8">
              <div className="pl-6 border-l-4 border-gold">
                <span className="block text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 mb-1">Address</span>
                <span className="text-lg font-medium text-navy leading-relaxed">
                  123 Global Plaza, Business District<br />Metro City, 10001
                </span>
              </div>

              <div className="pl-6 border-l-4 border-gold">
                <span className="block text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 mb-1">Phone</span>
                <span className="text-lg font-medium text-navy">
                  +1 (555) 123-4567
                </span>
              </div>

              <div className="pl-6 border-l-4 border-gold">
                <span className="block text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 mb-1">Email</span>
                <span className="text-lg font-medium text-navy">
                  info@ranimultiservices.com
                </span>
              </div>

              <div className="pl-6 border-l-4 border-gold">
                <span className="block text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 mb-1">Working Hours</span>
                <span className="text-lg font-medium text-navy">
                  Monday – Saturday: 9:00 AM – 6:00 PM<br />Sunday: Closed
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Form (Right) */}
        <Reveal delay={0.2} className="w-full max-w-2xl mt-0 md:mt-12 lg:mt-0">
          <div className="bg-navy p-10 md:p-14 text-white">
            <h2 className="text-xl md:text-3xl font-[family:var(--font-playfair)] font-bold mb-8">{submitted ? "" : "Send Us a Message"}</h2>

            {submitted ? (
              <div className="bg-green-500/10 border-l-4 border-green-500 p-6 text-green-400 font-medium">
                Thank you for reaching out! We&apos;ll get back to you soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8 mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative group">
                    <label className="block text-[10px] tracking-[0.2em] font-bold text-gray-400 uppercase mb-2">Name</label>
                    <input
                      name="name"
                      required
                      minLength={2}
                      maxLength={NAME_INPUT_MAX_LENGTH}
                      autoComplete="name"
                      disabled={submitting}
                      onChange={(e) => {
                        e.target.value = sanitizeNameInput(e.target.value);
                        clearFieldError("name");
                      }}
                      onKeyDown={(e) => {
                        if (shouldBlockNameKeyEvent(e)) e.preventDefault();
                      }}
                      onPaste={(e) => {
                        e.preventDefault();
                        applyNamePaste(e.currentTarget, e.clipboardData.getData("text"));
                        clearFieldError("name");
                      }}
                      aria-invalid={!!fieldErrors.name}
                      className={`w-full bg-transparent border-0 border-b px-0 py-2 text-white focus:outline-none focus:ring-0 focus:border-gold transition-colors disabled:opacity-60 ${
                        fieldErrors.name ? "border-red-400/80" : "border-white/20"
                      }`}
                      type="text"
                    />
                    {fieldErrors.name && (
                      <p className="text-xs text-red-300 mt-1.5">{fieldErrors.name}</p>
                    )}
                  </div>
                  <div className="relative group">
                    <label className="block text-[10px] tracking-[0.2em] font-bold text-gray-400 uppercase mb-2">Email</label>
                    <input
                      name="email"
                      required
                      autoComplete="email"
                      disabled={submitting}
                      onChange={() => clearFieldError("email")}
                      aria-invalid={!!fieldErrors.email}
                      className={`w-full bg-transparent border-0 border-b px-0 py-2 text-white focus:outline-none focus:ring-0 focus:border-gold transition-colors disabled:opacity-60 ${
                        fieldErrors.email ? "border-red-400/80" : "border-white/20"
                      }`}
                      type="email"
                    />
                    {fieldErrors.email && (
                      <p className="text-xs text-red-300 mt-1.5">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative group">
                    <label className="block text-[10px] tracking-[0.2em] font-bold text-gray-400 uppercase mb-2">Phone</label>
                    <input
                      name="phone"
                      required
                      inputMode="numeric"
                      autoComplete="tel"
                      placeholder="e.g. 9876543210"
                      maxLength={PHONE_INPUT_MAX_LENGTH}
                      disabled={submitting}
                      onChange={(e) => {
                        e.target.value = sanitizePhoneInput(e.target.value);
                        clearFieldError("phone");
                      }}
                      onKeyDown={(e) => {
                        if (e.ctrlKey || e.metaKey || e.altKey) return;
                        const allowed = [
                          "Backspace",
                          "Delete",
                          "Tab",
                          "ArrowLeft",
                          "ArrowRight",
                          "ArrowUp",
                          "ArrowDown",
                          "Home",
                          "End",
                        ];
                        if (allowed.includes(e.key)) return;
                        if (!/^\d$/.test(e.key)) e.preventDefault();
                      }}
                      onPaste={(e) => {
                        e.preventDefault();
                        const pasted = e.clipboardData.getData("text");
                        const input = e.currentTarget;
                        const start = input.selectionStart ?? input.value.length;
                        const end = input.selectionEnd ?? input.value.length;
                        input.value = sanitizePhoneInput(
                          input.value.slice(0, start) + pasted + input.value.slice(end)
                        );
                        clearFieldError("phone");
                      }}
                      aria-invalid={!!fieldErrors.phone}
                      className={`w-full bg-transparent border-0 border-b px-0 py-2 text-white placeholder:text-white/30 focus:outline-none focus:ring-0 focus:border-gold transition-colors disabled:opacity-60 ${
                        fieldErrors.phone ? "border-red-400/80" : "border-white/20"
                      }`}
                      type="text"
                    />
                    {fieldErrors.phone && (
                      <p className="text-xs text-red-300 mt-1.5">{fieldErrors.phone}</p>
                    )}
                  </div>
                  <div className="relative group">
                    <label className="block text-[10px] tracking-[0.2em] font-bold text-gray-400 uppercase mb-2">Subject</label>
                    <input
                      name="subject"
                      required
                      minLength={2}
                      maxLength={120}
                      disabled={submitting}
                      onChange={() => clearFieldError("subject")}
                      aria-invalid={!!fieldErrors.subject}
                      className={`w-full bg-transparent border-0 border-b px-0 py-2 text-white focus:outline-none focus:ring-0 focus:border-gold transition-colors disabled:opacity-60 ${
                        fieldErrors.subject ? "border-red-400/80" : "border-white/20"
                      }`}
                      type="text"
                      placeholder="e.g. Need Help"
                    />
                    {fieldErrors.subject && (
                      <p className="text-xs text-red-300 mt-1.5">{fieldErrors.subject}</p>
                    )}
                  </div>
                </div>

                <div className="relative group">
                  <label className="block text-[10px] tracking-[0.2em] font-bold text-gray-400 uppercase mb-2">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    minLength={MESSAGE_MIN_LENGTH}
                    maxLength={MESSAGE_MAX_LENGTH}
                    disabled={submitting}
                    onChange={() => clearFieldError("message")}
                    aria-invalid={!!fieldErrors.message}
                    className={`w-full bg-transparent border-0 border-b px-0 py-2 text-white focus:outline-none focus:ring-0 focus:border-gold transition-colors resize-none disabled:opacity-60 ${
                      fieldErrors.message ? "border-red-400/80" : "border-white/20"
                    }`}
                  />
                  {fieldErrors.message && (
                    <p className="text-xs text-red-300 mt-1.5">{fieldErrors.message}</p>
                  )}
                </div>

                {submitError && (
                  <p className="text-sm text-red-300 bg-red-500/10 border-l-4 border-red-400 px-4 py-3">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gold text-navy hover:bg-white hover:text-navy transition-colors font-bold uppercase tracking-widest text-sm py-5 mt-6 border-none disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? "Sending…" : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </Reveal>

      </div>
    </div>
  );
}
