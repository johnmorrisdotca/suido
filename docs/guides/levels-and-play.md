---
title: "Levels and playing on a page"
section: how-to
order: 6
description: "The fixed levels, the level of the day, a mounted board and the element."
---

## Levels

```ts no-check
import { loadSuidoLevels, SUIDO_SIZES, SUIDO_LEVEL_COUNTS, openSuidoLevels } from "@johnmorrisdotca/suido/levels";
```

Like its sibling [Tsunagi](https://github.com/johnmorrisdotca/tsunagi), Suido has fixed, numbered levels: level 12 at 7×7 is one board for everybody, so a time on it can be compared with anybody's.

- **Sizes**: `5x5` to `14x14`, then three pipe shapes, `5x7`, `6x10` and `8x14` (width by height), then the huge boards: `20x20`, `28x28` and the long `20x50`. `SUIDO_SIZES` lists them and `SUIDO_LEVEL_COUNTS` says how many levels each has: 256 each for the thirteen of 14×14 and under, sixty-four (four blocks) for each huge one, 3,520 in all.
- **A second set, with big pieces.** `loadSuidoBigLevels()` fetches sixty-four levels with 2×2 big pieces among the ordinary ones, scored 1 to 100 across sizes (`suidoBigScore(level)`).
- **Easy to hard.** Every level is no easier than the one before, by `exactDifficultyOf`; `suidoMarks(size, level)` is the difficulty as 1 to 5, read without loading the size.
- **Blocks of sixteen.** A block opens once every level of the block before is solved (`openSuidoLevels(size, solved)`, `nextSuidoLevel`, `blockOf`, `blockRange`), and from the second block the 15th level of a block teaches a twist and the 16th tests it (`suidoRole(size, level)`). How levels are stored, read, proved and made, the order and the blocks are in [docs/LEVELS.md](../LEVELS.md).

`twistsOf(layout)` reads the twists a board has (`drains`, `pumps`, `locked`, `walls`, `wrap`, `inlet-outlet`), for a chip on a level or a filter on a list.

To offer the levels on a site: pick a size and a level number, load the size, read the row, play the board, and check what the player ends with against the row:

```ts no-check
const rows = await loadSuidoLevels("7x7");
const [board, , twists] = rows[11];               // level 12
const game = newGame(board)!;                     // play it; gameCode(game) is what the player ends with
checkSuidoAnswer(board, gameCode(game));          // { ok: true } when it is solved
```

A level is addressed by its size and its number (`"7x7"`, 12); a solve is kept by its board code, so it stays true if levels are ever added. A turn count to compare is `game.turns`, and `tapsToAnswer(newGame(board)!, levelSolution(row)!)` is the par.

### The level of the day

```ts
import { dailySuidoLevel, suidoDay } from "@johnmorrisdotca/suido/levels";

dailySuidoLevel("7x7", new Date());      // a level number, 1 to 256: today's at 7×7
dailySuidoLevel("7x7", "2026-10-01");    // the same level for that day, from its text
suidoDay(new Date());                    // "2026-10-01": the day, counted in UTC
```

The levels are fixed, so the level of the day needs no seed and no server: it is a pure function of the date and the size, the same for everybody on every machine, which is what lets two people compare a time on it. A day is counted in UTC, so it turns over at the same moment worldwide. Each size has a level of its own, and every level of a size comes up once before any comes up again (the size's count of levels, in days). It ignores which blocks a player has opened: today's level is open to everybody. The demo's **Today** button opens it.

## Playing it in a page

```ts no-check
import { mountSuido } from "@johnmorrisdotca/suido/play";
import { levelAnswer, loadSuidoLevels } from "@johnmorrisdotca/suido/levels";

const rows = await loadSuidoLevels("7x7");
const board = mountSuido(document.getElementById("here")!, {
  code: rows[11]![0], answer: levelAnswer(rows[11]!)!,   // level 12: its board, and its one answer for the hint and the par
  hints: true, chips: true,
  onSolve: ({ code, turns }) => send(code, turns),     // `code` is what checkSuidoAnswer takes, with the board's own code
});
board?.restart(); board?.load({ code: other.code, answer: other.answer });
```

A tap turns a piece a quarter clockwise; shift with a tap, or a right click, turns it the other way (or the other way round, with `turning: "anticlockwise"`); the arrows move between pieces and enter or space turns one, with shift the other way. A locked piece, bare ground and a cross are not turned. The water is drawn dry and then painted on the next frame, so the first flow is seen, and it runs back out of a pipe turned away. The board is one box in the board's own shape, and the lines of words under it keep the room they need, so nothing moves as pieces are turned or messages come and go.

A big board can be zoomed and moved about (a pinch, a drag, the wheel, or the Zoom out, Zoom in and Whole board buttons; `zoom: "off"` leaves it as it is), and under the board are a line saying how far the water has got, a line of turns and par, a line for a hint, and **Start over** and **Hint** buttons (`controls: false` removes them). `chips` adds a row with each twist the board has. Everything a button does is also a method on the handle (`restart`, `hint`, `turn`, `load`, `set`, `view`, `zoom`, `destroy`). The zoom, the controls and the chips are described in [docs/PLAYING_IN_A_PAGE.md](../PLAYING_IN_A_PAGE.md).

The options are `code` and `answer` (the board and its one answer, needed for Hint and the par), `progress`, `shown`, `turning`, `hints`, `controls`, `chips`, `zoom`, `language`, and the callbacks `onChange`, `onTurn`, `onHint`, `onTurning` and `onSolve`, which are also DOM events on the host (`suido-change`, `suido-turn`, `suido-hint`, `suido-turning`, `suido-solve`). What each does is in [docs/PLAYING_IN_A_PAGE.md](../PLAYING_IN_A_PAGE.md).

### The element

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/suido@1/dist/element-define.js"></script>
<suido-board size="7x7" level="12"></suido-board>
<suido-board code="5x5:…" answer="5x5:…" turning="anticlockwise" chips hints></suido-board>
```

Or `import "@johnmorrisdotca/suido/element/define"` in a bundle. Attributes, each read again when it changes: `size` with `level` (the package's own levels, fetched when asked) or `code` with `answer`; `progress`; `shown`; `turning`; `hints`; `controls="off"`; `chips`; `zoom="off"`; `lang`. A change of `turning`, `hints` or `lang` applies at once; a new board starts again. It fires the events above and has the methods `restart()` and `hint()`. Importing either entry on a server is safe.
