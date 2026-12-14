import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import PhoneClickTracking from "@/components/PhoneClickTracking";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BASE_URL = "https://veyronsoft.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Veyron Soft — Web, Mobil & Yazılım Firması",
    template: "%s | Veyron Soft",
  },
  description:
    "Türkiye genelinde ve yurt dışında web sitesi yapımı, mobil uygulama geliştirme ve gömülü yazılım hizmetleri. Siz isteyin, biz kodlayalım. Veyron Soft ile yazılım projelerinizi güvenle hayata geçirin.",
  keywords: [
    "yazılım firması",
    "web sitesi yapımı",
    "web tasarım",
    "mobil uygulama yaptırma",
    "gömülü yazılım",
    "kurumsal web sitesi",
    "ios android uygulama geliştirme",
    "makine otomasyon yazılımı",
    "yazılım çözümleri",
    "Veyron Soft",
    "Baran Yıldız",
  ],
  authors: [{ name: "Baran Yıldız", url: BASE_URL }],
  creator: "Baran Yıldız",
  publisher: "Veyron Soft",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: BASE_URL,
    siteName: "Veyron Soft",
    title: "Veyron Soft — Web, Mobil & Yazılım Firması",
    description:
      "Türkiye genelinde ve yurt dışında web sitesi yapımı, mobil uygulama ve gömülü yazılım çözümleri. Siz isteyin, biz kodlayalım.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Veyron Soft — Web, Mobil & Yazılım Firması",
    description:
      "Türkiye genelinde ve yurt dışında web, mobil ve gömülü yazılım çözümleri sunan yazılım firması.",
  },
  alternates: {
    canonical: BASE_URL,
    languages: {
      tr: BASE_URL,
      en: `${BASE_URL}/en`,
      de: `${BASE_URL}/de`,
      "x-default": BASE_URL,
    },
  },
  verification: { google: "google90520d387a09b5e9" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080b14",
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const ADS_ID = process.env.NEXT_PUBLIC_ADS_ID;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#080b14] text-[#eef0f8]">
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
                ${ADS_ID ? `gtag('config', '${ADS_ID}');` : ""}
              `}
            </Script>
          </>
        )}
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "@id": `${BASE_URL}/#organization`,
              name: "Veyron Soft",
              url: BASE_URL,
              image: `${BASE_URL}/opengraph-image`,
              description:
                "Türkiye genelinde ve yurt dışında web sitesi yapımı, mobil uygulama geliştirme ve gömülü yazılım çözümleri sunan yazılım firması.",
              slogan: "Siz İsteyin, Biz Kodlayalım",
              founder: {
                "@type": "Person",
                name: "Baran Yıldız",
                email: "info@veyronsoft.com",
                telephone: "+905468687874",
              },
              address: {
                "@type": "PostalAddress",
                addressLocality: "Bursa",
                addressRegion: "Bursa",
                addressCountry: "TR",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 40.1826,
                longitude: 29.0665,
              },
              areaServed: [
                { "@type": "Country", name: "Türkiye" },
                { "@type": "Country", name: "Almanya" },
                { "@type": "Country", name: "Amerika Birleşik Devletleri" },
              ],
              telephone: "+905468687874",
              email: "info@veyronsoft.com",
              priceRange: "₺₺",
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "09:00",
                closes: "18:00",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+905468687874",
                email: "info@veyronsoft.com",
                contactType: "customer service",
                availableLanguage: ["Turkish", "English", "German"],
              },
              sameAs: [
                "https://github.com/veyronsoft",
                "https://x.com/veyronsoft",
                "https://www.instagram.com/veyronsoft/",
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Yazılım Hizmetleri",
                itemListElement: [
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Sitesi Yapımı", url: `${BASE_URL}/hizmetler/web-sitesi-yapimi` } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobil Uygulama Geliştirme", url: `${BASE_URL}/hizmetler/mobil-uygulama-gelistirme` } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gömülü Yazılım", url: `${BASE_URL}/hizmetler/gomulu-yazilim` } },
                ],
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${BASE_URL}/#website`,
              name: "Veyron Soft",
              url: BASE_URL,
              publisher: { "@id": `${BASE_URL}/#organization` },
              inLanguage: ["tr", "en", "de"],
            }),
          }}
        />

        {children}
        <PhoneClickTracking />
      </body>
    </html>
  );
}
