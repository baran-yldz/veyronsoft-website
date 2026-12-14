import Navbar from "@/components/Navbar";
import Logo from "@/components/Logo";

export default function TrLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar lang="tr" />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-[#1c2236] py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#4a5070]">
          <div className="flex items-center gap-2.5">
            <Logo size={28} />
            <span className="font-bold gradient-text">Veyron Soft</span>
          </div>
          <p>© {new Date().getFullYear()} Veyron Soft. Tüm hakları saklıdır.</p>
          <a
            href="mailto:info@veyronsoft.com"
            className="hover:text-white transition-colors"
          >
            info@veyronsoft.com
          </a>
        </div>
      </footer>
    </>
  );
}
