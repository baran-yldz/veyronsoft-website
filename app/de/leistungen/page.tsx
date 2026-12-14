import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/services";
import Breadcrumb from "@/components/Breadcrumb";

const BASE_URL = "https://veyronsoft.com";

export const metadata: Metadata = {
  title: "Unsere Leistungen — Softwarelösungen",
  description:
    "Webentwicklung, Mobile-App-Entwicklung und Embedded-Software-Dienstleistungen in der Türkei und international. Jede Anfrage findet ihre Lösung mit Veyron Soft.",
  keywords: [
    "Softwareunternehmen",
    "Webentwicklung",
    "Mobile App",
    "Embedded Software",
    "Softwarelösungen",
  ],
  alternates: {
    canonical: `${BASE_URL}/de/leistungen`,
    languages: {
      tr: `${BASE_URL}/hizmetler`,
      en: `${BASE_URL}/en/services`,
      de: `${BASE_URL}/de/leistungen`,
      "x-default": `${BASE_URL}/hizmetler`,
    },
  },
};

export default function LeistungenPage() {
  return (
    <div lang="de" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#7c6fff]/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 relative z-10">
        <Breadcrumb
          items={[
            { label: "Startseite", href: "/de" },
            { label: "Leistungen", href: "/de/leistungen" },
          ]}
        />
        <header className="text-center mb-14">
          <p className="text-xs sm:text-sm text-[#7c6fff] font-semibold uppercase tracking-widest mb-3">
            Unsere Leistungen
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold mb-4">Unsere Softwarelösungen</h1>
          <p className="text-[#8890aa] max-w-2xl mx-auto leading-relaxed">
            Von der Website über die mobile App bis hin zu eingebetteten Systemen und Maschinensoftware —
            wir bieten alle benötigten Softwarelösungen in der Türkei und international aus einer Hand.
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-5">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/de/leistungen/${s.slugDe}`}
              className="group relative rounded-2xl border border-[#1c2236] bg-[#0e1220] p-7 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
            >
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${s.color}`} />
              <h2 className="text-lg font-bold mb-3 group-hover:text-white transition-colors">{s.de.shortTitle}</h2>
              <p className="text-[#8890aa] text-sm leading-relaxed mb-5">{s.de.cardDescription}</p>
              <span className={`text-sm font-semibold bg-gradient-to-r ${s.color} bg-clip-text text-transparent`}>
                Mehr erfahren →
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/de/kontakt"
            className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-[#7c6fff] to-[#00e5ff] text-white font-semibold hover:opacity-90 transition-opacity glow"
          >
            Kostenloses Angebot erhalten →
          </Link>
        </div>
      </div>
    </div>
  );
}
