export const siteConfig = {
  name: "Bali Driver Muslim",
  url: "https://studiobagus.github.io/balidrivermuslim",
  description: "Private tour Bali dengan supir Muslim profesional. Jelajahi destinasi wisata Bali dengan mobil pribadi, perjalanan fleksibel, nyaman, aman, dan ramah keluarga.",
  whatsapp: "6281234567890",
  email: "hello@balidrivermuslim.com"
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
