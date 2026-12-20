import Link from "next/link";
import { Menu, MessageCircle, Landmark } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const nav = [["Beranda","/"],["Tentang","/about/"],["Layanan","/services/"],["Testimoni","/#testimoni"],["Kontak","/contact/"]] as const;

export function Header() {
  return <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 lg:px-8">
      <Link href="/" className="flex items-center gap-2.5 text-forest" aria-label="Bali Driver Muslim beranda">
        <Landmark className="h-10 w-10 text-green-800" strokeWidth={2.4}/>
        <span className="text-[15px] font-extrabold leading-[1.05] tracking-tight">Bali Driver<br/>Muslim</span>
      </Link>
      <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">{nav.map(([label,href],i)=><Link key={href} href={href} className={i===0?"rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white":"rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-emerald-50 hover:text-green-800"}>{label}</Link>)}</nav>
      <a href={whatsappLink("Assalamu'alaikum, saya ingin bertanya tentang layanan Bali Driver Muslim.")} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-lg bg-green-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-green-900 md:flex"><MessageCircle size={17}/> Chat WhatsApp</a>
      <details className="relative md:hidden"><summary className="list-none rounded-lg border border-slate-200 p-2.5 text-forest"><Menu size={22}/></summary><nav className="absolute right-0 top-12 flex w-48 flex-col rounded-xl border border-slate-200 bg-white p-2 shadow-xl">{nav.map(([label,href])=><Link key={href} href={href} className="rounded-lg px-3 py-3 text-sm font-semibold text-forest hover:bg-emerald-50">{label}</Link>)}</nav></details>
    </div>
  </header>;
}
