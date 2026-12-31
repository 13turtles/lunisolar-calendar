import { ClientOnly, Link } from "@tanstack/react-router";
import { CalendarDays, Compass, GraduationCap, Grid3x3, Home, Sun } from "lucide-react";
import { SECTIONS } from "@/lib/sections";
import { BaguaMark } from "./bagua-mark";
import { PalettePicker } from "./palette-picker";
import { ThemeToggle } from "./theme-toggle";

// Phones show these five in the bottom bar; the logo leads home.
const TOOLS = [
  { ...SECTIONS.today, icon: Sun },
  { ...SECTIONS.calendar, icon: CalendarDays },
  { ...SECTIONS.kua, icon: Compass },
  { ...SECTIONS.stars, icon: Grid3x3 },
  { ...SECTIONS.guides, icon: GraduationCap },
] as const;
const NAV = [{ to: "/", name: "Home", icon: Home }, ...TOOLS] as const;

// The prerendered shell is built for "/", so link active-states in it would be wrong on every
// other URL (React doesn't patch mismatched attributes). Nav links therefore render after hydration.

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-lg">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 py-3 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <span className="text-cinnabar-ink shrink-0">
            <BaguaMark className="h-9 w-9" />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-xl leading-none tracking-tight">
              Xuan Kong
            </span>
            <span className="label-caps block text-muted-foreground max-[359px]:tracking-normal">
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
                  {item.name}
                </Link>
              ))}
            </ClientOnly>
          </nav>
          <ThemeToggle />
          <PalettePicker />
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
              className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors data-[status=active]:bg-secondary data-[status=active]:text-cinnabar-ink"
            >
              <item.icon className="h-3.5 w-3.5" />
              {item.name}
            </Link>
          ))}
        </ClientOnly>
      </nav>
    </header>
  );
}

export function BottomNav() {
  return (
    <nav
      aria-label="Main sections"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur-lg sm:hidden"
    >
      <ul className="grid min-h-14 grid-cols-5">
        <ClientOnly fallback={null}>
          {TOOLS.map((item) => (
            <li key={item.to} className="min-w-0">
              <Link
                to={item.to}
                className="flex flex-col items-center gap-1 py-2.5 text-sm font-medium tracking-tight text-muted-foreground data-[status=active]:text-cinnabar-ink"
              >
                <item.icon className="h-5 w-5" />
                <span>{item.short}</span>
              </Link>
            </li>
          ))}
        </ClientOnly>
      </ul>
    </nav>
  );
}
