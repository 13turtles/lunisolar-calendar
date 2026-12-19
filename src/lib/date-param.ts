// Public URL of the deployed site (no trailing slash), used for canonical/OG links.
// Set VITE_SITE_URL at build time (the GitHub Actions workflow does this).
export const SITE_URL = (
  import.meta.env["VITE_SITE_URL"] ?? "https://YOUR-USERNAME.github.io/lunisolar-calendar"
).replace(/\/$/, "");

/** Formats a Date as a local YYYY-MM-DD string. */
export function formatDateParam(date: Date): string {
  const y = date.getFullYear();
  const m = `${date.getMonth() + 1}`.padStart(2, "0");
  const d = `${date.getDate()}`.padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Parses a YYYY-MM-DD string into a local Date. Returns null when invalid. */
export function parseDateParam(raw: string | undefined): Date | null {
  if (!raw) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  if (m < 1 || m > 12 || d < 1 || d > 31) return null;
  const date = new Date(y, m - 1, d);
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return null;
  if (y < 1900 || y > 2100) return null;
  return date;
}

/** Search-param validator shared by the date-aware routes. */
export function validateDateSearch(search: Record<string, unknown>): { date?: string } {
  const raw = typeof search["date"] === "string" ? (search["date"] as string) : undefined;
  const parsed = parseDateParam(raw);
  return parsed ? { date: formatDateParam(parsed) } : {};
}

export function shiftDay(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function isSameDay(a: Date, b: Date): boolean {
  return a.toDateString() === b.toDateString();
}

export function longDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
