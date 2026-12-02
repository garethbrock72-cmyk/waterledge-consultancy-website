import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0c0d0e] text-stone-200 flex flex-col justify-between selection:bg-stone-200 selection:text-stone-900 font-sans antialiased relative">
      
      {/* Subtle Atmospheric Top Vignette */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-40 z-0"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(212, 197, 169, 0.08), transparent 70%)'
        }}
      />

      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-[#0c0d0e]/90 backdrop-blur-md border-b border-stone-800/80">
        <div className="max-w-6xl mx-auto px-6 h-24 flex items-center justify-between">
          {/* Brand Logo & Wordmark */}
          <div className="flex items-center gap-4">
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
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-10 text-[11px] font-medium tracking-[0.22em] uppercase text-stone-400">
            <a href="#services" className="hover:text-stone-100 transition duration-200">
              Services
            </a>
            <a href="#about" className="hover:text-stone-100 transition duration-200">
              Qualifications
            </a>
            <a href="#governance" className="hover:text-stone-100 transition duration-200">
              Governance &amp; Compliance
            </a>
            <a 
              href="#contact" 
              className="px-5 py-2.5 bg-transparent hover:bg-stone-100 hover:text-stone-950 text-stone-200 rounded-none border border-stone-700 text-[11px] font-medium tracking-[0.25em] transition duration-200 uppercase"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 pt-28 pb-20 md:pt-36 md:pb-32 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          {/* Heritage-style Notice Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-stone-800 bg-stone-900/60 text-stone-300 text-[11px] font-medium tracking-[0.25em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]"></span>
            Practice Launching Early 2027 &bull; Scheduling Open
          </div>

          {/* Editorial Display Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-light text-stone-100 tracking-tight leading-[1.12]">
            Safeguarding Health <br className="hidden sm:inline" />
            in the Workplace
          </h1>

          {/* Editorial Sub-copy */}
          <p className="text-lg sm:text-xl text-stone-300 font-serif italic max-w-2xl mx-auto leading-relaxed font-light">
            Occupational hygiene assessments and specialist exposure control applications.
          </p>
        </div>

        {/* Five Core Principles of Occupational Hygiene */}
        <div className="max-w-6xl mx-auto my-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-stone-800/80 bg-[#0f1012]/70 divide-y sm:divide-y-0 sm:divide-x divide-stone-800/80">
            
            <div className="p-6 text-left space-y-2">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#d4af37]">
                Anticipation
              </div>
              <p className="text-xs text-stone-100 font-light leading-relaxed">
                Foreseeing health hazards during process design, substance selection, and operational change.
              </p>
            </div>

            <div className="p-6 text-left space-y-2">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#d4af37]">
                Recognition
              </div>
              <p className="text-xs text-stone-100 font-light leading-relaxed">
                Identifying chemical, physical, biological, and ergonomic stressors across exposure groups.
              </p>
            </div>

            <div className="p-6 text-left space-y-2">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#d4af37]">
                Evaluation
              </div>
              <p className="text-xs text-stone-100 font-light leading-relaxed">
                Quantifying personal exposures against EH40 WELs, BS EN 689, and statutory action values.
              </p>
            </div>

            <div className="p-6 text-left space-y-2">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#d4af37]">
                Control
              </div>
              <p className="text-xs text-stone-100 font-light leading-relaxed">
                Apply the hierarchy of control from elimination, substitution, engineering, administrative &amp; PPE.
              </p>
            </div>

            <div className="p-6 text-left space-y-2 sm:col-span-2 lg:col-span-1">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#d4af37]">
                Confirmation
              </div>
              <p className="text-xs text-stone-100 font-light leading-relaxed">
                Verify sustained control efficacy via inspection, maintenance and re-monitoring exposures.
              </p>
            </div>

          </div>
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-8">
          <p className="text-sm sm:text-base text-stone-400 max-w-xl mx-auto leading-relaxed font-light tracking-wide">
            Delivering effective workplace exposure evaluations aligned with HSE guidance and British &amp; European Standards. Formal project commissions currently scheduling for 2027.
          </p>

          {/* Minimal Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="w-full sm:w-auto px-9 py-4 bg-stone-100 hover:bg-white text-stone-950 font-medium text-xs uppercase tracking-[0.22em] transition duration-200"
            >
              Enquire for 2027 &rarr;
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto px-9 py-4 bg-transparent hover:bg-stone-900/60 text-stone-300 hover:text-white border border-stone-800 hover:border-stone-600 font-medium text-xs uppercase tracking-[0.22em] transition duration-200"
            >
              Explore Services
            </a>
          </div>
        </div>
      </section>

      {/* Decorative Hairline Rule */}
      <div className="max-w-6xl mx-auto w-full px-6">
        <div className="h-px bg-stone-800/80 w-full" />
      </div>

      {/* Services Grid */}
      <section id="services" className="relative z-10 py-28 px-6 max-w-6xl mx-auto w-full">
        <div className="max-w-2xl mb-16 space-y-3">
          <span className="text-[11px] tracking-[0.25em] uppercase text-stone-400 font-medium">
            Core Disciplines
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-stone-100 tracking-tight">
            Consultancy Services
          </h2>
          <p className="text-stone-400 text-sm sm:text-base font-light leading-relaxed">
            Comprehensive health risk assessments, COSHH exposure evaluations, personal sampling campaigns, and physical agent testing performed strictly to recognised UK and European standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Service 01 - COSHH */}
          <div className="group p-8 sm:p-10 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  01 // Chemical Agents
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-stone-400 border border-stone-800 px-2.5 py-0.5">
                  COSHH 2002 &bull; EH40
                </span>
              </div>
              
              <h3 className="text-2xl font-serif font-light text-stone-100 mb-3 tracking-wide">
                COSHH Exposure Assessment &amp; Control
              </h3>
              
              <p className="text-stone-400 text-sm leading-relaxed font-light mb-8">
                Regulation 6 hazardous substance risk appraisals, chemical inventory profiling, Workplace Exposure Limit (EH40 WEL) compliance strategies, and control adequacy reviews under COSHH 2002.
              </p>
            </div>

            <div>
              <Link
                href="/services/coshh-exposure-assessment"
                className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-stone-300 hover:text-[#d4af37] transition"
              >
                Explore COSHH Assessments &rarr;
              </Link>
            </div>
          </div>

          {/* Service 02 - LEV Examination */}
          <div className="group p-8 sm:p-10 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  02 // Engineering Control
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-stone-400 border border-stone-800 px-2.5 py-0.5">
                  COSHH Reg 9 &bull; HSG 258
                </span>
              </div>

              <h3 className="text-2xl font-serif font-light text-stone-100 mb-3 tracking-wide">
                Local Exhaust Ventilation (LEV)
              </h3>

              <p className="text-stone-400 text-sm leading-relaxed font-light mb-8">
                Statutory 14-month Thorough Examination and Testing (TExT), commissioning appraisals, and airflow capture verification compliant with COSHH Regulation 9 and HSE HSG 258.
              </p>
            </div>

            <div>
              <Link
                href="/services/lev"
                className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-stone-300 hover:text-[#d4af37] transition"
              >
                Explore LEV Testing &rarr;
              </Link>
            </div>
          </div>

          {/* Service 03 - Physical Agents Suite (Noise, Vibration, Thermal) */}
          <div className="group p-8 sm:p-10 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  03 // Physical Agents Suite
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-stone-400 border border-stone-800 px-2.5 py-0.5">
                  ISO 9612 &bull; ISO 5349 &bull; ISO 7243
                </span>
              </div>
              
              <h3 className="text-2xl font-serif font-light text-stone-100 mb-3 tracking-wide">
                Noise, Vibration &amp; Thermal Risk
              </h3>
              
              <p className="text-stone-400 text-sm leading-relaxed font-light mb-6">
                Dedicated quantitative assessments for workplace noise (Control of Noise at Work Regs 2005), triaxial hand-arm and whole-body vibration (Control of Vibration at Work Regs 2005), and WBGT heat stress environments.
              </p>
            </div>

            <div className="pt-2 border-t border-stone-800/80 flex flex-wrap gap-2.5">
              <Link
                href="/services/physical-agents-noise"
                className="px-3.5 py-2 bg-[#0c0d0e] border border-stone-800 hover:border-[#d4af37] text-[10px] font-medium tracking-[0.18em] uppercase text-stone-200 hover:text-[#d4af37] transition"
              >
                Workplace Noise &rarr;
              </Link>
              <Link
                href="/services/physical-agents-vibration"
                className="px-3.5 py-2 bg-[#0c0d0e] border border-stone-800 hover:border-[#d4af37] text-[10px] font-medium tracking-[0.18em] uppercase text-stone-200 hover:text-[#d4af37] transition"
              >
                Vibration (HAVS / WBV) &rarr;
              </Link>
              <Link
                href="/services/physical-agents-thermal"
                className="px-3.5 py-2 bg-[#0c0d0e] border border-stone-800 hover:border-[#d4af37] text-[10px] font-medium tracking-[0.18em] uppercase text-stone-200 hover:text-[#d4af37] transition"
              >
                Thermal Risk &rarr;
              </Link>
            </div>
          </div>

          {/* Service 04 - Occupational Hygiene Personal Sampling */}
          <div className="group p-8 sm:p-10 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  04 // Exposure Monitoring
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-stone-400 border border-stone-800 px-2.5 py-0.5">
                  COSHH &bull; CONAWR &bull; BMGV
                </span>
              </div>
              
              <h3 className="text-2xl font-serif font-light text-stone-100 mb-3 tracking-wide">
                Occupational Hygiene Personal Sampling
              </h3>
              
              <p className="text-stone-400 text-sm leading-relaxed font-light mb-8">
                Quantitative personal exposure monitoring across breathing and hearing zones alongside systemic biological uptake. Includes gravimetric &amp; sorbent air sampling (BS EN 689), cable-free noise dosimetry (BS EN ISO 9612), dermal testing, and UKAS-accredited urinalysis against EH40 BMGVs.
              </p>
            </div>

            <div>
              <Link
                href="/services/personal-sampling"
                className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-stone-300 hover:text-[#d4af37] transition"
              >
                Explore Personal Sampling &rarr;
              </Link>
            </div>
          </div>

          {/* Service 05 - Indoor Air Quality Assessment */}
          <div className="group p-8 sm:p-10 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  05 // Indoor Environment
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-stone-400 border border-stone-800 px-2.5 py-0.5">
                  HSG 202 &bull; ISO 16000
                </span>
              </div>
              
              <h3 className="text-2xl font-serif font-light text-stone-100 mb-3 tracking-wide">
                Indoor Air Quality Assessment
              </h3>
              
              <p className="text-stone-400 text-sm leading-relaxed font-light mb-8">
                Diagnostic evaluations of occupied commercial, laboratory, and clean-production spaces—assessing ventilation adequacy (CO&#8322; &amp; air change rates), airborne particulates (PM&#8322;.&#8325; / PM&#8321;&#8320;), TVOCs, thermal comfort, and Sick Building Syndrome stressors.
              </p>
            </div>

            <div>
              <Link
                href="/services/indoor-air-quality"
                className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-stone-300 hover:text-[#d4af37] transition"
              >
                Explore IAQ Assessments &rarr;
              </Link>
            </div>
          </div>

          {/* Service 06 - Ergonomics & Human Factors Assessment */}
          <div className="group p-8 sm:p-10 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  06 // Human Factors
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-stone-400 border border-stone-800 px-2.5 py-0.5">
                  MHOR 1992 &bull; MAC / ART
                </span>
              </div>
              
              <h3 className="text-2xl font-serif font-light text-stone-100 mb-3 tracking-wide">
                Ergonomics &amp; Human Factors Assessment
              </h3>
              
              <p className="text-stone-400 text-sm leading-relaxed font-light mb-8">
                Task-specific musculoskeletal disorder (MSD) risk evaluations applying HSE MAC, ART, and RAPP tools, Display Screen Equipment (DSE) workstation appraisals, manual handling reviews, and human-centred control design.
              </p>
            </div>

            <div>
              <Link
                href="/services/ergonomics-human-factors"
                className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-stone-300 hover:text-[#d4af37] transition"
              >
                Explore Ergonomics &amp; Human Factors &rarr;
              </Link>
            </div>
          </div>

          {/* Service 07 - Health Risk Assessment */}
          <div className="group p-8 sm:p-10 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  07 // Holistic Appraisal
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-stone-400 border border-stone-800 px-2.5 py-0.5">
                  MHSWR 1999 &bull; Multi-Agent
                </span>
              </div>
              
              <h3 className="text-2xl font-serif font-light text-stone-100 mb-3 tracking-wide">
                Health Risk Assessment
              </h3>
              
              <p className="text-stone-400 text-sm leading-relaxed font-light mb-6">
                Integrated workplace health risk evaluations uniting chemical (COSHH), physical (noise, vibration, thermal), biological, and ergonomic stressors into a structured Similar Exposure Group (SEG) risk profile and prioritised control roadmap.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <Link
                  href="/services/health-risk-assessment"
                  className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-stone-300 hover:text-[#d4af37] transition"
                >
                  Explore Total HRA Methodology &rarr;
                </Link>
              </div>
              <div className="pt-3 border-t border-stone-800/80 flex flex-wrap gap-2">
                <Link
                  href="/services/coshh-exposure-assessment"
                  className="px-3 py-1.5 bg-[#0c0d0e] border border-stone-800 hover:border-[#d4af37] text-[10px] font-medium tracking-[0.16em] uppercase text-stone-200 hover:text-[#d4af37] transition"
                >
                  COSHH &rarr;
                </Link>
                <Link
                  href="/services/physical-agents-noise"
                  className="px-3 py-1.5 bg-[#0c0d0e] border border-stone-800 hover:border-[#d4af37] text-[10px] font-medium tracking-[0.16em] uppercase text-stone-200 hover:text-[#d4af37] transition"
                >
                  Noise &rarr;
                </Link>
                <Link
                  href="/services/physical-agents-vibration"
                  className="px-3 py-1.5 bg-[#0c0d0e] border border-stone-800 hover:border-[#d4af37] text-[10px] font-medium tracking-[0.16em] uppercase text-stone-200 hover:text-[#d4af37] transition"
                >
                  Vibration &rarr;
                </Link>
                <Link
                  href="/services/physical-agents-thermal"
                  className="px-3 py-1.5 bg-[#0c0d0e] border border-stone-800 hover:border-[#d4af37] text-[10px] font-medium tracking-[0.16em] uppercase text-stone-200 hover:text-[#d4af37] transition"
                >
                  Thermal &rarr;
                </Link>
                <Link
                  href="/services/ergonomics-human-factors"
                  className="px-3 py-1.5 bg-[#0c0d0e] border border-stone-800 hover:border-[#d4af37] text-[10px] font-medium tracking-[0.16em] uppercase text-stone-200 hover:text-[#d4af37] transition"
                >
                  Ergonomics &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* Service 08 - Risk Management */}
          <div className="group p-8 sm:p-10 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  08 // Governance
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-stone-400 border border-stone-800 px-2.5 py-0.5">
                  Hierarchy of Control
                </span>
              </div>
              
              <h3 className="text-2xl font-serif font-light text-stone-100 mb-3 tracking-wide">
                Risk Management
              </h3>
              
              <p className="text-stone-400 text-sm leading-relaxed font-light mb-8">
                Strategic application of the occupational hygiene hierarchy of control—delivering chemical and physical risk governance, Safe Systems of Work (SSoW), substitution evaluations, and defensible ALARP verification.
              </p>
            </div>

            <div>
              <Link
                href="/services/risk-management"
                className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase text-stone-300 hover:text-[#d4af37] transition"
              >
                Explore Risk Governance &rarr;
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Decorative Hairline Rule */}
      <div className="max-w-6xl mx-auto w-full px-6">
        <div className="h-px bg-stone-800/80 w-full" />
      </div>

      {/* Principal Consultant & Qualifications Section */}
      <section id="about" className="relative z-10 py-28 px-6 max-w-6xl mx-auto w-full">
        <div className="border border-stone-800/80 bg-[#0f1012] p-10 sm:p-14 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-stone-800/80 pb-10">
            <div className="space-y-4 max-w-xl">
              <span className="text-[11px] tracking-[0.25em] uppercase text-stone-400 font-medium">
                Professional Service Provision
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-light text-stone-100 tracking-tight">
                Gareth Brock
              </h2>
              <p className="text-stone-300 text-sm sm:text-base font-serif italic font-light leading-relaxed">
                Certified Occupational Hygienist
              </p>
              <p className="text-stone-400 text-sm sm:text-base leading-relaxed font-light">
                Backed by 20 years of operational Health, Safety, and Environmental (HS&amp;E) experience alongside specialist occupational hygiene consultancy. Every exposure assessment and control recommendation is rooted in formal BOHS-accredited competencies and academic discipline.
              </p>
            </div>

            {/* Credential Badges & LinkedIn */}
            <div className="flex flex-wrap gap-2.5">
              <span className="px-4 py-2 border border-stone-700 text-stone-300 font-mono text-[11px] tracking-wider">
                MSc Occ. Hyg.
              </span>
              <span className="px-4 py-2 border border-stone-700 text-stone-300 font-mono text-[11px] tracking-wider">
                CertOH
              </span>
              <span className="px-4 py-2 border border-stone-700 text-stone-300 font-mono text-[11px] tracking-wider">
                CoC (Control)
              </span>
              <span 
                className="px-4 py-2 border border-stone-700 text-stone-300 font-mono text-[11px] tracking-wider uppercase"
                title="Licentiate membership of the BOHS requiring continued professional development (CPD)"
              >
                LFOH
              </span>
              <a
                href="https://www.linkedin.com/in/gareth-brock"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 border border-stone-700 hover:border-[#d4af37] bg-[#0c0d0e] text-stone-200 hover:text-[#d4af37] font-mono text-[11px] tracking-wider uppercase transition duration-200 inline-flex items-center gap-1.5"
                title="Connect with Gareth Brock on LinkedIn"
              >
                LinkedIn <span aria-hidden="true">{"\u2197"}</span>
              </a>
            </div>
          </div>

          {/* Four Pillar Cards in Balanced 2x2 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 bg-[#0c0d0e] border border-stone-800 space-y-3">
              <div className="text-xs font-mono tracking-widest text-[#d4af37] uppercase">
                Accreditation
              </div>
              <h3 className="text-xl font-serif font-light text-stone-100">
                CertOH
              </h3>
              <p className="text-xs text-stone-400 tracking-wide uppercase font-medium">
                Certificate of Operational Competence
              </p>
              <p className="text-stone-400 text-xs sm:text-sm leading-relaxed font-light pt-2">
                Demonstrated professional proficiency in hazard identification, comprehensive measurement strategies, and health risk mitigation.
              </p>
            </div>

            <div className="p-8 bg-[#0c0d0e] border border-stone-800 space-y-3">
              <div className="text-xs font-mono tracking-widest text-[#d4af37] uppercase">
                Specialism
              </div>
              <h3 className="text-xl font-serif font-light text-stone-100">
                CoC (Control)
              </h3>
              <p className="text-xs text-stone-400 tracking-wide uppercase font-medium">
                Competence in Control of the Working Environment
              </p>
              <p className="text-stone-400 text-xs sm:text-sm leading-relaxed font-light pt-2">
                Specialist credential governing the design appraisal, aerodynamic performance testing, and specification of LEV extraction systems.
              </p>
            </div>

            <div className="p-8 bg-[#0c0d0e] border border-stone-800 space-y-3">
              <div className="text-xs font-mono tracking-widest text-[#d4af37] uppercase">
                Postgraduate
              </div>
              <h3 className="text-xl font-serif font-light text-stone-100">
                MSc Occupational Hygiene
              </h3>
              <p className="text-xs text-stone-400 tracking-wide uppercase font-medium">
                BOHS-Accredited Degree
              </p>
              <p className="text-stone-400 text-xs sm:text-sm leading-relaxed font-light pt-2">
                Postgraduate scientific grounding in aerosol physics, inhalation toxicology, physical agents, and statistical compliance modelling.
              </p>
            </div>

            <div className="p-8 bg-[#0c0d0e] border border-stone-800 space-y-3">
              <div className="text-xs font-mono tracking-widest text-[#d4af37] uppercase">
                Membership
              </div>
              <h3 className="text-xl font-serif font-light text-stone-100">
                LFOH
              </h3>
              <p className="text-xs text-stone-400 tracking-wide uppercase font-medium">
                Faculty of Occupational Hygiene
              </p>
              <p className="text-stone-400 text-xs sm:text-sm leading-relaxed font-light pt-2">
                Licentiate membership of the BOHS requiring continued professional development (CPD).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Decorative Hairline Rule */}
      <div className="max-w-6xl mx-auto w-full px-6">
        <div className="h-px bg-stone-800/80 w-full" />
      </div>

      {/* Governance, Standards & Commercial Onboarding Section */}
      <section id="governance" className="relative z-10 py-28 px-6 max-w-6xl mx-auto w-full">
        <div className="max-w-2xl mb-16 space-y-3">
          <span className="text-[11px] tracking-[0.25em] uppercase text-stone-400 font-medium">
            Corporate Assurance &amp; Procurement
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-stone-100 tracking-tight">
            Governance, Standards &amp; Commercial
          </h2>
          <p className="text-stone-400 text-sm sm:text-base font-light leading-relaxed">
            Transparent quality management, operational safety documentation, statutory insurances, and supplier onboarding details for client procurement teams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 01: Quality & Methodologies */}
          <Link 
            href="/quality"
            className="group p-10 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  01 // Quality Assurance
                </span>
                <span className="text-xs font-mono text-stone-500 group-hover:text-stone-200 transition">
                  ISO 9001 Aligned &rarr;
                </span>
              </div>
              <h3 className="text-2xl font-serif font-light text-stone-100 mb-3 tracking-wide">
                Quality Control &amp; Methodologies
              </h3>
              <p className="text-stone-400 text-sm leading-relaxed font-light mb-6">
                Sole-principal Quality Management System (QMS) structured around ISO 9001 principles. Full adherence to HSE MDHS 14/4, BS EN 689:2018, HSG 173, HSG 258, alongside NIOSH, OSHA, and ACGIH analytical and sampling protocols.
              </p>
            </div>
            <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-stone-300 group-hover:text-[#d4af37] transition">
              View Methodological Framework &rarr;
            </span>
          </Link>

          {/* Card 02: RAMS & Operational Safety */}
          <Link 
            href="/safety-rams"
            className="group p-10 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  02 // Field Safety
                </span>
                <span className="text-xs font-mono text-stone-500 group-hover:text-stone-200 transition">
                  RAMS Repository &rarr;
                </span>
              </div>
              <h3 className="text-2xl font-serif font-light text-stone-100 mb-3 tracking-wide">
                RAMS &amp; Operational Safety
              </h3>
              <p className="text-stone-400 text-sm leading-relaxed font-light mb-6">
                Standardised Risk Assessments and Method Statements (RAMS) governing on-site survey conduct, intrinsically safe (ATEX) instrumentation deployment, and safe working protocols in industrial environments.
              </p>
            </div>
            <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-stone-300 group-hover:text-[#d4af37] transition">
              Access RAMS &amp; Safety Protocols &rarr;
            </span>
          </Link>

          {/* Card 03: Insurance & Indemnity */}
          <Link 
            href="/insurance"
            className="group p-10 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  03 // Underwriting
                </span>
                <span className="text-xs font-mono text-stone-500 group-hover:text-stone-200 transition">
                  Policy Schedules &rarr;
                </span>
              </div>
              <h3 className="text-2xl font-serif font-light text-stone-100 mb-3 tracking-wide">
                Public Liability &amp; Indemnity
              </h3>
              <p className="text-stone-400 text-sm leading-relaxed font-light mb-6">
                Comprehensive Professional Indemnity (PI) and Public Liability (PL) coverage structured specifically for technical occupational hygiene advisory, exposure testing, and LEV statutory thorough examinations.
              </p>
            </div>
            <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-stone-300 group-hover:text-[#d4af37] transition">
              Review Insurance Cover &rarr;
            </span>
          </Link>

          {/* Card 04: Commercial & Banking */}
          <Link 
            href="/remittance"
            className="group p-10 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[#d4af37] tracking-[0.2em] uppercase">
                  04 // Procurement
                </span>
                <span className="text-xs font-mono text-stone-500 group-hover:text-stone-200 transition">
                  Supplier Setup &rarr;
                </span>
              </div>
              <h3 className="text-2xl font-serif font-light text-stone-100 mb-3 tracking-wide">
                Banking &amp; Remittance
              </h3>
              <p className="text-stone-400 text-sm leading-relaxed font-light mb-6">
                Dedicated business banking verification, BACS remittance details, purchase order procedures, and standard commercial settlement terms for rapid vendor onboarding.
              </p>
            </div>
            <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-stone-300 group-hover:text-[#d4af37] transition">
              View Commercial &amp; Payment Terms &rarr;
            </span>
          </Link>
        </div>
      </section>

      {/* Decorative Hairline Rule */}
      <div className="max-w-6xl mx-auto w-full px-6">
        <div className="h-px bg-stone-800/80 w-full" />
      </div>

      {/* Essential & Useful Links Section */}
      <section id="resources" className="relative z-10 py-28 px-6 max-w-6xl mx-auto w-full">
        <div className="max-w-2xl mb-16 space-y-3">
          <span className="text-[11px] tracking-[0.25em] uppercase text-stone-400 font-medium">
            Professional &amp; Regulatory Reference
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-stone-100 tracking-tight">
            Essential Industry Links
          </h2>
          <p className="text-stone-400 text-sm sm:text-base font-light leading-relaxed">
            Authoritative UK and international occupational hygiene directories, statutory regulatory guidance, and workplace health initiatives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Link 01: BOHS Directories (Consultants & OH Services) */}
          <div className="group p-8 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] text-[#d4af37] tracking-[0.2em] uppercase">
                  Chartered Body
                </span>
                <span className="font-mono text-xs text-stone-500 group-hover:text-[#d4af37] transition">
                  {"\u2197"}
                </span>
              </div>
              <h3 className="text-lg font-serif font-light text-stone-100 mb-2 group-hover:text-white transition">
                BOHS Directory of Consultants &amp; Services
              </h3>
              <p className="text-stone-400 text-xs leading-relaxed font-light mb-6">
                British Occupational Hygiene Society official registers for verifying accredited individual consultants, Faculty competencies, and corporate occupational hygiene service providers.
              </p>
            </div>
            <div className="pt-3 border-t border-stone-800/80 flex flex-col gap-2">
              <a
                href="https://www.bohs.org/find-an-occupational-hygienist/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase text-stone-300 hover:text-[#d4af37] transition"
              >
                <span>Individual Consultants</span>
                <span>bohs.org {"\u2197"}</span>
              </a>
              <a
                href="https://login.bohs.org/BOHS/Membership/2/BOHS/Directory-of-Occupational-Hygiene-Services/DOHSsearch.aspx?hkey=9ebddff5-70b9-455e-b77d-d310c2dcf4b6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase text-stone-300 hover:text-[#d4af37] transition"
              >
                <span>Directory of OH Services</span>
                <span>login.bohs.org {"\u2197"}</span>
              </a>
            </div>
          </div>

          {/* Link 02: IOHA */}
          <a
            href="https://www.ioha.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-8 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] text-[#d4af37] tracking-[0.2em] uppercase">
                  Global Federation
                </span>
                <span className="font-mono text-xs text-stone-500 group-hover:text-[#d4af37] transition">
                  {"\u2197"}
                </span>
              </div>
              <h3 className="text-lg font-serif font-light text-stone-100 mb-2 group-hover:text-white transition">
                International Occupational Hygiene Association (IOHA)
              </h3>
              <p className="text-stone-400 text-xs leading-relaxed font-light mb-6">
                Global umbrella body representing national occupational hygiene associations and internationally recognised certification schemes.
              </p>
            </div>
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-stone-400 group-hover:text-[#d4af37] transition">
              ioha.net &rarr;
            </span>
          </a>

          {/* Link 03: BOHS Breathe Freely */}
          <a
            href="https://www.breathefreely.org.uk/"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-8 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] text-[#d4af37] tracking-[0.2em] uppercase">
                  Respiratory Health
                </span>
                <span className="font-mono text-xs text-stone-500 group-hover:text-[#d4af37] transition">
                  {"\u2197"}
                </span>
              </div>
              <h3 className="text-lg font-serif font-light text-stone-100 mb-2 group-hover:text-white transition">
                BOHS Breathe Freely Initiative
              </h3>
              <p className="text-stone-400 text-xs leading-relaxed font-light mb-6">
                Practical industry guidance and exposure control toolkits dedicated to preventing occupational lung disease across construction and manufacturing.
              </p>
            </div>
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-stone-400 group-hover:text-[#d4af37] transition">
              breathefreely.org.uk &rarr;
            </span>
          </a>

          {/* Link 04: HSE COSHH & EH40 */}
          <a
            href="https://www.hse.gov.uk/coshh/"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-8 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] text-[#d4af37] tracking-[0.2em] uppercase">
                  UK Regulator
                </span>
                <span className="font-mono text-xs text-stone-500 group-hover:text-[#d4af37] transition">
                  {"\u2197"}
                </span>
              </div>
              <h3 className="text-lg font-serif font-light text-stone-100 mb-2 group-hover:text-white transition">
                HSE COSHH &amp; EH40 Exposure Limits
              </h3>
              <p className="text-stone-400 text-xs leading-relaxed font-light mb-6">
                Health and Safety Executive statutory guidance on hazardous substances, COSHH Essentials control advice, and EH40 Workplace Exposure Limits.
              </p>
            </div>
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-stone-400 group-hover:text-[#d4af37] transition">
              hse.gov.uk/coshh &rarr;
            </span>
          </a>

          {/* Link 05: HSE LEV Guidance */}
          <a
            href="https://www.hse.gov.uk/lev/"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-8 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] text-[#d4af37] tracking-[0.2em] uppercase">
                  Engineering Control
                </span>
                <span className="font-mono text-xs text-stone-500 group-hover:text-[#d4af37] transition">
                  {"\u2197"}
                </span>
              </div>
              <h3 className="text-lg font-serif font-light text-stone-100 mb-2 group-hover:text-white transition">
                HSE Local Exhaust Ventilation (HSG258)
              </h3>
              <p className="text-stone-400 text-xs leading-relaxed font-light mb-6">
                Official employer and supplier guidance covering LEV hood design, commissioning benchmarks, and statutory 14-month TExT inspections.
              </p>
            </div>
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-stone-400 group-hover:text-[#d4af37] transition">
              hse.gov.uk/lev &rarr;
            </span>
          </a>

          {/* Link 06: UKAS Directory */}
          <a
            href="https://www.ukas.com/find-an-organisation/"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-8 bg-[#0f1012] border border-stone-800/80 hover:border-[#d4af37]/60 transition duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] text-[#d4af37] tracking-[0.2em] uppercase">
                  Laboratory Assurance
                </span>
                <span className="font-mono text-xs text-stone-500 group-hover:text-[#d4af37] transition">
                  {"\u2197"}
                </span>
              </div>
              <h3 className="text-lg font-serif font-light text-stone-100 mb-2 group-hover:text-white transition">
                UKAS Accredited Laboratories
              </h3>
              <p className="text-stone-400 text-xs leading-relaxed font-light mb-6">
                United Kingdom Accreditation Service register for verifying ISO/IEC 17025 accredited analytical chemistry and biological monitoring labs.
              </p>
            </div>
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-stone-400 group-hover:text-[#d4af37] transition">
              ukas.com &rarr;
            </span>
          </a>
        </div>
      </section>

      {/* Decorative Hairline Rule */}
      <div className="max-w-6xl mx-auto w-full px-6">
        <div className="h-px bg-stone-800/80 w-full" />
      </div>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 py-24 px-6 max-w-4xl mx-auto w-full">
        <div className="text-center mb-12 space-y-3">
          <span className="text-[11px] tracking-[0.25em] uppercase text-stone-400 font-medium">
            Direct Dialogue
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-stone-100 tracking-tight">
            Schedule an Engagement
          </h2>
          <p className="text-stone-400 text-sm font-light max-w-md mx-auto">
            Discuss upcoming occupational hygiene monitoring, LEV testing, or any other Workplace Health specific advisory requirements for early 2027.
          </p>
        </div>
        <ContactForm />
      </section>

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
            <a href="#services" className="hover:text-stone-200 transition">Services</a>
            <a href="#about" className="hover:text-stone-200 transition">Qualifications</a>
            <Link href="/quality" className="hover:text-stone-200 transition">Quality &amp; Standards</Link>
            <Link href="/safety-rams" className="hover:text-stone-200 transition">RAMS</Link>
            <Link href="/insurance" className="hover:text-stone-200 transition">Insurance</Link>
            <Link href="/remittance" className="hover:text-stone-200 transition">Remittance</Link>
            <a href="#resources" className="hover:text-stone-200 transition">Industry Links</a>
            <Link href="/privacy" className="hover:text-stone-200 transition">Privacy Notice</Link>
          </div>

          <div className="space-y-1 text-[11px] text-stone-500 tracking-wider">
            <p>
              Waterledge Consultancy is the trading name of Gareth Brock (Sole Trader) &bull; [Your Address] &bull; ICO Reg: [ZBxxxxxx]
            </p>
            <p className="text-stone-600">
              &copy; {new Date().getFullYear()} Waterledge Consultancy. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}