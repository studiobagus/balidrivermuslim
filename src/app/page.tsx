import Link from "next/link";
import { ArrowRight, CalendarDays, CarFront, CheckCircle2, Clock3, Headphones, MapPin, MessageCircle, Search, ShieldCheck, Users, Wind, ChevronDown, Star } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const baliHero = "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=2200&q=90";
const cars = [
 {name:"Toyota Avanza", image:"https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=90", seats:"6 Penumpang", note:"Pilihan praktis keluarga"},
 {name:"Toyota Innova", image:"https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1000&q=90", seats:"6–7 Penumpang", note:"Lapang dan nyaman"},
 {name:"Hiace Commuter", image:"https://images.unsplash.com/photo-1566933293069-b55c7f326dd4?auto=format&fit=crop&w=1000&q=90", seats:"14 Penumpang", note:"Ideal untuk rombongan"},
 {name:"Toyota Alphard", image:"https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1000&q=90", seats:"5–6 Penumpang", note:"Kenyamanan premium"}
];
const benefits = [
 {icon:ShieldCheck,title:"Aman & Terpercaya",text:"Dengan driver berpengalaman"},
 {icon:Users,title:"Sopir Muslim",text:"Untuk kenyamanan Anda"},
 {icon:Clock3,title:"Tepat Waktu",text:"Selalu sesuai jadwal"},
 {icon:Headphones,title:"Layanan 24 Jam",text:"Siap membantu kapan saja"}
];
export default function HomePage(){
 return <>
  <section className="premium-hero">
   <div className="premium-hero-bg" style={{backgroundImage:`linear-gradient(90deg,rgba(2,28,24,.88) 0%,rgba(2,28,24,.65) 42%,rgba(2,28,24,.12) 100%),url('${baliHero}')`}}/>
   <div className="premium-hero-inner">
    <div className="hero-copy">
     <span className="gold-pill"><ShieldCheck size={15}/> Aman · Halal · Profesional</span>
     <h1>Bali Driver <em>Muslim</em></h1>
     <p className="hero-lead">Perjalanan nyaman di Bali bersama<br className="hidden md:block"/> sopir muslim yang terpercaya</p>
     <ul className="hero-points"><li><CheckCircle2/> Sopir Muslim Berpengalaman</li><li><CheckCircle2/> Harga Transparan & Terjangkau</li><li><CheckCircle2/> Layanan 24 Jam</li></ul>
     <a className="gold-button" href={whatsappLink("Assalamu'alaikum, saya ingin memesan layanan Bali Driver Muslim.")} target="_blank" rel="noreferrer">Pesan Sekarang <ArrowRight size={17}/></a>
    </div>
    <div className="hero-vehicle"><img src={cars[0].image} alt="Mobil putih untuk perjalanan wisata di Bali"/></div>
   </div>
  </section>
  <section className="booking-wrap">
   <div className="booking-panel">
    <div className="booking-field"><CarFront/><span><b>Jenis Layanan</b><small>Pilih Layanan</small></span><ChevronDown className="booking-chevron"/></div>
    <div className="booking-field"><CalendarDays/><span><b>Tanggal</b><small>Pilih Tanggal</small></span><ChevronDown className="booking-chevron"/></div>
    <div className="booking-field"><MapPin/><span><b>Lokasi Jemput</b><small>Contoh: Denpasar</small></span><ChevronDown className="booking-chevron"/></div>
    <a className="booking-submit" href={whatsappLink("Assalamu'alaikum, saya ingin mencari driver. Mohon info layanan dan ketersediaannya.")} target="_blank" rel="noreferrer"><Search size={17}/> Cari Driver</a>
   </div>
  </section>
  <section className="benefit-section"><div className="benefit-grid">{benefits.map(({icon:Icon,title,text})=><div className="benefit-card" key={title}><Icon/><div><b>{title}</b><small>{text}</small></div></div>)}</div></section>
  <section className="about-premium" id="tentang">
   <div className="about-photos"><img className="about-main" src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1100&q=90" alt="Pemandangan alam Bali"/><img className="about-inset" src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=700&q=85" alt="Destinasi wisata Bali"/><span className="photo-stamp">Wisata Bali<br/><b>Lebih Berkah</b></span></div>
   <div className="about-copy"><span className="section-kicker">Tentang Kami</span><h2>Bali Driver Muslim</h2><p>Kami adalah layanan transportasi di Bali yang mengutamakan kenyamanan, keamanan, dan nilai-nilai Islam. Dengan sopir Muslim berpengalaman, kami siap menemani perjalanan Anda menjelajahi keindahan Pulau Dewata.</p><Link href="/about/" className="green-button">Selengkapnya <ArrowRight size={15}/></Link></div>
  </section>
  <section className="fleet-section" id="armada">
   <div className="fleet-heading"><span className="section-kicker">Armada Kami</span><h2>Pilihan Kendaraan Terbaik</h2><p>Kenyamanan perjalanan dimulai dari kendaraan yang tepat.</p></div>
   <div className="fleet-grid">{cars.map((car,i)=><article className="fleet-card" key={car.name}><div className="fleet-image"><img src={car.image} alt={car.name}/><span className="fleet-tag">{i===3?"Premium":"Favorit"}</span></div><div className="fleet-info"><h3>{car.name}</h3><p>{car.note}</p><div className="fleet-spec"><span><Users size={14}/>{car.seats}</span><span><Wind size={14}/>AC</span></div><div className="fleet-bottom"><b>Hubungi untuk harga</b><a href={whatsappLink("Assalamu'alaikum, saya tertarik menyewa "+car.name+". Mohon info harga dan ketersediaannya.")} target="_blank" rel="noreferrer">Pesan Sekarang <ArrowRight size={14}/></a></div></div></article>)}</div>
  </section>
  <section className="wide-cta"><div><span>Perjalanan Anda, Aman dan Berkah</span><h2>Pesan Sekarang via WhatsApp</h2><p>Dapatkan layanan terbaik dengan mudah dan cepat.</p></div><a href={whatsappLink("Assalamu'alaikum, saya ingin memesan layanan Bali Driver Muslim.")} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Chat Sekarang <ArrowRight size={16}/></a></section>
 </>;
}
