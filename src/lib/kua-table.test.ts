import { describe, expect, it } from "vitest";
import { KUA_TABLE, kuaNumber } from "./fengshui";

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

describe("Kua directions from the trigrams", () => {
  // The classical rule (Big Wandering Year, 大遊年): write each Kua's trigram as three lines, bottom
  // to top. The lines that differ between a person's trigram and a direction's name the result.
  const LINES: Record<number, string> = {
    1: "010",
    2: "000",
    3: "100",
    4: "011",
    6: "111",
    7: "110",
    8: "001",
    9: "101",
  };
  const BY_CHANGED_LINES: Record<string, (typeof CATEGORIES)[number]> = {
    "000": "growth",
    "001": "wealth",
    "110": "health",
    "111": "love",
    "100": "harm",
    "011": "fiveGhosts",
    "101": "sixKillings",
    "010": "totalLoss",
  };

  it("matches the table for all 64 pairs", () => {
    for (const person of KUAS) {
      for (const place of KUAS) {
        const changed = [0, 1, 2]
          .map((i) => (LINES[person]![i] === LINES[place]![i] ? "0" : "1"))
          .join("");
        const category = BY_CHANGED_LINES[changed]!;
        expect(KUA_TABLE[person]![category], `Kua ${person} ${category}`).toBe(
          HOME_DIRECTION[place],
        );
      }
    }
  });
});

describe("Kua number by birth year", () => {
  // Published table for 1929-2048 (Wikibooks, "Ba Zi/Kua Number"): it starts at 8 (male) and 7
  // (female) in 1929, then the male number falls and the female number rises by one each year.
  // It prints 5 where this site uses 2 for men and 8 for women. Its separate row for 1928 is left
  // out: it gives 7 for men, which breaks the table's own sequence (it should be 9).
  it("matches the published table", () => {
    const wrap = (n: number) => ((((n - 1) % 9) + 9) % 9) + 1;
    for (let year = 1929; year <= 2048; year++) {
      const male = wrap(8 - (year - 1929));
      const female = wrap(7 + (year - 1929));
      expect(kuaNumber(year, "male"), `${year} male`).toBe(male === 5 ? 2 : male);
      expect(kuaNumber(year, "female"), `${year} female`).toBe(female === 5 ? 8 : female);
    }
  });
});
