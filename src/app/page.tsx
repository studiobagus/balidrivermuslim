import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, HeartHandshake, ShieldCheck, Star } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const benefits = [
  { icon: ShieldCheck, title: "Nyaman & Terpercaya", text: "Perjalanan direncanakan dengan mengutamakan kenyamanan dan ketenangan Anda." },
  { icon: HeartHandshake, title: "Ramah untuk Muslim", text: "Kami memahami kebutuhan wisatawan Muslim selama menjelajahi Pulau Bali." },
  { icon: Compass, title: "Jelajahi Bali", text: "Dari pantai hingga pegunungan, nikmati perjalanan sesuai rencana Anda." }
];

export default function HomePage() {
  return <>
    <section className="relative isolate overflow-hidden bg-forest text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_20%,rgba(198,155,82,.25),transparent_38%),linear-gradient(115deg,#0B2923,#16483B)]"/>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-[1.1fr_.9fr] md:py-32 lg:px-8">
        <div><p className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-gold"><Star size={14}/> Discover Bali with peace of mind</p><h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight md:text-7xl">Explore Bali with a <span className="text-gold">Muslim</span> Driver.</h1><p className="mt-7 max-w-xl text-base leading-8 text-white/70 md:text-lg">Private car and Muslim-friendly driver service for a comfortable, meaningful journey around the Island of Gods.</p><div className="mt-9 flex flex-wrap gap-4"><a href={whatsappLink("Assalamu'alaikum, saya ingin menanyakan layanan private driver di Bali.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-bold text-forest-dark transition hover:bg-white">Plan Your Journey <ArrowRight size={17}/></a><Link href="/services/" className="rounded-full border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10">Explore Services</Link></div><p className="mt-8 text-xs tracking-wide text-white/45">PRIVATE • COMFORTABLE • MUSLIM-FRIENDLY</p></div>
        <div className="relative"><div className="aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/15 bg-[linear-gradient(145deg,rgba(198,155,82,.25),rgba(255,255,255,.04)),url('https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85')] bg-cover bg-center shadow-2xl"/><div className="absolute -bottom-5 -left-5 rounded-2xl border border-white/10 bg-white p-5 text-forest shadow-soft"><p className="text-xs font-bold uppercase tracking-widest text-gold">Your Bali journey</p><p className="mt-1 text-lg font-bold">Starts with comfort.</p></div></div>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8"><div className="mx-auto max-w-2xl text-center"><p className="text-xs font-bold uppercase tracking-[.25em] text-gold">Why travel with us</p><h2 className="mt-4 text-3xl font-bold text-forest md:text-4xl">A better way to experience Bali</h2><p className="mt-4 leading-7 text-ink/60">More than a ride — enjoy thoughtful service from the moment you arrive.</p></div><div className="mt-12 grid gap-6 md:grid-cols-3">{benefits.map(({icon: Icon,title,text})=><article key={title} className="rounded-3xl border border-forest/10 bg-white p-8 shadow-soft"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-sand text-forest"><Icon size={23}/></span><h3 className="mt-6 text-xl font-bold text-forest">{title}</h3><p className="mt-3 text-sm leading-7 text-ink/60">{text}</p></article>)}</div></section>
    <section className="bg-white"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 md:flex-row md:items-center lg:px-8"><div><p className="text-xs font-bold uppercase tracking-[.25em] text-gold">Ready to explore?</p><h2 className="mt-3 text-3xl font-bold text-forest">Let’s plan your Bali trip.</h2><p className="mt-3 text-ink/60">Tell us your destination and travel dates.</p></div><Link href="/contact/" className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-4 text-sm font-bold text-white hover:bg-forest-dark">Contact our team <ArrowRight size={17}/></Link></div></section>
  </>;
}
