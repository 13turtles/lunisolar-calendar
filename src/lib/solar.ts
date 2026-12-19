/**
 * The 24 solar terms (节气), computed from the Sun's apparent ecliptic longitude.
 *
 * Algorithm: Jean Meeus, "Astronomical Algorithms" (2nd ed.), ch. 25 (solar coordinates, with
 * nutation and aberration) and ΔT from Espenak & Meeus. Term times are found by Newton iteration.
 * Dates follow China Standard Time (UTC+8), which is how almanacs date each term.
 *
 * Term `index` runs from 0 = Xiao Han (285°) through 23 = Dong Zhi (270°) within a calendar year.
 * Even indices are the "jie" (节) terms that start a solar month; odd ones are "zhong" (中).
 */

const RAD = Math.PI / 180;
const CST_OFFSET_HOURS = 8;
/**
 * Empirical correction (about 3 minutes of Sun motion). The truncated series above runs slightly
 * ahead of a full VSOP87 solution; this constant was fitted so term times agree on average with
 * published tables, leaving a random scatter of a few minutes.
 */
const LONGITUDE_BIAS_DEG = 0.0022;

/** ΔT = TT − UT in seconds, 1900–2150 (Espenak & Meeus polynomial fits). */
export function deltaT(year: number): number {
  const y = year;
  if (y < 1920) {
    const t = y - 1900;
    return -2.79 + 1.494119 * t - 0.0598939 * t ** 2 + 0.0061966 * t ** 3 - 0.000197 * t ** 4;
  }
  if (y < 1941) {
    const t = y - 1920;
    return 21.2 + 0.84493 * t - 0.0761 * t ** 2 + 0.0020936 * t ** 3;
  }
  if (y < 1961) {
    const t = y - 1950;
    return 29.07 + 0.407 * t - t ** 2 / 233 + t ** 3 / 2547;
  }
  if (y < 1986) {
    const t = y - 1975;
    return 45.45 + 1.067 * t - t ** 2 / 260 - t ** 3 / 718;
  }
  if (y < 2005) {
    const t = y - 2000;
    return (
      63.86 +
      0.3345 * t -
      0.060374 * t ** 2 +
      0.0017275 * t ** 3 +
      0.000651814 * t ** 4 +
      0.00002373599 * t ** 5
    );
  }
  if (y < 2050) {
    const t = y - 2000;
    return 62.92 + 0.32217 * t + 0.005589 * t ** 2;
  }
  return -20 + 32 * ((y - 1820) / 100) ** 2 - 0.5628 * (2150 - y);
}

/** Sun's apparent geocentric longitude in degrees [0, 360) at Julian Ephemeris Day `jde`. */
export function sunApparentLongitude(jde: number): number {
  const T = (jde - 2451545.0) / 36525;
  const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  const M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) * RAD;
  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * M) +
    0.000289 * Math.sin(3 * M);
  const trueLong = L0 + C;
  const omega = (125.04 - 1934.136 * T) * RAD;
  // Nutation in longitude + aberration folded into the standard "apparent" correction.
  return (
    (((trueLong - 0.00569 - 0.00478 * Math.sin(omega) - LONGITUDE_BIAS_DEG) % 360) + 360) % 360
  );
}

function jdFromUtcMs(ms: number) {
  return ms / 86400000 + 2440587.5;
}
function utcMsFromJd(jd: number) {
  return (jd - 2440587.5) * 86400000;
}

export type SolarTerm = {
  /** 0 = Xiao Han … 23 = Dong Zhi. */
  index: number;
  /** The exact instant. */
  instant: Date;
  /** Calendar month (1–12) and day in China Standard Time. */
  month: number;
  day: number;
};

const cache = new Map<number, SolarTerm[]>();

/** The 24 solar terms falling in a Gregorian year, in date order. */
export function solarTermsOfYear(year: number): SolarTerm[] {
  const hit = cache.get(year);
  if (hit) return hit;
  const dt = deltaT(year) / 86400;
  const terms: SolarTerm[] = [];
  for (let index = 0; index < 24; index++) {
    const target = (285 + 15 * index) % 360;
    // First guess from the mean Sun, then Newton iterations on the apparent longitude.
    let jde = jdFromUtcMs(Date.UTC(year, 0, 6)) + (index * 365.2422) / 24 + dt;
    for (let i = 0; i < 8; i++) {
      let diff = target - sunApparentLongitude(jde);
      diff = ((((diff + 180) % 360) + 360) % 360) - 180;
      jde += diff / 0.9856474;
      if (Math.abs(diff) < 1e-7) break;
    }
    const ms = utcMsFromJd(jde - dt);
    const cst = new Date(ms + CST_OFFSET_HOURS * 3600000);
    terms.push({
      index,
      instant: new Date(ms),
      month: cst.getUTCMonth() + 1,
      day: cst.getUTCDate(),
    });
  }
  cache.set(year, terms);
  return terms;
}

/** The most recent solar term whose (CST) date is on or before the given calendar day. */
export function termOnOrBefore(
  year: number,
  month: number,
  day: number,
): SolarTerm & { year: number } {
  const key = month * 100 + day;
  const thisYear = solarTermsOfYear(year);
  let found: (SolarTerm & { year: number }) | undefined;
  for (const t of thisYear) if (t.month * 100 + t.day <= key) found = { ...t, year };
  if (found) return found;
  const prev = solarTermsOfYear(year - 1);
  return { ...prev[prev.length - 1]!, year: year - 1 };
}
