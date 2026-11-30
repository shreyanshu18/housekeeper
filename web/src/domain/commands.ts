import type { Repeat, Task } from "./task";
import { memberFor } from "./owners";
import { parseRule } from "./rules";
import { resolveWhen } from "./when";

export type Command =
  | { readonly kind: "delete"; readonly task: Task }
  | { readonly kind: "done"; readonly task: Task }
  | { readonly kind: "assign"; readonly task: Task; readonly owner: string }
  /** "Move the milk to tomorrow", "make it 7pm": a new due time for a task. */
  | { readonly kind: "move"; readonly task: Task; readonly dueAt: number }
  /** "Make it monthly": how often a task comes back. */
  | { readonly kind: "repeat"; readonly task: Task; readonly repeat: Repeat }
  /** "From now on, Rohan does the milk": a family rule for later tasks. */
  | { readonly kind: "rule"; readonly words: string; readonly owner: string }
  /** "What's on Thursday?": open that day in the Week view. `at` is a time on that day. */
  | { readonly kind: "show"; readonly at: number }
  /** Looked like a command about a task, but the task or the person could not be found. */
  | { readonly kind: "unclear" }
  | { readonly kind: "none" };

/** What "this", "it" and "that one" can mean: the task on screen, or the one just saved. */
export interface CommandContext {
  readonly currentTaskId?: string | null;
  readonly recentTaskIds?: readonly string[];
  /** The time to read "tomorrow" and "7pm" against. Defaults to now. */
  readonly now?: Date;
}

const REFERENT = /^(?:this|that|it)(?:\s+(?:task|one|thing|item))?$/i;

const REPEAT_WORDS: Readonly<Record<string, Repeat>> = {
  daily: "daily",
  "every day": "daily",
  weekly: "weekly",
  "every week": "weekly",
  monthly: "monthly",
  "every month": "monthly",
};

function referredTask(open: readonly Task[], context: CommandContext): Task | undefined {
  const candidates = [context.currentTaskId, ...(context.recentTaskIds ?? [])];
  for (const id of candidates) {
    const task = id ? open.find((candidate) => candidate.id === id) : undefined;
    if (task) {
      return task;
    }
  }
  return undefined;
}

/** Words that carry no meaning when matching a spoken task name. */
const FILLER = new Set(["the", "a", "an", "task", "my", "to", "that", "this", "it", "please"]);

/** Splits a spoken or typed name for a task into searchable words. */
function words(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 0 && !FILLER.has(word));
}

/**
 * Finds the open task whose title shares the most words with the phrase. A task with
 * no matching word is never returned, so "buy eggs" does not match "Buy milk" by "buy".
 */
export function findTask(phrase: string, tasks: readonly Task[]): Task | undefined {
  const wanted = words(phrase);
  if (wanted.length === 0) {
    return undefined;
  }
  let best: { task: Task; score: number } | undefined;
  for (const task of tasks) {
    const titleWords = new Set(words(task.title));
    const score = wanted.filter((word) => titleWords.has(word)).length;
    if (score > 0 && (best === undefined || score > best.score)) {
      best = { task, score };
    }
  }
  return best?.task;
}

/** Resolves who a spoken name means: a family member, or the speaker for "me" / "myself". */
export function resolveOwner(spoken: string, members: readonly string[], me: string | null): string | null {
  const name = spoken
    .trim()
    .toLowerCase()
    .replace(/[.!?,]+$/, "")
    .replace(/['’]s$/, "");
  if (name === "me" || name === "myself" || name === "i") {
    return me;
  }
  return memberFor(name, members);
}

/**
 * Recognises a spoken command about existing tasks: "delete the milk task", "mark it
 * done", "give the milk to Mum", "move the milk to tomorrow", "make it 7pm", "make it
 * monthly". Anything else is treated as a new task by the caller.
 */
export function parseCommand(
  utterance: string,
  tasks: readonly Task[],
  members: readonly string[] = [],
  me: string | null = null,
  context: CommandContext = {},
): Command {
  const text = utterance.trim().replace(/[.!?]+$/, "");
  const open = tasks.filter((candidate) => candidate.doneAt === null);
  const target = (phrase: string): Task | undefined =>
    REFERENT.test(phrase.trim()) ? referredTask(open, context) : findTask(phrase, open);

  // Before "give X to Y": a rule says "from now on".
  const rule = parseRule(text);
  if (rule) {
    const owner = resolveOwner(rule.spokenOwner, members, me);
    return owner ? { kind: "rule", words: rule.words, owner } : { kind: "unclear" };
  }

  const remove = /^(?:please\s+)?(?:delete|remove|cancel)\s+(.+)$/i.exec(text);
  if (remove) {
    const task = target(remove[1]);
    return task ? { kind: "delete", task } : { kind: "none" };
  }

  const done = /^(?:please\s+)?(?:mark|tick)\s+(.+?)\s+(?:as\s+)?done$/i.exec(text);
  if (done) {
    const task = target(done[1]);
    return task ? { kind: "done", task } : { kind: "none" };
  }

  const assign = /^(?:please\s+)?(?:give|assign|hand|pass)\s+(.+?)\s+to\s+(.+)$/i.exec(text);
  if (assign) {
    const task = target(assign[1]);
    const owner = resolveOwner(assign[2], members, me);
    return task && owner ? { kind: "assign", task, owner } : { kind: "unclear" };
  }

  const repeat =
    /^(?:please\s+)?(?:make|set|repeat)\s+(.+?)\s+(?:repeat\s+)?(daily|weekly|monthly|every day|every week|every month)$/i.exec(text);
  if (repeat) {
    const task = target(repeat[1]);
    const how = REPEAT_WORDS[repeat[2].toLowerCase()];
    return task && how ? { kind: "repeat", task, repeat: how } : { kind: "unclear" };
  }

  const now = context.now ?? new Date();

  const show = /^(?:what'?s|what is|what do (?:i|we) have|show(?: me)?)\s+(?:on\s+|for\s+)?(today|tonight|tomorrow|sunday|monday|tuesday|wednesday|thursday|friday|saturday)$/i.exec(text);
  if (show) {
    const at = resolveWhen(show[1], now, null);
    if (at !== null) {
      return { kind: "show", at };
    }
  }

  const move =
    /^(?:please\s+)?(?:move|shift|push|reschedule|postpone|change)\s+(.+?)\s+(?:to|till|until)\s+(.+)$/i.exec(text) ??
    /^(?:please\s+)?(?:make|set)\s+(it|this|that|this one|that one|this task|that task)\s+(?:for\s+|at\s+|to\s+)?(.+)$/i.exec(text);
  if (move) {
    const task = target(move[1]);
    const dueAt = resolveWhen(move[2], now, task?.dueAt ?? null);
    // No day or time in it ("change the bulb to LED"): a new task, not a move.
    if (dueAt === null) {
      return { kind: "none" };
    }
    return task ? { kind: "move", task, dueAt } : { kind: "unclear" };
  }

  return { kind: "none" };
}
