import { ArrowDown } from "lucide-react";

/** Circular "Scroll down" badge whose text ring rotates slowly. Links to the next section. */
export function ScrollDownBadge({ href, className = "" }: { href: string; className?: string }) {
  return (
    <a
      href={href}
      aria-label="Scroll down to our services"
      className={`group grid size-24 place-items-center rounded-full text-white md:size-[120px] ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 size-full animate-[spin_16s_linear_infinite] motion-reduce:animate-none"
        aria-hidden
      >
        <defs>
          <path id="scroll-badge-ring" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className="fill-current text-[12.5px] font-medium tracking-[.2em] uppercase">
          <textPath href="#scroll-badge-ring" textLength="285" lengthAdjust="spacing">
            Scroll down · Scroll down ·
          </textPath>
        </text>
      </svg>
      <span className="grid size-11 place-items-center rounded-full border border-white/35 bg-white/[.06] transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-[#111] md:size-12">
        <ArrowDown className="size-5 transition-transform group-hover:translate-y-0.5" strokeWidth={2} aria-hidden />
      </span>
    </a>
  );
}
