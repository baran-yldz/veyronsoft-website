import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import Breadcrumb from "@/components/Breadcrumb";

const BASE_URL = "https://veyronsoft.com";

export const metadata: Metadata = {
  title: "Projelerimiz",
  description:
    "Veyron Soft'un tamamladığı gerçek projelerden örnekler: perakende el terminali uygulaması, kurumsal ERP sistemi ve insan hakları amaçlı görüntü işleme projesi.",
  keywords: ["referans projeler", "yazılım projeleri", "portfolyo"],
  alternates: {
    canonical: `${BASE_URL}/projeler`,
    languages: {
      tr: `${BASE_URL}/projeler`,
      en: `${BASE_URL}/en/projects`,
      de: `${BASE_URL}/de/projekte`,
      "x-default": `${BASE_URL}/projeler`,
    },
  },
};

export default function ProjelerPage() {
  return (
    <div lang="tr" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#7c6fff]/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 relative z-10">
        <Breadcrumb
          items={[
            { label: "Ana Sayfa", href: "/" },
            { label: "Projeler", href: "/projeler" },
          ]}
        />
        <header className="text-center mb-14">
          <h1 className="text-3xl sm:text-5xl font-bold mb-4">Projelerimiz</h1>
          <p className="text-[#8890aa] max-w-2xl mx-auto leading-relaxed">
            Farklı sektörlerden müşterilerimiz için hayata geçirdiğimiz gerçek projelerden örnekler.
          </p>
        </header>

        <div className="space-y-6 sm:space-y-8">
          {projects.map((p) => (
            <article key={p.slug} className="rounded-2xl border border-[#1c2236] bg-[#0e1220] p-6 sm:p-8">
              <div className={`inline-block h-1 w-16 rounded-full bg-gradient-to-r ${p.color} mb-5`} />
              <h2 className="text-xl sm:text-2xl font-bold mb-1.5">{p.tr.title}</h2>
              <p className="text-sm text-[#7a82a0] mb-5">{p.tr.client}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {p.tr.tags.map((tag) => (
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
                  <h3 className="text-sm font-semibold text-[#7c6fff] mb-1.5">Zorluk</h3>
                  <p className="text-[#8890aa] text-sm leading-relaxed">{p.tr.challenge}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#7c6fff] mb-1.5">Çözüm</h3>
                  <p className="text-[#8890aa] text-sm leading-relaxed">{p.tr.solution}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#7c6fff] mb-1.5">Sonuç</h3>
                  <p className="text-[#8890aa] text-sm leading-relaxed">{p.tr.result}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
