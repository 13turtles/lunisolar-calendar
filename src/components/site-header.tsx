import { ClientOnly, Link } from "@tanstack/react-router";
import { CalendarDays, Compass, GraduationCap, Home, Sparkles, Sun, Grid3x3 } from "lucide-react";
import { BaguaMark } from "./bagua-mark";
import { ThemeToggle } from "./theme-toggle";

const NAV = [
  { to: "/", label: "Home", icon: Home },
  { to: "/today", label: "Today's Almanac", icon: Sun },
  { to: "/calendar", label: "Calendar", icon: CalendarDays },
  { to: "/kua", label: "Kua Calculator", icon: Compass },
  { to: "/flying-stars", label: "Flying Stars", icon: Grid3x3 },
  { to: "/learn", label: "Learn", icon: GraduationCap },
] as const;

// The prerendered shell is built for "/", so link active-states in it would be wrong on every
// other URL (React doesn't patch mismatched attributes). Nav links therefore render after hydration.
const MOBILE_NAV = NAV.slice(0, 3);

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-lg">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <span className="text-cinnabar-ink shrink-0">
            <BaguaMark className="h-9 w-9" />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-xl leading-none tracking-tight">
              Xuan Kong
            </span>
            <span className="label-caps block text-[0.6rem] text-muted-foreground">
              Feng Shui Almanac
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-1.5">
          <nav className="mr-2 hidden items-center gap-0.5 lg:flex">
            <ClientOnly fallback={null}>
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-cinnabar-ink"
                >
                  {item.label}
                </Link>
              ))}
            </ClientOnly>
          </nav>
          <ThemeToggle />
        </div>
      </div>

      {/* Tablet nav row */}
      <nav className="hidden min-h-[3.25rem] items-center gap-1 overflow-x-auto border-t border-border/70 px-4 py-2 sm:flex lg:hidden">
        <ClientOnly fallback={null}>
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors data-[status=active]:bg-secondary data-[status=active]:text-cinnabar-ink"
            >
              <item.icon className="h-3.5 w-3.5" />
              {item.label}
            </Link>
          ))}
        </ClientOnly>
      </nav>
    </header>
  );
}

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur-lg sm:hidden">
      <ul className="grid min-h-14 grid-cols-4">
        <ClientOnly fallback={null}>
          {MOBILE_NAV.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="flex flex-col items-center gap-1 py-2.5 text-[0.65rem] font-medium text-muted-foreground data-[status=active]:text-cinnabar-ink"
              >
                <item.icon className="h-5 w-5" />
                <span className="truncate">{item.label.replace("Today's ", "")}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/flying-stars"
              className="flex flex-col items-center gap-1 py-2.5 text-[0.65rem] font-medium text-muted-foreground data-[status=active]:text-cinnabar-ink"
            >
              <Sparkles className="h-5 w-5" />
              <span>Stars</span>
            </Link>
          </li>
        </ClientOnly>
      </ul>
    </nav>
  );
}
