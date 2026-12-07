import heroImage from "@/assets/images/rooftops-chimneys.jpg";
import { PageHero } from "@/components/PageHero";
import { QuoteSection } from "@/components/QuoteSection";
import { Testimonials } from "@/components/Testimonials";
import { Container, Eyebrow } from "@/components/ui";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Free Quote | Torbay Sweeps | Your local Chimney Sweep",
  description:
    "Get a free quote online for your next sweep. Please fill in the details below and we’ll be in touch with an obligation free quote as soon as possible.",
  path: "/quote/",
});

export default function QuotePage() {
  return (
    <>
      <PageHero
        title="Free quote"
        intro="Please fill in the details below and we’ll be in touch with an obligation-free quote as soon as possible."
        image={heroImage}
        imageAlt="Row of rooftops and chimney stacks in Torbay"
        cta="Request a quote"
      />
      <section aria-labelledby="next-steps-title" className="bg-white">
        <Container className="grid grid-cols-1 gap-6 py-[72px] md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-16 md:py-[100px]">
          <div className="flex flex-col gap-3.5">
            <Eyebrow>Simple and obligation-free</Eyebrow>
            <h2 id="next-steps-title" className="font-heading text-[clamp(30px,3.8vw,46px)] leading-[1.1]">
              What happens next
            </h2>
          </div>
          <div className="flex flex-col gap-5 text-[17px] leading-[1.7] font-light text-ink-3">
            <p>
              Once you’ve sent your details, Pete will give you a call, usually within one working day. He’ll ask a
              few questions about your chimney, stove or fire, talk you through what’s involved and give you a clear,
              no-obligation quote.
            </p>
            <p>
              If you’re happy to go ahead, we’ll book a visit at a time that suits you. We work cleanly and leave your
              room as we found it, and every sweep comes with a certificate for your records and your home insurer.
              Prefer to talk now? Call{" "}
              <a
                href={site.phoneHref}
                className="font-semibold whitespace-nowrap text-brand-ink underline underline-offset-[3px] hover:text-ink"
              >
                {site.phone}
              </a>
              .
            </p>
          </div>
        </Container>
      </section>
      <QuoteSection />
      <Testimonials />
    </>
  );
}
