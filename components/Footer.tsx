import Link from "next/link";
import { FOOTER_LINKS } from "./site";

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-shell flex-wrap items-center justify-between border-t-[3px] border-double border-ink">
      <div className="flex items-center gap-3 border-r border-ink/20 px-6 py-[18px]">
        <div className="flex h-8 w-8 flex-none -rotate-6 items-center justify-center rounded-full border-[1.5px] border-vermillion">
          <span className="font-mincho font-extrabold text-vermillion">聖</span>
        </div>
        <span className="text-[11px] tracking-cap text-stone">
          © 2026 ロケーション・スカウト ／ 聖地巡礼 — ファンによる、ファンのためのアーカイブ
        </span>
      </div>
      <nav className="flex flex-wrap gap-x-6 gap-y-2 px-6 py-[18px] text-[13px]">
        {FOOTER_LINKS.map((link) => (
          <Link key={link.href} href={link.href} className="lnk !text-ink">
            {link.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
