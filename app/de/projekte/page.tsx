import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import Breadcrumb from "@/components/Breadcrumb";

const BASE_URL = "https://veyronsoft.com";

export const metadata: Metadata = {
  title: "Unsere Projekte",
  description:
    "Reale Projekte von Veyron Soft: eine Handheld-Terminal-Anwendung für den Einzelhandel, ein Unternehmens-ERP-System und ein Bildverarbeitungsprojekt für eine Menschenrechtsinitiative.",
  keywords: ["Referenzprojekte", "Softwareprojekte", "Portfolio"],
  alternates: {
    canonical: `${BASE_URL}/de/projekte`,
    languages: {
      tr: `${BASE_URL}/projeler`,
      en: `${BASE_URL}/en/projects`,
      de: `${BASE_URL}/de/projekte`,
      "x-default": `${BASE_URL}/projeler`,
    },
  },
};

export default function ProjektePage() {
  return (
    <div lang="de" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#7c6fff]/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 relative z-10">
        <Breadcrumb
          items={[
            { label: "Startseite", href: "/de" },
            { label: "Projekte", href: "/de/projekte" },
          ]}
        />
        <header className="text-center mb-14">
          <h1 className="text-3xl sm:text-5xl font-bold mb-4">Unsere Projekte</h1>
          <p className="text-[#8890aa] max-w-2xl mx-auto leading-relaxed">
            Einige reale Projekte, die wir für Kunden aus unterschiedlichen Branchen umgesetzt haben.
          </p>
        </header>

        <div className="space-y-6 sm:space-y-8">
          {projects.map((p) => (
            <article key={p.slug} className="rounded-2xl border border-[#1c2236] bg-[#0e1220] p-6 sm:p-8">
              <div className={`inline-block h-1 w-16 rounded-full bg-gradient-to-r ${p.color} mb-5`} />
              <h2 className="text-xl sm:text-2xl font-bold mb-1.5">{p.de.title}</h2>
              <p className="text-sm text-[#7a82a0] mb-5">{p.de.client}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {p.de.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 sm:px-3 py-1 text-xs sm:text-sm rounded-lg bg-[#111827] border border-[#1c2236] text-[#9aa0be]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-[#7c6fff] mb-1.5">Herausforderung</h3>
                  <p className="text-[#8890aa] text-sm leading-relaxed">{p.de.challenge}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#7c6fff] mb-1.5">Lösung</h3>
                  <p className="text-[#8890aa] text-sm leading-relaxed">{p.de.solution}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#7c6fff] mb-1.5">Ergebnis</h3>
                  <p className="text-[#8890aa] text-sm leading-relaxed">{p.de.result}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
