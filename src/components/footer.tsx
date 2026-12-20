import Link from "next/link";
import { MapPin, MessageCircle } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-forest-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 lg:px-8">
        <div><p className="text-lg font-bold tracking-wide">BALI DRIVER <span className="text-gold">MUSLIM</span></p><p className="mt-4 max-w-sm text-sm leading-7 text-white/65">Teman perjalanan Anda menjelajahi Bali dengan nyaman, aman, dan penuh keramahan.</p></div>
        <div><h2 className="font-bold">Jelajahi</h2><div className="mt-4 flex flex-col gap-3 text-sm text-white/65"><Link href="/services/">Layanan</Link><Link href="/fleet/">Armada</Link><Link href="/about/">Tentang Kami</Link><Link href="/contact/">Kontak</Link></div></div>
        <div><h2 className="font-bold">Hubungi Kami</h2><p className="mt-4 flex items-center gap-2 text-sm text-white/65"><MapPin size={16}/> Bali, Indonesia</p><a className="mt-3 inline-flex items-center gap-2 text-sm text-gold" href={whatsappLink("Assalamu'alaikum, saya ingin memesan perjalanan di Bali.")} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp kami</a></div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/45">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</div>
    </footer>
  );
}
