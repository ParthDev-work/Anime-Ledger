import Image from "next/image";
import type { ReactNode } from "react";
import { creditFor } from "@/data/imageCredits";

/** Section heading: bold mincho title with a small vermillion note, ruled underline. */
export function SectionHeading({
  title,
  note,
  right,
}: {
  title: string;
  note?: string;
  right?: ReactNode;
}) {
  return (
    <div className="mb-1 flex items-end justify-between border-b-2 border-ink pb-2.5">
      <div className="flex items-baseline gap-3">
        <h2 className="m-0 font-mincho text-2xl font-extrabold">{title}</h2>
        {note ? (
          <span className="font-mincho text-base text-vermillion">{note}</span>
        ) : null}
      </div>
      {right}
    </div>
  );
}

/** Four corner registration marks, ported from the hero's crop guides. */
export function RegistrationMarks() {
  return (
    <>
      <span className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 border-l border-t border-ink" />
      <span className="pointer-events-none absolute right-2.5 top-2.5 h-3.5 w-3.5 border-r border-t border-ink" />
      <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b border-l border-ink" />
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b border-r border-ink" />
    </>
  );
}

/** Hanko-style stamp: kanji over an optional small caption, tilted. */
export function Stamp({
  kanji,
  caption,
  className = "",
}: {
  kanji: string;
  caption?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex -rotate-[7deg] flex-col items-center justify-center rounded-md border-2 border-vermillion ${className}`}
    >
      <span className="font-mincho text-2xl font-extrabold leading-none text-vermillion">
        {kanji}
      </span>
      {caption ? (
        <span className="mt-0.5 font-mono text-[8px] tracking-cap text-vermillion">
          {caption}
        </span>
      ) : null}
    </div>
  );
}

/** Small side-by-side 現実／作中 thumbnail pair used in index rows. Height set by caller. */
export function ComparePair({
  realSrc,
  realAlt,
  animeSrc,
  animeAlt,
  className = "",
}: {
  realSrc: string;
  realAlt: string;
  animeSrc: string;
  animeAlt: string;
  className?: string;
}) {
  return (
    <div
      className={`grid grid-cols-2 gap-px border border-ink bg-ink ${className}`}
    >
      <div className="relative overflow-hidden bg-slot-bg">
        <Image src={realSrc} alt={realAlt} fill sizes="80px" className="object-cover" />
      </div>
      <div className="relative overflow-hidden bg-slot-bg">
        <Image src={animeSrc} alt={animeAlt} fill sizes="80px" className="object-cover" />
      </div>
    </div>
  );
}

/** Match-rate value in the nautical-blue mono treatment. */
export function MatchValue({ value }: { value: number }) {
  return <span className="font-mono text-indigo">{value}%</span>;
}

/** Attribution caption for a real photo (Wikimedia Commons). Renders nothing if unknown. */
export function PhotoCredit({
  src,
  className = "",
}: {
  src: string;
  className?: string;
}) {
  const credit = creditFor(src);
  if (!credit) return null;
  return (
    <p className={`m-0 font-mono text-[10px] leading-relaxed text-stone ${className}`}>
      写真：{credit.author}（
      <a href={credit.source} target="_blank" rel="noreferrer" className="!text-stone underline">
        Wikimedia Commons
      </a>
      ・{credit.license}）
    </p>
  );
}
