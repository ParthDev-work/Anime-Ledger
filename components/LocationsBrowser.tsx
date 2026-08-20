"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { Location } from "@/lib/types";
import SceneRow from "./SceneRow";

export type BrowseLocation = Location & { seriesTitle: string };

const FILTERS = [
  "すべて",
  "定番",
  "ファンの聖地",
  "隠れた名所",
  "ランドマーク",
  "東京都",
  "神奈川県",
  "岐阜県",
] as const;

/** Rough placement of a coordinate onto a stylised Japan panel (0–100%). */
function toPanelPos(lat: number, lng: number) {
  const left = ((lng - 128) / (146 - 128)) * 100;
  const top = ((46 - lat) / (46 - 30)) * 100;
  return {
    left: Math.min(92, Math.max(8, left)),
    top: Math.min(90, Math.max(10, top)),
  };
}

export default function LocationsBrowser({
  locations,
  initialView = "grid",
}: {
  locations: BrowseLocation[];
  initialView?: "grid" | "map";
}) {
  const router = useRouter();
  const [view, setView] = useState<"grid" | "map">(initialView);
  const [filter, setFilter] = useState<string>("すべて");
  const [query, setQuery] = useState("");

  // Keep the view in sync when navigation changes ?view (e.g. the header 地図 link
  // while already on this page), which otherwise leaves local state stale.
  useEffect(() => {
    setView(initialView);
  }, [initialView]);

  const changeView = (next: "grid" | "map") => {
    setView(next);
    router.replace(next === "map" ? "/locations?view=map" : "/locations", {
      scroll: false,
    });
  };

  const filtered = useMemo(() => {
    return locations.filter((l) => {
      const matchesFilter =
        filter === "すべて" ||
        l.tag === filter ||
        l.prefecture.startsWith(filter);
      const q = query.trim();
      const matchesQuery =
        q === "" ||
        [l.sceneTitle, l.placeName, l.placeReading, l.seriesTitle, l.prefecture]
          .join(" ")
          .includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [locations, filter, query]);

  const toggleBtn = (active: boolean) =>
    `px-5 py-2.5 font-mincho text-[13.5px] font-semibold ${
      active ? "bg-ink text-paper" : "bg-transparent text-ink"
    }`;

  return (
    <div>
      {/* title + view toggle */}
      <div className="flex items-center justify-between border-b-2 border-ink px-6 py-5">
        <div className="flex items-baseline gap-3">
          <h1 className="m-0 font-mincho text-[28px] font-extrabold">巡礼リスト</h1>
          <span className="font-mincho text-[17px] text-vermillion">場所の一覧</span>
        </div>
        <div className="flex border border-ink">
          <button type="button" onClick={() => changeView("grid")} className={toggleBtn(view === "grid")}>
            一覧
          </button>
          <button type="button" onClick={() => changeView("map")} className={toggleBtn(view === "map")}>
            地図
          </button>
        </div>
      </div>

      {/* search */}
      <div className="flex items-center gap-3 border-b border-ink/20 px-6 py-3">
        <span className="font-mono text-[13px] text-stone">検索</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`${locations.length}件の場面から、作品名・場所・エリアで`}
          className="flex-1 border-b border-ink/35 bg-transparent pb-1 text-sm text-ink placeholder:text-clay focus:border-vermillion focus:outline-none"
        />
      </div>

      {/* filters */}
      <div className="flex flex-wrap gap-2 border-b border-ink/20 px-6 py-3.5">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`border border-ink px-3.5 py-1.5 text-[12.5px] transition-colors ${
              filter === f ? "bg-ink text-paper" : "bg-transparent text-ink hover:bg-ink hover:text-paper"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* results */}
      {filtered.length === 0 ? (
        <EmptyResult onReset={() => { setFilter("すべて"); setQuery(""); }} />
      ) : view === "grid" ? (
        <section className="px-6 pb-12 pt-2">
          {filtered.map((l) => (
            <SceneRow key={l.slug} location={l} seriesTitle={l.seriesTitle} />
          ))}
        </section>
      ) : (
        <section className="grid md:h-[600px] md:grid-cols-[1fr_320px]">
          <div className="blueprint relative h-[360px] border-b border-ink/20 bg-map md:h-auto md:border-b-0 md:border-r">
            {filtered.map((l) => {
              const pos = toPanelPos(l.coordinates.lat, l.coordinates.lng);
              return (
                <Link
                  key={l.slug}
                  href={`/locations/${l.slug}`}
                  className="absolute -translate-x-1/2 -translate-y-full text-center"
                  style={{ top: `${pos.top}%`, left: `${pos.left}%` }}
                >
                  <span className="map-pin mx-auto block" />
                  <span className="mt-1.5 block whitespace-nowrap border border-ink bg-paper px-1.5 py-0.5 font-mono text-[10px] !text-ink">
                    {l.prefecture.split("・")[0]}
                  </span>
                </Link>
              );
            })}
            <div className="absolute bottom-3 left-3.5 font-mono text-[11px] text-umber">
              日本 — {filtered.length}件をピン留め
            </div>
          </div>
          <div className="overflow-y-auto">
            {filtered.map((l) => (
              <Link
                key={l.slug}
                href={`/locations/${l.slug}`}
                className="flex gap-3 border-b border-ink/16 p-3.5 !text-ink transition-colors hover:bg-vermillion/[0.06]"
              >
                <div className="relative h-[52px] w-[70px] flex-none overflow-hidden border border-ink bg-slot-bg">
                  <Image src={l.realImage} alt={l.realImageAlt} fill sizes="70px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] text-vermillion">{l.seriesTitle}</div>
                  <div className="my-0.5 truncate font-mincho text-[15px] font-bold">{l.sceneTitle}</div>
                  <div className="text-xs text-stone">◎ {l.prefecture}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function EmptyResult({ onReset }: { onReset: () => void }) {
  return (
    <div className="px-6 py-20 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 -rotate-6 items-center justify-center rounded-full border-2 border-ink/30">
        <span className="font-mincho text-2xl text-ink/40">空</span>
      </div>
      <p className="font-mincho text-lg font-bold">該当する場面が見つかりませんでした</p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone">
        検索の言葉を変えるか、絞り込みを外してみてください。まだ確認できていない場所は、これから少しずつ増えていきます。
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-5 border border-ink px-5 py-2 font-mincho text-sm font-semibold hover:bg-ink hover:text-paper"
      >
        条件をリセット
      </button>
    </div>
  );
}
