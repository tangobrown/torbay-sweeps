"use client";

import { useId, useState, type ReactNode } from "react";

export type AccordionEntry = { title: string; content: ReactNode };

/** One item open at a time; the first is open by default. Height animates via a grid-rows transition. */
export function Accordion({
  items,
  size = "md",
  defaultOpen = 0,
}: {
  items: AccordionEntry[];
  size?: "md" | "lg";
  defaultOpen?: number;
}) {
  const uid = useId();
  const [openIndex, setOpenIndex] = useState(defaultOpen);
  const lg = size === "lg";

  return (
    <div className="flex flex-col border-t border-line">
      {items.map((item, i) => {
        const open = openIndex === i;
        const btnId = `${uid}-btn-${i}`;
        const panelId = `${uid}-panel-${i}`;
        return (
          <div key={item.title} className="border-b border-line">
            <h3 className="m-0">
              <button
                id={btnId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? -1 : i)}
                className={`flex w-full items-center justify-between gap-4 text-left font-sans font-semibold transition-colors ${
                  lg ? "py-[26px] text-[clamp(18px,2vw,20px)]" : "py-[22px] text-[clamp(17px,1.8vw,19px)]"
                } ${open ? "text-brand-ink" : "text-ink hover:text-brand-ink"}`}
              >
                <span>{item.title}</span>
                <span
                  className={`grid shrink-0 place-items-center rounded-full border-[1.5px] border-current text-lg leading-none ${lg ? "size-[34px]" : "size-8"}`}
                  aria-hidden
                >
                  {open ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              inert={!open}
              className={`grid transition-[grid-template-rows] duration-200 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <div className={`flex flex-col gap-3.5 ${lg ? "pr-0 pb-7 sm:pr-14" : "pr-0 pb-6 sm:pr-12"}`}>{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
