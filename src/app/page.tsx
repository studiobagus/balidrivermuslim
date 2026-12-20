import Link from "next/link";
import { ArrowRight, CalendarDays, CarFront, CheckCircle2, Clock3, Headphones, Handshake, MapPin, MessageCircle, Search, ShieldCheck, ThumbsUp, Landmark, Instagram, Facebook, Youtube } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const features = [
  { icon: ShieldCheck, title: "Aman & Terpercaya", text: "Pelayanan profesional" },
  { icon: Handshake, title: "Sesuai Syariah", text: "Dengan supir Muslim" },
  { icon: ThumbsUp, title: "Harga Terbaik", text: "Tanpa biaya tersembunyi" },
  { icon: Headphones, title: "Layanan 24/7", text: "Siap membantu kapan saja" }
];

const cars = [
  { name: "Toyota Avanza", image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=900&q=85", note: "Pilihan keluarga" },
  { name: "Toyota Innova", image: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=900&q=85", note: "Lebih lega & nyaman" },
  { name: "Mitsubishi Xpander", image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=900&q=85", note: "Nyaman untuk wisata" },
  { name: "Hiace Commuter", image: "https://images.unsplash.com/photo-1566933293069-b55c7f326dd4?auto=format&fit=crop&w=900&q=85", note: "Untuk rombongan" }
];

const baliHero = "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=2200&q=90";
const aboutPhoto = "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1000&q=85";

export default function HomePage() {
  return <>
    <section className="home-hero relative">
      <div className="hero-photo" style={{ backgroundImage: `linear-gradient(90deg,rgba(255,255,255,.94) 0%,rgba(255,255,255,.72) 43%,rgba(255,255,255,.05) 100%),url('${baliHero}')` }} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 pb-24 pt-14 md:min-h-[510px] md:grid-cols-[1.05fr_.95fr] md:pb-24 lg:px-8">
        <div className="relative z-10 max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-forest shadow-sm"><Landmark size={15}/> Bali Driver Muslim</p>
          <h1 className="text-[2.65rem] font-extrabold leading-[1.08] tracking-tight text-[#102a32] md:text-5xl lg:text-[3.55rem]">Sewa Mobil di Bali<br/>dengan <span className="text-[#07833c]">Supir Muslim</span></h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-[#1d2e31] md:text-lg">Perjalanan Anda di Bali lebih nyaman, aman, dan berkah bersama Bali Driver Muslim.</p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs font-semibold text-[#182b28] md:text-sm">
            {["Supir Muslim Profesional","Mobil Bersih & Terawat","Harga Transparan"].map(x=><span key={x} className="inline-flex items-center gap-2"><CheckCircle2 size={17} className="shrink-0 fill-green-700 text-white"/> {x}</span>)}
          </div>
        </div>
        <div className="hero-car-wrap relative hidden h-[360px] md:block"><img src="https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=90" alt="Mobil MPV putih untuk perjalanan di Bali" className="hero-car"/></div>
      </div>
      <div className="booking-panel relative z-20 mx-auto -mt-16 grid max-w-6xl gap-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl md:grid-cols-[1fr_1fr_.85fr_auto] md:items-center md:p-3">
        <div className="booking-field"><CarFront/><span><b>Pilih Mobil</b><small>Avanza, Innova, dll</small></span><span className="ml-auto">⌄</span></div>
        <div className="booking-field"><CalendarDays/><span><b>Tanggal Sewa</b><small>Pilih Tanggal</small></span><span className="ml-auto">⌄</span></div>
        <div className="booking-field"><Clock3/><span><b>Durasi</b><small>Pilih Durasi</small></span><span className="ml-auto">⌄</span></div>
        <a href={whatsappLink("Assalamu'alaikum, saya ingin mencari mobil dan menanyakan ketersediaan sewa beserta supir Muslim di Bali.")} target="_blank" rel="noreferrer" className="booking-submit"><Search size={17}/> Cari Sekarang</a>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 pb-7 pt-7 lg:px-8">
      <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#f7f8f7] p-2 md:grid-cols-4 md:gap-4">
        {features.map(({icon:Icon,title,text})=><div key={title} className="flex items-center gap-3 rounded-xl bg-white/70 px-3 py-4 md:px-4"><Icon className="h-7 w-7 shrink-0 text-green-700" strokeWidth={2.3}/><div><h2 className="text-xs font-extrabold text-[#172b25] md:text-sm">{title}</h2><p className="mt-1 text-[10px] text-slate-600 md:text-xs">{text}</p></div></div>)}
      </div>
    </section>

    <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 md:grid-cols-[1fr_1.25fr_.9fr] lg:px-8">
      <div className="about-collage"><img src={aboutPhoto} alt="Pemandangan alam dan pura di Bali"/><img src={baliHero} alt="Keindahan destinasi wisata Bali"/><span>Jelajahi Bali<br/>dengan Tenang</span></div>
      <div><p className="text-sm font-bold text-green-700">Tentang Kami</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111b1b]">Bali Driver Muslim</h2><p className="mt-3 text-sm leading-6 text-slate-700">Kami adalah layanan sewa mobil di Bali dengan supir Muslim yang profesional, ramah, dan berpengalaman. Kami berkomitmen memberikan perjalanan yang nyaman, aman, dan sesuai syariah untuk Anda dan keluarga.</p><Link href="/about/" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-green-700 px-5 py-3 text-xs font-bold text-white hover:bg-green-800">Pelajari Lebih Lanjut <ArrowRight size={15}/></Link></div>
      <blockquote className="rounded-2xl bg-[#eaf6ed] p-6 text-[#124b31]"><span className="text-4xl font-black leading-none">“</span><p className="font-serif text-base italic leading-6">Perjalanan di Bali jadi lebih tenang dan nyaman bersama Bali Driver Muslim.</p><footer className="mt-5 text-xs font-semibold">— Tamu Bali Driver Muslim</footer></blockquote>
    </section>

    <section className="mx-auto max-w-6xl px-5 pb-16 pt-8 lg:px-8">
      <div className="mb-6"><p className="text-sm font-bold text-green-700">Layanan Kami</p><h2 className="mt-1 text-2xl font-extrabold text-[#17251f] md:text-3xl">Pilihan Mobil Terbaik untuk Perjalanan Anda</h2></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_1.45fr]">
        {cars.map(car=><article key={car.name} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"><div className="grid h-32 place-items-center overflow-hidden bg-[#f5f7f5]"><img src={car.image} alt={car.name} className="h-full w-full object-cover"/></div><div className="px-3 py-3 text-center"><h3 className="text-sm font-extrabold text-[#18251f]">{car.name}</h3><p className="mt-1 text-[11px] font-semibold text-green-700">{car.note}</p><p className="mt-2 text-[11px] text-slate-500">Hubungi untuk harga</p></div></article>)}
        <div className="promo-card flex min-h-[190px] flex-col justify-center rounded-xl p-6 text-white"><p className="text-xl font-extrabold leading-tight">Sewa Mobil di Bali<br/>Sekarang Juga!</p><p className="mt-3 max-w-xs text-xs leading-5 text-white/85">Hubungi kami untuk pemesanan atau konsultasi perjalanan Anda.</p><a href={whatsappLink("Assalamu'alaikum, saya ingin konsultasi dan memesan sewa mobil dengan supir Muslim di Bali.")} target="_blank" rel="noreferrer" className="mt-4 inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-green-800"><MessageCircle size={15}/> Chat WhatsApp</a></div>
      </div>
    </section>
  </>;
}
