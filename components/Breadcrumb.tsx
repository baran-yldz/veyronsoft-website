import Link from "next/link";

const BASE_URL = "https://veyronsoft.com";

type Crumb = { label: string; href: string };

export default function Breadcrumb({ items, className = "mb-8" }: { items: Crumb[]; className?: string }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: items.map((item, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: item.label,
              item: `${BASE_URL}${item.href}`.replace(/\/$/, "") || BASE_URL,
            })),
          }),
        }}
      />
      <nav
        aria-label="breadcrumb"
        className={`flex flex-wrap items-center gap-2 text-sm text-[#5a6080] ${className}`}
      >
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <span key={item.href} className="flex items-center gap-2">
              {isLast ? (
                <span className="text-[#8890aa]">{item.label}</span>
              ) : (
                <Link href={item.href} className="no-underline hover:text-[#9aa0be] transition-colors">
                  {item.label}
                </Link>
              )}
              {!isLast && <span className="text-[#3a4060]">/</span>}
            </span>
          );
        })}
      </nav>
    </>
  );
}
