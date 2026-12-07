import type { MetadataRoute } from "next";

import { services, serviceHref } from "@/content/services";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    ...services.map((s) => ({ path: serviceHref(s.slug), priority: 0.9 })),
    { path: "/about/", priority: 0.7 },
    { path: "/information/", priority: 0.7 },
    { path: "/contact/", priority: 0.8 },
    { path: "/quote/", priority: 0.8 },
    { path: "/privacy-policy/", priority: 0.2 },
  ];
  return pages.map((p) => ({ url: `${site.url}${p.path}`, changeFrequency: "monthly", priority: p.priority }));
}
