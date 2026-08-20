import type { Location, SceneReference } from "./types";
import { locations } from "@/data/locations";
import { series } from "@/data/series";

/** 作中の該当箇所を日本語ラベルにする ("第1期 第7話 · 18:42" など)。 */
export function sceneRefLabel(scene: SceneReference): string {
  const parts: string[] = [];
  if (scene.season != null) parts.push(`第${scene.season}期`);
  if (scene.episode != null) parts.push(`第${scene.episode}話`);
  if (scene.timecode && scene.timecode !== "—") parts.push(scene.timecode);
  return parts.join(" · ") || "作中";
}

/** 都道府県名だけを取り出す ("東京都・四谷" → "東京都")。 */
export function prefectureOf(location: Location): string {
  return location.prefecture.split("・")[0];
}

/** ユニークな都道府県の一覧。 */
export function uniquePrefectures(): string[] {
  return Array.from(new Set(locations.map(prefectureOf)));
}

/** サイト全体の集計値（トップページの統計に使用）。 */
export function siteStats() {
  const sceneCount = locations.length;
  const worksCount = series.length;
  const prefectureCount = uniquePrefectures().length;
  const avgMatch =
    sceneCount === 0
      ? 0
      : Math.round(locations.reduce((sum, l) => sum + l.match, 0) / sceneCount);
  return { sceneCount, worksCount, prefectureCount, avgMatch };
}
