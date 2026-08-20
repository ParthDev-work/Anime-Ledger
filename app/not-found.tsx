import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-shell animate-settle flex-col items-center justify-center px-6 py-24 text-center">
      <div className="mb-6 flex h-20 w-20 -rotate-6 items-center justify-center rounded-md border-2 border-vermillion">
        <span className="font-mincho text-3xl font-extrabold text-vermillion">迷</span>
      </div>
      <div className="mb-2 font-mono text-[11px] tracking-label text-stone">404 ／ ページが見つかりません</div>
      <h1 className="m-0 font-mincho text-[30px] font-extrabold">道に迷ったようです</h1>
      <p className="mx-auto mt-3 max-w-md text-[14.5px] leading-[1.85] text-umber">
        お探しのページは、移動したか、もともと存在しないかもしれません。巡礼リストから、もう一度たどってみてください。
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/" className="border border-ink bg-ink px-5 py-2.5 font-mincho text-sm font-bold !text-paper hover:!text-paper">
          ホームへ
        </Link>
        <Link href="/locations" className="border border-ink px-5 py-2.5 font-mincho text-sm font-semibold !text-ink hover:bg-ink hover:!text-paper">
          巡礼リストへ
        </Link>
      </div>
    </div>
  );
}
