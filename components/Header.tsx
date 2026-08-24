import Link from "next/link";
import { NAV } from "./site";
import MobileMenu from "./MobileMenu";

/** Circular tilted 聖 seal used in the masthead and footer. */
function Seal({ size = 46 }: { size?: number }) {
  return (
    <div
      className="flex flex-none -rotate-6 items-center justify-center rounded-full border-2 border-vermillion"
      style={{ width: size, height: size }}
    >
      <span
        className="font-mincho font-extrabold text-vermillion"
        style={{ fontSize: size * 0.52 }}
      >
        聖
      </span>
    </div>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-double border-ink bg-paper">
      <div className="mx-auto flex max-w-shell items-stretch">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3.5 border-r border-ink/20 px-5 py-4 !text-ink"
        >
          <Seal />
          <span className="leading-tight">
            <span className="block font-mincho text-[19px] font-bold tracking-[.5px]">
              ロケーション・スカウト
            </span>
            <span className="mt-1 block text-[9px] tracking-[2.5px] text-stone">
              聖地巡礼アーカイブ
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-stretch md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="lnk flex items-center border-r border-ink/20 px-5 font-mincho text-[14.5px] font-semibold !text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex-1" />

        {/* Search entry (UI only — routes to the searchable index) */}
        <Link
          href="/locations"
          className="hidden min-w-[210px] items-center gap-2.5 border-l border-ink/20 px-5 !text-clay md:flex"
        >
          <span className="font-mono text-sm text-stone">検索</span>
          <span className="flex-1 border-b border-ink/35 pb-0.5 text-[13px]">
            場面をさがす…
          </span>
        </Link>

        {/* Submit CTA */}
        <Link
          href="/contact"
          className="hidden items-center border-l border-ink/20 bg-vermillion px-5 font-mincho text-sm font-bold !text-paper hover:!text-paper md:flex"
        >
          投稿する
        </Link>

        {/* Mobile hamburger + dropdown */}
        <MobileMenu />
      </div>
    </header>
  );
}
