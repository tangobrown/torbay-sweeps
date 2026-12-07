# Torbay Sweeps

Website for [torbaysweeps.co.uk](https://torbaysweeps.co.uk): a family-run chimney sweep and HETAS approved stove installer in Torbay, Devon.

Built with **Next.js 16 (App Router, Cache Components)**, **React 19**, **Tailwind CSS v4** and TypeScript. Every page is prerendered as static HTML, and the quote and contact forms post to a small route handler that sends email through the [Postmark](https://postmarkapp.com) API.

## Getting started

```bash
npm install
cp .env.example .env.local   # then add the Postmark token
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`.

In development the forms work without Postmark: the enquiry is logged to the terminal and the form shows its success state. In production a missing Postmark config returns an error, and the form asks the visitor to call or email instead, so no enquiry is silently lost.

## Environment variables

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin, used for metadata, the sitemap and JSON-LD. Defaults to `https://torbaysweeps.co.uk`. |
| `POSTMARK_SERVER_TOKEN` | Server API token from Postmark (**Servers → your server → API Tokens**). Keep it secret. |
| `POSTMARK_MESSAGE_STREAM` | Transactional stream ID. Defaults to `outbound`. |
| `MAIL_FROM` | Sender, e.g. `Torbay Sweeps website <no-reply@torbaysweeps.co.uk>`. Must be on a domain verified in Postmark. |
| `MAIL_TO` | Where enquiries go. Defaults to `peter@torbaysweeps.co.uk`. |

On Vercel, add these under **Project → Settings → Environment Variables**.

Each enquiry is sent with Reply-To set to the customer, so replying in the inbox answers them directly. Messages are tagged `quote-request` or `contact-message` in Postmark's activity log, and open and link tracking are off. To check the setup without delivering mail, set `POSTMARK_SERVER_TOKEN=POSTMARK_API_TEST`: Postmark validates the request and sends nothing.

## Project structure

```
app/
  layout.tsx                 fonts, header, footer, LocalBusiness JSON-LD
  page.tsx                   Home
  [slug]/page.tsx            the 8 service pages (one template, statically generated)
  about/ information/ contact/ quote/ thanks/ privacy-policy/
  api/contact/route.ts       form handler: zod validation, honeypot, rate limit, Postmark
  sitemap.ts robots.ts opengraph-image.jpg icon.png apple-icon.png not-found.tsx
components/                  Header (dropdown + mobile drawer), Footer, PageHero, QuoteSection,
                             QuoteForm, ContactForm, ServicesCarousel, Testimonials, Accordion, …
content/
  services.ts                all copy, images and metadata for the 8 services
  service-slugs.ts           slug list used by the proxy (keep in sync; the build fails if not)
  faqs.ts reviews.ts site.ts phone, email, areas, socials
lib/                         enquiry schema, mailer, rate limiter, SEO helpers
proxy.ts                     returns a real 404 for unknown top-level URLs
assets/images/               photography and logos (imported statically, so they get blur placeholders)
```

### Editing content

- **Service copy, photos and page titles** live in `content/services.ts`. Each service renders only the sections it has data for: `feature`, `band`, `accordion` and `photos`.
- **Adding a service** means adding an entry to `services` *and* its slug to `content/service-slugs.ts`.
- **FAQs** live in `content/faqs.ts` and also feed the FAQPage structured data. **Reviews** live in `content/reviews.ts`. **Phone, email, areas and socials** live in `content/site.ts`.

### Design tokens

Colours, fonts and shadows are Tailwind theme variables in `app/globals.css` (`bg-brand`, `text-brand-ink`, `bg-panel`, `text-muted-dark`, …). Use `text-brand-ink` (`#B35F00`) for orange text on white or cream. `brand` (`#F7931E`) is for fills and for text on dark backgrounds only.

## Adding the Alfabet font

Headings are designed in **Alfabet**, a licensed font the client must supply. Until it is added, headings fall back to Public Sans 800. To add it:

1. Put the files in `app/fonts/`, e.g. `Alfabet-Bold.woff2` and `Alfabet-ExtraBold.woff2`.
2. In `app/layout.tsx`:

   ```tsx
   import localFont from "next/font/local";

   const alfabet = localFont({
     src: [
       { path: "./fonts/Alfabet-Bold.woff2", weight: "700" },
       { path: "./fonts/Alfabet-ExtraBold.woff2", weight: "800" },
     ],
     variable: "--font-alfabet",
     display: "swap",
   });
   // <html className={`${publicSans.variable} ${alfabet.variable}`}>
   ```

`--font-display` in `globals.css` already reads `--font-alfabet`, so nothing else needs to change.

## SEO notes

- URLs match the old WordPress site, including trailing slashes, so existing rankings carry over with no redirects. `/pricing/` (empty on the old site) is intentionally dropped. `/faq/`, `/faqs/` and `/services/*` redirect as a safety net. See `docs/seo-audit.md` for the full URL map and audit.
- `/thanks/` is `noindex`. Every host other than `torbaysweeps.co.uk` (Vercel previews, `*.vercel.app`) sends `X-Robots-Tag: noindex`.
- Titles and meta descriptions are ported from the live site.
- Structured data covers `HomeAndConstructionBusiness` (site-wide), `Service` and `BreadcrumbList` (service pages), and `FAQPage` (`/information/`).
- With Cache Components, a page that calls `notFound()` has already started streaming, so it would return a 200. `proxy.ts` checks top-level paths first so unknown URLs get a true 404.

## Form protection

- The **honeypot** is a hidden `company` field. Submissions that fill it get a fake success and are dropped.
- The **rate limit** is 5 submissions per IP per 10 minutes, held in memory per server instance. On Vercel each warm function keeps its own count, which is enough to stop bursts. For a strict global limit, swap `lib/rate-limit.ts` for Upstash Redis or similar.
