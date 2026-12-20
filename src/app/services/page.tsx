import type { Metadata } from "next";
import { CarFront, MapPinned, Plane, Route } from "lucide-react";
export const metadata: Metadata = { title: "Our Services", description: "Private driver, airport transfer and custom tours in Bali." };
const services = [
  { icon: Plane, title: "Airport Transfer", text: "Smooth pick-up and drop-off to and from Ngurah Rai International Airport." },
  { icon: CarFront, title: "Private Car Charter", text: "Enjoy a private vehicle and driver for flexible travel throughout Bali." },
  { icon: MapPinned, title: "Custom Bali Tour", text: "Explore iconic attractions and hidden gems with an itinerary made for you." },
  { icon: Route, title: "Intercity Transfers", text: "Comfortable transfers between destinations, hotels and activity locations." }
];
export default function ServicesPage(){return <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8"><p className="text-xs font-bold uppercase tracking-[.25em] text-gold">What we offer</p><h1 className="mt-4 text-4xl font-bold text-forest md:text-5xl">Our Services</h1><p className="mt-5 max-w-2xl leading-8 text-ink/60">Flexible private transportation to make your Bali experience comfortable and memorable.</p><div className="mt-12 grid gap-6 md:grid-cols-2">{services.map(({icon:Icon,title,text})=><article key={title} className="rounded-3xl border border-forest/10 bg-white p-8 shadow-soft"><Icon className="text-gold" size={30}/><h2 className="mt-5 text-xl font-bold text-forest">{title}</h2><p className="mt-3 leading-7 text-ink/60">{text}</p></article>)}</div></section>}
