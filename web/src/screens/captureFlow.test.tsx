// @vitest-environment jsdom
import { act, cleanup, render, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { ApiClient } from "../api/client";
import { saveMe, saveSession } from "../data/cache";
import { AuthProvider } from "../store/auth";
import { TasksProvider, useTasks, type TasksValue } from "../store/tasks";
import { useCapture, type Outcome } from "./useCapture";

/** A server that accepts everything and has nothing new, so the test runs offline. */
const quietServer: ApiClient = {
  createAccount: async () => ({ key: "k", username: "test_family" }),
  signIn: async () => ({ key: "k", username: "test_family" }),
  signOut: async () => undefined,
  deleteAccount: async () => undefined,
  checkKey: async () => undefined,
  pushTasks: async (_key, tasks) => tasks.length,
  pullTasks: async (_key, since) => ({ tasks: [], rev: since, hasMore: false }),
  createInvite: async () => "token",
  getInvite: async () => {
    throw new Error("not used");
  },
  completeInvite: async () => undefined,
  createFamilyInvite: async () => "token",
  getFamilyInvite: async () => ({ invitedBy: "test_family", memberName: null, status: "open", expiresAt: 0 }),
  joinFamily: async () => ({ key: "k", username: "member" }),
  getMembers: async () => ({ members: [], family: "test_family", rules: [] }),
  putMembers: async (_key, members) => [...members],
};

/** Hands the test the capture function and the store, from inside the real providers. */
function Harness({ onReady }: { readonly onReady: (capture: (sentence: string) => Outcome, store: TasksValue) => void }) {
  const capture = useCapture();
  const store = useTasks();
  onReady(capture, store);
  return null;
}

let capture: (sentence: string) => Outcome = () => ({ kind: "unclear" });
let store: TasksValue | null = null;

async function startApp() {
  render(
    <AuthProvider api={quietServer}>
      <TasksProvider>
        <MemoryRouter initialEntries={["/speak"]}>
          <Harness
            onReady={(nextCapture, nextStore) => {
              capture = nextCapture;
              store = nextStore;
            }}
          />
        </MemoryRouter>
      </TasksProvider>
    </AuthProvider>,
  );
  await waitFor(() => expect(store?.loaded).toBe(true));
}

function say(sentence: string): Outcome {
  let outcome: Outcome = { kind: "unclear" };
  act(() => {
    outcome = capture(sentence);
  });
  return outcome;
}

function task(title: string) {
  return store?.tasks.find((item) => item.title === title);
}

beforeEach(() => {
  window.localStorage.clear();
  saveSession({ key: "k", username: "test_family" });
  saveMe("test_family", "Papa");
});

afterEach(() => {
  cleanup();
});

describe("saying a task, end to end through the real store", () => {
  it("saves a task for the person named, at the time said, and fixes it by voice", async () => {
    await startApp();

    const saved = say("um, remind Papa to pay the electricity bill tomorrow at 6 p.m.");
    expect(saved.kind).toBe("saved");
    const bill = task("Pay the electricity bill");
    expect(bill?.owner).toBe("Papa");
    expect(new Date(bill?.dueAt ?? 0).getHours()).toBe(18);

    expect(say("Make it 7pm").kind).toBe("moved");
    expect(new Date(task("Pay the electricity bill")?.dueAt ?? 0).getHours()).toBe(19);

    expect(say("Mark it done").kind).toBe("done");
    expect(task("Pay the electricity bill")?.doneAt).not.toBeNull();
  });

  it("understands Hinglish and everyday family words", async () => {
    await startApp();
    expect(say("Dadi ko khana banana hai 9 baje raat").kind).toBe("saved");
    expect(task("Cook food for Dadi")?.owner).toBe("Dadi");

    expect(say("Dadi ko dawai leni hai 9 baje raat").kind).toBe("saved");
    expect(task("Dadi's medicine")?.owner).toBe("Dadi");
    expect(new Date(task("Dadi's medicine")?.dueAt ?? 0).getHours()).toBe(21);

    expect(say("Tell dad to bring milk").kind).toBe("saved");
    expect(task("Bring milk")?.owner).toBe("Papa");
  });

  it("follows a rule taught by voice", async () => {
    await startApp();
    expect(say("From now on, Rohan does the milk").kind).toBe("rule");
    say("Buy milk tomorrow");
    expect(task("Buy milk")?.owner).toBe("Rohan");
  });

  it("asks once for a task nobody has done, and remembers the answer next time", async () => {
    await startApp();
    const first = say("Fix the ceiling fan tomorrow");
    expect(first.kind === "saved" ? first.needsOwner?.title : null).toBe("Fix the ceiling fan");

    act(() => store?.setOwner(task("Fix the ceiling fan")?.id ?? "", "Rohan"));
    const second = say("Fix the kitchen fan on Friday");
    expect(second.kind === "saved" ? second.needsOwner : "no").toBeNull();
    expect(task("Fix the kitchen fan")?.owner).toBe("Rohan");
  });
});
