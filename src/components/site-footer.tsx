import { ClientOnly, Link } from "@tanstack/react-router";
import { useToday } from "@/hooks/use-today";
import { ISSUES_URL } from "@/lib/links";
import { SECTIONS } from "@/lib/sections";

const linkCls = "underline underline-offset-2 hover:text-foreground";

function CurrentYear() {
  return <>{useToday().getFullYear()} </>;
}

export function SiteFooter() {
  return (
    // The extra bottom padding on phones keeps the text clear of the fixed bottom navigation.
    <footer className="mx-auto w-full max-w-6xl px-4 pb-24 text-sm text-muted-foreground sm:px-6 sm:pb-8">
      <div className="space-y-4 border-t border-border pt-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between">
          {/* The year is added in the browser: the prerendered HTML would keep the build year. */}
          <p>
            ©{" "}
            <ClientOnly fallback={null}>
              <CurrentYear />
            </ClientOnly>
            Xuan Kong Feng Shui Almanac
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              <li>
                <Link to="/about/" className={linkCls}>
                  {SECTIONS.about.name}
                </Link>
              </li>
              <li>
                <Link to="/learn/" className={linkCls}>
                  {SECTIONS.guides.name}
                </Link>
              </li>
              <li>
                <a href={ISSUES_URL} target="_blank" rel="noreferrer" className={linkCls}>
                  Report an error<span className="sr-only"> on GitHub (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p>
          Classical Feng Shui reference for daily practice. Calculations follow the Tong Shu
          day-officer and Xuan Kong flying-star systems.
        </p>
        <p>
          This site is for cultural and educational use only. Its calculations and content may
          contain errors, and different schools of Feng Shui disagree on some details, so nothing
          here is guaranteed to be correct or complete. It is not professional, medical or financial
          advice.
        </p>
      </div>
    </footer>
  );
}
