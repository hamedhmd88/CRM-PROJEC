// Proposed visual values. The application token registry remains authoritative.
export const palette = {
  white: "#FFFFFF", slate50: "#F8FAFC", slate100: "#F1F5F9", slate300: "#CBD5E1", mintPale: "#D1FAE5", tealDeep: "#164E49",
  slate600: "#475569", slate900: "#0F172A", graphite: "#11171C", graphite1: "#19232D",
  graphite2: "#22303C", graphite3: "#344454", pale: "#B6C5D3", emerald: "#047857",
  mint: "#10B981", ink: "#052E25", teal: "#0F766E", aqua: "#2DD4BF",
  violet: "#6D28D9", lilac: "#A78BFA", indigo: "#4338CA", periwinkle: "#818CF8",
  amber: "#B45309", gold: "#FBBF24", rose: "#BE185D", coral: "#FB7185",
  red: "#B91C1C", redLight: "#FCA5A5", blue: "#1D4ED8", blueLight: "#93C5FD"
} as const;
export type Primitive = keyof typeof palette;
export type Theme = "Light" | "Dark";
export type Locale = "en" | "fa";
export const semantic = {
  background: ["slate100", "graphite"], surface: ["white", "graphite1"],
  elevated: ["slate50", "graphite2"], border: ["slate300", "graphite3"],
  text: ["slate900", "slate50"], muted: ["slate600", "pale"],
  primary: ["emerald", "mint"], onPrimary: ["white", "ink"],
  accent: ["violet", "lilac"], focus: ["violet", "lilac"],
  selected: ["mintPale", "tealDeep"], hover: ["slate100", "graphite2"],
  active: ["teal", "mint"], disabled: ["slate300", "graphite3"],
  success: ["emerald", "mint"], warning: ["amber", "gold"],
  error: ["red", "redLight"], info: ["blue", "blueLight"],
  chartWon: ["violet", "lilac"], chartPipeline: ["teal", "aqua"],
  chartOther: ["amber", "gold"], chartExtra: ["indigo", "periwinkle"]
} satisfies Record<string, [Primitive, Primitive]>;
export type Role = keyof typeof semantic;
export function hex(theme: Theme, role: Role): string {
  return palette[semantic[role][theme === "Light" ? 0 : 1]];
}
export const geometry = { space4: 4, space8: 8, space12: 12, space16: 16, space24: 24,
  space32: 32, radius8: 8, radius12: 12, radius16: 16, radius24: 24,
  border1: 1, focus2: 2, icon16: 16, icon20: 20, icon24: 24, control40: 40,
  touch44: 44, sidebar232: 232, rail64: 64, header72: 72, header64: 64, gutter24: 24,
  breakpointSm: 600, breakpointMd: 768, breakpointLg: 1024, breakpointXl: 1280,
  gridNarrow: 4, gridMedium: 8, gridWide: 12, densityCompact: 40, densityComfortable: 48 };
export const typeRoles = {
  display: [40, 48, 700], page: [32, 40, 600], section: [24, 32, 600],
  heading: [20, 28, 600], body: [16, 24, 400], label: [14, 20, 500],
  caption: [12, 16, 400], table: [14, 20, 400], metric: [32, 40, 600],
  chart: [12, 16, 500], button: [14, 20, 600], input: [14, 20, 400],
  helper: [12, 16, 400], error: [12, 16, 500]
} as const;
export type TypeRole = keyof typeof typeRoles;
export const motion = [
  ["Hover", "120 ms · cubic-bezier(.2,0,0,1)", "Change surface or elevation"],
  ["Press", "80 ms · cubic-bezier(.2,0,0,1)", "Reduce elevation while pressed"],
  ["Focus", "0 ms · visible immediately", "Keep a 2 px focus ring"],
  ["Dropdown / tooltip", "150 ms · cubic-bezier(.16,1,.3,1)", "Fade + 4 px translation"],
  ["Modal / drawer", "240 ms · cubic-bezier(.16,1,.3,1)", "Fade + 8 px translation"],
  ["Toast", "180 ms · cubic-bezier(.2,0,0,1)", "Fade + 4 px translation"],
  ["Skeleton / loading", "0 ms · static fallback", "No essential information in shimmer"],
  ["Progress / charts", "480 ms · cubic-bezier(.16,1,.3,1)", "Animate confirmed values only"],
  ["Theme", "180 ms · cubic-bezier(.2,0,0,1)", "Switch semantic surfaces together"],
  ["Reduced motion", "0 ms", "Preserve state and focus without movement"]
];
