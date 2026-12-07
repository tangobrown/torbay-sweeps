import { NextResponse, type NextRequest } from "next/server";

import { serviceSlugs } from "@/content/service-slugs";

const topLevelPages = new Set<string>([
  "about",
  "information",
  "contact",
  "quote",
  "thanks",
  "privacy-policy",
  ...serviceSlugs,
]);

/**
 * Service pages live at the root (`/[slug]/`). With Cache Components the page shell starts
 * streaming before the page can call notFound(), which would turn unknown slugs into a 200.
 * Checking here, before rendering, keeps a real 404 status for search engines.
 */
export function proxy(req: NextRequest) {
  const slug = req.nextUrl.pathname.split("/").filter(Boolean)[0];
  if (slug && !topLevelPages.has(slug)) {
    return NextResponse.rewrite(new URL("/__not-found/404/", req.url));
  }
  return NextResponse.next();
}

export const config = {
  // Single-segment paths without a file extension, e.g. /chimney-sweeping/
  matcher: ["/:slug([^/.]+)", "/:slug([^/.]+)/"],
};
