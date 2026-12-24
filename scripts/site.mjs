// Builds the static demo for GitHub Pages into ./site: the page, written here from the family's
// shared header and footer, with the family's stylesheet, Suido's own, the board's style, the page's
// script and the compiled library beside it.
import { appendFileSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { pageCreditsHtml, pageHeaderHtml, pageTitle } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
import { SUIDO_LEVEL_COUNTS } from "../dist/levels.js";
import { SUIDO_PLAY_STYLE } from "../dist/play-entry.js";
import { API_CSS, apiPage } from "./api.mjs";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "./family-template.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "suido";
const ALT =
  "Suido: three 8×8 pipe boards, one half way with its leaks, one with several pumps and one with walls, the water running blue.";
const total = Object.values(SUIDO_LEVEL_COUNTS)
  .reduce((sum, count) => sum + count, 0)
  .toLocaleString("en-US");
const ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%232f5d4a'/%3E%3Cpath d='M18 50H50V82M50 50H82' fill='none' stroke='%23f3efe4' stroke-width='16'/%3E%3Cpath d='M18 50H50V82M50 50H82' fill='none' stroke='%231b8fe3' stroke-width='6'/%3E%3C/svg%3E";

// What each page says it is (kazoku-ui's page-frame): the header line, the title and the description are these same words.
const NOTICE = "https://github.com/johnmorrisdotca/suido/blob/main/LICENSE";
const NAMES = { en: "Suido 水道", ja: "水道 Suido" };
const INDEX_TEXTS = {
  en: {
    name: NAMES.en,
    what: "pipe-connecting puzzle",
    description: `Play Suido, the pipe puzzle: ${total} levels from 5×5 to 28×28 and long pipe boards, easy to hard, with walls, locked pieces, wrap-around edges, several pumps, drains and inlet-to-outlet paths. Every level has exactly one answer. Free and open source, in English and Japanese.`,
  },
  ja: {
    name: NAMES.ja,
    what: "パイプをつなぐパズル",
    description: `パイプを回して水を届けるパズルです。5×5から28×28までの盤と細長い盤を合わせて${total}レベルあり、やさしいものから難しいものまでそろっています。壁、固定駒、端がつながる盤、複数のポンプ、排水口、入口から出口への道もあります。どのレベルも答えは一つです。英語と日本語で使える、無料のオープンソースです。`,
  },
};
const BUILDER_TEXTS = {
  en: {
    name: NAMES.en,
    what: "build a pipe-puzzle embed",
    description: "Choose a fixed or daily pipe puzzle, preview it and copy the embed code.",
  },
  ja: {
    name: NAMES.ja,
    what: "パイプパズルの埋め込みを作る",
    description: "決まった問題か今日の問題を選び、表示を確かめて、埋め込みコードをコピーできます。",
  },
};
const credits = pageCreditsHtml(
  {
    en: "The pieces and levels are this package's own work, under the MIT licence. No one else's data is used.",
    ja: "駒とレベルはこのパッケージで作ったものです（MITライセンス）。外部のデータは使っていません。",
  },
  { href: NOTICE },
);
const framed = (html, texts) =>
  html.replace("<!--frame:header-->", pageHeaderHtml(texts, { meta: true })).replace("<!--frame:credits-->", credits);

const uses = [
  `const rows = await loadSuidoLevels("8x8")  // 256 levels, easiest first, each with exactly one answer`,
  `const big = await loadSuidoBigLevels()  // 64 levels with big 2×2 pieces among the ordinary ones, easiest of all to hardest`,
  `SUIDO_PIECE_GUIDE  // every piece, with a board to draw it on: drawGuidePiece(piece) is its picture`,
  `loadSuidoLevels("28x28")  // the huge boards: 20×20, 28×28 and 20×50, sixty-four levels each`,
  `checkSuidoAnswer(rows[11][0], levelAnswer(rows[11]))  // { ok: true }: level 12's board and its answer`,
  `declaredTwists(rows[239])  // ["walls", "locked"]: what level 240 asks beyond turning pipes`,
  `const made = makeSuido({ size: 8, kind: "inlet-outlet", locked: 3, walls: 4, seed: 7 })  // a board of your own`,
  `makeSuido({ size: 12, bigs: 6, blocks: 4, seed: 7 })  // with big pieces and squares that turn as one`,
  `flowOf(layout, masks).wet  // where the water has got to`,
  `turnAt(game, cell)  // a tap: one piece, a quarter turn (a locked piece stays)`,
  `drawSuido(layout, { masks })  // the board as SVG text, and drawSuidoThumb(layout) for a small one`,
  `mountSuido(element, { code, answer, hints: true })  // a board to play, by tap, mouse and keyboard, with the water flowing`,
  `<suido-board size="8x8" level="12" chips hints></suido-board>  // the same in a tag`,
  `dailySuidoLevel("8x8", new Date())  // the level of the day at 8×8, the same for everybody`,
  `openSuidoLevels("8x8", solved)  // 16, 32, …`,
];
const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// The page is demo/index.html; each <!-- family:key --> in it is replaced by the text below.
const pageParts = {
  head: familyHead({
    id,
    title: pageTitle(INDEX_TEXTS.en),
    description: INDEX_TEXTS.en.description,
    ogTitle: "Suido 水道 — Pipe-connecting puzzle",
    ogDescription: `Turn the pipes until the water reaches every drain. ${total} levels, each with one answer.`,
  }),
  thumbnail: thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT }),
  icon: ICON,
  style: SUIDO_PLAY_STYLE,
  header: familyHeader({
    id,
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  uses: uses.map((line) => `<li><code>${escapeHtml(line)}</code></li>`).join("\n          "),
  footer: familyFooter({ id }),
  script: `<script>${FAMILY_SCRIPT}</script>\n    <script type="module" src="kazoku-parts.js"></script>\n    <script type="module" src="embed-panel.js"></script>`,
};
const page = framed(
  readFileSync("demo/index.html", "utf8").replace(/<!-- ?family:([A-Za-z]+) ?-->/g, (_match, key) => pageParts[key]),
  INDEX_TEXTS,
);

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true });
// The docs build copies this sheet too. Keep muted text readable against the family's light page.
appendFileSync("site/family.css", "\n:root { --muted: #62665f; }\n");
cpSync("dist", "site/dist", { recursive: true });
writeFileSync("site/index.html", page);
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The family header's language picker and theme switch, as one small module for every page of the site (the demo, the builder, the API reference and the docs).
await build({
  stdin: {
    contents:
      'import "@johnmorrisdotca/kazoku-ui/language-picker/define";\nimport "@johnmorrisdotca/kazoku-ui/theme-switch/define";\nimport "@johnmorrisdotca/kazoku-ui/page-frame/define";\n',
    resolveDir: process.cwd(),
  },
  outfile: "site/kazoku-parts.js",
  bundle: true,
  format: "esm",
  minify: true,
  logLevel: "silent",
});
// The demo's "Put it in your page": kazoku-ui's embed panel, filled with this board's choices and code.
await build({
  entryPoints: ["demo/embed-panel.js"],
  outfile: "site/embed-panel.js",
  external: ["./dist/*"],
  bundle: true,
  format: "esm",
  minify: true,
  logLevel: "silent",
});
// The API reference, made from the source: every export of every entry point.
writeFileSync("site/api.css", API_CSS);
writeFileSync("site/api.html", apiPage({ id, name: "Suido", icon: ICON }));
console.log("site/ is ready: serve it, or let the Pages workflow publish it.");

for (const file of ["builder.js", "builder.css"]) cpSync(`demo/${file}`, `site/${file}`);
cpSync("demo/embed", "site/embed", { recursive: true });
// The embed page's small credit line, and the module that draws it.
writeFileSync(
  "site/embed/index.html",
  readFileSync("demo/embed/index.html", "utf8").replace(
    "<!--frame:credits-->",
    pageCreditsHtml({ en: "Puzzle by Suido (MIT)", ja: "パズル：Suido（MIT）" }, { embed: true, href: NOTICE }),
  ),
);
await build({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/kazoku-page-frame.js",
  bundle: true,
  format: "esm",
  minify: true,
  logLevel: "silent",
});
writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  head: familyHead({ id, title: pageTitle(BUILDER_TEXTS.en), description: BUILDER_TEXTS.en.description }),
  builderHeader: familyHeader({
    id,
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: `<script>${FAMILY_SCRIPT}</script>\n    <script type="module" src="kazoku-parts.js"></script>`,
};
writeFileSync(
  "site/builder.html",
  framed(
    readFileSync("demo/builder.html", "utf8").replace(
      /<!-- ?family:([A-Za-z]+) ?-->/g,
      (_match, key) => builderParts[key],
    ),
    BUILDER_TEXTS,
  ),
);
