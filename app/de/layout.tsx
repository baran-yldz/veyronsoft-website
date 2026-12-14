import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Logo from "@/components/Logo";

const BASE_URL = "https://veyronsoft.com";

export const metadata: Metadata = {
  title: {
    default: "Veyron Soft — Softwareunternehmen in der Türkei",
    template: "%s | Veyron Soft",
  },
  description:
    "Webentwicklung, Mobile-App-Entwicklung und Embedded-Software-Dienstleistungen in der Türkei und international. Sie fragen, wir coden — setzen Sie Ihr Softwareprojekt mit Veyron Soft vertrauensvoll um.",
  keywords: [
    "Softwareunternehmen Türkei",
    "Webentwicklung Türkei",
    "Mobile-App-Entwicklung Türkei",
    "Embedded Software Türkei",
    "iOS Android App Türkei",
    "Next.js Entwickler Türkei",
    "Veyron Soft",
  ],
  alternates: {
    canonical: `${BASE_URL}/de`,
    languages: {
      tr: BASE_URL,
      en: `${BASE_URL}/en`,
      de: `${BASE_URL}/de`,
      "x-default": BASE_URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: `${BASE_URL}/de`,
    siteName: "Veyron Soft",
    title: "Veyron Soft — Softwareunternehmen in der Türkei",
    description: "Web-, Mobil- und Embedded-Softwarelösungen in der Türkei und international. Sie fragen, wir coden — mit Veyron Soft.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Veyron Soft — Softwareunternehmen in der Türkei",
    description: "Web-, Mobil- und Embedded-Softwarelösungen in der Türkei und international. Sie fragen, wir coden — mit Veyron Soft.",
  },
};

export default function DeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar lang="de" />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-[#1c2236] py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#4a5070]">
          <div className="flex items-center gap-2.5">
            <Logo size={28} />
            <span className="font-bold gradient-text">Veyron Soft</span>
          </div>
          <p>© {new Date().getFullYear()} Veyron Soft. Alle Rechte vorbehalten.</p>
          <a href="mailto:info@veyronsoft.com" className="hover:text-white transition-colors">
            info@veyronsoft.com
          </a>
        </div>
      </footer>
    </>
  );
}
