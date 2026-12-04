import Link from "next/link";

import { QuoteSection } from "@/components/QuoteSection";
import { Container } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy | Torbay Sweeps",
  description: "How Torbay Sweeps collects, uses and protects the personal information you share through this website.",
  path: "/privacy-policy/",
});

const sections: { h: string; p: string }[] = [
  {
    h: "Information collection and use",
    p: "While using our Site, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you. Personally identifiable information may include, but is not limited to your name, email, contact phone number and address.",
  },
  {
    h: "Log data",
    p: "Like many site operators, we collect information that your browser sends whenever you visit our Site (“Log Data”). This Log Data may include information such as your computer’s Internet Protocol (“IP”) address, browser type, browser version, the pages of our Site that you visit, the time and date of your visit, the time spent on those pages and other statistics. In addition, we may use third party services such as Google Analytics that collect, monitor and analyse this.",
  },
  {
    h: "Communications",
    p: "We may use your Personal Information to contact you with newsletters, marketing or promotional materials and other information that keep you up-to-date with our latest offers, services and news.",
  },
  {
    h: "Cookies",
    p: "Cookies are files with small amount of data, which may include an anonymous unique identifier. Cookies are sent to your browser from a web site and stored on your computer’s hard drive. Like many sites, we may use “cookies” to collect information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Site.",
  },
  {
    h: "Security",
    p: "The security of your Personal Information is important to us, but remember that no method of transmission over the Internet, or method of electronic storage, is 100% secure. While we strive to use commercially acceptable means to protect your Personal Information, we cannot guarantee its absolute security.",
  },
  {
    h: "Changes to this Privacy Policy",
    p: "This Privacy Policy is effective as of 20 January 2024 and will remain in effect except with respect to any changes in its provisions in the future, which will be in effect immediately after being posted on this page. We reserve the right to update or change our Privacy Policy at any time and you should check this Privacy Policy periodically. Your continued use of the Service after we post any modifications to the Privacy Policy on this page will constitute your acknowledgment of the modifications and your consent to abide and be bound by the modified Privacy Policy. If we make any material changes to this Privacy Policy, we will notify you either through the email address you have provided us, or by placing a prominent notice on our website.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-black text-white">
        <Container className="flex flex-col gap-4 pt-[72px] pb-14 md:pt-[100px] md:pb-20">
          <h1 className="font-heading text-[clamp(38px,5.6vw,68px)] leading-[1.05]">Privacy policy</h1>
          <p className="text-[15px] text-muted-dark">Last updated: January 2024</p>
        </Container>
      </section>
      <section className="bg-white">
        <Container className="py-[72px] md:py-[100px]">
          <div className="flex max-w-[760px] flex-col gap-10">
            <p className="text-[17px] leading-[1.7] font-light text-ink-3">
              Torbay Sweeps (“us”, “we”, or “our”) operates https://torbaysweeps.co.uk (the “Site”). This page informs
              you of our policies regarding the collection, use and disclosure of Personal Information we receive from
              users of the Site. We use your Personal Information only for providing and improving the Site. By using the
              Site, you agree to the collection and use of information in accordance with this policy.
            </p>
            {sections.map((s) => (
              <div key={s.h} className="flex flex-col gap-3">
                <h2 className="font-heading text-[clamp(22px,2.4vw,28px)] leading-[1.2]">{s.h}</h2>
                <p className="text-[17px] leading-[1.7] font-light text-ink-3">{s.p}</p>
              </div>
            ))}
            <div className="flex flex-col gap-3">
              <h2 className="font-heading text-[clamp(22px,2.4vw,28px)] leading-[1.2]">Contact us</h2>
              <p className="text-[17px] leading-[1.7] font-light text-ink-3">
                If you have any questions about this Privacy Policy, please{" "}
                <Link href="/contact/" className="font-medium text-brand-ink underline underline-offset-[3px] hover:text-ink">
                  contact us
                </Link>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
      <QuoteSection />
    </>
  );
}
