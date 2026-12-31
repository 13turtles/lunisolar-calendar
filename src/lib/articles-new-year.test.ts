import { describe, expect, it } from "vitest";
import { getArticle } from "./articles";
import {
  SOLAR_TERMS,
  STARS,
  annualCenterStar,
  monthlyCenterStar,
  readDay,
  solarTermCalendar,
  starGrid,
} from "./fengshui";
import { toLunar } from "./lunar";

const MONTHS =
  "January February March April May June July August September October November December".split(
    " ",
  );
const DAYS = "Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" ");
const nextDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);

function lists(slug: string): string[] {
  return getArticle(slug)!.sections.flatMap((s) => s.list ?? []);
}
const fullText = (slug: string) => JSON.stringify(getArticle(slug));

/** The dates in 2027, from New Year's Day on, whose officer lists the activity; no Ox days. */
function datesFor(activity: string, keep: (d: Date) => boolean): string[] {
  const byMonth = new Map<number, string[]>();
  for (let d = new Date(2027, 1, 6); d.getFullYear() === 2027; d = nextDay(d)) {
    const r = readDay(d);
    if (r.zodiac === "Ox" || !keep(d) || !r.officer.good.includes(activity)) continue;
    const entry = `${DAYS[d.getDay()]!.slice(0, 3)} ${d.getDate()} (${r.clash})`;
    byMonth.set(d.getMonth(), [...(byMonth.get(d.getMonth()) ?? []), entry]);
  }
  return [...byMonth].map(([m, entries]) => `${MONTHS[m]}: ${entries.join(", ")}`);
}
const isWeekend = (d: Date) => d.getDay() % 6 === 0;

describe("2027 guides agree with the almanac", () => {
  it("lists the right auspicious dates", () => {
    const section = (start: string) =>
      getArticle("auspicious-dates-2027")!.sections.find((s) => s.heading.startsWith(start))!.list;
    expect(section("Weekend wedding")).toEqual(datesFor("Weddings", isWeekend));
    expect(section("Dates to move")).toEqual(datesFor("Moving in", () => true));
    expect(section("Dates to open")).toEqual(datesFor("Opening a business", (d) => !isWeekend(d)));
  });

  it("names the last good wedding weekend before New Year", () => {
    const good: string[] = [];
    for (let d = new Date(2027, 0, 1); d < new Date(2027, 1, 6); d = nextDay(d)) {
      const r = readDay(d);
      if (isWeekend(d) && r.officer.good.includes("Weddings"))
        good.push(`${d.getDate()} ${MONTHS[d.getMonth()]} ${r.officer.name} ${r.clash}`);
    }
    expect(good.at(-1)).toBe("30 January Completion Rabbit");
  });

  it("puts the festival days on the right lunar dates", () => {
    const lunar = (m: number, d: number) => {
      const l = toLunar(new Date(2027, m - 1, d));
      return [l.month, l.day];
    };
    expect(lunar(1, 15)).toEqual([12, 8]);
    expect(lunar(1, 30)).toEqual([12, 23]);
    expect(lunar(2, 6)).toEqual([1, 1]);
    expect(lunar(2, 20)).toEqual([1, 15]);
    const newYear2028 = toLunar(new Date(2028, 0, 26));
    expect([newYear2028.month, newYear2028.day]).toEqual([1, 1]);
  });

  it("gives every weekday correctly", () => {
    const slugs = [
      "chinese-new-year-2027",
      "lunar-new-year-customs-day-by-day",
      "lunar-new-year-home-preparation",
      "auspicious-dates-2027",
    ];
    let checked = 0;
    for (const slug of slugs) {
      const pattern = new RegExp(`(${DAYS.join("|")}) (\\d+) (${MONTHS.join("|")})`, "g");
      for (const [match, day, date, month] of fullText(slug).matchAll(pattern)) {
        const d = new Date(2027, MONTHS.indexOf(month!), Number(date));
        expect(DAYS[d.getDay()], `${slug}: ${match}`).toBe(day);
        checked++;
      }
    }
    expect(checked).toBeGreaterThan(20);
  });

  it("gives each Goat year its real start and end", () => {
    const ranges = lists("year-of-the-goat-2027").filter((l) => /^\d{4}:/.test(l));
    expect(ranges).toHaveLength(8);
    for (const range of ranges) {
      const [start, end] = [...range.matchAll(/(\d+) (\w+) (\d{4})/g)].map(
        (m) => new Date(Number(m[3]), MONTHS.indexOf(m[2]!), Number(m[1])),
      );
      expect(toLunar(start!), range).toMatchObject({ month: 1, day: 1 });
      expect(toLunar(nextDay(end!)), range).toMatchObject({ month: 1, day: 1 });
    }
  });

  it("puts the flying stars in the right sectors", () => {
    const grid = starGrid(annualCenterStar(2027));
    const chart = lists("feng-shui-2027-flying-stars").slice(0, 9);
    expect(chart).toHaveLength(9);
    for (const { sector, star } of grid) {
      const name = sector.key === "C" ? "Centre" : sector.direction;
      const info = STARS[star]!;
      const nature = info.nature === "auspicious" ? "auspicious" : "afflicted";
      expect(chart).toContain(`${name}: star ${star}, ${info.name} (${info.element}), ${nature}`);
    }
    const in2026 = (n: number) =>
      starGrid(annualCenterStar(2026)).find((g) => g.star === n)!.sector.key;
    expect([in2026(5), in2026(2)]).toEqual(["S", "NW"]);
    for (const d of [new Date(2027, 6, 7), new Date(2027, 7, 7)])
      expect(monthlyCenterStar(d)).toBe(annualCenterStar(2027));
    expect(monthlyCenterStar(new Date(2027, 6, 6))).not.toBe(annualCenterStar(2027));
    expect(monthlyCenterStar(new Date(2027, 7, 8))).not.toBe(annualCenterStar(2027));
  });

  it("names the right day officers for reopening a business", () => {
    const officer = (day: number) => {
      const r = readDay(new Date(2027, 1, day));
      return [r.officer.name, r.clash];
    };
    expect(officer(10)[0]).toBe("Destruction");
    expect(officer(12)).toEqual(["Completion", "Dragon"]);
    expect(officer(14)).toEqual(["Open", "Horse"]);
  });

  it("dates all 24 solar terms from Li Chun 2027 to Da Han 2028", () => {
    const text = lists("24-solar-terms-2027");
    expect(text).toHaveLength(24);
    SOLAR_TERMS.forEach((term, i) => {
      const year = i < 22 ? 2027 : 2028;
      const t = solarTermCalendar(year).find((x) => x.name === term.name)!;
      const suffix = year === 2028 ? " 2028" : "";
      expect(text[i]).toContain(
        `${term.name} (${term.cn}), ${term.label}: ${t.day} ${MONTHS[t.month - 1]}${suffix}.`,
      );
    });
  });
});
