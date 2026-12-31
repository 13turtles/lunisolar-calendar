/** What the home page's New Year banner shows on a given day. */
export type NewYearBannerState = {
  phase: "before" | "festival" | "year" | "over";
  /** Short label: a countdown, then the day of the festival. */
  label: string | null;
};

const DAY = 86_400_000;
const NEW_YEAR = Date.UTC(2027, 1, 6);
const NEXT_NEW_YEAR = Date.UTC(2028, 0, 26);
const FESTIVAL_DAYS = 15;

export function newYearBannerState(today: Date): NewYearBannerState {
  const now = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  if (now >= NEXT_NEW_YEAR) return { phase: "over", label: null };

  const day = Math.round((now - NEW_YEAR) / DAY) + 1; // 1 on New Year's Day
  if (day > FESTIVAL_DAYS) return { phase: "year", label: null };
  if (day > 1) return { phase: "festival", label: `Day ${day} of ${FESTIVAL_DAYS}` };
  if (day === 1) return { phase: "festival", label: "Happy New Year!" };
  return { phase: "before", label: day === 0 ? "Tomorrow" : `${1 - day} days to go` };
}
