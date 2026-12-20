import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/lib/site";
export const metadata:Metadata={metadataBase:new URL(siteConfig.url),title:{default:"Bali Driver Muslim | Sewa Mobil dengan Sopir Muslim di Bali",template:"%s | Bali Driver Muslim"},description:siteConfig.description,applicationName:siteConfig.name,alternates:{canonical:"/"},openGraph:{type:"website",locale:"id_ID",url:siteConfig.url,siteName:siteConfig.name,title:"Bali Driver Muslim",description:siteConfig.description},robots:{index:true,follow:true}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="id"><body><a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-white focus:p-4">Lewati ke konten</a><Header/><main id="main-content">{children}</main><Footer/></body></html>}
