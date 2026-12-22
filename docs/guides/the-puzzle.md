---
title: "The puzzle, board codes and making boards"
section: explanation
order: 8
description: "The rules in full, the options, the board codes, difficulty and how a board is made."
---

## The puzzle

A board is a grid of cells. Each holds a piece, which opens on some of its four
sides: an **end** (one side), a **straight** (two opposite), an **elbow** (two
that meet), a **T** (three) or a **cross** (four), or is bare ground. A tap turns
a piece a quarter, clockwise or the other way; a piece is never moved or
changed. Water comes in at the **pumps**. It goes from a piece into the next
wherever the two openings meet, and **runs out** of any opening of a wet piece
that meets nothing: the edge of the board, bare ground, or a piece that does not
open back. The board is solved when the water reaches what its kind asks and
nothing runs out.

- **Network** (the default): every piece must be wet, and nothing may run out.
  Every cell holds a piece.
- **Drains**: every drain must be reached, and nothing wet may run out. Pieces the
  water does not reach are *spares*: they may be left dry and face any way, so a
  spare is a thing to see past. A drains board has bare ground too.

Either way a board has **exactly one answer**: the generator makes only boards the
solver proves have one (for a drains board, one network of wet pieces; a spare
facing another way is not another answer).

Options, any of which may be combined (each is a *twist*, and a level declares the ones it has: see [Levels](levels-and-play.md)):

- **Drains**: the kind above, where only the drains must be reached.
- **Several pumps**: each feeds its own pipes, which may meet.
- **Locked pieces**: some pieces cannot be turned. They are given facing the way the answer has them, and a padlock marks each.
- **Walls**: water cannot cross some of the edges between cells, so a pipe open towards one runs out of it.
- **Wrap**: the edges join, so a pipe leaving one side comes in at the other.
- **Inlet to outlet**: the third kind. One pump at the top left and one drain at the bottom right, and the water must run between them in one path with no branch (every wet piece opens on two sides); the other pieces are decoys and stay dry.
- **Big pieces**: some pieces are big. A big piece fills four squares, a two-by-two, and holds one, two or three separate pipes, up to eight openings in all; a tap turns the whole piece a quarter, where it stands. See [The pieces](../PIECES.md).
- **Block turns**: some squares of four ordinary pieces turn as one. A tap on any of the four turns all four a quarter: each piece moves round to the next place and turns with it, and none can be turned alone. A ring where the four meet says so.
- **Any shape**: boards from 2×2 to 64×64, and not only square.
- **A difficulty**, 1 to 100 among the boards of the size.

What other pipe games do, and which of it Suido took and left, is in [docs/TWISTS.md](../TWISTS.md).

### The pieces

[docs/PIECES.md](../PIECES.md) draws every piece the package has, with what each does: the five that are turned (an end, a straight, an elbow, a tee and a cross, and bare ground), a pump and a drain, a locked piece, a wall, edges that join, a block that turns as one, and the big pieces. `SUIDO_PIECE_GUIDE` lists them with a board for each, and `drawGuidePiece(piece)` draws it.

A **big piece** is four cells that are one piece. Inside it the cells are joined wherever both open towards each other, so it holds one, two or three separate pipes: two pipes side by side never meet, a cross or a tee may sit inside it, and the water in one pipe never reaches another. That is 699 shapes up to turning, in 32 families (`BIG_SHAPES`, `BIG_FAMILIES`; `bigShapeOf(masks)` names one). `makeSuido({ bigs: 6, bigKinds: "all" })` draws from all of them, and `"simple"` and `"more"` from fewer.

## Board codes

A board is one short string, and so is its answer:

```text
7x7dw:0b3a…      7 by 7, kind drains (d), edges join (w), then one character for each cell, row by row
```

A cell's character says which sides its piece opens on, as the number 0–15 (north 1,
east 2, south 4, west 8): `0`–`9`, `a`–`f`. The same sixteen pieces are written `g`–`v`
where the cell has a **pump**, and `A`–`P` where it has a **drain**. A code written
from how the pieces face when the board is solved is the board's answer, and a
site checks a solve by being sent that code.

The flags are `d` (drains), `i` (inlet to outlet) and `w` (wrap). After the cells come four optional lists: locked pieces (`;l`), walls (`;w`), big pieces (`;b`) and blocks that turn as one (`;k`). Their order, the rules for a big piece or a block, and how an edge is numbered are in [docs/BOARD_CODES.md](../BOARD_CODES.md).

## Difficulty

```ts no-check
difficultyOf(layout, solution);   // 1 (the plainest of its size) to 100
makeSuido({ size: 12, difficulty: 90 });
```

A board is measured five ways, each something a player meets (how little is plain at the first look, how many looks it takes, how much is still open when looking forces nothing more, how much the solver had to try and, in a drains board, how many spares), and each is ranked among a reference set of boards of the same size, kind and wrap, so a score is a board's place among its size's boards: about one in a hundred is each score, and 50 is a middling board. It does not compare across sizes. The measures, the weights and the reference sets are in [docs/DIFFICULTY.md](../DIFFICULTY.md).

`makeSuido` with a `difficulty` makes boards, each from its own seed, until one is within
`tolerance` (4) of it, or `attempts` (60) have been made, and gives the nearest; its `seed`
is the one that made the board, so `makeSuido({ ...options, seed: made.seed })` makes it again.

## Making boards

A new board is a random spanning forest of pipes grown from the pumps, scrambled, and
kept only if the solver proves it has one answer; where it finds a second, the cells the
two answers disagree on are where a pipe is moved (or a spare taken off) until it does.
Seeded, so the same options and seed make the same board in every browser and every Node, and
the boards of 1.0.0 are still the boards of every later version (`seeded.test.ts` holds them).
Where `walls` or `locked` are asked for, they are what is built first: a wall across an edge that only the
second answer uses, or a lock on a piece the two answers face differently, makes the board have one answer
before any pipe is moved. An inlet-outlet board is a random spanning tree's path from the top left to the
bottom right with decoys everywhere else, mended the same way.

Making one board takes under a millisecond to a few milliseconds up to 12×12, and up to two seconds at the huge sizes, on a laptop; the tables, and how big pieces and blocks are placed, are in [docs/GENERATOR.md](../GENERATOR.md).
