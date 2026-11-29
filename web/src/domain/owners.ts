export interface OwnerTone {
  readonly background: string;
  readonly text: string;
}

/** Member colours from the design's token sheet. Unknown names get the neutral tint. */
const TONES: Readonly<Record<string, OwnerTone>> = {
  Papa: { background: "#D6E4FA", text: "#1D4E9E" },
  Rohan: { background: "#D3EDDB", text: "#1F6B3A" },
  Mum: { background: "#FAD9D5", text: "#8A2E26" },
  Dadi: { background: "#F8E6BF", text: "#7A5200" },
};

const NEUTRAL: OwnerTone = { background: "#EEF2FA", text: "#25488A" };

export function ownerTone(owner: string | null): OwnerTone {
  if (owner === null) {
    return NEUTRAL;
  }
  return TONES[owner] ?? NEUTRAL;
}

/** The avatar letter shown for an owner, or "?" when nobody is assigned. */
export function ownerInitial(owner: string | null): string {
  return owner ? owner.charAt(0).toUpperCase() : "?";
}

/** "Papa, Mum or Rohan" style list for a sentence. */
export function listNames(names: readonly string[]): string {
  if (names.length <= 1) {
    return names[0] ?? "";
  }
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

/** Family members the design uses. Anyone else can be named too. */
export const DEFAULT_MEMBERS = ["Papa", "Mum", "Rohan", "Dadi"] as const;

