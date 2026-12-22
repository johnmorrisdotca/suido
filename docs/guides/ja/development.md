---
title: "パッケージの開発"
section: how-to
order: 8
description: "ビルドとテストのコマンド、画像の撮り方です。"
---

## 開発

`pnpm check` は Biome、厳しい TypeScript の確認、ビルド、網羅率の下限を持つ Vitest、パッケージとサイズの確認を実行します。gzip 後のサイズがそろうように、公式の Node.js を使ってください。CI では Playwright も実行し、axe のアクセシビリティ検査と Linux 版 Chromium のスクリーンショット比較をします。

```sh
pnpm install --frozen-lockfile
pnpm check          # the local gate
pnpm lint           # Biome
pnpm test:coverage  # Vitest coverage
pnpm test:package   # pack, install and import it as somebody who installed it would
pnpm site           # build the demo into site/, as the Pages workflow publishes it
node scripts/suido-levels.ts 7x7   # make a size's levels again (about 18 minutes for every size); --marks writes the marks
SUIDO_TEST_PORT=8851 pnpm test:demo  # Playwright in Chromium and WebKit
pnpm test:frameworks  # the README's React, Vue, Svelte, Angular and plain-page examples, built from the tarball and played (needs the network)
pnpm docs:make      # rewrite docs/strings-ja.md after changing a word of the board
pnpm test:readme    # every TypeScript and JavaScript example in this README, type-checked and run
pnpm screenshots:readme   # retake the README's pictures into docs/images (builds the demo first)
```

画像は管理者の Mac で撮り、見た目が変わったときだけ撮り直します。`docs/images` にあり、npm でインストールするパッケージには含まれません。
