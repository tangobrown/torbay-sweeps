import heroImage from "@/assets/images/rooftops-chimneys.jpg";
import { PageHero } from "@/components/PageHero";
import { QuoteSection } from "@/components/QuoteSection";
import { Testimonials } from "@/components/Testimonials";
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
      <QuoteSection />
      <Testimonials />
    </>
  );
}
