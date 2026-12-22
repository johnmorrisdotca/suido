---
title: "Developing the package"
section: how-to
order: 8
description: "The commands that build and test the package, and how the pictures are taken."
---

## Development

`pnpm check` runs Biome, strict TypeScript, the build, Vitest with a coverage floor, and package and size checks. Use an official Node.js build for consistent gzip sizes. CI also runs Playwright with axe scans and Linux Chromium screenshots.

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

The pictures are taken on the maintainer's Mac and are retaken only when the look changes; they are in `docs/images` and are not in the package that npm installs.
