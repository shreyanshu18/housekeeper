/**
 * Family rules taught by voice: "From now on, Rohan does the milk." A new task that
 * mentions the thing goes to that person. The newest rule for the same thing wins.
 */
export interface AssignRule {
  readonly words: string;
  readonly owner: string;
  /** When the rule was taught (epoch milliseconds), so the newest wins when phones differ. */
  readonly at: number;
}

const FILLER = new Set(["the", "a", "an", "all", "our", "my", "of", "and", "to", "for", "task", "tasks"]);

const PATTERNS: ReadonlyArray<{ readonly pattern: RegExp; readonly owner: number; readonly thing: number }> = [
  // "From now on, Rohan does the milk"
  { pattern: /^(?:from now on|from today)[,]?\s+(.+?)\s+(?:does|handles|takes care of|will do|will handle|should do|gets)\s+(.+)$/i, owner: 1, thing: 2 },
  // "From now on give the milk to Rohan"
  { pattern: /^(?:from now on|from today)[,]?\s+(?:please\s+)?(?:give|assign)\s+(.+?)\s+to\s+(.+)$/i, owner: 2, thing: 1 },
  // "Rohan does the milk from now on"
  { pattern: /^(.+?)\s+(?:does|handles|takes care of|will do|will handle|should do)\s+(.+?)\s+(?:from now on|from today)$/i, owner: 1, thing: 2 },
  // "Give the milk to Rohan from now on"
  { pattern: /^(?:please\s+)?(?:give|assign)\s+(.+?)\s+to\s+(.+?)\s+(?:from now on|from today)$/i, owner: 2, thing: 1 },
];

/** The words that identify a thing, ignoring filler and a plural "s". */
export function keyWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 1 && !FILLER.has(word))
    .map((word) => (word.length > 3 && word.endsWith("s") ? word.slice(0, -1) : word));
}

/** The spoken owner and thing of a rule sentence, or null when the sentence is not a rule. */
export function parseRule(sentence: string): { readonly spokenOwner: string; readonly words: string } | null {
  const text = sentence.trim().replace(/[.!?]+$/, "");
  for (const { pattern, owner, thing } of PATTERNS) {
    const match = pattern.exec(text);
    if (match) {
      const words = keyWords(match[thing]).join(" ").slice(0, 40);
      return words.length > 0 ? { spokenOwner: match[owner], words } : null;
    }
  }
  return null;
}

/** Who a task title belongs to by rule: the newest rule whose words all appear in it. */
export function ownerByRule(title: string, rules: readonly AssignRule[]): string | null {
  const titleWords = new Set(keyWords(title));
  const matching = rules.filter((rule) => rule.words.split(" ").every((word) => titleWords.has(word)));
  matching.sort((a, b) => b.at - a.at);
  return matching[0]?.owner ?? null;
}

/** Combines two lists of rules: one rule per thing, the newest winning. */
export function mergeRules(first: readonly AssignRule[], second: readonly AssignRule[]): AssignRule[] {
  const byThing = new Map<string, AssignRule>();
  for (const rule of [...first, ...second]) {
    const existing = byThing.get(rule.words);
    if (existing === undefined || rule.at > existing.at) {
      byThing.set(rule.words, rule);
    }
  }
  return [...byThing.values()].sort((a, b) => a.words.localeCompare(b.words));
}
