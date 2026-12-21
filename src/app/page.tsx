"use client";

import { ArrowRight, CheckCircle2, Clock3, Compass, HeartHandshake, MapPin, MessageCircle, ShieldCheck, Users, CarFront, CalendarDays, HelpCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const basePath = process.env.NODE_ENV === "production" ? "/balidrivermuslim" : "";
const hero = "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=2200&q=90";
const popularTours = [
  { name: "Ubud & Central Bali", pace: "Relaxed or full-day", detail: "A flexible day among Bali’s cultural heart, green landscapes and local experiences.", highlights: ["Ubud art & village stops", "Rice terrace scenery", "Waterfall or temple options"], image: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1100&q=85", tag: "Culture & nature" },
  { name: "Kintamani & Highlands", pace: "Scenic day out", detail: "Enjoy mountain air and highland views, with time for the stops that interest you most.", highlights: ["Mount Batur viewpoints", "Lake Batur scenery", "Coffee or local stops"], image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1100&q=85", tag: "Mountain views" },
  { name: "Uluwatu & South Bali", pace: "Easy-going or packed", detail: "Combine dramatic coastal scenery, beach time and cultural highlights at your own pace.", highlights: ["Uluwatu Temple area", "Beach choices", "Coastal sunset spots"], image: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1100&q=85", tag: "Coast & sunset" },
  { name: "Tanah Lot & West Bali", pace: "Flexible day trip", detail: "Make room for iconic coastal views and additional stops based on your interests and timing.", highlights: ["Tanah Lot Temple", "Ocean viewpoints", "Optional nearby stops"], image: "https://images.unsplash.com/photo-1573790387438-4da905039392?auto=format&fit=crop&w=1100&q=85", tag: "Temples & coastline" }
];
const vehicles = [
  { name: "City Car", detail: "A practical option for couples or smaller parties travelling light.", image: `${basePath}/images/vehicles/city-car.webp`, alt: "City car for a private tour in Bali", passengers: "1–3 passengers", luggage: "1–2 bags", category: "Compact" },
  { name: "Family MPV", detail: "A versatile choice for families and small groups.", image: `${basePath}/images/vehicles/family-mpv.webp`, alt: "Family MPV for private Bali transportation", passengers: "1–5 passengers", luggage: "2–3 bags", category: "Family choice" },
  { name: "Premium MPV", detail: "More room to settle in and enjoy the journey around the island.", image: `${basePath}/images/vehicles/premium-mpv.webp`, alt: "Premium MPV for a Bali private driver service", passengers: "1–5 passengers", luggage: "2–3 bags", category: "Premium" },
  { name: "Group Van", detail: "A convenient option for families and groups travelling together.", image: `${basePath}/images/vehicles/group-van.webp`, alt: "Passenger van for a group tour in Bali", passengers: "6–12 passengers", luggage: "Confirm based on configuration", category: "Group travel" }
];
const benefits = [
  { icon: ShieldCheck, title: "Professional Muslim Driver", text: "A considerate driver service for your time in Bali." },
  { icon: CarFront, title: "Private Vehicle", text: "Enjoy the journey with your own vehicle and travel party." },
  { icon: Compass, title: "Flexible Itinerary", text: "Discuss the places, timing and route that suit your plans." },
  { icon: HeartHandshake, title: "Personal Assistance", text: "Clear communication when arranging your trip." }
];
const faqs = [
  { q: "What is included in a Private Tour Bali booking?", a: "Your arrangement is based on a private vehicle and driver for the itinerary and duration agreed with you. Before confirming, ask us to clarify the price, inclusions, exclusions, waiting time and any additional costs." },
  { q: "Can I customise my Bali itinerary?", a: "Yes. Send us the places you would like to visit, your travel date and preferred pace. We can discuss a route that makes sense for your schedule and pick-up location." },
  { q: "Can I book a Private Tour Bali with a Muslim driver?", a: "Yes. Bali Driver Muslim focuses on private tours in Bali with a professional Muslim driver. Share your travel date, group size and preferred destinations so we can discuss the itinerary and vehicle with you." },
  { q: "How do I arrange a Bali private driver?", a: "Tell us your travel date, pick-up area, passenger and luggage count, and preferred destinations. We will discuss a suitable private vehicle and confirm availability before booking." },
  { q: "How do I arrange a booking?", a: "Contact us on WhatsApp with your travel dates, number of passengers, pick-up area and preferred destinations. We will discuss the itinerary, vehicle, price and availability with you." }
];
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))
};

export default function HomePage() {
  const bookingMessage = "Assalamu'alaikum, I would like to enquire about a Private Tour Bali with Professional Muslim Driver.\nTravel dates: \nNumber of passengers: \nPick-up area: \nPreferred destinations: ";
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <section className="premium-hero">
      <div className="premium-hero-bg" aria-hidden="true" />
      <div className="premium-hero-inner">
        <div className="hero-copy">
          <span className="hero-eyebrow"><ShieldCheck size={15}/> PRIVATE TOUR BALI · BALI PRIVATE DRIVER</span>
          <h1>Private Tour Bali <em>with Professional Muslim Driver</em></h1>
          <p className="hero-lead">Looking for a Bali private driver for your holiday? Enjoy a private tour in Bali with a professional Muslim driver, your own vehicle and a flexible route planned around the places you want to discover.</p>
          <ul className="hero-points">
            <li><CheckCircle2/> A professional Muslim driver in Bali</li>
            <li><CheckCircle2/> A private vehicle for your group</li>
            <li><CheckCircle2/> A route shaped around your plans</li>
          </ul>
          <a className="hero-primary-button" href={whatsappLink(bookingMessage)} target="_blank" rel="noreferrer">Plan Your Bali Tour <ArrowRight size={17}/></a>
        </div>
        <div className="hero-visual">
          <div className="hero-image-frame">
            <img src={`${basePath}/images/hero/bali-private-tour.webp`} alt="Scenic Bali landscape for a private tour with a professional Muslim driver" width="900" height="720" fetchPriority="high" />
          </div>
          <div className="hero-note"><span className="hero-note-icon"><ShieldCheck size={19}/></span><span><b>Your journey, thoughtfully arranged</b><small>Private travel across Bali</small></span></div>
        </div>
      </div>
    </section>

    <section className="benefit-section" aria-label="Private Bali tour benefits">
      <div className="benefit-grid">{benefits.map(({icon: Icon,title,text})=><article className="benefit-card" key={title}><Icon/><div><b>{title}</b><small>{text}</small></div></article>)}</div>
    </section>

    <section className="about-premium" id="about">
      <div className="about-photos">
        <img className="about-main" src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1100&q=90" alt="Tropical scenery in Bali" />
        <img className="about-inset" src={hero} alt="Bali coastline and island scenery" />
        <span className="photo-stamp">Discover Bali<br/><b>Your Way</b></span>
      </div>
      <div className="about-copy">
        <span className="section-kicker">A More Personal Journey</span>
        <h2>Explore Bali with More Freedom and Flexibility</h2>
        <p>Bali Driver Muslim provides a Bali private driver for travellers who want to explore the island in their own vehicle. Arrange a private tour in Bali with a professional Muslim driver, then discuss the destinations, timing and pace that work for your trip.</p>
        <p>Whether you are travelling as a couple, with family or with friends, tell us what you have in mind. We will help you discuss a practical travel arrangement for your time on the island.</p>
        <a className="green-button" href={whatsappLink(bookingMessage)} target="_blank" rel="noreferrer">Talk Through Your Plans <ArrowRight size={15}/></a>
      </div>
    </section>

    <section className="fleet-section" id="experience">
      <div className="fleet-heading"><span className="section-kicker">A Tour That Fits Your Plans</span><h2>Bali Private Driver for a Muslim-Friendly Private Tour</h2><p>If you are looking for a Muslim driver in Bali, our private tour service gives you one point of contact to discuss your route, travel schedule and practical preferences. Let us know in advance if you would like to plan stops for halal food or time for prayer; arrangements depend on your itinerary and availability.</p></div>
      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-[#e8eee9] p-6"><MapPin className="text-[#087b43]" size={27}/><h3 className="mt-4 font-extrabold text-[#10231e]">Choose Where to Go</h3><p className="mt-2 text-sm leading-6 text-[#64716a]">Share the attractions and areas on your wish list, from cultural stops to coastal views.</p></article>
        <article className="rounded-2xl border border-[#e8eee9] p-6"><Clock3 className="text-[#087b43]" size={27}/><h3 className="mt-4 font-extrabold text-[#10231e]">Plan a Comfortable Pace</h3><p className="mt-2 text-sm leading-6 text-[#64716a]">Discuss your preferred start time and how you would like to spend the day.</p></article>
        <article className="rounded-2xl border border-[#e8eee9] p-6"><Users className="text-[#087b43]" size={27}/><h3 className="mt-4 font-extrabold text-[#10231e]">Choose for Your Group</h3><p className="mt-2 text-sm leading-6 text-[#64716a]">Let us know your passenger and luggage count so we can discuss vehicle options.</p></article>
      </div>
    </section>

    <section className="fleet-section" id="popular-tours">
      <div className="fleet-heading"><span className="section-kicker">Find Your Bali Experience</span><h2>Popular Tours in Bali</h2><p>Explore a few popular trip ideas, then make them your own. Choose a relaxed day or fit in more stops — your itinerary, start time and pace are guided by your preferences.</p></div>
      <div className="fleet-grid">{popularTours.map((tour)=><article className="fleet-card" key={tour.name}>
        <div className="fleet-image"><span className="fleet-tag">{tour.tag}</span><img src={tour.image} alt={tour.name + " private tour experience in Bali"} loading="lazy" /></div>
        <div className="fleet-info"><h3>{tour.name}</h3><p>{tour.detail}</p>
          <div className="fleet-spec"><span><Clock3 size={14}/>{tour.pace}</span><span><Compass size={14}/>Customisable</span></div>
          <ul className="tour-highlights">{tour.highlights.map((item)=><li key={item}><CheckCircle2 size={14}/>{item}</li>)}</ul>
          <div className="fleet-bottom"><a href={whatsappLink(bookingMessage + "\nTour idea: " + tour.name + "\nPreferred pace: Please discuss\nItinerary and timing: I would like to customise these.")} target="_blank" rel="noreferrer">Customise This Tour <ArrowRight size={13}/></a></div>
        </div>
      </article>)}</div>
      <p className="tour-flex-note"><strong>Your trip stays in your hands.</strong> These are starting ideas, not fixed schedules. Request different stops, a later start, longer breaks or a fuller day — we will discuss the route and timing around your preferences.</p>
    </section>

    <section className="fleet-section" id="vehicles">
      <div className="fleet-heading"><span className="section-kicker">Private Transport Options</span><h2>Bali Private Driver and Vehicle Options</h2><p>Choose an option to discuss. Passenger and luggage capacities are indicative and must be confirmed for the actual vehicle available.</p></div>
      <div className="vehicle-grid">{vehicles.map((vehicle)=><article className="vehicle-card" key={vehicle.name}>
        <div className="vehicle-photo"><span className="vehicle-category">{vehicle.category}</span><img src={vehicle.image} alt={vehicle.alt} width="720" height="450" loading="lazy" /></div>
        <div className="vehicle-content"><h3>{vehicle.name}</h3><p>{vehicle.detail}</p><div className="vehicle-meta"><span><Users size={15}/>{vehicle.passengers}</span><span><CarFront size={15}/>{vehicle.luggage}</span></div><a href={whatsappLink(bookingMessage + "\nVehicle preference: " + vehicle.name)} target="_blank" rel="noreferrer">Check Vehicle Availability <ArrowRight size={14}/></a></div>
      </article>)}</div>
    </section>

    <section className="fleet-section" id="how-to-book">
      <div className="fleet-heading"><span className="section-kicker">Start Planning</span><h2>How to Book Your Private Tour Bali</h2><p>A few trip details will help us understand what you need and discuss the arrangements clearly.</p></div>
      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl bg-[#f6f8f5] p-6"><CalendarDays className="text-[#087b43]" size={27}/><h3 className="mt-4 font-extrabold">1. Tell Us When You’re Travelling</h3><p className="mt-2 text-sm leading-6 text-[#64716a]">Share your travel dates, group size and approximate pick-up time.</p></article>
        <article className="rounded-2xl bg-[#f6f8f5] p-6"><MapPin className="text-[#087b43]" size={27}/><h3 className="mt-4 font-extrabold">2. Share Your Route Ideas</h3><p className="mt-2 text-sm leading-6 text-[#64716a]">Let us know your pick-up area and the places you hope to visit.</p></article>
        <article className="rounded-2xl bg-[#f6f8f5] p-6"><MessageCircle className="text-[#087b43]" size={27}/><h3 className="mt-4 font-extrabold">3. Review the Details</h3><p className="mt-2 text-sm leading-6 text-[#64716a]">Confirm the itinerary, vehicle, inclusions, total price and availability before your booking is final.</p></article>
      </div>
    </section>

    <section className="fleet-section" id="faq">
      <div className="fleet-heading"><span className="section-kicker">Before You Enquire</span><h2>Private Tour Bali with Muslim Driver – FAQs</h2><p>Find answers about booking a private tour in Bali with a professional Muslim driver.</p></div>
      <div className="mx-auto grid max-w-4xl gap-3">{faqs.map(({q,a})=><details key={q} className="rounded-xl border border-[#e8eee9] bg-white p-5"><summary className="flex cursor-pointer list-none items-center gap-3 font-bold text-[#10231e]"><HelpCircle size={19} className="shrink-0 text-[#087b43]"/>{q}</summary><p className="mt-3 pl-8 text-sm leading-7 text-[#64716a]">{a}</p></details>)}</div>
    </section>

    <section className="wide-cta" id="book">
      <div><span>Let’s Plan Your Time in Bali</span><h2>Your Bali Journey Starts with a Conversation</h2><p>Tell us what you have planned. We’ll discuss a private tour with a professional Muslim driver, based on your dates and travel needs.</p></div>
      <a href={whatsappLink(bookingMessage)} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Enquire on WhatsApp <ArrowRight size={16}/></a>
    </section>
  </>;
}
