"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Native scroll-snap carousel. Touch, trackpad and keyboard scrolling come for free;
 * the arrow buttons step one card at a time and disable at either end.
 */
export function ServicesCarousel({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 20;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: reduce ? "auto" : "smooth" });
  };

  const btn =
    "grid size-[52px] place-items-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex flex-col gap-10 md:gap-14">
      <div className="flex flex-wrap items-end justify-between gap-6">
        {heading}
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={atStart}
            aria-label="Previous services"
            aria-controls="services-track"
            className={`${btn} border border-[#e0e0e0] bg-white enabled:hover:border-brand`}
          >
            <ArrowLeft className="size-[18px] text-ink" strokeWidth={2.2} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={atEnd}
            aria-label="Next services"
            aria-controls="services-track"
            className={`${btn} bg-brand enabled:hover:bg-brand-hover`}
          >
            <ArrowRight className="size-[18px] text-[#111]" strokeWidth={2.2} aria-hidden />
          </button>
        </div>
      </div>
      <ul
        id="services-track"
        ref={trackRef}
        className="no-scrollbar -mx-0.5 -my-1.5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-0.5 pt-1.5 pb-6 [&>li]:shrink-0 [&>li]:grow-0 [&>li]:basis-[86%] [&>li]:snap-start min-[481px]:[&>li]:basis-[calc((100%-20px)/2)] min-[769px]:[&>li]:basis-[calc((100%-40px)/3)] min-[1101px]:[&>li]:basis-[max(240px,calc((100%-60px)/4))]"
      >
        {children}
      </ul>
    </div>
  );
}
