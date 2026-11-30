// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { ApiClient } from "../api/client";
import { saveMe, saveSession } from "../data/cache";
import { AuthProvider } from "../store/auth";
import { TasksProvider } from "../store/tasks";
import TypeScreen from "./TypeScreen";

const server: ApiClient = {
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
  getMembers: async () => ({ members: ["Papa", "Rohan"], family: "test_family", rules: [] }),
  putMembers: async (_key, members) => [...members],
};

beforeEach(() => {
  window.localStorage.clear();
  saveSession({ key: "k", username: "test_family" });
  saveMe("test_family", "Papa");
});

afterEach(cleanup);

function open() {
  render(
    <AuthProvider api={server}>
      <TasksProvider>
        <MemoryRouter initialEntries={["/type"]}>
          <Routes>
            <Route path="/type" element={<TypeScreen />} />
            <Route path="*" element={<div>left the screen</div>} />
          </Routes>
        </MemoryRouter>
      </TasksProvider>
    </AuthProvider>,
  );
}

describe("typing a task", () => {
  it("keeps the words and explains, when it cannot tell what to do", async () => {
    open();
    const field = await screen.findByLabelText("Your task");
    fireEvent.change(field, { target: { value: "hmm" } });
    fireEvent.click(screen.getByText("Send"));
    expect((await screen.findByRole("alert")).textContent).toMatch(/couldn't tell/);
    expect((field as HTMLTextAreaElement).value).toBe("hmm");
    expect(screen.queryByText("left the screen")).toBeNull();

    fireEvent.change(field, { target: { value: "Remind Rohan to buy milk tomorrow" } });
    expect(screen.queryByRole("alert")).toBeNull();
    fireEvent.click(screen.getByText("Send"));
    await waitFor(() => expect(screen.getByText("left the screen")).toBeTruthy());
  });
});
