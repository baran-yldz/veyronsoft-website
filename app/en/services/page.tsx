import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/services";
import Breadcrumb from "@/components/Breadcrumb";

const BASE_URL = "https://veyronsoft.com";

export const metadata: Metadata = {
  title: "Our Services — Software Solutions",
  description:
    "Website development, mobile app development and embedded software services across Turkey and internationally. Bring your idea to life professionally with Veyron Soft.",
  keywords: [
    "software company",
    "web development",
    "mobile app",
    "embedded software",
    "software solutions",
  ],
  alternates: {
    canonical: `${BASE_URL}/en/services`,
    languages: {
      tr: `${BASE_URL}/hizmetler`,
      en: `${BASE_URL}/en/services`,
      de: `${BASE_URL}/de/leistungen`,
      "x-default": `${BASE_URL}/hizmetler`,
    },
  },
};

export default function ServicesPageEn() {
  return (
    <div lang="en" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#7c6fff]/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 relative z-10">
        <Breadcrumb
          items={[
            { label: "Home", href: "/en" },
            { label: "Services", href: "/en/services" },
          ]}
        />
        <header className="text-center mb-14">
          <p className="text-xs sm:text-sm text-[#7c6fff] font-semibold uppercase tracking-widest mb-3">
            Our Services
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold mb-4">Our Software Solutions</h1>
          <p className="text-[#8890aa] max-w-2xl mx-auto leading-relaxed">
            From websites to mobile apps, embedded systems to machine software — we offer every
            software solution you need under one roof, across Turkey and internationally.
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-5">
          {services.map((s) => (
            <Link
              key={s.slugEn}
              href={`/en/services/${s.slugEn}`}
              className="group relative rounded-2xl border border-[#1c2236] bg-[#0e1220] p-7 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
            >
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${s.color}`} />
              <h2 className="text-lg font-bold mb-3 group-hover:text-white transition-colors">{s.en.shortTitle}</h2>
              <p className="text-[#8890aa] text-sm leading-relaxed mb-5">{s.en.cardDescription}</p>
              <span className={`text-sm font-semibold bg-gradient-to-r ${s.color} bg-clip-text text-transparent`}>
                Learn more →
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/en/contact"
            className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-[#7c6fff] to-[#00e5ff] text-white font-semibold hover:opacity-90 transition-opacity glow"
          >
            Get a Free Quote →
          </Link>
        </div>
      </div>
    </div>
  );
}
