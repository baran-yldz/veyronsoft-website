import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, getServiceByEnSlug } from "@/lib/services";
import Breadcrumb from "@/components/Breadcrumb";

const BASE_URL = "https://veyronsoft.com";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slugEn }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceByEnSlug(slug);
  if (!service) return {};

  const url = `${BASE_URL}/en/services/${service.slugEn}`;
  return {
    title: service.en.metaTitle,
    description: service.en.metaDescription,
    keywords: service.en.keywords,
    alternates: {
      canonical: url,
      languages: {
        tr: `${BASE_URL}/hizmetler/${service.slug}`,
        en: url,
        de: `${BASE_URL}/de/leistungen/${service.slugDe}`,
        "x-default": `${BASE_URL}/hizmetler/${service.slug}`,
      },
    },
    openGraph: {
      title: service.en.metaTitle,
      description: service.en.metaDescription,
      url,
      type: "website",
    },
  };
}

export default async function ServicePageEn({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceByEnSlug(slug);
  if (!service) notFound();

  const en = service.en;
  const url = `${BASE_URL}/en/services/${service.slugEn}`;
  const currentIndex = services.findIndex((s) => s.slugEn === service.slugEn);
  const prevService = services[(currentIndex - 1 + services.length) % services.length];
  const nextService = services[(currentIndex + 1) % services.length];

  return (
    <div lang="en" className="relative overflow-hidden">
      {/* Structured data: Service + FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: en.metaTitle,
              description: en.metaDescription,
              url,
              areaServed: [
                { "@type": "Country", name: "Turkey" },
                { "@type": "Country", name: "Germany" },
                { "@type": "Country", name: "United States" },
              ],
              provider: {
                "@type": "Organization",
                name: "Veyron Soft",
                url: BASE_URL,
                telephone: "+905468687874",
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: en.faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]),
        }}
      />

      {/* Background */}
      <div aria-hidden="true" className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-[#7c6fff]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 relative z-10">
        <div className="flex items-center justify-between gap-4 mb-8">
          <Breadcrumb
            className="mb-0"
            items={[
              { label: "Home", href: "/en" },
              { label: "Services", href: "/en/services" },
              { label: en.shortTitle, href: `/en/services/${service.slugEn}` },
            ]}
          />
          <div className="flex items-center gap-2 flex-shrink-0">
            <Link
              href={`/en/services/${prevService.slugEn}`}
              aria-label={`Previous service: ${prevService.en.shortTitle}`}
              title={prevService.en.shortTitle}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#1c2236] text-[#9aa0be] hover:text-white hover:border-[#7c6fff]/50 transition-colors"
            >
              ←
            </Link>
            <Link
              href={`/en/services/${nextService.slugEn}`}
              aria-label={`Next service: ${nextService.en.shortTitle}`}
              title={nextService.en.shortTitle}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#1c2236] text-[#9aa0be] hover:text-white hover:border-[#7c6fff]/50 transition-colors"
            >
              →
            </Link>
          </div>
        </div>

        {/* Hero */}
        <header className="mb-14">
          <div className={`inline-block h-1 w-16 rounded-full bg-gradient-to-r ${service.color} mb-6`} />
          <h1 className="text-3xl sm:text-5xl font-bold mb-6 leading-tight">{en.h1}</h1>
          <p className="text-base sm:text-lg text-[#8890aa] leading-relaxed">{en.intro}</p>
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <Link
              href="/en/contact"
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#7c6fff] to-[#00e5ff] text-white font-semibold hover:opacity-90 transition-opacity text-center glow"
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:+905468687874"
              className="px-7 py-3.5 rounded-xl border border-[#1c2236] text-[#9aa0be] font-semibold hover:border-[#7c6fff]/60 hover:text-white transition-all text-center"
            >
              Call Now: +90 546 868 78 74
            </a>
          </div>
        </header>

        {/* Highlights */}
        <section className="mb-16" aria-label="Highlights">
          <h2 className="text-2xl font-bold mb-8">Why Veyron Soft?</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {en.highlights.map((h) => (
              <div key={h.title} className="p-6 rounded-2xl border border-[#1c2236] bg-[#0e1220]">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.color}`} />
                  {h.title}
                </h3>
                <p className="text-[#8890aa] text-sm leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="mb-16" aria-label="Process">
          <h2 className="text-2xl font-bold mb-8">How We Work</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {en.process.map((p) => (
              <div key={p.step} className="p-6 rounded-2xl border border-[#1c2236] bg-[#0e1220]">
                <span className={`text-2xl font-bold bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>{p.step}</span>
                <h3 className="font-semibold mt-3 mb-1.5">{p.title}</h3>
                <p className="text-[#8890aa] text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16" aria-label="Frequently asked questions">
          <h2 className="text-2xl font-bold mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {en.faq.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-[#1c2236] bg-[#0e1220] p-5">
                <summary className="font-semibold cursor-pointer list-none flex items-center justify-between gap-4">
                  {f.q}
                  <span className="text-[#7c6fff] transition-transform group-open:rotate-45 text-xl flex-shrink-0">+</span>
                </summary>
                <p className="text-[#8890aa] text-sm leading-relaxed mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-2xl border border-[#1c2236] bg-gradient-to-br from-[#0e1220] to-[#111827] p-8 sm:p-10 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Let&apos;s talk about your project</h2>
          <p className="text-[#8890aa] mb-6 max-w-lg mx-auto">
            Let&apos;s set up a free discovery call for your {en.shortTitle.toLowerCase()} needs, anywhere in Turkey or internationally.
          </p>
          <Link
            href="/en/contact"
            className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-[#7c6fff] to-[#00e5ff] text-white font-semibold hover:opacity-90 transition-opacity glow"
          >
            Get a Free Quote →
          </Link>
        </section>

        {/* Other services */}
        <section className="mt-16" aria-label="Other services">
          <h2 className="text-xl font-bold mb-6">Our Other Services</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {services.filter((s) => s.slugEn !== service.slugEn).map((s) => (
              <Link
                key={s.slugEn}
                href={`/en/services/${s.slugEn}`}
                className="p-5 rounded-2xl border border-[#1c2236] bg-[#0e1220] hover:border-[#7c6fff]/50 transition-colors group"
              >
                <h3 className="font-semibold mb-1.5 group-hover:text-white transition-colors">{s.en.shortTitle}</h3>
                <p className="text-[#8890aa] text-sm leading-relaxed">{s.en.cardDescription}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
