import { parseTask, type ParsedTask, type ParseOptions } from "./parseTask";

/**
 * Understands the Hinglish people use at home. "Dadi ko khana banana hai" ("Dadi has to
 * cook food") or "Dadi ko bol do, khana banaya hai" both mean a task for Dadi. The
 * sentence is refined into a clear English task and assigned to the person named
 * before "ko". Sentences without a family member followed by "ko" are left alone.
 */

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

/** True when the sentence speaks to a family member in Hinglish, such as "Dadi ko ...". */
export function hasHinglishTarget(sentence: string, names: readonly string[]): boolean {
  return findTarget(sentence, names) !== null;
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
  const names = options.knownNames ?? [];
  const target = findTarget(sentence, names);
  if (target === null) {
    return null;
  }
  const object = OBJECTS.find(([pattern]) => pattern.test(sentence))?.[1] ?? null;
  const verb = VERBS.find(([pattern]) => pattern.test(sentence))?.[1] ?? null;
  if (verb === null) {
    return null;
  }
  // "make" means cook when it is about food.
  const action = verb === "make" && object === "food" ? "cook" : verb;
  const title = object ? `${capitalise(action)} ${object} for ${target}` : `${capitalise(action)} for ${target}`;
  const timed = parseTask(normaliseHindiTime(sentence), options);
  return { title, owner: target, dueAt: timed?.dueAt ?? null };
}
