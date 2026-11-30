import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { createApp, normalizeKey } from "./app.ts";
import { SyncStore } from "./store.ts";

interface Harness {
  readonly base: string;
  readonly store: SyncStore;
  readonly server: Server;
}

async function start(
  options: {
    createsPerHour?: number;
    requestsPerMinute?: number;
    signInsPerMinute?: number;
    trustProxy?: boolean;
  } = {},
): Promise<Harness> {
  const store = new SyncStore(":memory:");
  const server = createServer(createApp({ store, ...options }));
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as AddressInfo;
  return { base: `http://127.0.0.1:${port}`, store, server };
}

async function stop(harness: Harness): Promise<void> {
  await new Promise<void>((resolve) => harness.server.close(() => resolve()));
  harness.store.close();
}

async function createFamily(base: string): Promise<string> {
  const response = await fetch(`${base}/v1/households`, { method: "POST" });
  assert.equal(response.status, 201);
  const body = (await response.json()) as { key: string };
  return body.key;
}

function task(id: string, overrides: Record<string, unknown> = {}) {
  return {
    id,
    title: `Task ${id}`,
    owner: null,
    dueAt: null,
    doneAt: null,
    updatedAt: 1_000,
    deletedAt: null,
    repeat: "none",
    ...overrides,
  };
}

async function put(base: string, key: string, tasks: unknown[]): Promise<Response> {
  return fetch(`${base}/v1/tasks`, {
    method: "PUT",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({ tasks }),
  });
}

async function pull(base: string, key: string, since = 0, limit = 500) {
  const response = await fetch(`${base}/v1/tasks?since=${since}&limit=${limit}`, {
    headers: { authorization: `Bearer ${key}` },
  });
  assert.equal(response.status, 200);
  return (await response.json()) as {
    tasks: Array<{ id: string; title: string; updatedAt: number; deletedAt: number | null; doneAt: number | null; rev: number }>;
    rev: number;
    hasMore: boolean;
  };
}

describe("key handling", () => {
  test("normalizeKey accepts dashes, spaces and lower case, and rejects malformed keys", () => {
    assert.equal(normalizeKey("abcde-fghjk-LMNPQ-rstuv-wxyz2"), "ABCDEFGHJKLMNPQRSTUVWXYZ2");
    assert.equal(normalizeKey("ABCDE FGHJK LMNPQ RSTUV WXYZ2"), "ABCDEFGHJKLMNPQRSTUVWXYZ2");
    assert.equal(normalizeKey("short"), null);
    assert.equal(normalizeKey("0000000000000000000000000"), null);
  });
});

describe("sync server", () => {
  let harness: Harness;

  before(async () => {
    harness = await start();
  });

  after(async () => {
    await stop(harness);
  });

  test("creates a family and verifies its key", async () => {
    const key = await createFamily(harness.base);
    assert.match(key, /^[A-Z2-9]{5}(-[A-Z2-9]{5}){4}$/);

    const ok = await fetch(`${harness.base}/v1/household`, { headers: { authorization: `Bearer ${key}` } });
    assert.equal(ok.status, 200);
  });

  test("rejects missing, malformed and unknown keys", async () => {
    const missing = await fetch(`${harness.base}/v1/tasks`);
    assert.equal(missing.status, 401);

    const malformed = await fetch(`${harness.base}/v1/tasks`, { headers: { authorization: "Bearer nope" } });
    assert.equal(malformed.status, 401);

    const unknown = await fetch(`${harness.base}/v1/tasks`, {
      headers: { authorization: "Bearer 22222-22222-22222-22222-22222" },
    });
    assert.equal(unknown.status, 401);
  });

  test("keeps families isolated from each other", async () => {
    const first = await createFamily(harness.base);
    const second = await createFamily(harness.base);
    await put(harness.base, first, [task("alpha")]);

    const seen = await pull(harness.base, second);
    assert.deepEqual(seen.tasks, []);
  });

  test("pushes tasks and pulls them back in change order", async () => {
    const key = await createFamily(harness.base);
    const pushed = await put(harness.base, key, [task("a"), task("b", { owner: "Papa" })]);
    assert.equal(pushed.status, 200);
    assert.deepEqual(await pushed.json(), { accepted: 2 });

    const page = await pull(harness.base, key);
    assert.deepEqual(page.tasks.map((t) => t.id), ["a", "b"]);
    assert.equal(page.hasMore, false);
    assert.equal(page.rev, page.tasks[1].rev);

    const nothingNew = await pull(harness.base, key, page.rev);
    assert.deepEqual(nothingNew.tasks, []);
  });

  test("last write wins, and older writes are ignored", async () => {
    const key = await createFamily(harness.base);
    await put(harness.base, key, [task("x", { title: "new", updatedAt: 2_000 })]);

    const older = await put(harness.base, key, [task("x", { title: "old", updatedAt: 1_500 })]);
    assert.deepEqual(await older.json(), { accepted: 0 });

    const newer = await put(harness.base, key, [task("x", { title: "newest", updatedAt: 3_000 })]);
    assert.deepEqual(await newer.json(), { accepted: 1 });

    const page = await pull(harness.base, key);
    assert.equal(page.tasks.length, 1);
    assert.equal(page.tasks[0].title, "newest");
  });

  test("tombstones sync so deletions reach other devices", async () => {
    const key = await createFamily(harness.base);
    await put(harness.base, key, [task("gone")]);
    const before = await pull(harness.base, key);

    await put(harness.base, key, [task("gone", { updatedAt: 2_000, deletedAt: 2_000 })]);
    const after = await pull(harness.base, key, before.rev);
    assert.equal(after.tasks.length, 1);
    assert.equal(after.tasks[0].deletedAt, 2_000);
  });

  test("pages results with a cursor", async () => {
    const key = await createFamily(harness.base);
    await put(harness.base, key, [task("p1"), task("p2"), task("p3")]);

    const first = await pull(harness.base, key, 0, 2);
    assert.equal(first.tasks.length, 2);
    assert.equal(first.hasMore, true);

    const second = await pull(harness.base, key, first.rev, 2);
    assert.deepEqual(second.tasks.map((t) => t.id), ["p3"]);
    assert.equal(second.hasMore, false);
  });

  test("rejects invalid task bodies with a 400 and writes nothing", async () => {
    const key = await createFamily(harness.base);
    const bad = await put(harness.base, key, [task("ok"), { id: "bad id!", title: "x", updatedAt: 1 }]);
    assert.equal(bad.status, 400);
    const body = (await bad.json()) as { error: string };
    assert.match(body.error, /tasks\[1\]\.id/);

    const page = await pull(harness.base, key);
    assert.deepEqual(page.tasks, []);
  });

  test("rejects malformed JSON and oversized bodies", async () => {
    const key = await createFamily(harness.base);
    const malformed = await fetch(`${harness.base}/v1/tasks`, {
      method: "PUT",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: "{not json",
    });
    assert.equal(malformed.status, 400);

    const huge = await fetch(`${harness.base}/v1/tasks`, {
      method: "PUT",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({ tasks: [], padding: "x".repeat(600 * 1024) }),
    });
    assert.equal(huge.status, 413);
  });

  test("answers browser preflight requests and allows cross-origin calls", async () => {
    const preflight = await fetch(`${harness.base}/v1/tasks`, {
      method: "OPTIONS",
      headers: { origin: "https://housekeeper.example", "access-control-request-method": "PUT" },
    });
    assert.equal(preflight.status, 204);
    assert.equal(preflight.headers.get("access-control-allow-origin"), "*");
    assert.match(preflight.headers.get("access-control-allow-methods") ?? "", /PUT/);
    assert.match(preflight.headers.get("access-control-allow-headers") ?? "", /authorization/);

    const response = await fetch(`${harness.base}/v1/healthz`, { headers: { origin: "https://housekeeper.example" } });
    assert.equal(response.headers.get("access-control-allow-origin"), "*");
  });

  test("keeps the repeat setting and rejects unknown values", async () => {
    const key = await createFamily(harness.base);
    await put(harness.base, key, [task("habit", { repeat: "daily" })]);
    const page = await fetch(`${harness.base}/v1/tasks?since=0`, { headers: { authorization: `Bearer ${key}` } });
    const body = (await page.json()) as { tasks: Array<{ id: string; repeat: string }> };
    assert.equal(body.tasks.find((t) => t.id === "habit")?.repeat, "daily");

    const bad = await put(harness.base, key, [task("odd", { repeat: "yearly" })]);
    assert.equal(bad.status, 400);
  });

  test("health check answers without a key", async () => {
    const response = await fetch(`${harness.base}/v1/healthz`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true });
  });

  test("returns 404 for unknown routes and 405 for wrong methods", async () => {
    const notFound = await fetch(`${harness.base}/v1/nothing`);
    assert.equal(notFound.status, 404);

    const wrongMethod = await fetch(`${harness.base}/v1/households`, { method: "GET" });
    assert.equal(wrongMethod.status, 405);
  });
});

async function post(base: string, path: string, body: unknown, key?: string): Promise<Response> {
  return fetch(`${base}${path}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...(key ? { authorization: `Bearer ${key}` } : {}),
    },
    body: JSON.stringify(body),
  });
}

describe("accounts and sessions", () => {
  let harness: Harness;

  before(async () => {
    harness = await start({ signInsPerMinute: 1000, createsPerHour: 1000 });
  });

  after(async () => {
    await stop(harness);
  });

  test("sign-up creates an account with its own family space", async () => {
    const response = await post(harness.base, "/v1/accounts", { username: "Papa_Ji", password: "secret123" });
    assert.equal(response.status, 201);
    const body = (await response.json()) as { key: string; username: string };
    assert.equal(body.username, "papa_ji");
    assert.equal((await fetch(`${harness.base}/v1/household`, { headers: { authorization: `Bearer ${body.key}` } })).status, 200);
  });

  test("usernames are unique regardless of case", async () => {
    await post(harness.base, "/v1/accounts", { username: "mum", password: "secret123" });
    const again = await post(harness.base, "/v1/accounts", { username: "MUM", password: "other456" });
    assert.equal(again.status, 409);
  });

  test("signing in on a second device reaches the same tasks", async () => {
    const signup = await post(harness.base, "/v1/accounts", { username: "family1", password: "secret123" });
    const phoneA = ((await signup.json()) as { key: string }).key;
    await put(harness.base, phoneA, [task("shared")]);

    const signin = await post(harness.base, "/v1/sessions", { username: "family1", password: "secret123" });
    assert.equal(signin.status, 200);
    const phoneB = ((await signin.json()) as { key: string }).key;
    assert.notEqual(phoneA, phoneB, "each device gets its own key");

    const seen = await pull(harness.base, phoneB);
    assert.deepEqual(seen.tasks.map((t) => t.id), ["shared"]);
  });

  test("wrong password and unknown username both return the same 401", async () => {
    await post(harness.base, "/v1/accounts", { username: "guarded", password: "secret123" });
    const wrong = await post(harness.base, "/v1/sessions", { username: "guarded", password: "nope-nope" });
    const unknown = await post(harness.base, "/v1/sessions", { username: "nobody1", password: "nope-nope" });
    assert.equal(wrong.status, 401);
    assert.equal(unknown.status, 401);
    assert.deepEqual(await wrong.json(), await unknown.json());
  });

  test("signing out revokes that device's key only", async () => {
    const signup = await post(harness.base, "/v1/accounts", { username: "leaver", password: "secret123" });
    const phoneA = ((await signup.json()) as { key: string }).key;
    const signin = await post(harness.base, "/v1/sessions", { username: "leaver", password: "secret123" });
    const phoneB = ((await signin.json()) as { key: string }).key;

    const signOut = await fetch(`${harness.base}/v1/session`, {
      method: "DELETE",
      headers: { authorization: `Bearer ${phoneB}` },
    });
    assert.equal(signOut.status, 200);

    assert.equal((await fetch(`${harness.base}/v1/tasks`, { headers: { authorization: `Bearer ${phoneB}` } })).status, 401);
    assert.equal((await fetch(`${harness.base}/v1/tasks`, { headers: { authorization: `Bearer ${phoneA}` } })).status, 200);
  });

  test("validates usernames and passwords", async () => {
    const shortName = await post(harness.base, "/v1/accounts", { username: "ab", password: "secret123" });
    assert.equal(shortName.status, 400);
    const badChars = await post(harness.base, "/v1/accounts", { username: "bad name!", password: "secret123" });
    assert.equal(badChars.status, 400);
    const shortPassword = await post(harness.base, "/v1/accounts", { username: "validname", password: "123" });
    assert.equal(shortPassword.status, 400);
  });

  test("a family space created without an account is separate from accounts", async () => {
    const family = await createFamily(harness.base);
    const signup = await post(harness.base, "/v1/accounts", { username: "separate", password: "secret123" });
    const accountKey = ((await signup.json()) as { key: string }).key;
    await put(harness.base, family, [task("family-only")]);
    assert.deepEqual((await pull(harness.base, accountKey)).tasks, []);
  });
});

describe("invite links", () => {
  test("a link needs a task that is already on the server, and then works without an account", async () => {
    const harness = await start({ createsPerHour: 1000, requestsPerMinute: 10000 });
    try {
      const signup = await post(harness.base, "/v1/accounts", { username: "sender_fam", password: "secret123" });
      const key = ((await signup.json()) as { key: string }).key;

      const early = await post(harness.base, "/v1/invites", { taskId: "buy-milk", recipient: "Rohan" }, key);
      assert.equal(early.status, 404, "unsynced task cannot be shared");

      await put(harness.base, key, [task("buy-milk", { title: "Buy milk", owner: "Rohan", dueAt: 5_000 })]);
      const created = await post(harness.base, "/v1/invites", { taskId: "buy-milk", recipient: "Rohan" }, key);
      assert.equal(created.status, 201);
      const { token } = (await created.json()) as { token: string };

      const view = await fetch(`${harness.base}/v1/invites/${token}`);
      assert.equal(view.status, 200, "no sign-in needed to open the link");
      const body = (await view.json()) as { title: string; recipient: string; status: string };
      assert.deepEqual([body.title, body.recipient, body.status], ["Buy milk", "Rohan", "open"]);
      // The receiver's view must not reveal the account name or anything else about it.
      assert.equal("from" in body, false);

      const done = await post(harness.base, `/v1/invites/${token}/complete`, {});
      assert.equal(done.status, 200);

      const page = await pull(harness.base, key);
      assert.notEqual(page.tasks.find((t) => t.id === "buy-milk")?.doneAt, undefined);
      const after = (await (await fetch(`${harness.base}/v1/invites/${token}`)).json()) as { status: string };
      assert.equal(after.status, "done");
    } finally {
      await stop(harness);
    }
  });

  test("an invite stops working after two weeks, and unknown links are refused", async () => {
    let clock = 1_000_000;
    const store = new SyncStore(":memory:");
    const server = createServer(createApp({ store, now: () => clock, createsPerHour: 1000, requestsPerMinute: 10000 }));
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    try {
      const key = ((await (await post(base, "/v1/accounts", { username: "expiring_1", password: "secret123" })).json()) as { key: string }).key;
      await put(base, key, [task("t1", { title: "Pay bill", dueAt: null })]);
      const { token } = (await (await post(base, "/v1/invites", { taskId: "t1", recipient: "Mum" }, key)).json()) as { token: string };

      clock += 15 * 24 * 60 * 60 * 1000;
      const expired = (await (await fetch(`${base}/v1/invites/${token}`)).json()) as { status: string };
      assert.equal(expired.status, "expired");
      assert.equal((await post(base, `/v1/invites/${token}/complete`, {})).status, 410);

      assert.equal((await fetch(`${base}/v1/invites/${"x".repeat(25)}`)).status, 404);
    } finally {
      await new Promise<void>((resolve) => server.close(() => resolve()));
      store.close();
    }
  });
});

describe("family members", () => {
  test("a member joins through an invitation and shares the family's tasks", async () => {
    const harness = await start({ createsPerHour: 1000, signInsPerMinute: 1000 });
    try {
      const owner = (await (await post(harness.base, "/v1/accounts", { username: "owner_fam", password: "secret123" })).json()) as { key: string };
      await put(harness.base, owner.key, [task("shared-task", { title: "Shared task" })]);

      const invite = (await (await post(harness.base, "/v1/family-invites", {}, owner.key)).json()) as { token: string };
      const preview = (await (await fetch(`${harness.base}/v1/family-invites/${invite.token}`)).json()) as { status: string; invitedBy: string };
      assert.deepEqual([preview.status, preview.invitedBy], ["open", "owner_fam"]);

      const joined = await post(harness.base, `/v1/family-invites/${invite.token}/join`, { username: "member_two", password: "secret456" });
      assert.equal(joined.status, 201);
      const member = (await joined.json()) as { key: string; username: string };
      assert.equal(member.username, "member_two");

      const seen = await pull(harness.base, member.key);
      assert.deepEqual(seen.tasks.map((t) => t.id), ["shared-task"]);

      // Each invitation works once.
      assert.equal((await post(harness.base, `/v1/family-invites/${invite.token}/join`, { username: "third_one", password: "secret789" })).status, 410);
      const used = (await (await fetch(`${harness.base}/v1/family-invites/${invite.token}`)).json()) as { status: string };
      assert.equal(used.status, "used");

      // Signing in later with their own name works.
      assert.equal((await post(harness.base, "/v1/sessions", { username: "member_two", password: "secret456" })).status, 200);
    } finally {
      await stop(harness);
    }
  });

  test("a named invitation joins the family list, and every member shares that list", async () => {
    const harness = await start({ createsPerHour: 1000, signInsPerMinute: 1000 });
    try {
      const owner = (await (await post(harness.base, "/v1/accounts", { username: "named_owner", password: "secret123" })).json()) as { key: string };
      const set = await fetch(`${harness.base}/v1/members`, {
        method: "PUT",
        headers: { authorization: `Bearer ${owner.key}`, "content-type": "application/json" },
        body: JSON.stringify({ members: ["Papa", "Mum", "papa", "  Dadi  "] }),
      });
      assert.equal(set.status, 200);
      assert.deepEqual(((await set.json()) as { members: string[] }).members, ["Papa", "Mum", "Dadi"]);

      const { token } = (await (await post(harness.base, "/v1/family-invites", { name: "Rohan" }, owner.key)).json()) as { token: string };
      const preview = (await (await fetch(`${harness.base}/v1/family-invites/${token}`)).json()) as { memberName: string | null };
      assert.equal(preview.memberName, "Rohan");

      const member = (await (await post(harness.base, `/v1/family-invites/${token}/join`, { username: "rohan_s", password: "secret456" })).json()) as { key: string };
      const list = (await (await fetch(`${harness.base}/v1/members`, { headers: { authorization: `Bearer ${member.key}` } })).json()) as {
        members: string[];
        family: string | null;
      };
      assert.deepEqual(list.members, ["Papa", "Mum", "Dadi", "Rohan"]);
      // Every member sees the family by the name of the account that made it.
      assert.equal(list.family, "named_owner");

      // A name that is too long, or not a list, is refused.
      const bad = await fetch(`${harness.base}/v1/members`, {
        method: "PUT",
        headers: { authorization: `Bearer ${member.key}`, "content-type": "application/json" },
        body: JSON.stringify({ members: ["x".repeat(30)] }),
      });
      assert.equal(bad.status, 400);
      assert.equal((await fetch(`${harness.base}/v1/members`)).status, 401);
    } finally {
      await stop(harness);
    }
  });

  test("family rules are shared, and a phone that sends none keeps them", async () => {
    const harness = await start({ createsPerHour: 1000, signInsPerMinute: 1000 });
    try {
      const owner = (await (await post(harness.base, "/v1/accounts", { username: "rule_owner", password: "secret123" })).json()) as { key: string };
      const send = (body: unknown) =>
        fetch(`${harness.base}/v1/members`, {
          method: "PUT",
          headers: { authorization: `Bearer ${owner.key}`, "content-type": "application/json" },
          body: JSON.stringify(body),
        });
      assert.equal((await send({ members: ["Rohan"], rules: [{ words: "milk", owner: "Rohan", at: 5 }] })).status, 200);
      assert.equal((await send({ members: ["Rohan", "Mum"] })).status, 200);
      const seen = (await (await fetch(`${harness.base}/v1/members`, { headers: { authorization: `Bearer ${owner.key}` } })).json()) as { rules: unknown };
      assert.deepEqual(seen.rules, [{ words: "milk", owner: "Rohan", at: 5 }]);
      assert.equal((await send({ members: [], rules: [{ words: "", owner: "Rohan", at: 1 }] })).status, 400);
    } finally {
      await stop(harness);
    }
  });

  test("an invitation expires, and a taken name is refused", async () => {
    let clock = 5_000_000;
    const store = new SyncStore(":memory:");
    const server = createServer(createApp({ store, now: () => clock, createsPerHour: 1000, requestsPerMinute: 10000 }));
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    try {
      const owner = (await (await post(base, "/v1/accounts", { username: "owner_two", password: "secret123" })).json()) as { key: string };
      await post(base, "/v1/accounts", { username: "taken_one", password: "secret123" });
      const { token } = (await (await post(base, "/v1/family-invites", {}, owner.key)).json()) as { token: string };

      const taken = await post(base, `/v1/family-invites/${token}/join`, { username: "taken_one", password: "secret456" });
      assert.equal(taken.status, 409);

      clock += 15 * 24 * 60 * 60 * 1000;
      assert.equal((await post(base, `/v1/family-invites/${token}/join`, { username: "late_one", password: "secret456" })).status, 410);
    } finally {
      await new Promise<void>((resolve) => server.close(() => resolve()));
      store.close();
    }
  });

  test("removing one member keeps the family and its tasks for everyone else", async () => {
    const harness = await start({ createsPerHour: 1000, signInsPerMinute: 1000 });
    try {
      const owner = (await (await post(harness.base, "/v1/accounts", { username: "keeper_one", password: "secret123" })).json()) as { key: string };
      await put(harness.base, owner.key, [task("kept", { title: "Keep me" })]);
      const { token } = (await (await post(harness.base, "/v1/family-invites", {}, owner.key)).json()) as { token: string };
      await post(harness.base, `/v1/family-invites/${token}/join`, { username: "leaver_one", password: "secret456" });
      const leaver = (await (await post(harness.base, "/v1/sessions", { username: "leaver_one", password: "secret456" })).json()) as { key: string };

      const removed = await fetch(`${harness.base}/v1/account`, { method: "DELETE", headers: { authorization: `Bearer ${leaver.key}` } });
      assert.equal(removed.status, 200);

      assert.equal((await fetch(`${harness.base}/v1/tasks`, { headers: { authorization: `Bearer ${leaver.key}` } })).status, 401);
      const stillThere = await pull(harness.base, owner.key);
      assert.deepEqual(stillThere.tasks.map((t) => t.id), ["kept"]);
    } finally {
      await stop(harness);
    }
  });
});

describe("deleting an account", () => {
  test("removes the account, its tasks and every key, so it can no longer sign in", async () => {
    const harness = await start({ signInsPerMinute: 1000, createsPerHour: 1000 });
    try {
      const signup = await post(harness.base, "/v1/accounts", { username: "goodbye_me", password: "secret123" });
      const key = ((await signup.json()) as { key: string }).key;
      await put(harness.base, key, [task("gone-soon")]);
      const second = (await (await post(harness.base, "/v1/sessions", { username: "goodbye_me", password: "secret123" })).json()) as { key: string };

      const removed = await fetch(`${harness.base}/v1/account`, { method: "DELETE", headers: { authorization: `Bearer ${key}` } });
      assert.equal(removed.status, 200);

      assert.equal((await fetch(`${harness.base}/v1/tasks`, { headers: { authorization: `Bearer ${second.key}` } })).status, 401);
      const signin = await post(harness.base, "/v1/sessions", { username: "goodbye_me", password: "secret123" });
      assert.equal(signin.status, 401);
      // The name is free again.
      assert.equal((await post(harness.base, "/v1/accounts", { username: "goodbye_me", password: "secret123" })).status, 201);
    } finally {
      await stop(harness);
    }
  });
});

describe("sign-in rate limit", () => {
  test("limits repeated sign-in attempts from one address", async () => {
    const harness = await start({ signInsPerMinute: 2 });
    try {
      const attempt = () => post(harness.base, "/v1/sessions", { username: "anyone1", password: "guess123" });
      assert.equal((await attempt()).status, 401);
      assert.equal((await attempt()).status, 401);
      assert.equal((await attempt()).status, 429);
    } finally {
      await stop(harness);
    }
  });
});

describe("rate limits", () => {
  test("limits how many families one address can create", async () => {
    const harness = await start({ createsPerHour: 2 });
    try {
      assert.equal((await fetch(`${harness.base}/v1/households`, { method: "POST" })).status, 201);
      assert.equal((await fetch(`${harness.base}/v1/households`, { method: "POST" })).status, 201);
      assert.equal((await fetch(`${harness.base}/v1/households`, { method: "POST" })).status, 429);
    } finally {
      await stop(harness);
    }
  });

  test("behind a trusted proxy, each real client gets its own limit", async () => {
    const harness = await start({ createsPerHour: 1, trustProxy: true });
    try {
      const create = (client: string) =>
        fetch(`${harness.base}/v1/households`, { method: "POST", headers: { "fly-client-ip": client } });
      assert.equal((await create("198.51.100.1")).status, 201);
      assert.equal((await create("198.51.100.2")).status, 201);
      assert.equal((await create("198.51.100.1")).status, 429);
    } finally {
      await stop(harness);
    }
  });

  test("without a trusted proxy, forwarded headers are ignored", async () => {
    const harness = await start({ createsPerHour: 1, trustProxy: false });
    try {
      const create = (client: string) =>
        fetch(`${harness.base}/v1/households`, { method: "POST", headers: { "fly-client-ip": client } });
      assert.equal((await create("198.51.100.1")).status, 201);
      // A spoofed header must not give a fresh allowance.
      assert.equal((await create("198.51.100.2")).status, 429);
    } finally {
      await stop(harness);
    }
  });
});
