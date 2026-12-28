# Changelog

All notable changes to this project are written here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/). Every level keeps its number, its
board and its answer, and a seed makes the board it always made.

## [Unreleased]

## [1.9.1] - 2026-12-28

### Changed

- The demo and the builder say at the top what the page is, with a way home, and credit the work above the footer; the embed page shows a small credit line. / デモと埋め込み作成ページの上部にページの内容とホームへのリンクを、フッターの上に出典を表示します。埋め込みページには出典を小さく表示します。
- The demo and the docs site have the family's new header, tabs, buttons and footer, from Kazoku UI 2.1. / デモとドキュメントサイトのヘッダー、タブ、ボタン、フッターを、Kazoku UI 2.1 の新しいものにしました。

## [1.9.0] - 2026-12-22

### Added

- A new entry, `@johnmorrisdotca/suido/catalogue`, lists the 3,520 fixed levels and the 64 big-pieces levels with tags by kind (board shape and size, twists and difficulty) in English, Japanese and French, and finds and counts them by text or tag, loading a size only when it is needed. 盤の形と大きさ、ルール、難しさのタグで、レベルを日本語、英語、フランス語で探せるようになりました。

### Changed

- The README is in English and Japanese, and its detail has moved into new guides, each in both languages. README を英語と日本語にし、詳しい説明を両方の言葉のガイドに移しました。

## [1.8.0] - 2026-12-06

### Added

- French: the board's words (`SUIDO_STRINGS.fr`, in `src/strings-fr.data.ts`, with French singulars), chosen by `language: "fr"`, `lang="fr"` on the element, or a page in any `fr-*` language. The builder and embed page offer French. Every French string is listed beside its English in `docs/strings-fr.md`, made and held by a test like `docs/strings-ja.md`.

## [1.7.0] - 2026-11-03

### Added

- **Put it in your page.** The demo ends with the family's shared panel (kazoku-ui's `<kazoku-embed-panel>`): choose a grid and a level, hints and a size, then pick how your page is made (a script tag, an ES module, React, Vue, Angular, Svelte or an iframe) and copy the code. The picture beside the code is the board those choices make.
- **Every way of using the package is tested.** `examples/` holds a file for each: a script tag from jsDelivr and from unpkg, an iframe of the embed page, Vite, webpack, React (and its server render), Vue, Svelte, Angular, TypeScript and Node. `pnpm test:usage` builds, type-checks or runs each against the package as npm packs it, opens the ones with a page in a browser, and checks that the guides hold the same text word for word. CI runs it.
- Five guides, each with a Japanese twin: plain HTML and CDNs, embed in an iframe, Vite and webpack, React, Vue, Svelte and Angular, and TypeScript and Node.
- `scripts/check-standard.mjs`, the family's must-have list, as a test (demo, embed page, documentation site in two languages, tested usage).

### Changed

- **The wheel zooms the board.** On a board big enough to be zoomed, the wheel over it now zooms about the pointer, as a pinch (control or command and the wheel) did; before, the wheel alone only moved a board already zoomed in. A sideways swipe, or Shift and the wheel, moves a zoomed board across. With the pointer anywhere else the page scrolls, and so it does for a wheel that starts with the zoom already at its end, so the page is never trapped. The README and the code's notes say so.
- The header's language chooser and theme switch are kazoku-ui's, as in the rest of the family; the demo page is `demo/index.html`.
- The README opens with the package's thumbnail, and the demo carries it as its link preview (og:image) and publishes the card, a dark card and an icon on Pages at `thumbnail.png`, `thumbnail-dark.png` and `icon.png`.

## [1.6.1] - 2026-10-31

### Changed

- Biome replaces ESLint as the formatter and linter, with the family's shared settings in `scripts/biome-family.json`; `pnpm lint` checks formatting too, and `pnpm format` applies it. The code is formatted once to 120 columns. Nothing a user of the package sees has changed.
- TypeScript targets ES2022, treats an indexed read as possibly missing, and refuses switch fallthrough and unmarked overrides.
- `pnpm check` also holds every source file to at most 500 lines of code (`scripts/check-size.mjs`; blank lines, comments, tests and data files are not counted). The generator's forest of pipes lives in `plan.ts`. The difficulty quantiles are a data file, `difficulty.reference.data.ts`.

### Fixed

- The issue chooser's security link shows again: an unquoted colon had made `.github/ISSUE_TEMPLATE/config.yml` invalid YAML.

## [1.6.0] - 2026-10-14

The board is a custom element with the family's standard embed attributes and a shared builder, and the package has an English and Japanese documentation site with a checked example for every export. The rules, levels, generator and saved progress are unchanged.

### Added

- Add the bilingual documentation site, checked public examples, paired guides, local search and machine-readable pages.
- Add a shared embed builder and validated, storage-free iframe for fixed or UTC daily levels.
- Add display sizes, grid, width, theme and spoken label while preserving old grid-size values, live progress getters and methods. Events now cross shadow boundaries.
- Share a package-independent embed builder for option controls, preview adapters, code tabs and shareable links.

### Changed

- The API link in the header reads "API" in English, so that the header takes the same number of rows in English and in Japanese on a phone, as the demo's test of a language change asks.
- Synchronize documentation tooling for repository layouts, generated type references, Node entry points and repository-specific README links.
- Keep large documentation resource catalogues on the entry index and the active resource beside core navigation, preserving every reference page; render valid default imports in HTML and Markdown.
- Group the package family by kind, alphabetize each group, and include the geography packages and REST in Pieces in the shared footer and README.
- Update the shared family description for addresses in all seven supported countries, including France and Germany.

## [1.5.0] - 2026-10-06

Everything that was exported still is, and a seed that asked for big pieces still makes the board it made.

### Added

- **Big pieces with anything inside them.** A big piece holds one, two or three separate pipes, and what four one-cell pieces can make side by side a plate can: two pipes side by side that never meet, a corner beside a straight, a cross or a tee inside a plate, three pipes in one. That is 699 shapes up to turning in 32 families (`BIG_SHAPES`, `BIG_FAMILIES`, `bigShapeById`, `bigShapeOf`, `bigShapesIn`), and the water in one pipe of a plate never reaches another. `makeSuido` takes `bigKinds`: `"five"` (the default, the five kinds a seed has always made), or `"simple"`, `"more"` or `"all"` (`BIG_MIXES`, `inBigMix`) for a wider choice. The solver, the checker, the code format and the drawing already read a plate by the pieces in its cells, so each has tests with the new shapes in.
- **Sixty-four levels with big pieces among the ordinary ones**, from the easiest to the hardest across every size from 5×5 to 20×20 (`loadSuidoBigLevels`, `@johnmorrisdotca/suido/levels-big`, and `levels-info`'s `suidoBigSize`, `suidoBigScore`, `suidoBigMarks`, `suidoBigTwists`, `suidoBigRole`, `suidoBigPieces`, `openSuidoBigLevels`, `nextSuidoBigLevel`, `firstUnsolvedSuidoBigLevel`). Each is a mix of 1×1 and 2×2 pieces with exactly one answer, scored 1 to 100 across every size, in four blocks of sixteen that teach blocks that turn as one, a second pump, walls and edges that join. They have 614 big pieces of 316 shapes in 29 families between them, more of them and trickier ones as the levels climb. The score is new (`bigScoreOf`, `exactBigScoreOf`, `blendBigScore`, `coverageOf`, `usedPiecesOf`, `sizeTermOf`): how much of the board the answer uses, on a log scale, and how tangled it is for its size, half and half.
- **A guide to every piece**: `SUIDO_PIECE_GUIDE` (ground, an end, a straight, an elbow, a tee, a cross, a pump, a drain, a locked piece, a wall, edges that join, a block that turns as one and thirteen big pieces), `SUIDO_BIG_FAMILIES_GUIDE` (one big piece of each family), `guidePieceById`, `guidePiecesOf`, and `drawGuidePiece` in the drawing entry, each with a board to draw it on. It is in `docs/PIECES.md` with a picture of each in the README, and a Pieces section on the demo, in English and Japanese.
- The demo's levels offer the set as "Big pieces" beside the levels by size, with its score, how many big pieces a level has and the share of the board they cover.

### Changed

- A level row keeps the answer for a big piece or a block as the quarter turns of its square, written at its top left cell with 0 at the other three (`turnsOf`, `levelSolution`): a square's pieces move round it, so a turn for each cell could not say it. Rows without squares are as they were, so no level changed.
- `openSuidoLevels`, `nextSuidoLevel` and `firstUnsolvedSuidoLevel` are `openLevels`, `nextLevel` and `firstUnsolvedLevel` of a count of levels with the size looked up first.
- To keep the README under the 64,000 characters npm can show, how levels are stored, read, proved and made moved to `docs/LEVELS.md`.

## [1.4.2] - 2026-10-06

Nothing that was exported has changed.

### Changed

- The test that counts a block's answers on boards of random pieces has the minute the test beside it has: it takes five to ten seconds, and a busy Node 24 runner went over vitest's five on two runs.
- The README takes the family's one layout, fully: a hero picture of the demo on a desk and on a phone in light and dark, a picture of each twist (a network, drains, several pumps, locked pieces, walls, wrap, inlet to outlet, a long board and a huge board), an Install section, an Examples section of eleven examples whose output is what they print, an Accessibility section and a short list of the calls to learn first. Its pictures are in `docs/images` (WebP, light and dark) and are retaken with `pnpm screenshots:readme` (it replaces `pnpm pictures`, `docs/desktop.jpg` and `docs/phone.jpg`; `e2e/shots.mjs` keeps only its general pictures); they are not in the tarball, and `pnpm test:package` fails if one is.
- To keep the README under the 64,000 characters npm can show, the table of every export moved to `docs/API.md`, the source tree to `docs/ARCHITECTURE.md`, how a board's difficulty is measured to `docs/DIFFICULTY.md`, and the generator's timings to `docs/GENERATOR.md`, each with a summary and a link left in the README. Nothing was removed, and the tests that hold these to the code read the files they moved to.
- `pnpm test:readme` type-checks and runs every TypeScript and JavaScript example in the README against the built package, as a CI job of its own, and `pnpm check` holds the README to the family's lint.
- Repository only: the package and everything it exports are unchanged. `CONTRIBUTING.md` is the family's one text with a section of its own for Suido, held to the master in johnmorrisdotca/.github by `src/family.test.js`; `ci.yml` and `pages.yml` are the family's one text (`pnpm check`, the demo, and the package on Linux, macOS and Windows), and any jobs of the package's own after them.

### Fixed

- The API reference page wraps a long entry path instead of running about 2 px wider than a 360 px screen. Nothing the package exports has changed.

## [1.4.1] - 2026-10-05

Nothing that was exported has changed.

### Added

- A test holds every `@johnmorrisdotca/suido@N` version pin in the README to this package's major version.

### Changed

- The family's list, in the README and in the demo's footer, names all twenty-four packages, Karakuri and Houseki included.
- The npm description is one sentence of 250 characters or fewer, so npm and its search show it whole; it is also the repository's About text. `homepage` is the demo site and `author` is `"John Morris"`, the same in every package.
- The GitHub Actions workflows use the current versions of the actions (checkout 7, setup-node 7, pnpm/action-setup 6; configure-pages 6, upload-pages-artifact 5 and deploy-pages 5 for Pages), which clears GitHub's Node 20 deprecation warning.

## [1.4.0] - 2026-10-05

Every export, every level, every board code and every answer of 1.3.0 is as it was, and a seed makes the board it always made. New: huge boards, big pieces,
and squares of four pieces that turn together.

### Added

- **Huge boards.** 20×20, 28×28 and the long 20×50, each with sixty-four fixed levels (four blocks of sixteen), each with exactly one answer, easy to hard by
  the measured difficulty: 3,520 levels in all. They teach drains, pumps and wrap, one to a block. Each size is its own import
  (`@johnmorrisdotca/suido/levels-20x20`, `-28x28`, `-20x50`), loaded when asked for. A board may now be up to 64 cells a side (`MAX_SIDE`, was 40), and the
  difficulty has reference sets for the sides 20, 28 and 32 (400 boards each, every kind and wrap; 20×50 is ranked among 32), so a huge level is placed among
  the boards of its own size. A board of a kind or a side there is no set for is ranked among the nearest side that has one, where it used to fail.
- **Big pieces** (`bigs` option, the `;b` list of a code, the `big-pieces` twist). A big piece fills four squares and has up to eight openings, two on each side; one tap
  turns the whole piece a quarter, where it stands. Five kinds (`BIG_KINDS`): an end, a hairpin, two pipes side by side, two pipes bending one inside the other, and a
  straight pipe with a branch. Solid plate and a ring at its middle in the drawing.
- **Blocks that turn as one** (`blocks` option, the `;k` list, the `block-turns` twist). Four ordinary pieces that a tap on any of them turns together a quarter: each
  moves round to the next place and turns with it, and none can be turned alone. A dashed rim and a ring where the four meet.
- Both work in any network (wrap, several pumps, walls, locked pieces elsewhere on the board, a difficulty to aim for), with exactly one answer, proved by the solver, which
  now solves a network in units (a piece, or a square that turns as one; `units.ts`) and is held to trying every way on small boards with squares. `checkSuidoAnswer` reads
  a square as the board's square turned a whole number of quarters, in O(cells). `turnAt`, `tapsToAnswer`, `hintFor`, `gameProgress`, `symmetryKey` and the drawing know them, and
  a hint on a square lights all four pieces. New: `blockInfo`, `blockAt`, `turnBlock`, `placeAfter` and the rest of `blocks.ts`; `bigMasksOf`, `bigKindOf`, `placeBlocks`;
  `gameFromCode(code, kept)`, a game from the code it was left as; `turnedToFaceAt(game, cell, answer)`, what a Hint does, the whole block for a block; `SUIDO_LEVEL_TWISTS`.
- **`@johnmorrisdotca/suido/levels-info`**: everything about the levels but the loader (counts, blocks, which levels are open, a row read, marks and lessons, the level of the
  day), so a server that only needs to know how many levels a size has does not carry every size's boards. `/levels` is this and the loader, as it was.
- **Zoom and pan for a board too big for a thumb** (`view.ts`, `zoom` option and attribute): where the pieces would be under 22 pixels across, three buttons under the board
  (Zoom out, Zoom in, Whole board), a pinch of two fingers, a drag once zoomed in, and the wheel with control held. A press that moved is not a tap, so panning never turns a
  piece. The view is the drawing's `viewBox`, so the pipes stay crisp; the arrow keys bring the piece they reach into view. `attachSuidoView` does the same for a board you draw
  yourself. `zoom: "off"` leaves a board as it is. In English and Japanese.
- The demo has the huge sizes, Big pieces and Block turns settings in Make a board, and zoom.

### Changed

- **Drains boards are made faster, most of all the big ones.** The solver asks a piece how it may face without making a list, and settles what is forced from the pieces
  beside the one just faced instead of looking at every piece again; the same answers, search and counts on every board (compared on 160 boards, both kinds), so no board and
  no level has moved. A board of more than 400 cells that the solver cannot prove in 4,000 positions is thrown away rather than searched for 20,000. A 28×28 drains board takes
  about half a second, where it took two to four. (Boards of 400 cells or fewer are made exactly as before.)
- **A tap on a big board is faster.** `paintSuido` writes only what has changed since the last tap, kept in a `WeakMap`, where it rewrote every piece. On 28×28 on a phone-speed CPU
  (Chromium, slowed four times) a tap reaches the screen in about 56 ms, where it took about 90; on 20×50 about 70 ms (about 125 before), of which the script is 10 to 14. What was left was almost all painting: every dry piece's arms and drips were painted though nothing could be seen of them, and now they are hidden a moment after the water leaves them.
- `twistsOf` and `SUIDO_TWISTS` list eight twists, the six of the levels in the order they teach them, then `big-pieces` and `block-turns`; `SUIDO_LEVEL_TWISTS` is the six.
- The solver and the difficulty measure solve and deduce a network in units, which for a board with no square is exactly what they did (the same answers, the same search, the same
  rounds, compared on six hundred boards), so no level's difficulty or order has moved.

## [1.3.0] - 2026-10-01

### Changed

- **Needs Node 22 or later; Node 20 is no longer supported.** Nothing else changed.

## [1.2.0] - 2026-10-01

Nothing that was exported has changed: every export, every level, every board
code and every answer is as it was. New: the board can be played in any page, as
a function or a tag; a level of the day; an API reference; and a README that
covers the package whole.

### Added

- **`@johnmorrisdotca/suido/play`**: `mountSuido(host, options)` draws a board
  into any element and plays it, as the demo did with code of its own. A tap
  turns a piece a quarter; shift with a tap, or a right click, turns it the
  other way; the arrows move between pieces and enter or space turns one. The
  water flows along the pipes as they join and runs back out of one turned away.
  Under the board: how far the water has got and how many ends leak, the turns,
  par and hints, what a hint says, **Start over**, **Hint**, the direction a tap
  turns, and the board's twists as chips. Every one is optional. Events
  (`suido-change`, `suido-turn`, `suido-hint`, `suido-turning`, `suido-solve`)
  carry the game as a code ready for `checkSuidoAnswer`, and as a short string to
  keep a game half played. English and Japanese, following the page's `lang`.
- **`<suido-board>`** (`/element`, `/element/define`): the same in a tag, with
  attributes for a level (`size` and `level`) or a board of your own (`code` and
  `answer`), `progress`, `shown`, `turning`, `hints`, `controls`, `chips` and `lang`.
- **`SUIDO_STRINGS`, `suidoSay`**: the board's words, in English and Japanese,
  listed in `docs/strings-ja.md` (made by `pnpm docs:make`, held to the source
  by a test). The twists have names and explanations in both.
- **`gameProgress(game)` and `gameFromProgress(code, progress)`**: a game half
  played as a short string, and the game it comes back as.
- **A level of the day.** `dailySuidoLevel(size, date)` names one level of a size
  for a date, the same for everybody on every machine, with no server and no
  seed. A day is counted in UTC and each size has a level of its own. Every level
  of a size comes up once before any comes up again (256 days). Also
  `suidoDay(date)`, `isSuidoDay(text)` and `SUIDO_DAILY_STRIDE`, from
  `@johnmorrisdotca/suido/levels`. The demo has a **Today** button.
- **An API reference page**, `api.html` on the demo site: every export of every
  entry point with its signature and its doc comment, made from the source when
  the site is built, so it cannot fall behind the code. The README and the demo's
  header link to it, and a test holds it to the source.
- **The README is the family's outline**: Features, Use it in your project (the
  API alone, one tag, React, Vue, Svelte and Angular), Playing it in a page,
  Theming (every custom property with its light and dark value), Limits, Browser
  support, Languages, Roadmap, Where it comes from, the family of sixteen
  packages, Contributing and Changes, held to the code by tests.
- **`pnpm test:frameworks`** builds the README's React, Vue, Svelte, Angular and
  plain-page examples from the packed tarball and solves a level in each, in
  Chromium and WebKit.
- An *Add my project* issue template, a pull request template, and a copy of the
  family's `SECURITY.md` and `CODE_OF_CONDUCT.md` kept in `scripts/community`
  and held equal by a test.

### Changed

- **The demo plays with the package's own `mountSuido`** instead of code of its
  own, and shows the board sooner: on a phone it sits about 600 pixels higher on
  the page than before (about 545 against 1,135), because the size and pipe-shape rows
  are now under the board, the lines of words are in the board's box and the
  header's reserved room fits the shortened pitch. The page keeps one steady box.
  Half-played levels kept by 1.1.0 are read as they were.
- The changelog is in the Keep a Changelog format, and `package.json`'s
  `homepage` is the demo.
- The README and `CONTRIBUTING.md` say Node 22 or later, which is what CI tests.
- The README's two pictures are taken again from the current demo.

## [1.1.0] - 2026-10-01

Fixed, numbered levels, as its sibling Tsunagi has them, and the twists that
commercial pipe games offer.

### Added

- 3,328 levels, 256 in each of 13 sizes: 5×5 to 14×14, and three long pipe
  shapes, 5×7, 6×10 and 8×14. Every level has exactly one answer, proved again
  on every build; every level is no easier than the one before by the measured
  difficulty; and a block of sixteen opens once the block before is solved. Each
  size is its own import (`@johnmorrisdotca/suido/levels-8x8`, or all of them
  through `@johnmorrisdotca/suido/levels`) and a level is a short row: its board
  as a code, its answer as a digit for each cell, and its twists.
- Twists, each a field a level declares and an option of `makeSuido`: locked
  pieces (`locked`), walls (`walls`), and boards where the water runs in one path
  from an inlet at the top left to an outlet at the bottom right
  (`inlet-outlet`), beside the drains, pumps and wrap that were already there.
  `twistsOf(layout)` reads them from a board. The first block of a size is plain;
  from the second, the 15th level of each block teaches a twist and the 16th
  tests it; later blocks combine them. What was read, taken and left is in
  `docs/TWISTS.md`.
- Board codes carry locked pieces (`;l…`), walls (`;w…`) and the flag `i`. A
  code of 1.0.0 is read as it was, and every board a 1.0.0 seed made is made
  again unchanged (held by a test).
- `checkSuidoAnswer` also asks that a locked piece is as the board gave it and
  that an inlet-outlet answer runs in one path. `turnAt` leaves a locked piece
  (`canTurnAt`).
- The drawing: walls as bars, locked pieces with a frame and a padlock, and
  `drawSuidoThumb`, a board drawn small in a few dozen elements for a page that
  shows a block of levels at once.
- `exactDifficultyOf`, the score before it is rounded (the levels are put in
  order by it); difficulty reference sets for the inlet-outlet kind.
- `symmetryKey` and `transformLayout`, a board's identity under turning and
  mirroring it.
- The demo is reworked to Tsunagi's shape: a size row, a row of pipe shapes, a
  level picker with arrows, the twists as chips and the difficulty as marks, the
  sixteen levels of a block drawn small, solves and half-played levels kept on
  the device, and a solved level opening on its answer. "Make a board" keeps
  the seeded boards, now with the inlet-outlet kind, locked pieces and walls.
  Every new word is in English and Japanese.

## [1.0.0] - 2026-10-01

The first release: Suido, a pipe puzzle, with its rules, solver, generator and
drawing, and a demo to play.

### Added

- Boards as short codes (size, flags and a character a cell), answers in the
  same code, and a check a server can trust in O(cells).
- The water: where it reaches from the pumps, in what order, and where it runs
  out of an open end.
- Two kinds: a network, where every piece must carry water, and drains, where
  every drain must be reached and spare pieces may stay dry. Boards that wrap,
  with up to several pumps, from 2×2 to 40×40 and not only square.
- A solver that counts answers (arc consistency and search for a network,
  growing a network for drains), held to trying every way on small boards.
- A seeded generator whose every board has exactly one answer, proved by the
  solver; a difficulty from 1 to 100 within each size, measured and ranked
  against a reference set made by the generator, and boards made to a
  difficulty asked for.
- The drawing as SVG text, the style that makes the water flow along the pipes
  as they join and run back out of one turned away, and a painter that updates
  a board in place.
- A demo in English and Japanese, with the family's cloth patches, a hint, a
  timer, and keyboard play.

[Unreleased]: https://github.com/johnmorrisdotca/suido/compare/v1.9.1...HEAD
[1.9.1]: https://github.com/johnmorrisdotca/suido/compare/v1.9.0...v1.9.1
[1.9.0]: https://github.com/johnmorrisdotca/suido/compare/v1.8.0...v1.9.0
[1.8.0]: https://github.com/johnmorrisdotca/suido/compare/v1.7.0...v1.8.0
[1.7.0]: https://github.com/johnmorrisdotca/suido/compare/v1.6.1...v1.7.0
[1.6.0]: https://github.com/johnmorrisdotca/suido/compare/v1.5.0...v1.6.0
[1.4.1]: https://github.com/johnmorrisdotca/suido/compare/v1.4.0...v1.4.1
[1.3.0]: https://github.com/johnmorrisdotca/suido/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/johnmorrisdotca/suido/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/johnmorrisdotca/suido/compare/03866cf...v1.1.0
[1.0.0]: https://github.com/johnmorrisdotca/suido/commit/03866cf
