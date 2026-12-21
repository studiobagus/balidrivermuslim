export const dynamic = "force-static";
import type { MetadataRoute } from "next";

const base = "https://studiobagus.github.io/balidrivermuslim";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base + "/", changeFrequency: "weekly", priority: 1.0 },
    { url: base + "/services/", changeFrequency: "monthly", priority: 0.9 },
    { url: base + "/fleet/", changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/about/", changeFrequency: "monthly", priority: 0.6 },
    { url: base + "/contact/", changeFrequency: "monthly", priority: 0.5 }
  ];
}
