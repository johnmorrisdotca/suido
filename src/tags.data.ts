/** The id of one kind of level.
 *
 * @example
 * ```ts
 * import type { SuidoTagId } from "@johnmorrisdotca/suido/catalogue";
 *
 * const tag: SuidoTagId = "wraparound";
 * console.log(tag);
 * ```
 */
export type SuidoTagId =
  | "puzzle"
  | "one-player"
  | "pipe-puzzle"
  | "square"
  | "rectangle"
  | "elongated"
  | "small"
  | "medium-size"
  | "large"
  | "huge"
  | "plain"
  | "drains"
  | "multiple-pumps"
  | "locked-pieces"
  | "walls"
  | "wraparound"
  | "inlet-outlet"
  | "big-pieces"
  | "block-turns"
  | "easy"
  | "medium"
  | "hard";

/** What a tag is called in English, Japanese and French, how the Japanese is read, and what else a person may type.
 *
 * @example
 * ```ts
 * import { SUIDO_TAGS, type SuidoTagDefinition } from "@johnmorrisdotca/suido/catalogue";
 *
 * const tag: SuidoTagDefinition = SUIDO_TAGS.walls;
 * console.log(tag.en, tag.ja, tag.reading, tag.fr);
 * ```
 */
export type SuidoTagDefinition = {
  readonly en: string;
  readonly ja: string;
  readonly reading: string;
  readonly fr: string;
  readonly parent?: SuidoTagId;
  readonly search: { readonly en: readonly string[]; readonly ja: readonly string[]; readonly fr: readonly string[] };
};

/** The whole vocabulary of level tags, by id.
 *
 * @example
 * ```ts
 * import { SUIDO_TAGS } from "@johnmorrisdotca/suido/catalogue";
 *
 * console.log(SUIDO_TAGS.drains.ja);
 * ```
 */
export const SUIDO_TAGS: Readonly<Record<SuidoTagId, SuidoTagDefinition>> = {
  puzzle: {
    en: "Puzzle",
    ja: "パズル",
    reading: "ぱずる",
    fr: "Casse-tête",
    search: { en: ["puzzle game", "logic puzzle", "brain teaser"], ja: ["パズルゲーム", "ロジックパズル"], fr: ["jeu de réflexion"] },
  },
  "one-player": {
    en: "One player",
    ja: "一人用",
    reading: "ひとりよう",
    fr: "Un joueur",
    search: { en: ["single player", "solo", "1 player"], ja: ["一人で遊ぶ", "ひとりであそぶ", "1人用"], fr: ["solo", "un seul joueur"] },
  },
  "pipe-puzzle": {
    en: "Pipe puzzle",
    ja: "パイプつなぎ",
    reading: "ぱいぷつなぎ",
    fr: "Tuyaux à raccorder",
    parent: "puzzle",
    search: { en: ["pipes", "pipe connecting", "plumbing", "water"], ja: ["パイプパズル", "配管", "はいかん", "水道", "すいどう", "水", "みず"], fr: ["tuyaux", "plomberie", "eau"] },
  },
  square: {
    en: "Square board",
    ja: "正方形",
    reading: "せいほうけい",
    fr: "Grille carrée",
    search: { en: ["square"], ja: ["正方形の盤", "ましかく"], fr: ["carrée", "carré"] },
  },
  rectangle: {
    en: "Rectangle board",
    ja: "長方形",
    reading: "ちょうほうけい",
    fr: "Grille rectangulaire",
    search: { en: ["rectangle", "rectangular"], ja: ["長方形の盤", "ながしかく"], fr: ["rectangle", "rectangulaire"] },
  },
  elongated: {
    en: "Long board",
    ja: "細長い盤",
    reading: "ほそながいばん",
    fr: "Grille allongée",
    parent: "rectangle",
    search: { en: ["elongated", "long", "narrow", "tall"], ja: ["長い盤面", "ながいばんめん", "細長い", "縦長"], fr: ["allongée", "longue"] },
  },
  small: {
    en: "Small board",
    ja: "小さい盤",
    reading: "ちいさいばん",
    fr: "Petite grille",
    search: { en: ["small", "little", "mini"], ja: ["小さい", "ちいさい"], fr: ["petite"] },
  },
  "medium-size": {
    en: "Medium board",
    ja: "中くらいの盤",
    reading: "ちゅうくらいのばん",
    fr: "Grille moyenne",
    search: { en: ["medium size", "mid-size"], ja: ["中くらい", "中型"], fr: ["taille moyenne"] },
  },
  large: {
    en: "Large board",
    ja: "大きい盤",
    reading: "おおきいばん",
    fr: "Grande grille",
    search: { en: ["large", "big"], ja: ["大きい", "おおきい"], fr: ["grande"] },
  },
  huge: {
    en: "Huge board",
    ja: "特大の盤",
    reading: "とくだいのばん",
    fr: "Très grande grille",
    search: { en: ["huge", "very large", "giant"], ja: ["特大", "巨大", "きょだい"], fr: ["immense", "géante"] },
  },
  plain: {
    en: "Basic rules",
    ja: "基本ルール",
    reading: "きほんるーる",
    fr: "Règles de base",
    search: { en: ["plain", "classic", "no twists"], ja: ["基本", "ふつうのルール"], fr: ["classique", "simple"] },
  },
  drains: {
    en: "Drains",
    ja: "排水口",
    reading: "はいすいこう",
    fr: "Drains",
    search: { en: ["drain", "multiple drains"], ja: ["はいすい", "排水"], fr: ["évacuation", "évacuations"] },
  },
  "multiple-pumps": {
    en: "Several pumps",
    ja: "ポンプ複数",
    reading: "ぽんぷふくすう",
    fr: "Plusieurs pompes",
    search: { en: ["pumps", "multiple pumps", "two pumps"], ja: ["ポンプ", "複数のポンプ"], fr: ["pompes"] },
  },
  "locked-pieces": {
    en: "Locked pieces",
    ja: "固定駒",
    reading: "こていごま",
    fr: "Pièces verrouillées",
    search: { en: ["locked", "padlock", "fixed pieces"], ja: ["固定", "鍵つき", "かぎつき", "ロック"], fr: ["pièces fixes", "cadenas"] },
  },
  walls: {
    en: "Walls",
    ja: "壁",
    reading: "かべ",
    fr: "Murs",
    search: { en: ["wall"], ja: ["壁あり", "かべあり"], fr: ["mur"] },
  },
  wraparound: {
    en: "Edges join",
    ja: "端がつながる",
    reading: "はしがつながる",
    fr: "Bords reliés",
    search: { en: ["wrap", "wrap around", "wrapping", "torus"], ja: ["つながる端", "ループする盤", "ループ"], fr: ["bords qui se rejoignent"] },
  },
  "inlet-outlet": {
    en: "Inlet to outlet",
    ja: "入口から出口へ",
    reading: "いりぐちからでぐちへ",
    fr: "De l'entrée à la sortie",
    search: { en: ["inlet", "outlet", "one path"], ja: ["一本道", "いっぽんみち", "入口", "出口"], fr: ["entrée", "sortie"] },
  },
  "big-pieces": {
    en: "Big pieces",
    ja: "大きな駒",
    reading: "おおきなこま",
    fr: "Grandes pièces",
    search: { en: ["big piece", "2x2 pieces"], ja: ["大きい駒", "大きいピース"], fr: ["grande pièce"] },
  },
  "block-turns": {
    en: "Block turns",
    ja: "ブロック回転",
    reading: "ぶろっくかいてん",
    fr: "Blocs tournants",
    search: { en: ["linked block", "linked blocks", "rotating blocks"], ja: ["まとめて回る", "ブロック"], fr: ["bloc", "blocs"] },
  },
  easy: {
    en: "Easy",
    ja: "やさしい",
    reading: "やさしい",
    fr: "Facile",
    search: { en: ["beginner"], ja: ["かんたん", "簡単", "初心者", "初級"], fr: ["débutant"] },
  },
  medium: {
    en: "Medium",
    ja: "ふつう",
    reading: "ふつう",
    fr: "Moyen",
    search: { en: ["intermediate"], ja: ["普通", "中級"], fr: ["intermédiaire", "moyenne"] },
  },
  hard: {
    en: "Hard",
    ja: "むずかしい",
    reading: "むずかしい",
    fr: "Difficile",
    search: { en: ["difficult", "expert", "challenging"], ja: ["難しい", "上級"], fr: ["ardu"] },
  },
};
