import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import cctvCamera from "@/assets/images/cctv-camera-stove.jpg";
import hetas from "@/assets/images/hetas-logo.jpg";
import heroImage from "@/assets/images/install-wide.jpg";
import rooftops from "@/assets/images/rooftops-cutout.png";
import van from "@/assets/images/torbay-sweeps-van.jpg";
import { ArrowButton } from "@/components/Button";
import { Marquee } from "@/components/Marquee";
import { QuoteSection } from "@/components/QuoteSection";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ServicesCarousel } from "@/components/ServicesCarousel";
import { Testimonials } from "@/components/Testimonials";
import { Container, Eyebrow } from "@/components/ui";
import { services, serviceHref } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Torbay Sweeps - Chimney Sweeping & Stove Installations in Torbay",
  description:
    "At Torbay sweeps, we pride ourselves on offering quality chimney sweeping services to Brixham, Paignton, Torquay, South Hams, and surrounding areas.",
  path: "/",
});

const trust = [
  "HETAS registered installer",
  "CCTV flue inspections",
  "Sweep certificates issued",
  "Clean, mess-free service",
];

const aboutCards = [
  {
    title: "Industry knowledge",
    body: "Years of experience in the trade means we understand the importance of keeping your home safe.",
    image: van,
    alt: "Pete in the Torbay Sweeps van",
    contain: false,
  },
  {
    title: "HETAS approved",
    body: "A HETAS approved installer and chimney sweep, offering a range of services to a variety of properties.",
    image: hetas,
    alt: "HETAS registered installer logo",
    contain: true,
  },
  {
    title: "Modern equipment",
    body: "We use the latest tools and camera inspections to ensure an efficient service and the best possible clean.",
    image: cctvCamera,
    alt: "CCTV chimney inspection camera set up beside a stove",
    contain: false,
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-[#111] md:min-h-[680px]">
        <Image
          src={heroImage}
          alt=""
          fill
          preload
          sizes="100vw"
          placeholder="blur"
          className="-z-10 object-cover"
        />
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,8,8,.88)_0%,rgba(8,8,8,.65)_50%,rgba(8,8,8,.3)_100%)]"
          aria-hidden
        />
        <Container className="py-20 md:py-24">
          <div className="flex max-w-[720px] flex-col gap-7">
            <h1 className="font-heading text-[clamp(40px,6vw,72px)] leading-[1.04] text-white">
              Chimney Sweeping &amp; Stove Installations
            </h1>
            <p className="max-w-[580px] text-[clamp(16px,1.6vw,19px)] leading-[1.6] font-light text-soft-dark">
              Expert chimney sweeping and maintenance across Brixham, Paignton, Torquay, the South Hams and surrounding
              areas.
            </p>
            <div className="flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
              <ArrowButton href="#contact" className="justify-between min-[420px]:justify-start">
                Get a free quote
              </ArrowButton>
              <ArrowButton href="#services" variant="secondary" className="justify-between min-[420px]:justify-start">
                Our services
              </ArrowButton>
            </div>
          </div>
        </Container>
      </section>

      {/* Trust strip */}
      <section aria-label="Why choose us" className="bg-black-2">
        <Container>
          <ul className="grid grid-cols-1 gap-x-4 gap-y-3.5 py-6 text-base font-semibold text-white min-[480px]:grid-cols-2 lg:grid-cols-4">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-3">
                <Check className="size-5 shrink-0 text-brand" strokeWidth={3} aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Services */}
      <section id="services" aria-labelledby="services-title" className="overflow-hidden bg-white">
        <Container className="py-[72px] md:py-[110px]">
          <ServicesCarousel
            heading={
              <div className="flex max-w-[560px] flex-col gap-3.5">
                <Eyebrow>What we do</Eyebrow>
                <h2 id="services-title" className="font-heading text-[clamp(32px,4vw,48px)] leading-[1.1]">
                  Our services
                </h2>
              </div>
            }
          >
            {services.map((s) => (
              <li key={s.slug} className="flex">
                <Link
                  href={serviceHref(s.slug)}
                  className="group relative flex w-full flex-col gap-[18px] rounded-[18px] bg-brand px-7 py-8 text-[#111] transition duration-200 hover:-translate-y-[3px] hover:bg-brand-hover hover:shadow-card focus-visible:outline-ink"
                >
                  <ServiceIcon name={s.card.icon} className="size-11 text-[#111]" />
                  <h3 className="font-heading text-xl tracking-normal">{s.card.title}</h3>
                  <p className="flex-1 text-[15px] leading-[1.6] text-[#111]/80">{s.card.body}</p>
                  <span className="flex items-center gap-2.5 text-sm font-semibold">
                    Learn more
                    <span className="grid size-7 place-items-center rounded-full bg-[#111]" aria-hidden>
                      <ArrowRight
                        className="size-3.5 text-brand transition-transform group-hover:translate-x-0.5"
                        strokeWidth={2.4}
                      />
                    </span>
                    <span className="sr-only">about {s.title.toLowerCase()}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ServicesCarousel>
        </Container>
      </section>

      {/* About teaser */}
      <section id="about" aria-labelledby="about-title" className="bg-black text-white">
        <Container className="flex flex-col gap-14 py-[72px] md:gap-[72px] md:py-[120px]">
          <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-2 md:gap-12">
            <h2 id="about-title" className="font-heading text-[clamp(32px,4.2vw,52px)] leading-[1.1]">
              We pride ourselves on offering quality chimney sweeping services.
            </h2>
            <p className="max-w-[500px] text-[17px] leading-[1.7] font-light text-muted-dark">
              A local, family-run business keeping homes across Torbay and the South Hams warm and safe — with honest
              advice and tidy workmanship on every visit.
            </p>
          </div>
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {aboutCards.map((c) => (
              <li key={c.title} className="flex flex-col gap-5 rounded-[18px] border border-panel-border bg-panel p-6 sm:p-8">
                <div className={`relative h-[180px] overflow-hidden rounded-xl ${c.contain ? "bg-white" : ""}`}>
                  <Image
                    src={c.image}
                    alt={c.alt}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                    className={c.contain ? "object-contain p-6" : "object-cover"}
                  />
                </div>
                <h3 className="font-heading text-xl tracking-normal">{c.title}</h3>
                <p className="text-[15px] leading-[1.65] font-light text-muted-dark">{c.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Marquee */}
      <section className="relative isolate h-[360px] overflow-hidden bg-[linear-gradient(180deg,#7fb0e6_0%,#a9cbef_60%,#cfe2f6_100%)] md:h-[560px]">
        <Image
          src={rooftops}
          alt="Row of terraced rooftops and chimney stacks against a blue sky"
          fill
          sizes="100vw"
          className="-z-10 object-cover object-bottom"
        />
        <div className="pointer-events-none absolute inset-x-0 top-10 md:top-16">
          <Marquee />
        </div>
      </section>

      <QuoteSection />
      <Testimonials />
    </>
  );
}
