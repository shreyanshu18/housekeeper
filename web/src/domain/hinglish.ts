import { parseTask, type ParsedTask, type ParseOptions } from "./parseTask";

/**
 * Understands the Hinglish people use at home, in Latin or Devanagari script. "Dadi ko
 * khana banana hai" ("Dadi has to cook food") and "रोहन को 8 बजे खेलने जाना है" ("Rohan has
 * to go and play at 8") both mean a task for that person. The sentence is refined into a
 * clear English task, not repeated, and assigned to the person named before "ko".
 * Sentences without a family member followed by "ko" are left alone.
 */

/** Devanagari words that appear in household instructions, and their Latin spelling. */
const DEVANAGARI: Readonly<Record<string, string>> = {
  को: "ko",
  के: "ke",
  लिए: "liye",
  बजे: "baje",
  है: "hai",
  हैं: "hain",
  जाना: "jana",
  जाने: "jane",
  खेलने: "khelne",
  खेलना: "khelna",
  खेल: "khel",
  खाना: "khana",
  बनाना: "banana",
  बनाया: "banaya",
  बना: "bana",
  दवाई: "dawai",
  लेनी: "leni",
  लेना: "lena",
  खानी: "khani",
  दवा: "dawa",
  दूध: "doodh",
  पानी: "paani",
  सब्ज़ी: "sabzi",
  सब्जी: "sabzi",
  कपड़े: "kapde",
  बर्तन: "bartan",
  बिल: "bill",
  घर: "ghar",
  लाना: "lana",
  लाओ: "lao",
  खरीदना: "khareedna",
  धोना: "dhona",
  बोल: "bol",
  बोलो: "bolo",
  दो: "do",
  करना: "karna",
  कर: "kar",
  साफ़: "saaf",
  सफाई: "safai",
  याद: "yaad",
  दिलाना: "dilana",
  बताओ: "batao",
  बता: "bata",
  स्कूल: "school",
  डॉक्टर: "doctor",
  रोहन: "Rohan",
  दादी: "Dadi",
  पापा: "Papa",
  मम्मी: "Mum",
  माँ: "Mum",
  मां: "Mum",
};

/**
 * Things a person does for themselves, named as theirs: "Dadi ko dawai leni hai"
 * ("Dadi has to take her medicine") becomes "Dadi's medicine".
 */
const OWN_TASKS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bdawai?\s+(?:leni|lena|le\s+leni|khani|khana)\b/i, "medicine"],
];

/** The English task a Hinglish action means. Checked before the single verbs below. */
const ACTIONS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bkhelne\s+jaa?na\b/i, "go to play"],
  [/\bkhel(?:ne|na)?\b/i, "play"],
  [/\bdoctor\s+(?:ke\s+paas\s+)?jaa?na\b/i, "go to the doctor"],
  [/\bschool\s+jaa?na\b/i, "go to school"],
];

const OBJECTS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bkhana\b/i, "food"],
  [/\bsabzi\b/i, "vegetables"],
  [/\bdawai?\b/i, "medicine"],
  [/\bdoodh\b/i, "milk"],
  [/\bpaani\b/i, "water"],
  [/\bkapde\b/i, "clothes"],
  [/\bbartan\b/i, "dishes"],
  [/\bbill\b/i, "bill"],
];

/** Verbs as the English action. "Make" becomes "cook" when the object is food. */
const VERBS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bsaaf\s+karna\b|\bsafai\s+karna\b/i, "clean"],
  [/\bdhona\b|\bdho\s+do\b/i, "wash"],
  [/\bkhareedna\b|\bkharidna\b|\bkhareed\b|\bkharid\b/i, "buy"],
  [/\blana\b|\blaana\b|\ble\s+aana\b/i, "bring"],
  [/\bbhejna\b|\bbhej\s+do\b/i, "send"],
  [/\bbanana\b|\bbanaya\b|\bbanao\b|\bbana\b|\bbanane\b/i, "make"],
];

/** Turns Devanagari words into their Latin spelling, so one set of rules covers both scripts. */
export function romanise(text: string): string {
  return text
    .replace(/।/g, " .")
    .replace(/[ऀ-ॿ]+/g, (word) => DEVANAGARI[word] ?? word);
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function capitalise(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

/** The family member named before "ko" (or "ke liye"), if any. */
function findTarget(sentence: string, names: readonly string[]): string | null {
  const longest = names.filter((name) => name.trim().length > 0).sort((a, b) => b.length - a.length);
  for (const name of longest) {
    const pattern = new RegExp(`\\b${escapeRegExp(name)}\\s+(?:ko|ke\\s+liye)\\b`, "i");
    if (pattern.test(sentence)) {
      return name;
    }
  }
  return null;
}

/** True when the sentence speaks to a family member in Hinglish, such as "Dadi ko ..." or "रोहन को ...". */
export function hasHinglishTarget(sentence: string, names: readonly string[]): boolean {
  return findTarget(romanise(sentence), names) !== null;
}

/** "9 baje raat" becomes "at 9pm", so the English time parser can read it. */
function normaliseHindiTime(text: string): string {
  return text.replace(/\b(\d{1,2})(?::(\d{2}))?\s*baje(?:\s+(raat|shaam|subah|dopahar))?\b/gi, (_match, hour: string, minute: string | undefined, part: string | undefined) => {
    const clock = `${hour}${minute ? `:${minute}` : ""}`;
    const period = (part ?? "").toLowerCase();
    if (period === "raat" || period === "shaam" || period === "dopahar") {
      return `at ${clock}pm`;
    }
    if (period === "subah") {
      return `at ${clock}am`;
    }
    return `at ${clock}`;
  });
}

/**
 * Refines a Hinglish instruction into a task for the person it is addressed to.
 * Returns null when the sentence is not such an instruction, so the normal parser runs.
 */
export function refineHinglishTask(sentence: string, options: ParseOptions): ParsedTask | null {
  const text = romanise(sentence);
  const names = options.knownNames ?? [];
  const target = findTarget(text, names);
  if (target === null) {
    return null;
  }

  const own = OWN_TASKS.find(([pattern]) => pattern.test(text))?.[1] ?? null;
  if (own !== null) {
    const timed = parseTask(normaliseHindiTime(text), options);
    return { title: `${target}'s ${own}`, owner: target, dueAt: timed?.dueAt ?? null };
  }

  // A Hinglish action phrase ("khelne jana" = go to play) is used as it is.
  const phrase = ACTIONS.find(([pattern]) => pattern.test(text))?.[1] ?? null;
  const object = OBJECTS.find(([pattern]) => pattern.test(text))?.[1] ?? null;
  const verb = VERBS.find(([pattern]) => pattern.test(text))?.[1] ?? null;
  if (phrase === null && verb === null) {
    return null;
  }

  // "make" means cook when it is about food.
  const action = phrase ?? (verb === "make" && object === "food" ? "cook" : verb ?? "");
  const title = object && phrase === null
    ? `${capitalise(action)} ${object} for ${target}`
    : `${capitalise(action)} for ${target}`;
  const timed = parseTask(normaliseHindiTime(text), options);
  return { title, owner: target, dueAt: timed?.dueAt ?? null };
}
