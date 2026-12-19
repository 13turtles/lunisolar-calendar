import { describe, expect, it } from "vitest";
import { KUA_TABLE } from "./fengshui";

const CATEGORIES = [
  "wealth",
  "health",
  "love",
  "growth",
  "harm",
  "fiveGhosts",
  "sixKillings",
  "totalLoss",
] as const;

/** The compass direction each trigram (Kua number) sits in. Kua 5 is not used. */
const HOME_DIRECTION: Record<number, string> = {
  1: "N",
  2: "SW",
  3: "E",
  4: "SE",
  6: "NW",
  7: "W",
  8: "NE",
  9: "S",
};
const KUAS = Object.keys(HOME_DIRECTION).map(Number);
const kuaAt = (direction: string) => KUAS.find((k) => HOME_DIRECTION[k] === direction);

describe("Kua direction table", () => {
  it("has the eight Kua numbers and no 5", () => {
    expect(Object.keys(KUA_TABLE).map(Number).sort()).toEqual(KUAS.sort());
  });

  it("uses each of the eight directions exactly once per Kua", () => {
    for (const k of KUAS) {
      const entry = KUA_TABLE[k]!;
      const dirs = CATEGORIES.map((c) => entry[c]);
      expect(new Set(dirs).size, `Kua ${k}`).toBe(8);
    }
  });

  it("puts a Kua's own direction in 'growth' (Fu Wei)", () => {
    for (const k of KUAS) expect(KUA_TABLE[k]!["growth"], `Kua ${k}`).toBe(HOME_DIRECTION[k]);
  });

  it("keeps the good directions inside the Kua's own East or West group", () => {
    for (const k of KUAS) {
      const entry = KUA_TABLE[k]!;
      for (const c of ["wealth", "health", "love", "growth"] as const) {
        const other = kuaAt(entry[c])!;
        expect(KUA_TABLE[other]!.group, `Kua ${k} ${c}`).toBe(entry.group);
      }
      for (const c of ["harm", "fiveGhosts", "sixKillings", "totalLoss"] as const) {
        const other = kuaAt(entry[c])!;
        expect(KUA_TABLE[other]!.group, `Kua ${k} ${c}`).not.toBe(entry.group);
      }
    }
  });

  it("is symmetric: if A's X direction is B, then B's X direction is A", () => {
    for (const a of KUAS) {
      for (const c of CATEGORIES) {
        const b = kuaAt(KUA_TABLE[a]![c])!;
        expect(KUA_TABLE[b]![c], `Kua ${a} ${c} -> Kua ${b}`).toBe(HOME_DIRECTION[a]);
      }
    }
  });

  // Rows published for Kua 2, 3 and 6 (Eight Mansions / Ba Zhai tables on fengshui sites).
  it.each([
    [2, ["NE", "W", "NW", "SW", "E", "SE", "S", "N"]],
    [3, ["S", "N", "SE", "E", "SW", "NW", "NE", "W"]],
    [6, ["W", "NE", "SW", "NW", "SE", "E", "N", "S"]],
  ])("matches the published row for Kua %i", (k, row) => {
    const e = KUA_TABLE[k]!;
    expect(CATEGORIES.map((c) => e[c])).toEqual(row);
  });
});
