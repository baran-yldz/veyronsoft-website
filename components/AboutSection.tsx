import { t, type Lang } from "@/lib/i18n";

const icons = ["🏆", "🚀", "⭐", "📱"];
const valueIcons = ["✦", "⚡", "💬"];

export default function AboutSection({ lang = "tr", standalone = false }: { lang?: Lang; standalone?: boolean }) {
  const c = t[lang].about;

  return (
    <section
      id="about"
      lang={lang}
      aria-label={c.tag}
      className={`px-4 sm:px-6 pb-16 sm:pb-24 relative overflow-hidden ${standalone ? "pt-6 sm:pt-8" : "pt-16 sm:pt-24 border-t border-[#1c2236]"}`}
    >
      <div aria-hidden="true" className="absolute right-0 top-0 w-72 sm:w-96 h-72 sm:h-96 bg-[#00e5ff]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm text-[#7c6fff] font-semibold uppercase tracking-widest mb-3">
            {c.tag}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
            {c.h2a}{" "}
            <span className="gradient-text">{c.h2b}</span>
            <br className="hidden sm:block" />{" "}{c.h2c}
          </h2>
          <p className="text-[#7a82a0] max-w-xl mx-auto leading-relaxed text-sm sm:text-base">
            {c.desc}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-10 sm:mb-16">
          {c.stats.map((s, i) => (
            <div
              key={s.label}
              className="flex flex-col items-center text-center p-4 sm:p-6 rounded-2xl border border-[#1c2236] bg-[#0e1220]"
            >
              <span className="text-xl sm:text-2xl mb-2" aria-hidden="true">{icons[i]}</span>
              <span className="text-2xl sm:text-3xl font-bold gradient-text mb-1">{s.value}</span>
              <span className="text-[11px] sm:text-xs text-[#7a82a0] text-center">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
          {c.values.map((v, i) => (
            <div key={v.title} className="p-5 sm:p-7 rounded-2xl border border-[#1c2236] bg-[#0e1220] flex gap-4">
              <span className="text-[#7c6fff] text-xl mt-0.5 flex-shrink-0" aria-hidden="true">{valueIcons[i]}</span>
              <div>
                <h3 className="font-semibold mb-1.5 text-sm sm:text-base">{v.title}</h3>
                <p className="text-[#7a82a0] text-xs sm:text-sm leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
