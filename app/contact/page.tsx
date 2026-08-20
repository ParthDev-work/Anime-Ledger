import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Stamp } from "@/components/ui";

export const metadata: Metadata = {
  title: "投稿・お問い合わせ",
  description:
    "見つけた聖地の投稿や、アーカイブへのお問い合わせはこちらから。内容は公開前に元の一場面と照らし合わせて確認します。",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-slip animate-settle px-6 pb-16">
      <section className="border-ink/20 px-2 py-9 sm:border-l sm:border-r sm:px-8">
        <div className="mb-6 flex items-start justify-between border-b-2 border-ink pb-4">
          <div>
            <div className="mb-2 font-mono text-[11px] tracking-label text-vermillion">投稿票</div>
            <h1 className="m-0 font-mincho text-[28px] font-extrabold sm:text-[32px]">
              見つけた場面を、ここにピン留め
            </h1>
          </div>
          <Stamp kanji="投稿" className="h-[58px] w-[58px] flex-none !rounded-full" />
        </div>
        <p className="mb-7 text-[13.5px] leading-[1.8] text-umber">
          作中の一枚と、その舞台になった実在の場所。心当たりがあれば、分かる範囲で教えてください。お問い合わせもこのフォームからどうぞ。
        </p>
        <ContactForm />
      </section>
    </div>
  );
}
