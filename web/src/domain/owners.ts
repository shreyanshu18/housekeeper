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

/**
 * Everyday words people say for a family member whose name is itself a relation, so
 * "tell dad to …" or "give it to mummy" reaches Papa or Mum. A member named something
 * else (Rohan) is only reached by their name.
 */
const SPOKEN_FORMS: Readonly<Record<string, readonly string[]>> = {
  papa: ["dad", "daddy", "father", "papa ji", "pitaji", "pappa"],
  mum: ["mom", "mommy", "mummy", "mother", "mama", "maa", "ma", "mumma"],
  dadi: ["grandma", "grandmother", "granny", "dadi ma", "daadi"],
  dada: ["grandpa", "grandfather", "dadaji", "dada ji"],
  nani: ["nana ji"],
};

/** The name and every everyday word for it ("Papa": papa, dad, daddy, father, …). */
export function spokenForms(name: string): string[] {
  return [name, ...(SPOKEN_FORMS[name.toLowerCase()] ?? [])];
}

/** The family member a spoken word means: their name, or an everyday word for it. */
export function memberFor(spoken: string, members: readonly string[]): string | null {
  const word = spoken.trim().toLowerCase();
  return members.find((member) => spokenForms(member).some((form) => form.toLowerCase() === word)) ?? null;
}

/** Family members the design uses. Anyone else can be named too. */
export const DEFAULT_MEMBERS = ["Papa", "Mum", "Rohan", "Dadi"] as const;

/**
 * The family as the app shows it: the family's own list when it has one, else the design's
 * sample family, plus anyone a task is given to. Names are kept once, whatever their case.
 */
export function familyMembers(listed: readonly string[], owners: readonly (string | null)[]): string[] {
  const result: string[] = [];
  const add = (name: string) => {
    if (!result.some((existing) => existing.toLowerCase() === name.toLowerCase())) {
      result.push(name);
    }
  };
  for (const name of listed.length > 0 ? listed : DEFAULT_MEMBERS) {
    add(name);
  }
  for (const owner of owners) {
    if (owner) {
      add(owner);
    }
  }
  return result;
}

