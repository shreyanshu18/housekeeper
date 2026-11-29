/** Colour tokens from the design's token sheet (Tokens.dc.html). */
export const colors = {
  ink: "#0F1B33",
  muted: "#5B6579",
  navy: "#14284B",
  blue: "#25488A",
  gold: "#F0B94D",
  goldSoft: "#FFF1D2",
  surface: "#F3F5FA",
  tint: "#EEF2FA",
  hairline: "#E3E7F0",
  danger: "#B3261E",
  dangerSoft: "#FBE3E0",
  success: "#1F6B3A",
  successSoft: "#D3EDDB",
} as const;

/** Shadows used on cards and buttons. */
export const shadows = {
  card: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
  button: "0 4px 12px rgba(20,40,75,.2)",
} as const;
