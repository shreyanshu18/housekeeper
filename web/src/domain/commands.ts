import type { Task } from "./task";

export type Command =
  | { readonly kind: "delete"; readonly task: Task }
  | { readonly kind: "done"; readonly task: Task }
  | { readonly kind: "assign"; readonly task: Task; readonly owner: string }
  /** Looked like a command about a task, but the task or the person could not be found. */
  | { readonly kind: "unclear" }
  | { readonly kind: "none" };

/** What "this", "it" and "that one" can mean: the task on screen, or the one just saved. */
export interface CommandContext {
  readonly currentTaskId?: string | null;
  readonly recentTaskIds?: readonly string[];
}

const REFERENT = /^(?:this|that|it)(?:\s+(?:task|one|thing|item))?$/i;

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
  return members.find((member) => member.toLowerCase() === name) ?? null;
}

/**
 * Recognises a spoken command about existing tasks: "delete the milk task", "mark the
 * milk done", "give the milk to Mum", "assign the milk to me". Anything else is treated
 * as a new task by the caller.
 */
export function parseCommand(
  utterance: string,
  tasks: readonly Task[],
  members: readonly string[] = [],
  me: string | null = null,
  context: CommandContext = {},
): Command {
  const text = utterance.trim();
  const open = tasks.filter((candidate) => candidate.doneAt === null);

  const remove = /^(?:please\s+)?(?:delete|remove|cancel)\s+(.+)$/i.exec(text);
  if (remove) {
    const task = findTask(remove[1], open);
    return task ? { kind: "delete", task } : { kind: "none" };
  }

  const done = /^(?:please\s+)?(?:mark|tick)\s+(.+?)\s+(?:as\s+)?done$/i.exec(text);
  if (done) {
    const task = findTask(done[1], open);
    return task ? { kind: "done", task } : { kind: "none" };
  }

  const assign = /^(?:please\s+)?(?:give|assign|hand|pass)\s+(.+?)\s+to\s+(.+)$/i.exec(text);
  if (assign) {
    const phrase = assign[1].trim();
    const task = REFERENT.test(phrase) ? referredTask(open, context) : findTask(phrase, open);
    const owner = resolveOwner(assign[2], members, me);
    return task && owner ? { kind: "assign", task, owner } : { kind: "unclear" };
  }

  return { kind: "none" };
}
