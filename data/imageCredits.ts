/**
 * Attribution for the real-location photographs used across the site.
 * All are from Wikimedia Commons under the licenses noted below; CC BY / CC BY-SA
 * require visible credit, rendered via <PhotoCredit> wherever the photo appears.
 * Keyed by the image's public path.
 */
export interface ImageCredit {
  author: string;
  license: string;
  source: string;
}

export const IMAGE_CREDITS: Record<string, ImageCredit> = {
  "/locations/suga-jinja.jpg": {
    author: "Harani0403",
    license: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Suga_Jinjya_2012_Yotsuya_Tokyo.JPG",
  },
  "/locations/kamakura-koko-mae.jpg": {
    author: "IZUMI SAKAI",
    license: "Copyrighted free use",
    source: "https://commons.wikimedia.org/wiki/File:Kamakura_highschool.jpg",
  },
  "/locations/shinjuku-gyoen.jpg": {
    author: "Basile Morin",
    license: "CC BY-SA 4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Wooden_footbridge_in_Shinjuku_Gyoen_National_Garden,_Tokyo,_Japan,_a_sunny_day_with_blue_sky.jpg",
  },
  "/locations/toyosato-shogakko.jpg": {
    author: "Takipoint123",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Old_Toyosato_Elementary_School_Clubroom.jpg",
  },
  "/locations/washinomiya-jinja.jpg": {
    author: "Peter Schlömer",
    license: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Washinomiya_Shrine_7414_torii_from_inside.JPG",
  },
  "/locations/dogo-onsen.jpg": {
    author: "z tanuki",
    license: "CC BY 3.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Dogo_Onsen_Honkan_(Main_building),_%E9%81%93%E5%BE%8C%E6%B8%A9%E6%B3%89_%E6%9C%AC%E9%A4%A8_-_panoramio_(7).jpg",
  },
  "/locations/ogaki.jpg": {
    author: "ウィキ新幹線画像プロジェクト近江担当",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Suimongawa_bridge.jpg",
  },
  "/locations/tabata.jpg": {
    author: "Syced",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Tabata_station_2.jpg",
  },
};

export function creditFor(src: string): ImageCredit | undefined {
  return IMAGE_CREDITS[src];
}
