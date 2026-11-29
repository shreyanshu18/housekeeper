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
