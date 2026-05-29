"use client";
import { useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { PageWrapper } from "@/components/PageWrapper";
import { EASING, DURATION, staggerContainerSlow } from "@/lib/motion";
import { submitStudyAbroadEnquiry } from "@/lib/study-abroad-form";
import {
  validateStudyAbroadEnquiry,
  sanitizePhoneInput,
  type StudyAbroadFieldErrors,
  MESSAGE_MAX_LENGTH,
  MESSAGE_MIN_LENGTH,
  PHONE_INPUT_MAX_LENGTH,
} from "@/lib/study-abroad-validation";
import {
  sanitizeNameInput,
  shouldBlockNameKeyEvent,
  applyNamePaste,
  NAME_INPUT_MAX_LENGTH,
} from "@/lib/form-validation";

const DESTINATIONS = [
  { name: "Canada",    code: "ca" },
  { name: "Australia", code: "au" },
  { name: "UK",        code: "gb" },
  { name: "Europe",    code: "eu" },
  { name: "USA",       code: "us" },
  { name: "Russia",    code: "ru" },
  { name: "UAE",       code: "ae" },
];

const SERVICES = [
  {
    title: "University & College Admission Support",
    subtitle: "Right-fit university shortlisting and end-to-end admission help.",
    image: "/images/study-abrod/University & College Admission Support.jpeg",
  },
  {
    title: "Career Counselling",
    subtitle: "Personalized guidance based on your profile and career goals.",
    image: "/images/study-abrod/Career Counselling.jpeg",
  },
  {
    title: "Student Visa Assistance",
    subtitle: "Application filing, interview prep, and visa documentation support.",
    image: "/images/study-abrod/Student Visa Assistance.jpg",
  },
  {
    title: "Course Selection Guidance",
    subtitle: "Choose the best program based on budget and long-term outcomes.",
    image: "/images/study-abrod/Course Selection Guidance.jpg",
  },
  {
    title: "Documentation Support",
    subtitle: "SOP, LOR, forms, and all paperwork handled with accuracy.",
    image: "/images/study-abrod/Documentation Support.jpg",
  },
  {
    title: "IELTS/TOEFL Guidance",
    subtitle: "Structured prep strategy and exam-focused coaching support.",
    image: "/images/study-abrod/IELTS_TOEFL Guidance.jpg",
  },
  {
    title: "Pre-Departure Assistance",
    subtitle: "Travel, stay, and settlement checklist before you fly.",
    image: "/images/study-abrod/Pre-Departure Assistance for college student.jpg",
  },
];

const WHY_US = [
  {
    point: "Trusted Overseas Consultancy",
    icon: (
      <svg className="w-7 h-7 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    point: "Experienced Education Consultants",
    icon: (
      <svg className="w-7 h-7 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
      </svg>
    ),
  },
  {
    point: "Affordable & Transparent Process",
    icon: (
      <svg className="w-7 h-7 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    point: "Wide Range of Universities & Courses",
    icon: (
      <svg className="w-7 h-7 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
  },
  {
    point: "Student-Focused Support",
    icon: (
      <svg className="w-7 h-7 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
];

export default function StudyAbroad() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<StudyAbroadFieldErrors>({});
  const shouldReduce = useReducedMotion();

  const clearFieldError = (field: keyof StudyAbroadFieldErrors) => {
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
      country: String(data.get("country") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    const validation = validateStudyAbroadEnquiry(payload);
    if (!validation.ok) {
      setFieldErrors(validation.errors);
      setSubmitError(validation.message);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      await submitStudyAbroadEnquiry(validation.data);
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
    <PageWrapper>
      <div className="w-full bg-cream text-navy font-sans">

        {/* ── Hero Banner ─────────────────────────────────────────────────── */}
        <section className="relative pt-40 pb-20 md:pb-24 px-6 md:px-12 bg-navy text-white overflow-hidden text-center">
          {/* Floating SVG blobs */}
          <motion.div
            className="absolute inset-0 z-0 opacity-[0.06] pointer-events-none flex items-center justify-center"
            animate={shouldReduce ? {} : { y: [0, -8, 4, 0] }}
            transition={{ duration: 16, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
          >
            <svg viewBox="0 0 1000 500" className="w-[150%] md:w-full h-auto max-w-none text-gold fill-current">
              <path d="M250,150 C300,100 400,120 450,180 C500,240 400,300 350,280 C300,260 200,200 250,150 Z" />
              <path d="M600,120 C650,80 750,100 800,160 C850,220 800,300 700,280 C600,260 550,160 600,120 Z" />
            </svg>
          </motion.div>

          <div className="relative z-10 max-w-4xl mx-auto">
            {/* Headline revealUp */}
            <Reveal variant="up">
              <h1 className="font-[family:var(--font-playfair)] text-xl md:text-6xl font-bold leading-tight md:leading-[1.05] mb-2 md:mb-6">
                Get Free Consultation Now
              </h1>
            </Reveal>

            {/* Subheading revealScale after headline */}
            <Reveal variant="scale" delay={0.12}>
              <p className="text-gray-300 text-base md:text-xl leading-relaxed max-w-2xl mx-auto mb-8 md:mb-10">
                Start your international education journey with personalized guidance.
              </p>
            </Reveal>

            {/* CTA with bounce-subtle idle */}
            <Reveal delay={0.22}>
              <motion.a
                href={`https://wa.me/919876543210?text=${encodeURIComponent("Hi, I would like to get a free consultation for studying abroad.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-gold text-navy font-bold uppercase tracking-[0.16em] md:tracking-widest text-xs md:text-sm px-6 md:px-8 py-3 md:py-4 transition-colors duration-300 btn-shimmer will-hover"
                whileHover={shouldReduce ? {} : { scale: 1.02, y: -1, backgroundColor: "#ffffff" }}
                whileTap={shouldReduce ? {} : { scale: 0.99 }}
                animate={shouldReduce ? {} : { y: [0, -2, 0] }}
                transition={{ delay: 1.5, duration: 0.6, repeat: Infinity, repeatDelay: 5.4 }}
              >
                Consult Now
              </motion.a>
            </Reveal>
          </div>
        </section>

        {/* ── Form — centered ──────────────────────────────────────────────── */}
        <section id="enquiry" className="py-8 md:py-24 bg-cream">
          <div className="max-w-3xl mx-auto px-6 sm:px-8">
            <Reveal variant="scale">
              <div className="bg-navy p-7 sm:p-10 md:p-14 text-white">
                <h2 className="text-xl md:text-3xl font-[family:var(--font-playfair)] font-bold leading-tight mb-2 text-center">Start Your Journey</h2>
                <p className="text-gray-300 text-center mb-7 md:mb-8 text-base md:text-sm leading-relaxed md:leading-normal tracking-normal md:tracking-wide">Fill in the form below and we&apos;ll reach out to you shortly.</p>

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.24, ease: EASING }}
                      className="bg-green-500/10 border-l-4 border-green-500 p-6 text-green-400 font-medium"
                    >
                      ✓ Your consultation request has been received. We will contact you shortly!
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      className="space-y-8 mt-6"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="relative group form-field input-underline">
                          <label className="block text-[11px] md:text-[10px] tracking-[0.14em] md:tracking-[0.2em] font-bold text-gray-300 md:text-gray-400 uppercase mb-2">Full Name</label>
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
                            className={`w-full bg-transparent border-0 border-b px-0 py-2.5 md:py-2 text-base md:text-sm text-white focus:outline-none focus:ring-0 focus:border-gold transition-colors disabled:opacity-60 ${
                              fieldErrors.name ? "border-red-400/80" : "border-white/25 md:border-white/20"
                            }`}
                            type="text"
                          />
                          {fieldErrors.name && (
                            <p className="text-xs text-red-300 mt-1.5">{fieldErrors.name}</p>
                          )}
                        </div>
                        <div className="relative group form-field input-underline">
                          <label className="block text-[11px] md:text-[10px] tracking-[0.14em] md:tracking-[0.2em] font-bold text-gray-300 md:text-gray-400 uppercase mb-2">Email</label>
                          <input
                            name="email"
                            required
                            autoComplete="email"
                            disabled={submitting}
                            onChange={() => clearFieldError("email")}
                            aria-invalid={!!fieldErrors.email}
                            className={`w-full bg-transparent border-0 border-b px-0 py-2.5 md:py-2 text-base md:text-sm text-white focus:outline-none focus:ring-0 focus:border-gold transition-colors disabled:opacity-60 ${
                              fieldErrors.email ? "border-red-400/80" : "border-white/25 md:border-white/20"
                            }`}
                            type="email"
                          />
                          {fieldErrors.email && (
                            <p className="text-xs text-red-300 mt-1.5">{fieldErrors.email}</p>
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="relative group form-field input-underline">
                          <label className="block text-[11px] md:text-[10px] tracking-[0.14em] md:tracking-[0.2em] font-bold text-gray-300 md:text-gray-400 uppercase mb-2">Phone</label>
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
                              const next = sanitizePhoneInput(
                                input.value.slice(0, start) + pasted + input.value.slice(end)
                              );
                              input.value = next;
                              clearFieldError("phone");
                            }}
                            aria-invalid={!!fieldErrors.phone}
                            className={`w-full bg-transparent border-0 border-b px-0 py-2.5 md:py-2 text-base md:text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-0 focus:border-gold transition-colors disabled:opacity-60 ${
                              fieldErrors.phone ? "border-red-400/80" : "border-white/25 md:border-white/20"
                            }`}
                            type="text"
                          />
                          {fieldErrors.phone && (
                            <p className="text-xs text-red-300 mt-1.5">{fieldErrors.phone}</p>
                          )}
                        </div>
                        <div className="relative group form-field input-underline">
                          <label className="block text-[11px] md:text-[10px] tracking-[0.14em] md:tracking-[0.2em] font-bold text-gray-300 md:text-gray-400 uppercase mb-2">Country of Interest</label>
                          <select
                            name="country"
                            required
                            disabled={submitting}
                            onChange={() => clearFieldError("country")}
                            aria-invalid={!!fieldErrors.country}
                            className={`w-full bg-navy border-0 border-b px-0 py-2.5 md:py-2 text-base md:text-sm text-white focus:outline-none focus:ring-0 focus:border-gold transition-colors appearance-none cursor-pointer disabled:opacity-60 ${
                              fieldErrors.country ? "border-red-400/80" : "border-white/25 md:border-white/20"
                            }`}
                          >
                            <option value="">Select a country</option>
                            {DESTINATIONS.map(d => <option key={d.name} value={d.name}>{d.name}</option>)}
                          </select>
                          {fieldErrors.country && (
                            <p className="text-xs text-red-300 mt-1.5">{fieldErrors.country}</p>
                          )}
                        </div>
                      </div>
                      <div className="relative group form-field input-underline">
                        <label className="block text-[11px] md:text-[10px] tracking-[0.14em] md:tracking-[0.2em] font-bold text-gray-300 md:text-gray-400 uppercase mb-2">Message</label>
                        <textarea
                          name="message"
                          required
                          rows={4}
                          minLength={MESSAGE_MIN_LENGTH}
                          maxLength={MESSAGE_MAX_LENGTH}
                          disabled={submitting}
                          onChange={() => clearFieldError("message")}
                          aria-invalid={!!fieldErrors.message}
                          className={`w-full bg-transparent border-0 border-b px-0 py-2 md:py-2 text-base md:text-sm leading-6 align-top text-white focus:outline-none focus:ring-0 focus:border-gold transition-colors resize-none disabled:opacity-60 ${
                            fieldErrors.message ? "border-red-400/80" : "border-white/25 md:border-white/20"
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
                      <motion.button
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-gold text-navy font-bold uppercase tracking-[0.14em] md:tracking-widest text-xs md:text-sm py-4 md:py-5 mt-6 border-none btn-shimmer will-hover disabled:opacity-60 disabled:cursor-not-allowed"
                        whileHover={shouldReduce || submitting ? {} : { scale: 1.01, y: -1, boxShadow: "0 8px 30px rgba(16,185,129,0.30)" }}
                        whileTap={shouldReduce || submitting ? {} : { scale: 0.99, boxShadow: "none" }}
                        transition={{ duration: DURATION.fast, ease: EASING }}
                      >
                        {submitting ? "Submitting…" : "Submit"}
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Shaping Global Futures ───────────────────────────────────────── */}
        <section className="py-20 bg-gray-50 border-y border-gray-100">
          <div className="max-w-3xl mx-auto px-6 sm:px-8">
            <Reveal variant="skew">
              <h2 className="text-4xl md:text-5xl font-[family:var(--font-playfair)] font-bold mb-6 text-gray-900 text-center">Shaping Global Futures</h2>
              <div className="h-1 w-16 bg-gold mb-8 mx-auto"></div>
              <p className="text-gray-600 text-lg leading-relaxed text-center">
                At Rani Multi Services, we help students achieve their dream of studying abroad through trusted international education guidance and admission support. With years of experience in overseas consultancy services, we guide students toward globally recognised universities and career-focused education programs.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ── Destinations ─────────────────────────────────────────────────── */}
        <section className="py-24 bg-cream border-y border-navy/10">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <Reveal variant="up">
              <h2 className="font-[family:var(--font-playfair)] text-4xl font-bold mb-6 text-center text-navy">Destinations</h2>
              <div className="w-16 h-1 bg-gold mb-16 mx-auto"></div>
            </Reveal>

            <div className="md:hidden overflow-hidden -mx-2 px-2 pb-2">
              <motion.div
                className="flex w-max gap-4"
                animate={shouldReduce ? {} : { x: ["0%", "-50%"] }}
                transition={shouldReduce ? {} : { duration: 24, ease: "linear", repeat: Infinity }}
              >
                {[...DESTINATIONS, ...DESTINATIONS].map((dest, i) => (
                  <div
                    key={`${dest.code}-${i}`}
                    className="flex flex-col items-center justify-center w-[132px] px-3 py-3 rounded-xl border border-navy/10 bg-white shadow-sm"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://flagcdn.com/w160/${dest.code}.png`}
                      alt={`${dest.name} flag`}
                      width={96}
                      height={64}
                      className="mb-2 object-cover shadow-md rounded-sm"
                    />
                    <span className="text-navy font-semibold text-sm leading-none">{dest.name}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              className="hidden md:flex md:flex-wrap md:items-center md:justify-center"
              variants={staggerContainerSlow}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >
              {DESTINATIONS.map((dest, i) => (
                <motion.div
                  key={dest.code}
                  className="flex items-center"
                  variants={{
                    hidden: { opacity: 0, y: 14 },
                    visible: { opacity: 1, y: 0, transition: { duration: DURATION.normal, ease: EASING } },
                  }}
                >
                  <div className="flex flex-col items-center px-6 py-2 group cursor-pointer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <motion.img
                      src={`https://flagcdn.com/w160/${dest.code}.png`}
                      alt={`${dest.name} flag`}
                      width={96}
                      height={64}
                      className="mb-3 object-cover shadow-md rounded-sm will-hover"
                      whileHover={shouldReduce ? {} : { scale: 1.05, filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.18))" }}
                      transition={{ duration: 0.2, ease: EASING }}
                    />
                    <motion.span
                      className="text-navy font-semibold text-sm"
                      whileHover={shouldReduce ? {} : { letterSpacing: "0.06em" }}
                      transition={{ duration: 0.2 }}
                    >
                      {dest.name}
                    </motion.span>
                  </div>
                  {i < DESTINATIONS.length - 1 && (
                    <div className="w-px h-28 bg-navy/20 mx-1 self-center" />
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── Our Services ─────────────────────────────────────────────────── */}
        <section className="py-14 md:py-24 bg-gray-50 border-y border-gray-100">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <Reveal variant="up">
              <h2 className="font-[family:var(--font-playfair)] text-4xl font-bold mb-4 text-center text-gray-900">Our Services</h2>
              <div className="w-16 h-1 bg-slate-300 mb-4 mx-auto"></div>
              <p className="text-center text-gray-600 max-w-2xl mx-auto text-sm md:text-base mb-8 md:mb-12">
                End-to-end support from course selection to pre-departure. On desktop, hover cards to preview service visuals.
              </p>
            </Reveal>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 mb-3 md:mb-5 max-w-4xl mx-auto"
              variants={staggerContainerSlow}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {SERVICES.slice(0, 3).map((service, i) => (
                <motion.div
                  key={service.title}
                  className="group relative rounded-xl cursor-default min-h-[220px] md:min-h-[250px] bg-transparent will-hover [perspective:1200px]"
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: { opacity: 1, y: 0, transition: { duration: DURATION.normal, ease: EASING, delay: i * 0.1 } },
                  }}
                  whileHover={shouldReduce ? {} : { scale: 1.03, y: -4, boxShadow: "0 8px 30px rgba(16,185,129,0.22)" }}
                  transition={{ duration: 0.25, ease: EASING }}
                >
                  <div className="relative w-full min-h-[220px] md:min-h-[250px] rounded-xl transition-transform duration-500 [transform-style:preserve-3d] md:group-hover:[transform:rotateY(-180deg)]">
                    <div className="absolute inset-0 rounded-xl border border-gray-200 p-3 md:p-4 bg-white shadow-sm overflow-hidden [backface-visibility:hidden]">
                      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-gold via-emerald-400 to-gold card-top-bar rounded-t-xl" />
                      <div className="flex flex-col h-full">
                        <div className="relative h-24 md:h-32 rounded-lg overflow-hidden mb-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={service.image} alt={`${service.title} thumbnail`} className="w-full h-full object-cover object-top" />
                        </div>
                        <p className="font-semibold text-sm md:text-base leading-snug text-gray-800 group-hover:text-navy transition-colors duration-200 text-center">
                          {service.title}
                        </p>
                        <p className="text-xs text-gray-500 leading-relaxed text-center mt-2 md:line-clamp-none">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="absolute inset-0 rounded-xl overflow-hidden [transform:rotateY(-180deg)] [backface-visibility:hidden] shadow-sm">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={service.image} alt={`${service.title} preview`} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                      <p className="absolute bottom-3 left-3 right-3 text-white text-xs md:text-sm font-semibold leading-snug">
                        {service.title}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-5"
              variants={staggerContainerSlow}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {SERVICES.slice(3).map((service, i) => (
                <motion.div
                  key={service.title}
                  className="group relative rounded-xl cursor-default min-h-[220px] md:min-h-[250px] bg-transparent will-hover [perspective:1200px]"
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: { opacity: 1, y: 0, transition: { duration: DURATION.normal, ease: EASING, delay: i * 0.1 } },
                  }}
                  whileHover={shouldReduce ? {} : { scale: 1.03, y: -4, boxShadow: "0 8px 30px rgba(16,185,129,0.22)" }}
                  transition={{ duration: 0.25, ease: EASING }}
                >
                  <div className="relative w-full min-h-[220px] md:min-h-[250px] rounded-xl transition-transform duration-500 [transform-style:preserve-3d] md:group-hover:[transform:rotateY(-180deg)]">
                    <div className="absolute inset-0 rounded-xl border border-gray-200 p-3 md:p-4 bg-white shadow-sm overflow-hidden [backface-visibility:hidden]">
                      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-gold via-emerald-400 to-gold card-top-bar rounded-t-xl" />
                      <div className="flex flex-col h-full">
                        <div className="relative h-24 md:h-32 rounded-lg overflow-hidden mb-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={service.image} alt={`${service.title} thumbnail`} className="w-full h-full object-cover object-top" />
                        </div>
                        <p className="font-semibold text-sm md:text-base leading-snug text-gray-800 group-hover:text-navy transition-colors duration-200 text-center">
                          {service.title}
                        </p>
                        <p className="text-xs text-gray-500 leading-relaxed text-center mt-2 md:line-clamp-none">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="absolute inset-0 rounded-xl overflow-hidden [transform:rotateY(-180deg)] [backface-visibility:hidden] shadow-sm">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={service.image} alt={`${service.title} preview`} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                      <p className="absolute bottom-3 left-3 right-3 text-white text-xs md:text-sm font-semibold leading-snug">
                        {service.title}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── Why Choose Us ────────────────────────────────────────────────── */}
        <section className="py-20 md:py-24 bg-cream">
          <div className="max-w-5xl mx-auto px-6 md:px-8">
            <Reveal variant="up">
              <h2 className="font-[family:var(--font-playfair)] text-4xl md:text-5xl font-bold mb-5 text-center text-navy">Why Choose Us</h2>
              <div className="w-16 h-1 bg-gold mb-4 mx-auto"></div>
              <p className="text-center text-gray-600 text-sm md:text-base max-w-2xl mx-auto mb-10 md:mb-14 leading-relaxed">
                We combine expert counselling, transparent guidance, and student-first care to make your study-abroad journey smooth and confident.
              </p>
            </Reveal>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5"
              variants={staggerContainerSlow}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {WHY_US.map((item, i) => (
                <motion.div
                  key={i}
                  className={`group relative flex items-center gap-4 md:gap-5 px-4 md:px-6 py-4 md:py-5 border border-slate-200 rounded-2xl bg-white shadow-sm will-hover overflow-hidden ${
                    i === 0 ? "md:col-span-2 md:max-w-2xl md:mx-auto" : ""
                  }`}
                  variants={{
                    hidden:  { opacity: 0, x: -12 },
                    visible: { opacity: 1, x: 0, transition: { duration: DURATION.normal, ease: EASING, delay: i * 0.08 } },
                  }}
                  whileHover={shouldReduce ? {} : {
                    borderColor: "#cbd5e1",
                    backgroundColor: "rgba(248,250,252,0.95)",
                    x: 2,
                    transition: { duration: 0.2 },
                  }}
                >
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-slate-200 via-slate-400 to-slate-200 opacity-80" />
                  <motion.div
                    className="shrink-0 h-12 w-12 md:h-14 md:w-14 rounded-xl bg-gradient-to-br from-white to-slate-100 border border-slate-200 flex items-center justify-center"
                    whileInView={shouldReduce ? {} : { scale: [0.96, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, ease: EASING }}
                  >
                    <motion.div
                      className="group-hover:[filter:hue-rotate(6deg)]"
                      transition={{ duration: 0.2 }}
                    >
                      {item.icon}
                    </motion.div>
                  </motion.div>
                  <div className={`flex-1 min-w-0 ${i === 0 ? "md:text-center" : ""}`}>
                    <p className="text-base md:text-lg font-semibold text-gray-800 group-hover:text-navy transition-colors duration-200 leading-snug">
                      {item.point}
                    </p>
                    <p className="hidden md:block text-sm text-gray-500 mt-1">
                      Personalized guidance with reliable expert support.
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

      </div>
    </PageWrapper>
  );
}
