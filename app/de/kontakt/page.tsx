import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import ContactSection from "@/components/ContactSection";

const BASE_URL = "https://veyronsoft.com";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Sagen Sie uns, was Sie brauchen, und wir setzen es um. Kontaktieren Sie Veyron Soft für Ihr Projekt.",
  keywords: ["kontakt", "angebot anfordern", "veyron soft kontakt"],
  alternates: {
    canonical: `${BASE_URL}/de/kontakt`,
    languages: {
      tr: `${BASE_URL}/iletisim`,
      en: `${BASE_URL}/en/contact`,
      de: `${BASE_URL}/de/kontakt`,
      "x-default": `${BASE_URL}/iletisim`,
    },
  },
};

export default function KontaktPage() {
  return (
    <div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6">
        <Breadcrumb
          className="mb-0"
          items={[
            { label: "Startseite", href: "/de" },
            { label: "Kontakt", href: "/de/kontakt" },
          ]}
        />
      </div>
      <ContactSection lang="de" standalone />
    </div>
  );
}
