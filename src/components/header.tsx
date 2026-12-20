import Link from "next/link";
import { Menu, MessageCircle, Landmark } from "lucide-react";
import { whatsappLink } from "@/lib/site";
const nav=[["Private Tour Bali","/#experience"],["Bali Destinations","/#destinations"],["Bali Tour Vehicles","/#vehicles"],["About Bali Driver Muslim","/#about"],["Contact Muslim Driver Bali","/contact/"]] as const;
export function Header(){return <header className="site-header z-50 text-white">
 <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-3 lg:px-10">
  <Link href="/" className="flex items-center gap-2.5" aria-label="Bali Driver Muslim — Private Tour Bali beranda"><span className="brand-mark"><Landmark size={30}/></span><span className="text-[16px] font-extrabold leading-[1.02] tracking-tight">Bali Driver<br/><i className="text-[#f2c45e] not-italic">Muslim</i></span></Link>
  <nav className="hidden items-center gap-1 md:flex" aria-label="Private Tour Bali navigation">{nav.map(([label,href])=><Link key={href} href={href} className="rounded-full px-3 py-2 text-xs font-semibold text-white/90 transition hover:bg-white/10 hover:text-[#f2c45e]">{label}</Link>)}</nav>
  <a href={whatsappLink("Hello, I would like to enquire about a Private Tour Bali with Professional Muslim Driver.")} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full bg-[#078344] px-4 py-2.5 text-xs font-extrabold shadow-lg shadow-black/10 hover:bg-[#06964c] md:flex"><MessageCircle size={16}/> Chat WhatsApp</a>
  <details className="relative md:hidden"><summary className="list-none rounded-lg border border-white/20 p-2.5" aria-label="Open navigation menu"><Menu size={21}/></summary><nav className="absolute right-0 top-12 flex w-64 flex-col rounded-xl border border-white/10 bg-[#063b31] p-2 shadow-xl" aria-label="Private Tour Bali mobile navigation">{nav.map(([label,href])=><Link key={href} href={href} className="rounded-lg px-3 py-3 text-sm font-semibold text-white hover:bg-white/10">{label}</Link>)}</nav></details>
 </div></header>}
