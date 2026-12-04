import { Check } from "lucide-react";
import type { ReactNode } from "react";

import type { Check as CheckItem, TableRow } from "@/content/services";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-6 ${className}`}>{children}</div>;
}

export function Eyebrow({ tone = "light", children }: { tone?: "light" | "dark"; children: ReactNode }) {
  return <span className={`eyebrow ${tone === "dark" ? "text-brand" : "text-brand-ink"}`}>{children}</span>;
}

export function Chip({ tone = "dark", children }: { tone?: "dark" | "cream"; children: ReactNode }) {
  return tone === "dark" ? (
    <li className="rounded-full border border-line-dark px-3.5 py-[7px] text-[13px] text-soft-dark">{children}</li>
  ) : (
    <li className="rounded-full bg-cream px-3.5 py-2 text-[13px] font-medium">{children}</li>
  );
}

export function CheckList({ items }: { items: CheckItem[] }) {
  return (
    <ul className="flex flex-col gap-3.5">
      {items.map((k) => (
        <li key={k.b} className="flex items-start gap-3.5 text-base leading-[1.55]">
          <span className="mt-px grid size-[22px] shrink-0 place-items-center rounded-full bg-brand" aria-hidden>
            <Check className="size-3.5 text-[#111]" strokeWidth={3} />
          </span>
          <span>
            <strong className="font-semibold">{k.b}</strong>
            {k.t && <span className="text-ink-2">{k.t}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function FrequencyTable({
  rows,
  caption = "How often to sweep, by fuel",
  tone = "warm",
}: {
  rows: TableRow[];
  caption?: string;
  tone?: "warm" | "cool";
}) {
  const border = tone === "warm" ? "border-line-warm" : "border-line";
  return (
    <table className={`w-full max-w-[520px] border-collapse border-t text-base ${border}`}>
      <caption className="sr-only">{caption}</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">Fuel</th>
          <th scope="col">Sweep</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.k} className={`border-b ${border}`}>
            <th scope="row" className="py-3.5 pr-4 text-left font-semibold">
              {r.k}
            </th>
            <td className="py-3.5 text-right text-ink-3">{r.v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Stars({ className = "" }: { className?: string }) {
  return (
    <div className={`flex gap-1 text-xl tracking-[2px] text-brand ${className}`} role="img" aria-label="5 out of 5 stars">
      ★★★★★
    </div>
  );
}
