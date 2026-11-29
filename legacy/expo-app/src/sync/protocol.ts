/**
 * HTTP client for the Ghar Saathi sync server. Deliberately free of React Native
 * and Expo imports so it can be exercised directly by Node tests against the
 * real server.
 */

/** A task on the wire. Times are epoch milliseconds. */
export interface WireTask {
  readonly id: string;
  readonly title: string;
  readonly owner: string | null;
  readonly dueAt: number | null;
  readonly doneAt: number | null;
  readonly updatedAt: number;
  readonly deletedAt: number | null;
}

export interface WireTaskWithRev extends WireTask {
  readonly rev: number;
}

export interface PullPage {
  readonly tasks: readonly WireTaskWithRev[];
  readonly rev: number;
  readonly hasMore: boolean;
}

/** What a successful sign-up or sign-in returns: a key for this device, plus the username if any. */
export interface Session {
  readonly key: string;
  readonly username: string | null;
}

export type SyncErrorKind = "unauthorized" | "rejected" | "conflict" | "server" | "network" | "timeout";

export class SyncError extends Error {
  readonly kind: SyncErrorKind;
  readonly status: number | null;

  constructor(kind: SyncErrorKind, message: string, status: number | null = null) {
    super(message);
    this.name = "SyncError";
    this.kind = kind;
    this.status = status;
  }
}

export interface SyncClientOptions {
  readonly baseUrl: string;
  readonly fetch?: typeof fetch;
  readonly timeoutMs?: number;
}

export interface SyncClient {
  createFamily(): Promise<string>;
  createAccount(username: string, password: string): Promise<Session>;
  signIn(username: string, password: string): Promise<Session>;
  /** Revokes this device's key on the server. Local data is untouched. */
  signOut(key: string): Promise<void>;
  verifyKey(key: string): Promise<void>;
  pushTasks(key: string, tasks: readonly WireTask[]): Promise<number>;
  pullTasks(key: string, since: number, limit?: number): Promise<PullPage>;
}

const DEFAULT_TIMEOUT_MS = 15_000;

export function createSyncClient(options: SyncClientOptions): SyncClient {
  const base = options.baseUrl.replace(/\/+$/, "");
  const doFetch = options.fetch ?? fetch;
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  async function request(
    path: string,
    init: { method?: string; key?: string; body?: unknown } = {},
  ): Promise<unknown> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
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
      response = await doFetch(`${base}${path}`, {
        method: init.method ?? "GET",
        headers,
        body,
        signal: controller.signal,
      });
    } catch (cause) {
      if (controller.signal.aborted) {
        throw new SyncError("timeout", "The sync server took too long to respond.");
      }
      throw new SyncError("network", `Could not reach the sync server (${String(cause)}).`);
    } finally {
      clearTimeout(timer);
    }

    let payload: unknown = null;
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }
    const serverMessage =
      typeof payload === "object" && payload !== null && "error" in payload
        ? String((payload as { error: unknown }).error)
        : null;

    if (response.status === 401) {
      throw new SyncError("unauthorized", serverMessage ?? "That family code was not recognised.", 401);
    }
    if (response.status === 409) {
      throw new SyncError("conflict", serverMessage ?? "That already exists.", 409);
    }
    if (response.status === 400 || response.status === 413 || response.status === 429) {
      throw new SyncError("rejected", serverMessage ?? "The sync server rejected the request.", response.status);
    }
    if (!response.ok) {
      throw new SyncError("server", "The sync server had a problem. Try again later.", response.status);
    }
    return payload;
  }

  function readSession(payload: unknown): Session {
    const value = payload as { key?: unknown; username?: unknown };
    if (typeof value?.key !== "string") {
      throw new SyncError("server", "The sync server returned an unexpected reply.");
    }
    return {
      key: value.key,
      username: typeof value.username === "string" ? value.username : null,
    };
  }

  return {
    async createFamily() {
      const payload = (await request("/v1/households", { method: "POST" })) as { key?: unknown };
      if (typeof payload?.key !== "string") {
        throw new SyncError("server", "The sync server returned an unexpected reply.");
      }
      return payload.key;
    },

    async createAccount(username, password) {
      return readSession(await request("/v1/accounts", { method: "POST", body: { username, password } }));
    },

    async signIn(username, password) {
      return readSession(await request("/v1/sessions", { method: "POST", body: { username, password } }));
    },

    async signOut(key) {
      await request("/v1/session", { method: "DELETE", key });
    },

    async verifyKey(key) {
      await request("/v1/household", { key });
    },

    async pushTasks(key, tasks) {
      const payload = (await request("/v1/tasks", {
        method: "PUT",
        key,
        body: { tasks },
      })) as { accepted?: unknown };
      return typeof payload?.accepted === "number" ? payload.accepted : 0;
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
