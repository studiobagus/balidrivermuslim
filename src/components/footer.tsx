import Link from "next/link";
import {Facebook,Instagram,Youtube,MapPin,Phone,Mail,Landmark,MessageCircle,CarFront} from "lucide-react";
import {siteConfig,whatsappLink} from "@/lib/site";

export function Footer(){
  return <>
    <footer className="site-footer bg-[#032f27] text-white">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="text-[#f2c45e]"><Landmark size={34}/></span>
          <div>
            <b className="text-base leading-tight">Bali Driver<br/><i className="text-[#f2c45e] not-italic">Muslim</i></b>
            <p className="mt-2">Private Tour Bali with a professional Muslim driver. Your private vehicle, flexible itinerary and journey around Bali.</p>
          </div>
        </div>
        <div>
          <h2>Explore</h2>
          <div className="footer-links">
            <Link href="/">Private Tour Bali</Link>
            <Link href="/services/">Bali Private Driver</Link>
            <Link href="/#destinations">Bali Destinations</Link>
            <Link href="/#vehicles">Private Tour Bali Vehicles</Link>
            <Link href="/about/">About Bali Driver Muslim</Link>
            <Link href="/contact/">Contact Us</Link>
          </div>
        </div>
        <div>
          <h2>Get in Touch</h2>
          <div className="footer-contact">
            <p className="flex items-center gap-2"><Phone size={12}/> WhatsApp enquiries</p>
            <p className="flex items-center gap-2"><Mail size={12}/>{siteConfig.email}</p>
            <p className="flex items-center gap-2"><MapPin size={12}/> Bali, Indonesia</p>
          </div>
          <a href={whatsappLink("Hello, I would like to enquire about a Private Tour Bali with Professional Muslim Driver.")} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 font-bold text-[#f2c45e]"><MessageCircle size={13}/> Chat with Us</a>
        </div>
        <div className="footer-social">
          <h2>Follow Our Journey</h2>
          <div className="flex gap-3 text-white/80"><Facebook size={17}/><Instagram size={17}/><Youtube size={17}/></div>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Bali Driver Muslim. All rights reserved. · Website by Bagus Dev Studio</div>
    </footer>
    <nav className="mobile-bottom-nav" aria-label="Quick links">
      <Link href="/"><Landmark/><span>Private Tour</span></Link>
      <Link href="/#vehicles"><CarFront/><span>Vehicles</span></Link>
      <Link href="/contact/"><Phone/><span>Contact</span></Link>
      <a href={whatsappLink("Hello, I would like to enquire about a Private Tour Bali with Professional Muslim Driver.")} target="_blank" rel="noreferrer"><MessageCircle/><span>WhatsApp</span></a>
    </nav>
  </>;
}
