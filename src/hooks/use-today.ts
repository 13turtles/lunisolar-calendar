import { useEffect, useState } from "react";

function startOfToday(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function msUntilNextMidnight(): number {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return next.getTime() - now.getTime();
}

/**
 * The visitor's current local date (midnight). Updates itself when the day rolls over
 * while the page stays open, and when a sleeping tab/phone wakes up on a later day.
 */
export function useToday(): Date {
  const [today, setToday] = useState(startOfToday);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const sync = () => {
      const fresh = startOfToday();
      setToday((prev) => (prev.getTime() === fresh.getTime() ? prev : fresh));
    };
    const schedule = () => {
      // +1s margin so we land safely after midnight.
      timer = setTimeout(() => {
        sync();
        schedule();
      }, msUntilNextMidnight() + 1000);
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") {
        sync();
        clearTimeout(timer);
        schedule();
      }
    };
    schedule();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return today;
}
