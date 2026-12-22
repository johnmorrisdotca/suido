---
title: "エントリーポイント、見た目の変更、制限"
section: explanation
order: 9
description: "エントリーポイント、色のプロパティとライト、ダークの値、そして制限の一覧です。"
---

Suido は3つの部分からできていて、それぞれ単独で使えます。**パズル**（盤、ルール、ソルバー、ジェネレーター、レベル。文字列を扱うただの関数）、**描画**（SVG の文字列と水を塗る機能）、**ページ**（設置する盤やタグ）です。どのエントリーに何があるかは、[ページで遊ぶ](#エントリーポイント)の下の表にあります。例では7×7のレベル12を遊びます。

## 最初に覚える呼び出し

| 呼び出し | 働き |
| --- | --- |
| `makeSuido(options)` | 解答が1つだけの新しい盤と、その難しさ |
| `newGame(code)`, `turnAt(game, cell, by)` | 遊んでいる途中のゲームとタップ。どちらも新しいゲームを返す純粋な関数 |
| `flowOf(layout, masks)`, `isGameSolved(game)` | 水の状態：どのマスに水があるかと、盤が解けたか |
| `checkSuidoAnswer(board, answer)` | 解答が盤を解いているかを O(マス数) で確認。サーバーで信頼できます |
| `loadSuidoLevels(size)`, `levelAnswer(row)`, `dailySuidoLevel(size, date)` | 番号付きの固定レベル（大きさごとに読み込み）と、今日のレベル |
| `hintFor(game, answer)`, `tapsToAnswer(game, answer)` | 次に回す駒と、基準回数 |
| `drawSuido(layout, options)`, `paintSuido(svg, layout, masks, quarters)` | 盤を SVG の文字列にし、その上に水を書き込む |
| `mountSuido(host, options)` and `<suido-board>` | 要素の中で遊ぶ盤、またはタグ1つで遊ぶ盤 |

## エントリーポイント

| 読み込み先 | 内容 |
| --- | --- |
| `@johnmorrisdotca/suido` | ルール、ソルバー、ジェネレーター、難しさ、ゲーム |
| `@johnmorrisdotca/suido/draw` | 描画、そのスタイル、水を塗る機能 |
| `@johnmorrisdotca/suido/play` | `mountSuido`：どの要素でも、タップ、マウス、キーボードで遊べる盤。ボタン、言葉、ラベル、イベント付き |
| `@johnmorrisdotca/suido/element` | `<suido-board>` の元になる `SuidoBoard` クラス。拡張したり、別の名前で登録したりできます |
| `@johnmorrisdotca/suido/element/define` | ページに `<suido-board>` を登録します（読み込むだけで働きます） |
| `@johnmorrisdotca/suido/levels` | レベルの読み込み、数、まとまり、今日のレベル、レベルが持つルール |
| `@johnmorrisdotca/suido/levels-info` | 読み込み以外の情報：数、まとまり、開いているレベル、行の読み取り、印、学ぶ内容、今日のレベル。盤のデータは含まないので、全大きさのデータを持ちたくないサーバー向けです |
| `@johnmorrisdotca/suido/levels-5x5`, `@johnmorrisdotca/suido/levels-6x6`, `@johnmorrisdotca/suido/levels-7x7`, `@johnmorrisdotca/suido/levels-8x8`, `@johnmorrisdotca/suido/levels-9x9`, `@johnmorrisdotca/suido/levels-10x10`, `@johnmorrisdotca/suido/levels-11x11`, `@johnmorrisdotca/suido/levels-12x12`, `@johnmorrisdotca/suido/levels-13x13`, `@johnmorrisdotca/suido/levels-14x14` | 正方形の大きさ1種類分のレベルのデータ（`SUIDO_5X5` など）。ほかは読み込みません |
| `@johnmorrisdotca/suido/levels-5x7`, `@johnmorrisdotca/suido/levels-6x10`, `@johnmorrisdotca/suido/levels-8x14`, `@johnmorrisdotca/suido/levels-20x50` | 細長い形1種類分のレベル（`SUIDO_5X7` など） |
| `@johnmorrisdotca/suido/levels-big` | 大きな駒の64レベル（`SUIDO_BIG`）。`loadSuidoBigLevels()` で読み込み、大きさ、点数、学ぶ内容は盤なしで `levels-info` にあります |
| `@johnmorrisdotca/suido/levels-20x20`, `@johnmorrisdotca/suido/levels-28x28` | 大きい盤1種類分のレベル（`SUIDO_20X20`、`SUIDO_28X28`） |
| `@johnmorrisdotca/suido/marks` | すべてのレベルの難しさの印と学ぶ内容のデータ |

## 見た目の変更

特定のブランドの色は使っていません。描画と遊べる盤の色はカスタムプロパティで決まり、ページは変えたいものだけを指定します。色は端末のライトとダークの設定に従います。`<html>` に `data-theme="light"` か `"dark"` を付けると固定できます。

**描画**（`drawSuido`、`drawSuidoThumb`）の `.suido` のカスタムプロパティ：

| プロパティ | 色を付けるもの | ライト | ダーク |
| --- | --- | --- | --- |
| `--sd-line` | マスの後ろの盤。マスの間の線として見えます | `#d9d1bf` | `#171a18` |
| `--sd-ground` | マスの地面 | `#fbf8f1` | `#262a27` |
| `--sd-edge` | パイプの周りの濃い縁取り | `#3b4148` | `#0c0f11` |
| `--sd-pipe` | 水のないパイプ | `#aeb7c0` | `#838c95` |
| `--sd-water` | 水 | `#1b8fe3` | `#4db6ff` |
| `--sd-source` | ポンプ | `#1b5fa6` | `#2f7fcf` |
| `--sd-bowl` | 排水口の皿 | `#3b6a7e` | `#6aa4bd` |
| `--sd-leak` | 開いた端と、端がつながる盤の点線の縁 | `#e04a2f` | `#ff6a4d` |
| `--sd-focus` | キーボードがある駒の輪 | `#b5452c` | `#ffb199` |
| `--sd-hint` | ヒントで光る駒の地面 | `#f6dc8a` | `#5a4a1a` |
| `--sd-solved` | 解けた盤の地面 | `#e8f3ec` | `#20332a` |
| `--sd-wall` | 壁 | `#7a4f2c` | `#c99a64` |
| `--sd-lock` | 鍵と、固定駒の枠 | `#8a6a2e` | `#d9b565` |
| `--sd-plate` | 大きな駒の下の台 | `#ebe2cc` | `#323830` |
| `--sd-plate-edge` | 台の縁（実線か点線） | `#8d8467` | `#7d8a75` |
| `--sd-plate-solved` | 解けた盤の大きな駒の台 | `#dcebdc` | `#2b4034` |
| `--sd-pivot` | ブロックが回る位置の輪と矢印 | `#b5452c` | `#ff8a6b` |
| `--sd-step` | 水が1マス進む時間（色ではなく時間）。盤の深さから自動で設定します | `80ms` | 同じ |

**遊べる盤**（`mountSuido` と `<suido-board>`）は、描画のプロパティに加えて、`.suido-play` の6つのプロパティを使います。

| プロパティ | 色を付けるもの | ライト | ダーク |
| --- | --- | --- | --- |
| `--sdp-ink` | 文字と、押されたボタン | `#1f2320` | `#ece8dc` |
| `--sdp-muted` | 回数、基準回数、ヒントの行 | `#6b6f68` | `#a09d93` |
| `--sdp-rule` | 枠線 | `#ddd6c6` | `#3a3d38` |
| `--sdp-surface` | ボタンとラベル | `#fbf8f1` | `#1d201e` |
| `--sdp-accent` | ヒントの文 | `#b5452c` | `#ff8a6b` |
| `--sdp-good` | 盤が解けた後の状態の行 | `#2f7a4f` | `#6fcf97` |

```css
suido-board, .suido, .suido-play { --sd-water: #0f7fd0; --sd-leak: #c2331a; --sdp-accent: #8a1c1c; }
```

デモのページが実際の例です。緑のフェルトと布の模様はファミリー共通のスタイルシート [`demo/family.css`](../../../demo/family.css) で、兄弟パッケージのどのデモでもまったく同じファイルであり、テストがそのハッシュを確かめています。プロパティで変えられないところは、描画の部品のクラスとデータ属性（`sd-cell`、`sd-pipe`、`sd-wall`、`sd-lock`、`sd-plate`、`sd-pivot`、`data-wet`、`data-role`、`data-locked`、`data-block`）で指定できます。

## 制限

これらはテストで確かめています。名前のあるものはエクスポートしています。

| 制限 | 値 | 指定する場所 |
| --- | --- | --- |
| レベルの大きさ | `SUIDO_SIZES` の16種類：5×5から14×14、5×7、6×10、8×14、大きい20×20、28×28、20×50 | `SUIDO_SIZES`, `SUIDO_LEVEL_COUNTS` |
| レベル数 | 大きさごとに持ち、16問ずつのまとまり。1種類につき256、大きい盤は64 | `SUIDO_LEVEL_COUNTS`, `SUIDO_BLOCK` |
| 盤の1辺 | 2から64マス。端がつながる盤と入口から出口への盤は3以上 | `MAX_SIDE` |
| 大きな駒とブロック | 4マスの正方形。端をまたいだり、重なったり、ポンプを含んだりはできません。ネットワークの盤だけが持てます | `bigs` and `blocks` options |
| 拡大 | 盤全体の6倍まで。駒の幅が22ピクセル未満の場合に使えます | `SUIDO_MOST_ZOOM`, `needsZoom` |
| ポンプ | 1つ以上で、6マスにつき1つまで。入口から出口への盤はちょうど1つ | the `sources` option |
| 難しさ | 同じ大きさ、種類、端のつながりの盤の中で1から100 | `difficultyOf` |
| 難しさを指定した生成 | 4以内の盤ができるまで最大60盤 | the `attempts` and `tolerance` options |
| シード | 任意の整数。符号なし32ビットとして読みます | `seededRandom` |
| 数える解答の数 | 2つまで。「たくさん」を調べるコストは「2つ」と同じです | the `limit` argument of `solve` and `countSolutions` |
| ソルバーの作業量 | 200,000局面。それを超えると判断できないと返します | the `budget` argument of `solve` and `countSolutions` |
| 日付 | `YYYY-MM-DD`、UTC で数えます | `isSuidoDay` |

ジェネレーターは呼んだときだけ動きます。解答の確認は探索をせず、かかる時間は盤の大きさに比例します。

## 対応ブラウザ

ES2020 モジュール、カスタム要素、SVG、CSS の `aspect-ratio` に対応したブラウザで動きます。Chrome と Edge 88、Safari 15、Firefox 89 以降で、すべて2021年以降のものです。要素はページ自体の DOM に描き、シャドウ DOM はなく、ページから届かない CSS もありません。デモは、本物の Chromium のスマートフォン幅（タッチあり）とパソコン幅、そして Safari のエンジンである WebKit のスマートフォン幅で遊んで確かめています。Firefox はこの中にありません。描画とページを除くパッケージ本体は DOM がいらず、Node 22 以降で動きます（CI は 22 と 24 で確認しています）。Deno と Bun は確認していません。動きを減らす設定では、水と回転はすぐに反映されます。

## 言語

英語、日本語、フランス語に対応しています。`language` オプション、ホスト要素の `lang`、ページの `lang` の順に選び、ページの `lang` が変わると追従します。デモには英語と日本語の切り替えがあり、初回はブラウザの言語を使います。ビルダーと埋め込みページではフランス語も選べます。盤の言葉（`SUIDO_STRINGS`、`suidoSay` で読みます）は3つの言語すべてにあります。**日本語とフランス語は入っていますが、母語話者の確認はまだです。修正を歓迎します。** すべての文字列は、英語と並べて [docs/strings-ja.md](../../strings-ja.md) と [docs/strings-fr.md](../../strings-fr.md) にあり、直すための [issue テンプレート](https://github.com/johnmorrisdotca/suido/issues/new?template=fix-a-translation.md)があります。そのほかの言語は、自分で表を用意して渡せます。
