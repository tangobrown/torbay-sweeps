import Image from "next/image";
import { notFound } from "next/navigation";

import { Accordion } from "@/components/Accordion";
import { ArrowButton } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PhotoStrip } from "@/components/PhotoStrip";
import { QuoteSection } from "@/components/QuoteSection";
import { Testimonials } from "@/components/Testimonials";
import { CheckList, Container, FrequencyTable } from "@/components/ui";
import { getService, serviceHref, services, type BandColumn, type Service } from "@/content/services";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ ...s.meta, path: serviceHref(s.slug) });
}

export default async function ServicePage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  return (
    <>
      <PageHero
        breadcrumb={s.title}
        title={s.title}
        intro={s.intro}
        introStrong={s.introStrong}
        image={s.hero.src}
        imageAlt={s.hero.alt}
        cta="Free quote"
        minHeight="md:min-h-[480px]"
      />
      {s.feature && <Feature feature={s.feature} />}
      {s.band && <Band band={s.band} />}
      {s.accordion && <StepsAccordion accordion={s.accordion} />}
      <div className={s.band?.tone === "white" && !s.accordion && !s.feature ? "" : "pt-[72px] md:pt-[100px]"}>
        <PhotoStrip photos={s.photos} />
      </div>
      <QuoteSection defaultService={s.formLabel} />
      <Testimonials />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.meta.description,
          url: `${site.url}${serviceHref(s.slug)}`,
          areaServed: site.areas,
          provider: { "@id": `${site.url}/#business` },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: s.title, item: `${site.url}${serviceHref(s.slug)}` },
          ],
        }}
      />
    </>
  );
}

const bodyText = "text-[17px] leading-[1.7] font-light text-ink-3";
const h2Cls = "font-heading text-[clamp(30px,3.8vw,46px)] leading-[1.1]";

function Feature({ feature }: { feature: NonNullable<Service["feature"]> }) {
  return (
    <section className="bg-white">
      <Container className="grid grid-cols-1 items-center gap-12 py-[72px] md:grid-cols-2 md:gap-16 md:py-[100px]">
        <div className="flex flex-col gap-[22px]">
          <h2 className={h2Cls}>{feature.heading}</h2>
          {feature.paras.map((p) => (
            <p key={p} className={bodyText}>
              {p}
            </p>
          ))}
          <ArrowButton href="#contact" className="self-start">
            Contact us
          </ArrowButton>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
          <Image
            src={feature.image.src}
            alt={feature.image.alt}
            fill
            placeholder="blur"
            sizes="(min-width: 768px) 600px, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}

function Band({ band }: { band: NonNullable<Service["band"]> }) {
  return (
    <section className={band.tone === "cream" ? "bg-cream" : "bg-white"}>
      <Container className="flex flex-col gap-10 py-[72px] md:gap-12 md:py-[100px]">
        {band.title && <h2 className={h2Cls}>{band.title}</h2>}
        {band.statement && (
          <p className="max-w-[1000px] text-[clamp(20px,2.2vw,26px)] leading-[1.5] font-semibold tracking-[-0.01em]">
            {band.statement}
          </p>
        )}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] items-start gap-x-16 gap-y-12">
          {band.cols.map((c, i) => (
            <BandCol key={i} col={c} tone={band.tone} headingLevel={band.title ? "h3" : "h2"} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function BandCol({ col, tone, headingLevel }: { col: BandColumn; tone: "cream" | "white"; headingLevel: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <div className="flex min-w-0 flex-col gap-5">
      {col.heading && <Heading className="font-heading text-[clamp(26px,3vw,36px)] leading-[1.15]">{col.heading}</Heading>}
      {col.sub && <h3 className="font-heading text-[22px] tracking-[-0.01em]">{col.sub}</h3>}
      {col.lead && <p className="text-[17px] leading-[1.7] font-semibold">{col.lead}</p>}
      {col.paras?.map((p) => (
        <p key={p} className={bodyText}>
          {p}
        </p>
      ))}
      {col.rows && <FrequencyTable rows={col.rows} tone={tone === "cream" ? "warm" : "cool"} />}
      {col.checks && <CheckList items={col.checks} />}
      {col.cta && (
        <ArrowButton href="#contact" className="self-start">
          Get in touch
        </ArrowButton>
      )}
    </div>
  );
}

function StepsAccordion({ accordion }: { accordion: NonNullable<Service["accordion"]> }) {
  const para = "text-base leading-[1.7] font-light text-ink-3";
  return (
    <section className="bg-white">
      <Container className="grid grid-cols-1 items-start gap-12 pt-[72px] md:grid-cols-2 md:gap-16 md:pt-[100px]">
        <div className="flex flex-col gap-5">
          <h2 className={h2Cls}>{accordion.heading}</h2>
          {accordion.intro && <p className={bodyText}>{accordion.intro}</p>}
          <div className="mt-2">
            <Accordion
              items={accordion.items.map((it) => ({
                title: it.q,
                content: (
                  <>
                    {it.paras.map((p) => (
                      <p key={p} className={para}>
                        {p}
                      </p>
                    ))}
                    {it.bullets && (
                      <ul className="flex flex-col gap-2.5">
                        {it.bullets.map((b) => (
                          <li key={b} className="flex gap-3 text-base leading-[1.6] text-ink-2">
                            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                    {it.outro?.map((p) => (
                      <p key={p} className={para}>
                        {p}
                      </p>
                    ))}
                  </>
                ),
              }))}
            />
          </div>
        </div>
        <div className="relative aspect-square overflow-hidden rounded-[20px] lg:sticky lg:top-[110px]">
          <Image
            src={accordion.image.src}
            alt={accordion.image.alt}
            fill
            placeholder="blur"
            sizes="(min-width: 768px) 600px, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
