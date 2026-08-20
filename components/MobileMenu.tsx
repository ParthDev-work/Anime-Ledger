"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV } from "./site";

/** Mobile-only nav: hamburger toggling a full-width dropdown. Client island. */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-stretch md:hidden">
      <button
        type="button"
        aria-label={open ? "メニューを閉じる" : "メニューを開く"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center border-l border-ink/20 px-5"
      >
        <span className="relative block h-3.5 w-6">
          <span
            className={`absolute left-0 h-0.5 w-6 bg-ink transition-all ${
              open ? "top-1.5 rotate-45" : "top-0"
            }`}
          />
          <span
            className={`absolute left-0 top-1.5 h-0.5 w-6 bg-ink transition-opacity ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute left-0 h-0.5 w-6 bg-ink transition-all ${
              open ? "top-1.5 -rotate-45" : "top-3"
            }`}
          />
        </span>
      </button>

      {open ? (
        <div className="absolute inset-x-0 top-full z-[90] border-b-[3px] border-double border-ink bg-paper">
          <nav className="mx-auto flex max-w-shell flex-col">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-t border-ink/16 px-6 py-4 font-mincho text-base font-semibold !text-ink"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="bg-vermillion px-6 py-4 font-mincho text-base font-bold !text-paper"
            >
              投稿する
            </Link>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
