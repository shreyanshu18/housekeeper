/** Colours and spacing from the Ghar Saathi design canvas. */
export const colors = {
  background: "#F3F5FA",
  surface: "#FFFFFF",
  navy: "#14284B",
  amber: "#F0B94D",
  amberSoft: "#FFF1D2",
  text: "#0F1B33",
  muted: "#5B6579",
  border: "#E3E7F0",
  danger: "#B3261E",
  dangerSoft: "#FAD9D5",
  success: "#1F6B3A",
  successSoft: "#D3EDDB",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

export const radius = {
  md: 16,
  lg: 24,
} as const;

/** Minimum touch target size, per platform guidance. */
export const minTouchTarget = 44;
