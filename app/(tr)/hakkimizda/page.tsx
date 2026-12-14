import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import AboutSection from "@/components/AboutSection";

const BASE_URL = "https://veyronsoft.com";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Veyron Soft olarak, küçük startup'lardan büyük kurumlara kadar her ölçekte projede teknoloji seçiminden deploy'a tüm aşamalarda yanınızdayız.",
  keywords: ["veyron soft hakkında", "yazılım firması", "hakkımızda"],
  alternates: {
    canonical: `${BASE_URL}/hakkimizda`,
    languages: {
      tr: `${BASE_URL}/hakkimizda`,
      en: `${BASE_URL}/en/about`,
      de: `${BASE_URL}/de/ueber-uns`,
      "x-default": `${BASE_URL}/hakkimizda`,
    },
  },
};

export default function HakkimizdaPage() {
  return (
    <div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">
        <Breadcrumb
          className="mb-0"
          items={[
            { label: "Ana Sayfa", href: "/" },
            { label: "Hakkımızda", href: "/hakkimizda" },
          ]}
        />
      </div>
      <AboutSection lang="tr" standalone />
    </div>
  );
}
