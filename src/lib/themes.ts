// Panelden seçilebilen hazır renk temaları
export type Theme = {
  paper: string; // zemin
  ink: string; // metin
  ink2: string; // ikincil metin
  skin: string; // yüzey (bantlar, etiketler)
  line: string; // çizgiler
  accent: string; // butonlar
  gold: string; // vurgu: el yazısı, rozet çerçevesi, çizgiler
  goldText: string; // vurgu metni (okunaklı koyu ton)
};

export const THEMES: { key: string; name: string; theme: Theme }[] = [
  { key: "mmb", name: "Lacivert, altın ve deniz yeşili", theme: { paper: "#F7F4EC", ink: "#2B2F5E", ink2: "#5E6283", skin: "#ECE7D8", line: "#E3DCCB", accent: "#1F6F6B", gold: "#C3A04F", goldText: "#8A6A22" } },
  { key: "petrol", name: "Petrol mavisi ve kayısı", theme: { paper: "#FAF7F2", ink: "#16323A", ink2: "#55676C", skin: "#F3E6DA", line: "#E7DDD2", accent: "#0F4C5C", gold: "#E3946A", goldText: "#A9552D" } },
  { key: "lacivert", name: "Lacivert ve altın", theme: { paper: "#F8F5EF", ink: "#1B2540", ink2: "#586076", skin: "#EDE6D8", line: "#E2DAC9", accent: "#1E2D4F", gold: "#B08D57", goldText: "#85652F" } },
  { key: "defter", name: "Turuncu ve ten (defter)", theme: { paper: "#FFFBF5", ink: "#2E2520", ink2: "#6B5B50", skin: "#F7E4D3", line: "#EADBCB", accent: "#E46A1E", gold: "#E46A1E", goldText: "#B5500F" } },
  { key: "orman", name: "Orman yeşili ve krem", theme: { paper: "#F7F5EE", ink: "#1F2E26", ink2: "#56645B", skin: "#E6E9DC", line: "#DCDFCF", accent: "#2E4A3A", gold: "#A9884E", goldText: "#7D6331" } },
  { key: "bordo", name: "Bordo ve kum", theme: { paper: "#FAF6F1", ink: "#2B1C20", ink2: "#6A5A5E", skin: "#F0E4DA", line: "#E6D9CD", accent: "#6B2737", gold: "#B98A5A", goldText: "#8A5F33" } },
  { key: "gece", name: "Gece mavisi ve mercan", theme: { paper: "#F6F7FA", ink: "#141B2E", ink2: "#5A6275", skin: "#E7EAF2", line: "#DDE1EA", accent: "#22325A", gold: "#E07A5F", goldText: "#B4503A" } },
];

export const DEFAULT_THEME = THEMES[0].theme;

export function themeVars(t: Theme): Record<string, string> {
  return {
    "--paper": t.paper,
    "--ink": t.ink,
    "--ink-2": t.ink2,
    "--skin": t.skin,
    "--line": t.line,
    "--accent": t.accent,
    "--gold": t.gold,
    "--accent-text": t.goldText,
  };
}
