import type { Task } from "./task";

/**
 * Days on the board. A day is a local calendar date written as "YYYY-MM-DD", which sorts
 * and compares as plain text. Everything here is pure, so it is tested without a clock.
 */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function dayKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

/** Moves a day by a number of days, across months and years. */
export function addDays(key: string, delta: number): string {
  const [year, month, day] = key.split("-").map(Number);
  return dayKey(new Date(year, month - 1, day + delta));
}

/** "Today", "Yesterday", "Tomorrow", or a short date such as "Mon 30 Nov". */
export function dayLabel(key: string, now: Date): string {
  const today = dayKey(now);
  if (key === today) {
    return "Today";
  }
  if (key === addDays(today, -1)) {
    return "Yesterday";
  }
  if (key === addDays(today, 1)) {
    return "Tomorrow";
  }
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return `${WEEKDAYS[date.getDay()]} ${day} ${MONTHS[month - 1]}`;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** The seven days, Monday to Sunday, of the week that holds `key`. */
export function weekDays(key: string): string[] {
  const [year, month, day] = key.split("-").map(Number);
  const offset = (new Date(year, month - 1, day).getDay() + 6) % 7;
  const monday = addDays(key, -offset);
  return Array.from({ length: 7 }, (_, index) => addDays(monday, index));
}

/** "December 2026", or "November – December 2026" for a week across two months. */
export function monthLabel(keys: readonly string[]): string {
  const parts = (key: string) => {
    const [year, month] = key.split("-").map(Number);
    return { year, month: MONTH_NAMES[month - 1] };
  };
  const first = parts(keys[0]);
  const last = parts(keys[keys.length - 1]);
  if (first.year !== last.year) {
    return `${first.month} ${first.year} – ${last.month} ${last.year}`;
  }
  if (first.month !== last.month) {
    return `${first.month} – ${last.month} ${last.year}`;
  }
  return `${last.month} ${last.year}`;
}

/**
 * The first time one person has two or more open things at the same moment, as the
 * Week view flags it ("Papa has two things at 4:00 PM"). Tasks are in the order given.
 */
export function firstClash(tasks: readonly Task[]): { readonly owner: string; readonly dueAt: number; readonly tasks: readonly Task[] } | null {
  const groups = new Map<string, Task[]>();
  for (const task of tasks) {
    if (task.doneAt !== null || task.owner === null || task.dueAt === null) {
      continue;
    }
    const key = `${task.owner}|${task.dueAt}`;
    groups.set(key, [...(groups.get(key) ?? []), task]);
  }
  let first: Task[] | null = null;
  for (const group of groups.values()) {
    if (group.length >= 2 && (first === null || (group[0].dueAt ?? 0) < (first[0].dueAt ?? 0))) {
      first = group;
    }
  }
  if (first === null) {
    return null;
  }
  return { owner: first[0].owner ?? "", dueAt: first[0].dueAt ?? 0, tasks: first };
}

/**
 * The tasks on a day. A task with a time shows on its day. A task with no time shows
 * on today. Open tasks from earlier days stay on today until they are done.
 */
export function tasksForDay(tasks: readonly Task[], key: string, now: Date): Task[] {
  const today = dayKey(now);
  return tasks.filter((task) => {
    if (task.dueAt === null) {
      return key === today;
    }
    const due = dayKey(new Date(task.dueAt));
    if (due === key) {
      return true;
    }
    return key === today && task.doneAt === null && due < today;
  });
}
