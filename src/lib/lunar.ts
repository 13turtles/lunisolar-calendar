/**
 * Chinese lunisolar calendar + sexagenary (stem-branch) pillar utilities.
 * Data table covers 1900–2100.
 */

import { solarTermsOfYear, termOnOrBefore } from "./solar";

const LUNAR_INFO = [
  0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2, 0x04ae0,
  0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977, 0x04970, 0x0a4b0,
  0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970, 0x06566, 0x0d4a0, 0x0ea50,
  0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950, 0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0,
  0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557, 0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5b0,
  0x14573, 0x052b0, 0x0a9a8, 0x0e950, 0x06aa0, 0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260,
  0x0f263, 0x0d950, 0x05b57, 0x056a0, 0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558,
  0x0b540, 0x0b5a0, 0x195a6, 0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46,
  0x0ab60, 0x09570, 0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x05ac0, 0x0ab60, 0x096d5,
  0x092e0, 0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5,
  0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930, 0x07954,
  0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530, 0x05aa0, 0x076a3,
  0x096d0, 0x04afb, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45, 0x0b5a0, 0x056d0, 0x055b2,
  0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0, 0x14b63, 0x09370, 0x049f8, 0x04970,
  0x064b0, 0x168a6, 0x0ea50, 0x06b20, 0x1a6c4, 0x0aae0, 0x092e0, 0x0d2e3, 0x0c960, 0x0d557, 0x0d4a0,
  0x0da50, 0x05d55, 0x056a0, 0x0a6d0, 0x055d4, 0x052d0, 0x0a9b8, 0x0a950, 0x0b4a0, 0x0b6a6, 0x0ad50,
  0x055a0, 0x0aba4, 0x0a5b0, 0x052b0, 0x0b273, 0x06930, 0x07337, 0x06aa0, 0x0ad50, 0x14b55, 0x04b60,
  0x0a570, 0x054e4, 0x0d160, 0x0e968, 0x0d520, 0x0daa0, 0x16aa6, 0x056d0, 0x04ae0, 0x0a9d4, 0x0a2d0,
  0x0d150, 0x0f252, 0x0d520,
];

export const STEMS = ["Jia", "Yi", "Bing", "Ding", "Wu", "Ji", "Geng", "Xin", "Ren", "Gui"];
export const STEMS_CN = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
export const STEM_ELEMENT = [
  "Wood",
  "Wood",
  "Fire",
  "Fire",
  "Earth",
  "Earth",
  "Metal",
  "Metal",
  "Water",
  "Water",
] as const;
export const STEM_POLARITY = ["Yang", "Yin"] as const;

export const BRANCHES_CN = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
export const ZODIAC = [
  "Rat",
  "Ox",
  "Tiger",
  "Rabbit",
  "Dragon",
  "Snake",
  "Horse",
  "Goat",
  "Monkey",
  "Rooster",
  "Dog",
  "Pig",
];

const LUNAR_MONTHS_CN = [
  "Zheng",
  "Er",
  "San",
  "Si",
  "Wu",
  "Liu",
  "Qi",
  "Ba",
  "Jiu",
  "Shi",
  "Dong",
  "La",
];
const LUNAR_DAYS_CN = [
  "1st",
  "2nd",
  "3rd",
  "4th",
  "5th",
  "6th",
  "7th",
  "8th",
  "9th",
  "10th",
  "11th",
  "12th",
  "13th",
  "14th",
  "15th",
  "16th",
  "17th",
  "18th",
  "19th",
  "20th",
  "21st",
  "22nd",
  "23rd",
  "24th",
  "25th",
  "26th",
  "27th",
  "28th",
  "29th",
  "30th",
];

function info(y: number) {
  return LUNAR_INFO[y - 1900] ?? 0;
}
function leapMonth(y: number) {
  return info(y) & 0xf;
}
function leapDays(y: number) {
  if (!leapMonth(y)) return 0;
  return info(y) & 0x10000 ? 30 : 29;
}
function monthDays(y: number, m: number) {
  return info(y) & (0x10000 >> m) ? 30 : 29;
}
function yearDays(y: number) {
  let sum = 348;
  for (let i = 0x8000; i > 0x8; i >>= 1) if (info(y) & i) sum += 1;
  return sum + leapDays(y);
}

export type LunarDate = {
  year: number;
  month: number;
  day: number;
  isLeapMonth: boolean;
  monthLabel: string;
  dayLabel: string;
};

const BASE = Date.UTC(1900, 0, 31);

function utcDay(date: Date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
}

export function toLunar(date: Date): LunarDate {
  let offset = Math.floor((utcDay(date) - BASE) / 86400000);
  let year = 1900;
  let temp = 0;
  for (; year < 2101 && offset > 0; year++) {
    temp = yearDays(year);
    offset -= temp;
  }
  if (offset < 0) {
    offset += temp;
    year--;
  }
  const leap = leapMonth(year);
  let isLeap = false;
  let month = 1;
  let days = 0; // length of the month processed last (leap or regular)
  for (; month < 13 && offset > 0; month++) {
    if (leap > 0 && month === leap + 1 && !isLeap) {
      month--;
      isLeap = true;
      days = leapDays(year);
    } else {
      days = monthDays(year, month);
    }
    if (isLeap && month === leap + 1) isLeap = false;
    offset -= days;
  }
  if (offset === 0 && leap > 0 && month === leap + 1) {
    if (isLeap) isLeap = false;
    else {
      isLeap = true;
      month--;
    }
  }
  if (offset < 0) {
    offset += days;
    month--;
  }
  const day = offset + 1;
  return {
    year,
    month,
    day,
    isLeapMonth: isLeap,
    monthLabel: `${isLeap ? "Leap " : ""}${LUNAR_MONTHS_CN[month - 1]} Month`,
    dayLabel: LUNAR_DAYS_CN[day - 1] ?? `${day}`,
  };
}

/** Julian day number for a civil date. */
export function jdn(date: Date) {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const a = Math.floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  return (
    d +
    Math.floor((153 * mm + 2) / 5) +
    365 * yy +
    Math.floor(yy / 4) -
    Math.floor(yy / 100) +
    Math.floor(yy / 400) -
    32045
  );
}

/** Approximate solar-term start day of each solar month (Jie Qi boundaries). */

export type Pillar = { stem: number; branch: number };

export function pillarLabel(p: Pillar) {
  return `${STEMS[p.stem]} ${ZODIAC[p.branch]}`;
}
export function pillarCn(p: Pillar) {
  return `${STEMS_CN[p.stem]}${BRANCHES_CN[p.branch]}`;
}
export function pillarElement(p: Pillar) {
  return `${STEM_POLARITY[p.stem % 2]} ${STEM_ELEMENT[p.stem]}`;
}

/** Solar year used by Chinese astrology (starts at Li Chun, ~3–5 Feb; computed exactly). */
export function solarYear(date: Date) {
  const y = date.getFullYear();
  const liChun = solarTermsOfYear(y)[2]!;
  const beforeLiChun =
    date.getMonth() + 1 < liChun.month ||
    (date.getMonth() + 1 === liChun.month && date.getDate() < liChun.day);
  return beforeLiChun ? y - 1 : y;
}

export function yearPillar(date: Date): Pillar {
  const y = solarYear(date);
  const idx = (((y - 4) % 60) + 60) % 60;
  return { stem: idx % 10, branch: idx % 12 };
}

/** Solar month branch: set by the latest "jie" (节) term on or before the date. */
export function monthBranch(date: Date) {
  const term = termOnOrBefore(date.getFullYear(), date.getMonth() + 1, date.getDate());
  // Jie terms have even indices: Xiao Han (0) starts the Ox month (1), Li Chun (2) the Tiger month (2) …
  const jie = term.index % 2 === 0 ? term.index : term.index - 1;
  return (jie / 2 + 1) % 12;
}

export function monthPillar(date: Date): Pillar {
  const branch = monthBranch(date);
  const yp = yearPillar(date);
  // Month stem: Jia/Ji years start the Tiger month with Bing.
  const startStem = (yp.stem % 5) * 2 + 2;
  const monthsFromTiger = (branch - 2 + 12) % 12;
  return { stem: (startStem + monthsFromTiger) % 10, branch };
}

export function dayPillar(date: Date): Pillar {
  const j = jdn(date);
  return { stem: (j + 9) % 10, branch: (j + 1) % 12 };
}

export function clashBranch(branch: number) {
  return (branch + 6) % 12;
}

export const HOUR_RANGES = [
  "23:00–01:00",
  "01:00–03:00",
  "03:00–05:00",
  "05:00–07:00",
  "07:00–09:00",
  "09:00–11:00",
  "11:00–13:00",
  "13:00–15:00",
  "15:00–17:00",
  "17:00–19:00",
  "19:00–21:00",
  "21:00–23:00",
];
