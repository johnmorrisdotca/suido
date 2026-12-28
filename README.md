<p align="center"><a href="https://johnmorrisdotca.github.io/suido/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/thumbnail.png" alt="Suido: three 8×8 pipe boards, one half way with its leaks, one with several pumps and one with walls, the water running blue." width="1200"></picture></a></p>

<h1 align="center">Suido <sub>水道</sub> — Pipe-connecting puzzle</h1>

<p align="center"><strong>A pipe puzzle for JavaScript and TypeScript.</strong><br>
Turn the pieces until the water from the pump reaches every drain and nothing is left open. 3,520 fixed levels from easy to hard, in 5×5 to 28×28 and four long pipe shapes, each with exactly one answer, with walls, locked pieces, wrap-around edges, several pumps, drains and inlet-to-outlet paths, and boards of your own with big pieces that fill four squares and squares of four pieces that turn together. Boards as short codes, a solver that counts answers, a seeded generator whose every board has exactly one, a difficulty from 1 to 100 within each size, and the water drawn as SVG that flows along the pipes as they join, played by tap, mouse and keyboard in any page with one call or one tag. No dependencies.</p>

<p align="center"><strong>JavaScript と TypeScript 向けのパイプパズルです。</strong><br>
ポンプの水がすべての排水口に届き、どこにも開いた端が残らないように駒を回します。固定レベルは3,520問で、やさしいものから難しいものまで、5×5から28×28と4種類の細長い形があり、どれも解答は1つだけです。壁、固定駒、端がつながる盤、複数のポンプ、排水口、入口から出口への道があり、自分で作る盤では、4マスを使う大きな駒や、いっしょに回る4つの駒の正方形も使えます。短いコードの盤、解答の数を数えるソルバー、解答が必ず1つになるシード付きのジェネレーター、大きさごとの1から100の難しさがあり、水はつながったパイプに沿って流れる SVG で描きます。どのページでも、呼び出し1つかタグ1つで、タップ、マウス、キーボードで遊べます。依存パッケージはありません。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/suido/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/suido/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/suido"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/suido?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/suido/docs/api/main/index.html"><img alt="46.1 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-46.1%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/suido#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/suido/"><strong>Play the levels →</strong></a> · <a href="https://johnmorrisdotca.github.io/suido/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/suido/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/suido/api.html">API reference</a> · <a href="docs/API.md">Every export</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/hero-desk-light.webp" alt="Level 95 of the 9 by 9 levels, solved, on a desk: the page's header with Docs, the difficulty marks above the board, a square of pale tiles with blue pipes and round drains, all filled with water, and the buttons under it." width="720">
</picture>
<br><em>A solved level on a desk: the water from the pump has reached every drain.<br>パソコン画面で解けたレベル：ポンプの水がすべての排水口に届いています。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/hero-phone-light.webp" alt="A long 8 by 14 level on a phone, in Japanese, the pipes part way filled with water, a padlock on one piece." width="220">
</picture>
<br><em>A long level on a phone, in Japanese, in the device's light or dark.<br>スマートフォンの細長いレベル。日本語表示で、端末のライトとダークに合わせます。</em>
</td>
</tr>
</table>

Suido is the old pipe-rotating puzzle, played with a tap. Every cell holds a
piece of pipe that cannot be moved, only turned. Water comes from a pump,
flows through every opening that meets another, and runs out of any opening
that meets nothing. You win when the water reaches everything it should and
nothing leaks. It is in [the demo](https://johnmorrisdotca.github.io/suido/),
with nothing to install.

Suido は、昔からあるパイプ回しのパズルをタップで遊べるようにしたものです。どのマスにもパイプの駒があり、動かすことはできず、回すことだけできます。水はポンプから出て、向かい合う開口部を通って流れ、何にもつながっていない開口部からは漏れます。水が届くべきところすべてに届き、どこからも漏れなければ成功です。[デモ](https://johnmorrisdotca.github.io/suido/)で、何もインストールせずに遊べます。

## In 30 seconds / 30秒で

```sh
npm install @johnmorrisdotca/suido
```

```ts
import { checkSuidoAnswer, flowOf, makeSuido, newGame, turnAt } from "@johnmorrisdotca/suido";
import { drawSuido } from "@johnmorrisdotca/suido/draw";
import { levelAnswer, loadSuidoLevels } from "@johnmorrisdotca/suido/levels";

const made = makeSuido({ size: 8, difficulty: 70, seed: 7 });   // a board with exactly one answer, about as hard as 70 of 100
made.code;                       // "8x8:…": the board as it is first shown, every piece turned at random
made.difficulty;                 // 1 to 100 among 8×8 boards

let game = newGame(made.code)!;  // a game: how every piece faces now, and how far each has been turned
game = turnAt(game, 12);         // a tap on a cell: a quarter turn clockwise (turnAt(game, 12, -1) the other way)
flowOf(game.start, game.masks);  // where the water has got to, in what order, and where it runs out

checkSuidoAnswer(made.code, made.answer);   // { ok: true }, in O(cells), for a server to trust
const svg = drawSuido(game.start, { masks: game.masks });   // the board as SVG text

const rows = await loadSuidoLevels("8x8");                  // the 256 levels of a size, easiest first, loaded when asked for
checkSuidoAnswer(rows[11][0], levelAnswer(rows[11])!);      // level 12: its board and its one answer
makeSuido({ size: 8, kind: "inlet-outlet", locked: 3, walls: 4, seed: 7 });   // a board of your own, with twists
```

## Who it is for / こんな人向け

- **Puzzle sites and apps** that want the puzzle with the rules already right:
  boards that can be made on the fly from a seed and are each guaranteed one
  answer, a check a server can trust, and a drawing whose water flows.
  **パズルのサイトやアプリ**：ルールが最初から正しく作られたパズルがほしい場合に向いています。シードからその場で盤を作れて、どの盤にも解答が必ず1つだけあります。サーバーで信頼できる確認と、水が流れる描画もあります。
- **Anyone making pipe puzzles of their own**, who wants a solver that counts
  answers, a generator that makes boards with exactly one, and a measure of how
  hard each is.
  **自分でパイプパズルを作る人**：解答の数を数えるソルバー、解答が1つだけの盤を作るジェネレーター、それぞれの難しさを測る仕組みがほしい場合に向いています。

## Features / 機能

Levels, huge boards, twists, big pieces, the generator, the server check and playing in any page are described one by one in [features.md](docs/guides/features.md).

レベル、大きい盤、追加ルール、大きな駒、ジェネレーター、サーバーでの確認、ページで遊ぶ機能は、次のガイドで1つずつ説明しています：[日本語版](docs/guides/ja/features.md)。

### What's in it / 内容

Each picture is a numbered level from [the demo](https://johnmorrisdotca.github.io/suido/), taken with `pnpm screenshots:readme` in light and dark, its water part way. The twists are taught at the 31st, 47th, 63rd, 79th, 95th and 111th level of every size.

どの画像も[デモ](https://johnmorrisdotca.github.io/suido/)の番号付きレベルで、`pnpm screenshots:readme` を使ってライトとダークで撮り、水が途中まで流れた状態です。追加ルールは、どの大きさでも31、47、63、79、95、111番目のレベルで学びます。

<table>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/network-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/network-desk-light.webp" alt="A network level, the water part way along its pipes." width="300">
</picture>
<br><em><strong>A network</strong>: every piece must be wet and nothing may run out.<br><strong>ネットワーク</strong>：すべての駒に水を通し、どこからも漏らしません。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/drains-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/drains-desk-light.webp" alt="A drains level: a few pipes and round drains, the water running from the pump to each." width="300">
</picture>
<br><em><strong>Drains</strong>: only the drains must be reached; spare pieces may face any way.<br><strong>排水口</strong>：排水口にだけ水が届けばよく、余りの駒はどの向きでもかまいません。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/several-pumps-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/several-pumps-desk-light.webp" alt="A level with several pumps, each feeding its own pipes." width="300">
</picture>
<br><em><strong>Several pumps</strong>: each feeds its own pipes.<br><strong>複数のポンプ</strong>：それぞれが自分のパイプに水を流します。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/locked-pieces-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/locked-pieces-desk-light.webp" alt="A level with locked pieces, each marked by a small padlock." width="300">
</picture>
<br><em><strong>Locked pieces</strong> cannot be turned; a padlock marks each.<br><strong>固定駒</strong>は回せません。鍵の印が付いています。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/walls-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/walls-desk-light.webp" alt="A level with walls: thick bars across some edges, which the water cannot cross." width="300">
</picture>
<br><em><strong>Walls</strong>: water cannot cross some edges.<br><strong>壁</strong>：水が越えられない境目があります。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/wrap-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/wrap-desk-light.webp" alt="A level with wrap-around edges, drawn with a dashed red rim." width="300">
</picture>
<br><em><strong>Wrap</strong>: a pipe leaving one side comes in at the other.<br><strong>端がつながる</strong>：片側から出たパイプは反対側から入ります。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/inlet-to-outlet-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/inlet-to-outlet-desk-light.webp" alt="An inlet-to-outlet level: one pump, one drain, a single path between them, decoys left dry." width="300">
</picture>
<br><em><strong>Inlet to outlet</strong>: one path, no branch; decoys stay dry.<br><strong>入口から出口へ</strong>：枝分かれのない一本の道。おとりは乾いたままです。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/long-board-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/long-board-desk-light.webp" alt="A long board, eight columns by fourteen rows." width="300">
</picture>
<br><em><strong>A long board</strong>: 8×14, one of four long shapes.<br><strong>細長い盤</strong>：4種類ある細長い形の1つ、8×14です。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/huge-board-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/huge-board-desk-light.webp" alt="A huge board of twenty by twenty pieces." width="300">
</picture>
<br><em><strong>A huge board</strong>: up to 1,000 pieces, zoomed by a pinch.<br><strong>大きい盤</strong>：最大1,000個の駒。ピンチで拡大します。</em>
</td>
</tr>
</table>

[Build a fixed or daily puzzle embed](https://johnmorrisdotca.github.io/suido/builder.html). Use `grid` and `daily` for the puzzle, `size` and `width` for display, and `theme` and `label` for presentation. The [embed guide](docs/embeds.md) covers properties and event messages.

[固定パズルや日替わりパズルの埋め込みを作る](https://johnmorrisdotca.github.io/suido/builder.html)ページもあります。パズルは `grid` と `daily`、表示の大きさは `size` と `width`、見せ方は `theme` と `label` で指定します。プロパティとイベントのメッセージは[埋め込みガイド](docs/embeds.md)で説明しています。

## Use it in your project / プロジェクトで使う

### Install under another name / 別の名前でインストールする

```sh
npm install pipe-puzzle@npm:@johnmorrisdotca/suido
```

```ts no-check
import { cellChar } from "pipe-puzzle";
console.log(cellChar(3));
```

### Install / インストール

```sh
npm install @johnmorrisdotca/suido
```

```sh
pnpm add @johnmorrisdotca/suido
```

```sh
yarn add @johnmorrisdotca/suido
```

A page with no bundler loads the board as a tag from a CDN, naming the major version so that a release that changes what you use is one you choose:

バンドラーを使わないページでは、CDN から盤をタグとして読み込みます。メジャーバージョンを指定するので、使い方が変わるリリースは自分で選んで取り入れられます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/suido@1/dist/element-define.js"></script>
```

### 1. The API alone, on a server / サーバーで API だけを使う

```ts no-check
import { checkSuidoAnswer } from "@johnmorrisdotca/suido";
import { dailySuidoLevel, levelAnswer, loadSuidoLevels } from "@johnmorrisdotca/suido/levels";

const rows = await loadSuidoLevels("7x7");
const today = dailySuidoLevel("7x7", new Date());   // the level of the day at 7×7: 1 to 256
const row = rows[today! - 1];                       // send row[0], the board, to the browser; keep the answer
checkSuidoAnswer(row[0], answerFromThePlayer);      // { ok: true } or { ok: false, reason }, in O(cells)
levelAnswer(row);                                   // what the player's answer must come to
```

Importing the main entry on a server is safe: it touches no page.

サーバーでメインのエントリーを読み込んでも安全です。ページには一切触れません。

### 2. One tag, no bundler / タグ1つだけ、バンドラーなし

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/suido@1/dist/element-define.js"></script>
<suido-board size="7x7" level="12" chips hints></suido-board>
<script>
  document.querySelector("suido-board").addEventListener("suido-solve", (event) => console.log(event.detail.code));
</script>
```

### 3. A bundler, and a framework / バンドラーとフレームワーク

`import "@johnmorrisdotca/suido/element/define"` once, in code that runs in the browser (or on a server: it registers nothing there), and `<suido-board>` is a tag like any other. The tag draws itself in the page's own DOM, so the page's CSS reaches it. Its attributes are read again when they change, and it speaks through DOM events (`suido-change`, `suido-turn`, `suido-hint`, `suido-turning`, `suido-solve`) that carry a `detail`.

ブラウザで実行するコードで、`import "@johnmorrisdotca/suido/element/define"` を一度読み込みます（サーバーで読み込んでも何も登録しません）。すると `<suido-board>` はほかのタグと同じように使えます。このタグはページ自体の DOM に描くので、ページの CSS が適用されます。属性は変わるたびに読み直され、`detail` を持つ DOM イベント（`suido-change`、`suido-turn`、`suido-hint`、`suido-turning`、`suido-solve`）で知らせます。

```tsx
// React 19: examples/react/Level.tsx
import "@johnmorrisdotca/suido/element/define";

export function Level({ grid = "7x7", level = 12 }: { grid?: string; level?: number }) {
  return <suido-board grid={grid} level={String(level)} hints />;
}
```

```vue
<!-- Vue 3: examples/vue/Level.vue; in vite.config, vue({ template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith("suido-") } } }) -->
<script setup lang="ts">
import "@johnmorrisdotca/suido/element/define";

withDefaults(defineProps<{ grid?: string; level?: number }>(), { grid: "7x7", level: 12 });
</script>

<template>
  <suido-board :grid="grid" :level="level" hints></suido-board>
</template>
```

```svelte
<!-- Svelte 5: examples/svelte/Level.svelte -->
<script lang="ts">
  import "@johnmorrisdotca/suido/element/define";

  let { grid = "7x7", level = 12 }: { grid?: string; level?: number } = $props();
</script>

<suido-board {grid} {level} hints></suido-board>
```

The package is typed, has no dependencies, and only the define entry has an effect. The cookbook is under [Examples](#examples--使用例).

このパッケージには型が付いていて、依存パッケージはなく、読み込むだけで何かをするのは define エントリーだけです。そのほかの作例は[使用例](#examples--使用例)にあります。

Where each example file is, and how Next.js and other server rendering work, is in [more-examples.md](docs/guides/more-examples.md).

各例のファイルの場所と、Next.js などのサーバーレンダリングでの使い方は次のガイドにあります：[日本語版](docs/guides/ja/more-examples.md)。

## Examples / 使用例

Every TypeScript and JavaScript block that can run is type-checked against the built package and run by `pnpm test:readme`, so the output after `// →` is what the code prints. The puzzle needs no page and no network, so most of these run under Node.

実行できる TypeScript と JavaScript のコードはすべて、ビルドしたパッケージに対して型を確認し、`pnpm test:readme` で実行します。そのため `// →` の後ろは、コードが実際に出力する内容です。パズルにはページもネットワークもいらないので、ほとんどの例は Node で動きます。

### Make a board / 盤を作る

`makeSuido` makes a board from a seed with exactly one answer, and says how hard it is among the boards of its size. The same options and seed make the same board in every browser and every Node:

`makeSuido` は、解答が1つだけの盤をシードから作り、同じ大きさの盤の中での難しさを返します。同じオプションとシードなら、どのブラウザでも、どの Node でも同じ盤になります。

```ts
import { makeSuido } from "@johnmorrisdotca/suido";

const made = makeSuido({ size: 5, difficulty: 40, seed: 7 });
console.log(made.code);          // → 5x5:Eba3C3c9955C6abcdc3ckac3I
console.log(made.difficulty);    // → 44
console.log(made.answer);        // → 5x5:CeacE696955E3ad3bc69ia93I
```

### Check an answer on a server / サーバーで解答を確かめる

`checkSuidoAnswer` reads a finished board in O(cells), with no search, and says the first thing wrong. A server holds the board's code, and trusts nothing the browser says about how it was played:

`checkSuidoAnswer` は、完成した盤を探索せずに O(マス数) で読み、最初に見つかった間違いを返します。サーバーは盤のコードを持ち、遊び方についてブラウザが伝える内容は信用しません。

```ts
import { checkSuidoAnswer, gameCode, makeSuido, newGame } from "@johnmorrisdotca/suido";

const made = makeSuido({ size: 5, difficulty: 40, seed: 7 });
console.log(checkSuidoAnswer(made.code, made.answer));              // → { ok: true }
console.log(checkSuidoAnswer(made.code, gameCode(newGame(made.code)!)));
// → { ok: false, reason: 'the water runs out of an open end' }
console.log(checkSuidoAnswer(made.code, "nonsense"));               // → { ok: false, reason: 'the answer is not a Suido code' }
```

### A fixed level, and its one answer / 固定レベルと唯一の解答

The levels are fixed and numbered, so a time on level 12 of a size can be compared with anybody's. A size is its own import, loaded when asked for; a row is `[board, turns, twists]`:

レベルは固定で番号が付いているので、ある大きさのレベル12のタイムは誰とでも比べられます。大きさごとに別々に読み込み、必要になったときに読みます。1行は `[盤, 回数, 追加ルール]` です。

```ts
import { checkSuidoAnswer } from "@johnmorrisdotca/suido";
import { levelAnswer, loadSuidoLevels, SUIDO_LEVEL_COUNTS } from "@johnmorrisdotca/suido/levels";

const rows = await loadSuidoLevels("7x7");
console.log(rows.length, SUIDO_LEVEL_COUNTS["7x7"]);                 // → 256 256
const row = rows[11];                                                // level 12
console.log(checkSuidoAnswer(row[0], levelAnswer(row)!));            // → { ok: true }
```

### Today's level / 今日のレベル

A pure function of the date and the size, the same for everybody on every machine, with no server and no seed. A day is counted in UTC:

日付と大きさだけで決まる関数で、サーバーもシードもいらず、どの端末でも誰にとっても同じです。日付は UTC で数えます。

```ts
import { dailySuidoLevel, suidoDay } from "@johnmorrisdotca/suido/levels";

console.log(dailySuidoLevel("7x7", "2026-10-06"), dailySuidoLevel("7x7", "2026-10-07"));   // → 4 101
console.log(suidoDay(new Date("2026-10-06T23:30:00Z")));                                     // → 2026-10-06
```

### A board with twists / 追加ルールのある盤

A board of your own can combine the twists a level declares, and `twistsOf` reads them back:

自分で作る盤には、レベルが持つ追加ルールを組み合わせて指定できます。`twistsOf` でその内容を読み取れます。

```ts
import { makeSuido, twistsOf } from "@johnmorrisdotca/suido";

const made = makeSuido({ size: 6, kind: "inlet-outlet", locked: 2, walls: 3, seed: 3 });
console.log(twistsOf(made.layout));                // → [ 'locked', 'walls', 'inlet-outlet' ]
console.log(made.code.slice(0, 6));                // → 6x6i:
```

### A look of your own / 自分好みの見た目

Every colour is a CSS variable on `.suido`, set by the page; the table is under [Theming](#theming--見た目の変更):

色はすべて `.suido` の CSS 変数で、ページ側で設定します。一覧は[見た目の変更](#theming--見た目の変更)にあります。

```css
suido-board .suido {
  --sd-water: #1f8fd0;
  --sd-pipe: #394b59;
}
```

Playing a board a tap at a time, a page with nothing else, the board as an image, a game kept half played and mounting a board are in [more-examples.md](docs/guides/more-examples.md).

1回ずつタップして遊ぶ例、何もないページ、盤の画像化、遊びかけの保存、盤の設置の例があります：[日本語版](docs/guides/ja/more-examples.md)。

## The puzzle / パズルのルール

How a board works, the kinds of board, every option, board codes, difficulty and how boards are made are in [the-puzzle.md](docs/guides/the-puzzle.md).

盤のしくみ、盤の種類、すべてのオプション、盤のコード、難しさ、盤の作り方は次のガイドにあります：[日本語版](docs/guides/ja/the-puzzle.md)。

### The pieces / 駒

<p align="center"><picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/pieces-strip-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/pieces-strip-desk-light.webp" alt="Every small piece drawn: ground, an end, a straight, an elbow, a tee, a cross, a pump, a drain, a locked piece, a wall, edges that join and a block that turns as one." width="720">
</picture><br><em>Every small piece.<br>すべての小さい駒。</em></p>

<p align="center"><picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/big-pieces-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/big-pieces-desk-light.webp" alt="Thirteen big pieces: a snake, a hairpin, two pipes side by side, one corner inside another, a pipe through with a branch, and others with a cross, three pipes or a stub." width="720">
</picture><br><em>Thirteen of the 699 big pieces.<br>699種類の大きな駒のうち13種類。</em></p>
<p align="center"><picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/big-families-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/suido/main/docs/images/big-families-desk-light.webp" alt="One big piece of each of the 32 families, each captioned with its family and how many shapes it has." width="720">
</picture><br><em>One big piece of each of the 32 families.<br>32の系統から1つずつの大きな駒。</em></p>

## Levels / レベル

Like its sibling [Tsunagi](https://github.com/johnmorrisdotca/tsunagi), Suido has fixed, numbered levels: level 12 at 7×7 is one board for everybody, so a time on it can be compared with anybody's.

兄弟パッケージの [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) と同じように、Suido には番号の付いた固定レベルがあります。7×7のレベル12は誰にとっても同じ盤なので、そのタイムは誰とでも比べられます。

The sizes, the blocks, the level of the day and offering levels on a site are in [levels-and-play.md](docs/guides/levels-and-play.md).

大きさ、まとまり、今日のレベル、サイトでレベルを出す方法は次のガイドにあります：[日本語版](docs/guides/ja/levels-and-play.md)。

### Find by kind / 種類で探す

`@johnmorrisdotca/suido/catalogue` searches levels by tag.
`@johnmorrisdotca/suido/catalogue` はタグでレベルを探します。

## Drawing / 描画

The full reference and examples are in the linked guide. See [Drawing](./docs/drawing.md).

詳しい説明と例は、リンク先のガイドにあります。[描画](./docs/drawing.md)をご覧ください。

## Playing it in a page / ページで遊ぶ

`mountSuido` and `<suido-board>`, with taps and keys, zoom, the options and the element's attributes, are in [levels-and-play.md](docs/guides/levels-and-play.md).

`mountSuido` と `<suido-board>` の使い方、タップとキー操作、拡大、オプション、要素の属性は次のガイドにあります：[日本語版](docs/guides/ja/levels-and-play.md)。

## Guides / ガイド

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [getting-started](docs/guides/getting-started.md) · [日本語](docs/guides/ja/getting-started.md) | Install, make a board and play it<br>インストールして盤を作り、遊ぶ |
| [rules](docs/guides/rules.md) · [日本語](docs/guides/ja/rules.md) | Pipe bits and water rules<br>パイプのビットと水の規則 |
| [the-puzzle](docs/guides/the-puzzle.md) · [日本語](docs/guides/ja/the-puzzle.md) | The puzzle in full, board codes, difficulty and making boards<br>パズルの全ルール、盤のコード、難しさ、盤の作り方 |
| [levels](docs/guides/levels.md) · [日本語](docs/guides/ja/levels.md) | Load fixed and daily levels<br>固定レベルと日替わりレベルの読み込み |
| [levels-and-play](docs/guides/levels-and-play.md) · [日本語](docs/guides/ja/levels-and-play.md) | Levels and playing on a page<br>レベルと、ページで遊ぶ方法 |
| [more-examples](docs/guides/more-examples.md) · [日本語](docs/guides/ja/more-examples.md) | More examples: a server, a picture, saving a game and more<br>そのほかの例：サーバー、画像、ゲームの保存など |
| [drawing](docs/guides/drawing.md) · [日本語](docs/guides/ja/drawing.md) | Draw boards and pieces as SVG<br>盤と駒を SVG で描く |
| [generation](docs/guides/generation.md) · [日本語](docs/guides/ja/generation.md) | Generate and prove a board<br>盤の生成と証明 |
| [progress](docs/guides/progress.md) · [日本語](docs/guides/ja/progress.md) | Save and restore a game<br>ゲームの保存と復元 |
| [html-and-cdn](docs/guides/html-and-cdn.md) · [日本語](docs/guides/ja/html-and-cdn.md) | A script tag from a CDN<br>CDN のスクリプトタグ |
| [embed-in-an-iframe](docs/guides/embed-in-an-iframe.md) · [日本語](docs/guides/ja/embed-in-an-iframe.md) | The embed page in an iframe<br>iframe の埋め込みページ |
| [embeds](docs/guides/embeds.md) · [日本語](docs/guides/ja/embeds.md) | The board element in a page<br>ページの盤の要素 |
| [bundlers](docs/guides/bundlers.md) · [日本語](docs/guides/ja/bundlers.md) | Vite and webpack<br>Vite と webpack |
| [frameworks](docs/guides/frameworks.md) · [日本語](docs/guides/ja/frameworks.md) | React, Vue, Svelte and Angular<br>React、Vue、Svelte、Angular |
| [typescript-and-node](docs/guides/typescript-and-node.md) · [日本語](docs/guides/ja/typescript-and-node.md) | TypeScript and Node<br>TypeScript と Node |
| [features](docs/guides/features.md) · [日本語](docs/guides/ja/features.md) | Each feature, one by one<br>機能を1つずつ説明 |
| [reference](docs/guides/reference.md) · [日本語](docs/guides/ja/reference.md) | Entry points, every colour property and every limit<br>エントリーポイント、色のプロパティ、制限のすべて |
| [development](docs/guides/development.md) · [日本語](docs/guides/ja/development.md) | Build, test and take the pictures<br>ビルド、テスト、画像の撮り方 |
| [accessibility](docs/guides/accessibility.md) · [日本語](docs/guides/ja/accessibility.md) | Keyboard, screen reader, motion and contrast<br>キーボード、スクリーンリーダー、動き、コントラスト |
| [architecture](docs/guides/architecture.md) · [日本語](docs/guides/ja/architecture.md) | How the package is put together<br>パッケージの構成 |
| [troubleshooting](docs/guides/troubleshooting.md) · [日本語](docs/guides/ja/troubleshooting.md) | When something goes wrong<br>うまく動かないとき |
| [upgrading](docs/guides/upgrading.md) · [日本語](docs/guides/ja/upgrading.md) | Moving to a newer version<br>新しいバージョンへの移行 |

## API / API リファレンス

The [documentation](https://johnmorrisdotca.github.io/suido/docs/) includes bilingual guides, local search, signatures, parameters, return values and checked examples, built from source by `pnpm docs:site`. The [API index](https://johnmorrisdotca.github.io/suido/api.html) preserves export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/suido/docs/)には、2か国語のガイド、サイト内検索、シグネチャ、引数、戻り値、確認済みの例があり、`pnpm docs:site` でソースから作ります。[API の索引](https://johnmorrisdotca.github.io/suido/api.html)は、エクスポートごとのアンカーをそのまま残しています。

The calls to learn first and every entry point are in [reference.md](docs/guides/reference.md#the-calls-to-learn-first).

最初に覚える呼び出しと、すべてのエントリーポイントは次のガイドにあります：[日本語版](docs/guides/ja/reference.md#最初に覚える呼び出し)。

### Every export / すべてのエクスポート

The table of every function, constant and type, with what each does, is in [docs/API.md](docs/API.md), and every export of every entry point, with its signature and doc comment, is in the [API reference](https://johnmorrisdotca.github.io/suido/api.html).

すべての関数、定数、型とその働きの表は [docs/API.md](docs/API.md) に、すべてのエントリーポイントの全エクスポートはシグネチャとドキュメントコメント付きで [API リファレンス](https://johnmorrisdotca.github.io/suido/api.html)にあります。

## Theming / 見た目の変更

Every colour property, with its light and dark values, is in [reference.md](docs/guides/reference.md#theming).

色のプロパティと、ライトとダークの値の一覧は次のガイドにあります：[日本語版](docs/guides/ja/reference.md#見た目の変更)。

## Limits / 制限

Held by tests; the named ones are exported.

これらはテストで確かめています。名前のあるものはエクスポートしています。

Each limit, its value and where it is set are in [reference.md](docs/guides/reference.md#limits).

制限ごとの値と指定場所は次のガイドにあります：[日本語版](docs/guides/ja/reference.md#制限)。

## Accessibility / アクセシビリティ

A pipe puzzle is played by sight, by touch and by keyboard, and the mounted board and the tag carry all three.

パイプパズルは目で見て、タッチやキーボードで遊びます。設置する盤とタグは、この3つすべてに対応しています。

The keyboard, screen reader, motion, zoom and contrast details, and where it falls short, are in [accessibility.md](docs/guides/accessibility.md).

キーボード、スクリーンリーダー、動き、拡大、コントラストと、足りないところは次のガイドにあります：[日本語版](docs/guides/ja/accessibility.md)。

## Browser support / 対応ブラウザ

Suido needs a browser with ES2020 modules, custom elements and SVG, or Node 22 or later without the page. The browsers it is tested in are in [reference.md](docs/guides/reference.md#browser-support).

Suido は、ES2020 モジュール、カスタム要素、SVG に対応したブラウザで動きます。ページを使わない部分は Node 22 以降で動きます。確認しているブラウザは次のガイドにあります：[日本語版](docs/guides/ja/reference.md#対応ブラウザ)。

## Languages / 言語

The board speaks English, Japanese and French. To fix a word, use the [translation issue template](https://github.com/johnmorrisdotca/suido/issues/new?template=fix-a-translation.md). How the language is chosen is in [reference.md](docs/guides/reference.md#languages).

盤は英語、日本語、フランス語に対応しています。言葉を直すには[翻訳の issue テンプレート](https://github.com/johnmorrisdotca/suido/issues/new?template=fix-a-translation.md)を使ってください。言語の選び方は次のガイドにあります：[日本語版](docs/guides/ja/reference.md#言語)。

## Roadmap / 今後の予定

Not here yet, and each welcome as an [issue](https://github.com/johnmorrisdotca/suido/issues):

まだないもので、どれも [issue](https://github.com/johnmorrisdotca/suido/issues) を歓迎します。

- A command line: make a board, check an answer, solve a code, and print a board as text.
  コマンドラインツール：盤を作り、解答を確かめ、コードを解き、盤をテキストで表示します。

Left out on purpose: levels made from a seed when the page opens (a fixed level is what lets times be compared; the generator is for boards of your own), and any account, ranking or storage. A page keeps its own games: the events hand them over.

あえて入れていないものもあります。ページを開くたびにシードから作るレベル（固定のレベルだからタイムを比べられます。ジェネレーターは自分の盤のためのものです）と、アカウント、順位表、保存機能です。ゲームの保存はページ側で行います。イベントでデータを受け取れます。

## Architecture / 構成

Pure board rules, separate SVG and native mounting entries, lazy level data and difficulty references are explained in the [architecture guide](docs/guides/architecture.md). The [file-by-file tree](docs/ARCHITECTURE.md) is checked against the source.

画面に依存しない盤のルール、SVG とネイティブの設置を分けたエントリー、必要なときに読むレベルと難しさの基準データについては、[構成ガイド](docs/guides/ja/architecture.md)で説明しています。[ファイルごとの一覧](docs/ARCHITECTURE.md)は、ソースと照らし合わせて確認しています。

<a name="the-name"></a>

## The name / 名前

*Suido* (水道) is Japanese for "waterworks", the pipes and channels that carry water: 水 (*sui*)
is water and 道 (*dō*) a way or a road, so it is, literally, a water way. It is said in three
beats, *su-i-do*. In the puzzle water is led along a way of pipes from a pump to where it is
wanted.

*水道*（Suido）は、水を運ぶパイプや水路を指す日本語です。「水」（すい）は水、「道」（どう）は道を意味し、文字どおり「水の道」です。発音は「すいどう」で、ローマ字では *su-i-do* の3拍です。このパズルでは、ポンプから水が必要な場所まで、パイプの道を通して水を導きます。

## Where it comes from, and where it is used / 由来と使用先

Suido was built for [Itsutsu](https://itsutsu.com), a site for board games, puzzles, card games and dice games played at your own pace. *Itsutsu* (五つ) is Japanese for "five", after five in a row, the game the site began with. The pipe puzzle was made there, board by board, each proved to have one answer and each checked on a server in O(cells); once it stood alone it seemed worth sharing.

Suido は [Itsutsu](https://itsutsu.com) のために作りました。ボードゲーム、パズル、カードゲーム、サイコロゲームを自分のペースで遊べるサイトです。*Itsutsu*（五つ）は日本語で5のことで、最初のゲームである五目並べにちなんでいます。パイプパズルはそこで1盤ずつ作り、どれも解答が1つだと証明し、サーバーで O(マス数) で確認していました。単独で使えるようになり、共有する価値があると考えました。

### Used by / 使っているサイト

- [Itsutsu](https://itsutsu.com), for its Suido puzzle, every level and the check.
  [Itsutsu](https://itsutsu.com)：Suido パズルと、全レベル、解答の確認に使っています。

Using Suido in something? Open an *Add my project* issue and we will add you.

Suido を何かに使っていますか？ *Add my project* の issue を開いていただければ、ここに追加します。

### The family / ファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Suido is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Suido は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Suido.** All the demos share one header and footer and link to each other.

**このパッケージは Suido です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

`pnpm check` runs Biome, strict TypeScript, the build, Vitest with a coverage floor, and package and size checks. Use an official Node.js build for consistent gzip sizes. CI also runs Playwright with axe scans and Linux Chromium screenshots.

`pnpm check` は Biome、厳しい TypeScript の確認、ビルド、網羅率の下限を持つ Vitest、パッケージとサイズの確認を実行します。gzip 後のサイズがそろうように、公式の Node.js を使ってください。CI では Playwright も実行し、axe のアクセシビリティ検査と Linux 版 Chromium のスクリーンショット比較をします。

The commands to build and test, and how the pictures are taken, are in [development.md](docs/guides/development.md).

ビルドとテストのコマンド、画像の撮り方は次のガイドにあります：[日本語版](docs/guides/ja/development.md)。

## Contributing / 開発への参加

See [CONTRIBUTING.md](./CONTRIBUTING.md). The commands are under [Development](#development--開発).

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。コマンドは[開発](#development--開発)にあります。

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A way to make the check or the solver run for long, or markup that gets out of the drawing, is for the [security policy](./SECURITY.md), not a public issue.

[行動規範](./CODE_OF_CONDUCT.md)に従ってください。解答の確認やソルバーを長時間動かせる方法や、描画の外に出るマークアップは、公開の issue ではなく[セキュリティポリシー](./SECURITY.md)に従って報告してください。

## Changes / 変更

See [CHANGELOG.md](./CHANGELOG.md).

[CHANGELOG.md](./CHANGELOG.md) をご覧ください。

The latest release, 1.9.0, adds tags to every level, searched through the new `catalogue` entry, and puts this README in two languages; 1.8.0 added French to the board's words.

最新のリリース 1.9.0 では、すべてのレベルにタグを付けて新しい `catalogue` エントリーで探せるようにし、この README を英語と日本語にしました。1.8.0 では盤の言葉にフランス語が加わりました。

## Licence / ライセンス

MIT, © John Morris. The pieces are drawn in code and there is no sound. The levels are made by the package's own generator, and no data of anyone else's ships.

MIT ライセンスです。© John Morris。駒はコードで描いていて、音はありません。レベルはパッケージ自体のジェネレーターで作ったもので、他人のデータは含みません。
