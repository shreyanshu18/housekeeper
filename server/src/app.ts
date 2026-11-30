import { randomBytes } from "node:crypto";
import type { IncomingMessage, RequestListener, ServerResponse } from "node:http";
import { hashPassword, timingDecoyHash, verifyPassword } from "./passwords.ts";
import { hashKey, type SyncStore } from "./store.ts";
import { parseCredentials, parsePullQuery, parsePushBody, ValidationError } from "./validate.ts";

/**
 * Keys are 25 characters from a 32-symbol alphabet with no look-alike pairs
 * (no 0/O, 1/I). 25 × 5 bits = 125 bits of randomness.
 */
export const KEY_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const KEY_LENGTH = 25;
const KEY_PATTERN = new RegExp(`^[${KEY_ALPHABET}]{${KEY_LENGTH}}$`);
const MAX_BODY_BYTES = 512 * 1024;

export function generateKey(): string {
  // 32 divides 256 evenly, so masking with 31 gives an unbiased symbol.
  const bytes = randomBytes(KEY_LENGTH);
  let raw = "";
  for (const byte of bytes) {
    raw += KEY_ALPHABET[byte & 31];
  }
  return raw.match(/.{1,5}/g)!.join("-");
}

/** Accepts keys typed with or without dashes, in any case. Returns null if malformed. */
export function normalizeKey(input: string): string | null {
  const key = input.toUpperCase().replace(/[\s-]/g, "");
  return KEY_PATTERN.test(key) ? key : null;
}

/** Fixed-window limiter keyed by client address. */
export class RateLimiter {
  private readonly windows = new Map<string, { start: number; count: number }>();
  private readonly limit: number;
  private readonly windowMs: number;
  private readonly now: () => number;

  constructor(limit: number, windowMs: number, now: () => number) {
    this.limit = limit;
    this.windowMs = windowMs;
    this.now = now;
  }

  allow(key: string): boolean {
    const current = this.now();
    const window = this.windows.get(key);
    if (window === undefined || current - window.start >= this.windowMs) {
      this.windows.set(key, { start: current, count: 1 });
      return true;
    }
    window.count += 1;
    return window.count <= this.limit;
  }
}

export interface AppOptions {
  readonly store: SyncStore;
  readonly now?: () => number;
  /** Families and accounts created per client address per hour. */
  readonly createsPerHour?: number;
  /** Sign-in attempts per client address per minute. */
  readonly signInsPerMinute?: number;
  /** All requests allowed per client address per minute. */
  readonly requestsPerMinute?: number;
  /** Read the client address from proxy headers. Enable only behind a trusted proxy. */
  readonly trustProxy?: boolean;
  /** Origin allowed to call the API from a browser, for example https://housekeeper.vercel.app. Defaults to any. */
  readonly allowedOrigin?: string;
}

/** Links last two weeks, then stop working. */
const INVITE_LIFETIME_MS = 14 * 24 * 60 * 60 * 1000;

function parseInvite(body: unknown): { taskId: string; recipient: string } {
  const raw = (body ?? {}) as { taskId?: unknown; recipient?: unknown };
  if (typeof raw.taskId !== "string" || raw.taskId.length === 0 || raw.taskId.length > 64) {
    throw new ValidationError("taskId must be a task id");
  }
  if (typeof raw.recipient !== "string" || raw.recipient.trim().length === 0 || raw.recipient.trim().length > 40) {
    throw new ValidationError("recipient must be a name of up to 40 characters");
  }
  return { taskId: raw.taskId, recipient: raw.recipient.trim() };
}

const MAX_MEMBERS = 40;
const MAX_MEMBER_NAME = 24;

/** One family member's name: trimmed, 1 to 24 characters, no control characters. */
function cleanMemberName(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }
  const name = value.replace(/\s+/g, " ").trim();
  // eslint-disable-next-line no-control-regex
  if (name.length === 0 || name.length > MAX_MEMBER_NAME || /[\u0000-\u001f\u007f]/.test(name)) {
    return null;
  }
  return name;
}

/** The optional name on a family invitation. Absent is fine; present must be a valid name. */
function parseMemberName(body: { name?: unknown } | null): string | null {
  if (body === null || body.name === undefined || body.name === null) {
    return null;
  }
  const name = cleanMemberName(body.name);
  if (name === null) {
    throw new ValidationError(`name must be 1 to ${MAX_MEMBER_NAME} characters`);
  }
  return name;
}

/** The whole member list for PUT /v1/members, with repeats (any case) removed. */
function parseMembers(body: unknown): string[] {
  const raw = (body ?? {}) as { members?: unknown };
  if (!Array.isArray(raw.members) || raw.members.length > MAX_MEMBERS) {
    throw new ValidationError(`members must be a list of up to ${MAX_MEMBERS} names`);
  }
  const members: string[] = [];
  for (const value of raw.members) {
    const name = cleanMemberName(value);
    if (name === null) {
      throw new ValidationError(`each member name must be 1 to ${MAX_MEMBER_NAME} characters`);
    }
    if (!members.some((existing) => existing.toLowerCase() === name.toLowerCase())) {
      members.push(name);
    }
  }
  return members;
}

const MAX_RULES = 60;

/** Optional family rules on PUT /v1/members. Null when the phone sent none. */
function parseRules(body: unknown): Array<{ words: string; owner: string; at: number }> | null {
  const raw = (body ?? {}) as { rules?: unknown };
  if (raw.rules === undefined) {
    return null;
  }
  if (!Array.isArray(raw.rules) || raw.rules.length > MAX_RULES) {
    throw new ValidationError(`rules must be a list of up to ${MAX_RULES}`);
  }
  return raw.rules.map((value) => {
    const rule = (value ?? {}) as { words?: unknown; owner?: unknown; at?: unknown };
    const owner = cleanMemberName(rule.owner);
    if (typeof rule.words !== "string" || rule.words.length === 0 || rule.words.length > 40 || owner === null || typeof rule.at !== "number" || !Number.isFinite(rule.at)) {
      throw new ValidationError("each rule needs words, an owner and a time");
    }
    return { words: rule.words, owner, at: rule.at };
  });
}

/** What a receiver may see. It never includes anything else about the account. */
function inviteView(
  invite: { title: string; owner: string | null; dueAt: number | null; doneAt: number | null; recipient: string; expiresAt: number },
  at: number,
) {
  const status = invite.doneAt !== null ? "done" : at >= invite.expiresAt ? "expired" : "open";
  return {
    title: invite.title,
    owner: invite.owner,
    recipient: invite.recipient,
    dueAt: invite.dueAt,
    status,
    expiresAt: invite.expiresAt,
  };
}

class HttpError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function send(res: ServerResponse, status: number, body: unknown): void {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(payload),
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  });
  res.end(payload);
}

async function readJson(req: IncomingMessage): Promise<unknown> {
  const declared = Number(req.headers["content-length"] ?? 0);
  if (declared > MAX_BODY_BYTES) {
    throw new HttpError(413, "Request body is too large");
  }
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    total += (chunk as Buffer).length;
    if (total > MAX_BODY_BYTES) {
      throw new HttpError(413, "Request body is too large");
    }
    chunks.push(chunk as Buffer);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new HttpError(400, "Body must be valid JSON");
  }
}

function headerValue(value: string | string[] | undefined): string | null {
  const first = Array.isArray(value) ? value[0] : value;
  const trimmed = first?.trim();
  return trimmed ? trimmed : null;
}

/**
 * The address used for rate limiting. Behind a proxy the socket address is the
 * proxy itself, so `trustProxy` reads the real client from the proxy's headers.
 * Only enable it when a trusted proxy overwrites these headers, or clients can
 * spoof them and evade the limits.
 */
function clientAddress(req: IncomingMessage, trustProxy: boolean): string {
  if (trustProxy) {
    const flyClient = headerValue(req.headers["fly-client-ip"]);
    if (flyClient !== null) {
      return flyClient;
    }
    const forwarded = headerValue(req.headers["x-forwarded-for"]);
    if (forwarded !== null) {
      return forwarded.split(",")[0].trim();
    }
  }
  return req.socket.remoteAddress ?? "unknown";
}

/** Creates the request handler. It has no global state apart from the store and limiters. */
export function createApp(options: AppOptions): RequestListener {
  const { store } = options;
  const now = options.now ?? Date.now;
  const trustProxy = options.trustProxy ?? false;
  // Defaults are generous enough for many people sharing one network address (for example at an event).
  const createLimiter = new RateLimiter(options.createsPerHour ?? 40, 60 * 60 * 1000, now);
  const signInLimiter = new RateLimiter(options.signInsPerMinute ?? 60, 60 * 1000, now);
  const allowedOrigin = options.allowedOrigin ?? "*";
  const requestLimiter = new RateLimiter(options.requestsPerMinute ?? 600, 60 * 1000, now);

  /** Issues a new access key for a household and returns the plain key once. */
  function issueKey(householdId: string, account: string | null): string {
    const key = generateKey();
    store.addAccessKey(hashKey(key.replace(/-/g, "")), householdId, now(), account);
    return key;
  }

  function authenticate(req: IncomingMessage): { householdId: string; keyHash: string } {
    const header = req.headers.authorization ?? "";
    const match = /^Bearer\s+(.+)$/i.exec(header.trim());
    const key = match ? normalizeKey(match[1]) : null;
    if (key === null) {
      throw new HttpError(401, "Missing or invalid key");
    }
    const keyHash = hashKey(key);
    const householdId = store.householdForKey(keyHash);
    if (householdId === null) {
      throw new HttpError(401, "Unknown or signed-out key");
    }
    return { householdId, keyHash };
  }

  async function route(req: IncomingMessage, res: ServerResponse): Promise<void> {
    const url = new URL(req.url ?? "/", "http://localhost");
    const method = req.method ?? "GET";
    const address = clientAddress(req, trustProxy);

    if (url.pathname === "/v1/healthz") {
      if (method !== "GET") {
        throw new HttpError(405, "Method not allowed");
      }
      send(res, 200, { ok: true });
      return;
    }

    // Start a family space without an account. Returns its first key.
    if (url.pathname === "/v1/households") {
      if (method !== "POST") {
        throw new HttpError(405, "Method not allowed");
      }
      if (!createLimiter.allow(address)) {
        throw new HttpError(429, "Too many families created from this address. Try later.");
      }
      const householdId = randomBytes(16).toString("hex");
      const key = generateKey();
      store.createHousehold(householdId, hashKey(key.replace(/-/g, "")), now());
      send(res, 201, { key });
      return;
    }

    // Create a username and password. The account owns a new family space.
    if (url.pathname === "/v1/accounts") {
      if (method !== "POST") {
        throw new HttpError(405, "Method not allowed");
      }
      if (!createLimiter.allow(address)) {
        throw new HttpError(429, "Too many accounts created from this address. Try later.");
      }
      const { username, password } = parseCredentials(await readJson(req), true);
      // Hash first, then check and insert with no await in between, so two sign-ups
      // for the same name cannot both succeed.
      const passwordHash = await hashPassword(password);
      if (store.findAccount(username) !== null) {
        throw new HttpError(409, "That username is taken. Try another one.");
      }
      const householdId = randomBytes(16).toString("hex");
      const key = generateKey();
      store.createHousehold(householdId, hashKey(key.replace(/-/g, "")), now(), username);
      store.createAccount(username, passwordHash, householdId, now());
      send(res, 201, { key, username });
      return;
    }

    // Sign in on another device. Each sign-in gets its own key for the same family space.
    if (url.pathname === "/v1/sessions") {
      if (method !== "POST") {
        throw new HttpError(405, "Method not allowed");
      }
      if (!signInLimiter.allow(address)) {
        throw new HttpError(429, "Too many sign-in attempts. Wait a minute and try again.");
      }
      const { username, password } = parseCredentials(await readJson(req), false);
      const account = store.findAccount(username);
      // Always run one hash check so response timing does not reveal which usernames exist.
      const storedHash = account?.passwordHash ?? (await timingDecoyHash());
      const passwordOk = await verifyPassword(password, storedHash);
      if (account === null || !passwordOk) {
        throw new HttpError(401, "Wrong username or password");
      }
      const key = issueKey(account.householdId, username);
      send(res, 200, { key, username });
      return;
    }

    if (url.pathname === "/v1/session") {
      if (method !== "DELETE") {
        throw new HttpError(405, "Method not allowed");
      }
      const { keyHash } = authenticate(req);
      store.revokeAccessKey(keyHash);
      send(res, 200, { ok: true });
      return;
    }

    // Permanently removes the signed-in account and its family space.
    if (url.pathname === "/v1/account") {
      if (method !== "DELETE") {
        throw new HttpError(405, "Method not allowed");
      }
      const { householdId, keyHash } = authenticate(req);
      const username = store.accountForKey(keyHash);
      if (username === null) {
        throw new HttpError(404, "This key does not belong to an account");
      }
      store.deleteAccount(username, householdId);
      send(res, 200, { ok: true });
      return;
    }

    // Invite a family member. The link lets them create their own account in this family, once.
    if (url.pathname === "/v1/family-invites" && method === "POST") {
      const { householdId, keyHash } = authenticate(req);
      if (!createLimiter.allow(address)) {
        throw new HttpError(429, "Too many invitations from this address. Try later.");
      }
      const memberName = parseMemberName((await readJson(req)) as { name?: unknown } | null);
      const token = randomBytes(18).toString("base64url");
      const invitedBy = store.accountForKey(keyHash) ?? "a family member";
      store.createFamilyInvite(token, householdId, invitedBy, now(), now() + INVITE_LIFETIME_MS, memberName);
      // The person invited is part of the family from now on, on every phone.
      if (memberName !== null) {
        const members = store.getMembers(householdId);
        if (!members.some((name) => name.toLowerCase() === memberName.toLowerCase())) {
          store.setMembers(householdId, [...members, memberName]);
        }
      }
      send(res, 201, { token });
      return;
    }

    // The family's member list, the same on every phone in the family.
    if (url.pathname === "/v1/members") {
      const { householdId } = authenticate(req);
      if (method === "GET") {
        // `family` is the account that made the family, which names it on every phone.
        send(res, 200, {
          members: store.getMembers(householdId),
          family: store.accountsInHousehold(householdId)[0] ?? null,
          rules: store.getRules(householdId),
        });
        return;
      }
      if (method === "PUT") {
        const body = await readJson(req);
        const members = parseMembers(body);
        const rules = parseRules(body);
        store.setMembers(householdId, members);
        // A phone that does not send rules leaves them as they are.
        if (rules !== null) {
          store.setRules(householdId, rules);
        }
        send(res, 200, { members });
        return;
      }
      throw new HttpError(405, "Method not allowed");
    }

    const familyMatch = /^\/v1\/family-invites\/([A-Za-z0-9_-]{20,40})(\/join)?$/.exec(url.pathname);
    if (familyMatch) {
      const [, token, join] = familyMatch;
      const invite = store.findFamilyInvite(token);
      if (invite === null) {
        throw new HttpError(404, "This invitation is not valid.");
      }
      const expired = now() >= invite.expiresAt;
      const status = invite.usedAt !== null ? "used" : expired ? "expired" : "open";
      if (join === undefined) {
        if (method !== "GET") {
          throw new HttpError(405, "Method not allowed");
        }
        send(res, 200, { invitedBy: invite.invitedBy, memberName: invite.memberName, status, expiresAt: invite.expiresAt });
        return;
      }
      if (method !== "POST") {
        throw new HttpError(405, "Method not allowed");
      }
      if (status === "used") {
        throw new HttpError(410, "This invitation has already been used.");
      }
      if (expired) {
        throw new HttpError(410, "This invitation has expired. Ask for a new one.");
      }
      const { username, password } = parseCredentials(await readJson(req), true);
      const passwordHash = await hashPassword(password);
      const key = generateKey();
      const joined = store.joinFamily(token, username, passwordHash, hashKey(key.replace(/-/g, "")), now());
      if (!joined) {
        throw new HttpError(409, "That username is taken. Try another one.");
      }
      send(res, 201, { key, username });
      return;
    }

    // Share a task as a link. The recipient needs no account: the link itself is the access.
    if (url.pathname === "/v1/invites" && method === "POST") {
      const { householdId } = authenticate(req);
      if (!createLimiter.allow(address)) {
        throw new HttpError(429, "Too many links created from this address. Try later.");
      }
      const { taskId, recipient } = parseInvite(await readJson(req));
      const token = randomBytes(18).toString("base64url");
      if (!store.createInvite(token, householdId, taskId, recipient, now(), now() + INVITE_LIFETIME_MS)) {
        throw new HttpError(404, "That task is not on the server yet. Sync, then try again.");
      }
      send(res, 201, { token });
      return;
    }

    const inviteMatch = /^\/v1\/invites\/([A-Za-z0-9_-]{20,40})(\/complete)?$/.exec(url.pathname);
    if (inviteMatch) {
      const [, token, complete] = inviteMatch;
      const invite = store.findInvite(token);
      if (invite === null) {
        throw new HttpError(404, "This link is not valid.");
      }
      if (complete === undefined) {
        if (method !== "GET") {
          throw new HttpError(405, "Method not allowed");
        }
        send(res, 200, inviteView(invite, now()));
        return;
      }
      if (method !== "POST") {
        throw new HttpError(405, "Method not allowed");
      }
      if (now() >= invite.expiresAt) {
        throw new HttpError(410, "This link has expired.");
      }
      if (invite.doneAt === null) {
        store.completeTask(invite.householdId, invite.taskId, now());
      }
      send(res, 200, { status: "done" });
      return;
    }

    if (url.pathname === "/v1/household") {
      if (method !== "GET") {
        throw new HttpError(405, "Method not allowed");
      }
      authenticate(req);
      send(res, 200, { ok: true });
      return;
    }

    if (url.pathname === "/v1/tasks") {
      const { householdId } = authenticate(req);
      if (method === "GET") {
        const { since, limit } = parsePullQuery(
          url.searchParams.get("since"),
          url.searchParams.get("limit"),
        );
        const page = store.pullTasks(householdId, since, limit);
        send(res, 200, { tasks: page.tasks, rev: page.rev, hasMore: page.hasMore });
        return;
      }
      if (method === "PUT") {
        const tasks = parsePushBody(await readJson(req));
        const accepted = store.pushTasks(householdId, tasks);
        send(res, 200, { accepted });
        return;
      }
      throw new HttpError(405, "Method not allowed");
    }

    throw new HttpError(404, "Not found");
  }

  return (req, res) => {
    // Browsers call this API from another origin, so answer the CORS handshake and tag every response.
    res.setHeader("access-control-allow-origin", allowedOrigin);
    res.setHeader("access-control-allow-headers", "authorization, content-type");
    res.setHeader("access-control-allow-methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("access-control-max-age", "600");
    if (req.method === "OPTIONS") {
      res.writeHead(204);
      res.end();
      return;
    }
    if (!requestLimiter.allow(clientAddress(req, trustProxy))) {
      send(res, 429, { error: "Too many requests. Slow down and try again." });
      return;
    }
    route(req, res).catch((cause: unknown) => {
      if (res.headersSent) {
        res.end();
        return;
      }
      if (cause instanceof HttpError) {
        send(res, cause.status, { error: cause.message });
      } else if (cause instanceof ValidationError) {
        send(res, 400, { error: cause.message });
      } else {
        console.error("Unhandled request error", cause);
        send(res, 500, { error: "Something went wrong on the server" });
      }
    });
  };
}
