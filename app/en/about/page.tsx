import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import AboutSection from "@/components/AboutSection";

const BASE_URL = "https://veyronsoft.com";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "At Veyron Soft, we support projects of all sizes — from small startups to large enterprises — at every stage from technology selection to deployment.",
  keywords: ["about veyron soft", "software company", "about us"],
  alternates: {
    canonical: `${BASE_URL}/en/about`,
    languages: {
      tr: `${BASE_URL}/hakkimizda`,
      en: `${BASE_URL}/en/about`,
      de: `${BASE_URL}/de/ueber-uns`,
      "x-default": `${BASE_URL}/hakkimizda`,
    },
  },
};

export default function AboutPageEn() {
  return (
    <div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">
        <Breadcrumb
          className="mb-0"
          items={[
            { label: "Home", href: "/en" },
            { label: "About", href: "/en/about" },
          ]}
        />
      </div>
      <AboutSection lang="en" standalone />
    </div>
  );
}
