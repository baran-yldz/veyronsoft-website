"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AnchorLink({
  href,
  className,
  onNavigate,
  children,
}: {
  href: string;
  className?: string;
  onNavigate?: () => void;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const hashIndex = href.indexOf("#");

  if (hashIndex !== -1) {
    const path = href.slice(0, hashIndex) || "/";
    const id = href.slice(hashIndex + 1);

    if ((pathname || "/") === path) {
      return (
        <a
          href={href}
          className={className}
          onClick={(e) => {
            e.preventDefault();
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
            window.history.replaceState(null, "", href);
            onNavigate?.();
          }}
        >
          {children}
        </a>
      );
    }
  }

  return (
    <Link href={href} className={className} onClick={onNavigate}>
      {children}
    </Link>
  );
}
