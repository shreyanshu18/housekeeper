/**
 * End-to-end account flow: one phone signs up, another signs in with the same
 * username and password and sees the same tasks. Uses the real server over HTTP.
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
import { insertTask, listTasks } from "../db/tasks.ts";
import { runSync } from "./engine.ts";
import { createSyncClient, SyncError } from "./protocol.ts";

function openPhone(): SQLiteDatabase {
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
  return db as unknown as SQLiteDatabase;
}

describe("accounts across two phones", () => {
  let baseUrl: string;
  let server: Server;
  let store: SyncStore;

  before(async () => {
    store = new SyncStore(":memory:");
    server = createServer(createApp({ store, createsPerHour: 1000, signInsPerMinute: 1000 }));
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });

  after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    store.close();
  });

  test("a second phone signs in to the first phone's account and sees its tasks", async () => {
    const client = createSyncClient({ baseUrl });
    const phoneA = openPhone();
    const phoneB = openPhone();
    await migrateDatabase(phoneA);
    await migrateDatabase(phoneB);

    const created = await client.createAccount("sharma_family", "family-pass-1");
    await insertTask(phoneA, { title: "Pay electricity bill", owner: "Mum", dueAt: null });
    await runSync(phoneA, client, created.key);

    const signedIn = await client.signIn("SHARMA_FAMILY", "family-pass-1");
    assert.equal(signedIn.username, "sharma_family");
    assert.notEqual(signedIn.key, created.key);

    await runSync(phoneB, client, signedIn.key);
    assert.deepEqual((await listTasks(phoneB)).map((task) => task.title), ["Pay electricity bill"]);
  });

  test("a wrong password is refused with a clear message", async () => {
    const client = createSyncClient({ baseUrl });
    await client.createAccount("guarded_fam", "family-pass-2");
    await assert.rejects(client.signIn("guarded_fam", "not-the-pass"), (cause: unknown) => {
      return cause instanceof SyncError && cause.kind === "unauthorized" && cause.message === "Wrong username or password";
    });
  });

  test("a taken username is reported as a conflict", async () => {
    const client = createSyncClient({ baseUrl });
    await client.createAccount("taken_name", "family-pass-3");
    await assert.rejects(client.createAccount("TAKEN_NAME", "family-pass-4"), (cause: unknown) => {
      return cause instanceof SyncError && cause.kind === "conflict";
    });
  });

  test("signing out one phone does not sign out the other", async () => {
    const client = createSyncClient({ baseUrl });
    const first = await client.createAccount("two_phones", "family-pass-5");
    const second = await client.signIn("two_phones", "family-pass-5");

    await client.signOut(first.key);

    await assert.rejects(client.pullTasks(first.key, 0), (cause: unknown) => {
      return cause instanceof SyncError && cause.kind === "unauthorized";
    });
    await client.pullTasks(second.key, 0);
  });
});
