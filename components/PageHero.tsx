import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { ArrowButton } from "./Button";

export function PageHero({
  title,
  intro,
  introStrong,
  image,
  imageAlt = "",
  cta = "Contact us",
  breadcrumb,
  minHeight = "md:min-h-[440px]",
}: {
  title: ReactNode;
  intro: ReactNode;
  introStrong?: ReactNode;
  image: StaticImageData;
  imageAlt?: string;
  cta?: string;
  breadcrumb?: string;
  minHeight?: string;
}) {
  return (
    <section className={`relative isolate flex min-h-[400px] items-end overflow-hidden bg-[#111] ${minHeight}`}>
      <Image
        src={image}
        alt={imageAlt}
        fill
        preload
        sizes="100vw"
        placeholder="blur"
        className="-z-10 object-cover"
      />
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,8,8,.9)_0%,rgba(8,8,8,.65)_55%,rgba(8,8,8,.35)_100%)]"
        aria-hidden
      />
      <div className="mx-auto w-full max-w-[1240px] px-6 pt-24 pb-14 md:pt-[120px] md:pb-20">
        <div className="flex max-w-[760px] flex-col gap-[22px]">
          {breadcrumb && (
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-[13px] text-muted-dark">
                <li>
                  <Link href="/#services" className="hover:text-white">
                    Services
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-brand">
                  {breadcrumb}
                </li>
              </ol>
            </nav>
          )}
          <h1 className="font-heading text-[clamp(38px,5.6vw,68px)] leading-[1.05] text-white">{title}</h1>
          <p className="max-w-[620px] text-[clamp(16px,1.6vw,19px)] leading-[1.6] font-light text-soft-dark">{intro}</p>
          {introStrong && (
            <p className="-mt-2 max-w-[620px] text-[clamp(16px,1.6vw,19px)] leading-[1.6] font-semibold text-white">
              {introStrong}
            </p>
          )}
          <ArrowButton href="#contact" className="self-start">
            {cta}
          </ArrowButton>
        </div>
      </div>
    </section>
  );
}
