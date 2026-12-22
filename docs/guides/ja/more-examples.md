---
title: "そのほかの使用例"
section: how-to
order: 7
description: "サーバー、何もないページ、盤の画像、遊びかけの保存、盤の設置、自分の色の例です。"
---

それぞれの使い方は [`examples/`](../../../examples) のファイルになっていて、npm でまとめた形のパッケージに対してビルド、型の確認、実行のいずれかをします（`pnpm test:usage`）。各ガイドには同じ内容がそのまま載っています：[スクリプトタグ](../../guides/ja/html-and-cdn.md)、[iframe](../../guides/ja/embed-in-an-iframe.md)、[Vite と webpack](../../guides/ja/bundlers.md)、[React、Vue、Svelte、Angular](../../guides/ja/frameworks.md)、[TypeScript と Node](../../guides/ja/typescript-and-node.md)。

Next.js などのサーバーでレンダリングするフレームワークは [docs/FRAMEWORKS.md](../../FRAMEWORKS.md) で説明しています（define エントリーはサーバーで読み込んでも安全です。エフェクトの中で `mountSuido` を呼ぶ方法もあります）。`pnpm test:frameworks` は、まとめた tarball からこの5つの例をそれぞれビルドし、Chromium と WebKit で確かめます。

## 1回ずつタップして遊ぶ

ゲームはただのデータです。タップすると駒が4分の1回り、水の流れは駒の今の向きから計算します。パッケージのヒントに従って1回ずつタップすると、盤が解けます。

```ts
import { flowOf, hintFor, isGameSolved, makeSuido, newGame, tapsToAnswer, turnAt } from "@johnmorrisdotca/suido";

const made = makeSuido({ size: 5, difficulty: 40, seed: 7 });
let game = newGame(made.code)!;
console.log(isGameSolved(game), flowOf(game.start, game.masks).wet.filter(Boolean).length);   // → false 1
console.log(tapsToAnswer(game, made.solution));                                              // → 20
for (let hint = hintFor(game, made.solution); hint !== null; hint = hintFor(game, made.solution)) game = turnAt(game, hint);
console.log(isGameSolved(game), game.turns);                                                  // → true 28
```

`tapsToAnswer` は基準となる回数（par）で、今の盤の状態から解くのに必要な最少のタップ数です。ヒントはこの数を知らないので、少し多くかかります。

## 何もないページ

これをファイルに保存して開くだけです。スクリプト1つとタグ1つで動きます。7×7のレベル12は、どの日でも、どのプレイヤーにも同じ盤です。

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>A pipe puzzle</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/suido@1/dist/element-define.js"></script>
<suido-board size="7x7" level="12" chips hints></suido-board>
```

## 盤を画像にする

`drawSuido` は SVG の文字列を返します。`paintSuido` はその上に水を書き込むので、水が流れる様子が見えます。

```ts
import { makeSuido, newGame } from "@johnmorrisdotca/suido";
import { drawSuido } from "@johnmorrisdotca/suido/draw";

const game = newGame(makeSuido({ size: 5, seed: 7 }).code)!;
const svg = drawSuido(game.start, { masks: game.masks });
console.log(svg.startsWith("<svg"), svg.length > 1000);     // → true true
```

## 遊びかけのゲームを保存する

`gameProgress` はデータベースの列に保存できる短い文字列で、`gameFromProgress` はそれを元のゲームに戻します。

```ts
import { gameFromProgress, gameProgress, makeSuido, newGame, turnAt } from "@johnmorrisdotca/suido";

const made = makeSuido({ size: 5, difficulty: 40, seed: 7 });
const game = turnAt(newGame(made.code)!, 3);
const kept = gameProgress(game);
console.log(kept);                                          // → 0001000000000000000000000:1
console.log(gameFromProgress(made.code, kept)?.turns);      // → 1
```

## 盤を設置してイベントを受け取る

`mountSuido` はタグと同じことを関数の呼び出しで行います。回した状態、ヒント、最初から、追加ルールのラベルを管理し、起きたことをイベントで知らせます。盤はコードで指定し、ヒントと基準回数には唯一の解答が必要です。

```ts no-run
import { mountSuido } from "@johnmorrisdotca/suido/play";
import { levelAnswer, loadSuidoLevels } from "@johnmorrisdotca/suido/levels";

const rows = await loadSuidoLevels("8x8");
const row = rows[30];                                  // level 31: the level that teaches drains
const board = mountSuido(document.getElementById("board")!, {
  code: row![0],
  answer: levelAnswer(row!)!,
  hints: true,
  chips: true,
  onSolve: ({ code, turns }) => fetch("/solves", { method: "POST", body: JSON.stringify({ code, turns }) }),
});
board?.restart();                                      // the same board again, fresh
```

## 自分好みの見た目

色はすべて `.suido` の CSS 変数で、ページ側で設定します。一覧は[見た目の変更](reference.md#見た目の変更)にあります。

```css
suido-board .suido {
  --sd-water: #1f8fd0;
  --sd-pipe: #394b59;
}
```
