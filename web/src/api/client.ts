import type { AssignRule } from "../domain/rules";
import type { Repeat } from "../domain/task";

/** Where the sync API lives. Set VITE_API_URL to point a build at another server. */
export const API_BASE_URL: string = (
  (import.meta.env.VITE_API_URL as string | undefined) ?? "https://ghar-saathi-sync.fly.dev"
).replace(/\/+$/, "");

/** A task on the wire. Times are epoch milliseconds. */
export interface WireTask {
  readonly id: string;
  readonly title: string;
  readonly owner: string | null;
  readonly dueAt: number | null;
  readonly doneAt: number | null;
  readonly updatedAt: number;
  readonly deletedAt: number | null;
  readonly repeat: Repeat;
}

export interface WireTaskWithRev extends WireTask {
  readonly rev: number;
}

export interface PullPage {
  readonly tasks: readonly WireTaskWithRev[];
  readonly rev: number;
  readonly hasMore: boolean;
}

/** An account session: the key this browser uses, and the username it belongs to. */
export interface Session {
  readonly key: string;
  readonly username: string;
}

/** What a receiver sees when they open a task link. It reveals nothing else about the account. */
export interface InviteView {
  readonly title: string;
  readonly owner: string | null;
  readonly recipient: string;
  readonly dueAt: number | null;
  readonly status: "open" | "done" | "expired";
  readonly expiresAt: number;
}

export type ApiErrorKind =
  | "not-found"
  | "expired"
  | "wrong-credentials"
  | "username-taken"
  | "unauthorized"
  | "rate-limited"
  | "invalid"
  | "offline"
  | "timeout"
  | "server";

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status: number | null;

  constructor(kind: ApiErrorKind, message: string, status: number | null = null) {
    super(message);
    this.name = "ApiError";
    this.kind = kind;
    this.status = status;
  }
}

export interface ApiClient {
  createAccount(username: string, password: string): Promise<Session>;
  signIn(username: string, password: string): Promise<Session>;
  signOut(key: string): Promise<void>;
  /** Permanently deletes the account that owns this key, with all its tasks. */
  deleteAccount(key: string): Promise<void>;
  checkKey(key: string): Promise<void>;
  pushTasks(key: string, tasks: readonly WireTask[]): Promise<number>;
  pullTasks(key: string, since: number, limit?: number): Promise<PullPage>;
  /** Creates a link for a task already on the server. Returns the link's token. */
  createInvite(key: string, taskId: string, recipient: string): Promise<string>;
  /** Public: the task behind a link. No account needed. */
  getInvite(token: string): Promise<InviteView>;
  /** Public: marks the linked task done. */
  completeInvite(token: string): Promise<void>;
  /** Creates a link that lets one family member join with their own account. `name` is who it is for. */
  createFamilyInvite(key: string, name?: string): Promise<string>;
  /** Public: whether a family invitation can still be used, who sent it, and who it is for. */
  getFamilyInvite(
    token: string,
  ): Promise<{ invitedBy: string; memberName: string | null; status: "open" | "used" | "expired"; expiresAt: number }>;
  /** The family's member names, the same on every phone, and the family's name (the account that made it). */
  getMembers(key: string): Promise<{ members: string[]; family: string | null; rules: AssignRule[] }>;
  /** Replaces the family's member names. Returns the list as stored. */
  /** `rules` is left as the server has it when not given. */
  putMembers(key: string, members: readonly string[], rules?: readonly AssignRule[]): Promise<string[]>;
  /** Public: creates the member's own account in the family and signs this device in. */
  joinFamily(token: string, username: string, password: string): Promise<Session>;
}

const TIMEOUT_MS = 15_000;

export function createApi(baseUrl: string = API_BASE_URL, fetcher: typeof fetch = fetch): ApiClient {
  async function request(
    path: string,
    init: { method?: string; key?: string; body?: unknown; expect?: "json" | "none" } = {},
  ): Promise<unknown> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    const headers: Record<string, string> = { accept: "application/json" };
    if (init.key) {
      headers.authorization = `Bearer ${init.key}`;
    }
    let body: string | undefined;
    if (init.body !== undefined) {
      headers["content-type"] = "application/json";
      body = JSON.stringify(init.body);
    }

    let response: Response;
    try {
      response = await fetcher(`${baseUrl}${path}`, {
        method: init.method ?? "GET",
        headers,
        body,
        signal: controller.signal,
      });
    } catch {
      if (controller.signal.aborted) {
        throw new ApiError("timeout", "The server took too long to answer. Try again.");
      }
      throw new ApiError("offline", "Can't reach Housekeeper right now. Check your connection and try again.", null);
    } finally {
      clearTimeout(timer);
    }

    const payload: unknown = init.expect === "none" ? null : await response.json().catch(() => null);
    const message =
      typeof payload === "object" && payload !== null && "error" in payload
        ? String((payload as { error: unknown }).error)
        : null;

    if (response.status === 404) {
      throw new ApiError("not-found", message ?? "Not found.", 404);
    }
    if (response.status === 410) {
      throw new ApiError("expired", message ?? "This link has expired.", 410);
    }
    if (response.status === 401) {
      if (init.key === undefined) {
        throw new ApiError("wrong-credentials", message ?? "Wrong username or password.", 401);
      }
      throw new ApiError("unauthorized", "Your session has ended. Sign in again.", 401);
    }
    if (response.status === 409) {
      throw new ApiError("username-taken", message ?? "That username is taken. Try another one.", 409);
    }
    if (response.status === 429) {
      throw new ApiError("rate-limited", message ?? "Too many attempts. Wait a minute and try again.", 429);
    }
    if (response.status === 400 || response.status === 413) {
      throw new ApiError("invalid", message ?? "Some details are not valid.", response.status);
    }
    if (!response.ok) {
      throw new ApiError("server", "Housekeeper had a problem. Try again in a moment.", response.status);
    }
    return payload;
  }

  function readSession(payload: unknown): Session {
    const value = payload as { key?: unknown; username?: unknown };
    if (typeof value?.key !== "string" || typeof value?.username !== "string") {
      throw new ApiError("server", "Housekeeper sent an unexpected reply.");
    }
    return { key: value.key, username: value.username };
  }

  return {
    async createAccount(username, password) {
      return readSession(await request("/v1/accounts", { method: "POST", body: { username, password } }));
    },
    async signIn(username, password) {
      return readSession(await request("/v1/sessions", { method: "POST", body: { username, password } }));
    },
    async signOut(key) {
      await request("/v1/session", { method: "DELETE", key, expect: "none" });
    },
    async deleteAccount(key) {
      await request("/v1/account", { method: "DELETE", key, expect: "none" });
    },
    async checkKey(key) {
      await request("/v1/household", { key, expect: "none" });
    },
    async pushTasks(key, tasks) {
      const payload = (await request("/v1/tasks", { method: "PUT", key, body: { tasks } })) as { accepted?: unknown };
      return typeof payload?.accepted === "number" ? payload.accepted : 0;
    },
    async createInvite(key, taskId, recipient) {
      const payload = (await request("/v1/invites", { method: "POST", key, body: { taskId, recipient } })) as { token?: unknown };
      if (typeof payload?.token !== "string") {
        throw new ApiError("server", "Housekeeper sent an unexpected reply.");
      }
      return payload.token;
    },
    async getInvite(token) {
      return (await request(`/v1/invites/${token}`)) as InviteView;
    },
    async createFamilyInvite(key, name) {
      const payload = (await request("/v1/family-invites", { method: "POST", key, body: name ? { name } : {} })) as { token?: unknown };
      if (typeof payload?.token !== "string") {
        throw new ApiError("server", "Housekeeper sent an unexpected reply.");
      }
      return payload.token;
    },
    async getFamilyInvite(token) {
      const view = (await request(`/v1/family-invites/${token}`)) as {
        invitedBy: string;
        memberName?: string | null;
        status: "open" | "used" | "expired";
        expiresAt: number;
      };
      return { ...view, memberName: typeof view.memberName === "string" ? view.memberName : null };
    },
    async getMembers(key) {
      const payload = (await request("/v1/members", { key })) as { members?: unknown; family?: unknown; rules?: unknown };
      return {
        members: Array.isArray(payload?.members) ? payload.members.filter((name): name is string => typeof name === "string") : [],
        family: typeof payload?.family === "string" ? payload.family : null,
        rules: Array.isArray(payload?.rules) ? (payload.rules as AssignRule[]) : [],
      };
    },
    async putMembers(key, members, rules) {
      const body = rules ? { members, rules } : { members };
      const payload = (await request("/v1/members", { method: "PUT", key, body })) as { members?: unknown };
      return Array.isArray(payload?.members) ? payload.members.filter((name): name is string => typeof name === "string") : [];
    },
    async joinFamily(token, username, password) {
      return readSession(await request(`/v1/family-invites/${token}/join`, { method: "POST", body: { username, password } }));
    },
    async completeInvite(token) {
      await request(`/v1/invites/${token}/complete`, { method: "POST", expect: "none" });
    },
    async pullTasks(key, since, limit = 500) {
      const payload = (await request(`/v1/tasks?since=${since}&limit=${limit}`, { key })) as Partial<PullPage>;
      return {
        tasks: payload.tasks ?? [],
        rev: typeof payload.rev === "number" ? payload.rev : since,
        hasMore: payload.hasMore === true,
      };
    },
  };
}
