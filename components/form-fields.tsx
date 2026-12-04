import { ArrowRight, LoaderCircle } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export type Tone = "dark" | "light";

const control: Record<Tone, string> = {
  dark: "border-line-dark-2 bg-black-2 text-white placeholder:text-[#6f6f6f] aria-invalid:border-error-dark",
  light: "border-line-warm bg-white text-ink placeholder:text-[#8f8f8f] aria-invalid:border-error",
};

export const controlCls = (tone: Tone) =>
  `w-full rounded-[10px] border px-4 py-3.5 text-[15px] outline-none transition-colors focus:border-brand focus-visible:outline-none ${control[tone]}`;

export function Field({
  id,
  label,
  required,
  error,
  tone,
  className = "",
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  tone: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex min-w-0 flex-col gap-2 ${className}`}>
      <label
        htmlFor={id}
        className={`text-[13px] ${tone === "dark" ? "text-[#bdbdbd]" : "font-medium text-ink-2"}`}
      >
        {label}
        {required && (
          <span className="text-brand" aria-hidden>
            {" "}*
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className={`text-[13px] ${tone === "dark" ? "text-error-dark" : "text-error"}`}>
          {error}
        </p>
      )}
    </div>
  );
}

export function SelectChevron({ tone }: { tone: Tone }) {
  return (
    <svg
      className={`pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 ${tone === "dark" ? "text-[#bdbdbd]" : "text-ink-4"}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function SubmitButton({ submitting, children, ...props }: ComponentProps<"button"> & { submitting: boolean }) {
  return (
    <button
      type="submit"
      disabled={submitting}
      aria-disabled={submitting}
      className="col-span-full flex items-center justify-center gap-3 rounded-full bg-brand p-4 text-base font-semibold text-[#111] transition-colors hover:bg-brand-hover disabled:cursor-wait disabled:opacity-80"
      {...props}
    >
      {submitting ? (
        <>
          <LoaderCircle className="size-[18px] animate-spin" aria-hidden />
          Sending…
        </>
      ) : (
        <>
          {children}
          <ArrowRight className="size-4" strokeWidth={2.4} aria-hidden />
        </>
      )}
    </button>
  );
}

/** Hidden from people and screen readers; bots tend to fill it in. */
export function Honeypot(props: ComponentProps<"input">) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Company
        <input type="text" tabIndex={-1} autoComplete="off" {...props} />
      </label>
    </div>
  );
}
