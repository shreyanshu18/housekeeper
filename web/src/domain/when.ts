import { parseTask } from "./parseTask";

/**
 * The new time for a task that is being moved by voice ("move it to tomorrow", "make it
 * 7pm"). Saying only a day keeps the task's time; saying only a time keeps its day.
 * Returns null when the phrase holds no day or time.
 */

const DAY_WORDS = /\b(?:today|tonight|tomorrow|sunday|monday|tuesday|wednesday|thursday|friday|saturday)\b/i;
const TIME_WORDS = /\b\d{1,2}(?::\d{2})?\s*(?:am|pm)\b|\bat\s+\d{1,2}(?::\d{2})?\b|\b\d{1,2}:\d{2}\b|\b(?:morning|afternoon|evening|night)\b/i;

export function resolveWhen(phrase: string, now: Date, current: number | null): number | null {
  let text = phrase.trim().replace(/[.!?]+$/, "");
  // "make it 7" means 7 o'clock.
  if (/^\d{1,2}(?::\d{2})?$/.test(text)) {
    text = `at ${text}`;
  }
  const hasDay = DAY_WORDS.test(text);
  const hasTime = TIME_WORDS.test(text);
  if (!hasDay && !hasTime) {
    return null;
  }
  const parsed = parseTask(`task ${text}`, { now });
  if (parsed === null || parsed.dueAt === null) {
    return null;
  }
  if (current === null || (hasDay && hasTime)) {
    return parsed.dueAt;
  }
  const next = new Date(parsed.dueAt);
  const was = new Date(current);
  if (hasDay) {
    return new Date(next.getFullYear(), next.getMonth(), next.getDate(), was.getHours(), was.getMinutes()).getTime();
  }
  return new Date(was.getFullYear(), was.getMonth(), was.getDate(), next.getHours(), next.getMinutes()).getTime();
}
