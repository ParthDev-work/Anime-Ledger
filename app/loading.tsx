export default function Loading() {
  return (
    <div className="mx-auto flex max-w-shell items-center justify-center px-6 py-32">
      <div className="flex flex-col items-center gap-4">
        <div className="flex h-14 w-14 animate-pulse -rotate-6 items-center justify-center rounded-full border-2 border-vermillion">
          <span className="font-mincho text-xl font-extrabold text-vermillion">聖</span>
        </div>
        <div className="font-mono text-[11px] tracking-label text-stone">読み込み中…</div>
      </div>
    </div>
  );
}
