import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // On GitHub Pages the site lives at /portfolio/ — all _next/ asset paths
  // must be prefixed with this or they 404.
  basePath: isProd ? "/portfolio" : "",
  assetPrefix: isProd ? "/portfolio/" : "",
  images: {
    unoptimized: true,
  },
  cacheComponents: false,
  partialPrefetching: false,
};

export default nextConfig;
