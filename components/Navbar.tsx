"use client";
import Link from "next/link";
import { useState } from "react";
import AnchorLink from "./AnchorLink";
import Logo from "./Logo";
import { t, type Lang } from "@/lib/i18n";

const homeHref: Record<Lang, string> = { tr: "/", en: "/en", de: "/de" };
const projectsHref: Record<Lang, string> = { tr: "/projeler", en: "/en/projects", de: "/de/projekte" };
const servicesHref: Record<Lang, string> = { tr: "/hizmetler", en: "/en/services", de: "/de/leistungen" };
const aboutHref: Record<Lang, string> = { tr: "/hakkimizda", en: "/en/about", de: "/de/ueber-uns" };
const contactHrefByLang: Record<Lang, string> = { tr: "/iletisim", en: "/en/contact", de: "/de/kontakt" };

export default function Navbar({ lang = "tr" }: { lang?: Lang }) {
  const [open, setOpen] = useState(false);
  const c = t[lang].navbar;

  const links = [
    { href: homeHref[lang], label: c.home },
    { href: servicesHref[lang], label: c.services },
    { href: projectsHref[lang], label: c.projects },
    { href: aboutHref[lang], label: c.about },
    { href: contactHrefByLang[lang], label: c.contact },
  ];

  const contactHref = contactHrefByLang[lang];

  return (
    <nav lang={lang} aria-label="Ana navigasyon" className="sticky top-0 z-50 border-b border-[#1c2236] bg-[#080b14]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href={homeHref[lang]} className="flex items-center gap-2.5" aria-label="Veyron Soft Ana Sayfa">
          <Logo size={32} />
          <span className="text-lg sm:text-xl font-bold gradient-text tracking-tight">Veyron Soft</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-3 lg:gap-8">
          {links.map((l) => (
            <AnchorLink
              key={l.href}
              href={l.href}
              className="text-sm text-[#9aa0be] hover:text-white transition-colors"
            >
              {l.label}
            </AnchorLink>
          ))}
          <AnchorLink
            href={contactHref}
            className="text-sm px-4 py-2 rounded-lg bg-gradient-to-r from-[#7c6fff] to-[#00e5ff] text-white font-medium hover:opacity-90 transition-opacity"
          >
            {c.cta}
          </AnchorLink>
          <div className="flex items-center rounded-lg border border-[#1c2236] overflow-hidden">
            <Link
              href="/"
              className={`text-sm px-3 py-1.5 font-medium transition-all ${lang === "tr" ? "bg-[#7c6fff] text-white" : "text-[#9aa0be] hover:text-white"}`}
            >
              TR
            </Link>
            <Link
              href="/en"
              className={`text-sm px-3 py-1.5 font-medium transition-all ${lang === "en" ? "bg-[#7c6fff] text-white" : "text-[#9aa0be] hover:text-white"}`}
            >
              EN
            </Link>
            <Link
              href="/de"
              className={`text-sm px-3 py-1.5 font-medium transition-all ${lang === "de" ? "bg-[#7c6fff] text-white" : "text-[#9aa0be] hover:text-white"}`}
            >
              DE
            </Link>
          </div>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 -mr-2 text-[#9aa0be] hover:text-white"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={open}
        >
          <div className="space-y-1.5 w-6">
            <span className={`block h-0.5 bg-current transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 bg-current transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 bg-current transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-[420px]" : "max-h-0"}`}>
        <div className="border-t border-[#1c2236] bg-[#080b14] px-4 py-4 flex flex-col gap-1">
          {links.map((l) => (
            <AnchorLink
              key={l.href}
              href={l.href}
              className="text-sm text-[#9aa0be] hover:text-white transition-colors py-2.5 px-2 rounded-lg hover:bg-[#0e1220]"
              onNavigate={() => setOpen(false)}
            >
              {l.label}
            </AnchorLink>
          ))}
          <AnchorLink
            href={contactHref}
            className="mt-2 text-sm text-center px-4 py-3 rounded-lg bg-gradient-to-r from-[#7c6fff] to-[#00e5ff] text-white font-medium"
            onNavigate={() => setOpen(false)}
          >
            {c.cta}
          </AnchorLink>
          <div className="flex rounded-lg border border-[#1c2236] overflow-hidden">
            <Link
              href="/"
              className={`text-sm px-3 py-2.5 font-medium text-center flex-1 transition-all ${lang === "tr" ? "bg-[#7c6fff] text-white" : "text-[#9aa0be]"}`}
              onClick={() => setOpen(false)}
            >
              TR
            </Link>
            <Link
              href="/en"
              className={`text-sm px-3 py-2.5 font-medium text-center flex-1 transition-all ${lang === "en" ? "bg-[#7c6fff] text-white" : "text-[#9aa0be]"}`}
              onClick={() => setOpen(false)}
            >
              EN
            </Link>
            <Link
              href="/de"
              className={`text-sm px-3 py-2.5 font-medium text-center flex-1 transition-all ${lang === "de" ? "bg-[#7c6fff] text-white" : "text-[#9aa0be]"}`}
              onClick={() => setOpen(false)}
            >
              DE
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
