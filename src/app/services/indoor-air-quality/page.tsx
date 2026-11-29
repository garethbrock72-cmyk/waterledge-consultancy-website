import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Indoor Air Quality (IAQ) Assessment | Waterledge Consultancy",
  description:
    "Diagnostic indoor air quality assessments, CO2 ventilation adequacy profiling, PM2.5/PM10 particulate monitoring, TVOC analysis, and thermal comfort evaluations aligned with HSE HSG 202 and BS EN ISO 16000.",
};

export default function IndoorAirQualityPage() {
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
              07 // Indoor Environment &bull; HSG 202 &bull; ISO 16000
            </span>
          </div>

          <div className="max-w-3xl space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light text-stone-100 tracking-tight leading-[1.12]">
              Indoor Air Quality Assessment
            </h1>
            <p className="text-lg sm:text-xl text-stone-300 font-serif italic font-light leading-relaxed">
              Diagnostic environmental profiling, ventilation adequacy verification, and airborne contaminant evaluations for occupied workplaces.
            </p>
            <p className="text-sm sm:text-base text-stone-400 font-light leading-relaxed">
              Under Regulation 6 of the Workplace (Health, Safety and Welfare) Regulations 1992, employers must ensure every enclosed workplace is ventilated by a sufficient quantity of fresh or purified air. Waterledge Consultancy conducts empirical Indoor Air Quality (IAQ) investigations across commercial offices, laboratories, healthcare facilities, and clean-assembly spaces—isolating ventilation deficits, off-gassing sources, and occupant comfort stressors before they escalate into absenteeism or regulatory non-compliance.
            </p>
          </div>
        </section>

        {/* Hairline Rule */}
        <div className="h-px bg-stone-800/80 w-full" />

        {/* Core Diagnostic Parameters Grid */}
        <section className="space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-[11px] tracking-[0.25em] uppercase text-stone-400 font-medium">
              Analytical &amp; Environmental Scope
            </span>
            <h2 className="text-3xl font-serif font-light text-stone-100 tracking-tight">
              Diagnostic Monitoring Parameters
            </h2>
            <p className="text-stone-400 text-sm font-light leading-relaxed">
              Multi-parameter real-time logging paired with laboratory-verified sampling to establish baseline air quality and diagnose intermittent HVAC anomalies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1: Ventilation & CO2 */}
            <div className="p-8 sm:p-10 bg-[#0f1012] border border-stone-800/80 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  01 // Fresh Air Dilution
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400 border border-stone-800 px-2.5 py-0.5">
                  HSG 202 &bull; CIBSE Guide A
                </span>
              </div>
              <h3 className="text-2xl font-serif font-light text-stone-100 tracking-wide">
                Ventilation Adequacy &amp; CO&#8322; Profiling
              </h3>
              <p className="text-stone-400 text-sm font-light leading-relaxed">
                Continuous non-dispersive infrared (NDIR) carbon dioxide logging across occupied shifts to benchmark fresh air delivery per person against HSE guidance thresholds (&gt;1,000 ppm indicator of inadequate dilution; &gt;1,500 ppm priority remediation), supplemented by supply/extract diffuser volume flow measurements and air change rate (ACH) calculations.
              </p>
            </div>

            {/* Card 2: Airborne Particulates */}
            <div className="p-8 sm:p-10 bg-[#0f1012] border border-stone-800/80 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  02 // Aerosol Fractions
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400 border border-stone-800 px-2.5 py-0.5">
                  PM&#8322;.&#8325; &bull; PM&#8321;&#8320; &bull; ISO 16000
                </span>
              </div>
              <h3 className="text-2xl font-serif font-light text-stone-100 tracking-wide">
                Airborne Particulate Matter
              </h3>
              <p className="text-stone-400 text-sm font-light leading-relaxed">
                Size-selective particulate profiling quantifying fine (PM&#8322;.&#8325;) and thoracic/coarse (PM&#8321;&#8320;) aerosol concentrations from external traffic ingress, HVAC filter bypass, laser/3D printing suites, or adjacent light-industrial operations, benchmarked against WHO air quality guidelines and UK workplace standards.
              </p>
            </div>

            {/* Card 3: TVOCs & Gaseous Contaminants */}
            <div className="p-8 sm:p-10 bg-[#0f1012] border border-stone-800/80 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  03 // Chemical Off-Gassing
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400 border border-stone-800 px-2.5 py-0.5">
                  PID &bull; Sorbent Tubes
                </span>
              </div>
              <h3 className="text-2xl font-serif font-light text-stone-100 tracking-wide">
                TVOCs, Formaldehyde &amp; Combustion Gases
              </h3>
              <p className="text-stone-400 text-sm font-light leading-relaxed">
                High-sensitivity photoionisation detection (PID) for Total Volatile Organic Compounds (TVOCs) alongside targeted monitoring for formaldehyde, carbon monoxide (CO), nitrogen dioxide (NO&#8322;), and ozone—identifying off-gassing from refurbishment materials, cleaning agents, or loading-bay exhaust entrainment.
              </p>
            </div>

            {/* Card 4: Thermal Comfort & SBS */}
            <div className="p-8 sm:p-10 bg-[#0f1012] border border-stone-800/80 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  04 // Psychrometrics &amp; Wellbeing
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400 border border-stone-800 px-2.5 py-0.5">
                  BS EN ISO 7730
                </span>
              </div>
              <h3 className="text-2xl font-serif font-light text-stone-100 tracking-wide">
                Thermal Comfort &amp; Sick Building Syndrome
              </h3>
              <p className="text-stone-400 text-sm font-light leading-relaxed">
                Evaluation of dry-bulb air temperature, relative humidity (40–60% RH optimal envelope to prevent mucosal dryness and mould growth), and local air velocities (draught risk) to resolve Sick Building Syndrome (SBS) complaints and stagnant-air zones.
              </p>
            </div>
          </div>
        </section>

        {/* Hairline Rule */}
        <div className="h-px bg-stone-800/80 w-full" />

        {/* Structured Assessment Methodology */}
        <section className="space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-[11px] tracking-[0.25em] uppercase text-stone-400 font-medium">
              Survey Execution
            </span>
            <h2 className="text-3xl font-serif font-light text-stone-100 tracking-tight">
              Three-Stage IAQ Investigation Protocol
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-stone-800/80 bg-[#0f1012] divide-y md:divide-y-0 md:divide-x divide-stone-800/80">
            <div className="p-8 space-y-3">
              <div className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                Stage 01 // Walkthrough &amp; HVAC Audit
              </div>
              <h3 className="text-xl font-serif font-light text-stone-100">
                Building &amp; Occupancy Mapping
              </h3>
              <p className="text-stone-400 text-xs sm:text-sm font-light leading-relaxed">
                Inspection of mechanical supply/extract intakes, filtration grades, recirculation damper settings, occupancy density schedules, and potential internal or external pollutant sources.
              </p>
            </div>

            <div className="p-8 space-y-3">
              <div className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                Stage 02 // Continuous Logging
              </div>
              <h3 className="text-xl font-serif font-light text-stone-100">
                Multi-Zone Quantitative Survey
              </h3>
              <p className="text-stone-400 text-xs sm:text-sm font-light leading-relaxed">
                Deployment of calibrated multi-gas, particulate, and psychrometric data loggers across representative zones alongside external ambient baseline reference measurements.
              </p>
            </div>

            <div className="p-8 space-y-3">
              <div className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                Stage 03 // Engineering Roadmap
              </div>
              <h3 className="text-xl font-serif font-light text-stone-100">
                Actionable Remediation Report
              </h3>
              <p className="text-stone-400 text-xs sm:text-sm font-light leading-relaxed">
                Clear time-series data interpretation benchmarked against HSE HSG 202, CIBSE, and WHO criteria with prioritised recommendations for fresh-air balancing, filtration upgrades, and source control.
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
              Schedule an Indoor Air Quality Survey
            </h2>
            <p className="text-stone-400 text-sm font-light leading-relaxed">
              Where process-generated contaminants or extraction systems are involved, IAQ assessments integrate directly with our{" "}
              <Link href="/services/lev" className="text-stone-200 underline decoration-stone-700 hover:text-[#d4af37] transition">
                Local Exhaust Ventilation (LEV)
              </Link>{" "}
              and{" "}
              <Link href="/services/coshh-exposure-assessment" className="text-stone-200 underline decoration-stone-700 hover:text-[#d4af37] transition">
                COSHH Exposure Assessment
              </Link>{" "}
              services.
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