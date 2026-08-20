import type { Series } from "@/lib/types";

/**
 * ⚠️ 下書きシードデータ (DRAFT SEED) — ネイティブ校正前。
 * 作品名は実在するが、監督名・年などの一部は暫定値。公開前に事実確認と
 * ネイティブ話者による校正を行うこと（BUILD_PLAN P2）。画像は仮の
 * プレースホルダーを指しており、著作物の実素材は含まない。
 */
export const series: Series[] = [
  {
    slug: "kimi-no-na-wa",
    title: "君の名は。",
    reading: "きみのなは",
    year: 2016,
    director: "新海誠",
    prefectures: ["東京都", "岐阜県"],
    blurb: "都市と山あいの町を、黄昏と石段が結ぶ。作中の光をそのまま探しに。",
    keyVisual: "/locations/suga-jinja.jpg",
    keyVisualAlt: "「君の名は。」の舞台、須賀神社の石段",
  },
  {
    slug: "slam-dunk",
    title: "スラムダンク",
    reading: "すらむだんく",
    year: 1993,
    director: "（確認中）",
    prefectures: ["神奈川県"],
    blurb: "海沿いを走る江ノ電と踏切。あのオープニングの一瞬が、ここにある。",
    keyVisual: "/locations/kamakura-koko-mae.jpg",
    keyVisualAlt: "「スラムダンク」の舞台、鎌倉高校前の踏切",
  },
  {
    slug: "kotonoha-no-niwa",
    title: "言の葉の庭",
    reading: "ことのはのにわ",
    year: 2013,
    director: "新海誠",
    prefectures: ["東京都"],
    blurb: "雨の御苑、東屋のあずまや。長靴と、まだ言葉にならない距離の話。",
    keyVisual: "/locations/shinjuku-gyoen.jpg",
    keyVisualAlt: "「言の葉の庭」の舞台、新宿御苑の東屋",
  },
  {
    slug: "k-on",
    title: "けいおん！",
    reading: "けいおん",
    year: 2009,
    director: "山田尚子",
    prefectures: ["滋賀県"],
    blurb: "廃校を免れた木造校舎が、放課後の部室になった。階段の手すりまで見覚えがある。",
    keyVisual: "/locations/toyosato-shogakko.jpg",
    keyVisualAlt: "「けいおん！」の舞台、豊郷小学校旧校舎",
  },
  {
    slug: "lucky-star",
    title: "らき☆すた",
    reading: "らきすた",
    year: 2007,
    director: "（確認中）",
    prefectures: ["埼玉県"],
    blurb: "巡礼という言葉を根づかせた神社。夏祭りの鳥居は、今も参拝者を迎える。",
    keyVisual: "/locations/washinomiya-jinja.jpg",
    keyVisualAlt: "「らき☆すた」の舞台、鷲宮神社の鳥居",
  },
  {
    slug: "spirited-away",
    title: "千と千尋の神隠し",
    reading: "せんとちひろのかみかくし",
    year: 2001,
    director: "宮崎駿",
    prefectures: ["愛媛県"],
    blurb: "湯屋を思わせる本館。※制作側は明言していない、あくまで「面影」の話として。",
    keyVisual: "/locations/dogo-onsen.jpg",
    keyVisualAlt: "「千と千尋の神隠し」の面影と語られる道後温泉本館",
  },
  {
    slug: "koe-no-katachi",
    title: "聲の形",
    reading: "こえのかたち",
    year: 2016,
    director: "山田尚子",
    prefectures: ["岐阜県"],
    blurb: "水の都、大垣。橋の上から鯉を見下ろすあの構図を、そのまま辿れる。",
    keyVisual: "/locations/ogaki.jpg",
    keyVisualAlt: "「聲の形」の舞台、大垣・水門川の橋",
  },
  {
    slug: "tenki-no-ko",
    title: "天気の子",
    reading: "てんきのこ",
    year: 2019,
    director: "新海誠",
    prefectures: ["東京都"],
    blurb: "屋上と、路地の自販機。晴れ間を待つ街のかたちが、そこにある。",
    keyVisual: "/locations/tabata.jpg",
    keyVisualAlt: "「天気の子」の界隈、田端の駅前",
  },
];

export function getSeries(slug: string): Series | undefined {
  return series.find((s) => s.slug === slug);
}
