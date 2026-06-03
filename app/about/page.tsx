"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { PageWrapper } from "@/components/PageWrapper";
import { WHATSAPP_LINKS } from "@/lib/constants";
import { EASING, DURATION, staggerContainerSlow } from "@/lib/motion";

const COMMITMENT = [
  { text: "Transparency & ethical practices", accentIcon: "text-sky-600",     accentBg: "from-sky-50 to-blue-100",     accentBorder: "border-sky-200",    icon: <svg className="w-5 h-5 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg> },
  { text: "Fast and compliant processing",    accentIcon: "text-amber-600",   accentBg: "from-amber-50 to-orange-100", accentBorder: "border-amber-200",  icon: <svg className="w-5 h-5 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg> },
  { text: "Long-term business relationships", accentIcon: "text-indigo-600",  accentBg: "from-indigo-50 to-violet-100",accentBorder: "border-indigo-200", icon: <svg className="w-5 h-5 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg> },
  { text: "Reliable candidate sourcing",      accentIcon: "text-emerald-600", accentBg: "from-emerald-50 to-teal-100", accentBorder: "border-emerald-200",icon: <svg className="w-5 h-5 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg> },
  { text: "Personalized guidance and support", accentIcon: "text-rose-600",   accentBg: "from-rose-50 to-pink-100",    accentBorder: "border-rose-200",   icon: <svg className="w-5 h-5 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg> },
];

const SERVICES = [
  {
    title: "Overseas Placement Services",
    subtitle: "Connecting skilled talent with rewarding jobs across Europe, CIS & GCC.",
    list: ["Construction & Infrastructure","Oil & Gas","Hospitality","Manufacturing","MEP","Healthcare","Logistics & Warehousing","Engineering & Technical Trades","Facility Management"],
    footer: "We ensure the right talent reaches the right employer efficiently and professionally.",
    image: "/images/about/Overseas Placement Services.jpg",
  },
  {
    title: "B2B Recruitment & Visa Consultancy",
    subtitle: "Specialized B2B consultancy for agencies, employers & mobilization partners.",
    preList: ["International recruitment agencies","Overseas employers","Manpower suppliers","Workforce mobilization partners"],
    list: ["Candidate sourcing & screening","Work visa assistance","Documentation support","Recruitment coordination","Trade testing arrangements","Mobilization support","Compliance guidance"],
    footer: "Our network across India, Sri Lanka & Nepal enables projects of any scale.",
    image: "/images/about/B2B Recruitment & Visa Consultancy.jpg",
  },
  {
    title: "Study Abroad Consultancy",
    subtitle: "Expert counselling to help students achieve international education aspirations.",
    list: ["Academic qualifications","Career objectives","Financial considerations","Preferred destinations"],
    footer: "We help identify universities aligned with long-term goals and a smooth visa process.",
    image: "/images/about/Study Abroad Consultancy.jpg",
  },
  {
    title: "Visa Consultancy Services",
    subtitle: "End-to-end visa support — simplified, accurate, hassle-free.",
    list: ["Work visas","Student visas","Documentation verification","Application processing","Interview preparation","Compliance support"],
    footer: "Our goal is to ensure a hassle-free and transparent experience for every client.",
    image: "/images/about/Visa Consultancy Services.jpg",
  },
];



function FlipCard({ svc, i, shouldReduce }: { svc: typeof SERVICES[0]; i: number; shouldReduce: boolean | null }) {
  return (
    <motion.div
      className="group relative rounded-xl cursor-default min-h-[260px] bg-transparent will-hover [perspective:1200px]"
      variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: DURATION.normal, ease: EASING, delay: i * 0.1 } } }}
      whileHover={shouldReduce ? {} : { scale: 1.03, y: -4, boxShadow: "0 8px 30px rgba(16,185,129,0.22)" }}
      transition={{ duration: 0.25, ease: EASING }}
    >
      <div className="relative w-full min-h-[260px] rounded-xl transition-transform duration-500 [transform-style:preserve-3d] md:group-hover:[transform:rotateY(-180deg)]">
        {/* Front */}
        <div className="absolute inset-0 rounded-xl border border-gray-200 p-3 md:p-4 bg-white shadow-sm overflow-hidden [backface-visibility:hidden]">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-gold via-emerald-400 to-gold rounded-t-xl" />
          <div className="flex flex-col h-full">
            <div className="relative h-36 md:h-48 rounded-lg overflow-hidden mb-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={svc.image} alt={svc.title} className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105" />
            </div>
            <p className="font-semibold text-sm md:text-base leading-snug text-gray-800 group-hover:text-navy transition-colors text-center">{svc.title}</p>
            <p className="text-xs text-gray-500 leading-relaxed text-center mt-2">{svc.subtitle}</p>
          </div>
        </div>
        {/* Back */}
        <div className="absolute inset-0 rounded-xl overflow-hidden [transform:rotateY(-180deg)] [backface-visibility:hidden] shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={svc.image} alt={svc.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3">
            <p className="text-white text-xs md:text-sm font-bold leading-snug mb-1">{svc.title}</p>
            <ul className="space-y-0.5">
              {svc.list.slice(0, 4).map((pt, j) => (
                <li key={j} className="flex items-center gap-1.5 text-white/90 text-[10px]">
                  <div className="w-1 h-1 rounded-full bg-gold shrink-0" />{pt}
                </li>
              ))}
              {svc.list.length > 4 && <li className="text-gold text-[10px] font-semibold">+{svc.list.length - 4} more</li>}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function AboutUs() {
  const shouldReduce = useReducedMotion();

  return (
    <PageWrapper>
      <div className="w-full bg-cream text-navy font-sans">

        {/* ── HERO ── */}
        <section className="relative pt-40 pb-20 md:pb-24 px-6 md:px-12 bg-navy text-white overflow-hidden text-center">
          <motion.div
            className="absolute inset-0 z-0 opacity-[0.06] pointer-events-none flex items-center justify-center"
            animate={shouldReduce ? {} : { y: [0, -8, 4, 0] }}
            transition={{ duration: 16, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
          >
            <svg viewBox="0 0 1000 500" className="w-[150%] md:w-full h-auto max-w-none text-gold fill-current">
              <path d="M250,150 C300,100 400,120 450,180 C500,240 400,300 350,280 C300,260 200,200 250,150 Z"/>
              <path d="M600,120 C650,80 750,100 800,160 C850,220 800,300 700,280 C600,260 550,160 600,120 Z"/>
            </svg>
          </motion.div>
          <div className="relative z-10 max-w-4xl mx-auto">
            <Reveal variant="up">
              <p className="text-gold text-xs font-bold uppercase tracking-[0.3em] mb-4">Rani Multi Services</p>
              <h1 className="font-[family:var(--font-playfair)] text-2xl md:text-5xl font-bold leading-tight mb-4">
                Your Trusted Global Recruitment &amp; Visa Consultancy Partner
              </h1>
            </Reveal>
            <Reveal variant="scale" delay={0.12}>
              <p className="text-gray-300 text-base md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed italic">
                Empowering Global Workforce Mobility with Integrity, Experience &amp; Excellence
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <motion.a href={WHATSAPP_LINKS.about} target="_blank" rel="noopener noreferrer"
                className="inline-block bg-gold text-navy font-bold uppercase tracking-widest text-sm px-8 py-4 transition-colors duration-300 btn-shimmer will-hover"
                whileHover={shouldReduce ? {} : { scale: 1.02, y: -1, backgroundColor: "#ffffff" }}
                whileTap={shouldReduce ? {} : { scale: 0.99 }}
                animate={shouldReduce ? {} : { y: [0, -2, 0] }}
                transition={{ delay: 1.5, duration: 0.6, repeat: Infinity, repeatDelay: 5.4 }}
              >
                Get in Touch
              </motion.a>
            </Reveal>
          </div>
        </section>

        {/* ── WHO WE ARE ── */}
        <section className="py-20 bg-gray-50 border-y border-gray-100">
          <div className="max-w-3xl mx-auto px-6 sm:px-8">
            <Reveal variant="skew">
              <h2 className="text-4xl md:text-5xl font-[family:var(--font-playfair)] font-bold mb-6 text-gray-900 text-center">Who We Are</h2>
              <div className="h-1 w-16 bg-gold mb-8 mx-auto" />
              <div className="space-y-5 text-gray-600 text-lg leading-relaxed text-center">
                <p>Rani Multi Service is a <span className="font-semibold text-navy">Ministry of External Affairs (Government of India) licensed</span> recruitment agency specializing in international manpower solutions, overseas placements, and B2B visa consultancy services.</p>
                <p>With more than <span className="font-semibold text-navy">10 years of industry experience</span> and over <span className="font-semibold text-navy">1,000+ successful work visas processed</span>, we have established ourselves as a trusted bridge between global employers and skilled manpower from India, Sri Lanka, and Nepal.</p>
                <p>We collaborate closely with recruitment agencies, employers, and manpower suppliers across <span className="font-semibold text-navy">Europe, CIS, and GCC countries</span>, delivering reliable workforce solutions tailored to evolving international market demands.</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── BUILDING GLOBAL OPPORTUNITIES ── */}
        <section className="py-20 md:py-24 bg-cream border-b border-navy/10">
          <div className="max-w-5xl mx-auto px-6 md:px-8">
            <Reveal variant="up">
              <h2 className="font-[family:var(--font-playfair)] text-4xl md:text-5xl font-bold mb-5 text-center text-navy">
                Building Global Opportunities,<br className="hidden md:block" /> One Placement at a Time
              </h2>
              <div className="w-16 h-1 bg-gold mb-4 mx-auto" />
              <p className="text-center text-gray-600 text-sm md:text-base max-w-2xl mx-auto mb-4 leading-relaxed">
                At Rani Multi Service, we believe that every individual deserves the opportunity to build a better future, and every business deserves access to dependable, skilled talent.
              </p>
              <p className="text-center text-gray-600 text-sm md:text-base max-w-2xl mx-auto mb-10 leading-relaxed">
                Through our extensive network of verified manpower partners, recruitment agencies, and industry professionals, we provide seamless end-to-end support for overseas employment, study abroad programs, and international visa processing.
              </p>
              <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-navy mb-6">Our commitment is built on:</p>
            </Reveal>
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto"
              variants={staggerContainerSlow} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
            >
              {COMMITMENT.map((item, i) => (
                <motion.div key={i}
                  className={`group relative flex items-center gap-4 px-5 py-4 border border-slate-200 rounded-2xl bg-white shadow-sm will-hover overflow-hidden ${i === 0 ? "md:col-span-2 md:max-w-sm md:mx-auto" : ""}`}
                  variants={{ hidden: { opacity: 0, x: -12 }, visible: { opacity: 1, x: 0, transition: { duration: DURATION.normal, ease: EASING, delay: i * 0.08 } } }}
                  whileHover={shouldReduce ? {} : { x: 2, borderColor: "#cbd5e1", backgroundColor: "rgba(248,250,252,0.95)", transition: { duration: 0.2 } }}
                >
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-slate-200 via-slate-400 to-slate-200 opacity-80" />
                  <div className={`shrink-0 h-10 w-10 rounded-xl bg-gradient-to-br ${item.accentBg} border ${item.accentBorder} flex items-center justify-center ${item.accentIcon}`}>{item.icon}</div>
                  <p className="text-sm md:text-base font-semibold text-gray-800 group-hover:text-navy transition-colors">{item.text}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── OUR CORE SERVICES ── */}
        <section className="py-14 md:py-24 bg-gray-50 border-y border-gray-100">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <Reveal variant="up">
              <h2 className="font-[family:var(--font-playfair)] text-4xl font-bold mb-4 text-center text-gray-900">Our Core Services</h2>
              <div className="w-16 h-1 bg-slate-300 mb-4 mx-auto" />
              <p className="text-center text-gray-600 max-w-2xl mx-auto text-sm md:text-base mb-10 md:mb-14">
                End-to-end support for overseas employment, visa processing, and international education. Hover cards to explore each service.
              </p>
            </Reveal>
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto"
              variants={staggerContainerSlow} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
            >
              {SERVICES.map((svc, i) => (
                <FlipCard key={i} svc={svc} i={i} shouldReduce={shouldReduce} />
              ))}
            </motion.div>
          </div>
        </section>



        {/* ── CREATING GLOBAL SUCCESS STORIES ── */}
        <section className="py-16 md:py-20 bg-navy text-white text-center px-6">
          <Reveal>
            <h2 className="font-[family:var(--font-playfair)] text-3xl md:text-4xl font-bold mb-6">Creating Global Success Stories</h2>
            <div className="w-16 h-1 bg-gold mb-8 mx-auto" />
            <p className="text-gray-300 text-base md:text-lg max-w-3xl mx-auto mb-4 leading-relaxed">
              At Rani Multi Service, we are more than a consultancy firm — we are a trusted partner committed to creating global opportunities for businesses, professionals, and students alike.
            </p>
            <p className="text-gray-300 text-base md:text-lg max-w-3xl mx-auto mb-10 leading-relaxed">
              Whether you are an employer seeking dependable manpower solutions or an individual aspiring to build a successful international future, we are here to guide you every step of the way.
            </p>
            <motion.a href={WHATSAPP_LINKS.about} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold text-navy font-bold uppercase tracking-widest text-sm px-8 py-4 hover:bg-white transition-colors duration-300 btn-shimmer will-hover"
              whileHover={shouldReduce ? {} : { scale: 1.02, y: -1 }}
              whileTap={shouldReduce ? {} : { scale: 0.99 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.117 1.532 5.845L.057 23.571a.5.5 0 00.608.632l5.9-1.545A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.882a9.876 9.876 0 01-5.032-1.378l-.36-.214-3.733.979.996-3.648-.235-.374A9.869 9.869 0 012.118 12C2.118 6.534 6.534 2.118 12 2.118S21.882 6.534 21.882 12 17.466 21.882 12 21.882z"/>
              </svg>
              Consult on WhatsApp
            </motion.a>
          </Reveal>
        </section>

      </div>
    </PageWrapper>
  );
}
