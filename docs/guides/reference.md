---
title: "Entry points, theming and limits"
section: explanation
order: 9
description: "Every entry point, every colour property with its light and dark values, and every limit."
---

Suido is three things, each usable without the others: **the puzzle** (boards, rules, solver, generator and levels, as plain functions over strings), **the drawing** (SVG text and the painter of the water), and **the page** (a mounted board or a tag). The table under [Playing it in a page](#entry-points) says which entry holds which. The examples play 7×7, level 12.

## The calls to learn first

| Call | What it does |
| --- | --- |
| `makeSuido(options)` | A new board with exactly one answer, and how hard it is |
| `newGame(code)`, `turnAt(game, cell, by)` | A game in play, and a tap, as pure functions that return new games |
| `flowOf(layout, masks)`, `isGameSolved(game)` | The water: which cells are wet, and whether the board is solved |
| `checkSuidoAnswer(board, answer)` | Whether an answer solves a board, in O(cells), for a server to trust |
| `loadSuidoLevels(size)`, `levelAnswer(row)`, `dailySuidoLevel(size, date)` | The fixed, numbered levels, one size at a time, and the level of the day |
| `hintFor(game, answer)`, `tapsToAnswer(game, answer)` | A piece to turn, and the par |
| `drawSuido(layout, options)`, `paintSuido(svg, layout, masks, quarters)` | The board as SVG text, and the water written onto it in place |
| `mountSuido(host, options)` and `<suido-board>` | A board played in an element, or in one tag |

## Entry points

| Import | What it holds |
| --- | --- |
| `@johnmorrisdotca/suido` | the rules, the solver, the generator, the difficulty and the game |
| `@johnmorrisdotca/suido/draw` | the drawing, its style and the painter |
| `@johnmorrisdotca/suido/play` | `mountSuido`: a board played in any element by tap, mouse and keyboard, with its buttons, words, chips and events |
| `@johnmorrisdotca/suido/element` | the `SuidoBoard` class behind `<suido-board>`, to extend or to define under another name |
| `@johnmorrisdotca/suido/element/define` | defines `<suido-board>` on the page, for its effect |
| `@johnmorrisdotca/suido/levels` | the levels loader, the counts, the blocks, the level of the day and what a level declares |
| `@johnmorrisdotca/suido/levels-info` | all of that but the loader: the counts, the blocks, which levels are open, a row read, the marks and lessons and the level of the day, with no board in it, for a server that must not carry every size's data |
| `@johnmorrisdotca/suido/levels-5x5`, `@johnmorrisdotca/suido/levels-6x6`, `@johnmorrisdotca/suido/levels-7x7`, `@johnmorrisdotca/suido/levels-8x8`, `@johnmorrisdotca/suido/levels-9x9`, `@johnmorrisdotca/suido/levels-10x10`, `@johnmorrisdotca/suido/levels-11x11`, `@johnmorrisdotca/suido/levels-12x12`, `@johnmorrisdotca/suido/levels-13x13`, `@johnmorrisdotca/suido/levels-14x14` | one square size's levels, as the data (`SUIDO_5X5` …), with nothing else loaded |
| `@johnmorrisdotca/suido/levels-5x7`, `@johnmorrisdotca/suido/levels-6x10`, `@johnmorrisdotca/suido/levels-8x14`, `@johnmorrisdotca/suido/levels-20x50` | one pipe shape's levels (`SUIDO_5X7` …) |
| `@johnmorrisdotca/suido/levels-big` | the sixty-four big-pieces levels (`SUIDO_BIG`): `loadSuidoBigLevels()` fetches them, and `levels-info` has their sizes, scores and lessons with no board |
| `@johnmorrisdotca/suido/levels-20x20`, `@johnmorrisdotca/suido/levels-28x28` | one huge size's levels (`SUIDO_20X20`, `SUIDO_28X28`) |
| `@johnmorrisdotca/suido/marks` | every level's difficulty marks and lessons, as data |

## Theming

Nothing here is branded. The drawing and the playable board are coloured by custom properties, and a page sets only the ones it wants different. The colours follow the device's light or dark setting; `data-theme="light"` or `"dark"` on `<html>` forces one.

**The drawing** (`drawSuido`, `drawSuidoThumb`), custom properties on `.suido`:

| Property | What it colours | Light | Dark |
| --- | --- | --- | --- |
| `--sd-line` | the board behind the cells, which shows as the lines between them | `#d9d1bf` | `#171a18` |
| `--sd-ground` | a cell's ground | `#fbf8f1` | `#262a27` |
| `--sd-edge` | the dark outline round a pipe | `#3b4148` | `#0c0f11` |
| `--sd-pipe` | a pipe with no water in it | `#aeb7c0` | `#838c95` |
| `--sd-water` | the water | `#1b8fe3` | `#4db6ff` |
| `--sd-source` | a pump | `#1b5fa6` | `#2f7fcf` |
| `--sd-bowl` | a drain's bowl | `#3b6a7e` | `#6aa4bd` |
| `--sd-leak` | an open end, and the dashed rim of a board that wraps | `#e04a2f` | `#ff6a4d` |
| `--sd-focus` | the ring on a piece the keyboard is on | `#b5452c` | `#ffb199` |
| `--sd-hint` | the ground of the piece a hint lit | `#f6dc8a` | `#5a4a1a` |
| `--sd-solved` | the ground of a solved board | `#e8f3ec` | `#20332a` |
| `--sd-wall` | a wall | `#7a4f2c` | `#c99a64` |
| `--sd-lock` | a padlock and the frame of a locked piece | `#8a6a2e` | `#d9b565` |
| `--sd-plate` | the plate under a big piece | `#ebe2cc` | `#323830` |
| `--sd-plate-edge` | the rim of a plate, solid or dashed | `#8d8467` | `#7d8a75` |
| `--sd-plate-solved` | the plate of a big piece on a solved board | `#dcebdc` | `#2b4034` |
| `--sd-pivot` | the ring and arrow where a block turns | `#b5452c` | `#ff8a6b` |
| `--sd-step` | how long the water takes through one cell: a time, not a colour, and set for you from the board's depth | `80ms` | the same |

**The playable board** (`mountSuido` and `<suido-board>`) wears the drawing's properties, and six of its own on `.suido-play`:

| Property | What it colours | Light | Dark |
| --- | --- | --- | --- |
| `--sdp-ink` | text and the pressed button | `#1f2320` | `#ece8dc` |
| `--sdp-muted` | the line of turns, par and hints | `#6b6f68` | `#a09d93` |
| `--sdp-rule` | borders | `#ddd6c6` | `#3a3d38` |
| `--sdp-surface` | the buttons and chips | `#fbf8f1` | `#1d201e` |
| `--sdp-accent` | what a hint says | `#b5452c` | `#ff8a6b` |
| `--sdp-good` | the status line once the board is solved | `#2f7a4f` | `#6fcf97` |

```css
suido-board, .suido, .suido-play { --sd-water: #0f7fd0; --sd-leak: #c2331a; --sdp-accent: #8a1c1c; }
```

The demo's own page is the worked example: its green felt and its cloth patches are the family's stylesheet, [`demo/family.css`](../../demo/family.css), which is the same file byte for byte in every sibling's demo, and a test holds it to its hash. The drawing's parts carry classes and data attributes (`sd-cell`, `sd-pipe`, `sd-wall`, `sd-lock`, `sd-plate`, `sd-pivot`, `data-wet`, `data-role`, `data-locked`, `data-block`) for anything a property cannot reach.

## Limits

Held by tests; the named ones are exported.

| Limit | Value | Where |
| --- | --- | --- |
| Sizes of a level | the sixteen of `SUIDO_SIZES`: 5×5 to 14×14, 5×7, 6×10 and 8×14, and the huge 20×20, 28×28 and 20×50 | `SUIDO_SIZES`, `SUIDO_LEVEL_COUNTS` |
| Levels | each size's own, in blocks of sixteen: 256 a size, sixty-four for a huge one | `SUIDO_LEVEL_COUNTS`, `SUIDO_BLOCK` |
| A board's side | 2 to 64 cells, and not below 3 for a board that wraps or an inlet-outlet one | `MAX_SIDE` |
| Big pieces and blocks | a square of four cells, never across an edge, overlapping or holding a pump; only a network has them | `bigs` and `blocks` options |
| Zoom | up to six times the whole board, offered where a piece is under 22 pixels across | `SUIDO_MOST_ZOOM`, `needsZoom` |
| Pumps | at least one, and no more than one for every six cells; an inlet-outlet board has exactly one | the `sources` option |
| Difficulty | 1 to 100 among the boards of the size, kind and wrap | `difficultyOf` |
| Making to a difficulty | up to 60 boards, until one is within 4 of it | the `attempts` and `tolerance` options |
| A seed | any whole number; it is read as an unsigned 32-bit one | `seededRandom` |
| Answers counted | two, so that "many" costs no more than "two" | the `limit` argument of `solve` and `countSolutions` |
| The solver's work | 200,000 positions, then it says it cannot say | the `budget` argument of `solve` and `countSolutions` |
| A day | `YYYY-MM-DD`, counted in UTC | `isSuidoDay` |

A generator runs only when asked. The check never searches: it is linear in the board's size.

## Browser support

Any browser with ES2020 modules, custom elements, SVG and CSS `aspect-ratio`: Chrome and Edge 88, Safari 15, Firefox 89, all from 2021 on. The element draws in the page's own DOM, with no shadow DOM and no CSS the page cannot reach. The demo is played in a real Chromium at a phone's width (with touch) and a desk's, and in WebKit, Safari's engine, at a phone's width; Firefox is not in that run. The package itself (everything but the drawing and the page) needs no DOM: it runs in Node 22 or later (CI tests 22 and 24). Deno and Bun are not tested. With reduced motion asked for, the water and the turns happen at once.

## Languages

English, Japanese and French, chosen by the `language` option, the host's `lang` or the page's, and followed when the page's `lang` changes. The demo has a chooser of its own for English and Japanese and takes the browser's language on a first visit; its builder and embed page also offer French. The board's words (`SUIDO_STRINGS`, read with `suidoSay`) are in all three. **Japanese and French: included; not yet reviewed by a native reader. Corrections welcome.** Every string is listed beside its English in [docs/strings-ja.md](../strings-ja.md) and [docs/strings-fr.md](../strings-fr.md), and there is an [issue template](https://github.com/johnmorrisdotca/suido/issues/new?template=fix-a-translation.md) for fixing one. Any other language is a table of your own, passed beside these.
