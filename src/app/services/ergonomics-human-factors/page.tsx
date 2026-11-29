import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ergonomics & Human Factors Assessment | Waterledge Consultancy",
  description:
    "Task-specific musculoskeletal disorder (MSD) risk evaluations applying HSE MAC, ART, and RAPP tools, DSE workstation appraisals, and human-centred control design under MHOR 1992 and HSG 48.",
};

export default function ErgonomicsHumanFactorsPage() {
  return (
    <div className="min-h-screen bg-[#0c0d0e] text-stone-200 flex flex-col justify-between selection:bg-stone-200 selection:text-stone-900 font-sans antialiased relative">
      {/* Subtle Atmospheric Top Vignette */}
      <div
        className="fixed inset-0 pointer-events-none opacity-40 z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(212, 197, 169, 0.08), transparent 70%)",
        }}
      />

      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-[#0c0d0e]/90 backdrop-blur-md border-b border-stone-800/80">
        <div className="max-w-6xl mx-auto px-6 h-24 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4">
            <img
              src="/images/waterledge-logo.png"
              alt="Waterledge Consultancy Logo"
              className="h-12 w-12 object-contain"
            />
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-light tracking-[0.08em] text-stone-100 uppercase">
                Waterledge
              </span>
              <span className="text-[10px] tracking-[0.3em] uppercase text-stone-400 font-medium">
                Consultancy
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-10 text-[11px] font-medium tracking-[0.22em] uppercase text-stone-400">
            <Link href="/#services" className="hover:text-stone-100 transition duration-200">
              Services
            </Link>
            <Link href="/#about" className="hover:text-stone-100 transition duration-200">
              Qualifications
            </Link>
            <Link href="/#governance" className="hover:text-stone-100 transition duration-200">
              Governance &amp; Compliance
            </Link>
            <Link
              href="/#contact"
              className="px-5 py-2.5 bg-transparent hover:bg-stone-100 hover:text-stone-950 text-stone-200 rounded-none border border-stone-700 text-[11px] font-medium tracking-[0.25em] transition duration-200 uppercase"
            >
              Contact
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto w-full px-6 py-20 md:py-28 space-y-24">
        {/* Breadcrumb & Hero */}
        <section className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-stone-400 hover:text-[#d4af37] transition"
            >
              &larr; All Consultancy Services
            </Link>
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#d4af37] border border-stone-800 bg-[#0f1012] px-3.5 py-1">
              08 // Human Factors &bull; MHOR 1992 &bull; MAC / ART / RAPP
            </span>
          </div>

          <div className="max-w-3xl space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light text-stone-100 tracking-tight leading-[1.12]">
              Ergonomics &amp; Human Factors Assessment
            </h1>
            <p className="text-lg sm:text-xl text-stone-300 font-serif italic font-light leading-relaxed">
              Structured musculoskeletal risk scoring, workstation engineering, and human-centred task design to prevent work-related musculoskeletal disorders (WRMSDs).
            </p>
            <p className="text-sm sm:text-base text-stone-400 font-light leading-relaxed">
              Work-related musculoskeletal disorders remain one of the foremost causes of occupational ill-health across UK manufacturing, logistics, laboratory, and office environments. Waterledge Consultancy applies validated HSE ergonomic assessment tools alongside human factors engineering principles (HSG 48) to fit the task, equipment, and environment to the worker—ensuring robust compliance with the Manual Handling Operations Regulations 1992 (MHOR) and the Health and Safety (Display Screen Equipment) Regulations 1992.
            </p>
          </div>
        </section>

        {/* Hairline Rule */}
        <div className="h-px bg-stone-800/80 w-full" />

        {/* Core Assessment Methodologies Grid */}
        <section className="space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-[11px] tracking-[0.25em] uppercase text-stone-400 font-medium">
              Validated Evaluation Frameworks
            </span>
            <h2 className="text-3xl font-serif font-light text-stone-100 tracking-tight">
              Ergonomic &amp; Human Factors Disciplines
            </h2>
            <p className="text-stone-400 text-sm font-light leading-relaxed">
              Objective task decomposition and risk-band scoring using recognised Health and Safety Executive methodologies and ISO ergonomics standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1: MAC & RAPP Manual Handling */}
            <div className="p-8 sm:p-10 bg-[#0f1012] border border-stone-800/80 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  01 // Load Handling &amp; Force
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400 border border-stone-800 px-2.5 py-0.5">
                  HSE MAC &bull; RAPP &bull; ISO 11228
                </span>
              </div>
              <h3 className="text-2xl font-serif font-light text-stone-100 tracking-wide">
                Manual Handling (MAC &amp; RAPP)
              </h3>
              <p className="text-stone-400 text-sm font-light leading-relaxed">
                Quantitative task assessments using the HSE Manual Handling Assessment Charts (MAC) for lifting, lowering, carrying, and team handling, paired with the Risk Assessment of Pushing and Pulling (RAPP) tool for wheeled trolleys, roll cages, and pallet trucks—establishing colour-coded priority bands and mechanical-aid interventions.
              </p>
            </div>

            {/* Card 2: Upper Limb & Repetitive Tasks */}
            <div className="p-8 sm:p-10 bg-[#0f1012] border border-stone-800/80 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  02 // Upper Limb Disorders
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400 border border-stone-800 px-2.5 py-0.5">
                  HSE ART Tool &bull; WRULDs
                </span>
              </div>
              <h3 className="text-2xl font-serif font-light text-stone-100 tracking-wide">
                Repetitive Task Evaluation (ART)
              </h3>
              <p className="text-stone-400 text-sm font-light leading-relaxed">
                Structured Assessment of Repetitive Tasks (ART) for assembly lines, packing stations, pipetting, and precision hand-tool work—evaluating arm/wrist movement frequency, grip force, awkward neck/shoulder postures, and micro-break recovery cycles to prevent Work-Related Upper Limb Disorders (WRULDs).
              </p>
            </div>

            {/* Card 3: DSE & Control Room Workstations */}
            <div className="p-8 sm:p-10 bg-[#0f1012] border border-stone-800/80 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  03 // Visual &amp; Postural Design
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400 border border-stone-800 px-2.5 py-0.5">
                  DSE Regs 1992 &bull; ISO 9241
                </span>
              </div>
              <h3 className="text-2xl font-serif font-light text-stone-100 tracking-wide">
                DSE &amp; Specialist Workstation Appraisals
              </h3>
              <p className="text-stone-400 text-sm font-light leading-relaxed">
                Individual and multi-seat ergonomic appraisals for corporate offices, hybrid remote workers, laboratory benches, and 24/7 process control rooms—optimising anthropometric seating geometry, monitor viewing angles, ambient lighting/glare control, and input device placement.
              </p>
            </div>

            {/* Card 4: Human Factors & Task Engineering */}
            <div className="p-8 sm:p-10 bg-[#0f1012] border border-stone-800/80 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  04 // Cognitive &amp; System Fit
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400 border border-stone-800 px-2.5 py-0.5">
                  HSE HSG 48 &bull; Hierarchy of Control
                </span>
              </div>
              <h3 className="text-2xl font-serif font-light text-stone-100 tracking-wide">
                Human Factors &amp; Control Usability
              </h3>
              <p className="text-stone-400 text-sm font-light leading-relaxed">
                Integration of human factors into operational safety and exposure control design—examining task complexity, fatigue/shift scheduling, alarm and HMI clarity, and worker interaction with Local Exhaust Ventilation (LEV) hoods and PPE so controls are used reliably in practice.
              </p>
            </div>
          </div>
        </section>

        {/* Hairline Rule */}
        <div className="h-px bg-stone-800/80 w-full" />

        {/* Structured Assessment Workflow */}
        <section className="space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-[11px] tracking-[0.25em] uppercase text-stone-400 font-medium">
              Assessment Methodology
            </span>
            <h2 className="text-3xl font-serif font-light text-stone-100 tracking-tight">
              Three-Stage Ergonomics Review Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-stone-800/80 bg-[#0f1012] divide-y md:divide-y-0 md:divide-x divide-stone-800/80">
            <div className="p-8 space-y-3">
              <div className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                Stage 01 // Task Observation
              </div>
              <h3 className="text-xl font-serif font-light text-stone-100">
                Work Cycle &amp; Postural Profiling
              </h3>
              <p className="text-stone-400 text-xs sm:text-sm font-light leading-relaxed">
                Direct task observation across representative Similar Exposure Groups (SEGs), capturing load weights, push/pull forces, reach envelopes, repetition rates, and operator feedback.
              </p>
            </div>

            <div className="p-8 space-y-3">
              <div className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                Stage 02 // Quantitative Scoring
              </div>
              <h3 className="text-xl font-serif font-light text-stone-100">
                HSE MAC, ART &amp; RAPP Analysis
              </h3>
              <p className="text-stone-400 text-xs sm:text-sm font-light leading-relaxed">
                Systematic scoring of each biomechanical risk factor to isolate primary exposure drivers and benchmark tasks against statutory MHOR and DSE compliance criteria.
              </p>
            </div>

            <div className="p-8 space-y-3">
              <div className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                Stage 03 // Engineered Redesign
              </div>
              <h3 className="text-xl font-serif font-light text-stone-100">
                Prioritised Control Specification
              </h3>
              <p className="text-stone-400 text-xs sm:text-sm font-light leading-relaxed">
                Practical engineering and administrative recommendations—covering mechanical handling aids, height-adjustable workstations, job rotation, and re-scoring projections.
              </p>
            </div>
          </div>
        </section>

        {/* Related Services & Direct CTA */}
        <section className="border border-stone-800/80 bg-[#0f1012] p-10 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#d4af37]">
              Commissioning for Early 2027
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-light text-stone-100">
              Schedule an Ergonomics &amp; Human Factors Review
            </h2>
            <p className="text-stone-400 text-sm font-light leading-relaxed">
              For holistic multi-agent workplace profiling or vibrating hand-tool evaluations, combine this service with our{" "}
              <Link href="/services/health-risk-assessment" className="text-stone-200 underline decoration-stone-700 hover:text-[#d4af37] transition">
                Health Risk Assessment
              </Link>{" "}
              and{" "}
              <Link href="/services/physical-agents-vibration" className="text-stone-200 underline decoration-stone-700 hover:text-[#d4af37] transition">
                Hand-Arm &amp; Whole-Body Vibration
              </Link>{" "}
              assessments.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              href="/#contact"
              className="px-8 py-4 bg-stone-100 hover:bg-white text-stone-950 font-medium text-xs uppercase tracking-[0.22em] transition duration-200 text-center"
            >
              Enquire Now &rarr;
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-stone-800/80 bg-[#090a0b] py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col items-center justify-center gap-8 text-center">
          <div className="space-y-1">
            <p className="font-serif text-lg font-light tracking-widest text-stone-200 uppercase">
              Waterledge Consultancy
            </p>
            <p className="text-stone-500 text-xs tracking-widest uppercase font-light">
              Occupational Hygiene &bull; Exposure Control &bull; Workplace Health
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-[11px] font-medium tracking-[0.25em] uppercase text-stone-400">
            <Link href="/#services" className="hover:text-stone-200 transition">Services</Link>
            <Link href="/#about" className="hover:text-stone-200 transition">Qualifications</Link>
            <Link href="/quality" className="hover:text-stone-200 transition">Quality &amp; Standards</Link>
            <Link href="/safety-rams" className="hover:text-stone-200 transition">RAMS</Link>
            <Link href="/insurance" className="hover:text-stone-200 transition">Insurance</Link>
            <Link href="/remittance" className="hover:text-stone-200 transition">Remittance</Link>
            <Link href="/#resources" className="hover:text-stone-200 transition">Industry Links</Link>
          </div>

          <p className="text-[11px] text-stone-600 tracking-wider">
            &copy; {new Date().getFullYear()} Waterledge Consultancy. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}