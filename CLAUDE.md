# Portfolio Site - one code

## Overview

フリーランスのフロントエンドエンジニア「one code」のポートフォリオサイト。

## Tech Stack

- **Framework**: Astro (SSG, 完全静的)
- **Hosting**: GitHub Pages
- **Articles**: Astro Content Collections (Markdown)
- **Animation**: GSAP (SVGドットのランダム点滅・記号表示演出)
- **Page Transitions**: Astro View Transitions
- **Styling**: vanilla CSS (Astro scoped)
- **Package Manager**: pnpm (バージョンは `package.json` の `packageManager` で固定)
- **Node.js**: LTS (バージョンは `.node-version` で固定)
- **TypeScript**: strict mode

## Fonts (self-hosted)

- **Geo**: ロゴ・装飾的見出し
- **Space Mono**: 英字見出し・コード的要素
- **Noto Sans JP**: 日本語本文・UI

## Project Structure

```
src/
├── assets/fonts/      # セルフホストフォント (woff)
├── assets/images/     # 画像
├── assets/svg/        # SVGファイル (ドットグリッド等)
├── components/        # Astroコンポーネント
├── content/notes/     # 記事 (Markdown)
├── layouts/           # BaseLayout (共通ヘッダー/メタ/View Transitions)
├── pages/             # ページ
├── scripts/           # 複数ページで共有するクライアントスクリプト (ページ表示/退場アニメーション等)
└── styles/            # global.css, variables.css
```

## Design

- グリッドベースのレイアウト (10カラム, gap 12px)
- コンテナ最大幅 1600px, ブラウザ余白 32px
- PCでは各ページ `min-height: 100dvh` の1画面完結型 (高さ不足時は自然にスクロール)
- モノスペースフォント
- カラー: グレーベース + オレンジアクセント
- 左下にSVGドットグリッド: ランダム点滅 → 特定の記号表示のアニメーション
- font-size は `clamp()` + `rem` で指定

## Breakpoints

- PC: 1200px〜 (10列グリッド)
- タブレット: 768〜1199px (SP同様の flex-column。ブラウザ余白は PC と同じ 32px、Header に GitHub リンクあり、Top の works/notes はカルーセルではなく grid 配置)
- スマホ: 〜767px (ブラウザ余白 12px、Header は GitHub なし、Top の works/notes は横スクロールカルーセル)

## Pages

- **Top**: About / Works / Notes を一覧表示
- **About**: 自己紹介
- **Works**: 実績一覧
- **Notes**: 記事一覧 (mdで管理)

## Accessibility

- セマンティックHTML (`<nav>`, `<main>`, `<article>`, `<section>` など)
- `aria-label` / `aria-labelledby` を対話要素に付与
- キーボード操作対応 (フォーカス管理, Tab順序, Escでモーダル閉じる等)
- `:focus-visible` によるフォーカスの視認性確保
- 画像の `alt` 属性
- カラーコントラスト比 WCAG AA 以上

## Theme

- ライト / ダークモード対応 (`prefers-color-scheme`)
- `<meta name="theme-color">` でブラウザUIの色をテーマに合わせる
- CSS custom properties でカラートークンを管理

## Performance / SEO

- Lighthouse 全カテゴリで高スコアを目指す
- 適切な `<meta>` / OGP タグ
- フォント最適化 (`font-display: swap` など)

## Conventions

- **ESLint**: flat config (`eslint.config.js`) — `@eslint/js` + `typescript-eslint` + `eslint-plugin-astro`
- **Prettier**: セミコロンあり, シングルクォート, タブ幅2, `prettier-plugin-astro`
- **VSCode**: 保存時に Prettier フォーマット + ESLint 自動修正
- **husky + lint-staged**: コミット時にステージ済みファイルへ ESLint + Prettier 実行

### pnpm のバージョン

`package.json` の `packageManager` が唯一の正。ローカル (corepack) / `ci.yml` / `deploy.yml` の3者がすべてここを参照するため、**ワークフロー側にバージョンを書かない**。

上げるときは次の1コマンドで `packageManager` を書き換える:

```bash
corepack use pnpm@latest
pnpm install --frozen-lockfile && pnpm lint && pnpm build  # 動作確認
```

- 自動では上がらない。Dependabot もこのフィールドは更新しない (dependabot-core#4830 で要望が上がっているが未実装)
- この1行を変えるとローカル・CI・deploy が同時に移る
- ビルドスクリプトの実行許可は `pnpm-workspace.yaml` の `allowBuilds` で管理する (supply chain 対策のため必要なパッケージだけを名指しで許可する)

### Node.js のバージョン

`.node-version` (メジャーのみ, 例: `24`) が唯一の正。`ci.yml` は `node-version-file` で、`deploy.yml` は読み取りステップ経由で `withastro/action` に渡すため、**ワークフロー側にバージョンを書かない**。

- 上げるときは `.node-version` と `package.json` の `engines.node` (下限) を合わせて書き換え、`pnpm install --frozen-lockfile && pnpm lint && pnpm build` で確認する
- LTS のみを使う。EOL は [nodejs/Release](https://github.com/nodejs/Release) で確認する
- ローカルの nodebrew は `.node-version` を読まないので、`nodebrew use v<メジャー>` で手動で合わせる
- Node 25 以降は corepack が同梱されない。手元で切り替えたら `npm install -g corepack && corepack enable` で入れる

## Components

- 1コンポーネント1役割 (Single Responsibility)
- 命名は PascalCase (`Header.astro`, `DotGrid.astro`)
- 親子間のスタイルは互いに干渉しない
  - 親は子の内部スタイルに手を出さない
  - 子は配置 (margin, position) を自分で持たない — 配置は親が制御する
- スタイルは各 `.astro` の scoped CSS で閉じる、共有変数は `variables.css` から参照
- Props は明示的に `interface Props` で型定義する
