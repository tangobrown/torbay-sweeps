# SEO migration audit: torbaysweeps.co.uk

Audit date: 7 December 2026. Tool: DataForSEO OnPage API (full crawl of both sites, resources loaded, structured data validated, spell check), plus manual checks of the live sitemap, legacy WordPress paths and redirects.

## Summary

The new site keeps every indexed URL from the live site, with the same titles, meta descriptions and trailing-slash format, so **no redirects are needed** when the domain is switched. The one exception is `/pricing/`, an empty page on the live site that is intentionally not carried over (see below).

| | Live site (WordPress) | New site (Vercel) |
| --- | --- | --- |
| Pages crawled | 14 | 13 (before `/quote/` and `/thanks/` were added) |
| OnPage score | 95.2–98.2 | 97.4 on every page |
| Render-blocking resources | 14 pages | none |
| Duplicate meta tags | 14 pages | none |
| Images missing alt text | 1 | none |
| Broken links | none | none |
| Non-indexable pages | none | none |
| Structured data | none | LocalBusiness on every page, Service + BreadcrumbList on service pages, FAQPage on `/information/` |
| Crawler download time (home) | 66 ms | 22 ms |

## URL map

Every URL in the live sitemap (`/page-sitemap1.xml`), checked against the new build with `Host: torbaysweeps.co.uk`:

| URL | Live | New | Notes |
| --- | --- | --- | --- |
| `/` | 200 | 200 | |
| `/about/` | 200 | 200 | |
| `/chimney-sweeping/` | 200 | 200 | |
| `/stove-installation/` | 200 | 200 | |
| `/cctv-inspections/` | 200 | 200 | |
| `/chimney-pots-cowls-bird-guards/` | 200 | 200 | |
| `/stove-servicing/` | 200 | 200 | |
| `/bird-nest-removal/` | 200 | 200 | |
| `/biomass-commercial-sweeping/` | 200 | 200 | |
| `/landlord-safety-inspections-certificates/` | 200 | 200 | |
| `/information/` | 200 | 200 | |
| `/contact/` | 200 | 200 | |
| `/quote/` | 200 | 200 | New page; same title and description as live |
| `/thanks/` | 200 | 200 | `noindex, follow`; both forms land here after sending |
| `/privacy-policy/` | 200 | 200 | |
| `/pricing/` | 200 | **404** | Empty on the live site (no prices). Dropped by decision. |

Every page has a self-referencing canonical on `https://torbaysweeps.co.uk`. URLs without a trailing slash redirect permanently to the slashed version, as WordPress did (308 instead of 301; Google treats them the same).

Legacy WordPress paths: `/feed/` and `/comments/feed/` (live RSS feeds) redirect to `/`. `/faq/`, `/faqs/`, `/services/` and `/services/*` 404 on the live site and redirect on the new site, as a safety net.

## Fixed during the audit

- **`/quote/` was redirecting to `/contact/`.** It is now a real page, and the header, mobile menu and footer "Free quote" links point to it, as on the live site.
- **No `/thanks/` page.** Added; both forms navigate there on success. It is `noindex` and not in the sitemap.
- **Lost trust signal on the home page.** The live home page says Pete is an ex-retained firefighter for Devon and Somerset Fire & Rescue; the new home page had generic copy. The live wording is restored for all three about cards.
- **FAQPage validation error** (`answerCount` missing). Added. Note that Google has only shown FAQ rich results for government and health sites since 2023; the markup still helps other search engines and AI answers.
- **Preview copies could be indexed.** `torbay-sweeps.vercel.app` and other preview URLs now send `X-Robots-Tag: noindex`. The live domain does not, so after launch only `torbaysweeps.co.uk` is indexable.

## Checked and not an issue

- **Spelling flags** are British spellings (utilised, defence, draught, minimise, analyse) or trade terms (Aga, Flexi, APICS, CRB). The crawler's dictionary is US English.
- **`priceRange` missing** in LocalBusiness: optional. Add it (e.g. `££`) if Pete is happy to.
- **Lower home-page word count** (326 vs 491): the live count is inflated by a duplicated menu and three testimonials in the HTML. The service and about copy is equivalent.
- **H1 wording** changed slightly on two pages (`Chimney Sweeps` → `Chimney sweeping`, `Contact us` → `Get in touch`). Titles and descriptions are unchanged, so this is low risk.
- **Analytics:** the live site has no analytics or Search Console verification tag, so nothing needs carrying over.

## Post-launch crawl (7 December 2026)

A DataForSEO crawl of the live domain once it was on Vercel:

- **14 pages crawled**, all 200, all with self-referencing canonicals. Score 94.5–97.1 (live WordPress baseline: 95.2–98.2, but see below for what the remaining flags mean).
- **Redirects:** `www` → apex 308, `http` → `https` 308, missing trailing slash → slashed URL 308. All permanent.
- **`/thanks/`** was not crawled (not linked, `noindex`), as intended.
- **No broken links, no non-indexable pages, no spelling issues** (British spellings excluded).

Fixed after the crawl:

- **Render-blocking CSS** (flagged on every page): the stylesheet is now inlined in the HTML (`experimental.inlineCss`). Lighthouse mobile no longer flags render-blocking requests; scores 0.91–0.97.
- **Logo alt text** was empty; it is now "Torbay Sweeps & Stoves home".
- **FAQPage warnings:** added `text` to each question. The earlier `answerCount` error is confirmed gone.

Remaining flags, not worth changing:

- **"No image alt"**: the hero and testimonial background photos are decorative and correctly use `alt=""` so screen readers skip them.
- **"No image title"**: `title` attributes on images have no SEO value.
- **"Low content rate"**: a ratio of text to HTML size. Every modern React site trips this; the old site did too.
- **"Low character count"** on `/contact/` and `/quote/` (142 and 157 words; the old pages had 213 and 219, mostly repeated testimonials). Adding a short "what happens next" paragraph to `/quote/` would lift it, if Pete wants to supply the wording.

## Launch checklist

1. ~~In Vercel, add `torbaysweeps.co.uk` as the primary domain and `www.torbaysweeps.co.uk` as a permanent (308) redirect to it.~~ Done.
2. ~~Make sure `http://` redirects to `https://`.~~ Done (308).
3. ~~Switch DNS and spot-check URLs.~~ Done.
4. In Google Search Console, submit `https://torbaysweeps.co.uk/sitemap.xml`, and use URL Inspection on the home page and the top service pages.
5. Watch Search Console's Pages and Performance reports for two to four weeks.
6. ~~Re-run the DataForSEO crawl against the live domain after launch.~~ Done; see above.
