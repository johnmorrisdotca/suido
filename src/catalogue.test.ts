import { describe, expect, it } from "vitest";

import { findSuidoLevels, SUIDO_TAGS, type SuidoTagId, suidoLevelFacets } from "./catalogue.ts";

const ids = Object.keys(SUIDO_TAGS) as SuidoTagId[];
const all = async (query: string, ...tags: SuidoTagId[]) => {
  const found = await findSuidoLevels(query);
  return found.length > 0 && found.every((level) => tags.every((tag) => level.tags.includes(tag)));
};

describe("the tag vocabulary", () => {
  it("names every tag in English, Japanese and French, with a kana reading and search words", () => {
    for (const id of ids) {
      const tag = SUIDO_TAGS[id];
      expect(id).toMatch(/^[a-z]+(-[a-z]+)*$/);
      for (const name of [tag.en, tag.fr]) expect(name, id).toMatch(/[A-Za-z]/);
      expect(tag.ja, id).toMatch(/[ぁ-んァ-ヶ一-龠]/);
      expect(tag.reading, id).toMatch(/^[ぁ-んー]+$/);
      for (const words of [tag.search.en, tag.search.ja, tag.search.fr]) expect(words.length, id).toBeGreaterThan(0);
      if (tag.parent) expect(ids).toContain(tag.parent);
    }
  });
});

describe("the level catalogue", () => {
  it("lists every fixed level with known, sorted tags, their parents and one difficulty", async () => {
    const levels = await findSuidoLevels();
    expect(levels).toHaveLength(3520 + 64);
    for (const level of levels) {
      expect(level.tags).toEqual([...new Set(level.tags)].sort());
      for (const tag of level.tags) {
        const { parent } = SUIDO_TAGS[tag];
        if (parent && !level.tags.includes(parent)) expect.fail(`${level.size} ${level.number} lacks ${parent}`);
      }
      expect(level.tags.filter((tag) => ["easy", "medium", "hard"].includes(tag))).toHaveLength(1);
    }
    expect(Object.keys((await suidoLevelFacets()).tags).sort()).toEqual([...ids].sort());
  });
});

describe("findSuidoLevels", () => {
  it("finds each tag by every name and search word", async () => {
    for (const id of ids) {
      const tag = SUIDO_TAGS[id];
      const words = [id, tag.en, tag.ja, tag.reading, tag.fr, ...tag.search.en, ...tag.search.ja, ...tag.search.fr];
      for (const word of words) {
        const found = await findSuidoLevels(word);
        expect(
          found.some((level) => level.tags.includes(id)),
          `${id}: ${word}`,
        ).toBe(true);
      }
    }
  });

  it("answers the searches that found nothing before", async () => {
    expect(await all("wraparound", "wraparound")).toBe(true);
    expect(await all("locked pieces", "locked-pieces")).toBe(true);
    expect(await all("長い盤面", "elongated")).toBe(true);
    expect(await all("大きい壁", "large", "walls")).toBe(true);
    expect(await all("pipes with walls", "walls")).toBe(true);
    expect(await findSuidoLevels("quetzalfloop")).toEqual([]);
  });

  it("combines a size, the big-pieces set and tags", async () => {
    const big = await findSuidoLevels("", { big: true });
    expect(big).toHaveLength(64);
    expect(big.every((level) => level.big && level.tags.includes("big-pieces"))).toBe(true);
    const found = await findSuidoLevels("hard", { size: "9x9", big: false, tag: ["walls", "drains"] });
    expect(found.length).toBeGreaterThan(0);
    expect(found.every((level) => level.size === "9x9" && level.tags.includes("hard"))).toBe(true);
    expect((await suidoLevelFacets("", { size: "5x5", big: false })).total).toBe(256);
  });
});
