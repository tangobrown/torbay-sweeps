import { Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { ContactForm } from "@/components/ContactForm";
import { Testimonials } from "@/components/Testimonials";
import { Chip } from "@/components/ui";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Torbay Sweeps | Your Local Chimney Sweep | Torbay Based",
  description:
    "Contact Torbay Sweeps. Torbay Sweeps primarily covers Brixham, Paignton, Torquay, South Hams, and surrounding areas. Get in touch with us now.",
  path: "/contact/",
});

function ContactCard({ href, icon, label, children }: { href: string; icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="flex items-center gap-[18px] rounded-2xl border border-panel-border bg-panel p-5 text-white transition-colors hover:border-brand sm:p-6"
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand text-[#111]" aria-hidden>
        {icon}
      </span>
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-[13px] text-muted-dark">{label}</span>
        <span className="text-[17px] font-semibold">{children}</span>
      </span>
    </a>
  );
}

export default function ContactPage() {
  const [user, domain] = site.email.split("@");
  return (
    <>
      <section className="bg-black text-white">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-start gap-12 px-6 pt-[72px] pb-20 md:gap-16 md:pt-[100px] md:pb-[110px]">
          <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-6">
            <h1 className="font-heading text-[clamp(38px,5.6vw,68px)] leading-[1.05]">Get in touch</h1>
            <p className="max-w-[480px] text-[clamp(16px,1.6vw,19px)] leading-[1.6] font-light text-[#bdbdbd]">
              Torbay Sweeps primarily covers Brixham, Paignton, Torquay, South Hams, and surrounding areas.
            </p>
            <ul className="flex flex-wrap gap-2" aria-label="Areas we cover">
              {site.areas.map((a) => (
                <Chip key={a}>{a}</Chip>
              ))}
            </ul>
            <div className="mt-3 flex flex-col gap-3">
              <ContactCard href={site.phoneHref} icon={<Phone className="size-5" />} label="Call or text">
                {site.phone}
              </ContactCard>
              <ContactCard href={`mailto:${site.email}`} icon={<Mail className="size-5" />} label="Email">
                {user}@<wbr />
                {domain}
              </ContactCard>
            </div>
          </div>
          <div id="contact" className="min-w-0 flex-[1.3_1_420px]">
            <ContactForm />
          </div>
        </div>
      </section>
      <Testimonials />
    </>
  );
}
