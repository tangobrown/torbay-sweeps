"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import cowls from "@/assets/images/cowls-bird-guards.jpg";
import { reviews } from "@/content/reviews";

import { Stars } from "./ui";

const INTERVAL = 7000;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia(reducedMotionQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [hoverOrFocus, setHoverOrFocus] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
  const touchX = useRef<number | null>(null);

  const paused = hoverOrFocus || userPaused || reducedMotion;
  const go = (n: number) => setIndex((n + reviews.length) % reviews.length);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % reviews.length), INTERVAL);
    return () => clearTimeout(t);
  }, [paused, index]);

  const review = reviews[index]!;
  const ctrl =
    "grid size-12 place-items-center rounded-full border border-white/35 bg-white/[.06] text-white transition-colors hover:border-brand";

  return (
    <section
      aria-roledescription="carousel"
      aria-labelledby="reviews-title"
      className="relative isolate overflow-hidden bg-[#111] text-white"
      onMouseEnter={() => setHoverOrFocus(true)}
      onMouseLeave={() => setHoverOrFocus(false)}
      onFocus={() => setHoverOrFocus(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHoverOrFocus(false);
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const start = touchX.current;
        const end = e.changedTouches[0]?.clientX;
        touchX.current = null;
        if (start == null || end == null) return;
        const dx = end - start;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      <Image
        src={cowls}
        alt=""
        fill
        sizes="100vw"
        quality={40}
        className="-z-10 scale-110 object-cover blur-[10px]"
      />
      <div className="absolute inset-0 -z-10 bg-[rgba(8,8,8,.62)]" aria-hidden />
      <div className="mx-auto flex max-w-[880px] flex-col items-center gap-8 px-6 py-[72px] text-center md:py-[120px]">
        <h2 id="reviews-title" className="eyebrow text-brand">
          What our customers say
        </h2>
        <Stars />
        <figure
          key={index}
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${reviews.length}`}
          className="flex animate-[fade-in_.4s_ease-out] flex-col gap-8"
        >
          <blockquote className="min-h-[4.5em] text-[clamp(20px,2.4vw,28px)] leading-[1.5] font-normal tracking-[-0.01em] text-balance">
            <p>“{review.quote}”</p>
          </blockquote>
          <figcaption className="flex flex-col gap-1">
            <span className="text-base font-semibold">{review.name}</span>
            <span className="text-sm text-soft-dark-2">{review.place}</span>
          </figcaption>
        </figure>
        <div className="flex items-center gap-5">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous review" className={ctrl}>
            <ArrowLeft className="size-4" strokeWidth={2.2} aria-hidden />
          </button>
          <div className="flex">
            {reviews.map((r, k) => (
              <button
                key={r.name}
                type="button"
                onClick={() => go(k)}
                aria-label={`Show review ${k + 1}: ${r.name}`}
                aria-current={k === index ? "true" : undefined}
                className="group grid h-6 min-w-6 place-items-center"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-[250ms] ${
                    k === index ? "w-7 bg-brand" : "w-2 bg-[#d8d4ce] group-hover:bg-white"
                  }`}
                />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next review" className={ctrl}>
            <ArrowRight className="size-4" strokeWidth={2.2} aria-hidden />
          </button>
        </div>
        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            className="-mt-3 flex items-center gap-2 text-[13px] text-soft-dark-2 hover:text-white"
          >
            {userPaused ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
            {userPaused ? "Play reviews" : "Pause reviews"}
          </button>
        )}
      </div>
      <p className="sr-only" aria-live={paused ? "polite" : "off"} aria-atomic>
        Review {index + 1} of {reviews.length}
      </p>
    </section>
  );
}
