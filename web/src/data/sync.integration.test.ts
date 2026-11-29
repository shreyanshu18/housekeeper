/**
 * End to end: the web app's sync code, running as two devices, against the real
 * sync server over HTTP. Only the server's database is in memory.
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { createApp } from "../../../server/src/app.ts";
import { SyncStore } from "../../../server/src/store.ts";
import { ApiError, createApi, type ApiClient } from "../api/client";
import { addTasks, deleteLocal, emptyState, sampleTasks, setRepeatLocal, toggleDoneLocal, visibleTasks, type LocalState } from "./taskModel";
import { runSync } from "./sync";

let server: Server;
let store: SyncStore;
let api: ApiClient;

beforeAll(async () => {
  store = new SyncStore(":memory:");
  server = createServer(createApp({ store, createsPerHour: 1000, signInsPerMinute: 1000 }));
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as AddressInfo;
  api = createApi(`http://127.0.0.1:${port}`);
});

afterAll(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
  store.close();
});

describe("accounts", () => {
  it("creates an account without an email and rejects a taken name, even in other case", async () => {
    const session = await api.createAccount("Sharma_Family", "secret123");
    expect(session.username).toBe("sharma_family");
    await expect(api.createAccount("SHARMA_FAMILY", "another1")).rejects.toMatchObject({ kind: "username-taken" });
  });

  it("refuses a wrong password and an unknown name with the same message", async () => {
    await api.createAccount("mum_home", "secret123");
    const wrong = await api.signIn("mum_home", "not-it-123").catch((error: unknown) => error);
    const unknown = await api.signIn("nobody_here", "not-it-123").catch((error: unknown) => error);
    expect(wrong).toBeInstanceOf(ApiError);
    expect((wrong as ApiError).kind).toBe("wrong-credentials");
    expect((unknown as ApiError).message).toBe((wrong as ApiError).message);
  });

  it("signing out ends that device's key only", async () => {
    const first = await api.createAccount("two_devices", "secret123");
    const second = await api.signIn("two_devices", "secret123");
    await api.signOut(first.key);
    await expect(api.checkKey(first.key)).rejects.toMatchObject({ kind: "unauthorized" });
    await expect(api.checkKey(second.key)).resolves.toBeUndefined();
  });
});

describe("two devices sharing one account", () => {
  let deviceA: LocalState;
  let deviceB: LocalState;
  let keyA: string;
  let keyB: string;

  it("device A signs up, seeds samples and uploads them", async () => {
    const session = await api.createAccount("shared_home", "secret123");
    keyA = session.key;
    deviceA = addTasks(emptyState(), sampleTasks(Date.now()), Date.now());
    deviceA = await runSync(api, keyA, deviceA);
    expect(deviceA.tasks.every((task) => !task.dirty)).toBe(true);
  });

  it("device B signs in with the same name and password and sees the same tasks", async () => {
    const session = await api.signIn("shared_home", "secret123");
    keyB = session.key;
    deviceB = await runSync(api, keyB, emptyState());
    expect(visibleTasks(deviceB).map((task) => task.title).sort()).toEqual(
      ["Buy milk", "Dadi's medicine", "Rohan's parent meeting"].sort(),
    );
  });

  it("a change on B reaches A on the next sync", async () => {
    const buyMilk = deviceB.tasks.find((task) => task.title === "Buy milk")!;
    deviceB = await runSync(api, keyB, toggleDoneLocal(deviceB, buyMilk.id, Date.now()));
    deviceA = await runSync(api, keyA, deviceA);
    const onA = deviceA.tasks.find((task) => task.id === buyMilk.id);
    expect(onA?.doneAt).not.toBeNull();
  });

  it("a deletion on A removes the task on B", async () => {
    const meds = deviceA.tasks.find((task) => task.title === "Dadi's medicine")!;
    deviceA = await runSync(api, keyA, deleteLocal(deviceA, meds.id, Date.now()));
    deviceB = await runSync(api, keyB, deviceB);
    expect(visibleTasks(deviceB).some((task) => task.id === meds.id)).toBe(false);
  });

  it("the repeat setting travels between devices", async () => {
    const meeting = deviceB.tasks.find((task) => task.title === "Rohan's parent meeting")!;
    deviceB = await runSync(api, keyB, setRepeatLocal(deviceB, meeting.id, "weekly", Date.now()));
    deviceA = await runSync(api, keyA, deviceA);
    expect(visibleTasks(deviceA).find((task) => task.id === meeting.id)?.repeat).toBe("weekly");
  });

  it("an offline edit made on A is kept, then sent once A is back", async () => {
    const offlineEdit = addTasks(deviceA, [{ title: "Written offline", owner: null, dueAt: null }], Date.now());
    // Simulate being offline: nothing is sent, the change waits on the device.
    expect(offlineEdit.tasks.some((task) => task.dirty)).toBe(true);
    deviceA = await runSync(api, keyA, offlineEdit);
    deviceB = await runSync(api, keyB, deviceB);
    expect(visibleTasks(deviceB).map((task) => task.title)).toContain("Written offline");
  });
});
