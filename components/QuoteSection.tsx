import { site } from "@/content/site";

import { QuoteForm } from "./QuoteForm";
import { Chip, Container, Eyebrow } from "./ui";

export function QuoteSection({ defaultService }: { defaultService?: string }) {
  return (
    <section id="contact" aria-labelledby="quote-title" className="bg-black text-white">
      <Container className="grid grid-cols-1 items-center gap-12 py-[72px] md:grid-cols-2 md:gap-14 md:py-[100px]">
        <div className="flex flex-col gap-5">
          <Eyebrow tone="dark">No obligation</Eyebrow>
          <h2 id="quote-title" className="font-heading text-[clamp(34px,4.4vw,56px)] leading-[1.05]">
            Get a free quote
          </h2>
          <p className="max-w-[460px] text-[17px] leading-[1.7] font-light text-muted-dark">
            Torbay Sweeps primarily covers Brixham, Paignton, Torquay, the South Hams and surrounding areas.
          </p>
          <ul className="flex flex-wrap gap-2" aria-label="Areas we cover">
            {site.areas.map((a) => (
              <Chip key={a}>{a}</Chip>
            ))}
          </ul>
        </div>
        <QuoteForm defaultService={defaultService} />
      </Container>
    </section>
  );
}
