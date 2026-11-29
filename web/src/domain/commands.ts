import type { Task } from "./task";

export type Command =
  | { readonly kind: "delete"; readonly task: Task }
  | { readonly kind: "done"; readonly task: Task }
  | { readonly kind: "none" };

/** Splits a spoken or typed name for a task into searchable words. */
function words(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 0 && !["the", "a", "an", "task", "my", "to"].includes(word));
}

/** Finds the open task whose title shares the most words with the phrase. */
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

/**
 * Recognises a spoken command about an existing task: "delete the milk task",
 * "mark the milk done". Anything else is treated as a new task by the caller.
 */
export function parseCommand(utterance: string, tasks: readonly Task[]): Command {
  const text = utterance.trim();
  const remove = /^(?:please\s+)?(?:delete|remove|cancel)\s+(.+)$/i.exec(text);
  if (remove) {
    const task = findTask(remove[1], tasks.filter((candidate) => candidate.doneAt === null));
    return task ? { kind: "delete", task } : { kind: "none" };
  }
  const done = /^(?:please\s+)?(?:mark|tick)\s+(.+?)\s+(?:as\s+)?done$/i.exec(text);
  if (done) {
    const task = findTask(done[1], tasks.filter((candidate) => candidate.doneAt === null));
    return task ? { kind: "done", task } : { kind: "none" };
  }
  return { kind: "none" };
}
