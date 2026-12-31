import { describe, expect, it } from "vitest";
import { toLunar } from "./lunar";
import { newYearBannerState } from "./new-year";

const on = (y: number, m: number, d: number) => newYearBannerState(new Date(y, m - 1, d));

describe("New Year banner", () => {
  it.each([
    [2026, 12, 31, "before", "37 days to go"],
    [2027, 2, 4, "before", "2 days to go"],
    [2027, 2, 5, "before", "Tomorrow"],
    [2027, 2, 6, "festival", "Happy New Year!"],
    [2027, 2, 7, "festival", "Day 2 of 15"],
    [2027, 2, 20, "festival", "Day 15 of 15"],
    [2027, 2, 21, "year", null],
    [2028, 1, 25, "year", null],
    [2028, 1, 26, "over", null],
  ] as const)("%i-%i-%i: %s, %s", (y, m, d, phase, label) => {
    expect(on(y, m, d)).toEqual({ phase, label });
  });

  it("starts and ends on a lunar New Year's Day", () => {
    for (const date of [new Date(2027, 1, 6), new Date(2028, 0, 26)])
      expect(toLunar(date)).toMatchObject({ month: 1, day: 1 });
  });
});
