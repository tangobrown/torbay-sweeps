import { Check } from "lucide-react";

import { ArrowButton } from "@/components/Button";
import { Container } from "@/components/ui";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Thanks | Torbay Sweeps",
  description: "Thanks for getting in touch with Torbay Sweeps. We’ll review your details and be in touch shortly.",
  path: "/thanks/",
  noindex: true,
});

export default function ThanksPage() {
  return (
    <section className="bg-black text-white">
      <Container className="flex min-h-[64vh] flex-col items-start justify-center gap-6 py-24">
        <span className="grid size-14 place-items-center rounded-full bg-brand text-[#111]" aria-hidden>
          <Check className="size-7" strokeWidth={3} />
        </span>
        <h1 className="font-heading text-[clamp(38px,5.6vw,68px)] leading-[1.05]">Thank you!</h1>
        <p className="max-w-[560px] text-[clamp(16px,1.6vw,19px)] leading-[1.6] font-light text-muted-dark">
          We’ve received your enquiry. Pete will review your details and be in touch, usually within one working day.
          Need us sooner? Call{" "}
          <a href={site.phoneHref} className="font-semibold whitespace-nowrap text-brand underline underline-offset-2 hover:text-brand-hover">
            {site.phone}
          </a>
          .
        </p>
        <div className="flex flex-wrap gap-3">
          <ArrowButton href="/">Back to homepage</ArrowButton>
          <ArrowButton href="/#services" variant="secondary">
            Our services
          </ArrowButton>
        </div>
      </Container>
    </section>
  );
}
