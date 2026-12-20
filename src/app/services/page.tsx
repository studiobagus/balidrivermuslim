import type { Metadata } from "next";
import { MessageCircle, CheckCircle2 } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Private Tour Bali with Professional Muslim Driver",
  description: "Explore Bali with a professional Muslim driver, private vehicle and flexible itinerary. Ask about a personalised Bali private tour.",
  alternates: { canonical: "/services/" },
  keywords: ["Private Tour Bali", "Professional Muslim Driver Bali", "Muslim Tour Bali"]
};

export default function ServicesPage() {
  const message = "Hello, I would like to enquire about a Private Tour Bali with Professional Muslim Driver.";
  const benefits = ["Private vehicle for your group", "Flexible destinations and schedule", "Personal travel arrangements", "Vehicle recommendations based on your group"];
  return <section className="mx-auto max-w-5xl px-5 py-20 lg:px-8">
    <p className="text-xs font-bold uppercase tracking-[.25em] text-gold">Private Tour Bali Service</p>
    <h1 className="mt-4 text-4xl font-bold text-forest md:text-5xl">Private Tour Bali with Professional Muslim Driver</h1>
    <p className="mt-5 max-w-2xl leading-8 text-ink/60">Enjoy Bali at your own pace with a private vehicle, a professional Muslim driver and an itinerary arranged around your interests.</p>
    <ul className="mt-8 grid gap-4 text-forest md:grid-cols-2">{benefits.map(item => <li key={item} className="flex items-center gap-3"><CheckCircle2 className="text-green" size={19}/>{item}</li>)}</ul>
    <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="mt-10 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 font-bold text-white"><MessageCircle size={18}/> Enquire on WhatsApp</a>
  </section>;
}
