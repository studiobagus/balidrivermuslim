export const siteConfig = {
  name: "Bali Driver Muslim",
  url: "https://studiobagus.github.io/balidrivermuslim",
  description: "Private Tour Bali with Professional Muslim Driver. Explore Bali in a private vehicle with a flexible itinerary and personal travel arrangements.",
  whatsapp: "6281234567890",
  email: "hello@balidrivermuslim.com"
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
