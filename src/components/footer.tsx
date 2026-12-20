import Link from "next/link";
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, Landmark, MessageCircle } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site";

export function Footer() {
 return <footer className="bg-[#063b31] text-white">
  <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[1.2fr_1fr_1fr_ .8fr] lg:px-8">
   <div><div className="flex items-center gap-2"><Landmark size={34}/><b className="text-base leading-tight">Bali Driver<br/>Muslim</b></div><p className="mt-3 text-xs text-white/75">Perjalanan Nyaman, Penuh Berkah</p></div>
   <div><h2 className="text-xs font-extrabold">Navigasi</h2><div className="mt-3 flex flex-col gap-2 text-xs text-white/75"><Link href="/">Beranda</Link><Link href="/about/">Tentang</Link><Link href="/services/">Layanan</Link><Link href="/#testimoni">Testimoni</Link><Link href="/contact/">Kontak</Link></div></div>
   <div><h2 className="text-xs font-extrabold">Kontak Kami</h2><div className="mt-3 space-y-2 text-xs text-white/75"><p className="flex items-center gap-2"><Phone size={13}/> Nomor WhatsApp resmi</p><p className="flex items-center gap-2"><Mail size={13}/>{siteConfig.email}</p><p className="flex items-center gap-2"><MapPin size={13}/> Bali, Indonesia</p></div><a href={whatsappLink("Assalamu'alaikum, saya ingin bertanya.")} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-emerald-200"><MessageCircle size={14}/> Chat WhatsApp</a></div>
   <div><h2 className="text-xs font-extrabold">Ikuti Kami</h2><div className="mt-3 flex gap-3 text-white/80"><Facebook size={17}/><Instagram size={17}/><Youtube size={17}/></div></div>
  </div>
  <div className="border-t border-white/15 px-5 py-4 text-center text-[10px] text-white/65">© {new Date().getFullYear()} Bali Driver Muslim. Semua hak dilindungi. <span className="mx-2 hidden sm:inline">·</span><span className="block sm:inline">Website by Bagus Dev Studio ♥</span></div>
 </footer>;
}
