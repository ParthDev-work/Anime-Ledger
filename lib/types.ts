/**
 * Core entity types for Anime Location Scout.
 * Content is authored in `data/*.ts` against these shapes. Frontend-only —
 * nothing here is fetched from a backend.
 */

/** Geographic coordinate for a pinned scene. */
export interface Coordinates {
  lat: number;
  lng: number;
}

/** Where in the source work a scene appears. */
export interface SceneReference {
  /** シーズン番号 (e.g. 1). Optional for films. */
  season?: number;
  /** 話数 (e.g. 7). Optional for films. */
  episode?: number;
  /** タイムコード, "18:42" 形式. */
  timecode: string;
}

/** A single "行き方" step on a location detail page. */
export interface DirectionStep {
  /** 見出し, e.g. "電車で". */
  label: string;
  /** 本文. */
  body: string;
}

/** An anime / film whose real-world locations are catalogued. */
export interface Series {
  slug: string;
  /** 作品名 (Japanese), e.g. "君の名は。". */
  title: string;
  /** 読み (kana), for sorting / furigana. */
  reading: string;
  /** 公開・放送年. */
  year: number;
  /** 監督名. */
  director: string;
  /** 舞台となる都道府県. */
  prefectures: string[];
  /** 一言紹介 (field-note voice). */
  blurb: string;
  /** キービジュアル画像パス (public/). */
  keyVisual: string;
  keyVisualAlt: string;
}

/** A real location matched to an anime scene. */
export interface Location {
  slug: string;
  /** 通し番号, e.g. "01". */
  no: string;
  /** 対応する作品の slug. */
  seriesSlug: string;
  /** 場面名 (Japanese), e.g. "黄昏の石段". */
  sceneTitle: string;
  /** 実在の場所名 (Japanese), e.g. "須賀神社". */
  placeName: string;
  /** 場所名の読み (kana), for furigana. */
  placeReading: string;
  /** 都道府県・エリア表記, e.g. "東京都・四谷". */
  prefecture: string;
  /** 緯度経度. */
  coordinates: Coordinates;
  /** 一致率 (0–100). */
  match: number;
  /** 作中の該当箇所. */
  scene: SceneReference;
  /** 分類タグ, e.g. "定番" / "隠れた名所". */
  tag: string;
  /** 最寄り駅とアクセス, e.g. "四谷三丁目駅から徒歩5分". */
  access: string;
  /** おすすめの時間帯 / 光. */
  bestLight: string;
  /** 入場可否メモ, e.g. "無料・公開". */
  admission: string;
  /** 現地の実写写真パス (public/). */
  realImage: string;
  realImageAlt: string;
  /** 作中の一場面画像パス (public/). */
  animeImage: string;
  animeImageAlt: string;
  /** スカウトのフィールドノート (本文). */
  note: string;
  /** 行き方の手順. */
  directions: DirectionStep[];
}

/** A journal / field-notes article. */
export interface JournalEntry {
  slug: string;
  /** 記事タイトル. */
  title: string;
  /** 公開日, ISO 形式 "2026-08-01". */
  date: string;
  /** 分類, e.g. "巡礼記" / "作法". */
  category: string;
  /** リード文 / 抜粋. */
  excerpt: string;
  /** カバー画像パス (public/). */
  cover: string;
  coverAlt: string;
  /** 本文段落. */
  body: string[];
}
