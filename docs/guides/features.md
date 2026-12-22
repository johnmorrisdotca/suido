---
title: "Features"
section: explanation
order: 6
description: "What Suido does, one feature at a time."
---

## Features

- **Fixed, numbered levels.** Thousands of boards in sixteen sizes (5×5 to 14×14, three long pipe shapes, and the huge 20×20, 28×28 and long 20×50), each with exactly one answer, easy to hard, in blocks of sixteen that open one after another. See [Levels](levels-and-play.md).
- **Huge boards, played on a phone.** Up to 1,000 pieces, drawn as SVG that flows, zoomed and moved about by a pinch, a drag, the wheel and three buttons, with a tap still a tap. See [Playing it in a page](levels-and-play.md).
- **A level of the day**, the same for everybody, from the date alone: `dailySuidoLevel(size, date)`. No server, no seed.
- **Twists a level declares**: drains, several pumps, locked pieces, walls, wrap-around edges and inlet-to-outlet paths, as options of the generator too.
- **Big pieces and blocks that turn as one**, in boards of your own and in a set of 64 levels with big pieces among the ordinary ones: a big piece fills four squares and holds one, two or three separate pipes, in 699 shapes; a block is four ordinary pieces a tap turns together. See [The pieces](../PIECES.md).
- **A generator and a solver.** A seeded generator whose every board has exactly one answer, a solver that counts answers, and a difficulty from 1 to 100 within each size.
- **A check a server can trust.** `checkSuidoAnswer` reads a finished board in O(cells), with no search, and says the first thing wrong.
- **Boards and games as short strings**, so a board, its answer and a game half played can be kept in a database column.
- **The water flows.** The board is drawn as SVG text in an entry of its own and painted in place, so the water runs along the pipes and back out of one turned away.
- **Played in any page** by tap, mouse and keyboard, with a hint, Start over and the twists as chips, as one function call (`mountSuido`) or one tag (`<suido-board>`).
- **English, Japanese and French** in the board's words; English and Japanese in the demo.
- **No dependencies**, no network requests, no sound, and nothing stored outside the page it is in.
