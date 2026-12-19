import { describe, expect, it } from "vitest";
import { dayPillar, monthPillar, pillarCn, toLunar, yearPillar } from "./lunar";

// Reference values: widely published Chinese New Year dates, Mid-Autumn / Dragon Boat dates,
// and well-known sexagenary day pillars (1949-10-01 is a Jia-Zi day).
const d = (y: number, m: number, day: number) => new Date(y, m - 1, day);

describe("toLunar", () => {
  it.each([
    [d(2020, 1, 25), 2020],
    [d(2023, 1, 22), 2023],
    [d(2024, 2, 10), 2024],
    [d(2025, 1, 29), 2025],
    [d(2026, 2, 17), 2026],
  ])("Chinese New Year %s is lunar 1/1", (date, year) => {
    const l = toLunar(date);
    expect([l.year, l.month, l.day, l.isLeapMonth]).toEqual([year, 1, 1, false]);
  });

  it("day before Chinese New Year belongs to the previous lunar year", () => {
    const l = toLunar(d(2024, 2, 9));
    expect(l.year).toBe(2023);
    expect(l.month).toBe(12);
  });

  it("Mid-Autumn 2024 (17 Sep) is 8/15 and Dragon Boat 2025 (31 May) is 5/5", () => {
    expect(toLunar(d(2024, 9, 17))).toMatchObject({ month: 8, day: 15 });
    expect(toLunar(d(2025, 5, 31))).toMatchObject({ month: 5, day: 5 });
  });

  it("2023 had a leap 2nd month starting 22 March", () => {
    expect(toLunar(d(2023, 3, 22))).toMatchObject({ month: 2, day: 1, isLeapMonth: true });
    expect(toLunar(d(2023, 3, 21))).toMatchObject({ month: 2, isLeapMonth: false });
  });
});

describe("pillars", () => {
  it("day pillar: 1949-10-01 is Jia-Zi, 2000-01-01 is Wu-Wu, 2024-02-10 is Jia-Chen", () => {
    expect(pillarCn(dayPillar(d(1949, 10, 1)))).toBe("甲子");
    expect(pillarCn(dayPillar(d(2000, 1, 1)))).toBe("戊午");
    expect(pillarCn(dayPillar(d(2024, 2, 10)))).toBe("甲辰");
  });
  it("day pillar advances by one each day and repeats every 60 days", () => {
    const a = dayPillar(d(2026, 5, 1));
    const b = dayPillar(d(2026, 6, 30));
    expect(b).toEqual(a);
  });
  it("year pillar: 1984 Jia-Zi, 2024 Jia-Chen, 2026 Bing-Wu", () => {
    expect(pillarCn(yearPillar(d(1984, 6, 1)))).toBe("甲子");
    expect(pillarCn(yearPillar(d(2024, 6, 1)))).toBe("甲辰");
    expect(pillarCn(yearPillar(d(2026, 6, 1)))).toBe("丙午");
  });
  it("month pillar: Tiger month of a Jia year is Bing-Yin; Mar 2024 is Ding-Mao", () => {
    expect(pillarCn(monthPillar(d(2024, 2, 10)))).toBe("丙寅");
    expect(pillarCn(monthPillar(d(2024, 3, 10)))).toBe("丁卯");
  });
});

describe("toLunar consistency over 1901–2099", () => {
  it("every day is either the next day of the same month or the 1st of the next month", () => {
    let prev = toLunar(new Date(1901, 0, 1));
    const bad: string[] = [];
    for (
      let t = new Date(1901, 0, 2);
      t.getFullYear() < 2100;
      t = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1)
    ) {
      const cur = toLunar(t);
      const sameMonth =
        cur.month === prev.month && cur.isLeapMonth === prev.isLeapMonth && cur.year === prev.year;
      const ok = sameMonth
        ? cur.day === prev.day + 1
        : cur.day === 1 && (prev.day === 29 || prev.day === 30);
      if (!ok)
        bad.push(`${t.toDateString()}: ${prev.month}/${prev.day} -> ${cur.month}/${cur.day}`);
      prev = cur;
    }
    expect(bad.slice(0, 5)).toEqual([]);
  });

  it("lunar months begin on the astronomical new moon (China time), 1901–2099", () => {
    // Meeus, Astronomical Algorithms ch. 49 (new moon, main terms) — independent of the app's table.
    const rad = Math.PI / 180;
    const newMoonChinaTime = (k: number) => {
      const T = k / 1236.85;
      const M = (2.5534 + 29.1053567 * k) * rad;
      const Mp = (201.5643 + 385.81693528 * k) * rad;
      const F = (160.7108 + 390.67050284 * k) * rad;
      const E = 1 - 0.002516 * T;
      const jde =
        2451550.09766 +
        29.530588861 * k +
        0.00015437 * T * T +
        -0.4072 * Math.sin(Mp) +
        0.17241 * E * Math.sin(M) +
        0.01608 * Math.sin(2 * Mp) +
        0.01039 * Math.sin(2 * F) +
        0.00739 * E * Math.sin(Mp - M) -
        0.00514 * E * Math.sin(Mp + M) +
        0.00208 * E * E * Math.sin(2 * M);
      return new Date((jde - 2440587.5 - 69 / 86400 + 8 / 24) * 86400000); // UTC fields = Beijing time
    };
    const mismatches: string[] = [];
    for (let k = Math.floor(-98 * 12.3685); k < 99 * 12.3685; k++) {
      const t = newMoonChinaTime(k);
      const hrs = t.getUTCHours() + t.getUTCMinutes() / 60;
      if (Math.min(hrs, 24 - hrs) < 2) continue; // too close to midnight for this approximation
      const y = t.getUTCFullYear();
      if (y < 1901 || y > 2099) continue;
      const l = toLunar(new Date(y, t.getUTCMonth(), t.getUTCDate()));
      if (l.day !== 1) mismatches.push(`${t.toISOString().slice(0, 10)} -> ${l.month}/${l.day}`);
    }
    expect(mismatches).toEqual([]);
  });
});
