import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import ContactSection from "@/components/ContactSection";

const BASE_URL = "https://veyronsoft.com";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Ne istediğinizi söyleyin, biz halledelim. Projeniz için Veyron Soft ile hemen iletişime geçin.",
  keywords: ["iletişim", "teklif al", "veyron soft iletişim"],
  alternates: {
    canonical: `${BASE_URL}/iletisim`,
    languages: {
      tr: `${BASE_URL}/iletisim`,
      en: `${BASE_URL}/en/contact`,
      de: `${BASE_URL}/de/kontakt`,
      "x-default": `${BASE_URL}/iletisim`,
    },
  },
};

export default function IletisimPage() {
  return (
    <div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6">
        <Breadcrumb
          className="mb-0"
          items={[
            { label: "Ana Sayfa", href: "/" },
            { label: "İletişim", href: "/iletisim" },
          ]}
        />
      </div>
      <ContactSection lang="tr" standalone />
    </div>
  );
}
