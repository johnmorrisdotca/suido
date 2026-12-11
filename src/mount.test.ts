// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from "vitest";

import { mountSuido, type SuidoMount } from "./play-entry.ts";

// Two north-facing ends on the top row. Only the pump and the other end need turning.
const code = "2x2:h100";
const answer = "2x2:i800";
let mounted: SuidoMount | null = null;

afterEach(() => {
  mounted?.destroy();
  mounted = null;
  document.body.replaceChildren();
  document.documentElement.removeAttribute("lang");
});

describe("the native player", () => {
  it("hints, moves keyboard focus and reports a solve only once per game", () => {
    const host = document.body.appendChild(document.createElement("div"));
    const onHint = vi.fn();
    const onSolve = vi.fn();
    const solved = vi.fn();
    host.addEventListener("suido-solve", solved);
    const board = mountSuido(host, { code, answer, hints: true, onHint, onSolve })!;
    mounted = board;
    const pump = host.querySelector<SVGGElement>('[data-cell="0"]')!;
    const end = host.querySelector<SVGGElement>('[data-cell="1"]')!;

    host.querySelector<HTMLButtonElement>('[data-action="hint"]')!.click();
    expect(pump.getAttribute("data-hint")).toBe("true");
    expect(onHint).toHaveBeenCalledWith(expect.objectContaining({ cell: 0, hints: 1, turns: 0, solved: false }));
    pump.focus();
    pump.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    expect(pump.hasAttribute("data-hint")).toBe(false);
    expect(board.progress()).toBe("1000:1");

    pump.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(document.activeElement).toBe(end);
    expect(pump.getAttribute("tabindex")).toBe("-1");
    end.dispatchEvent(new KeyboardEvent("keydown", { key: " ", shiftKey: true, bubbles: true }));
    expect(board.flow().solved).toBe(true);
    expect(onSolve).toHaveBeenCalledExactlyOnceWith({
      code: answer,
      progress: "1300:2",
      turns: 2,
      hints: 1,
      solved: true,
    });
    expect(solved.mock.calls[0]?.[0]).toMatchObject({
      detail: onSolve.mock.calls[0]?.[0],
      bubbles: true,
      composed: true,
    });

    board.turn(1);
    expect(board.flow().solved).toBe(false);
    board.turn(1, true);
    expect(board.flow().solved).toBe(true);
    expect(onSolve).toHaveBeenCalledTimes(1);
    expect(solved).toHaveBeenCalledTimes(1);
  });

  it("restores real progress, ignores invalid loads, starts over and removes its input listeners", () => {
    const host = document.body.appendChild(document.createElement("div"));
    const onChange = vi.fn();
    expect(mountSuido(host, { code: "not a board" })).toBeNull();
    expect(host.childNodes).toHaveLength(0);
    const board = mountSuido(host, { code, answer, progress: "1000:1", onChange })!;
    mounted = board;
    expect(board.game().masks).toEqual([2, 1, 0, 0]);
    expect(board.game().turns).toBe(1);
    board.load({ code: "not a board" });
    expect(board.progress()).toBe("1000:1");
    expect(onChange).not.toHaveBeenCalled();

    host.querySelector<HTMLButtonElement>('[data-action="restart"]')!.click();
    expect(onChange).toHaveBeenLastCalledWith({ code, progress: "0000:0", turns: 0, hints: 0, solved: false });
    board.load({ code, answer, progress: "old or malformed progress" });
    expect(board.progress()).toBe("0000:0");

    const cell = host.querySelector('[data-cell="0"]')!;
    board.destroy();
    mounted = null;
    cell.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(host.childNodes).toHaveLength(0);
    expect(host.dataset.turns).toBeUndefined();
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("follows the document language, with an explicit language taking precedence", async () => {
    const host = document.body.appendChild(document.createElement("div"));
    const board = mountSuido(host, { code, answer, chips: true, shown: true })!;
    mounted = board;
    const restart = host.querySelector('[data-action="restart"]')!;
    expect(board.flow().solved).toBe(true);
    expect(restart.textContent).toBe("Start over");

    document.documentElement.lang = "ja";
    await vi.waitFor(() => expect(restart.textContent).toBe("最初から"));
    board.set({ language: "en" });
    document.documentElement.lang = "fr";
    await Promise.resolve();
    expect(restart.textContent).toBe("Start over");
  });
});
