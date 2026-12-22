/** Every fixed level of every size, and the big-pieces set, tagged by kind and searchable in English, Japanese and
 * French. A size's boards are loaded only when a search needs them. */

import { suidoBigBand, suidoBigSize } from "./bigLevels.ts";
import { SUIDO_SIZES, type SuidoSize, sizeOf, suidoBand } from "./levelCounts.ts";
import { loadSuidoBigLevels, loadSuidoLevels } from "./levels.ts";
import { SUIDO_TAGS, type SuidoTagId } from "./tags.data.ts";

export { SUIDO_TAGS, type SuidoTagDefinition, type SuidoTagId } from "./tags.data.ts";

/** One level as the catalogue lists it. `big` says which list `number` counts in: the big-pieces set, or its size's.
 *
 * @example
 * ```ts
 * import { findSuidoLevels, type SuidoCatalogueLevel } from "@johnmorrisdotca/suido/catalogue";
 *
 * const first: SuidoCatalogueLevel = (await findSuidoLevels("", { size: "5x5" }))[0]!;
 * console.log(first.size, first.number, first.big, first.tags);
 * ```
 */
export type SuidoCatalogueLevel = {
  readonly size: SuidoSize;
  readonly number: number;
  readonly big: boolean;
  readonly tags: readonly SuidoTagId[];
};

/** What to keep: a tag or a list of tags of which any one will do, a size, and whether it is of the big-pieces set.
 *
 * @example
 * ```ts
 * import { findSuidoLevels, type SuidoCatalogueFilter } from "@johnmorrisdotca/suido/catalogue";
 *
 * const filter: SuidoCatalogueFilter = { size: "7x7", tag: ["walls", "drains"], big: false };
 * console.log((await findSuidoLevels("", filter)).length);
 * ```
 */
export type SuidoCatalogueFilter = {
  readonly tag?: SuidoTagId | readonly SuidoTagId[];
  readonly size?: SuidoSize;
  readonly big?: boolean;
};

const TWIST_TAGS: Readonly<Record<string, SuidoTagId>> = {
  drains: "drains",
  pumps: "multiple-pumps",
  locked: "locked-pieces",
  walls: "walls",
  wrap: "wraparound",
  "inlet-outlet": "inlet-outlet",
  "big-pieces": "big-pieces",
  "block-turns": "block-turns",
};

function levelOfKind(
  size: SuidoSize,
  number: number,
  big: boolean,
  twists: string,
  band: SuidoTagId,
): SuidoCatalogueLevel {
  const { width, height } = sizeOf(size)!;
  const long = Math.max(width, height) / Math.min(width, height);
  const area = width * height;
  const found = twists.split(" ").flatMap((twist) => TWIST_TAGS[twist] ?? []);
  const tags = new Set<SuidoTagId>([
    "one-player",
    "pipe-puzzle",
    width === height ? "square" : "rectangle",
    ...(long >= 1.5 ? (["elongated"] as const) : []),
    area < 50 ? "small" : area <= 120 ? "medium-size" : area < 400 ? "large" : "huge",
    ...(found.length > 0 ? found : (["plain"] as const)),
    band,
  ]);
  for (const tag of tags) {
    const { parent } = SUIDO_TAGS[tag];
    if (parent) tags.add(parent);
  }
  return Object.freeze({ size, number, big, tags: Object.freeze([...tags].sort()) });
}

const made = new Map<string, Promise<readonly SuidoCatalogueLevel[]>>();

function sizeLevels(size: SuidoSize): Promise<readonly SuidoCatalogueLevel[]> {
  let kept = made.get(size);
  if (kept === undefined) {
    kept = loadSuidoLevels(size).then((rows) =>
      rows.map((row, index) => levelOfKind(size, index + 1, false, row[2], suidoBand(size, index + 1))),
    );
    made.set(size, kept);
  }
  return kept;
}

function bigLevels(): Promise<readonly SuidoCatalogueLevel[]> {
  let kept = made.get("big");
  if (kept === undefined) {
    kept = loadSuidoBigLevels().then((rows) =>
      rows.map((row, index) =>
        levelOfKind(suidoBigSize(index + 1) as SuidoSize, index + 1, true, row[2], suidoBigBand(index + 1)),
      ),
    );
    made.set("big", kept);
  }
  return kept;
}

const plain = (text: string): string =>
  text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/[ァ-ヶ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60))
    .replace(/[\s_'’-]+/g, " ")
    .trim();

const terms = (Object.keys(SUIDO_TAGS) as SuidoTagId[]).map((id) => {
  const { en, ja, reading, fr, search } = SUIDO_TAGS[id];
  return [id, [id, en, ja, reading, fr, ...search.en, ...search.ja, ...search.fr].map(plain)] as const;
});

const named = (text: string): SuidoTagId[] => terms.filter(([, words]) => words.includes(text)).map(([id]) => id);

/** Japanese is written without spaces: a run of tag names, with or without の between them, as each name's tags. */
function split(text: string): SuidoTagId[][] | undefined {
  for (let end = text.length; end > 0; end--) {
    const ids = named(text.slice(0, end));
    if (ids.length === 0) continue;
    const rest = text.slice(end).replace(/^の/, "");
    if (rest === "") return [ids];
    const after = split(rest);
    if (after) return [ids, ...after];
  }
  return undefined;
}

const SKIPPED = new Set("a and the of with de des du la le les un une et avec en".split(" "));

/** For each thing the text asks for, the tags that answer it. A level must carry one tag of every set. */
function asked(wanted: string): SuidoTagId[][] {
  const whole = named(wanted);
  if (whole.length > 0) return [whole];
  const words = wanted.split(" ").filter((word) => !SKIPPED.has(word));
  if (words.length === 0) return [[]];
  return words.flatMap((word) => {
    if (/[^a-z0-9]/.test(word)) {
      return split(word) ?? [terms.filter(([, all]) => all.some((term) => term.startsWith(word))).map(([id]) => id)];
    }
    // A Latin word of one to three letters must be a whole word; a longer one may begin a word.
    const holds = (part: string) => (word.length > 3 ? part.startsWith(word) : part === word);
    return [terms.filter(([, all]) => all.some((term) => term.split(" ").some(holds))).map(([id]) => id)];
  });
}

/** The levels a text and a filter keep, by size in the order of `SUIDO_SIZES` and then the big-pieces set. A text is read
 * against every name and search word of each tag in English, Japanese and French: a text that is exactly one of them
 * finds that kind, and several words must each name something the level is. No text keeps everything. A `size` or
 * `big` filter loads only those boards.
 *
 * @param query - What a person typed.
 * @param filter - A tag or tags, any of which will do, a size, and the big-pieces set or not.
 * @returns The matching levels.
 * @example
 * ```ts
 * import { findSuidoLevels } from "@johnmorrisdotca/suido/catalogue";
 *
 * console.log((await findSuidoLevels("wraparound walls", { size: "9x9" })).length);
 * ```
 */
export async function findSuidoLevels(
  query = "",
  filter: SuidoCatalogueFilter = {},
): Promise<readonly SuidoCatalogueLevel[]> {
  const sizes = filter.big === true ? [] : filter.size === undefined ? SUIDO_SIZES : [filter.size];
  const lists = await Promise.all([...sizes.map(sizeLevels), ...(filter.big === false ? [] : [bigLevels()])]);
  const tags = filter.tag === undefined ? undefined : ([] as SuidoTagId[]).concat(filter.tag);
  const wanted = plain(query);
  const sets = wanted ? asked(wanted) : [];
  return lists
    .flat()
    .filter(
      (level) =>
        (filter.size === undefined || level.size === filter.size) &&
        (tags === undefined || tags.some((tag) => level.tags.includes(tag))) &&
        sets.every((set) => set.some((tag) => level.tags.includes(tag))),
    );
}

/** How many of the matching levels carry each tag, counting a level once for each tag it has.
 *
 * @param query - As in `findSuidoLevels`.
 * @param filter - As in `findSuidoLevels`.
 * @returns The number of matches and a count for every tag among them.
 * @example
 * ```ts
 * import { suidoLevelFacets } from "@johnmorrisdotca/suido/catalogue";
 *
 * console.log((await suidoLevelFacets("hard", { size: "8x14" })).tags.walls);
 * ```
 */
export async function suidoLevelFacets(
  query = "",
  filter: SuidoCatalogueFilter = {},
): Promise<{ readonly total: number; readonly tags: Readonly<Partial<Record<SuidoTagId, number>>> }> {
  const found = await findSuidoLevels(query, filter);
  const tags: Partial<Record<SuidoTagId, number>> = {};
  for (const level of found) for (const tag of level.tags) tags[tag] = (tags[tag] ?? 0) + 1;
  return { total: found.length, tags };
}
