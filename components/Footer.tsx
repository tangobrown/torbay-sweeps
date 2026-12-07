import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";

import hetas from "@/assets/images/hetas-logo.jpg";
import { site } from "@/content/site";

async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkCls = "text-soft-dark transition-colors hover:text-brand";

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-16 px-6 pt-[72px] pb-10 md:pt-[88px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-2">
            <div className="flex h-16 w-[140px] items-center justify-center overflow-hidden rounded-lg bg-white p-2">
              <Image src={hetas} alt="HETAS registered installer" className="h-full w-auto" sizes="140px" />
            </div>
            <p className="max-w-[380px] text-lg leading-normal font-medium">
              A fully insured business and HETAS approved installer.
            </p>
            <Link
              href="/contact/"
              className="self-start rounded-full bg-brand px-[22px] py-3 text-sm font-semibold text-[#111] transition-colors hover:bg-brand-hover"
            >
              Contact us
            </Link>
          </div>
          <nav aria-labelledby="footer-info" className="flex flex-col gap-3.5 text-[15px]">
            <h2 id="footer-info" className="text-[13px] font-medium tracking-[.14em] text-faint-dark uppercase">
              Information
            </h2>
            <ul className="flex flex-col gap-3.5">
              <li><Link className={linkCls} href="/about/">About us</Link></li>
              <li><Link className={linkCls} href="/#services">Services</Link></li>
              <li><Link className={linkCls} href="/information/">FAQs</Link></li>
              <li><Link className={linkCls} href="/quote/">Free quote</Link></li>
              <li><Link className={linkCls} href="/privacy-policy/">Privacy policy</Link></li>
            </ul>
          </nav>
          <div className="flex flex-col gap-3.5 text-[15px]">
            <h2 className="text-[13px] font-medium tracking-[.14em] text-faint-dark uppercase">Get in touch</h2>
            <ul className="flex flex-col gap-3.5">
              <li><a className={linkCls} href={site.phoneHref}>{site.phone}</a></li>
              <li><a className={`${linkCls} break-words`} href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a className={linkCls} href={site.socials.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><a className={linkCls} href={site.socials.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            </ul>
            <p className="leading-relaxed text-faint-dark">{site.areas.join(" · ")}</p>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-[#222] pt-7 text-[13px] text-faint-dark">
          <span>© <Year /> Torbay Sweeps</span>
          <span>
            Website built by{" "}
            <a href={site.credit.url} className="text-soft-dark underline hover:text-brand">
              {site.credit.name}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
