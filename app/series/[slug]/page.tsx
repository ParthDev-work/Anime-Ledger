import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MediaSlot from "@/components/MediaSlot";
import SceneRow from "@/components/SceneRow";
import { PhotoCredit } from "@/components/ui";
import { series, getSeries } from "@/data/series";
import { getLocationsBySeries } from "@/data/locations";

export function generateStaticParams() {
  return series.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getSeries(slug);
  if (!s) return { title: "見つかりませんでした" };
  return {
    title: `${s.title}｜ロケ地`,
    description: `${s.title}（${s.year}・${s.director}）の舞台になった実在の場所。${s.blurb}`,
    openGraph: {
      title: `${s.title}｜ロケ地`,
      description: s.blurb,
      images: [s.keyVisual],
    },
  };
}

export default async function SeriesDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = getSeries(slug);
  if (!s) notFound();

  const spots = getLocationsBySeries(s.slug).sort((a, b) => a.no.localeCompare(b.no));

  return (
    <div className="mx-auto max-w-shell animate-settle">
      <section className="grid border-b-2 border-ink md:grid-cols-[1fr_360px]">
        <div className="flex flex-col justify-end border-b border-ink/20 px-6 py-8 md:border-b-0 md:border-r">
          <div className="mb-3.5 font-mono text-[11px] tracking-label text-vermillion">作品</div>
          <h1 className="mb-1.5 mt-0 font-mincho text-[40px] font-extrabold leading-[1.05] sm:text-[52px]">
            {s.title}
          </h1>
          <div className="mb-4 font-mincho text-[22px] text-stone">{s.reading}</div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-umber">
            <span>{s.year}</span>
            <span>監督：{s.director}</span>
            <span>◎ {spots.length}か所</span>
            <span>{s.prefectures.join("・")}</span>
          </div>
        </div>
        <div className="relative min-h-[220px] border-ink/20 md:border-l">
          <MediaSlot
            src={s.keyVisual}
            alt={s.keyVisualAlt}
            className="h-full min-h-[220px] w-full"
            sizes="(max-width: 768px) 100vw, 360px"
          />
          <PhotoCredit
            src={s.keyVisual}
            className="absolute bottom-0 left-0 bg-paper/80 px-2 py-1"
          />
        </div>
      </section>

      <section className="px-6 pb-12 pt-6">
        <div className="mb-1.5 flex items-baseline gap-3">
          <h2 className="m-0 font-mincho text-[22px] font-extrabold">この作品のロケ地</h2>
          <span className="font-mincho text-[15px] text-vermillion">全ロケ地</span>
        </div>
        <p className="mb-4 text-[13.5px] text-stone">
          シーンの順に辿るもよし、気になる場所へ飛ぶもよし。場所名の読みは、現地の看板と照らし合わせるための手がかりです。
        </p>

        {spots.length > 0 ? (
          <div>
            {spots.map((l) => (
              <SceneRow key={l.slug} location={l} hideSeriesLabel />
            ))}
          </div>
        ) : (
          <div className="border border-ink/20 px-6 py-16 text-center">
            <p className="font-mincho text-lg font-bold">確認できたロケ地は、まだありません</p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone">
              この作品の舞台はこれから少しずつ確かめていきます。心当たりのある場面があれば、ぜひ投稿から教えてください。
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-block border border-ink px-5 py-2 font-mincho text-sm font-semibold !text-ink hover:bg-ink hover:!text-paper"
            >
              場面を投稿する
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
