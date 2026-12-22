---
title: "Accessibility"
section: explanation
order: 10
description: "Keyboard, screen reader, colour, motion, large boards and where it falls short."
---

## Accessibility

A pipe puzzle is played by sight, by touch and by keyboard, and the mounted board and the tag carry all three.

- **The keyboard plays it.** Every piece is a focusable cell with a name: Tab lands on one piece, the arrow keys move between pieces, and Enter or Space turns one a quarter (with Shift, the other way). The ring on the piece the keyboard is on is `--sd-focus`. A locked piece is `aria-disabled`.
- **A screen reader hears every cell.** Each piece's label says its row and column and what it is and does (its pipe, whether it is wet, locked, a pump or a drain), in English or Japanese by the page's `lang`; the board is labelled with its size ("Suido board, 6 by 6"); and the status and the note under it are polite live regions that say what a tap did and when the board is solved.
- **Not by colour alone.** Water is blue and dry pipe grey, and so is distinguished by lightness as well; an open end shows a drip, a locked piece a padlock, a wall a bar, a drain a bowl and a pump a drop, so no state rests on hue.
- **Motion.** The water runs along the pipes at a pace set from the board's depth. Under a request for reduced motion the water is stilled (`--sd-step: 0ms`, with no transition), and the board is correct at once.
- **Large boards.** Where the pieces would be under 22 pixels across, a Zoom out, Zoom in and Whole board button bar appears, and the board answers a pinch, a drag and the wheel; a tap is still a tap.
- **Touch targets.** The board's own buttons are large; the pieces of a very large board are small, and that is what the zoom bar is for.
- **Colour and contrast.** Every colour is a CSS variable with a light and a dark default (see [Theming](reference.md#theming)), so a page can raise contrast. The defaults have not been measured against a contrast standard.
- **Known to fall short.** A screen reader hears the board as a grid of buttons, and not as a picture of the whole; the Japanese words have not been read by a native reader ([Languages](reference.md#languages)).
