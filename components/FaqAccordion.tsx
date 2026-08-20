"use client";

import { useState } from "react";

export interface FaqItem {
  q: string;
  a: string;
}

/** FAQ list where each row toggles open. Client island — the toggle only. */
export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-ink/20">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="border-b border-ink/20">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-1 py-5 text-left"
            >
              <span className="flex items-baseline gap-3">
                <span className="font-mincho text-[15px] font-extrabold text-vermillion">Q</span>
                <span className="font-mincho text-[16px] font-bold text-ink">{item.q}</span>
              </span>
              <span
                className={`flex-none font-mono text-lg text-ink transition-transform ${
                  isOpen ? "rotate-45" : ""
                }`}
                aria-hidden="true"
              >
                ＋
              </span>
            </button>
            {isOpen ? (
              <div className="animate-settle px-1 pb-5">
                <div className="flex gap-3">
                  <span className="font-mincho text-[15px] font-extrabold text-indigo">A</span>
                  <p className="m-0 text-[14px] leading-[1.9] text-umber">{item.a}</p>
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
