import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/ui";
import { siteStats } from "@/lib/util";

export const metadata: Metadata = {
  title: "について",
  description:
    "ロケーション・スカウトは、アニメの一場面とその舞台になった実在の風景を一枚ずつ照らし合わせる、ファンによる聖地巡礼アーカイブです。",
};

export default function AboutPage() {
  const stats = siteStats();
  return (
    <div className="mx-auto max-w-slip animate-settle px-6 pb-16">
      <section className="border-b-2 border-ink py-9">
        <div className="mb-2.5 font-mono text-[11px] tracking-label text-vermillion">について</div>
        <h1 className="m-0 font-mincho text-[34px] font-extrabold leading-[1.1]">
          作中の一枚を、現地の一枚と重ねる。
        </h1>
        <p className="mt-4 text-[15px] leading-[1.9] text-umber">
          ロケーション・スカウトは、アニメの一場面と、その舞台になった日本の実在の風景を、一枚ずつ照らし合わせていくファン運営のアーカイブです。構図も、光も、時間帯も。現地でそのまま辿れるところまで寄せていくのが、私たちの手仕事です。
        </p>
      </section>

      <section className="py-9">
        <SectionHeading title="なにをしているか" note="この場所の役割" />
        <p className="mt-4 text-[14.5px] leading-[1.9] text-umber">
          投稿された場面を一つずつ確かめ、作中のカットと現地の写真を並べて、どれだけ重なるかを見比べます。ただ場所を集めるのではなく、「その一枚に、どうすれば近づけるか」までを記録に残すことを大切にしています。
        </p>
        <div className="mt-6 grid grid-cols-2 border border-ink/20 sm:grid-cols-4">
          {[
            { n: String(stats.sceneCount), label: "場面" },
            { n: String(stats.worksCount), label: "作品" },
            { n: String(stats.prefectureCount), label: "都道府県" },
            { n: `${stats.avgMatch}%`, label: "平均一致率" },
          ].map((s, i) => (
            <div key={s.label} className={`px-5 py-4 ${i < 3 ? "border-r border-ink/20" : ""}`}>
              <div className="font-mincho text-[24px] font-bold leading-none">{s.n}</div>
              <div className="mt-1 text-xs text-stone">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-4">
        <SectionHeading title="一致率について" note="数字の読み方" />
        <p className="mt-4 text-[14.5px] leading-[1.9] text-umber">
          各場面に添えた一致率は、あくまで私たちの目分量です。構図・画角・特徴的なものの位置がどれだけ重なるかを、投稿者と編集で相談して決めています。厳密な計測ではないので、数字は「どのくらい寄せられるか」の目安として読んでください。
        </p>
      </section>

      <section className="py-9">
        <SectionHeading title="大切にしていること" note="巡礼の作法" />
        <ul className="mt-4 space-y-3 text-[14.5px] leading-[1.85] text-umber">
          <li className="flex gap-3">
            <span className="mt-2 h-[7px] w-[7px] flex-none bg-vermillion" />
            聖地の多くは、誰かの生活の場であり、信仰の場です。私有地には入らず、公道から静かに。
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-[7px] w-[7px] flex-none bg-vermillion" />
            道をふさがない、ゴミは持ち帰る、地元の方に挨拶をする。当たり前を、いちばん大切に。
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-[7px] w-[7px] flex-none bg-vermillion" />
            この場所が十年後も気持ちよく巡れるかは、今日ここに立つ私たち次第だと考えています。
          </li>
        </ul>
        <Link
          href="/journal/seichi-junrei-no-sahou"
          className="mt-5 inline-block font-mincho text-sm font-semibold text-vermillion"
        >
          巡礼の作法について、くわしく →
        </Link>
      </section>

      <section className="border-t border-ink/20 py-9">
        <SectionHeading title="運営について" note="ファンによる、ファンのための" />
        <p className="mt-4 text-[14.5px] leading-[1.9] text-umber">
          このアーカイブは、有志のファンによって非営利で運営されています。掲載している作品名・場所は実在します。現地の写真は
          <a href="https://commons.wikimedia.org/" target="_blank" rel="noreferrer" className="text-vermillion">ウィキメディア・コモンズ</a>
          のクリエイティブ・コモンズ画像を利用し、各ページに撮影者と利用条件を明記しています。作中スチルには著作権があるため掲載していません。比較画像の「作中」側は、場面の雰囲気をオリジナルの線画（イメージ図）で表しています。
        </p>
        <p className="mt-3 text-[13px] leading-[1.8] text-stone">
          心当たりのある場面や、情報の誤りがあれば、
          <Link href="/contact" className="text-vermillion">投稿フォーム</Link>
          からぜひ教えてください。フィールドノートなど一部の文章は下書きで、ネイティブ校正前です。
        </p>
      </section>
    </div>
  );
}
