import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Tailwind's CSS is small, and most visitors arrive once from search, so put it in the
    // HTML rather than a render-blocking <link>. Improves first paint on mobile.
    inlineCss: true,
  },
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
  async headers() {
    return [
      {
        // Keep preview and *.vercel.app copies out of search results so they can't compete
        // with torbaysweeps.co.uk as duplicate content. The live domain never gets this header.
        source: "/:path*",
        missing: [{ type: "host", value: "torbaysweeps.co.uk" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  async redirects() {
    return [
      // Old WordPress pages and common guesses that aren't routes on the new site.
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
