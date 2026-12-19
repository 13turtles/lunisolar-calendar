import { describe, expect, it } from "vitest";
import {
  formatDateParam,
  isSameDay,
  parseDateParam,
  shiftDay,
  validateDateSearch,
} from "./date-param";

describe("parseDateParam", () => {
  it("parses a valid date as a local date", () => {
    const d = parseDateParam("2026-02-17")!;
    expect([d.getFullYear(), d.getMonth(), d.getDate()]).toEqual([2026, 1, 17]);
  });
  it.each(["", "2026-2-17", "2026-02-30", "2026-13-01", "1899-12-31", "2101-01-01", "abc"])(
    "rejects %j",
    (raw) => expect(parseDateParam(raw)).toBeNull(),
  );
  it("rejects undefined", () => expect(parseDateParam(undefined)).toBeNull());
  it("accepts a leap day only in leap years", () => {
    expect(parseDateParam("2024-02-29")).not.toBeNull();
    expect(parseDateParam("2025-02-29")).toBeNull();
  });
});

describe("formatDateParam / shiftDay", () => {
  it("round-trips", () =>
    expect(formatDateParam(parseDateParam("2026-01-05")!)).toBe("2026-01-05"));
  it("shifts across month and year boundaries", () => {
    expect(formatDateParam(shiftDay(new Date(2025, 11, 31), 1))).toBe("2026-01-01");
    expect(formatDateParam(shiftDay(new Date(2024, 2, 1), -1))).toBe("2024-02-29");
  });
  it("compares days regardless of time", () => {
    expect(isSameDay(new Date(2026, 0, 1, 0, 5), new Date(2026, 0, 1, 23, 55))).toBe(true);
    expect(isSameDay(new Date(2026, 0, 1), new Date(2026, 0, 2))).toBe(false);
  });
});

describe("validateDateSearch", () => {
  it("keeps valid dates and drops invalid ones", () => {
    expect(validateDateSearch({ date: "2026-02-17" })).toEqual({ date: "2026-02-17" });
    expect(validateDateSearch({ date: "nope" })).toEqual({});
    expect(validateDateSearch({ date: 5 })).toEqual({});
    expect(validateDateSearch({})).toEqual({});
  });
});
