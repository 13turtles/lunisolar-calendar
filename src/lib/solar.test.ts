import { describe, expect, it } from "vitest";
import { solarTermsOfYear } from "./solar";
import { currentSolarTerm } from "./fengshui";
import { monthPillar, pillarCn, solarYear, yearPillar } from "./lunar";

const ymd = (y: number, i: number) => {
  const t = solarTermsOfYear(y)[i]!;
  return `${y}-${t.month}-${t.day}`;
};

// Index: 0 Xiao Han, 2 Li Chun, 5 Chun Fen, 6 Qing Ming, 11 Xia Zhi, 17 Qiu Fen, 23 Dong Zhi.
describe("solarTermsOfYear — widely published dates (China Standard Time)", () => {
  it.each([
    [2017, 2, "2017-2-3"],
    [2021, 2, "2021-2-3"],
    [2024, 2, "2024-2-4"],
    [2025, 2, "2025-2-3"],
    [2026, 2, "2026-2-4"],
    [2024, 5, "2024-3-20"],
    [2026, 5, "2026-3-20"],
    [2023, 6, "2023-4-5"],
    [2025, 6, "2025-4-4"],
    [2025, 11, "2025-6-21"],
    [2025, 17, "2025-9-23"],
    [2024, 23, "2024-12-21"],
    [2025, 23, "2025-12-21"],
    [2025, 0, "2025-1-5"],
  ])("%i term %i is %s", (year, index, expected) => {
    expect(ymd(year, index)).toBe(expected);
  });
});

describe("solarTermsOfYear — structure", () => {
  it("has 24 ascending terms roughly 15 days apart, for every year 1901–2099", () => {
    for (let y = 1901; y <= 2099; y++) {
      const t = solarTermsOfYear(y);
      expect(t).toHaveLength(24);
      for (let i = 1; i < 24; i++) {
        const gap = (t[i]!.instant.getTime() - t[i - 1]!.instant.getTime()) / 86400000;
        expect(gap).toBeGreaterThan(14.5);
        expect(gap).toBeLessThan(16.1);
      }
      expect(t[0]!.month).toBe(1);
      expect(t[23]!.month).toBe(12);
    }
  });
});

describe("year and month pillars use the exact Li Chun / jie dates", () => {
  it("2025: 2 Feb belongs to the previous solar year and Chou month, 3 Feb starts Yi-Si / Yin", () => {
    expect(solarYear(new Date(2025, 1, 2))).toBe(2024);
    expect(pillarCn(yearPillar(new Date(2025, 1, 2)))).toBe("甲辰");
    expect(pillarCn(monthPillar(new Date(2025, 1, 2)))).toBe("丁丑");
    expect(solarYear(new Date(2025, 1, 3))).toBe(2025);
    expect(pillarCn(yearPillar(new Date(2025, 1, 3)))).toBe("乙巳");
    expect(pillarCn(monthPillar(new Date(2025, 1, 3)))).toBe("戊寅");
  });
  it("early January belongs to the previous year's Zi/Chou months", () => {
    // Dec 2025 after Da Xue (7 Dec) is the Zi month; 5 Jan 2026 is Xiao Han day -> Chou month starts.
    expect(pillarCn(monthPillar(new Date(2025, 11, 20)))).toMatch(/子$/);
    expect(pillarCn(monthPillar(new Date(2026, 0, 4)))).toMatch(/子$/);
    expect(pillarCn(monthPillar(new Date(2026, 0, 6)))).toMatch(/丑$/);
  });
});

describe("currentSolarTerm", () => {
  it("returns the term in force", () => {
    expect(currentSolarTerm(new Date(2025, 1, 2)).name).toBe("Da Han");
    expect(currentSolarTerm(new Date(2025, 1, 3)).name).toBe("Li Chun");
    expect(currentSolarTerm(new Date(2026, 11, 19)).name).toBe("Da Xue");
    expect(currentSolarTerm(new Date(2026, 0, 3)).name).toBe("Dong Zhi");
  });
});
