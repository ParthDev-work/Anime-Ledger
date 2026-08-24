import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description:
    "ロケーション・スカウトにおける個人情報の取り扱いについて。ファン運営の非営利アーカイブとして、収集する情報を最小限にとどめる方針を記しています。",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-slip animate-settle px-6 pb-16">
      <section className="border-b-2 border-ink py-9">
        <div className="mb-2.5 font-mono text-[11px] tracking-label text-vermillion">
          プライバシーポリシー
        </div>
        <h1 className="m-0 font-mincho text-[34px] font-extrabold leading-[1.1]">
          あなたの情報の、あつかいかた。
        </h1>
        <p className="mt-4 text-[15px] leading-[1.9] text-umber">
          ロケーション・スカウトは、有志のファンによって非営利で運営される聖地巡礼アーカイブです。私たちは、閲覧するみなさんの情報をできるだけ集めないことを基本にしています。このページでは、その方針をできるだけ平たい言葉でまとめました。
        </p>
        <p className="mt-3 font-mono text-[11px] tracking-label text-stone">最終更新：2026年8月</p>
      </section>

      <section className="py-9">
        <SectionHeading title="集める情報" note="ほとんど、ありません" />
        <p className="mt-4 text-[14.5px] leading-[1.9] text-umber">
          当サイトは、記事や巡礼リストを表示するだけの、いわゆる静的なウェブサイトです。会員登録の仕組みはなく、閲覧するために名前やメールアドレスを入力していただく必要もありません。ページを見るだけで、私たちの手元にあなたを特定できる情報が残ることはありません。
        </p>
      </section>

      <section className="py-4">
        <SectionHeading title="お問い合わせをいただくとき" note="任意でお預かりするもの" />
        <p className="mt-4 text-[14.5px] leading-[1.9] text-umber">
          <Link href="/contact" className="text-vermillion">お問い合わせ</Link>
          や場面の投稿をご連絡いただく際は、メールを通じてお名前（ハンドルネームで構いません）やご連絡先、いただいた本文をお預かりします。これらは、お返事や情報の確認のためだけに使い、ご本人の同意なく第三者へ渡すことはありません。やり取りが終わり、保管の必要がなくなったものは適宜削除します。
        </p>
      </section>

      <section className="py-9">
        <SectionHeading title="クッキーとアクセス解析" note="追跡はしません" />
        <p className="mt-4 text-[14.5px] leading-[1.9] text-umber">
          広告や行動追跡を目的としたクッキーは使用していません。個人を狙って広告を出したり、あなたの閲覧履歴を売り渡したりすることは、この先も行いません。もし将来、混雑ぐあいを知るための簡単なアクセス集計を導入する場合は、個人が特定できない形にとどめ、このページに追記します。
        </p>
      </section>

      <section className="py-4">
        <SectionHeading title="外部へのリンク" note="よそのサイトの方針" />
        <p className="mt-4 text-[14.5px] leading-[1.9] text-umber">
          現地写真の出典である
          <a
            href="https://commons.wikimedia.org/"
            target="_blank"
            rel="noreferrer"
            className="text-vermillion"
          >
            ウィキメディア・コモンズ
          </a>
          をはじめ、当サイトには外部サイトへのリンクがあります。リンク先での情報の取り扱いは、それぞれのサイトの方針によります。当サイトのポリシーは、あくまで当サイト内での話とお考えください。
        </p>
      </section>

      <section className="border-t border-ink/20 py-9">
        <SectionHeading title="お問い合わせ" note="気になることがあれば" />
        <p className="mt-4 text-[14.5px] leading-[1.9] text-umber">
          このポリシーや、あなたの情報の取り扱いについて気になることがあれば、
          <Link href="/contact" className="text-vermillion">お問い合わせフォーム</Link>
          からお気軽にご連絡ください。内容によっては、より分かりやすい形へと本ページを見直します。
        </p>
        <p className="mt-3 font-mono text-[11px] leading-relaxed text-stone">
          ※ この文面は運営有志による下書きで、法律家による確認・ネイティブ校正を経たものではありません。
        </p>
      </section>
    </div>
  );
}
