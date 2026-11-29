import type { Task } from "./task";

export type Command =
  | { readonly kind: "delete"; readonly task: Task }
  | { readonly kind: "done"; readonly task: Task }
  | { readonly kind: "assign"; readonly task: Task; readonly owner: string }
  | { readonly kind: "none" };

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
  const name = spoken.trim().toLowerCase().replace(/[.!?]+$/, "");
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
    const owner = resolveOwner(assign[2], members, me);
    const task = findTask(assign[1], open);
    return task && owner ? { kind: "assign", task, owner } : { kind: "none" };
  }

  return { kind: "none" };
}
