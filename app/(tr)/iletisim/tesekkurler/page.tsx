import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "İletişim Alındı",
  robots: { index: false, follow: true },
};

export default function TesekkurlerPage() {
  return (
    <div className="px-4 sm:px-6 py-24 sm:py-32 text-center">
      {/* Google Ads conversion event — fires on load, same as the "Kişi" goal's
          page-load tracking method configured in the Ads UI. */}
      <Script id="ads-conversion" strategy="afterInteractive">
        {`
          window.gtag?.('event', 'ads_conversion_Ki_i_1', {});
        `}
      </Script>
      <div className="max-w-lg mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4">
          ✓ Mesajınız iletildi!
        </h1>
        <p className="text-[#9aa0be] mb-8">
          En kısa sürede size dönüş yapacağız.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 rounded-xl bg-gradient-to-r from-[#7c6fff] to-[#00e5ff] text-[#080b14] font-semibold hover:opacity-90 transition-opacity"
        >
          Ana Sayfaya Dön
        </Link>
      </div>
    </div>
  );
}
