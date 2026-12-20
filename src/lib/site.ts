export const siteConfig = {
  name: "Bali Driver Muslim",
  url: "https://studiobagus.github.io/balidrivermuslim",
  description: "Layanan sewa mobil dengan supir Muslim di Bali. Perjalanan nyaman, aman, dan ramah untuk keluarga serta wisatawan Muslim.",
  whatsapp: "6281234567890",
  email: "hello@balidrivermuslim.com"
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
