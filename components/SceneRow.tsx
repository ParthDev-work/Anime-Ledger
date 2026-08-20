import Link from "next/link";
import type { Location } from "@/lib/types";
import { ComparePair, MatchValue } from "./ui";

interface SceneRowProps {
  location: Location;
  /** 作品名 (shown in the subtitle unless hidden). */
  seriesTitle?: string;
  /** Hide the series name in the subtitle (e.g. on a single-series route). */
  hideSeriesLabel?: boolean;
}

/**
 * One row of the location index — ported from the export's repeated index rows.
 * Desktop: 番号 / 対比サムネイル / 場面名 / エリア / 一致率 across five columns.
 * Mobile: 番号 / 場面名+エリア / 一致率, thumbnails hidden.
 */
export default function SceneRow({
  location,
  seriesTitle,
  hideSeriesLabel = false,
}: SceneRowProps) {
  return (
    <Link
      href={`/locations/${location.slug}`}
      className="grid grid-cols-[44px_1fr_auto] items-center gap-4 border-b border-ink/16 px-1.5 py-3.5 !text-ink transition-colors hover:bg-vermillion/[0.06] md:grid-cols-[64px_150px_1fr_200px_90px]"
    >
      <div className="font-mincho text-[26px] font-extrabold text-vermillion">
        {location.no}
      </div>

      <ComparePair
        realSrc={location.realImage}
        realAlt={location.realImageAlt}
        animeSrc={location.animeImage}
        animeAlt={location.animeImageAlt}
        className="hidden h-[52px] md:grid"
      />

      <div className="min-w-0">
        <div className="truncate font-mincho text-[17px] font-bold">
          {location.sceneTitle}
        </div>
        <div className="mt-0.5 text-[11px] text-stone">
          {!hideSeriesLabel && seriesTitle ? (
            <span className="font-mono">{seriesTitle}・</span>
          ) : null}
          {location.tag}
          {/* エリアはモバイルではここに、デスクトップでは専用列に */}
          <span className="md:hidden"> ／ ◎ {location.prefecture}</span>
        </div>
      </div>

      <div className="hidden text-[13px] text-umber md:block">
        ◎ {location.prefecture}
        <span className="font-mincho text-clay"> ／ {location.placeReading}</span>
      </div>

      <div className="text-right text-[13px]">
        <MatchValue value={location.match} />
      </div>
    </Link>
  );
}
