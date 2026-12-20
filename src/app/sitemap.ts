export const dynamic = "force-static";
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
 const base = "https://studiobagus.github.io/balidrivermuslim";
 return [
  {url: base + "/", changeFrequency:"weekly",priority:1},
  {url: base + "/about/", changeFrequency:"monthly",priority:0.6},
  {url: base + "/services/", changeFrequency:"monthly",priority:0.8},
  {url: base + "/contact/", changeFrequency:"monthly",priority:0.5}
 ];
}
