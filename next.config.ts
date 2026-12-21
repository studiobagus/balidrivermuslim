import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: process.env.NODE_ENV === "production" ? "/balidrivermuslim" : "",
  assetPrefix: process.env.NODE_ENV === "production" ? "/balidrivermuslim/" : undefined
};

export default nextConfig;
