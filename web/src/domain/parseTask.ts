/**
 * Turns a spoken or typed sentence such as "Buy milk for Papa tomorrow at 7pm"
 * into a structured task. Pure and deterministic: the caller supplies the
 * current time and the names it already knows, so the result is testable.
 *
 * Only English phrasing is understood for now. Anything that cannot be
 * parsed into a non-empty title returns null.
 */

import { spokenForms } from "./owners";

export interface ParsedTask {
  readonly title: string;
  readonly owner: string | null;
  readonly dueAt: number | null;
}

export interface ParseOptions {
  readonly now: Date;
  /** Names the household already uses, e.g. earlier task owners. */
  readonly knownNames?: readonly string[];
  /** The person speaking, so "remind me to" and "for me" assign the task to them. */
  readonly me?: string | null;
}

/** "remind me to", "for me", "to me", "myself": the speaker is the owner. */
const SELF_PATTERNS: readonly RegExp[] = [
  /^\s*(?:please\s+)?(?:remind|tell|ask)\s+me\s+to\s+/i,
  /\b(?:for|to)\s+(?:me|myself)\b/i,
];

const DEFAULT_HOUR_WHEN_ONLY_DAY = 9;

const WEEKDAYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
] as const;

const PART_OF_DAY_HOUR: Readonly<Record<string, number>> = {
  morning: 9,
  afternoon: 14,
  evening: 19,
  night: 21,
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Removes the first match of `pattern` from `text`, returning the match if any. */
function take(
  text: string,
  pattern: RegExp,
): { rest: string; match: RegExpExecArray | null } {
  const match = pattern.exec(text);
  if (!match) {
    return { rest: text, match: null };
  }
  const rest = text.slice(0, match.index) + " " + text.slice(match.index + match[0].length);
  return { rest, match };
}

interface DayChoice {
  /** Days from today: 0 = today, 1 = tomorrow, and so on. */
  readonly offsetDays: number;
  /** True when the sentence named a day explicitly. */
  readonly explicit: boolean;
}

function dayFromWord(word: string, today: number): DayChoice | null {
  const lower = word.toLowerCase();
  if (lower === "today" || lower === "tonight") {
    return { offsetDays: 0, explicit: true };
  }
  if (lower === "tomorrow") {
    return { offsetDays: 1, explicit: true };
  }
  const weekday = WEEKDAYS.indexOf(lower as (typeof WEEKDAYS)[number]);
  if (weekday === -1) {
    return null;
  }
  // The next occurrence of that weekday. Naming today's weekday means next week.
  const delta = (weekday - today + 7) % 7;
  return { offsetDays: delta === 0 ? 7 : delta, explicit: true };
}

/**
 * Converts a clock reading to 24-hour time. A bare hour is read as an
 * evening time for 1-8 (so "at 7" means 7pm) and as a morning time for 9-11.
 */
function resolveHour(hour: number, meridiem: string | undefined): number | null {
  if (hour < 0 || hour > 23) {
    return null;
  }
  if (meridiem) {
    if (hour < 1 || hour > 12) {
      return null;
    }
    const isPm = meridiem.toLowerCase().startsWith("p");
    if (hour === 12) {
      return isPm ? 12 : 0;
    }
    return isPm ? hour + 12 : hour;
  }
  if (hour >= 1 && hour <= 8) {
    return hour + 12;
  }
  return hour;
}

function parseClock(text: string): { hour: number; minute: number; rest: string } | null {
  // "7pm", "7:30 pm", "7 p.m."
  const meridiem = take(text, /\b(\d{1,2})(?::(\d{2}))?\s*([ap])\.?m\.?(?=\W|$)/i);
  if (meridiem.match) {
    const hour = resolveHour(Number(meridiem.match[1]), meridiem.match[3]);
    if (hour !== null) {
      return {
        hour,
        minute: Number(meridiem.match[2] ?? 0),
        rest: meridiem.rest,
      };
    }
  }

  // "at 7", "at 7:30"
  const atTime = take(text, /\bat\s+(\d{1,2})(?::(\d{2}))?(?=\W|$)/i);
  if (atTime.match) {
    const hour = resolveHour(Number(atTime.match[1]), undefined);
    if (hour !== null) {
      return { hour, minute: Number(atTime.match[2] ?? 0), rest: atTime.rest };
    }
  }

  // "19:30"
  const twentyFourHour = take(text, /\b(\d{1,2}):(\d{2})(?=\W|$)/);
  if (twentyFourHour.match) {
    const hour = resolveHour(Number(twentyFourHour.match[1]), undefined);
    if (hour !== null) {
      return {
        hour,
        minute: Number(twentyFourHour.match[2]),
        rest: twentyFourHour.rest,
      };
    }
  }

  return null;
}

function cleanTitle(raw: string): string {
  let title = raw
    .replace(/^\s*(please\s+)?(remind me to|remember to|i need to|need to|add|todo:?)(\s+|$)/i, "")
    .replace(/\s+/g, " ")
    .trim();
  // Drop prepositions left dangling after removing a date or name.
  // "Water the plants on [Wednesday] at [6pm]" leaves "on at": drop every one.
  title = title.replace(/(?:\s+(?:on|by|at|for|to|the|this|next|in))+$/i, "").trim();
  title = title.replace(/[.,;:!]+$/, "").trim();
  if (title.length === 0) {
    return "";
  }
  return title.charAt(0).toUpperCase() + title.slice(1);
}

/**
 * Parses one sentence into a task. Returns null when no title can be found.
 */
export function parseTask(input: string, options: ParseOptions): ParsedTask | null {
  const { now } = options;
  const knownNames = [...(options.knownNames ?? [])]
    .filter((name) => name.trim().length > 0)
    .sort((a, b) => b.length - a.length);

  let text = input.replace(/\s+/g, " ").trim();
  if (text.length === 0) {
    return null;
  }

  // The speaker, when they say so: "remind me to", "for me", "myself".
  let owner: string | null = null;
  if (options.me) {
    for (const pattern of SELF_PATTERNS) {
      const found = take(text, pattern);
      if (found.match) {
        owner = options.me;
        text = found.rest;
        break;
      }
    }
  }

  // Owner, only for names the household already uses, or an everyday word for them
  // ("dad" for Papa). "Remind Papa to pay the bill" assigns Papa and drops "Remind Papa
  // to"; "for Papa" and "to Mum" also assign.
  search: for (const name of knownNames) {
    if (owner !== null) {
      break;
    }
    for (const form of spokenForms(name)) {
      const named = take(
        text,
        new RegExp(`^\\s*(?:please\\s+)?(?:remind|tell|ask|give)\\s+(?:my\\s+)?${escapeRegExp(form)}\\s+to\\s+`, "i"),
      );
      if (named.match) {
        owner = name;
        text = named.rest;
        break search;
      }
      const found = take(text, new RegExp(`\\b(?:for|to)\\s+(?:my\\s+)?${escapeRegExp(form)}\\b`, "i"));
      if (found.match) {
        owner = name;
        text = found.rest;
        break search;
      }
    }
  }

  // Day: today, tonight, tomorrow, or a weekday name.
  let day: DayChoice | null = null;
  const dayMatch = take(
    text,
    /\b(today|tonight|tomorrow|sunday|monday|tuesday|wednesday|thursday|friday|saturday)\b/i,
  );
  if (dayMatch.match) {
    day = dayFromWord(dayMatch.match[1], now.getDay());
    text = dayMatch.rest;
  }

  // Time: an explicit clock time first, then "morning", "evening" and so on.
  let clock = parseClock(text);
  if (clock) {
    text = clock.rest;
  } else {
    const part = take(text, /\b(morning|afternoon|evening|night)\b/i);
    if (part.match) {
      const hour = PART_OF_DAY_HOUR[part.match[1].toLowerCase()];
      clock = { hour, minute: 0, rest: part.rest };
      text = part.rest;
    }
  }

  const title = cleanTitle(text);
  if (title.length === 0) {
    return null;
  }

  let dueAt: number | null = null;
  if (day || clock) {
    const offsetDays = day?.offsetDays ?? 0;
    const hour = clock?.hour ?? DEFAULT_HOUR_WHEN_ONLY_DAY;
    const minute = clock?.minute ?? 0;
    let due = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offsetDays, hour, minute);
    // A bare time that has already passed today means tomorrow.
    if (!day?.explicit && clock && due.getTime() <= now.getTime()) {
      due = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, hour, minute);
    }
    dueAt = due.getTime();
  }

  return { title, owner, dueAt };
}
