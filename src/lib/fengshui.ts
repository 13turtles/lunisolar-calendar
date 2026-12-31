import {
  jdn,
  BRANCHES_CN,
  HOUR_RANGES,
  ZODIAC,
  clashBranch,
  dayPillar,
  monthBranch,
  monthPillar,
  pillarCn,
  pillarElement,
  pillarLabel,
  solarYear,
  toLunar,
  yearPillar,
  type Pillar,
} from "./lunar";
import { solarTermsOfYear, termOnOrBefore } from "./solar";

/* ------------------------------------------------------------------ */
/* Day Officer (建除十二神) — the classical Tong Shu activity system    */
/* ------------------------------------------------------------------ */

export type DayOfficer = {
  name: string;
  cn: string;
  meaning: string;
  rank: "auspicious" | "neutral" | "caution";
  good: string[];
  bad: string[];
};

export const OFFICERS: DayOfficer[] = [
  {
    name: "Establish",
    cn: "建",
    meaning: "Beginnings and momentum. Energy rises but is unstable.",
    rank: "neutral",
    good: ["Starting a new venture", "Travel", "Seeking mentors", "Praying for blessings"],
    bad: ["Groundbreaking", "Digging wells", "Moving house", "Major surgery"],
  },
  {
    name: "Remove",
    cn: "除",
    meaning: "Clearing away stagnant chi and obstacles.",
    rank: "auspicious",
    good: ["Deep cleaning", "Space clearing", "Medical treatment", "Settling debts"],
    bad: ["Weddings", "Signing long-term leases", "Opening a business"],
  },
  {
    name: "Full",
    cn: "满",
    meaning: "Abundance at its peak. Excess must be channelled.",
    rank: "auspicious",
    good: ["Signing contracts", "Banquets and celebrations", "Storing wealth", "Travel"],
    bad: ["Litigation", "Taking medicine", "Funerals"],
  },
  {
    name: "Balance",
    cn: "平",
    meaning: "Level, even chi. Steady but unremarkable.",
    rank: "neutral",
    good: ["Paving and flooring", "Routine maintenance", "Negotiation", "Planting"],
    bad: ["Groundbreaking", "Ambitious launches", "Speculation"],
  },
  {
    name: "Stable",
    cn: "定",
    meaning: "Anchored, fixed energy that locks intentions in.",
    rank: "auspicious",
    good: ["Weddings", "Moving in", "Installing furniture", "Long-term agreements"],
    bad: ["Litigation", "Travel", "Changing direction"],
  },
  {
    name: "Initiate",
    cn: "执",
    meaning: "Holding firm. Good for guarding what you have.",
    rank: "neutral",
    good: ["Hiring staff", "Acquiring assets", "Study and practice", "Catching up"],
    bad: ["Moving house", "Opening a business", "Travel"],
  },
  {
    name: "Destruction",
    cn: "破",
    meaning: "The clash day. Structures break down.",
    rank: "caution",
    good: ["Demolition", "Ending what no longer serves", "Removing old fixtures"],
    bad: ["Weddings", "Contracts", "Opening a business", "Travel", "Renovation"],
  },
  {
    name: "Danger",
    cn: "危",
    meaning: "Precarious chi. Restraint is the remedy.",
    rank: "caution",
    good: ["Quiet reflection", "Ritual offerings", "Reviewing plans"],
    bad: ["Travel", "Water activities", "Climbing", "Risk-taking", "Signing deals"],
  },
  {
    name: "Completion",
    cn: "成",
    meaning: "Things come to fruition. One of the finest days.",
    rank: "auspicious",
    good: ["Weddings", "Opening a business", "Renovation", "Travel", "Signing contracts"],
    bad: ["Litigation", "Disputes", "Demolition"],
  },
  {
    name: "Receive",
    cn: "收",
    meaning: "Gathering and harvesting inbound energy.",
    rank: "auspicious",
    good: ["Collecting payments", "Harvest", "Acquisitions", "Wealth activation"],
    bad: ["Funerals", "Groundbreaking", "Giving things away"],
  },
  {
    name: "Open",
    cn: "开",
    meaning: "Doors open. Bright, expansive chi.",
    rank: "auspicious",
    good: ["Opening a business", "Weddings", "Travel", "Interviews", "Renovation"],
    bad: ["Funerals", "Groundbreaking", "Burials"],
  },
  {
    name: "Close",
    cn: "闭",
    meaning: "Sealing and enclosing. Turn inward.",
    rank: "caution",
    good: ["Sealing walls", "Storing wealth", "Rest and recovery", "Meditation"],
    bad: ["Weddings", "Travel", "Medical procedures", "Opening a business"],
  },
];

export function dayOfficer(date: Date): DayOfficer {
  const idx = (((dayPillar(date).branch - monthBranch(date)) % 12) + 12) % 12;
  return OFFICERS[idx] ?? OFFICERS[0]!;
}

/* ------------------------------------------------------------------ */
/* Hourly timing                                                       */
/* ------------------------------------------------------------------ */

const SIX_HARMONY = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
const SIX_HARM = [7, 6, 5, 4, 3, 2, 1, 0, 11, 10, 9, 8];

export type HourReading = {
  branch: number;
  zodiac: string;
  cn: string;
  range: string;
  quality: "auspicious" | "neutral" | "inauspicious";
  note: string;
};

export function hourlyReadings(date: Date): HourReading[] {
  const db = dayPillar(date).branch;
  const clash = clashBranch(db);
  const harmony = SIX_HARMONY[db] ?? -1;
  const harm = SIX_HARM[db] ?? -1;
  const trine = [(db + 4) % 12, (db + 8) % 12];

  return Array.from({ length: 12 }, (_, b) => {
    let quality: HourReading["quality"] = "neutral";
    let note = "Steady chi — suitable for routine matters.";
    if (b === clash) {
      quality = "inauspicious";
      note = "Direct clash with the day branch — avoid signing or launching.";
    } else if (b === harm) {
      quality = "inauspicious";
      note = "Harm relationship — friction in negotiations and travel.";
    } else if (b === harmony) {
      quality = "auspicious";
      note = "Six-harmony hour — excellent for agreements and meetings.";
    } else if (trine.includes(b)) {
      quality = "auspicious";
      note = "Three-harmony hour — supportive for wealth and partnership.";
    } else if (b === db) {
      quality = "auspicious";
      note = "Self-hour — strong personal energy, good for initiating.";
    }
    return {
      branch: b,
      zodiac: ZODIAC[b] ?? "",
      cn: BRANCHES_CN[b] ?? "",
      range: HOUR_RANGES[b] ?? "",
      quality,
      note,
    };
  });
}

/* ------------------------------------------------------------------ */
/* Flying Stars (Xuan Kong)                                            */
/* ------------------------------------------------------------------ */

export type Sector = {
  key: string;
  direction: string;
  cn: string;
  lifeArea: string;
  element: string;
  base: number;
  row: number;
  col: number;
};

export const SECTORS: Sector[] = [
  {
    key: "SE",
    direction: "Southeast",
    cn: "巽",
    lifeArea: "Wealth & Abundance",
    element: "Wood",
    base: 4,
    row: 0,
    col: 0,
  },
  {
    key: "S",
    direction: "South",
    cn: "離",
    lifeArea: "Fame & Reputation",
    element: "Fire",
    base: 9,
    row: 0,
    col: 1,
  },
  {
    key: "SW",
    direction: "Southwest",
    cn: "坤",
    lifeArea: "Love & Marriage",
    element: "Earth",
    base: 2,
    row: 0,
    col: 2,
  },
  {
    key: "E",
    direction: "East",
    cn: "震",
    lifeArea: "Family & Health",
    element: "Wood",
    base: 3,
    row: 1,
    col: 0,
  },
  {
    key: "C",
    direction: "Center",
    cn: "中",
    lifeArea: "Overall Wellbeing",
    element: "Earth",
    base: 5,
    row: 1,
    col: 1,
  },
  {
    key: "W",
    direction: "West",
    cn: "兌",
    lifeArea: "Children & Creativity",
    element: "Metal",
    base: 7,
    row: 1,
    col: 2,
  },
  {
    key: "NE",
    direction: "Northeast",
    cn: "艮",
    lifeArea: "Knowledge & Study",
    element: "Earth",
    base: 8,
    row: 2,
    col: 0,
  },
  {
    key: "N",
    direction: "North",
    cn: "坎",
    lifeArea: "Career & Path",
    element: "Water",
    base: 1,
    row: 2,
    col: 1,
  },
  {
    key: "NW",
    direction: "Northwest",
    cn: "乾",
    lifeArea: "Mentors & Travel",
    element: "Metal",
    base: 6,
    row: 2,
    col: 2,
  },
];

export type StarInfo = {
  number: number;
  name: string;
  cn: string;
  element: string;
  nature: "auspicious" | "neutral" | "inauspicious";
  meaning: string;
  cure: string;
};

export const STARS: Record<number, StarInfo> = {
  1: {
    number: 1,
    name: "White Water Star",
    cn: "一白貪狼",
    element: "Water",
    nature: "auspicious",
    meaning: "Scholarly triumph, fresh opportunity and career advancement.",
    cure: "Enhance with a small water feature or metal accents; keep the area clean and lit.",
  },
  2: {
    number: 2,
    name: "Black Illness Star",
    cn: "二黑巨門",
    element: "Earth",
    nature: "inauspicious",
    meaning: "Health weakness, fatigue and chronic complaints.",
    cure: "Place a Wu Lou (calabash) or 8 pieces of jade; avoid red and bright lights here.",
  },
  3: {
    number: 3,
    name: "Jade Quarrel Star",
    cn: "三碧祿存",
    element: "Wood",
    nature: "inauspicious",
    meaning: "Arguments, gossip, lawsuits and misunderstandings.",
    cure: "Use fire energy — a red object or steady lamp. Remove water features and plants.",
  },
  4: {
    number: 4,
    name: "Green Literary Star",
    cn: "四綠文曲",
    element: "Wood",
    nature: "auspicious",
    meaning: "Learning, writing, romance and creative flow.",
    cure: "Enhance with four healthy green plants or a bamboo brush holder for study.",
  },
  5: {
    number: 5,
    name: "Yellow Misfortune Star",
    cn: "五黃廉貞",
    element: "Earth",
    nature: "inauspicious",
    meaning: "The most volatile star — accidents, loss and obstruction.",
    cure: "Place a salt-water cure or 5-element pagoda. Keep quiet: no renovation or noise.",
  },
  6: {
    number: 6,
    name: "White Heavenly Star",
    cn: "六白武曲",
    element: "Metal",
    nature: "auspicious",
    meaning: "Authority, unexpected help and windfalls from mentors.",
    cure: "Activate with 6 metal coins or a brass bell; earth tones support it.",
  },
  7: {
    number: 7,
    name: "Red Robbery Star",
    cn: "七赤破軍",
    element: "Metal",
    nature: "inauspicious",
    meaning: "Betrayal, theft, deception and cashflow leaks.",
    cure: "Use blue or black water elements; secure valuables and fix leaking taps.",
  },
  8: {
    number: 8,
    name: "White Wealth Star",
    cn: "八白左輔",
    element: "Earth",
    nature: "auspicious",
    meaning: "The prosperity star — income, property gains and stability.",
    cure: "Activate with crystals, a moving water feature nearby, and frequent use of the space.",
  },
  9: {
    number: 9,
    name: "Purple Future Star",
    cn: "九紫右弼",
    element: "Fire",
    nature: "auspicious",
    meaning: "Celebration, recognition, multiplication of what is already there.",
    cure: "Enhance with bright light and 9 fresh flowers; amplify only if the sector is positive.",
  },
};

export function annualCenterStar(year: number) {
  return ((((4 - (year - 2023) - 1) % 9) + 9) % 9) + 1;
}

export function monthlyCenterStar(date: Date) {
  const yb = yearPillar(date).branch;
  const start = [0, 6, 3, 9].includes(yb) ? 8 : [4, 10, 1, 7].includes(yb) ? 5 : 2;
  const monthsFromTiger = (((monthBranch(date) - 2) % 12) + 12) % 12;
  return ((((start - monthsFromTiger - 1) % 9) + 9) % 9) + 1;
}

export function starGrid(center: number) {
  const offset = center - 5;
  return SECTORS.map((s) => ({
    sector: s,
    star: ((((s.base - 1 + offset) % 9) + 9) % 9) + 1,
  }));
}

/** Day number of the Jia-Zi (甲子) day nearest to a given day number (Jia-Zi days have jdn % 60 === 11). */
function nearestJiaZi(j: number) {
  return Math.round((j - 11) / 60) * 60 + 11;
}

/**
 * Daily centre star (日家九星), solstice method: the Jia-Zi day nearest the winter solstice
 * starts an ascending run (1, 2 … 9, 1 …) that lasts until the Jia-Zi day nearest the summer
 * solstice, which starts a descending run (9, 8 … 1, 9 …) until the next winter-solstice Jia-Zi.
 * Solstices use the app's fixed approximate dates (21 Dec, 21 Jun); the 60-day Jia-Zi grid
 * makes the result insensitive to that approximation. Other schools (e.g. Nine Star Ki) differ.
 */
export function dailyCenterStar(date: Date) {
  const j = jdn(date);
  const y = date.getFullYear();
  const turns: { start: number; ascending: boolean }[] = [];
  for (let k = y - 1; k <= y + 1; k++) {
    turns.push({ start: nearestJiaZi(jdn(new Date(k, 5, 21))), ascending: false });
    turns.push({ start: nearestJiaZi(jdn(new Date(k, 11, 21))), ascending: true });
  }
  turns.sort((a, b) => a.start - b.start);
  let current = turns[0]!;
  for (const t of turns) if (t.start <= j) current = t;
  const n = (((j - current.start) % 9) + 9) % 9;
  return current.ascending ? n + 1 : 9 - n;
}

/* ------------------------------------------------------------------ */
/* Kua number                                                          */
/* ------------------------------------------------------------------ */

export const KUA_TABLE: Record<
  number,
  {
    trigram: string;
    cn: string;
    element: string;
    group: "East" | "West";
    wealth: string;
    health: string;
    love: string;
    growth: string;
    harm: string;
    fiveGhosts: string;
    sixKillings: string;
    totalLoss: string;
  }
> = {
  1: {
    trigram: "Kan",
    cn: "坎",
    element: "Water",
    group: "East",
    wealth: "SE",
    health: "E",
    love: "S",
    growth: "N",
    harm: "W",
    fiveGhosts: "NE",
    sixKillings: "NW",
    totalLoss: "SW",
  },
  2: {
    trigram: "Kun",
    cn: "坤",
    element: "Earth",
    group: "West",
    wealth: "NE",
    health: "W",
    love: "NW",
    growth: "SW",
    harm: "E",
    fiveGhosts: "SE",
    sixKillings: "S",
    totalLoss: "N",
  },
  3: {
    trigram: "Zhen",
    cn: "震",
    element: "Wood",
    group: "East",
    wealth: "S",
    health: "N",
    love: "SE",
    growth: "E",
    harm: "SW",
    fiveGhosts: "NW",
    sixKillings: "NE",
    totalLoss: "W",
  },
  4: {
    trigram: "Xun",
    cn: "巽",
    element: "Wood",
    group: "East",
    wealth: "N",
    health: "S",
    love: "E",
    growth: "SE",
    harm: "NW",
    fiveGhosts: "SW",
    sixKillings: "W",
    totalLoss: "NE",
  },
  6: {
    trigram: "Qian",
    cn: "乾",
    element: "Metal",
    group: "West",
    wealth: "W",
    health: "NE",
    love: "SW",
    growth: "NW",
    harm: "SE",
    fiveGhosts: "E",
    sixKillings: "N",
    totalLoss: "S",
  },
  7: {
    trigram: "Dui",
    cn: "兌",
    element: "Metal",
    group: "West",
    wealth: "NW",
    health: "SW",
    love: "NE",
    growth: "W",
    harm: "N",
    fiveGhosts: "S",
    sixKillings: "SE",
    totalLoss: "E",
  },
  8: {
    trigram: "Gen",
    cn: "艮",
    element: "Earth",
    group: "West",
    wealth: "SW",
    health: "NW",
    love: "W",
    growth: "NE",
    harm: "S",
    fiveGhosts: "N",
    sixKillings: "E",
    totalLoss: "SE",
  },
  9: {
    trigram: "Li",
    cn: "離",
    element: "Fire",
    group: "East",
    wealth: "E",
    health: "SE",
    love: "N",
    growth: "S",
    harm: "NE",
    fiveGhosts: "W",
    sixKillings: "SW",
    totalLoss: "NW",
  },
};

/** Repeatedly sums digits until a single digit remains (0 stays 0). */
function digitRoot(n: number) {
  let v = n;
  while (v > 9) {
    v = String(v)
      .split("")
      .reduce((a, c) => a + Number(c), 0);
  }
  return v;
}

/**
 * Eight Mansions (Ba Zhai) Kua number. Uses the last two digits of the solar birth year:
 *   born 1900–1999: male 10 − r, female r + 5
 *   born 2000–2099: male  9 − r, female r + 6
 * where r is those two digits reduced to a single digit. A result of 5 becomes 2 (male) or
 * 8 (female). `bornBeforeLiChun` moves the birth year back one (the solar year starts ~4 Feb).
 */
export function kuaNumber(birthYear: number, gender: "male" | "female", bornBeforeLiChun = false) {
  const y = bornBeforeLiChun ? birthYear - 1 : birthYear;
  const r = digitRoot(y % 100);
  const after2000 = y >= 2000;
  let kua = gender === "male" ? (after2000 ? 9 : 10) - r : r + (after2000 ? 6 : 5);
  while (kua > 9) kua -= 9;
  while (kua < 1) kua += 9;
  if (kua === 5) kua = gender === "male" ? 2 : 8;
  return kua;
}

export function zodiacOfYear(year: number) {
  return ZODIAC[(((year - 4) % 12) + 12) % 12] ?? "";
}

/* ------------------------------------------------------------------ */
/* Daily almanac assembly                                              */
/* ------------------------------------------------------------------ */

export type DayReading = {
  date: Date;
  lunar: ReturnType<typeof toLunar>;
  year: Pillar;
  month: Pillar;
  day: Pillar;
  zodiac: string;
  clash: string;
  officer: DayOfficer;
  rank: "auspicious" | "neutral" | "caution";
  dayStar: StarInfo;
  pillarLabel: string;
  pillarCn: string;
  pillarElement: string;
};

export function readDay(date: Date): DayReading {
  const dp = dayPillar(date);
  const officer = dayOfficer(date);
  return {
    date,
    lunar: toLunar(date),
    year: yearPillar(date),
    month: monthPillar(date),
    day: dp,
    zodiac: ZODIAC[dp.branch] ?? "",
    clash: ZODIAC[clashBranch(dp.branch)] ?? "",
    officer,
    rank: officer.rank,
    dayStar: STARS[dailyCenterStar(date)] ?? STARS[5]!,
    pillarLabel: pillarLabel(dp),
    pillarCn: pillarCn(dp),
    pillarElement: pillarElement(dp),
  };
}

export function solarYearOf(date: Date) {
  return solarYear(date);
}

/* ------------------------------------------------------------------ */
/* 24 Solar Terms (approximate Gregorian dates)                        */
/* ------------------------------------------------------------------ */

/** Names of the 24 solar terms in traditional order (from Li Chun). `index` matches `solarTermsOfYear`. */
export const SOLAR_TERMS = [
  { name: "Li Chun", cn: "立春", label: "Start of Spring", index: 2 },
  { name: "Yu Shui", cn: "雨水", label: "Rain Water", index: 3 },
  { name: "Jing Zhe", cn: "驚蟄", label: "Awakening of Insects", index: 4 },
  { name: "Chun Fen", cn: "春分", label: "Spring Equinox", index: 5 },
  { name: "Qing Ming", cn: "清明", label: "Clear and Bright", index: 6 },
  { name: "Gu Yu", cn: "穀雨", label: "Grain Rain", index: 7 },
  { name: "Li Xia", cn: "立夏", label: "Start of Summer", index: 8 },
  { name: "Xiao Man", cn: "小滿", label: "Grain Full", index: 9 },
  { name: "Mang Zhong", cn: "芒種", label: "Grain in Ear", index: 10 },
  { name: "Xia Zhi", cn: "夏至", label: "Summer Solstice", index: 11 },
  { name: "Xiao Shu", cn: "小暑", label: "Minor Heat", index: 12 },
  { name: "Da Shu", cn: "大暑", label: "Major Heat", index: 13 },
  { name: "Li Qiu", cn: "立秋", label: "Start of Autumn", index: 14 },
  { name: "Chu Shu", cn: "處暑", label: "End of Heat", index: 15 },
  { name: "Bai Lu", cn: "白露", label: "White Dew", index: 16 },
  { name: "Qiu Fen", cn: "秋分", label: "Autumn Equinox", index: 17 },
  { name: "Han Lu", cn: "寒露", label: "Cold Dew", index: 18 },
  { name: "Shuang Jiang", cn: "霜降", label: "Frost Descends", index: 19 },
  { name: "Li Dong", cn: "立冬", label: "Start of Winter", index: 20 },
  { name: "Xiao Xue", cn: "小雪", label: "Minor Snow", index: 21 },
  { name: "Da Xue", cn: "大雪", label: "Major Snow", index: 22 },
  { name: "Dong Zhi", cn: "冬至", label: "Winter Solstice", index: 23 },
  { name: "Xiao Han", cn: "小寒", label: "Minor Cold", index: 0 },
  { name: "Da Han", cn: "大寒", label: "Major Cold", index: 1 },
];

export type NamedSolarTerm = (typeof SOLAR_TERMS)[number];

/** The solar term in force on a date (exact term dates, China Standard Time). */
export function currentSolarTerm(date: Date): NamedSolarTerm {
  const t = termOnOrBefore(date.getFullYear(), date.getMonth() + 1, date.getDate());
  return SOLAR_TERMS.find((x) => x.index === t.index)!;
}

/** Exact dates of all 24 terms in a Gregorian year, ordered by date, with their names. */
export function solarTermCalendar(year: number) {
  return solarTermsOfYear(year).map((t) => ({
    ...SOLAR_TERMS.find((x) => x.index === t.index)!,
    month: t.month,
    day: t.day,
    instant: t.instant,
  }));
}
