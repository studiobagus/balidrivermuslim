"use client";

import { ArrowRight, CheckCircle2, Clock3, Compass, HeartHandshake, MapPin, MessageCircle, ShieldCheck, Users, CarFront, CalendarDays, HelpCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const basePath = process.env.NODE_ENV === "production" ? "/balidrivermuslim" : "";
const hero = "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=2200&q=90";
const destinations = [
  { name: "Ubud", detail: "Rice terraces, art, culture and nature.", image: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=900&q=85" },
  { name: "Kintamani", detail: "Mountain scenery and views of Lake Batur.", image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=900&q=85" },
  { name: "Uluwatu", detail: "Dramatic ocean cliffs and beautiful sunsets.", image: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=900&q=85" },
  { name: "Tanah Lot", detail: "A memorable coastal temple landscape.", image: "https://images.unsplash.com/photo-1573790387438-4da905039392?auto=format&fit=crop&w=900&q=85" }
];
const vehicles = [
  { name: "City Car", detail: "A practical choice for couples and light travel.", image: `${basePath}/images/vehicles/city-car.webp`, alt: "City car for private Bali tour with Muslim driver", passengers: "1–3 passengers", luggage: "1–2 bags", category: "Compact" },
  { name: "Family MPV", detail: "Comfortable space for family trips and small groups.", image: `${basePath}/images/vehicles/family-mpv.webp`, alt: "Family MPV vehicle for Bali private tour", passengers: "1–5 passengers", luggage: "2–3 bags", category: "Family choice" },
  { name: "Premium MPV", detail: "An upgraded option for a more spacious journey.", image: `${basePath}/images/vehicles/premium-mpv.webp`, alt: "Premium MPV for private driver service in Bali", passengers: "1–5 passengers", luggage: "2–3 bags", category: "Premium" },
  { name: "Group Van", detail: "Suitable for larger groups travelling together.", image: `${basePath}/images/vehicles/group-van.webp`, alt: "Group passenger van for Bali tour transportation", passengers: "6–12 passengers", luggage: "Based on configuration", category: "Group travel" }
];
const benefits = [
  { icon: ShieldCheck, title: "Professional Muslim Driver", text: "Considerate service throughout your Bali journey." },
  { icon: CarFront, title: "Private Vehicle", text: "Travel together in your own arranged vehicle." },
  { icon: Compass, title: "Flexible Itinerary", text: "Choose destinations and pace that suit your plans." },
  { icon: HeartHandshake, title: "Personal Assistance", text: "Friendly communication before and during your trip." }
];
const faqs = [
  { q: "What is included in a Private Tour Bali booking?", a: "Your booking is arranged around a private vehicle and driver for your agreed itinerary. Please confirm the inclusions, duration, pricing and any additional costs with us before confirming." },
  { q: "Can I customise my Bali itinerary?", a: "Yes. Share the places you would like to visit and your preferred travel dates. We can discuss a practical route based on your schedule." },
  { q: "Is the driver Muslim?", a: "Our service is positioned as a Bali private tour with a professional Muslim driver. You can discuss any specific travel preferences with us when making an enquiry." },
  { q: "Which vehicle should I choose?", a: "The suitable vehicle depends on the number of passengers, luggage and availability. Send these details so we can recommend an option; final availability is confirmed directly." },
  { q: "How do I book?", a: "Contact us through WhatsApp with your travel dates, number of passengers, pick-up area and preferred destinations. We will discuss the arrangement with you." }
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
          <span className="hero-eyebrow"><ShieldCheck size={15}/> PRIVATE TOUR · MUSLIM DRIVER · BALI</span>
          <h1>Private Tour Bali <em>with Professional Muslim Driver</em></h1>
          <p className="hero-lead">Private Bali tours with a professional Muslim driver, a comfortable vehicle and a flexible itinerary built around your travel plans.</p>
          <ul className="hero-points">
            <li><CheckCircle2/> Professional Muslim driver</li>
            <li><CheckCircle2/> Private vehicle for your group</li>
            <li><CheckCircle2/> Flexible destinations and schedule</li>
          </ul>
          <a className="hero-primary-button" href={whatsappLink(bookingMessage)} target="_blank" rel="noreferrer">Plan Your Private Tour <ArrowRight size={17}/></a>
        </div>
        <div className="hero-visual">
          <div className="hero-image-frame">
            <img src={`${basePath}/images/hero/bali-private-tour.webp`} alt="Private Bali tour scenery and comfortable travel with a professional Muslim driver" width="900" height="720" fetchPriority="high" />
          </div>
          <div className="hero-note"><span className="hero-note-icon"><ShieldCheck size={19}/></span><span><b>Travel with peace of mind</b><small>Personal service across Bali</small></span></div>
        </div>
      </div>
    </section>

    <section className="benefit-section" aria-label="Private tour benefits">
      <div className="benefit-grid">{benefits.map(({icon: Icon,title,text})=><article className="benefit-card" key={title}><Icon/><div><b>{title}</b><small>{text}</small></div></article>)}</div>
    </section>

    <section className="about-premium" id="about">
      <div className="about-photos">
        <img className="about-main" src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1100&q=90" alt="Green tropical landscape in Bali" />
        <img className="about-inset" src={hero} alt="Bali coastline and tropical scenery" />
        <span className="photo-stamp">Discover Bali<br/><b>Your Way</b></span>
      </div>
      <div className="about-copy">
        <span className="section-kicker">Your Bali Journey</span>
        <h2>A More Personal Way to Explore Bali</h2>
        <p>Bali Driver Muslim offers a private Muslim tour in Bali, designed around your interests and travel preferences. Enjoy the flexibility to explore at a comfortable pace, with a professional Muslim driver and a private vehicle for your journey.</p>
        <p>Whether you are travelling as a couple, with family or with friends, share your plans with us and let’s arrange a trip that works for you.</p>
        <a className="green-button" href={whatsappLink(bookingMessage)} target="_blank" rel="noreferrer">Discuss Your Trip <ArrowRight size={15}/></a>
      </div>
    </section>

    <section className="fleet-section" id="experience">
      <div className="fleet-heading"><span className="section-kicker">One Service, Made Around You</span><h2>Muslim Tour Bali, Planned Around You</h2><p>A personal travel experience shaped around your preferred places, pace and needs.</p></div>
      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-[#e8eee9] p-6"><MapPin className="text-[#087b43]" size={27}/><h3 className="mt-4 font-extrabold text-[#10231e]">Choose Your Destinations</h3><p className="mt-2 text-sm leading-6 text-[#64716a]">Tell us the sights and areas you would like to discover around Bali.</p></article>
        <article className="rounded-2xl border border-[#e8eee9] p-6"><Clock3 className="text-[#087b43]" size={27}/><h3 className="mt-4 font-extrabold text-[#10231e]">Set Your Own Pace</h3><p className="mt-2 text-sm leading-6 text-[#64716a]">Discuss your preferred schedule and the time you want to spend at each stop.</p></article>
        <article className="rounded-2xl border border-[#e8eee9] p-6"><Users className="text-[#087b43]" size={27}/><h3 className="mt-4 font-extrabold text-[#10231e]">Travel Your Way</h3><p className="mt-2 text-sm leading-6 text-[#64716a]">Share your group size and luggage so we can discuss a suitable vehicle.</p></article>
      </div>
    </section>

    <section className="fleet-section" id="destinations">
      <div className="fleet-heading"><span className="section-kicker">Explore the Island</span><h2>Discover Bali’s Favourite Destinations</h2><p>Choose the places you want to include in your private Bali tour.</p></div>
      <div className="fleet-grid">{destinations.map((place)=><article className="fleet-card" key={place.name}><div className="fleet-image"><img src={place.image} alt={place.name + " Bali destination"} /></div><div className="fleet-info"><h3>{place.name}</h3><p>{place.detail}</p><div className="fleet-bottom"><a href={whatsappLink(bookingMessage + "\nDestination of interest: " + place.name)} target="_blank" rel="noreferrer">Include in My Tour <ArrowRight size={13}/></a></div></div></article>)}</div>
    </section>

    <section className="fleet-section" id="vehicles">
      <div className="fleet-heading"><span className="section-kicker">Private Transportation</span><h2>Choose a Vehicle for Your Journey</h2><p>Vehicle recommendations depend on passenger numbers, luggage and availability.</p></div>
      <div className="vehicle-grid">{vehicles.map((vehicle)=><article className="vehicle-card" key={vehicle.name}>
        <div className="vehicle-photo"><span className="vehicle-category">{vehicle.category}</span><img src={vehicle.image} alt={vehicle.alt} width="720" height="450" loading="lazy" /></div>
        <div className="vehicle-content"><h3>{vehicle.name}</h3><p>{vehicle.detail}</p><div className="vehicle-meta"><span><Users size={15}/>{vehicle.passengers}</span><span><CarFront size={15}/>{vehicle.luggage}</span></div><a href={whatsappLink(bookingMessage + "\nVehicle preference: " + vehicle.name)} target="_blank" rel="noreferrer">Ask About This Vehicle <ArrowRight size={14}/></a></div>
      </article>)}</div>
    </section>

    <section className="fleet-section" id="how-to-book">
      <div className="fleet-heading"><span className="section-kicker">Simple Booking</span><h2>How to Arrange Your Private Tour</h2><p>Start with a few details and we’ll discuss the arrangements with you.</p></div>
      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl bg-[#f6f8f5] p-6"><CalendarDays className="text-[#087b43]" size={27}/><h3 className="mt-4 font-extrabold">1. Share Your Dates</h3><p className="mt-2 text-sm leading-6 text-[#64716a]">Tell us when you plan to travel and how many people are in your group.</p></article>
        <article className="rounded-2xl bg-[#f6f8f5] p-6"><MapPin className="text-[#087b43]" size={27}/><h3 className="mt-4 font-extrabold">2. Discuss Your Itinerary</h3><p className="mt-2 text-sm leading-6 text-[#64716a]">Send your pick-up area and the destinations you would like to visit.</p></article>
        <article className="rounded-2xl bg-[#f6f8f5] p-6"><MessageCircle className="text-[#087b43]" size={27}/><h3 className="mt-4 font-extrabold">3. Confirm on WhatsApp</h3><p className="mt-2 text-sm leading-6 text-[#64716a]">Review the proposed arrangement, price and availability before confirming.</p></article>
      </div>
    </section>

    <section className="fleet-section" id="faq">
      <div className="fleet-heading"><span className="section-kicker">Helpful Information</span><h2>Frequently Asked Questions</h2><p>Useful details before arranging your Bali private tour.</p></div>
      <div className="mx-auto grid max-w-4xl gap-3">{faqs.map(({q,a})=><details key={q} className="rounded-xl border border-[#e8eee9] bg-white p-5"><summary className="flex cursor-pointer list-none items-center gap-3 font-bold text-[#10231e]"><HelpCircle size={19} className="shrink-0 text-[#087b43]"/>{q}</summary><p className="mt-3 pl-8 text-sm leading-7 text-[#64716a]">{a}</p></details>)}</div>
    </section>

    <section className="wide-cta" id="book">
      <div><span>Your Bali Experience Starts Here</span><h2>Ready to Explore Bali?</h2><p>Book your Private Tour Bali with a Professional Muslim Driver.</p></div>
      <a href={whatsappLink(bookingMessage)} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Enquire on WhatsApp <ArrowRight size={16}/></a>
    </section>
  </>;
}
