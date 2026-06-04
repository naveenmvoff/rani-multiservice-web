import Link from "next/link";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-gradient-to-b from-slate-50 via-slate-100 to-slate-200 pt-24 md:pt-28">
      
      {/* Scroll Container */}
      <div className="flex flex-col gap-6 md:gap-10 pb-10 md:pb-12 overflow-y-auto snap-y snap-mandatory">

        {/* =========================
            HERO SECTION 1
        ========================== */}
        <section className="relative mt-8 md:mt-4 min-h-[70dvh] sm:min-h-[78dvh] md:min-h-[95dvh] w-[94%] md:w-[95%] mx-auto overflow-hidden snap-start rounded-3xl border border-white/10 shadow-2xl bg-[#eef2f7] md:bg-[#0b1220]">

          {/* Decorative Watermark */}
          <div className="absolute inset-0 z-0 opacity-[0.07] pointer-events-none flex items-center justify-center">
            <svg
              viewBox="0 0 1000 500"
              className="w-[150%] md:w-[80%] h-auto text-yellow-400 fill-current"
            >
              <path d="M250,150 C300,100 400,120 450,180 C500,240 400,300 350,280 C300,260 200,200 250,150 Z" />
              <path d="M600,120 C650,80 750,100 800,160 C850,220 800,300 700,280 C600,260 550,160 600,120 Z" />
            </svg>
          </div>

          {/* Clickable Image */}
          <Link
            href="/study-abroad"
            className="absolute inset-0 z-10 group"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/study.png"
              alt="Study Abroad"
              className="w-full h-full object-cover max-[500px]:object-contain max-[500px]:object-top group-hover:scale-[1.02] transition-transform duration-500"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/35" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 z-20 p-4 sm:p-6 md:p-10">
              <div className="max-[500px]:-translate-y-8 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-5 md:p-7 max-w-xl">
                
                <span className="inline-block text-xs md:text-sm tracking-[0.2em] uppercase text-yellow-300 mb-3">
                  Global Education
                </span>

                <h1 className="text-white text-3xl sm:text-4xl md:text-6xl font-bold leading-tight">
                  Global Learning Programs
                </h1>

                <p className="text-white/80 mt-4 text-sm md:text-lg leading-relaxed">
                  Explore top universities, international admissions,
                  scholarships, and student visa opportunities worldwide.
                </p>

                <div className="mt-6 inline-flex items-center gap-3 text-white font-medium">
                  Explore Programs
                  <span className="text-2xl">→</span>
                </div>
              </div>
            </div>
          </Link>
        </section>

        <div className="w-full flex items-center justify-center px-4" aria-hidden="true">
          {/* <span className="inline-flex items-center rounded-full border border-slate-300 bg-white/90 px-4 py-2 text-xs md:text-sm font-semibold tracking-[0.14em] uppercase text-slate-700 shadow-sm">
            Separate Feature: Job Opportunities
          </span> */}
        </div>

        {/* =========================
            HERO SECTION 2
        ========================== */}
        <section className="relative min-h-[70dvh] sm:min-h-[78dvh] md:min-h-[95dvh] w-[94%] md:w-[95%] mx-auto overflow-hidden snap-start rounded-3xl border border-white/10 shadow-2xl bg-[#ecf6f1] md:bg-[#022c22]">

          {/* Clickable Image */}
          <Link
            href="/work-abroad"
            className="absolute inset-0 z-10 group"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/work.png"
              alt="Work Abroad"
              className="w-full h-full object-cover max-[500px]:object-contain max-[500px]:object-top group-hover:scale-[1.02] transition-transform duration-500"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/35" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 z-20 p-4 sm:p-6 md:p-10">
              <div className="max-[500px]:-translate-y-8 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-5 md:p-7 max-w-xl">

                <span className="inline-block text-xs md:text-sm tracking-[0.2em] uppercase text-emerald-300 mb-3">
                  International Careers
                </span>

                <h1 className="text-white text-3xl sm:text-4xl md:text-6xl font-bold leading-tight">
                  Global Career Opportunities
                </h1>

                <p className="text-white/80 mt-4 text-sm md:text-lg leading-relaxed">
                  Discover global job opportunities, work permits,
                  relocation support, and career pathways abroad.
                </p>

                <div className="mt-6 inline-flex items-center gap-3 text-white font-medium">
                  Find Opportunities
                  <span className="text-2xl">→</span>
                </div>
              </div>
            </div>
          </Link>
        </section>

      </div>
    </main>
  );
}
