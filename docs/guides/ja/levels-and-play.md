---
title: "レベルと、ページで遊ぶ方法"
section: how-to
order: 6
description: "固定レベル、今日のレベル、設置する盤と要素の使い方です。"
---

## レベル

```ts no-check
import { loadSuidoLevels, SUIDO_SIZES, SUIDO_LEVEL_COUNTS, openSuidoLevels } from "@johnmorrisdotca/suido/levels";
```

兄弟パッケージの [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) と同じように、Suido には番号の付いた固定レベルがあります。7×7のレベル12は誰にとっても同じ盤なので、そのタイムは誰とでも比べられます。

- **大きさ**：`5x5` から `14x14`、次に細長い3種類 `5x7`、`6x10`、`8x14`（幅×高さ）、さらに大きい盤 `20x20`、`28x28`、細長い `20x50` です。一覧は `SUIDO_SIZES`、各大きさのレベル数は `SUIDO_LEVEL_COUNTS` にあります。14×14以下の13種類はそれぞれ256問、大きい盤はそれぞれ64問（4まとまり）で、全部で3,520問です。
- **大きな駒の入った2つ目のセット**：`loadSuidoBigLevels()` は、普通の駒に2×2の大きな駒が混じる64問を読み込みます。大きさをまたいで1から100の点が付いています（`suidoBigScore(level)`）。
- **やさしい順**：`exactDifficultyOf` の値で、どのレベルも前のレベルよりやさしくなることはありません。`suidoMarks(size, level)` は1から5の難しさで、大きさのデータを読み込まずに調べられます。
- **16問ずつのまとまり**：前のまとまりをすべて解くと次が開きます（`openSuidoLevels(size, solved)`、`nextSuidoLevel`、`blockOf`、`blockRange`）。2つ目のまとまりからは、15問目で追加ルールを学び、16問目で試します（`suidoRole(size, level)`）。レベルの保存、読み込み、証明、作成の方法、順番、まとまりは [docs/LEVELS.md](../../LEVELS.md) にあります。

`twistsOf(layout)` は盤の追加ルール（`drains`、`pumps`、`locked`、`walls`、`wrap`、`inlet-outlet`）を返します。レベルのラベルや、一覧の絞り込みに使えます。

サイトでレベルを出すには、大きさとレベル番号を選び、その大きさを読み込み、行を読んで盤を遊び、プレイヤーの最終状態を行と照らし合わせます。

```ts no-check
const rows = await loadSuidoLevels("7x7");
const [board, , twists] = rows[11];               // level 12
const game = newGame(board)!;                     // play it; gameCode(game) is what the player ends with
checkSuidoAnswer(board, gameCode(game));          // { ok: true } when it is solved
```

レベルは大きさと番号で指定します（`"7x7"`、12）。解いた記録は盤のコードで保存するので、あとでレベルが追加されても正しいままです。比べる回数は `game.turns` で、基準回数は `tapsToAnswer(newGame(board)!, levelSolution(row)!)` です。

### 今日のレベル（日替わり）

```ts
import { dailySuidoLevel, suidoDay } from "@johnmorrisdotca/suido/levels";

dailySuidoLevel("7x7", new Date());      // a level number, 1 to 256: today's at 7×7
dailySuidoLevel("7x7", "2026-10-01");    // the same level for that day, from its text
suidoDay(new Date());                    // "2026-10-01": the day, counted in UTC
```

レベルは固定なので、今日のレベルにはシードもサーバーもいりません。日付と大きさだけで決まり、どの端末でも誰にとっても同じなので、2人がタイムを比べられます。日付は UTC で数えるため、世界中で同じ瞬間に切り替わります。大きさごとに別のレベルになり、その大きさの全レベルが一度ずつ出るまで、同じレベルは二度出ません（レベル数と同じ日数です）。プレイヤーが開いたまとまりは考慮しません。今日のレベルは誰でも遊べます。デモの **Today** ボタンで開けます。

## ページで遊ぶ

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

タップすると駒が右回りに4分の1回ります。Shift を押しながらタップするか右クリックすると左回りです（`turning: "anticlockwise"` なら逆になります）。矢印キーで駒を移動し、Enter かスペースで回します（Shift を押すと逆向き）。固定駒、空き地、十字は回りません。水はまず乾いた状態で描き、次の描画で塗るので、最初の流れが見えます。向きを変えて外れたパイプからは水が引いていきます。盤は盤の形そのままの1つの箱で、下の文章の行は必要な場所を確保しているので、駒を回したりメッセージが変わったりしても何も動きません。

大きい盤は拡大や移動ができます（ピンチ、ドラッグ、ホイール、または縮小、拡大、全体のボタン。`zoom: "off"` を指定するとそのままです）。盤の下には、水がどこまで届いたかの行、回数と基準回数の行、ヒントの行、**最初から**と**ヒント**のボタンがあります（`controls: false` で消せます）。`chips` を指定すると、盤の追加ルールごとのラベルの行が加わります。ボタンでできることは、すべてハンドルのメソッドでもできます（`restart`、`hint`、`turn`、`load`、`set`、`view`、`zoom`、`destroy`）。拡大、操作ボタン、ラベルについては [docs/PLAYING_IN_A_PAGE.md](../../PLAYING_IN_A_PAGE.md) で説明しています。

オプションは、`code` と `answer`（盤と唯一の解答。ヒントと基準回数に必要）、`progress`、`shown`、`turning`、`hints`、`controls`、`chips`、`zoom`、`language`、そしてコールバックの `onChange`、`onTurn`、`onHint`、`onTurning`、`onSolve` です。コールバックはホスト要素の DOM イベント（`suido-change`、`suido-turn`、`suido-hint`、`suido-turning`、`suido-solve`）でもあります。それぞれの働きは [docs/PLAYING_IN_A_PAGE.md](../../PLAYING_IN_A_PAGE.md) にあります。

### 要素

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/suido@1/dist/element-define.js"></script>
<suido-board size="7x7" level="12"></suido-board>
<suido-board code="5x5:…" answer="5x5:…" turning="anticlockwise" chips hints></suido-board>
```

バンドルでは `import "@johnmorrisdotca/suido/element/define"` を使うこともできます。属性は、変わるたびに読み直します：`size` と `level`（パッケージのレベル。指定すると読み込みます）か、`code` と `answer`。ほかに `progress`、`shown`、`turning`、`hints`、`controls="off"`、`chips`、`zoom="off"`、`lang` があります。`turning`、`hints`、`lang` の変更はすぐに反映され、新しい盤は最初から始まります。上のイベントを発生させ、`restart()` と `hint()` のメソッドがあります。どちらのエントリーもサーバーで読み込んで安全です。
