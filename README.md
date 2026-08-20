# ロケーション・スカウト ／ Location Scout

アニメの一場面と、その舞台になった日本の実在の風景を一枚ずつ照らし合わせる、
フロントエンドのみの聖地巡礼アーカイブ（プロトタイプ）。

- **Stack:** Next.js (App Router) · TypeScript · Tailwind CSS
- **Rendering:** Server Components by default; interactivity is isolated to small client islands
  (index の絞り込み／地図切替、比較スライダー、FAQ アコーディオン、モバイルナビ、投稿フォーム）
- **Backend:** なし（データは `data/*.ts` の型付きローカルデータ）

## 画像について

- 現地の写真は [Wikimedia Commons](https://commons.wikimedia.org/) の
  クリエイティブ・コモンズ画像（`public/locations/`、クレジットは `data/imageCredits.ts`）。
- 「作中」側は著作権のため実スチルを使わず、当リポジトリで描いたオリジナルの線画
  （`public/anime-sketch/`）で代替しています。

## ローカル開発

```bash
npm install
npm run dev        # http://localhost:3000
```

その他のスクリプト:

```bash
npm run build      # 本番ビルド
npm run start      # ビルド済み出力を配信
npm run typecheck  # tsc --noEmit（strict）
npm run lint       # next lint
```

> 補足: `npm run dev` の初回コンパイルは Google Fonts の取得を伴うため少し時間がかかります。
> `npm run build` でフォントがキャッシュされると以降は高速になります。

## Vercel へのデプロイ

このリポジトリは追加設定なしで Vercel にデプロイできます。

1. リポジトリを Vercel の "New Project" からインポート
   （Framework は Next.js が自動検出されます）。
2. Build Command / Output はデフォルトのまま（`next build`）。環境変数は不要です。
3. Deploy。

CLI から:

```bash
npm i -g vercel
vercel          # プレビュー
vercel --prod   # 本番
```

### 環境変数（任意）

| 変数 | 用途 |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | OG/メタデータの絶対URL。未設定時は Vercel の `VERCEL_URL`、なければ `http://localhost:3000` を使用 |

## ディレクトリ

```
app/            ルーティングとページ（App Router）
components/      共有 UI・クライアントアイランド
data/           型付きコンテンツ（locations / series / journal / imageCredits）
lib/            型と小さなユーティリティ
public/         画像（locations の実写・anime-sketch の線画・placeholders）
```
