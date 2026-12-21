import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url + "/"),
  title: {
    default: "Private Tour Bali with Professional Muslim Driver | Bali Driver Muslim",
    template: "%s | Bali Driver Muslim"
  },
  description: "Book a Private Tour Bali with a professional Muslim driver. Bali Driver Muslim offers a private vehicle, flexible itinerary and personal travel arrangements for your Bali holiday.",
  keywords: [
    "Private Tour Bali with Professional Muslim Driver",
    "private tour bali",
    "bali private tour",
    "bali private driver",
    "private driver bali",
    "muslim driver in bali",
    "bali muslim driver",
    "private tour bali with muslim driver",
    "muslim-friendly bali tour",
    "bali driver muslim"
  ],
  applicationName: siteConfig.name,
  category: "Travel and Tourism",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url + "/",
    siteName: siteConfig.name,
    title: "Private Tour Bali with Professional Muslim Driver | Bali Driver Muslim",
    description: "Explore Bali with a private vehicle, flexible itinerary and professional Muslim driver. Enquire about your Bali private tour.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Private Tour Bali with Professional Muslim Driver" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Private Tour Bali with Professional Muslim Driver | Bali Driver Muslim",
    description: "Plan a Bali private tour with your own vehicle, flexible itinerary and professional Muslim driver."
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 }
  }
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": siteConfig.url + "/#website",
      "url": siteConfig.url + "/",
      "name": "Bali Driver Muslim",
      "alternateName": "Private Tour Bali with Professional Muslim Driver",
      "description": siteConfig.description,
      "inLanguage": "en"
    },
    {
      "@type": "Organization",
      "@id": siteConfig.url + "/#organization",
      "name": "Bali Driver Muslim",
      "url": siteConfig.url + "/",
      "description": siteConfig.description
    }
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /><a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-white focus:p-4">Skip to content</a><Header/><main id="main-content">{children}</main><Footer/></body></html>;
}
