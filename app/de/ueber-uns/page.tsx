import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import AboutSection from "@/components/AboutSection";

const BASE_URL = "https://veyronsoft.com";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Bei Veyron Soft begleiten wir Projekte jeder Größenordnung — von kleinen Startups bis zu großen Unternehmen — in jeder Phase, von der Technologieauswahl bis zum Deployment.",
  keywords: ["über veyron soft", "softwareunternehmen", "über uns"],
  alternates: {
    canonical: `${BASE_URL}/de/ueber-uns`,
    languages: {
      tr: `${BASE_URL}/hakkimizda`,
      en: `${BASE_URL}/en/about`,
      de: `${BASE_URL}/de/ueber-uns`,
      "x-default": `${BASE_URL}/hakkimizda`,
    },
  },
};

export default function UeberUnsPage() {
  return (
    <div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">
        <Breadcrumb
          className="mb-0"
          items={[
            { label: "Startseite", href: "/de" },
            { label: "Über uns", href: "/de/ueber-uns" },
          ]}
        />
      </div>
      <AboutSection lang="de" standalone />
    </div>
  );
}
