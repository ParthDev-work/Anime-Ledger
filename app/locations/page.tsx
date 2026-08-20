import type { Metadata } from "next";
import LocationsBrowser, { type BrowseLocation } from "@/components/LocationsBrowser";
import { locations } from "@/data/locations";
import { getSeries } from "@/data/series";

export const metadata: Metadata = {
  title: "巡礼リスト",
  description:
    "アニメの舞台になった実在の場所を、作品・都道府県・分類から探せる一覧。地図表示でピンから辿ることもできます。",
};

export default async function LocationsPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const { view } = await searchParams;
  const rows: BrowseLocation[] = locations.map((l) => ({
    ...l,
    seriesTitle: getSeries(l.seriesSlug)?.title ?? "",
  }));

  return (
    <div className="mx-auto max-w-shell animate-settle">
      <LocationsBrowser locations={rows} initialView={view === "map" ? "map" : "grid"} />
    </div>
  );
}
