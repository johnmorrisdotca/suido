# Zoom, controls and chips on a board in a page

More on `mountSuido`, from the README's "Playing it in a page".

**A big board is zoomed and moved about.** Where the pieces would be smaller than 22 pixels across the box they are in (20×20 and bigger on a phone, 28×28 on a desk), a row of three buttons, **Zoom out**, **Zoom in** and **Whole board**, sits under the board, and the board itself answers a pinch of two fingers, a drag once it is zoomed in, and the wheel over the board, which zooms it (a sideways swipe moves a zoomed board). A press that moved is not a tap: the click that ends a drag is swallowed, so the piece under a finger that panned the board is not turned. The view is the drawing's own `viewBox`, so the pipes stay crisp however far in it is. `zoom: "off"` leaves the board as it is. `view()` and `zoom("in" | "out" | "fit")` are on the handle; for a board you draw yourself, see `attachSuidoView` in [docs/API.md](docs/API.md).

Under the board, unless `controls: false`: a line saying how far the water has got and how many ends leak, or that it is solved; a line of turns, par (if there is an `answer`) and hints; a line for what a hint says; and **Start over**, **Hint** (if `hints` is on and there is an `answer`, which lights a piece to turn) and the direction a tap turns. `chips` adds a row with each twist the board has, or Plain, each with the line that explains it as its hover text. Everything a button does is also a method on the handle (`restart`, `hint`, `turn`, `load`, `set`, `view`, `zoom`, `destroy`).

## The options of `mountSuido`

| Option | What it does |
| --- | --- |
| `code`, `answer` | the board, and its one answer; the answer is needed for Hint and the par, and is ignored if it is not an answer to the board |
| `progress` | a game half played, as `gameProgress` or an event's `progress` wrote it |
| `shown` | open on the answer, saying it was solved before, until the next turn |
| `turning` | `clockwise` (default) or `anticlockwise` |
| `hints` | offer Hint (default off) |
| `controls`, `chips` | the buttons and words under the board (default on), and the twists as chips (default off) |
| `zoom` | `auto` (default): a board too big for a thumb can be zoomed and moved about; `off`: never |
| `language` | `en` or `ja`; left out, the host's `lang` or the page's, and it follows the page's |
| `onChange`, `onTurn`, `onHint`, `onTurning`, `onSolve` | callbacks, and the same as DOM events on the host: `suido-change`, `suido-turn`, `suido-hint`, `suido-turning`, `suido-solve`. A `detail` has `code` (the game as a code), `progress` (to keep the game), `turns`, `hints`, `solved` and, for a turn or a hint, `cell` |
