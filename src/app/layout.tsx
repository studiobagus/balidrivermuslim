import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Private Tour Bali with Professional Muslim Driver | Bali Driver Muslim",
    template: "%s | Bali Driver Muslim"
  },
  description: "Discover Bali with a private tour and professional Muslim driver. Enjoy a private vehicle, flexible itinerary and a comfortable way to explore Bali. Enquire today.",
  keywords: [
    "private tour bali",
    "bali driver muslim",
    "muslim tour bali",
    "private bali tour with driver",
    "bali private tour",
    "professional muslim driver bali"
  ],
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url + "/",
    siteName: siteConfig.name,
    title: "Private Tour Bali with Professional Muslim Driver",
    description: "Explore Bali your way with a private vehicle, flexible itinerary and professional Muslim driver.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Private Tour Bali with Professional Muslim Driver" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Private Tour Bali with Professional Muslim Driver",
    description: "Explore Bali your way with a private vehicle and professional Muslim driver."
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 }
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-white focus:p-4">Skip to content</a><Header/><main id="main-content">{children}</main><Footer/></body></html>;
}
