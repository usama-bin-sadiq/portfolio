import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",       // static HTML export for GitHub Pages
  trailingSlash: true,    // /about/ — works better with Pages
  images: {
    unoptimized: true,    // next/image optimisation requires a server
  },
  // cacheComponents and partialPrefetching are incompatible with output: export
  cacheComponents: false,
  partialPrefetching: false,
};

export default nextConfig;
