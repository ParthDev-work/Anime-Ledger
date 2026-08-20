import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MediaSlot from "@/components/MediaSlot";
import { PhotoCredit } from "@/components/ui";
import { journal, getJournalEntry } from "@/data/journal";

export function generateStaticParams() {
  return journal.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalEntry(slug);
  if (!entry) return { title: "見つかりませんでした" };
  return {
    title: entry.title,
    description: entry.excerpt,
    openGraph: {
      title: entry.title,
      description: entry.excerpt,
      type: "article",
      images: [entry.cover],
    },
  };
}

export default async function JournalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getJournalEntry(slug);
  if (!entry) notFound();

  return (
    <div className="mx-auto max-w-slip animate-settle px-6 pb-16">
      <div className="border-b border-ink/20 py-3.5">
        <Link href="/journal" className="lnk font-mono text-xs tracking-cap !text-ink">
          ← ジャーナルへ戻る
        </Link>
      </div>

      <article className="py-8">
        <div className="mb-3 flex items-center gap-3 font-mono text-[11px] text-stone">
          <span className="border border-ink/30 px-1.5 py-0.5 text-vermillion">{entry.category}</span>
          <span>{entry.date.replaceAll("-", ".")}</span>
        </div>
        <h1 className="m-0 font-mincho text-[30px] font-extrabold leading-[1.2] sm:text-[36px]">
          {entry.title}
        </h1>

        <MediaSlot
          src={entry.cover}
          alt={entry.coverAlt}
          className="my-7 h-[220px] border border-ink sm:h-[320px]"
          sizes="(max-width: 768px) 100vw, 760px"
          priority
        />
        <PhotoCredit src={entry.cover} className="-mt-5 mb-7" />

        <div className="space-y-6">
          {entry.body.map((para, i) => (
            <p key={i} className="m-0 text-[15px] leading-[1.95] text-umber">
              {para}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
}
