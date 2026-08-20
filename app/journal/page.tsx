import type { Metadata } from "next";
import Link from "next/link";
import MediaSlot from "@/components/MediaSlot";
import { journal } from "@/data/journal";

export const metadata: Metadata = {
  title: "ジャーナル",
  description:
    "巡礼記、現地での作法、編集後記。聖地を歩いて気づいたことを綴るフィールドノート。",
};

function fmtDate(iso: string) {
  return iso.replaceAll("-", ".");
}

export default function JournalIndexPage() {
  const entries = [...journal].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="mx-auto max-w-shell animate-settle">
      <div className="flex items-baseline gap-3 border-b-2 border-ink px-6 py-5">
        <h1 className="m-0 font-mincho text-[28px] font-extrabold">ジャーナル</h1>
        <span className="font-mincho text-[17px] text-vermillion">現地からの記録</span>
      </div>

      {entries.length === 0 ? (
        <div className="px-6 py-20 text-center">
          <p className="font-mincho text-lg font-bold">まだ記事がありません</p>
          <p className="mt-2 text-sm text-stone">最初のフィールドノートを準備中です。</p>
        </div>
      ) : (
        <section className="px-6 pb-12 pt-2">
          {entries.map((e) => (
            <Link
              key={e.slug}
              href={`/journal/${e.slug}`}
              className="grid grid-cols-[80px_1fr] items-start gap-4 border-b border-ink/16 py-5 !text-ink transition-colors hover:bg-vermillion/[0.06] md:grid-cols-[140px_1fr] md:gap-6"
            >
              <MediaSlot
                src={e.cover}
                alt={e.coverAlt}
                className="h-[60px] border border-ink md:h-[92px]"
                sizes="140px"
              />
              <div className="min-w-0">
                <div className="mb-1 flex items-center gap-3 font-mono text-[11px] text-stone">
                  <span className="border border-ink/30 px-1.5 py-0.5 text-vermillion">{e.category}</span>
                  <span>{fmtDate(e.date)}</span>
                </div>
                <div className="font-mincho text-[18px] font-bold leading-snug md:text-[20px]">{e.title}</div>
                <p className="mt-1 line-clamp-2 text-[13.5px] leading-[1.7] text-umber">{e.excerpt}</p>
              </div>
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}
