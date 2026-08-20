"use client";

import { useState } from "react";

const CONTACT_EMAIL = "info@location-scout.example";

const PREFECTURES = [
  "北海道", "東京都", "神奈川県", "埼玉県", "千葉県", "静岡県", "岐阜県",
  "滋賀県", "京都府", "大阪府", "愛媛県", "その他",
];

/**
 * Submission / contact form. Frontend-only: no backend. "送る" composes a
 * mailto: link from the field state — the fields themselves are the only
 * interactive part (client island).
 */
export default function ContactForm() {
  const [anime, setAnime] = useState("");
  const [scene, setScene] = useState("");
  const [prefecture, setPrefecture] = useState("");
  const [locationRef, setLocationRef] = useState("");
  const [notes, setNotes] = useState("");

  const labelCls =
    "mb-1.5 block font-mono text-[11px] tracking-cap text-stone";
  const lineCls =
    "w-full border-b border-ink bg-transparent px-0.5 py-2 text-sm text-ink placeholder:text-clay focus:border-vermillion focus:outline-none";

  const mailto = () => {
    const subject = `【投稿】${anime || "作品名未記入"}／${scene || "場面名未記入"}`;
    const body = [
      `作品名：${anime}`,
      `場面名：${scene}`,
      `都道府県：${prefecture}`,
      `位置（地図リンク・住所）：${locationRef}`,
      "",
      "巡礼メモ：",
      notes,
    ].join("\n");
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = mailto();
      }}
    >
      {/* image drop zones — decorative (frontend only, no upload) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          { label: "現実の写真", accent: "text-indigo" },
          { label: "作中のスチル", accent: "text-vermillion" },
        ].map((z) => (
          <div key={z.label}>
            <div className={`mb-2 font-mono text-[11px] tracking-cap ${z.accent}`}>{z.label}</div>
            <div className="flex h-[150px] items-center justify-center border border-dashed border-ink/40 bg-slot-bg text-center text-xs text-clay">
              写真は準備中（本文にリンクを添えてください）
            </div>
          </div>
        ))}
      </div>

      <div>
        <label className={labelCls} htmlFor="anime">作品名</label>
        <input id="anime" value={anime} onChange={(e) => setAnime(e.target.value)} className={lineCls} placeholder="作品のタイトルを入力…" />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="scene">場面名</label>
          <input id="scene" value={scene} onChange={(e) => setScene(e.target.value)} className={lineCls} placeholder="屋上で再会する場面…" />
        </div>
        <div>
          <label className={labelCls} htmlFor="pref">都道府県</label>
          <select id="pref" value={prefecture} onChange={(e) => setPrefecture(e.target.value)} className={`${lineCls} appearance-none`}>
            <option value="">選択…</option>
            {PREFECTURES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelCls} htmlFor="loc">位置</label>
        <input id="loc" value={locationRef} onChange={(e) => setLocationRef(e.target.value)} className={lineCls} placeholder="地図のリンクか住所を貼り付け…" />
      </div>

      <div>
        <label className={labelCls} htmlFor="notes">巡礼メモ</label>
        <textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={4}
          className="w-full border border-ink bg-paper-2 p-3 text-sm text-ink placeholder:text-clay focus:border-vermillion focus:outline-none"
          placeholder="おすすめの時間帯、行き方、現地でのマナーなど…"
        />
      </div>

      <button
        type="submit"
        className="mt-2 w-full bg-vermillion py-3.5 font-mincho text-[15px] font-bold !text-paper hover:!text-paper"
      >
        内容を確認して送る →
      </button>
      <p className="m-0 text-center text-xs text-stone">
        送信するとメールソフトが開きます。公開前に、元の一場面と照らし合わせて確認します。
      </p>
    </form>
  );
}
