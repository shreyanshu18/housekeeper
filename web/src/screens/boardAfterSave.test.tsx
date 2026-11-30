// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { ApiClient } from "../api/client";
import { saveMe, saveSession } from "../data/cache";
import { AuthProvider } from "../store/auth";
import { TasksProvider, useTasks, type TasksValue } from "../store/tasks";
import BoardScreen from "./BoardScreen";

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

let store: TasksValue | null = null;

/** The board opens only once something has been said, as it does after the Speak screen. */
function App({ board, onStore }: { readonly board: boolean; readonly onStore: (value: TasksValue) => void }) {
  onStore(useTasks());
  return board ? <BoardScreen /> : null;
}

const tree = (board: boolean) => (
  <AuthProvider api={quietServer}>
    <TasksProvider>
      <MemoryRouter>
        <App
          board={board}
          onStore={(value) => {
            store = value;
          }}
        />
      </MemoryRouter>
    </TasksProvider>
  </AuthProvider>
);

beforeEach(() => {
  window.localStorage.clear();
  store = null;
  saveSession({ key: "k", username: "test_family" });
  saveMe("test_family", "Papa");
});

afterEach(cleanup);

async function openBoardAfterSaying(sentence: string) {
  const view = render(tree(false));
  await waitFor(() => expect(store?.loaded).toBe(true));
  act(() => {
    store?.captureSentence(sentence);
  });
  view.rerender(tree(true));
}

describe("the board right after something is said", () => {
  it("shows everyone, with every new task first, whoever it is for and whenever it is due", async () => {
    await openBoardAfterSaying("Remind Rohan to buy milk today, and remind Mum to call the doctor tomorrow at 10am");

    const added = within(screen.getByRole("region", { name: "Just added" }));
    expect(added.getByText("Buy milk")).toBeTruthy();
    expect(added.getByText("Call the doctor")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Everyone" }).getAttribute("aria-pressed")).toBe("true");
    // Listed once, not again under the day.
    expect(screen.getAllByText("Buy milk")).toHaveLength(1);
  });

  it("goes back to the person's own tasks when they choose Mine", async () => {
    await openBoardAfterSaying("Remind Rohan to buy milk today");

    fireEvent.click(screen.getByRole("button", { name: "Mine" }));

    expect(screen.queryByRole("region", { name: "Just added" })).toBeNull();
    expect(screen.queryByText("Buy milk")).toBeNull();
  });
});
