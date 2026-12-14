import Link from "next/link";
import { t, type Lang } from "@/lib/i18n";

const servicesMeta = [
  {
    href_tr: "/hizmetler/mobil-uygulama-gelistirme",
    href_en: "/en/services/mobile-app-development",
    href_de: "/de/leistungen/mobile-app-entwicklung",
    color: "from-[#a78bfa] to-[#7c6fff]",
    glow: "rgba(167,139,250,0.15)",
    illustration: (
      <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="ios-g1" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#a78bfa" /><stop offset="1" stopColor="#7c6fff" />
          </linearGradient>
          <linearGradient id="ios-screen" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#1a1535" /><stop offset="1" stopColor="#0e0b20" />
          </linearGradient>
        </defs>
        <rect x="65" y="8" width="70" height="124" rx="12" fill="#0e1220" stroke="url(#ios-g1)" strokeWidth="1.5"/>
        <rect x="70" y="22" width="60" height="95" rx="4" fill="url(#ios-screen)"/>
        <rect x="85" y="12" width="30" height="6" rx="3" fill="#1c2236"/>
        <rect x="88" y="122" width="24" height="3" rx="1.5" fill="#2a2845"/>
        <rect x="76" y="30" width="16" height="16" rx="4" fill="#a78bfa" opacity="0.8"/>
        <rect x="96" y="30" width="16" height="16" rx="4" fill="#7c6fff" opacity="0.6"/>
        <rect x="116" y="30" width="16" height="16" rx="4" fill="#00e5ff" opacity="0.5"/>
        <rect x="76" y="52" width="16" height="16" rx="4" fill="#34d399" opacity="0.5"/>
        <rect x="96" y="52" width="16" height="16" rx="4" fill="#fb923c" opacity="0.5"/>
        <rect x="116" y="52" width="16" height="16" rx="4" fill="#a78bfa" opacity="0.4"/>
        <rect x="74" y="25" width="20" height="2" rx="1" fill="#3a3060" opacity="0.8"/>
        <rect x="114" y="25" width="10" height="2" rx="1" fill="#3a3060" opacity="0.8"/>
        <rect x="76" y="100" width="48" height="12" rx="3" fill="#1a1535"/>
        <rect x="80" y="103" width="10" height="6" rx="2" fill="#a78bfa" opacity="0.6"/>
        <rect x="94" y="103" width="10" height="6" rx="2" fill="#7c6fff" opacity="0.4"/>
        <rect x="108" y="103" width="10" height="6" rx="2" fill="#00e5ff" opacity="0.4"/>
        <ellipse cx="100" cy="135" rx="30" ry="4" fill="#7c6fff" opacity="0.2"/>
      </svg>
    ),
  },
  {
    href_tr: "/hizmetler/mobil-uygulama-gelistirme",
    href_en: "/en/services/mobile-app-development",
    href_de: "/de/leistungen/mobile-app-entwicklung",
    color: "from-[#34d399] to-[#059669]",
    glow: "rgba(52,211,153,0.15)",
    illustration: (
      <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="and-g1" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#34d399"/><stop offset="1" stopColor="#059669"/>
          </linearGradient>
        </defs>
        <rect x="60" y="12" width="65" height="116" rx="12" fill="#0e1220" stroke="url(#and-g1)" strokeWidth="1.5"/>
        <rect x="66" y="24" width="53" height="88" rx="3" fill="#0a1a14"/>
        <circle cx="92" cy="19" r="2.5" fill="#1c2e26"/>
        <rect x="78" y="35" width="28" height="22" rx="6" fill="#34d399" opacity="0.85"/>
        <circle cx="85" cy="44" r="2.5" fill="#0a1a14"/>
        <circle cx="99" cy="44" r="2.5" fill="#0a1a14"/>
        <line x1="82" y1="32" x2="79" y2="27" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="102" y1="32" x2="105" y2="27" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="74" y="60" width="36" height="28" rx="4" fill="#34d399" opacity="0.6"/>
        <line x1="70" y1="64" x2="70" y2="78" stroke="#34d399" strokeWidth="3" strokeLinecap="round" opacity="0.7"/>
        <line x1="114" y1="64" x2="114" y2="78" stroke="#34d399" strokeWidth="3" strokeLinecap="round" opacity="0.7"/>
        <line x1="81" y1="88" x2="81" y2="102" stroke="#34d399" strokeWidth="3" strokeLinecap="round" opacity="0.7"/>
        <line x1="103" y1="88" x2="103" y2="102" stroke="#34d399" strokeWidth="3" strokeLinecap="round" opacity="0.7"/>
        <rect x="78" y="107" width="28" height="3" rx="1.5" fill="#1c3028"/>
        <ellipse cx="92" cy="132" rx="28" ry="4" fill="#34d399" opacity="0.15"/>
      </svg>
    ),
  },
  {
    href_tr: "/hizmetler/web-sitesi-yapimi",
    href_en: "/en/services/web-development",
    href_de: "/de/leistungen/webentwicklung",
    color: "from-[#38bdf8] to-[#0ea5e9]",
    glow: "rgba(56,189,248,0.15)",
    illustration: (
      <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="web-g1" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#38bdf8"/><stop offset="1" stopColor="#0ea5e9"/>
          </linearGradient>
        </defs>
        <rect x="20" y="18" width="160" height="104" rx="8" fill="#0e1220" stroke="url(#web-g1)" strokeWidth="1.5"/>
        <rect x="20" y="18" width="160" height="24" rx="8" fill="#111827"/>
        <rect x="20" y="30" width="160" height="12" fill="#111827"/>
        <circle cx="34" cy="30" r="4" fill="#ef4444" opacity="0.7"/>
        <circle cx="46" cy="30" r="4" fill="#f59e0b" opacity="0.7"/>
        <circle cx="58" cy="30" r="4" fill="#34d399" opacity="0.7"/>
        <rect x="70" y="23" width="90" height="14" rx="4" fill="#1c2236"/>
        <text x="78" y="33" fontSize="7" fill="#38bdf8" opacity="0.8" fontFamily="monospace">veyronsoft.com</text>
        <rect x="28" y="50" width="144" height="36" rx="4" fill="#0a1020"/>
        <rect x="36" y="58" width="60" height="6" rx="2" fill="#38bdf8" opacity="0.5"/>
        <rect x="36" y="68" width="40" height="4" rx="2" fill="#4a5570" opacity="0.6"/>
        <rect x="36" y="76" width="30" height="8" rx="3" fill="#38bdf8" opacity="0.7"/>
        <rect x="28" y="94" width="42" height="22" rx="4" fill="#111827" stroke="#1c2236" strokeWidth="1"/>
        <rect x="79" y="94" width="42" height="22" rx="4" fill="#111827" stroke="#1c2236" strokeWidth="1"/>
        <rect x="130" y="94" width="42" height="22" rx="4" fill="#111827" stroke="#1c2236" strokeWidth="1"/>
        <rect x="33" y="99" width="16" height="3" rx="1" fill="#38bdf8" opacity="0.5"/>
        <rect x="33" y="105" width="28" height="2" rx="1" fill="#3a4060" opacity="0.6"/>
        <rect x="84" y="99" width="16" height="3" rx="1" fill="#38bdf8" opacity="0.5"/>
        <rect x="84" y="105" width="28" height="2" rx="1" fill="#3a4060" opacity="0.6"/>
        <rect x="135" y="99" width="16" height="3" rx="1" fill="#38bdf8" opacity="0.5"/>
        <rect x="135" y="105" width="28" height="2" rx="1" fill="#3a4060" opacity="0.6"/>
        <rect x="110" y="52" width="55" height="32" rx="4" fill="#1c2236" opacity="0.8"/>
        <circle cx="132" cy="62" r="6" fill="#38bdf8" opacity="0.3"/>
        <path d="M116 80 l10-12 8 10 6-6 10 8z" fill="#38bdf8" opacity="0.2"/>
      </svg>
    ),
  },
  {
    href_tr: "/hizmetler/gomulu-yazilim",
    href_en: "/en/services/embedded-software",
    href_de: "/de/leistungen/embedded-software",
    color: "from-[#fb923c] to-[#ef4444]",
    glow: "rgba(251,146,60,0.15)",
    illustration: (
      <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="fpga-g1" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#fb923c"/><stop offset="1" stopColor="#ef4444"/>
          </linearGradient>
          <linearGradient id="fpga-board" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#0d1f15"/><stop offset="1" stopColor="#071510"/>
          </linearGradient>
        </defs>
        <rect x="18" y="20" width="164" height="100" rx="6" fill="url(#fpga-board)" stroke="#1a3a24" strokeWidth="1.5"/>
        <path d="M18 50 h20 v-15 h30" stroke="#1a4a2a" strokeWidth="1" opacity="0.8"/>
        <path d="M182 60 h-20 v20 h-25" stroke="#1a4a2a" strokeWidth="1" opacity="0.8"/>
        <path d="M50 120 v-18 h15 v-10" stroke="#1a4a2a" strokeWidth="1" opacity="0.8"/>
        <path d="M120 120 v-12 h20 v-20" stroke="#1a4a2a" strokeWidth="1" opacity="0.8"/>
        <rect x="68" y="38" width="64" height="64" rx="4" fill="#0f2010" stroke="#fb923c" strokeWidth="1.5"/>
        {[46,54,62,70,78,86].map((y, i) => (
          <g key={i}>
            <rect x="58" y={y} width="10" height="4" rx="1" fill="#fb923c" opacity="0.7"/>
            <rect x="48" y={y+1} width="10" height="2" rx="1" fill="#2a4a2a"/>
          </g>
        ))}
        {[46,54,62,70,78,86].map((y, i) => (
          <g key={i}>
            <rect x="132" y={y} width="10" height="4" rx="1" fill="#fb923c" opacity="0.7"/>
            <rect x="142" y={y+1} width="10" height="2" rx="1" fill="#2a4a2a"/>
          </g>
        ))}
        {[80,92,104,112,120].map((x, i) => (
          <g key={i}>
            <rect x={x} y="28" width="4" height="10" rx="1" fill="#fb923c" opacity="0.7"/>
            <rect x={x+1} y="18" width="2" height="10" rx="1" fill="#2a4a2a"/>
          </g>
        ))}
        {[80,92,104,112,120].map((x, i) => (
          <g key={i}>
            <rect x={x} y="102" width="4" height="10" rx="1" fill="#fb923c" opacity="0.7"/>
            <rect x={x+1} y="112" width="2" height="10" rx="1" fill="#2a4a2a"/>
          </g>
        ))}
        <rect x="76" y="46" width="48" height="48" rx="2" fill="#1a3020" opacity="0.8"/>
        <rect x="82" y="52" width="16" height="16" rx="2" fill="#fb923c" opacity="0.25"/>
        <rect x="102" y="52" width="16" height="16" rx="2" fill="#ef4444" opacity="0.2"/>
        <rect x="82" y="72" width="16" height="16" rx="2" fill="#ef4444" opacity="0.2"/>
        <rect x="102" y="72" width="16" height="16" rx="2" fill="#fb923c" opacity="0.25"/>
        <text x="85" y="63" fontSize="7" fill="#fb923c" opacity="0.7" fontFamily="monospace">&amp;</text>
        <text x="105" y="63" fontSize="7" fill="#ef4444" opacity="0.6" fontFamily="monospace">≥1</text>
        <text x="85" y="83" fontSize="7" fill="#ef4444" opacity="0.6" fontFamily="monospace">≥1</text>
        <text x="105" y="83" fontSize="7" fill="#fb923c" opacity="0.7" fontFamily="monospace">&amp;</text>
        <circle cx="30" cy="108" r="4" fill="#34d399" opacity="0.8"/>
        <circle cx="42" cy="108" r="4" fill="#ef4444" opacity="0.7"/>
        <circle cx="54" cy="108" r="4" fill="#fb923c" opacity="0.7"/>
        <text x="83" y="96" fontSize="5.5" fill="#fb923c" opacity="0.9" fontFamily="monospace">FPGA</text>
      </svg>
    ),
  },
];

export default function ServicesSection({ lang = "tr" }: { lang?: Lang }) {
  const c = t[lang].services;

  return (
    <section id="services" lang={lang} aria-label={c.tag} className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#7c6fff]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm text-[#7c6fff] font-semibold uppercase tracking-widest mb-3">
            {c.tag}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">{c.h2}</h2>
          <p className="text-[#7a82a0] max-w-xl mx-auto text-sm sm:text-base">
            {c.desc}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {c.items.map((service, i) => {
            const meta = servicesMeta[i];
            const href = lang === "en" ? meta.href_en : lang === "de" ? meta.href_de : meta.href_tr;
            return (
              <Link
                href={href}
                key={service.title}
                className="group relative rounded-2xl border border-[#1c2236] bg-[#0e1220] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#7c6fff]/40 flex flex-col"
              >
                <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${meta.color}`} />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{ background: `radial-gradient(ellipse at top, ${meta.glow} 0%, transparent 65%)` }}
                />
                <div className="relative h-36 p-2 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0e1220]/60 z-10 pointer-events-none" />
                  {meta.illustration}
                </div>
                <div className="relative p-6 pt-3 flex flex-col flex-1">
                  <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                  <p className="text-[#7a82a0] text-sm leading-relaxed mb-5">{service.description}</p>
                  <ul className="space-y-1.5 mb-5">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-[#9aa0be]">
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 bg-gradient-to-r ${meta.color}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <span className={`mt-auto text-sm font-semibold bg-gradient-to-r ${meta.color} bg-clip-text text-transparent`}>
                    {c.detail}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
