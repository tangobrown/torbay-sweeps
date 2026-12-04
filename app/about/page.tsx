import Image from "next/image";
import Link from "next/link";
import { Fan } from "lucide-react";

import cowls from "@/assets/images/cowls-bird-guards.jpg";
import pete from "@/assets/images/pete-the-sweep.jpg";
import rooftops from "@/assets/images/rooftops-chimneys.jpg";
import { ArrowButton } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { QuoteSection } from "@/components/QuoteSection";
import { Testimonials } from "@/components/Testimonials";
import { Chip, Container, Eyebrow } from "@/components/ui";
import { serviceHref } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Torbay Sweeps - Learn more about Pete the Sweep now",
  description:
    "Torbay Sweeps offers a range of services to a variety of properties, including public houses, businesses and domestic properties. Meet 'Pete the Sweep' now.",
  path: "/about/",
});

const body = "text-[17px] leading-[1.7] font-light text-ink-3";
const h2 = "font-heading text-[clamp(32px,4vw,48px)] leading-[1.1]";

function ServiceLink({ slug, children }: { slug: string; children: React.ReactNode }) {
  return (
    <Link
      href={serviceHref(slug)}
      className="font-medium text-brand-ink underline decoration-brand underline-offset-[3px] hover:text-ink"
    >
      {children}
    </Link>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About us"
        intro="Torbay Sweeps offers a range of services to a variety of properties, including public houses, businesses and domestic properties."
        image={rooftops}
        imageAlt="Stone chimney stacks on rooftops in Torbay"
      />

      <section className="bg-white">
        <Container className="flex flex-col gap-[72px] py-[72px] md:gap-[110px] md:py-[110px]">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
            <div className="flex flex-col gap-[22px]">
              <Eyebrow>Meet the owner</Eyebrow>
              <h2 className={h2}>‘Pete the Sweep’</h2>
              <p className={body}>
                Owner and chimney sweep Pete is an ex-retained firefighter for Devon and Somerset Fire &amp; Rescue, so
                he understands the importance of keeping your home safe.
              </p>
              <p className={body}>
                Pete is trained to UK industry standards, is a HETAS approved installer and chimney sweep, and is CRB
                checked. As a government approved contractor and fully insured business, a certificate is issued to
                every customer after every sweep.
              </p>
              <p className={body}>He prides himself on a high standard of work, reliability and excellent customer service.</p>
              <ul className="flex flex-wrap gap-2" aria-label="Credentials">
                {["Ex-firefighter", "HETAS approved", "CRB checked", "Fully insured"].map((c) => (
                  <Chip key={c} tone="cream">
                    {c}
                  </Chip>
                ))}
              </ul>
              <ArrowButton href="#contact" className="mt-1.5 self-start">
                Get in touch
              </ArrowButton>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[20px]">
              <Image
                src={pete}
                alt="Pete the Sweep at work by a fireplace"
                fill
                placeholder="blur"
                sizes="(min-width: 768px) 600px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
            <div className="relative order-last aspect-square overflow-hidden rounded-[20px] md:order-first">
              <Image
                src={cowls}
                alt="Chimney pots fitted with cowls and bird guards"
                fill
                placeholder="blur"
                sizes="(min-width: 768px) 600px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-[22px]">
              <Eyebrow>Our work</Eyebrow>
              <h2 className={h2}>What do we do?</h2>
              <p className="text-[17px] leading-[1.8] font-light text-ink-3">
                As well as chimney sweeping, Torbay Sweeps provides a number of other services including{" "}
                <ServiceLink slug="stove-installation">stove installations</ServiceLink>,{" "}
                <ServiceLink slug="cctv-inspections">CCTV inspections</ServiceLink>,{" "}
                <ServiceLink slug="bird-nest-removal">bird nest removal</ServiceLink>,{" "}
                <ServiceLink slug="chimney-pots-cowls-bird-guards">chimney cowl &amp; capping off</ServiceLink>,
                Aga/Rayburn servicing, <ServiceLink slug="stove-servicing">stove inspections &amp; maintenance</ServiceLink>
                , <ServiceLink slug="landlord-safety-inspections-certificates">landlord inspections</ServiceLink> and{" "}
                <ServiceLink slug="biomass-commercial-sweeping">biomass &amp; commercial sweeping</ServiceLink> — all to
                UK industry standards.
              </p>
              <div className="flex gap-[18px] rounded-2xl bg-cream p-6">
                <Fan className="size-10 shrink-0 text-brand-icon" strokeWidth={1.5} aria-hidden />
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-base font-semibold">Rotary power sweeping</h3>
                  <p className="text-[15px] leading-[1.65] font-light text-ink-3">
                    Our main piece of equipment gives a far more effective clean than traditional methods, without
                    putting unnecessary force on brickwork and pointing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <QuoteSection />
      <Testimonials />
    </>
  );
}
