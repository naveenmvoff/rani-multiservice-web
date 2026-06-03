"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { WHATSAPP_LINKS } from "@/lib/constants";
import { EASING, DURATION, staggerContainerSlow } from "@/lib/motion";
import { submitWorkAbroadApplication } from "@/lib/work-abroad-form";
import {
  validateWorkAbroadApplication,
  validateResumeFile,
  sanitizeYearsOfExpInput,
  type WorkAbroadFieldErrors,
  RESUME_ACCEPT,
} from "@/lib/work-abroad-validation";
import {
  sanitizePhoneInput,
  sanitizeNameInput,
  shouldBlockNameKeyEvent,
  applyNamePaste,
  PHONE_INPUT_MAX_LENGTH,
  NAME_INPUT_MAX_LENGTH,
} from "@/lib/form-validation";

const COUNTRIES = [
  { name: "Europe & Schengen Region", code: "eu" },
  // { name: "Turkey", code: "tr" },
  { name: "Russia", code: "ru" },
  { name: "UAE", code: "ae" },
  { name: "Saudi Arabia", code: "sa" },
  { name: "Qatar", code: "qa" },
  { name: "Canada", code: "ca" },
  { name: "Australia", code: "au" },
];

const INDUSTRIES = [
  {
    name: "Construction & Engineering",
    desc: "Civil, structural & site engineering roles",
    image: "/images/work-abroad/Construction & Engineering.jpg",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
        <path d="M3 21h18M3 18h18M5 18V9l7-6 7 6v9" />
        <path d="M9 21v-6h6v6" />
        <path d="M12 3v3" />
      </svg>
    ),
  },
  {
    name: "Oil & Gas",
    desc: "Upstream, midstream & downstream operations",
    image: "/images/work-abroad/Oil & Gas.jpg",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
        <path d="M12 2v6" />
        <path d="M8 8h8l1 4H7l1-4z" />
        <path d="M7 12v4a5 5 0 0010 0v-4" />
        <path d="M9 16h6" />
        <circle cx="12" cy="20" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Shipyard",
    desc: "Marine engineering & vessel operations",
    image: "/images/work-abroad/Shipyard.jpg",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
        <path d="M3 17l3-8h12l3 8" />
        <path d="M3 17c0 2 1.5 3 3 3h12c1.5 0 3-1 3-3" />
        <path d="M9 9V5h6v4" />
        <path d="M12 5V2" />
        <path d="M12 2l-2 3h4l-2-3z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Warehousing & Logistics",
    desc: "Warehouse operations, inventory & order management",
    image: "/images/work-abroad/Warehousing & Logistics.jpg",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <path d="M9 22V12h6v10" />
        <circle cx="12" cy="7" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Manufacturing & Factory Jobs",
    desc: "Production, assembly & plant operations",
    image: "/images/work-abroad/Manufacturing & Factory Jobs.jpg",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
        <path d="M2 20V8l5-4v4l5-4v4l5-4v16H2z" />
        <path d="M17 20V8" />
        <rect x="19" y="4" width="3" height="16" rx="0.5" />
        <path d="M5 13h2M5 16h2M10 13h2M10 16h2" />
      </svg>
    ),
  },
  {
    name: "Healthcare & Support Services",
    desc: "Medical, nursing & care support roles",
    image: "/images/work-abroad/Healthcare & Support Services.jpg",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
];

const PARTNER_POINTS = [
  {
    point: "Genuine overseas job opportunities",
    icon: <svg className="w-6 h-6 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
  },
  {
    point: "Fast and transparent recruitment process",
    icon: <svg className="w-6 h-6 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
  },
  {
    point: "Interview coordination and documentation support",
    icon: <svg className="w-6 h-6 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
  },
  {
    point: "Visa processing assistance",
    icon: <svg className="w-6 h-6 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2" /></svg>
  },
  {
    point: "Travel and deployment guidance",
    icon: <svg className="w-6 h-6 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
  },
  {
    point: "Candidate support throughout the journey",
    icon: <svg className="w-6 h-6 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
  },
];

const WHY_US = [
  {
    point: "10+ Years Industry Experience",
    accentIcon: "text-sky-600",
    accentBg: "from-sky-50 to-blue-100",
    accentBorder: "border-sky-200",
    icon: (
      <svg className="w-7 h-7 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    point: "Genuine International Opportunities",
    accentIcon: "text-indigo-600",
    accentBg: "from-indigo-50 to-violet-100",
    accentBorder: "border-indigo-200",
    icon: (
      <svg className="w-7 h-7 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
  },
  {
    point: "End-to-End Recruitment Support",
    accentIcon: "text-emerald-600",
    accentBg: "from-emerald-50 to-teal-100",
    accentBorder: "border-emerald-200",
    icon: (
      <svg className="w-7 h-7 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    point: "Skilled & Professional Team",
    accentIcon: "text-amber-600",
    accentBg: "from-amber-50 to-orange-100",
    accentBorder: "border-amber-200",
    icon: (
      <svg className="w-7 h-7 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    point: "Fast & Reliable Process",
    accentIcon: "text-rose-600",
    accentBg: "from-rose-50 to-pink-100",
    accentBorder: "border-rose-200",
    icon: (
      <svg className="w-7 h-7 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    point: "Ministry of External Affairs Licensed Recruitment Agency",
    accentIcon: "text-blue-700",
    accentBg: "from-blue-50 to-indigo-100",
    accentBorder: "border-blue-200",
    icon: (
      <svg className="w-7 h-7 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    point: "Strong Network Across Europe, CIS & GCC",
    accentIcon: "text-teal-600",
    accentBg: "from-teal-50 to-cyan-100",
    accentBorder: "border-teal-200",
    icon: (
      <svg className="w-7 h-7 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

function WorkAbroadInner() {
  const searchParams = useSearchParams();
  const prefilledPosition = searchParams.get("position") || "";
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<WorkAbroadFieldErrors>({});
  const [position, setPosition] = useState(prefilledPosition);
  const shouldReduce = useReducedMotion();

  const clearFieldError = (field: keyof WorkAbroadFieldErrors) => {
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
    const resumeFile = data.get("resume");

    const resumeError =
      resumeFile instanceof File ? validateResumeFile(resumeFile) : "Resume is required.";

    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      yearsOfExp: String(data.get("yearsOfExp") ?? "").trim(),
      position: position.trim(),
      resume: resumeFile instanceof File ? resumeFile.name : "",
    };

    const validation = validateWorkAbroadApplication(payload);
    const errors: WorkAbroadFieldErrors = validation.ok ? {} : { ...validation.errors };
    if (resumeError) {
      errors.resume = resumeError;
    }

    if (!validation.ok || resumeError) {
      setFieldErrors(errors);
      setSubmitError(
        resumeError ??
          (!validation.ok ? validation.message : "Please fix the errors below.")
      );
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      if (!(resumeFile instanceof File)) {
        setSubmitError("Resume is required.");
        return;
      }
      await submitWorkAbroadApplication(validation.data, resumeFile);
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
      <section className="relative pt-40 pb-12 md:pb-24 px-6 md:px-12 bg-navy text-white overflow-hidden text-center">
        <div className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none flex items-center justify-center">
          <svg viewBox="0 0 1000 500" className="w-[150%] md:w-full h-auto max-w-none text-gold fill-current">
            <path d="M250,150 C300,100 400,120 450,180 C500,240 400,300 350,280 C300,260 200,200 250,150 Z" />
            <path d="M600,120 C650,80 750,100 800,160 C850,220 800,300 700,280 C600,260 550,160 600,120 Z" />
          </svg>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <Reveal>
            <h1 className="font-[family:var(--font-playfair)] text-2xl md:text-6xl font-bold mb-4 md:mb-6">10+ Years of Trusted Overseas Recruitment Excellence</h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10">Connecting skilled professionals with rewarding global careers.</p>
            <a
              href={WHATSAPP_LINKS.workAbroadPageConsult}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gold text-navy font-bold uppercase tracking-widest text-sm px-8 py-4 hover:bg-white transition-colors duration-300"
            >
              Consult Now
            </a>
          </Reveal>
        </div>
      </section>

      {/* Form — centered */}
      <section id="apply" className="py-12 md:py-24 bg-cream">
        <div className="max-w-3xl mx-auto px-6 sm:px-8">
          <Reveal>
            <div className="bg-navy p-10 md:p-12 text-white">
              <h3 className="font-[family:var(--font-playfair)] text-3xl font-bold mb-2 text-center">Apply Now</h3>
              <p className="text-gray-400 text-center mb-8 text-sm tracking-wide">Submit your details and we&apos;ll get back to you shortly.</p>

              {submitted ? (
                <div className="bg-green-500/10 border-l-4 border-green-500 p-6 text-green-400 font-medium">
                  ✓ Your application has been received successfully. We will be in touch!
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8 mt-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="relative group">
                      <label className="block text-[10px] tracking-[0.2em] font-bold text-gray-400 uppercase mb-2">Full Name</label>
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
                      <label className="block text-[10px] tracking-[0.2em] font-bold text-gray-400 uppercase mb-2">Years of Exp.</label>
                      <input
                        name="yearsOfExp"
                        required
                        inputMode="numeric"
                        placeholder="e.g. 5"
                        maxLength={2}
                        disabled={submitting}
                        onChange={(e) => {
                          e.target.value = sanitizeYearsOfExpInput(e.target.value);
                          clearFieldError("yearsOfExp");
                        }}
                        onKeyDown={(e) => {
                          if (e.ctrlKey || e.metaKey || e.altKey) return;
                          const allowed = [
                            "Backspace",
                            "Delete",
                            "Tab",
                            "ArrowLeft",
                            "ArrowRight",
                            "Home",
                            "End",
                          ];
                          if (allowed.includes(e.key)) return;
                          if (!/^\d$/.test(e.key)) e.preventDefault();
                        }}
                        aria-invalid={!!fieldErrors.yearsOfExp}
                        className={`w-full bg-transparent border-0 border-b px-0 py-2 text-white placeholder:text-white/30 focus:outline-none focus:ring-0 focus:border-gold transition-colors disabled:opacity-60 ${
                          fieldErrors.yearsOfExp ? "border-red-400/80" : "border-white/20"
                        }`}
                        type="text"
                      />
                      {fieldErrors.yearsOfExp && (
                        <p className="text-xs text-red-300 mt-1.5">{fieldErrors.yearsOfExp}</p>
                      )}
                    </div>
                  </div>

                  <div className="relative group">
                    <label className="block text-[10px] tracking-[0.2em] font-bold text-gray-400 uppercase mb-2">Position Interested In</label>
                    <input
                      name="position"
                      required
                      minLength={2}
                      maxLength={100}
                      value={position}
                      disabled={submitting}
                      onChange={(e) => {
                        setPosition(e.target.value);
                        clearFieldError("position");
                      }}
                      aria-invalid={!!fieldErrors.position}
                      className={`w-full bg-transparent border-0 border-b px-0 py-2 text-white focus:outline-none focus:ring-0 focus:border-gold transition-colors disabled:opacity-60 ${
                        fieldErrors.position ? "border-red-400/80" : "border-white/20"
                      }`}
                      type="text"
                      placeholder={prefilledPosition ? "" : "e.g. Construction Site Supervisor"}
                    />
                    {prefilledPosition && (
                      <p className="text-gold text-[10px] mt-1 tracking-wide">✓ Auto-filled from your job selection</p>
                    )}
                    {fieldErrors.position && (
                      <p className="text-xs text-red-300 mt-1.5">{fieldErrors.position}</p>
                    )}
                  </div>

                  <div className="relative group">
                    <label className="block text-[10px] tracking-[0.2em] font-bold text-gray-400 uppercase mb-2">Upload Resume (PDF/DOC)</label>
                    <input
                      name="resume"
                      required
                      accept={RESUME_ACCEPT}
                      disabled={submitting}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const err = validateResumeFile(file);
                          if (err) {
                            setFieldErrors((prev) => ({ ...prev, resume: err }));
                          } else {
                            clearFieldError("resume");
                          }
                        } else {
                          clearFieldError("resume");
                        }
                      }}
                      aria-invalid={!!fieldErrors.resume}
                      className={`w-full bg-transparent border-0 border-b px-0 py-2 text-white focus:outline-none focus:ring-0 focus:border-gold transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-none file:border-0 file:text-xs file:font-bold file:uppercase file:tracking-widest file:bg-white file:text-navy hover:file:bg-gold transition-all disabled:opacity-60 ${
                        fieldErrors.resume ? "border-red-400/80" : "border-white/20"
                      }`}
                      type="file"
                    />
                    {fieldErrors.resume && (
                      <p className="text-xs text-red-300 mt-1.5">{fieldErrors.resume}</p>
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
                    className="w-full bg-gold text-navy hover:bg-white hover:text-navy transition-colors font-bold uppercase tracking-[0.15em] text-sm py-5 mt-6 border-none disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? "Submitting…" : "Submit"}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-10 md:py-24 bg-cream">
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <Reveal variant="up">
            <h2 className="font-[family:var(--font-playfair)] text-4xl md:text-5xl font-bold mb-5 text-center text-navy">Why Choose Us</h2>
            <div className="w-16 h-1 bg-slate-300 mb-4 mx-auto"></div>
            <p className="text-center text-gray-600 text-sm md:text-base max-w-2xl mx-auto mb-10 md:mb-14 leading-relaxed">
              We combine expert recruitment, transparent process, and candidate-first care to make your work-abroad journey smooth and confident.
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
                  className={`shrink-0 h-12 w-12 md:h-14 md:w-14 rounded-xl bg-gradient-to-br ${item.accentBg} border ${item.accentBorder} flex items-center justify-center ${item.accentIcon}`}
                  whileInView={shouldReduce ? {} : { scale: [0.96, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, ease: EASING }}
                >
                  <motion.div
                    className="group-hover:scale-110 transition-transform"
                    transition={{ duration: 0.2 }}
                  >
                    {item.icon}
                  </motion.div>
                </motion.div>
                <div className="flex-1 min-w-0">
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

      {/* Stats Strip — LIGHT */}
      <section className="relative bg-cream overflow-hidden py-16 px-6 md:px-12 border-y border-navy/10">
        <div className="relative max-w-5xl mx-auto grid grid-cols-3 sm:flex sm:flex-row justify-center items-stretch sm:items-center gap-1 sm:gap-0">

          {/* Years */}
          <Reveal delay={0.1} className="flex flex-col items-center text-center px-1 sm:px-14 py-3 sm:py-0 w-full border-0 rounded-none bg-transparent sm:bg-white/80">
            <CountUp
              target={10}
              suffix="+"
              className="font-[family:var(--font-playfair)] text-3xl min-[360px]:text-4xl sm:text-6xl font-black text-gold leading-none mb-1 sm:mb-2 block"
            />
            <div className="text-[8px] min-[360px]:text-[9px] sm:text-[11px] font-bold tracking-[0.08em] min-[360px]:tracking-[0.16em] sm:tracking-[0.3em] uppercase text-navy/50 mt-1">Years of Experience</div>
          </Reveal>

          {/* Placements */}
          <Reveal delay={0.2} className="flex flex-col items-center text-center px-1 sm:px-14 py-3 sm:py-0 w-full border-0 rounded-none bg-transparent sm:bg-white/80">
            <CountUp
              target={1000}
              suffix="+"
              className="font-[family:var(--font-playfair)] text-3xl min-[360px]:text-4xl sm:text-6xl font-black text-gold leading-none mb-1 sm:mb-2 block"
            />
            <div className="text-[8px] min-[360px]:text-[9px] sm:text-[11px] font-bold tracking-[0.08em] min-[360px]:tracking-[0.16em] sm:tracking-[0.3em] uppercase text-navy/50 mt-1">Successful Placements</div>
          </Reveal>

          {/* Countries */}
          <Reveal delay={0.3} className="flex flex-col items-center text-center px-1 sm:px-14 py-3 sm:py-0 w-full border-0 rounded-none bg-transparent sm:bg-white/80">
            <CountUp
              target={30}
              suffix="+"
              className="font-[family:var(--font-playfair)] text-3xl min-[360px]:text-4xl sm:text-6xl font-black text-gold leading-none mb-1 sm:mb-2 block"
            />
            <div className="text-[8px] min-[360px]:text-[9px] sm:text-[11px] font-bold tracking-[0.08em] min-[360px]:tracking-[0.16em] sm:tracking-[0.3em] uppercase text-navy/50 mt-1">Countries Worldwide</div>
          </Reveal>

        </div>
      </section>

      {/* Bridging Global Talent */}
      <section className="py-12 md:py-24 w-full bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 gap-16 items-center">
          <Reveal delay={0.2}>
            <h2 className="font-[family:var(--font-playfair)] text-2xl md:text-4xl mb-6 font-bold text-gray-900 text-center">Bridging Global Talent</h2>
            <div className="w-16 h-1 bg-gold mb-8 mx-auto"></div>
            <p className="text-lg text-gray-600 leading-relaxed text-center max-w-3xl mx-auto">
              At Rani Multi Services, we specialize in connecting skilled professionals with rewarding international career opportunities. With over 10 years of experience in the overseas manpower and recruitment industry, we have successfully placed thousands of candidates across multiple countries and industries.
            </p>
          </Reveal>
        </div>
      </section>


      {/* Countries */}
      <section className="py-8 md:py-24 bg-cream border-y border-navy/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Reveal variant="up">
            <h2 className="font-[family:var(--font-playfair)] text-4xl font-bold mb-6 text-center text-navy">Countries</h2>
            <div className="w-16 h-1 bg-gold mb-16 mx-auto"></div>
          </Reveal>

          <div className="md:hidden overflow-hidden -mx-2 px-2">
            <motion.div
              className="flex w-max gap-4"
              animate={shouldReduce ? {} : { x: ["0%", "-50%"] }}
              transition={shouldReduce ? {} : { duration: 24, ease: "linear", repeat: Infinity }}
            >
              {[...COUNTRIES, ...COUNTRIES].map((dest, i) => (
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
            {COUNTRIES.map((dest, i) => (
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
                    // width={96}
                    // height={64}
                    width={92}
                    height={92}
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
                {i < COUNTRIES.length - 1 && (
                  <div className="w-px h-28 bg-navy/20 mx-1 self-center" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trusted Partner — LIGHT */}
      <section className="py-8 md:py-24 bg-cream border-y border-navy/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Reveal>
            <h2 className="font-[family:var(--font-playfair)] text-2xl md:text-4xl font-bold mb-6 text-center text-navy">Your Trusted Partner</h2>
            <div className="w-16 h-1 bg-gold mb-12 mx-auto"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
              {PARTNER_POINTS.map((item, i) => (
                <div key={i} className="flex items-center gap-4 px-6 py-4 border border-navy/15 hover:border-gold hover:bg-gold/5 transition-all duration-300 bg-white shadow-sm">
                  <div className="shrink-0">{item.icon}</div>
                  <p className="text-base font-medium text-navy/80">{item.point}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Industries */}
      <section className="py-14 md:py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <Reveal variant="up">
            <h2 className="font-[family:var(--font-playfair)] text-4xl font-bold mb-4 text-center text-gray-900">Industries</h2>
            <div className="w-16 h-1 bg-slate-300 mb-4 mx-auto"></div>
            <p className="text-center text-gray-600 max-w-2xl mx-auto text-sm md:text-base mb-8 md:mb-12">
              End-to-end support from recruitment to deployment. On desktop, hover cards to preview industry visuals.
            </p>
          </Reveal>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 mb-3 md:mb-5 max-w-4xl mx-auto"
            variants={staggerContainerSlow}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {INDUSTRIES.slice(0, 3).map((industry, i) => (
              <motion.div
                key={industry.name}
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
                        <img src={industry.image} alt={`${industry.name} thumbnail`} className="w-full h-full object-cover object-top" />
                      </div>
                      <p className="font-semibold text-sm md:text-base leading-snug text-gray-800 group-hover:text-navy transition-colors duration-200 text-center">
                        {industry.name}
                      </p>
                      <p className="text-xs text-gray-500 leading-relaxed text-center mt-2 md:line-clamp-none">
                        {industry.desc}
                      </p>
                    </div>
                  </div>
                  <div className="absolute inset-0 rounded-xl overflow-hidden [transform:rotateY(-180deg)] [backface-visibility:hidden] shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={industry.image} alt={`${industry.name} preview`} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                    <p className="absolute bottom-3 left-3 right-3 text-white text-xs md:text-sm font-semibold leading-snug">
                      {industry.name}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-5"
            variants={staggerContainerSlow}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {INDUSTRIES.slice(3).map((industry, i) => (
              <motion.div
                key={industry.name}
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
                        <img src={industry.image} alt={`${industry.name} thumbnail`} className="w-full h-full object-cover object-top" />
                      </div>
                      <p className="font-semibold text-sm md:text-base leading-snug text-gray-800 group-hover:text-navy transition-colors duration-200 text-center">
                        {industry.name}
                      </p>
                      <p className="text-xs text-gray-500 leading-relaxed text-center mt-2 md:line-clamp-none">
                        {industry.desc}
                      </p>
                    </div>
                  </div>
                  <div className="absolute inset-0 rounded-xl overflow-hidden [transform:rotateY(-180deg)] [backface-visibility:hidden] shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={industry.image} alt={`${industry.name} preview`} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                    <p className="absolute bottom-3 left-3 right-3 text-white text-xs md:text-sm font-semibold leading-snug">
                      {industry.name}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

    </div>
  );
}

export default function WorkAbroad() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <WorkAbroadInner />
    </Suspense>
  );
}
