import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Match the old WordPress permalinks (which all ended in a slash).
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // Old WordPress pages and common guesses that aren't routes on the new site.
      { source: "/quote", destination: "/contact/", permanent: true },
      { source: "/faq", destination: "/information/", permanent: true },
      { source: "/faqs", destination: "/information/", permanent: true },
      { source: "/services", destination: "/#services", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
      { source: "/comments/feed", destination: "/", permanent: true },
      { source: "/services/:slug", destination: "/:slug/", permanent: true },
    ];
  },
};

export default nextConfig;
