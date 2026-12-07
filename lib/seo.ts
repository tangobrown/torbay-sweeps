import type { Metadata } from "next";

import { services, serviceHref } from "@/content/services";
import { site } from "@/content/site";

export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description?: string;
  path: string;
  /** Keep the page out of search results (it still passes link equity). */
  noindex?: boolean;
}): Metadata {
  return {
    title: { absolute: title },
    ...(noindex && { robots: { index: false, follow: true } }),
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: "en_GB", type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const localBusinessJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: `${site.url}/`,
  logo: `${site.url}/icon.png`,
  image: `${site.url}/opengraph-image.jpg`,
  telephone: site.phoneE164,
  email: site.email,
  description:
    "Family-run chimney sweep and HETAS approved stove installer covering Brixham, Paignton, Torquay, the South Hams and surrounding areas.",
  address: { "@type": "PostalAddress", addressRegion: "Devon", addressCountry: "GB" },
  areaServed: site.areas.map((name) => ({ "@type": "Place", name })),
  sameAs: [site.socials.facebook, site.socials.instagram],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Chimney and stove services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, url: `${site.url}${serviceHref(s.slug)}` },
    })),
  },
});
