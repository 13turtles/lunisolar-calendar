/** Colour palettes. The colours are in styles.css under [data-palette="<id>"]. */
export const PALETTES = [
  {
    id: "cinnabar",
    name: "Imperial Cinnabar",
    note: "Red, jade and gold",
    swatches: ["#ae3226", "#214539", "#d1a946"],
    themeColor: "#ae3226",
  },
  {
    id: "porcelain",
    name: "Blue-and-White Porcelain",
    note: "Cobalt, sky and pale celadon",
    swatches: ["#065279", "#4994c4", "#c0ebd7"],
    themeColor: "#065279",
  },
  {
    id: "dunhuang",
    name: "Dunhuang Silk Road",
    note: "Terracotta, ochre and malachite",
    swatches: ["#955539", "#f0c239", "#5f7955"],
    themeColor: "#955539",
  },
] as const;

export type PaletteId = (typeof PALETTES)[number]["id"];
export const DEFAULT_PALETTE: PaletteId = "cinnabar";

export const THEME_KEY = "fs-theme";
export const PALETTE_KEY = "fs-palette";

export const isPaletteId = (value: unknown): value is PaletteId =>
  PALETTES.some((p) => p.id === value);

/**
 * Runs in <head> before the first paint, so returning visitors never see a flash of the default
 * colours. It is plain ES5 text because it is not bundled.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var r=document.documentElement,l=localStorage;var p=l.getItem("${PALETTE_KEY}");if(${JSON.stringify(PALETTES.map((p) => p.id))}.indexOf(p)>0)r.dataset.palette=p;var s=l.getItem("${THEME_KEY}");if(s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches)r.classList.add("dark")}catch(e){}})()`;
