import type { Metadata } from "next";
import { MessageCircle, CheckCircle2 } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bali Private Driver for Private Tour Bali",
  description: "Arrange a Bali private driver for your private tour in Bali. Travel with a professional Muslim driver, private vehicle and flexible itinerary.",
  alternates: { canonical: "/services/" },
  keywords: ["Bali Private Driver", "Private Driver Bali", "Private Tour Bali with Muslim Driver", "Muslim Driver in Bali"]
};

export default function ServicesPage() {
  const message = "Hello, I would like to enquire about a Private Tour Bali with Professional Muslim Driver.";
  const benefits = ["Professional Muslim driver in Bali", "Private vehicle for your group", "Flexible destinations and schedule", "Vehicle recommendations based on your group"];
  return <section className="mx-auto max-w-5xl px-5 py-20 lg:px-8">
    <p className="text-xs font-bold uppercase tracking-[.25em] text-gold">Bali Private Driver · Private Tour Bali</p>
    <h1 className="mt-4 text-4xl font-bold text-forest md:text-5xl">Bali Private Driver for Your Private Tour</h1>
    <p className="mt-5 max-w-2xl leading-8 text-ink/60">Looking for a Bali private driver? Arrange your private tour in Bali with a professional Muslim driver, a private vehicle for your group and an itinerary discussed around your interests.</p>
    <ul className="mt-8 grid gap-4 text-forest md:grid-cols-2">{benefits.map(item => <li key={item} className="flex items-center gap-3"><CheckCircle2 className="text-green" size={19}/>{item}</li>)}</ul>
    <p className="mt-8 max-w-2xl leading-7 text-ink/60">Bali Driver Muslim focuses on one service: a private tour with a professional Muslim driver. Share your dates, group size and preferred destinations. If you have preferences for halal food stops or prayer breaks, mention them when enquiring so they can be discussed as part of your route.</p><a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="mt-10 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 font-bold text-white"><MessageCircle size={18}/> Enquire on WhatsApp</a>
  </section>;
}
