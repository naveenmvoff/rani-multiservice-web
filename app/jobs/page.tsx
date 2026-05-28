"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Reveal } from "@/components/Reveal";

const JOBS = [
  {
    id: 1,
    title: "Construction Site Supervisor",
    sector: "Construction & Engineering",
    countries: [{ name: "UAE"}, { name: "Qatar"}, { name: "Saudi Arabia"}],
    type: "Full Time",
    experience: "5+ Years",
    shortDesc: "Lead and supervise construction teams on major infrastructure projects across the Gulf region, ensuring quality and safety standards.",
    fullDesc: `We are seeking experienced Construction Site Supervisors for major infrastructure and building projects across the Gulf region.

Key Responsibilities:
• Supervise daily construction activities and coordinate all site operations
• Ensure strict compliance with safety regulations and quality standards
• Coordinate with project managers, engineers, and subcontractors
• Monitor project progress and prepare daily/weekly status reports
• Manage, motivate, and evaluate site workers
• Review drawings, specifications, and project documents

Requirements:
• Minimum 5 years of construction site experience
• Diploma or Degree in Civil Engineering or related field
• Proven leadership and communication skills
• Gulf experience preferred
• Valid driving license
• Ability to work in demanding environments`},
  {
    id: 2,
    title: "Offshore Oil & Gas Technician",
    sector: "Oil & Gas",
    countries: [{ name: "Saudi Arabia"}, { name: "Qatar"}, { name: "UAE"}],
    type: "Full Time",
    experience: "3+ Years",
    shortDesc: "Operate and maintain offshore oil and gas equipment and systems in world-class facilities in the Gulf region.",
    fullDesc: `We are looking for skilled Offshore Oil & Gas Technicians to join leading energy companies across the Gulf.

Key Responsibilities:
• Operate, monitor, and maintain oil & gas production equipment
• Perform routine and preventive maintenance on machinery
• Troubleshoot technical faults and implement corrective actions
• Maintain accurate maintenance logs and records
• Adhere to strict HSE (Health, Safety & Environment) protocols
• Collaborate with engineers and other offshore personnel

Requirements:
• Minimum 3 years of oil & gas or petrochemical experience
• Technical diploma/degree in Mechanical, Electrical, or related field
• BOSIET/HUET certification preferred
• Strong knowledge of HSE standards
• Ability to work rotating shifts offshore
• Physical fitness for offshore work conditions`},
  {
    id: 3,
    title: "Shipyard Welder",
    sector: "Shipyard",
    countries: [{ name: "Europe"}, { name: "Turkey"}, { name: "Russia"}],
    type: "Full Time",
    experience: "2+ Years",
    shortDesc: "Perform precision welding on ship structures and marine vessels in leading European and Turkish shipyards.",
    fullDesc: `We are recruiting skilled Shipyard Welders for leading shipbuilding and repair yards across Europe and Turkey.

Key Responsibilities:
• Perform MIG, TIG, and Arc welding on ship hulls and structures
• Read and interpret engineering drawings and weld specifications
• Carry out fit-up and assembly of structural components
• Inspect completed welds to ensure quality and compliance
• Follow all shipyard safety procedures and protocols
• Maintain welding tools and equipment in good condition

Requirements:
• Minimum 2 years of shipyard or structural welding experience
• Proficiency in MIG, TIG, and SMAW welding
• 3G/4G welding certification preferred
• Ability to work in confined spaces and at heights
• Good physical condition and stamina
• Willingness to relocate internationally`},
  {
    id: 4,
    title: "Hospitality Manager",
    sector: "Hospitality & Facility Management",
    countries: [{ name: "UAE"}, { name: "Qatar"}, { name: "Europe"}],
    type: "Full Time",
    experience: "4+ Years",
    shortDesc: "Manage hotel or resort operations to deliver world-class guest experiences in top hospitality destinations.",
    fullDesc: `We are seeking experienced Hospitality Managers to lead operations in prestigious hotels and resorts in the UAE, Qatar, and Europe.

Key Responsibilities:
• Oversee daily hotel/resort operations and front-of-house activities
• Manage and train hospitality staff to maintain high service standards
• Handle guest relations, complaints, and satisfaction initiatives
• Monitor occupancy rates, revenue, and operational budgets
• Coordinate with kitchen, housekeeping, and maintenance teams
• Ensure compliance with hospitality standards and regulations

Requirements:
• Minimum 4 years in hospitality management role
• Degree or Diploma in Hotel Management or related field
• Excellent communication and leadership skills
• Fluency in English (additional languages a bonus)
• Proven track record of guest satisfaction management
• Experience with hotel PMS software`},
  {
    id: 5,
    title: "Manufacturing Plant Operator",
    sector: "Manufacturing & Factory Jobs",
    countries: [{ name: "Canada"}, { name: "Australia"}, { name: "Europe"}],
    type: "Full Time",
    experience: "2+ Years",
    shortDesc: "Operate advanced manufacturing machinery and production lines in state-of-the-art factories in Canada, Australia, and Europe.",
    fullDesc: `We are recruiting Manufacturing Plant Operators for modern production facilities across Canada, Australia, and European countries.

Key Responsibilities:
• Operate and monitor manufacturing machinery and production equipment
• Conduct quality checks and ensure products meet specifications
• Perform routine maintenance and report equipment issues
• Follow standard operating procedures (SOPs) and safety guidelines
• Maintain accurate production logs and reports
• Work collaboratively with production supervisors and engineers

Requirements:
• Minimum 2 years of experience in manufacturing or factory operations
• Familiarity with CNC, PLC, or automated production systems
• Basic technical knowledge of machinery operation
• Attention to detail and quality consciousness
• Ability to work rotating shifts
• Physically fit for standing and manual tasks`},
  {
    id: 6,
    title: "Healthcare Support Worker",
    sector: "Healthcare & Support Services",
    countries: [{ name: "Canada"}, { name: "Australia"}, { name: "UAE"}],
    type: "Full Time",
    experience: "1+ Years",
    shortDesc: "Provide compassionate patient care and support to medical teams in reputed healthcare facilities internationally.",
    fullDesc: `We are looking for dedicated Healthcare Support Workers to assist medical teams in hospitals and care facilities across Canada, Australia, and the UAE.

Key Responsibilities:
• Assist nurses and doctors with patient care activities
• Support patients with daily living activities (bathing, meals, mobility)
• Monitor and record patient vitals and health observations
• Maintain hygiene and cleanliness standards in patient areas
• Transport patients and assist in clinical procedures
• Communicate effectively with patients, families, and medical staff

Requirements:
• Minimum 1 year of healthcare or caregiving experience
• Certificate in Health Care Assistance or related field
• Basic understanding of medical terminology
• Compassionate, patient, and attentive nature
• Good communication skills in English
• First Aid/CPR certification preferred`},
];

type Job = typeof JOBS[number];

export default function JobsPage() {
  const router = useRouter();
  const [activeJob, setActiveJob] = useState<Job | null>(null);

  const handleApply = (title: string) => {
    router.push(`/work-abroad?position=${encodeURIComponent(title)}#apply`);
  };

  return (
    <div className="w-full bg-white text-navy font-sans">

      {/* Hero */}
      <section className="relative pt-40 pb-8 md:pb-24 px-6 md:px-12 bg-navy text-white overflow-hidden text-center">
        <div className="absolute inset-0 z-0 opacity-[0.04]" style={{
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '32px 32px'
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {JOBS.map((job, i) => (
              <Reveal key={job.id} delay={i * 0.1}>
                <div className="bg-white flex flex-col h-full shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">

                  {/* Card Header */}
                  <div className="bg-navy/5 group-hover:bg-navy/10 transition-colors duration-300 px-6 pt-8 pb-6">
                    <div className="flex items-start justify-end mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gold border border-gold px-2 py-1">
                        {job.type}
                      </span>
                    </div>
                    <h3 className="font-[family:var(--font-playfair)] text-xl font-bold text-navy mb-1">{job.title}</h3>
                    <p className="text-xs text-gold font-semibold uppercase tracking-wider">{job.sector}</p>
                  </div>

                  {/* Card Body */}
                  <div className="px-6 py-5 flex-1 flex flex-col">
                    <p className="text-gray-600 text-sm leading-relaxed mb-5">{job.shortDesc}</p>

                    {/* Meta */}
                    <div className="flex items-center gap-4 mb-5 text-xs text-gray-500 font-medium">
                      <span className="flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {job.experience}
                      </span>
                    </div>



                    {/* Actions */}
                    <div className="mt-auto flex items-center gap-3 pt-4 border-t border-gray-100">
                      <button
                        onClick={() => setActiveJob(job)}
                        className="flex items-center gap-1.5 text-navy text-sm font-semibold hover:text-gold transition-colors group/btn"
                      >
                        Read More
                        <svg className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </button>
                      <button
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
        </div>
      </section>

      {/* Modal */}
      {activeJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/70 backdrop-blur-sm"
          onClick={() => setActiveJob(null)}
        >
          <div
            className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-navy px-8 pt-8 pb-6 relative">
              <button
                onClick={() => setActiveJob(null)}
                className="absolute top-5 right-5 text-white/50 hover:text-gold transition-colors"
                aria-label="Close"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="flex items-center gap-4 mb-4">
                <div>
                  <h3 className="font-[family:var(--font-playfair)] text-2xl font-bold text-white">{activeJob.title}</h3>
                  <p className="text-gold text-xs font-bold uppercase tracking-wider mt-0.5">{activeJob.sector}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 items-center">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gold border border-gold/50 px-2 py-1">{activeJob.type}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/60 border border-white/20 px-2 py-1">Exp: {activeJob.experience}</span>
              </div>
            </div>

            {/* Modal Body */}
            <div className="px-8 py-8">
              <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed whitespace-pre-line text-sm">
                {activeJob.fullDesc}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-8 pb-8 flex gap-4">
              <button
                onClick={() => setActiveJob(null)}
                className="flex-1 border border-gray-300 text-gray-600 text-sm font-bold uppercase tracking-widest py-3 hover:border-navy hover:text-navy transition-colors"
              >
                Close
              </button>
              <button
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
