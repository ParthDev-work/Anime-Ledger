import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "利用規約",
  description:
    "ロケーション・スカウトのご利用にあたってのお願いと、掲載内容・著作権・現地でのふるまいについての取り決めをまとめています。",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-slip animate-settle px-6 pb-16">
      <section className="border-b-2 border-ink py-9">
        <div className="mb-2.5 font-mono text-[11px] tracking-label text-vermillion">利用規約</div>
        <h1 className="m-0 font-mincho text-[34px] font-extrabold leading-[1.1]">
          このアーカイブを、気持ちよく使うために。
        </h1>
        <p className="mt-4 text-[15px] leading-[1.9] text-umber">
          ロケーション・スカウト（以下「当サイト」）は、有志のファンによる非営利の聖地巡礼アーカイブです。当サイトをご覧いただいた時点で、以下の内容にご同意いただいたものとします。むずかしい言い回しは避け、大切なことだけを記しました。
        </p>
        <p className="mt-3 font-mono text-[11px] tracking-label text-stone">最終更新：2026年8月</p>
      </section>

      <section className="py-9">
        <SectionHeading title="当サイトの目的" note="ファンによる、ファンのための" />
        <p className="mt-4 text-[14.5px] leading-[1.9] text-umber">
          当サイトは、アニメの一場面と、その舞台になった実在の風景を照らし合わせて記録することを目的としています。営利や集客のためのものではなく、作品への敬意と、その場所を訪れる楽しみを分かち合うためのアーカイブです。
        </p>
      </section>

      <section className="py-4">
        <SectionHeading title="著作権について" note="いちばん大切なところ" />
        <ul className="mt-4 space-y-3 text-[14.5px] leading-[1.85] text-umber">
          <li className="flex gap-3">
            <span className="mt-2 h-[7px] w-[7px] flex-none bg-vermillion" />
            作品のスチル（アニメ本編の画像）には著作権があるため、当サイトには掲載していません。比較画像の「作中」側は、場面の雰囲気を伝えるために描き起こしたオリジナルの線画（イメージ図）です。
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-[7px] w-[7px] flex-none bg-vermillion" />
            現地の写真は主に
            <a
              href="https://commons.wikimedia.org/"
              target="_blank"
              rel="noreferrer"
              className="text-vermillion"
            >
              ウィキメディア・コモンズ
            </a>
            のクリエイティブ・コモンズ画像を用い、各ページに撮影者と利用条件を明記しています。写真を再利用する際は、それぞれのライセンス条件に従ってください。
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-[7px] w-[7px] flex-none bg-vermillion" />
            作品名・登場する固有名詞などの権利は、それぞれの権利者に帰属します。当サイトは各権利者と提携・公認関係にあるものではありません。
          </li>
        </ul>
      </section>

      <section className="py-9">
        <SectionHeading title="現地でのお願い" note="巡礼の作法" />
        <p className="mt-4 text-[14.5px] leading-[1.9] text-umber">
          掲載している場所の多くは、誰かの生活の場であり、信仰の場です。私有地には入らず、公道から静かに。道をふさがない、ゴミは持ち帰る、地元の方に挨拶をする——当たり前のことを、いちばん大切にしてください。当サイトの情報をもとに現地を訪れて生じたいかなるトラブルについても、運営は責任を負いかねます。
        </p>
        <Link
          href="/journal/seichi-junrei-no-sahou"
          className="mt-5 inline-block font-mincho text-sm font-semibold text-vermillion"
        >
          巡礼の作法について、くわしく →
        </Link>
      </section>

      <section className="py-4">
        <SectionHeading title="情報の正確さについて" note="目安としてお読みください" />
        <p className="mt-4 text-[14.5px] leading-[1.9] text-umber">
          掲載内容は、投稿と編集による手作業で確かめていますが、正確さ・最新であることを保証するものではありません。各場面に添えた一致率も、あくまで私たちの目分量です。店舗の閉業や立ち入り制限など、現地の状況は変わることがあります。お出かけの前に、最新の情報をご自身でお確かめください。
        </p>
      </section>

      <section className="py-9">
        <SectionHeading title="禁止されること" note="これだけはご遠慮ください" />
        <ul className="mt-4 space-y-3 text-[14.5px] leading-[1.85] text-umber">
          <li className="flex gap-3">
            <span className="mt-2 h-[7px] w-[7px] flex-none bg-vermillion" />
            当サイトのオリジナル線画や文章を、無断で商用利用すること。
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-[7px] w-[7px] flex-none bg-vermillion" />
            現地の方や他の巡礼者の迷惑になる行為、法令や各所のルールに反する行為。
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-[7px] w-[7px] flex-none bg-vermillion" />
            当サイトの運営を妨げる行為、または誤った情報を意図的に投稿すること。
          </li>
        </ul>
      </section>

      <section className="border-t border-ink/20 py-9">
        <SectionHeading title="お問い合わせと権利者の方へ" note="お気づきの点があれば" />
        <p className="mt-4 text-[14.5px] leading-[1.9] text-umber">
          掲載内容に権利上のご懸念がある場合や、情報の誤りにお気づきの場合は、
          <Link href="/contact" className="text-vermillion">お問い合わせフォーム</Link>
          からご連絡ください。権利者の方からのご連絡には、すみやかに対応し、必要に応じて該当箇所を修正・削除いたします。本規約は必要に応じて改定し、その際は本ページに反映します。
        </p>
        <p className="mt-3 font-mono text-[11px] leading-relaxed text-stone">
          ※ この文面は運営有志による下書きで、法律家による確認・ネイティブ校正を経たものではありません。
        </p>
      </section>
    </div>
  );
}
