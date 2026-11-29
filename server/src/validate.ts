import { REPEAT_VALUES, type Repeat, type SyncTask } from "./store.ts";

export const MAX_TASKS_PER_PUSH = 500;
export const MAX_TITLE_LENGTH = 300;
export const MAX_OWNER_LENGTH = 40;
export const MAX_ID_LENGTH = 64;

export class ValidationError extends Error {}

const ID_PATTERN = /^[A-Za-z0-9_-]+$/;

function fail(path: string, reason: string): never {
  throw new ValidationError(`${path} ${reason}`);
}

function requireString(value: unknown, path: string, max: number): string {
  if (typeof value !== "string") {
    fail(path, "must be a string");
  }
  if (value.length === 0 || value.length > max) {
    fail(path, `must be 1-${max} characters`);
  }
  return value;
}

function optionalString(value: unknown, path: string, max: number): string | null {
  if (value === null || value === undefined) {
    return null;
  }
  if (typeof value !== "string" || value.length > max) {
    fail(path, `must be null or a string up to ${max} characters`);
  }
  return value.length === 0 ? null : value;
}

function optionalTime(value: unknown, path: string): number | null {
  if (value === null || value === undefined) {
    return null;
  }
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) {
    fail(path, "must be null or a non-negative integer time");
  }
  return value;
}

function requireTime(value: unknown, path: string): number {
  const time = optionalTime(value, path);
  if (time === null) {
    fail(path, "is required");
  }
  return time;
}

/** Validates a single task from a push request. Throws ValidationError on bad input. */
export function parseTask(value: unknown, index: number): SyncTask {
  const path = `tasks[${index}]`;
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    fail(path, "must be an object");
  }
  const raw = value as Record<string, unknown>;

  const id = requireString(raw.id, `${path}.id`, MAX_ID_LENGTH);
  if (!ID_PATTERN.test(id)) {
    fail(`${path}.id`, "may only contain letters, digits, '-' and '_'");
  }

  return {
    id,
    title: requireString(raw.title, `${path}.title`, MAX_TITLE_LENGTH),
    owner: optionalString(raw.owner, `${path}.owner`, MAX_OWNER_LENGTH),
    dueAt: optionalTime(raw.dueAt, `${path}.dueAt`),
    doneAt: optionalTime(raw.doneAt, `${path}.doneAt`),
    updatedAt: requireTime(raw.updatedAt, `${path}.updatedAt`),
    deletedAt: optionalTime(raw.deletedAt, `${path}.deletedAt`),
    repeat: optionalRepeat(raw.repeat, `${path}.repeat`),
  };
}

/** Clients that predate repeats omit the field; it then means "does not repeat". */
function optionalRepeat(value: unknown, path: string): Repeat {
  if (value === undefined || value === null) {
    return "none";
  }
  if (typeof value !== "string" || !(REPEAT_VALUES as readonly string[]).includes(value)) {
    fail(path, `must be one of ${REPEAT_VALUES.join(", ")}`);
  }
  return value as Repeat;
}

/** Validates a push body of the form { tasks: [...] }. */
export function parsePushBody(body: unknown): SyncTask[] {
  if (typeof body !== "object" || body === null || !Array.isArray((body as { tasks?: unknown }).tasks)) {
    fail("body", "must be an object with a tasks array");
  }
  const tasks = (body as { tasks: unknown[] }).tasks;
  if (tasks.length > MAX_TASKS_PER_PUSH) {
    fail("tasks", `may contain at most ${MAX_TASKS_PER_PUSH} items`);
  }
  return tasks.map((task, index) => parseTask(task, index));
}

export const USERNAME_PATTERN = /^[a-z0-9_]{3,20}$/;
export const MIN_PASSWORD_LENGTH = 6;
export const MAX_PASSWORD_LENGTH = 128;

export interface Credentials {
  readonly username: string;
  readonly password: string;
}

/**
 * Validates sign-up and sign-in input. Usernames are lower-cased so "Papa" and
 * "papa" are the same account. Any name works; no email is needed.
 */
export function parseCredentials(body: unknown, checkStrength: boolean): Credentials {
  if (typeof body !== "object" || body === null) {
    fail("body", "must be an object with username and password");
  }
  const raw = body as Record<string, unknown>;
  const username = typeof raw.username === "string" ? raw.username.trim().toLowerCase() : "";
  const password = typeof raw.password === "string" ? raw.password : "";

  if (checkStrength && !USERNAME_PATTERN.test(username)) {
    fail("username", "must be 3-20 letters, numbers or underscores");
  }
  if (password.length === 0) {
    fail("password", "is required");
  }
  if (checkStrength && (password.length < MIN_PASSWORD_LENGTH || password.length > MAX_PASSWORD_LENGTH)) {
    fail("password", `must be ${MIN_PASSWORD_LENGTH}-${MAX_PASSWORD_LENGTH} characters`);
  }
  return { username, password };
}

/** Parses the `since` and `limit` query parameters for a pull. */
export function parsePullQuery(since: string | null, limit: string | null): { since: number; limit: number } {
  const sinceValue = since === null ? 0 : Number(since);
  if (!Number.isSafeInteger(sinceValue) || sinceValue < 0) {
    fail("since", "must be a non-negative integer");
  }
  const limitValue = limit === null ? 500 : Number(limit);
  if (!Number.isSafeInteger(limitValue) || limitValue < 1 || limitValue > 500) {
    fail("limit", "must be an integer from 1 to 500");
  }
  return { since: sinceValue, limit: limitValue };
}
