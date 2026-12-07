import heroImage from "@/assets/images/chimney-cowl.jpg";
import { Accordion } from "@/components/Accordion";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { QuoteSection } from "@/components/QuoteSection";
import { Testimonials } from "@/components/Testimonials";
import { Container, Eyebrow, FrequencyTable } from "@/components/ui";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Chimney Sweeping FAQ's | By Torbay Sweeps - Your Local Experts",
  description:
    "Chimney Sweeping FAQ's - We’ve collated information to help make informed decisions when it comes to keeping your chimney well maintained.",
  path: "/information/",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="Frequently asked questions"
        intro="We’ve collated information to help you make informed decisions when it comes to keeping your chimney well maintained."
        image={heroImage}
        imageAlt="Chimney pot with a cowl on a Torbay rooftop"
      />

      <section className="bg-white">
        <Container className="flex flex-wrap items-start gap-12 py-[72px] md:gap-16 md:py-[100px]">
          <div className="flex flex-[1_1_300px] flex-col gap-5">
            <Eyebrow>Good to know</Eyebrow>
            <h2 className="font-heading text-[clamp(30px,3.8vw,46px)] leading-[1.1]">Keeping your chimney safe</h2>
            <div className="mt-2 flex flex-col gap-3.5 rounded-[18px] bg-cream p-7">
              <h3 className="text-lg font-semibold">Can’t find your answer?</h3>
              <p className="text-[15px] leading-[1.6] font-light text-ink-3">
                Give Pete a call — he’s happy to talk through any questions about your chimney or stove.
              </p>
              <a href={site.phoneHref} className="text-xl font-semibold text-ink hover:text-brand-ink">
                {site.phone}
              </a>
            </div>
          </div>
          <div className="min-w-0 flex-[2_1_520px]">
            <Accordion
              size="lg"
              items={faqs.map((f) => ({
                title: f.q,
                content: (
                  <>
                    {f.paras.map((p) => (
                      <p key={p} className="text-[17px] leading-[1.7] font-light text-ink-3">
                        {p}
                      </p>
                    ))}
                    {f.rows && <FrequencyTable rows={f.rows} tone="cool" />}
                  </>
                ),
              }))}
            />
          </div>
        </Container>
      </section>

      <QuoteSection />
      <Testimonials />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            text: f.q,
            answerCount: 1,
            acceptedAnswer: {
              "@type": "Answer",
              text: [...f.paras, ...(f.rows ?? []).map((r) => `${r.k}: ${r.v}.`)].join(" "),
            },
          })),
        }}
      />
    </>
  );
}
