// Per-item accent colors. Cards and rows rotate through these by index so
// long lists feel varied without needing per-item config.

export type Accent = {
  name: string;
  /** Solid swatch — good for dots, left-borders, chips on dark text. */
  solid: string;
  /** Pale fill — good for tinted backgrounds (checked state, chips). */
  tint: string;
  /** Mid-saturation border for outlined or checked states. */
  border: string;
};

export const ACCENTS: ReadonlyArray<Accent> = [
  { name: "coral", solid: "#FF5C8A", tint: "#FFE7EE", border: "#FFB8CC" },
  { name: "yellow", solid: "#FFD56B", tint: "#FFF6DC", border: "#F1C247" },
  { name: "mint", solid: "#7BE0AD", tint: "#E1F8EC", border: "#5FC893" },
  { name: "sky", solid: "#6EC1FF", tint: "#E0F2FE", border: "#46A6EE" },
  { name: "lavender", solid: "#B59CFF", tint: "#EFE9FF", border: "#9A7DEC" },
];

export function accentFor(index: number): Accent {
  return ACCENTS[((index % ACCENTS.length) + ACCENTS.length) % ACCENTS.length];
}
