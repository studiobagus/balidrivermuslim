import Link from "next/link";
import { Menu, Phone } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const nav = [
  ["Beranda", "/"],
  ["Layanan", "/services/"],
  ["Armada", "/fleet/"],
  ["Tentang Kami", "/about/"],
  ["Kontak", "/contact/"]
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-sand/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Bali Driver Muslim beranda">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-forest text-lg font-bold text-gold">BD</span>
          <span className="leading-tight"><strong className="block text-sm tracking-wide text-forest">BALI DRIVER</strong><span className="text-xs tracking-[.22em] text-gold">MUSLIM</span></span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigasi utama">
          {nav.map(([label, href]) => <Link key={href} href={href} className="text-sm font-semibold text-forest/80 transition hover:text-gold">{label}</Link>)}
        </nav>
        <a href={whatsappLink("Assalamu'alaikum, saya ingin bertanya tentang layanan Bali Driver Muslim.")} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-bold text-white transition hover:bg-forest-dark md:flex"><Phone size={16}/> Hubungi Kami</a>
        <details className="relative md:hidden">
          <summary className="list-none rounded-full border border-forest/15 p-3 text-forest" aria-label="Buka menu"><Menu size={20}/></summary>
          <nav className="absolute right-0 top-14 flex w-52 flex-col gap-1 rounded-2xl border border-forest/10 bg-white p-3 shadow-soft" aria-label="Navigasi mobile">
            {nav.map(([label, href]) => <Link key={href} href={href} className="rounded-xl px-3 py-3 text-sm font-semibold text-forest hover:bg-sand">{label}</Link>)}
          </nav>
        </details>
      </div>
    </header>
  );
}
