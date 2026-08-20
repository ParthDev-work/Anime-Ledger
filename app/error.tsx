"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex max-w-shell animate-settle flex-col items-center justify-center px-6 py-24 text-center">
      <div className="mb-6 flex h-20 w-20 -rotate-6 items-center justify-center rounded-md border-2 border-ink">
        <span className="font-mincho text-3xl font-extrabold text-ink">滞</span>
      </div>
      <div className="mb-2 font-mono text-[11px] tracking-label text-stone">
        エラーが発生しました
      </div>
      <h1 className="m-0 font-mincho text-[30px] font-extrabold">
        少し道が塞がれているようです
      </h1>
      <p className="mx-auto mt-3 max-w-md text-[14.5px] leading-[1.85] text-umber">
        予期しない不具合が起きました。もう一度読み込むと、たいていは通れるようになります。
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-7 border border-ink bg-vermillion px-5 py-2.5 font-mincho text-sm font-bold !text-paper hover:!text-paper"
      >
        もう一度読み込む
      </button>
    </div>
  );
}
