import { ArrowButton } from "@/components/Button";
import { Container, Eyebrow } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="bg-black text-white">
      <Container className="flex min-h-[60vh] flex-col justify-center gap-6 py-24">
        <Eyebrow tone="dark">404</Eyebrow>
        <h1 className="font-heading text-[clamp(38px,5.6vw,68px)] leading-[1.05]">Page not found</h1>
        <p className="max-w-[520px] text-[17px] leading-[1.7] font-light text-muted-dark">
          Sorry, we couldn’t find that page. It may have moved when we rebuilt the site.
        </p>
        <div className="flex flex-wrap gap-3">
          <ArrowButton href="/">Back to home</ArrowButton>
          <ArrowButton href="/contact/" variant="secondary">
            Contact us
          </ArrowButton>
        </div>
      </Container>
    </section>
  );
}
