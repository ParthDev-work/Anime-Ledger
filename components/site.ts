/** Site-wide constants: nav structure and metadata defaults. */

export const SITE = {
  name: "ロケーション・スカウト",
  tagline: "聖地巡礼アーカイブ",
  description:
    "アニメの一場面と、その舞台になった日本の実在の風景を一枚ずつ照らし合わせる、ファンによる聖地巡礼アーカイブ。構図・光・時間まで、現地でそのまま辿れるように。",
} as const;

/** Primary masthead navigation (ported from the export's Home/Index/Map/Works). */
export const NAV = [
  { label: "ホーム", href: "/" },
  { label: "一覧", href: "/locations" },
  { label: "地図", href: "/locations?view=map" },
  { label: "作品", href: "/series" },
] as const;

/** Footer link clusters. */
export const FOOTER_LINKS = [
  { label: "作品一覧", href: "/series" },
  { label: "巡礼リスト", href: "/locations" },
  { label: "ジャーナル", href: "/journal" },
  { label: "よくある質問", href: "/faq" },
  { label: "について", href: "/about" },
  { label: "お問い合わせ", href: "/contact" },
  { label: "プライバシー", href: "/privacy" },
  { label: "利用規約", href: "/terms" },
] as const;
