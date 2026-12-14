"use client";

import { useEffect } from "react";

const thankYouPathByLang = {
  tr: "/iletisim/tesekkurler",
  en: "/en/contact/thank-you",
  de: "/de/kontakt/danke",
} as const;

function currentThankYouPath() {
  const path = window.location.pathname;
  if (path.startsWith("/en")) return thankYouPathByLang.en;
  if (path.startsWith("/de")) return thankYouPathByLang.de;
  return thankYouPathByLang.tr;
}

// Fires the same GA4 lead event as the contact form, but for tel: and wa.me links.
// A single document-level listener covers every phone/WhatsApp link on the site
// (contact section, service pages, CV, EN/DE variants, and any added later)
// instead of wiring each one up individually.
export default function PhoneClickTracking() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as HTMLElement).closest('a[href^="tel:"], a[href*="wa.me"]');
      if (!link) return;
      const isWhatsApp = link.getAttribute("href")?.includes("wa.me");
      (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.("event", "generate_lead", {
        form_id: isWhatsApp ? "whatsapp_click" : "phone_click",
      });
      // Same page-visit signal the contact form redirect relies on for Google Ads'
      // conversion tracking. wa.me opens in its own tab (target="_blank") so this
      // just moves the current tab along; tel: launches the OS dialer without
      // navigating away on its own, so without this neither channel would ever
      // register as a conversion. The short delay lets the tel:/wa.me action
      // actually fire before we move the page.
      window.setTimeout(() => {
        window.location.href = currentThankYouPath();
      }, 300);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
