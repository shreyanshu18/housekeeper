/**
 * End-to-end: two simulated phones, each with its own SQLite database, sync
 * through the real sync server over HTTP. The phone code (migrations, engine,
 * protocol) is the production code; only the expo-sqlite handle is replaced by
 * an adapter over node:sqlite with the same async surface.
 */
import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { DatabaseSync } from "node:sqlite";
import type { SQLiteDatabase } from "expo-sqlite";
import { createApp } from "../../../server/src/app.ts";
import { SyncStore } from "../../../server/src/store.ts";
import { migrateDatabase } from "../db/migrations.ts";
import { deleteTask, insertTask, listTasks, setTaskDone } from "../db/tasks.ts";
import { runSync } from "./engine.ts";
import { createSyncClient, SyncError } from "./protocol.ts";

function openPhone(): { db: SQLiteDatabase; raw: DatabaseSync } {
  const raw = new DatabaseSync(":memory:");
  const db = {
    execAsync: async (sql: string) => {
      raw.exec(sql);
    },
    runAsync: async (sql: string, ...params: unknown[]) => {
      raw.prepare(sql).run(...(params as never[]));
    },
    getFirstAsync: async (sql: string, ...params: unknown[]) => {
      return raw.prepare(sql).get(...(params as never[])) ?? null;
    },
    getAllAsync: async (sql: string, ...params: unknown[]) => {
      return raw.prepare(sql).all(...(params as never[]));
    },
    withTransactionAsync: async (work: () => Promise<void>) => {
      raw.exec("BEGIN");
      try {
        await work();
        raw.exec("COMMIT");
      } catch (cause) {
        raw.exec("ROLLBACK");
        throw cause;
      }
    },
  };
  return { db: db as unknown as SQLiteDatabase, raw };
}

async function startServer(): Promise<{ baseUrl: string; server: Server; store: SyncStore }> {
  const store = new SyncStore(":memory:");
  const server = createServer(createApp({ store, createsPerHour: 100 }));
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as AddressInfo;
  return { baseUrl: `http://127.0.0.1:${port}`, server, store };
}

describe("two phones sharing one family space", () => {
  let baseUrl: string;
  let server: Server;
  let store: SyncStore;
  let key: string;
  let phoneA: ReturnType<typeof openPhone>;
  let phoneB: ReturnType<typeof openPhone>;

  before(async () => {
    ({ baseUrl, server, store } = await startServer());
    const client = createSyncClient({ baseUrl });
    key = await client.createFamily();
    phoneA = openPhone();
    phoneB = openPhone();
    await migrateDatabase(phoneA.db);
    await migrateDatabase(phoneB.db);
    // Joining uses the same key on both phones; an empty first sync is a no-op pull.
    await client.verifyKey(key);
  });

  after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    store.close();
    phoneA.raw.close();
    phoneB.raw.close();
  });

  test("a task added on one phone appears on the other after sync", async () => {
    const client = createSyncClient({ baseUrl });
    await insertTask(phoneA.db, { title: "Buy milk", owner: "Papa", dueAt: null });

    const pushed = await runSync(phoneA.db, client, key);
    assert.equal(pushed.pushed, 1);

    const pulled = await runSync(phoneB.db, client, key);
    assert.equal(pulled.pulled, 1);

    const titles = (await listTasks(phoneB.db)).map((task) => task.title);
    assert.deepEqual(titles, ["Buy milk"]);
  });

  test("completing a task on one phone is seen by the other", async () => {
    const client = createSyncClient({ baseUrl });
    const [task] = await listTasks(phoneB.db);
    await setTaskDone(phoneB.db, task.id, true);
    await runSync(phoneB.db, client, key);
    await runSync(phoneA.db, client, key);

    const [onA] = await listTasks(phoneA.db);
    assert.notEqual(onA.doneAt, null);
  });

  test("deleting on one phone removes the task on the other", async () => {
    const client = createSyncClient({ baseUrl });
    const [task] = await listTasks(phoneA.db);
    await deleteTask(phoneA.db, task.id);
    await runSync(phoneA.db, client, key);
    await runSync(phoneB.db, client, key);

    assert.deepEqual(await listTasks(phoneB.db), []);
  });

  test("when both phones edit the same task, the later edit wins", async () => {
    const client = createSyncClient({ baseUrl });
    const created = await insertTask(phoneA.db, { title: "Pay bill", owner: null, dueAt: null });
    await runSync(phoneA.db, client, key);
    await runSync(phoneB.db, client, key);

    // Phone A edits first, phone B edits later (a later timestamp wins).
    await setTaskDone(phoneA.db, created.id, true, 5_000_000_000_000);
    await setTaskDone(phoneB.db, created.id, false, 6_000_000_000_000);

    await runSync(phoneA.db, client, key);
    await runSync(phoneB.db, client, key);
    await runSync(phoneA.db, client, key);

    const onA = (await listTasks(phoneA.db)).find((task) => task.id === created.id);
    const onB = (await listTasks(phoneB.db)).find((task) => task.id === created.id);
    assert.equal(onA?.doneAt, null);
    assert.equal(onB?.doneAt, null);
  });

  test("both phones converge when each adds tasks before either has synced", async () => {
    const client = createSyncClient({ baseUrl });
    // Clear the family's tasks first so the assertion below is exact.
    for (const task of await listTasks(phoneA.db)) {
      await deleteTask(phoneA.db, task.id);
    }
    await runSync(phoneA.db, client, key);
    await runSync(phoneB.db, client, key);

    await insertTask(phoneA.db, { title: "From A", owner: null, dueAt: null });
    await insertTask(phoneB.db, { title: "From B", owner: null, dueAt: null });

    await runSync(phoneA.db, client, key);
    await runSync(phoneB.db, client, key);
    await runSync(phoneA.db, client, key);

    const onA = (await listTasks(phoneA.db)).map((task) => task.title).sort();
    const onB = (await listTasks(phoneB.db)).map((task) => task.title).sort();
    assert.deepEqual(onA, ["From A", "From B"]);
    assert.deepEqual(onB, ["From A", "From B"]);
  });

  test("a bad family code is rejected as unauthorized", async () => {
    const client = createSyncClient({ baseUrl });
    await assert.rejects(client.verifyKey("AAAAA-AAAAA-AAAAA-AAAAA-AAAAA"), (cause: unknown) => {
      return cause instanceof SyncError && cause.kind === "unauthorized";
    });
  });

  test("an unreachable server is reported as a network error", async () => {
    const client = createSyncClient({ baseUrl: "http://127.0.0.1:1", timeoutMs: 2_000 });
    await assert.rejects(client.verifyKey(key), (cause: unknown) => {
      return cause instanceof SyncError && cause.kind === "network";
    });
  });
});
