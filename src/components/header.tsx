import Link from "next/link";
import { Menu, MessageCircle, Landmark, ChevronDown } from "lucide-react";
import { whatsappLink } from "@/lib/site";
const nav=[["Beranda","/"],["Layanan","/services/"],["Armada","/#armada"],["Tentang Kami","/about/"],["Kontak","/contact/"]] as const;
export function Header(){return <header className="site-header sticky top-0 z-50 border-b border-white/10 bg-[#062f29]/95 text-white backdrop-blur">
 <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-3 lg:px-10">
  <Link href="/" className="flex items-center gap-2.5" aria-label="Bali Driver Muslim beranda"><span className="brand-mark"><Landmark size={30}/></span><span className="text-[16px] font-extrabold leading-[1.02] tracking-tight">Bali Driver<br/><i className="text-[#f2c45e] not-italic">Muslim</i></span></Link>
  <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">{nav.map(([label,href],i)=><Link key={href} href={href} className={i===0?"rounded-full bg-[#078344] px-5 py-2 text-xs font-bold text-white":"rounded-full px-4 py-2 text-xs font-semibold text-white/90 transition hover:bg-white/10 hover:text-[#f2c45e]"}>{label}{label==="Layanan"&&<ChevronDown className="ml-1 inline" size={12}/>}</Link>)}</nav>
  <a href={whatsappLink("Assalamu'alaikum, saya ingin bertanya tentang layanan Bali Driver Muslim.")} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full bg-[#078344] px-4 py-2.5 text-xs font-extrabold shadow-lg shadow-black/10 hover:bg-[#06964c] md:flex"><MessageCircle size={16}/> Chat WhatsApp</a>
  <details className="relative md:hidden"><summary className="list-none rounded-lg border border-white/20 p-2.5"><Menu size={21}/></summary><nav className="absolute right-0 top-12 flex w-48 flex-col rounded-xl border border-white/10 bg-[#063b31] p-2 shadow-xl">{nav.map(([label,href])=><Link key={href} href={href} className="rounded-lg px-3 py-3 text-sm font-semibold text-white hover:bg-white/10">{label}</Link>)}</nav></details>
 </div></header>}
