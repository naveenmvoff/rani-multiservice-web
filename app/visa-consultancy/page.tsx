"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { EASING, DURATION, staggerContainerSlow } from "@/lib/motion";
import { WHATSAPP_LINKS } from "@/lib/constants";

const DESTINATIONS = [
  { name: "Europe & Schengen Region", code: "eu" },
  { name: "Canada", code: "ca" },
  { name: "Australia", code: "au" },
  { name: "UK", code: "gb" },
  { name: "USA", code: "us" },
  { name: "Russia", code: "ru" },
];

const SERVICES = [
  {
    label: "Work Visas",
    image: "/images/Visa Consultancy/Work Visas.jpg",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "Student Visas",
    image: "/images/Visa Consultancy/Student Visas.png",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    label: "Documentation Verification",
    image: "/images/Visa Consultancy/Documentation Verification.png",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    label: "Application Processing",
    image: "/images/Visa Consultancy/Application Processing.png",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    label: "Interview Preparation",
    image: "/images/Visa Consultancy/Interview Preparation.jpg",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
      </svg>
    ),
  },
  {
    label: "Compliance Support",
    image: "/images/Visa Consultancy/Compliance Support.jpg",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

const WHY_US = [
  {
    title: "Dedicated Consultants",
    desc: "Personalized support throughout the visa journey.",
    accentIcon: "text-sky-600",
    accentBg: "from-sky-50 to-blue-100",
    accentBorder: "border-sky-200",
    icon: (
      <svg className="w-7 h-7 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    title: "Transparent Communication",
    desc: "Regular updates and clear guidance every step of the way.",
    accentIcon: "text-indigo-600",
    accentBg: "from-indigo-50 to-violet-100",
    accentBorder: "border-indigo-200",
    icon: (
      <svg className="w-7 h-7 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    title: "Competitive Fees",
    desc: "Affordable solutions for your visa needs.",
    accentIcon: "text-emerald-600",
    accentBg: "from-emerald-50 to-teal-100",
    accentBorder: "border-emerald-200",
    icon: (
      <svg className="w-7 h-7 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Reliable Track Record",
    desc: "A wealth of experience and successful visa applications.",
    accentIcon: "text-amber-600",
    accentBg: "from-amber-50 to-orange-100",
    accentBorder: "border-amber-200",
    icon: (
      <svg className="w-7 h-7 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    title: "100% Legal & Fraud-Free",
    desc: "Through MEA-approved processes and partner compliance.",
    accentIcon: "text-blue-700",
    accentBg: "from-blue-50 to-indigo-100",
    accentBorder: "border-blue-200",
    icon: (
      <svg className="w-7 h-7 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

export default function VisaConsultancy() {
  const shouldReduce = useReducedMotion();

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
            <p className="text-gold text-xs font-bold uppercase tracking-[0.3em] mb-4">Rani Multi Services</p>
            <h1 className="font-[family:var(--font-playfair)] text-3xl md:text-6xl font-bold mb-6 leading-tight">
              Easy Visas. Smooth Journeys.
            </h1>
            <p className="text-gray-300 text-base md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Get in touch for a free consultation and let our visa experts make your application process simple, smooth, and stress-free.
            </p>
            <a
              href={WHATSAPP_LINKS.workAbroadConsult}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gold text-navy font-bold uppercase tracking-widest text-sm px-8 py-4 hover:bg-white transition-colors duration-300"
            >
              Consult Now
            </a>
          </Reveal>
        </div>
      </section>

      {/* Writeup */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <Reveal>
            <h2 className="font-[family:var(--font-playfair)] text-3xl md:text-4xl font-bold mb-6 text-navy text-center">
              Your Trusted Visa Partner
            </h2>
            <div className="w-16 h-1 bg-gold mb-8 mx-auto" />
            <p className="text-gray-600 text-base md:text-lg leading-relaxed text-center">
              At Rani Multi Services, our professional visa consultancy services are designed to make your journey smooth, simple, and stress-free. Whether you are applying for a tourist, student, work, or business visa, our experienced consultants provide complete guidance at every step of the process.
            </p>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed text-center mt-4">
              Let our experts handle the complexities while you focus on planning your journey with confidence.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Destinations */}
      <section className="py-12 md:py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Reveal variant="up">
            <h2 className="font-[family:var(--font-playfair)] text-4xl font-bold mb-6 text-center text-navy">
              Destinations
            </h2>
            <div className="w-16 h-1 bg-gold mb-14 mx-auto" />
          </Reveal>

          {/* Mobile: scrolling carousel */}
          <div className="md:hidden overflow-hidden -mx-2 px-2">
            <motion.div
              className="flex w-max gap-4"
              animate={shouldReduce ? {} : { x: ["0%", "-50%"] }}
              transition={shouldReduce ? {} : { duration: 20, ease: "linear", repeat: Infinity }}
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

          {/* Desktop: static grid */}
          <motion.div
            className="hidden md:flex md:flex-wrap md:items-center md:justify-center"
            variants={staggerContainerSlow}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {DESTINATIONS.map((dest, i) => (
              <motion.div
                key={`${dest.name}-${i}`}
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
                {i < DESTINATIONS.length - 1 && (
                  <div className="w-px h-28 bg-navy/20 mx-1 self-center" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <Reveal variant="up">
            <h2 className="font-[family:var(--font-playfair)] text-4xl font-bold mb-5 text-center text-navy">
              Our Services
            </h2>
            <div className="w-16 h-1 bg-slate-300 mb-4 mx-auto" />
            <p className="text-center text-gray-500 text-sm md:text-base max-w-2xl mx-auto mb-12 leading-relaxed">
              End-to-end visa support — from documentation to approval.
            </p>
          </Reveal>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
            variants={staggerContainerSlow}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {SERVICES.map((svc, i) => (
              <motion.div
                key={i}
                className={`group relative rounded-2xl cursor-default overflow-hidden will-hover [perspective:1200px] ${
                  svc.image ? "min-h-[200px]" : ""
                }`}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { duration: DURATION.normal, ease: EASING, delay: i * 0.07 } },
                }}
                whileHover={shouldReduce || !svc.image ? {} : { scale: 1.03, y: -4, boxShadow: "0 8px 30px rgba(16,185,129,0.18)" }}
                transition={{ duration: 0.25, ease: EASING }}
              >
                {svc.image ? (
                  /* Flip card for services with an image */
                  <div className="relative w-full min-h-[200px] rounded-2xl transition-transform duration-500 [transform-style:preserve-3d] md:group-hover:[transform:rotateY(-180deg)]">
                    {/* Front */}
                    <div className="absolute inset-0 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden [backface-visibility:hidden]">
                      <div className="flex flex-col h-full p-5">
                        <div className="relative h-36 rounded-lg overflow-hidden mb-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={svc.image} alt={svc.label} className="w-full h-full object-cover" />
                        </div>
                        <p className="text-base font-semibold text-gray-800 text-center">{svc.label}</p>
                      </div>
                    </div>
                    {/* Back */}
                    <div className="absolute inset-0 rounded-2xl overflow-hidden [transform:rotateY(-180deg)] [backface-visibility:hidden] shadow-sm">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={svc.image} alt={svc.label} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                      <p className="absolute bottom-4 left-4 right-4 text-white text-sm font-semibold leading-snug">{svc.label}</p>
                    </div>
                  </div>
                ) : (
                  /* Standard card for services without an image */
                  <div className="flex items-center px-5 py-5 border border-slate-200 rounded-2xl bg-white shadow-sm hover:border-gold hover:bg-gold/5 transition-all duration-300 h-full">
                    <p className="text-base font-semibold text-gray-800 group-hover:text-navy transition-colors duration-200">
                      {svc.label}
                    </p>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <Reveal variant="up">
            <h2 className="font-[family:var(--font-playfair)] text-4xl md:text-5xl font-bold mb-5 text-center text-navy">
              Why Choose Us
            </h2>
            <div className="w-16 h-1 bg-slate-300 mb-4 mx-auto" />
            <p className="text-center text-gray-600 text-sm md:text-base max-w-2xl mx-auto mb-12 leading-relaxed">
              Our goal is to ensure a hassle-free and transparent experience for every client.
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
                className={`group relative flex items-center gap-4 md:gap-5 px-4 md:px-6 py-4 md:py-5 border border-slate-200 rounded-2xl bg-white shadow-sm overflow-hidden ${
                  i === WHY_US.length - 1 && WHY_US.length % 2 !== 0 ? "md:col-span-2 md:max-w-2xl md:mx-auto" : ""
                }`}
                variants={{
                  hidden: { opacity: 0, x: -12 },
                  visible: { opacity: 1, x: 0, transition: { duration: DURATION.normal, ease: EASING, delay: i * 0.08 } },
                }}
                whileHover={shouldReduce ? {} : {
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
                  {item.icon}
                </motion.div>
                <div className="flex-1 min-w-0">
                  <p className="text-base md:text-lg font-semibold text-gray-800 group-hover:text-navy transition-colors duration-200 leading-snug">
                    {item.title}
                  </p>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-16 md:py-20 bg-navy text-white text-center px-6">
        <Reveal>
          <h2 className="font-[family:var(--font-playfair)] text-3xl md:text-4xl font-bold mb-4">
            Ready to Begin Your Visa Journey?
          </h2>
          <p className="text-gray-300 text-base md:text-lg max-w-xl mx-auto mb-8">
            Reach out today and let our experts guide you every step of the way.
          </p>
          <a
            href={WHATSAPP_LINKS.workAbroadConsult}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold text-navy font-bold uppercase tracking-widest text-sm px-8 py-4 hover:bg-white transition-colors duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.117 1.532 5.845L.057 23.571a.5.5 0 00.608.632l5.9-1.545A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.882a9.876 9.876 0 01-5.032-1.378l-.36-.214-3.733.979.996-3.648-.235-.374A9.869 9.869 0 012.118 12C2.118 6.534 6.534 2.118 12 2.118S21.882 6.534 21.882 12 17.466 21.882 12 21.882z" />
            </svg>
            Consult on WhatsApp
          </a>
        </Reveal>
      </section>

    </div>
  );
}
