import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Palette } from "lucide-react";
import { DEFAULT_PALETTE, PALETTES, PALETTE_KEY, isPaletteId, type PaletteId } from "@/lib/theme";

// The source of truth is data-palette on <html>, set before first paint by THEME_INIT_SCRIPT.
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const getSnapshot = (): PaletteId => {
  const id = document.documentElement.dataset["palette"];
  return isPaletteId(id) ? id : DEFAULT_PALETTE;
};
const getServerSnapshot = (): PaletteId => DEFAULT_PALETTE;

function applyPalette(id: PaletteId) {
  const root = document.documentElement;
  if (id === DEFAULT_PALETTE) delete root.dataset["palette"];
  else root.dataset["palette"] = id;
  listeners.forEach((listener) => listener());
}

export function PalettePicker() {
  const active = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // Colour of the browser's own toolbar on phones.
  useEffect(() => {
    const color = PALETTES.find((p) => p.id === active)!.themeColor;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const choose = (id: PaletteId) => {
    applyPalette(id);
    try {
      window.localStorage.setItem(PALETTE_KEY, id);
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <div
      ref={box}
      className="relative"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Choose colour palette"
        aria-expanded={open}
        className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-gold hover:text-gold-ink"
      >
        <Palette className="h-4 w-4" />
      </button>

      {open && (
        <fieldset className="absolute right-0 top-11 z-50 w-72 rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-[var(--shadow-lift)]">
          <legend className="sr-only">Colour palette</legend>
          {PALETTES.map((p) => (
            <label
              key={p.id}
              className="flex cursor-pointer items-center gap-3 rounded-lg p-2.5 hover:bg-secondary has-checked:bg-secondary"
            >
              <input
                type="radio"
                name="palette"
                value={p.id}
                checked={active === p.id}
                onChange={() => choose(p.id)}
                className="h-4 w-4 shrink-0 accent-[var(--cinnabar)]"
              />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">{p.name}</span>
                <span className="block text-sm text-muted-foreground">{p.note}</span>
              </span>
              <span aria-hidden="true" className="flex shrink-0 -space-x-1.5">
                {p.swatches.map((c) => (
                  <span
                    key={c}
                    className="h-5 w-5 rounded-full border border-popover"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </span>
            </label>
          ))}
        </fieldset>
      )}
    </div>
  );
}
