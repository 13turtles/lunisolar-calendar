import { describe, expect, it } from "vitest";
import { dayPillar, pillarCn } from "./lunar";
import {
  SECTORS,
  annualCenterStar,
  currentSolarTerm,
  dailyCenterStar,
  hourlyReadings,
  kuaNumber,
  readDay,
  starGrid,
  zodiacOfYear,
} from "./fengshui";

describe("kuaNumber (Eight Mansions)", () => {
  // Published examples: male 1985 = 6; formula 10 - r (male) / r + 5 (female), 1900s.
  it.each([
    [1984, "male", 7],
    [1984, "female", 8],
    [1985, "male", 6],
    [1985, "female", 9],
    [1990, "male", 1],
    [1991, "male", 9],
    [1991, "female", 6],
    [2001, "male", 8],
    [2001, "female", 7],
  ] as const)("%i %s -> %i", (year, gender, expected) => {
    expect(kuaNumber(year, gender)).toBe(expected);
  });

  it("never returns 5 and always stays within 1-9, for every year and gender", () => {
    for (let y = 1900; y <= 2100; y++) {
      for (const g of ["male", "female"] as const) {
        const k = kuaNumber(y, g);
        expect(k).toBeGreaterThanOrEqual(1);
        expect(k).toBeLessThanOrEqual(9);
        expect(k).not.toBe(5);
      }
    }
  });

  it("born before Li Chun uses the previous year", () => {
    expect(kuaNumber(1985, "male", true)).toBe(kuaNumber(1984, "male"));
  });
});

describe("zodiacOfYear", () => {
  it("maps known years", () => {
    expect(zodiacOfYear(2024)).toBe("Dragon");
    expect(zodiacOfYear(2026)).toBe("Horse");
    expect(zodiacOfYear(1984)).toBe("Rat");
  });
});

describe("flying stars", () => {
  it("annual centre star: 2024 = 3, 2025 = 2, 2026 = 1", () => {
    expect(annualCenterStar(2024)).toBe(3);
    expect(annualCenterStar(2025)).toBe(2);
    expect(annualCenterStar(2026)).toBe(1);
  });
  it("star grid is a permutation of 1-9 (Lo Shu)", () => {
    for (let c = 1; c <= 9; c++) {
      const stars = starGrid(c)
        .map((g) => g.star)
        .sort();
      expect(stars).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    }
  });
  it("has nine sectors", () => expect(SECTORS).toHaveLength(9));
});

describe("daily reading", () => {
  it("is deterministic and complete for every day of 2026", () => {
    for (let i = 0; i < 365; i++) {
      const date = new Date(2026, 0, 1 + i);
      const r = readDay(date);
      expect(r).toEqual(readDay(date));
      expect(["auspicious", "neutral", "caution"]).toContain(r.rank);
      expect(r.dayStar.number).toBeGreaterThanOrEqual(1);
      expect(r.dayStar.number).toBeLessThanOrEqual(9);
    }
  });
  it("gives 12 hourly readings", () =>
    expect(hourlyReadings(new Date(2026, 5, 1))).toHaveLength(12));
});

describe("solar terms (approximate fixed dates)", () => {
  it("returns the term in force", () => {
    expect(currentSolarTerm(new Date(2026, 11, 19)).name).toBe("Da Xue");
    expect(currentSolarTerm(new Date(2026, 1, 17)).name).toBe("Li Chun");
    expect(currentSolarTerm(new Date(2026, 0, 3)).name).toBe("Dong Zhi");
  });
});

describe("dailyCenterStar (solstice method)", () => {
  const day = (y: number, m: number, d: number) => new Date(y, m - 1, d);

  it("moves exactly one step per day, except at the two yearly turning points", () => {
    let turns = 0;
    let prev = dailyCenterStar(day(2020, 1, 1));
    for (let i = 1; i < 366 * 6; i++) {
      const cur = dailyCenterStar(day(2020, 1, 1 + i));
      const up = cur === (prev % 9) + 1;
      const down = cur === ((prev + 7) % 9) + 1;
      if (!up && !down) turns++;
      prev = cur;
    }
    // each turn is ascending->descending or back: ~2 per year over 6 years
    expect(turns).toBeLessThanOrEqual(12);
  });

  it("the Jia-Zi day nearest the winter solstice is star 1 and nearest the summer solstice is 9", () => {
    for (let y = 2000; y <= 2060; y++) {
      for (const [m, d, star] of [
        [12, 21, 1],
        [6, 21, 9],
      ] as const) {
        // the Jia-Zi day nearest the solstice (smallest offset)
        const offsets = Array.from({ length: 61 }, (_, i) => i - 30).sort(
          (p, q) => Math.abs(p) - Math.abs(q),
        );
        const off = offsets.find((o) => pillarCn(dayPillar(day(y, m, d + o))) === "甲子")!;
        if (Math.abs(off) === 30) continue; // equidistant Jia-Zi days: schools break the tie differently
        expect(dailyCenterStar(day(y, m, d + off))).toBe(star);
      }
    }
  });

  it("stays within 1-9", () => {
    for (let i = 0; i < 3000; i++) {
      const s = dailyCenterStar(day(2000, 1, 1 + i));
      expect(s).toBeGreaterThanOrEqual(1);
      expect(s).toBeLessThanOrEqual(9);
    }
  });
});
