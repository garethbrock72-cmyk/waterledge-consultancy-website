import Link from "next/link";

export default function PrivacyNoticePage() {
  const sections = [
    {
      ref: "01",
      title: "Who We Are",
      content:
        "Waterledge Consultancy is an occupational hygiene practice run by Gareth Brock as a sole trader. Contact: [enquiries@waterledgeconsultancy.co.uk], [Virtual Business / Service Address]. ICO registration number: [ZBxxxxxx].",
    },
    {
      ref: "02",
      title: "What We Collect",
      content:
        "If you contact us via our website enquiry form or email, we keep your name, contact details, organisation details, and message so we can reply. If we work for your organisation, we keep your work contact details and our correspondence. If you are monitored as part of an occupational hygiene assessment for your employer, we record your job role, tasks, and exposure measurement results on behalf of your employer.",
    },
    {
      ref: "03",
      title: "Why & On What Basis",
      content:
        "We process personal data to respond to enquiries and deliver our consultancy services (contract and legitimate interests), and to help employers meet their statutory workplace health and safety duties (their legal obligations).",
    },
    {
      ref: "04",
      title: "Who We Share It With",
      content:
        "Our UKAS-accredited analysing laboratories, IT, email, and cloud hosting providers, our accountant and professional advisers, and regulators where the law requires. We never sell personal data.",
    },
    {
      ref: "05",
      title: "How Long We Keep It",
      content:
        "Enquiries that do not lead to work are retained for 12 months. Client project records are retained as set out in our retention schedule—up to 40 years for personal exposure records, reflecting employers' statutory duties under the Control of Substances Hazardous to Health Regulations (COSHH).",
    },
    {
      ref: "06",
      title: "Cookies & Website Analytics",
      content:
        "This website does not use advertising, marketing, or third-party tracking cookies. Only strictly necessary technical storage required to deliver the website securely and process contact form submissions is used.",
    },
    {
      ref: "07",
      title: "Your Rights",
      content:
        "Under UK GDPR, you can ask to see, correct, or delete your personal data, or object to how we use it. Where we process exposure measurement data on behalf of your employer, we will pass your request to them as the data controller.",
    },
    {
      ref: "08",
      title: "Complaints",
      content:
        "If you are unhappy with how I have handled your data, contact me at [enquiries@waterledgeconsultancy.co.uk] and I will acknowledge your complaint within 30 days. You can also complain to the Information Commissioner's Office (ICO) at ico.org.uk or on 0303 123 1113.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0c0d0e] text-stone-200 font-sans antialiased">
      {/* Sub-page Header */}
      <header className="sticky top-0 z-50 bg-[#0c0d0e]/90 backdrop-blur-md border-b border-stone-800/80">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex flex-col">
            <span className="font-serif text-lg font-light tracking-[0.08em] text-stone-100 uppercase">
              Waterledge
            </span>
            <span className="text-[9px] tracking-[0.3em] uppercase text-stone-400 font-medium">
              Consultancy
            </span>
          </Link>
          <Link
            href="/"
            className="text-[11px] font-medium tracking-[0.22em] uppercase text-stone-400 hover:text-stone-100 transition"
          >
            &larr; Return to Main Page
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-20 space-y-12">
        <div className="space-y-4 border-b border-stone-800 pb-8">
          <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-[#d4af37]">
            Data Protection &amp; UK GDPR
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-light text-stone-100 tracking-tight">
            Privacy Notice
          </h1>
          <p className="text-stone-400 text-xs sm:text-sm font-light">
            Last updated: December 2026 &bull; Applicable to waterledgeconsultancy.co.uk and consultancy engagements.
          </p>
        </div>

        <div className="space-y-6">
          {sections.map((item) => (
            <section
              key={item.ref}
              className="p-8 bg-[#0f1012] border border-stone-800/80 space-y-2.5"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#d4af37] tracking-widest uppercase">
                  {item.ref} //
                </span>
                <h2 className="text-xl font-serif font-light text-stone-100">
                  {item.title}
                </h2>
              </div>
              <p className="text-stone-400 text-xs sm:text-sm font-light leading-relaxed">
                {item.content}
              </p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}