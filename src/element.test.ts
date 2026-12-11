// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from "vitest";

import { defineBoard, SuidoBoard } from "./element-define.ts";
import { loadSuidoLevels } from "./levels.ts";

afterEach(() => document.body.replaceChildren());

describe("<suido-board>", () => {
  it("loads an official level and reports and recovers from an out-of-range choice", async () => {
    expect(customElements.get("suido-board")).toBe(SuidoBoard);
    const board = new SuidoBoard();
    board.grid = "5x5";
    board.level = 9999;
    const loaded = vi.fn();
    const failed = vi.fn();
    board.addEventListener("suido-load", loaded);
    board.addEventListener("suido-error", failed);
    document.body.append(board);

    await vi.waitFor(() => expect(board.querySelector('[role="status"]')?.textContent).toMatch(/valid grid and level/));
    expect(failed).toHaveBeenCalledTimes(1);
    expect(board.mount).toBeNull();
    expect(loaded).not.toHaveBeenCalled();

    board.level = 1;
    await vi.waitFor(() => expect(loaded).toHaveBeenCalledTimes(1));
    const [level] = await loadSuidoLevels("5x5");
    expect(loaded.mock.calls[0]?.[0]).toMatchObject({ detail: { grid: "5x5", level: 1, day: null, code: level?.[0] } });
    expect(board.game?.start.width).toBe(5);
    expect(board.querySelector('[role="status"]')).toBeNull();
  });

  it("discards a pending level after disconnect and loads when reconnected", async () => {
    const board = new SuidoBoard();
    const loaded = vi.fn();
    board.grid = "20x50";
    board.level = 1;
    board.addEventListener("suido-load", loaded);
    document.body.append(board);
    board.remove();
    await loadSuidoLevels("20x50");
    expect(board.mount).toBeNull();
    expect(board.childNodes).toHaveLength(0);
    expect(loaded).not.toHaveBeenCalled();

    document.body.append(board);
    await vi.waitFor(() => expect(loaded).toHaveBeenCalledTimes(1));
    expect(board.game?.start).toMatchObject({ width: 20, height: 50 });
    board.remove();
    expect(board.mount).toBeNull();
    expect(board.childNodes).toHaveLength(0);
  });

  it("keeps the game when host callbacks change and restores saved progress on a new element", () => {
    defineBoard("article-puzzle");
    const registered = customElements.get("article-puzzle")!;
    defineBoard("article-puzzle");
    expect(customElements.get("article-puzzle")).toBe(registered);

    const board = document.createElement("article-puzzle") as SuidoBoard;
    board.code = "2x2:h100";
    board.controls = false;
    document.body.append(board);
    const mount = board.mount;
    const onTurn = vi.fn();
    board.options = { onTurn };
    board.mount?.turn(0);
    expect(board.mount).toBe(mount);
    expect(board.querySelector(".sdp-controls")).toBeNull();
    expect(board.progress).toBe("1000:1");
    expect(onTurn).toHaveBeenCalledWith(expect.objectContaining({ turns: 1, cell: 0, progress: board.progress }));

    const restored = new SuidoBoard();
    restored.code = board.code;
    restored.progress = board.progress;
    document.body.append(restored);
    expect(restored.game).toEqual(board.game);
    restored.restart();
    expect(restored.progress).toBe("0000:0");
    expect(board.progress).toBe("1000:1");
  });
});
