import process from "node:process";

import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { serve } from "./demo.mjs";

const views = [
  ["level", "/?mode=levels&size=7x7&level=1&lang=en", '#board[data-painted="true"]'],
  ["generator", "/?mode=make&size=7x7&seed=21&lang=ja&theme=dark", '#board[data-painted="true"]'],
  ["builder", "/builder.html?lang=en", '#bld-stage suido-board[data-painted="true"]'],
  ["embed", "/embed/?grid=5x5&level=1&lang=ja", 'suido-board[data-painted="true"]'],
];

test.describe("visual regression", () => {
  test.use({ viewport: { width: 1280, height: 1120 } });

  for (const [name, path, ready] of views) {
    test(name, async ({ page }, info) => {
      test.skip(
        info.project.name !== "chromium-desk" || process.platform !== "linux",
        "Uses the Linux desktop baseline",
      );
      await serve(page);
      await page.goto(path);
      await expect(page.locator(ready)).toBeVisible();
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      await expect(page).toHaveScreenshot(`${name}.png`, { animations: "disabled" });
    });
  }
});

test.describe("accessibility", () => {
  for (const [name, path, ready] of [
    ...views,
    ["pieces", "/?lang=en#pieces", "#pieces-small"],
    ["use", "/?lang=en#embed", "#embed-panel"],
    ["documentation", "/docs/index.html", "main h1"],
    ["API reference", "/api.html", "main h1"],
  ]) {
    test(name, async ({ page }, info) => {
      test.skip(info.project.name !== "chromium-desk", "Scan each view once");
      await serve(page);
      await page.goto(path);
      await expect(page.locator(ready)).toBeVisible();
      await page.evaluate(() => Promise.all(document.getAnimations().map(({ finished }) => finished)));
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
    });
  }
});
