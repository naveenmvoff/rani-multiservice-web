"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { useJobs } from "@/components/JobsProvider";
import type { Job } from "@/lib/jobs";

export default function JobsPage() {
  const router = useRouter();
  const { jobs, loading, error, isReady, loadJobs } = useJobs();
  const [activeJob, setActiveJob] = useState<Job | null>(null);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  const showLoading = loading || !isReady;

  const handleApply = (title: string) => {
    router.push(`/work-abroad?position=${encodeURIComponent(title)}#apply`);
  };

  const formatCountries = (countries: Job["countries"]) =>
    countries.map((c) => c.name).join(", ");

  return (
    <div className="w-full bg-white text-navy font-sans">

      {/* Hero */}
      <section className="relative pt-40 pb-8 md:pb-24 px-6 md:px-12 bg-navy text-white overflow-hidden text-center">
        <div className="absolute inset-0 z-0 opacity-[0.04]" style={{
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }} />
        <div className="relative z-10 max-w-4xl mx-auto">
          <Reveal>
            <h1 className="font-[family:var(--font-playfair)] text-2xl md:text-6xl text-center font-bold mb-6">Global Job Opportunities</h1>
            <p className="text-gray-300 text-lg md:text-xl text-center max-w-2xl mx-auto">
              Browse our current overseas job openings and take the first step toward your international career.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-10 md:py-24 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <h2 className="font-[family:var(--font-playfair)] text-2xl md:text-4xl font-bold text-center text-navy mb-4">Current Openings</h2>
            <div className="w-16 h-1 bg-gold mx-auto mb-6 md:mb-16"></div>
          </Reveal>

          {showLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-white border border-gray-100 shadow-sm overflow-hidden">
                  <div className="skeleton-shimmer h-32" />
                  <div className="p-6 space-y-3">
                    <div className="skeleton-shimmer h-5 rounded w-3/4" />
                    <div className="skeleton-shimmer h-4 rounded w-1/2" />
                    <div className="skeleton-shimmer h-16 rounded" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {error && !showLoading && (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">{error}</p>
              <button
                type="button"
                onClick={() => loadJobs(true)}
                className="bg-gold text-navy text-xs font-bold uppercase tracking-widest px-6 py-3 hover:bg-navy hover:text-gold transition-colors"
              >
                Retry
              </button>
            </div>
          )}

          {!showLoading && !error && isReady && jobs.length === 0 && (
            <p className="text-center text-gray-600 py-12">No job openings available at the moment. Check back soon.</p>
          )}

          {!showLoading && !error && jobs.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {jobs.map((job, i) => (
                <Reveal key={job.id} delay={i * 0.1}>
                  <div className="bg-white flex flex-col h-full shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">

                    {/* Card Header */}
                    <div className="bg-navy/5 group-hover:bg-navy/10 transition-colors duration-300 px-6 pt-8 pb-6">
                      <div className="flex items-start justify-between gap-2 mb-4">
                        {job.numberOfOpenings != null && job.numberOfOpenings > 0 && (
                          <span className="text-[10px] font-bold uppercase tracking-widest text-navy/70 border border-navy/20 px-2 py-1">
                            {job.numberOfOpenings} openings
                          </span>
                        )}
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gold border border-gold px-2 py-1 ml-auto">
                          {job.type}
                        </span>
                      </div>
                      <h3 className="font-[family:var(--font-playfair)] text-xl font-bold text-navy mb-1 line-clamp-2 break-words">{job.title}</h3>
                      <p className="text-xs text-gold font-semibold uppercase tracking-wider">{job.sector}</p>
                    </div>

                    {/* Card Body */}
                    <div className="px-6 py-5 flex-1 flex flex-col">
                      <p className="text-gray-600 text-sm leading-relaxed mb-5">{job.shortDesc}</p>

                      {/* Meta */}
                      <div className="flex flex-col gap-2 mb-5 text-xs text-gray-500 font-medium">
                        <span className="flex items-center gap-1.5">
                          <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {job.experience}
                        </span>
                        {job.countries.length > 0 && (
                          <span className="flex items-start gap-1.5">
                            <svg className="w-3.5 h-3.5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                            </svg>
                            {formatCountries(job.countries)}
                          </span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="mt-auto flex items-center gap-3 pt-4 border-t border-gray-100">
                        <button
                          type="button"
                          onClick={() => setActiveJob(job)}
                          className="flex items-center gap-1.5 text-navy text-sm font-semibold hover:text-gold transition-colors group/btn"
                        >
                          Read More
                          <svg className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApply(job.title)}
                          className="ml-auto bg-gold text-navy text-xs font-bold uppercase tracking-widest px-5 py-2.5 hover:bg-navy hover:text-gold transition-colors duration-300"
                        >
                          Apply Now
                        </button>
                      </div>
                    </div>

                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      {activeJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/70 backdrop-blur-sm"
          onClick={() => setActiveJob(null)}
        >
          <div
            className="bg-white w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header — fixed; title wraps, no horizontal scroll */}
            <div className="bg-navy px-5 sm:px-8 pt-7 sm:pt-8 pb-5 sm:pb-6 relative shrink-0 overflow-hidden">
              <button
                type="button"
                onClick={() => setActiveJob(null)}
                className="absolute top-4 right-4 sm:top-5 sm:right-5 z-10 text-white/50 hover:text-gold transition-colors"
                aria-label="Close"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="pr-10 sm:pr-12 min-w-0 mb-4">
                <h3 className="font-[family:var(--font-playfair)] text-lg sm:text-2xl font-bold text-white leading-snug break-words [overflow-wrap:anywhere]">
                  {activeJob.title}
                </h3>
                <p className="text-gold text-xs font-bold uppercase tracking-wider mt-1 break-words">{activeJob.sector}</p>
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-3 items-center">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gold border border-gold/50 px-2 py-1">{activeJob.type}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/60 border border-white/20 px-2 py-1">Exp: {activeJob.experience}</span>
                {activeJob.numberOfOpenings != null && activeJob.numberOfOpenings > 0 && (
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/60 border border-white/20 px-2 py-1">
                    {activeJob.numberOfOpenings} openings
                  </span>
                )}
              </div>
              {activeJob.countries.length > 0 && (
                <p className="text-white/70 text-sm mt-4 break-words leading-relaxed">
                  Locations: {formatCountries(activeJob.countries)}
                </p>
              )}
            </div>

            {/* Modal Body — vertical scroll only */}
            <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-5 sm:px-8 py-6 sm:py-8">
              <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed whitespace-pre-line text-sm break-words">
                {activeJob.fullDesc}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="shrink-0 px-5 sm:px-8 pb-6 sm:pb-8 pt-2 flex gap-3 sm:gap-4 border-t border-gray-100 bg-white">
              <button
                type="button"
                onClick={() => setActiveJob(null)}
                className="flex-1 border border-gray-300 text-gray-600 text-sm font-bold uppercase tracking-widest py-3 hover:border-navy hover:text-navy transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => { setActiveJob(null); handleApply(activeJob.title); }}
                className="flex-1 bg-gold text-navy text-sm font-bold uppercase tracking-widest py-3 hover:bg-navy hover:text-gold transition-colors duration-300"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
