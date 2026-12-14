import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Logo from "@/components/Logo";

const BASE_URL = "https://veyronsoft.com";

export const metadata: Metadata = {
  title: {
    default: "Veyron Soft — Software Company in Turkey",
    template: "%s | Veyron Soft",
  },
  description:
    "Web development, mobile app development and embedded software services across Turkey and internationally. You request, we code — build your software project with confidence with Veyron Soft.",
  keywords: [
    "software company Turkey",
    "web development Turkey",
    "mobile app development Turkey",
    "embedded software Turkey",
    "iOS Android app Turkey",
    "Next.js developer Turkey",
    "Veyron Soft",
  ],
  alternates: {
    canonical: `${BASE_URL}/en`,
    languages: {
      tr: BASE_URL,
      en: `${BASE_URL}/en`,
      de: `${BASE_URL}/de`,
      "x-default": BASE_URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${BASE_URL}/en`,
    siteName: "Veyron Soft",
    title: "Veyron Soft — Software Company in Turkey",
    description: "Web, mobile and embedded software solutions across Turkey and internationally. You request, we code — with Veyron Soft.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Veyron Soft — Software Company in Turkey",
    description: "Web, mobile and embedded software solutions across Turkey and internationally. You request, we code — with Veyron Soft.",
  },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar lang="en" />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-[#1c2236] py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#4a5070]">
          <div className="flex items-center gap-2.5">
            <Logo size={28} />
            <span className="font-bold gradient-text">Veyron Soft</span>
          </div>
          <p>© {new Date().getFullYear()} Veyron Soft. All rights reserved.</p>
          <a href="mailto:info@veyronsoft.com" className="hover:text-white transition-colors">
            info@veyronsoft.com
          </a>
        </div>
      </footer>
    </>
  );
}
