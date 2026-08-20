import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SceneCompare from "@/components/SceneCompare";
import { PhotoCredit } from "@/components/ui";
import { locations, getLocation } from "@/data/locations";
import { getSeries } from "@/data/series";
import { sceneRefLabel } from "@/lib/util";

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) return { title: "見つかりませんでした" };
  const seriesTitle = getSeries(location.seriesSlug)?.title ?? "";
  return {
    title: `${location.sceneTitle}｜${location.placeName}`,
    description: `${seriesTitle}の舞台、${location.placeName}（${location.prefecture}）。${location.note.slice(0, 70)}`,
    openGraph: {
      title: `${location.sceneTitle}｜${location.placeName}`,
      description: `${seriesTitle}の舞台、${location.placeName}（${location.prefecture}）。`,
      images: [location.realImage],
    },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) notFound();

  const seriesData = getSeries(location.seriesSlug);
  const gmaps = `https://www.google.com/maps/search/?api=1&query=${location.coordinates.lat},${location.coordinates.lng}`;

  const spec = [
    { label: "一致率", value: `${location.match}%`, mono: true },
    { label: "最寄り", value: location.access },
    { label: "光", value: location.bestLight },
    { label: "入場", value: location.admission },
  ];

  return (
    <div className="mx-auto max-w-shell animate-settle">
      <div className="border-b border-ink/20 px-6 py-3.5">
        <Link href="/locations" className="lnk font-mono text-xs tracking-cap !text-ink">
          ← 一覧へ戻る
        </Link>
      </div>

      <section className="grid md:grid-cols-[1fr_340px]">
        <div className="border-ink/20 md:border-r">
          <div className="border-b border-ink/20 px-6 py-6">
            <div className="mb-2.5 font-mono text-[11px] tracking-label text-vermillion">
              {seriesData?.title} ／ 作中の一場面
            </div>
            <h1 className="mb-1 mt-0 font-mincho text-[32px] font-extrabold leading-[1.08] sm:text-[40px]">
              {location.sceneTitle}
            </h1>
            <div className="font-mincho text-[17px] text-stone">
              {location.placeName} ／ {location.placeReading}
            </div>
          </div>

          <div className="px-6 py-6">
            <SceneCompare
              realImage={location.realImage}
              realAlt={location.realImageAlt}
              animeImage={location.animeImage}
              animeAlt={location.animeImageAlt}
              sceneRef={sceneRefLabel(location.scene)}
            />
            <PhotoCredit src={location.realImage} className="mt-2" />

            <div className="mb-3.5 mt-8 flex items-baseline gap-2.5 border-b-2 border-ink pb-2">
              <h2 className="m-0 font-mincho text-[19px] font-bold">この場面について</h2>
              <span className="font-mincho text-sm text-vermillion">現地メモ</span>
            </div>
            <p className="m-0 mb-7 text-[14.5px] leading-[1.85] text-umber">{location.note}</p>

            <div className="mb-3.5 flex items-baseline gap-2.5 border-b-2 border-ink pb-2">
              <h2 className="m-0 font-mincho text-[19px] font-bold">行き方</h2>
              <span className="font-mincho text-sm text-vermillion">アクセス</span>
            </div>
            {location.directions.map((d) => (
              <div
                key={d.label}
                className="grid grid-cols-[90px_1fr] gap-4 border-b border-ink/16 py-3.5 md:grid-cols-[120px_1fr]"
              >
                <div className="font-mincho text-[15px] font-bold text-indigo">{d.label}</div>
                <div className="text-[13.5px] leading-[1.65] text-umber">{d.body}</div>
              </div>
            ))}
          </div>
        </div>

        <aside className="px-6 py-6">
          <div className="blueprint relative h-[180px] overflow-hidden border border-ink bg-map">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
              <span className="map-pin block" />
            </div>
            <div className="absolute bottom-2 left-2.5 font-mono text-[10px] text-umber">
              {location.coordinates.lat}°N · {location.coordinates.lng}°E
            </div>
          </div>

          <table className="mt-4 w-full border-collapse text-[13.5px]">
            <tbody>
              {spec.map((row) => (
                <tr key={row.label} className="border-b border-ink/18">
                  <td className="py-2.5 text-stone">{row.label}</td>
                  <td className={`py-2.5 text-right ${row.mono ? "font-mono text-indigo" : ""}`}>
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <a
            href={gmaps}
            target="_blank"
            rel="noreferrer"
            className="mt-4 block w-full bg-vermillion py-3 text-center font-mincho text-sm font-bold !text-paper hover:!text-paper"
          >
            地図で開く ↗
          </a>
          <Link
            href={`/series/${location.seriesSlug}`}
            className="mt-2 block w-full border border-ink py-3 text-center font-mincho text-sm font-semibold !text-ink"
          >
            この作品のルートを見る
          </Link>
        </aside>
      </section>
    </div>
  );
}
