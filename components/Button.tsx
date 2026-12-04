import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary";

const base =
  "group inline-flex items-center gap-3.5 rounded-full py-2 pr-2 pl-6 text-[15px] font-semibold text-[#111] transition-colors";
const variants: Record<Variant, { pill: string; circle: string; arrow: string }> = {
  primary: { pill: "bg-brand hover:bg-brand-hover", circle: "bg-[#111]", arrow: "text-brand" },
  secondary: { pill: "bg-white hover:bg-[#f0f0f0]", circle: "bg-[#f1f1f1]", arrow: "text-[#111]" },
};

/** Pill with a trailing arrow circle — the site's main call to action. */
export function ArrowButton({
  variant = "primary",
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  const v = variants[variant];
  return (
    <Link className={`${base} ${v.pill} ${className}`} {...props}>
      {children}
      <span className={`grid size-9 shrink-0 place-items-center rounded-full ${v.circle}`} aria-hidden>
        <ArrowRight className={`size-4 transition-transform group-hover:translate-x-0.5 ${v.arrow}`} strokeWidth={2.2} />
      </span>
    </Link>
  );
}
