import Link from "next/link";
import MediaSlot from "./MediaSlot";
import type { Series } from "@/lib/types";

/** A work/series card for the series index. Reuses the archive card idiom. */
export default function WorkCard({
  series,
  count,
}: {
  series: Series;
  count: number;
}) {
  return (
    <Link
      href={`/series/${series.slug}`}
      className="group flex flex-col border border-ink !text-ink transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
    >
      <MediaSlot
        src={series.keyVisual}
        alt={series.keyVisualAlt}
        className="h-[160px] w-full border-b border-ink"
        sizes="(max-width: 768px) 100vw, 300px"
      />
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 font-mono text-[10px] tracking-label text-vermillion">
          {series.year} ／ {series.director}
        </div>
        <div className="font-mincho text-[19px] font-bold leading-tight">{series.title}</div>
        <div className="mt-0.5 font-mincho text-[13px] text-stone">{series.reading}</div>
        <p className="mt-2 flex-1 text-[13px] leading-[1.7] text-umber">{series.blurb}</p>
        <div className="mt-3 flex items-center justify-between border-t border-ink/16 pt-2.5 font-mono text-[11px] text-stone">
          <span>◎ {series.prefectures.join("・")}</span>
          <span className="text-indigo">{count}か所</span>
        </div>
      </div>
    </Link>
  );
}
