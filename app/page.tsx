import Link from "next/link";
import MediaSlot from "@/components/MediaSlot";
import SceneRow from "@/components/SceneRow";
import { PhotoCredit, RegistrationMarks, SectionHeading, Stamp } from "@/components/ui";
import { locations } from "@/data/locations";
import { getSeries } from "@/data/series";
import { siteStats } from "@/lib/util";

const STEPS = [
  {
    n: "工程 01",
    title: "場面をさがす",
    body: "作品名で検索するか、地図から辿る。ピンの一つひとつが、誰かが構図まで合わせた一枚。",
  },
  {
    n: "工程 02",
    title: "見比べる",
    body: "現地の写真と作中のカットを並べる。角度も、時間も、レンズの気配まで。",
  },
  {
    n: "工程 03",
    title: "巡礼に出る",
    body: "気になる場所をルートに保存し、駅からの道順を手に、その場面が起きた場所に立つ。",
  },
];

export default function HomePage() {
  const featured = locations[0];
  const featuredSeries = getSeries(featured.seriesSlug);
  const stats = siteStats();

  const statItems = [
    { n: String(stats.sceneCount), label: "場面" },
    { n: String(stats.worksCount), label: "作品" },
    { n: String(stats.prefectureCount), label: "都道府県" },
    { n: `${stats.avgMatch}%`, label: "平均一致率" },
  ];

  return (
    <div className="mx-auto max-w-shell animate-settle">
      {/* ============ HERO ============ */}
      <section className="grid border-b border-ink/20 md:grid-cols-[300px_1fr]">
        <div className="flex flex-col border-b border-ink/20 px-6 pb-7 pt-8 md:border-b-0 md:border-r">
          <div className="flex items-start gap-3.5">
            <div className="hidden h-[150px] font-mincho text-[15px] font-bold tracking-[6px] text-vermillion [writing-mode:vertical-rl] sm:block">
              特集・聖地巡礼
            </div>
            <div>
              <div className="mb-3 font-mono text-[10.5px] tracking-label text-stone">
                特集 第001回
              </div>
              <h1 className="mb-1.5 mt-0 font-mincho text-[38px] font-extrabold leading-[1.12]">
                {featured.sceneTitle}
              </h1>
              <div className="font-mincho text-[15px] text-stone">
                {featured.placeName}
              </div>
            </div>
          </div>
          <p className="mt-5 text-sm leading-[1.8] text-umber">
            四谷・須賀神社の石段。
            <span className="text-vermillion">「君の名は。」</span>
            のラスト、すれ違った二人がようやく振り返るあの場所。作中と同じ段、同じ時刻に立ってみる。
          </p>
          <div className="min-h-[20px] flex-1" />
          <div className="mt-6 flex w-max border border-ink">
            <Link
              href={`/locations/${featured.slug}`}
              className="border-r border-ink bg-ink px-5 py-3 font-mincho text-sm font-bold !text-paper"
            >
              場面を見比べる
            </Link>
            <Link
              href="/locations?view=map"
              className="px-5 py-3 font-mincho text-sm font-semibold !text-ink"
            >
              地図で見る ↗
            </Link>
          </div>
        </div>

        <div className="relative p-6">
          <RegistrationMarks />
          <div className="grid h-[420px] grid-cols-2 gap-px border border-ink bg-ink">
            <div className="relative overflow-hidden bg-slot-bg">
              <MediaSlot
                src={featured.realImage}
                alt={featured.realImageAlt}
                className="h-full w-full"
                sizes="(max-width: 768px) 100vw, 460px"
                priority
              />
              <div className="absolute bottom-0 left-0 border-r border-t border-ink bg-paper px-2.5 py-1 font-mono text-[10px] tracking-cap text-ink">
                現実
              </div>
            </div>
            <div className="relative overflow-hidden bg-slot-bg">
              <MediaSlot
                src={featured.animeImage}
                alt={featured.animeImageAlt}
                className="h-full w-full"
                sizes="(max-width: 768px) 100vw, 460px"
                priority
              />
              <div className="absolute bottom-0 right-0 border-l border-t border-ink bg-vermillion px-2.5 py-1 font-mono text-[10px] tracking-cap text-paper">
                作中
              </div>
            </div>
          </div>

          <Stamp
            kanji="巡礼"
            caption={`一致 ${featured.match}%`}
            className="absolute right-10 top-10 h-[66px] w-[66px] bg-paper/70"
          />

          <div className="mt-3.5 flex flex-wrap justify-between gap-x-4 gap-y-1 font-mono text-[11px] text-stone">
            <span>
              ◎ {featured.coordinates.lat}°N {featured.coordinates.lng}°E — {featured.prefecture}
            </span>
            <span>
              {featuredSeries?.title}／{featuredSeries?.year}・{featuredSeries?.director}
            </span>
          </div>
          <PhotoCredit src={featured.realImage} className="mt-1.5" />
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="grid grid-cols-2 border-b border-ink/20 md:grid-cols-4">
        {statItems.map((s, i) => (
          <div
            key={s.label}
            className={`flex items-baseline gap-2.5 px-6 py-[18px] ${
              i < statItems.length - 1 ? "border-r border-ink/20" : ""
            }`}
          >
            <span className="mt-0 h-[7px] w-[7px] flex-none -translate-y-1 bg-vermillion" />
            <div>
              <div className="font-mincho text-[26px] font-bold leading-none">
                {s.n}
              </div>
              <div className="mt-1 text-xs text-stone">{s.label}</div>
            </div>
          </div>
        ))}
      </section>

      {/* ============ INDEX ============ */}
      <section className="px-6 pb-2.5 pt-8">
        <SectionHeading
          title="巡礼リスト"
          note="作中と現地を、一枚ずつ"
          right={
            <Link
              href="/locations"
              className="lnk font-mono text-xs tracking-cap !text-ink"
            >
              全{stats.sceneCount}場面へ →
            </Link>
          }
        />
        <div>
          {locations.map((location) => (
            <SceneRow
              key={location.slug}
              location={location}
              seriesTitle={getSeries(location.seriesSlug)?.title}
            />
          ))}
        </div>
      </section>

      {/* ============ HOW ============ */}
      <section className="px-6 pb-12 pt-10">
        <div className="mb-5 flex items-baseline gap-3">
          <h2 className="m-0 font-mincho text-[22px] font-extrabold">巡礼のしかた</h2>
          <span className="font-mincho text-[15px] text-vermillion">はじめての方へ</span>
        </div>
        <div className="grid gap-y-8 md:grid-cols-3">
          {STEPS.map((st) => (
            <div key={st.n} className="border-l border-ink/22 px-7">
              <div className="mb-2.5 font-mono text-xs tracking-label text-vermillion">
                {st.n}
              </div>
              <div className="mb-2 font-mincho text-[19px] font-bold">{st.title}</div>
              <div className="text-[13.5px] leading-[1.75] text-umber">{st.body}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
