"use client";

import { useState } from "react";
import Image from "next/image";

interface SceneCompareProps {
  realImage: string;
  realAlt: string;
  animeImage: string;
  animeAlt: string;
  /** 作中の該当箇所ラベル, e.g. "第1期 第7話 · 18:42". */
  sceneRef: string;
}

/**
 * The location detail comparison. Client island: toggles between a split
 * side-by-side view and an overlay reveal-slider, mirroring the export's
 * two hero variants.
 */
export default function SceneCompare({
  realImage,
  realAlt,
  animeImage,
  animeAlt,
  sceneRef,
}: SceneCompareProps) {
  const [mode, setMode] = useState<"split" | "reveal">("split");
  const [reveal, setReveal] = useState(52);

  return (
    <div>
      <div className="mb-3 flex border border-ink" style={{ width: "max-content" }}>
        <button
          type="button"
          onClick={() => setMode("split")}
          className={`px-4 py-1.5 font-mincho text-[13px] font-semibold ${
            mode === "split" ? "bg-ink text-paper" : "text-ink"
          }`}
        >
          並べて
        </button>
        <button
          type="button"
          onClick={() => setMode("reveal")}
          className={`border-l border-ink px-4 py-1.5 font-mincho text-[13px] font-semibold ${
            mode === "reveal" ? "bg-ink text-paper" : "text-ink"
          }`}
        >
          重ねて
        </button>
      </div>

      {mode === "split" ? (
        <div className="grid grid-cols-2 gap-3.5">
          <figure className="m-0">
            <div className="mb-2 flex items-center gap-2">
              <span className="h-[9px] w-[9px] bg-indigo" />
              <span className="font-mono text-[11px] tracking-cap">現実</span>
            </div>
            <div className="relative h-[240px] border border-ink bg-slot-bg sm:h-[320px]">
              <Image src={realImage} alt={realAlt} fill sizes="(max-width:768px) 50vw, 380px" className="object-cover" />
            </div>
          </figure>
          <figure className="m-0">
            <div className="mb-2 flex items-center gap-2">
              <span className="h-[9px] w-[9px] bg-vermillion" />
              <span className="font-mono text-[11px] tracking-cap">作中</span>
            </div>
            <div className="relative h-[240px] border border-ink bg-slot-bg sm:h-[320px]">
              <Image src={animeImage} alt={animeAlt} fill sizes="(max-width:768px) 50vw, 380px" className="object-cover" />
              <div className="absolute right-0 top-0 bg-vermillion px-2 py-0.5 font-mono text-[10px] text-paper">
                {sceneRef}
              </div>
            </div>
          </figure>
        </div>
      ) : (
        <div className="relative h-[280px] overflow-hidden border border-ink bg-slot-bg sm:h-[380px]">
          <Image src={realImage} alt={realAlt} fill sizes="(max-width:768px) 100vw, 760px" className="object-cover" />
          <div
            className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-vermillion"
            style={{ width: `${reveal}%` }}
          >
            {/* keep the anime frame at full panel width so it doesn't squash */}
            <div className="absolute inset-y-0 left-0 h-full w-screen max-w-[760px]">
              <Image src={animeImage} alt={animeAlt} fill sizes="760px" className="object-cover" />
            </div>
          </div>
          <div className="absolute left-2.5 top-2.5 bg-paper px-2 py-0.5 font-mono text-[10px] tracking-cap text-ink">
            現実
          </div>
          <div className="absolute right-2.5 top-2.5 bg-vermillion px-2 py-0.5 font-mono text-[10px] text-paper">
            作中 {sceneRef}
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={reveal}
            aria-label="作中と現実の切り替え"
            onChange={(e) => setReveal(Number(e.target.value))}
            className="absolute inset-x-4 bottom-4 w-[calc(100%-2rem)] cursor-ew-resize accent-vermillion"
          />
        </div>
      )}
    </div>
  );
}
