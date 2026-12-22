---
title: "More examples"
section: how-to
order: 7
description: "A server, a bare page, a picture of the board, a game kept half played, a mounted board and your own colours."
---

Each way of using it is a file in [`examples/`](../../examples), built, type-checked or run against the package as npm packs it (`pnpm test:usage`), and its guide holds the same text word for word: [script tag](../guides/html-and-cdn.md), [iframe](../guides/embed-in-an-iframe.md), [Vite and webpack](../guides/bundlers.md), [React, Vue, Svelte and Angular](../guides/frameworks.md), [TypeScript and Node](../guides/typescript-and-node.md).

Next.js and other server-rendering frameworks (the define entry is safe to import on a server, or call `mountSuido` in an effect) are in [docs/FRAMEWORKS.md](../FRAMEWORKS.md); `pnpm test:frameworks` builds those recipes from the packed tarball, for each of the five, in Chromium and WebKit.

## Play it, a tap at a time

A game is plain data. A tap turns a piece a quarter; the water is worked out from the pieces as they face now. Following the package's hints, one tap at a time, solves the board:

```ts
import { flowOf, hintFor, isGameSolved, makeSuido, newGame, tapsToAnswer, turnAt } from "@johnmorrisdotca/suido";

const made = makeSuido({ size: 5, difficulty: 40, seed: 7 });
let game = newGame(made.code)!;
console.log(isGameSolved(game), flowOf(game.start, game.masks).wet.filter(Boolean).length);   // → false 1
console.log(tapsToAnswer(game, made.solution));                                              // → 20
for (let hint = hintFor(game, made.solution); hint !== null; hint = hintFor(game, made.solution)) game = turnAt(game, hint);
console.log(isGameSolved(game), game.turns);                                                  // → true 28
```

`tapsToAnswer` is the par: the fewest taps from where the board stands. The hints do not know it, and take a few more.

## A page with nothing else

Save this as a file and open it: one script and one tag. Level 12 of the 7×7 levels is the same board for every player on every day:

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>A pipe puzzle</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/suido@1/dist/element-define.js"></script>
<suido-board size="7x7" level="12" chips hints></suido-board>
```

## The board as an image

`drawSuido` returns SVG text; `paintSuido` writes the water onto it in place, so the water is seen to run:

```ts
import { makeSuido, newGame } from "@johnmorrisdotca/suido";
import { drawSuido } from "@johnmorrisdotca/suido/draw";

const game = newGame(makeSuido({ size: 5, seed: 7 }).code)!;
const svg = drawSuido(game.start, { masks: game.masks });
console.log(svg.startsWith("<svg"), svg.length > 1000);     // → true true
```

## Keep a game half played

`gameProgress` is a short string a database column can hold, and `gameFromProgress` is the game it comes back as:

```ts
import { gameFromProgress, gameProgress, makeSuido, newGame, turnAt } from "@johnmorrisdotca/suido";

const made = makeSuido({ size: 5, difficulty: 40, seed: 7 });
const game = turnAt(newGame(made.code)!, 3);
const kept = gameProgress(game);
console.log(kept);                                          // → 0001000000000000000000000:1
console.log(gameFromProgress(made.code, kept)?.turns);      // → 1
```

## Mount a board and listen

`mountSuido` is the tag as a function call; it keeps the turns, the hint, Start over and the chips for you, and says what happens as events. A board is its code, and its one answer is what Hint and the par need:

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

## A look of your own

Every colour is a CSS variable on `.suido`, set by the page; the table is under [Theming](reference.md#theming):

```css
suido-board .suido {
  --sd-water: #1f8fd0;
  --sd-pipe: #394b59;
}
```
