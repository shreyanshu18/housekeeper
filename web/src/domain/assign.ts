import { dayKey, tasksForDay } from "./day";
import type { Task } from "./task";

/** Open tasks that nobody has been given yet, newest first. */
export function unassignedOpen(tasks: readonly Task[]): Task[] {
  return tasks
    .filter((task) => task.doneAt === null && task.owner === null)
    .sort((a, b) => b.createdAt - a.createdAt);
}

/** Open tasks each member has. */
export function openCounts(tasks: readonly Task[], members: readonly string[]): Map<string, number> {
  const counts = new Map(members.map((name) => [name, 0]));
  for (const task of tasks) {
    if (task.doneAt === null && task.owner !== null && counts.has(task.owner)) {
      counts.set(task.owner, (counts.get(task.owner) ?? 0) + 1);
    }
  }
  return counts;
}

const COMMON_WORDS = new Set(["the", "a", "an", "to", "for", "of", "and", "my", "our", "at", "in", "on", "with"]);

function meaningfulWords(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((word) => word.length >= 3 && !COMMON_WORDS.has(word)),
  );
}

/**
 * Who usually does a task like this one, by the design's rule "who usually does it":
 * the owner of the earlier task whose title shares the most words with it. Ties go to
 * the most recent. Returns null when nothing like it has an owner yet.
 */
export function usualOwner(title: string, tasks: readonly Task[], excludeId?: string): string | null {
  const wanted = meaningfulWords(title);
  if (wanted.size === 0) {
    return null;
  }
  let best: { owner: string; score: number; createdAt: number } | null = null;
  for (const task of tasks) {
    if (task.id === excludeId || task.owner === null) {
      continue;
    }
    const titleWords = meaningfulWords(task.title);
    const score = [...wanted].filter((word) => titleWords.has(word)).length;
    if (score === 0) {
      continue;
    }
    if (best === null || score > best.score || (score === best.score && task.createdAt > best.createdAt)) {
      best = { owner: task.owner, score, createdAt: task.createdAt };
    }
  }
  return best?.owner ?? null;
}

/**
 * Who should take a task, by the design's rule: the person with the lightest load.
 * Ties go to whoever is listed first. Returns null when there are no members.
 */
export function leastBusyMember(tasks: readonly Task[], members: readonly string[]): string | null {
  if (members.length === 0) {
    return null;
  }
  const counts = openCounts(tasks, members);
  let best = members[0];
  for (const name of members) {
    if ((counts.get(name) ?? 0) < (counts.get(best) ?? 0)) {
      best = name;
    }
  }
  return best;
}

/**
 * "Who has the least today": the one person with fewer open things than everyone else on
 * the task's day. Returns null on a tie, when the app cannot tell and should ask.
 */
export function clearlyLightest(
  tasks: readonly Task[],
  members: readonly string[],
  now: Date,
  dueAt: number | null,
): string | null {
  if (members.length < 2) {
    return null;
  }
  const day = dayKey(dueAt === null ? now : new Date(dueAt));
  const counts = openCounts(tasksForDay(tasks, day, now), members);
  const sorted = [...members].sort((a, b) => (counts.get(a) ?? 0) - (counts.get(b) ?? 0));
  return (counts.get(sorted[0]) ?? 0) < (counts.get(sorted[1]) ?? 0) ? sorted[0] : null;
}
