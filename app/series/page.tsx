import type { Metadata } from "next";
import WorkCard from "@/components/WorkCard";
import { series } from "@/data/series";
import { getLocationsBySeries } from "@/data/locations";

export const metadata: Metadata = {
  title: "作品一覧",
  description:
    "聖地巡礼アーカイブに収録している作品の一覧。各作品のロケ地をシーン順に辿れます。",
};

export default function SeriesIndexPage() {
  const sorted = [...series].sort((a, b) => a.reading.localeCompare(b.reading, "ja"));

  return (
    <div className="mx-auto max-w-shell animate-settle">
      <div className="flex items-baseline gap-3 border-b-2 border-ink px-6 py-5">
        <h1 className="m-0 font-mincho text-[28px] font-extrabold">作品一覧</h1>
        <span className="font-mincho text-[17px] text-vermillion">舞台になった作品たち</span>
      </div>
      <p className="border-b border-ink/20 px-6 py-4 text-[13.5px] leading-[1.7] text-umber">
        気になる作品から入って、そのロケ地をシーン順に辿れます。ここに並ぶのは、誰かが実際に現地で構図まで合わせた場所ばかり。
      </p>
      <section className="grid gap-4 px-6 py-8 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((s) => (
          <WorkCard key={s.slug} series={s} count={getLocationsBySeries(s.slug).length} />
        ))}
      </section>
    </div>
  );
}
