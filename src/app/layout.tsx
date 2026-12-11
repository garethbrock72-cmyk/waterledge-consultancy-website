import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://waterledgeconsultancy.co.uk"),
  title: {
    default: "Waterledge Consultancy | Safeguarding Health in the Workplace",
    template: "%s | Waterledge Consultancy",
  },
  description:
    "Specialist occupational hygiene consultancy providing workplace health risk assessment, monitoring and practical solutions to achieve compliance with applicable legislation.",
  keywords: [
    "Occupational Hygiene",
    "Workplace Exposure Monitoring",
    "LEV Testing",
    "COSHH Assessment",
    "BS EN 689",
    "Workplace Exposure Limits",
    "Noise and Vibration Assessment",
  ],
  authors: [{ name: "Waterledge Consultancy" }],
  openGraph: {
    title: "Waterledge Consultancy | Occupational Hygiene & Exposure Control",
    description:
      "Specialising in workplace health risk assessment, exposure monitoring, LEV testing, and solutions driven compliance. Launching early 2027.",
    url: "https://waterledgeconsultancy.co.uk",
    siteName: "Waterledge Consultancy",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Waterledge Consultancy - Safeguarding Health in the Workplace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Waterledge Consultancy | Occupational Hygiene & Exposure Control",
    description:
      "Workplace air, noise and vibration monitoring, LEV testing, and health risk reduction solutions.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className="scroll-smooth">
      <body className="bg-[#0c0d0e] text-stone-200 font-sans antialiased flex flex-col min-h-screen">
        <div className="flex-1">{children}</div>

        {/* Global Site Footer */}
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
              <Link href="/#services" className="hover:text-stone-200 transition">
                Services
              </Link>
              <Link href="/#about" className="hover:text-stone-200 transition">
                Qualifications
              </Link>
              <Link href="/quality" className="hover:text-stone-200 transition">
                Quality &amp; Standards
              </Link>
              <Link href="/safety-rams" className="hover:text-stone-200 transition">
                RAMS
              </Link>
              <Link href="/insurance" className="hover:text-stone-200 transition">
                Insurance
              </Link>
              <Link href="/remittance" className="hover:text-stone-200 transition">
                Remittance
              </Link>
              <Link href="/#resources" className="hover:text-stone-200 transition">
                Industry Links
              </Link>
              <Link href="/privacy" className="hover:text-stone-200 transition">
                Privacy Notice
              </Link>
            </div>

            <div className="space-y-1 text-[11px] text-stone-500 tracking-wider">
              <p>
                Waterledge Consultancy is the trading name of Gareth Brock (Sole Trader) &bull; Waterledge, Cirencester, GL7 7DA &bull; ICO Reg: ZC324665
              </p>
              <p className="text-stone-600">
                &copy; {new Date().getFullYear()} Waterledge Consultancy. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}