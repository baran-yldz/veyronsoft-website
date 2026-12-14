import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import ContactSection from "@/components/ContactSection";

const BASE_URL = "https://veyronsoft.com";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us what you need and let's get it built. Get in touch with Veyron Soft about your project.",
  keywords: ["contact", "get a quote", "veyron soft contact"],
  alternates: {
    canonical: `${BASE_URL}/en/contact`,
    languages: {
      tr: `${BASE_URL}/iletisim`,
      en: `${BASE_URL}/en/contact`,
      de: `${BASE_URL}/de/kontakt`,
      "x-default": `${BASE_URL}/iletisim`,
    },
  },
};

export default function ContactPageEn() {
  return (
    <div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6">
        <Breadcrumb
          className="mb-0"
          items={[
            { label: "Home", href: "/en" },
            { label: "Contact", href: "/en/contact" },
          ]}
        />
      </div>
      <ContactSection lang="en" standalone />
    </div>
  );
}
