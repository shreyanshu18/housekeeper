// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { ApiClient } from "../api/client";
import { saveSession } from "../data/cache";
import { AuthProvider } from "../store/auth";
import { TasksProvider } from "../store/tasks";
import SpeakScreen from "./SpeakScreen";

const quietServer: ApiClient = {
  createAccount: async () => ({ key: "k", username: "mic_family" }),
  signIn: async () => ({ key: "k", username: "mic_family" }),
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
  getFamilyInvite: async () => ({ invitedBy: "mic_family", memberName: null, status: "open", expiresAt: 0 }),
  joinFamily: async () => ({ key: "k", username: "member" }),
  getMembers: async () => ({ members: [], family: "mic_family", rules: [] }),
  putMembers: async (_key, members) => [...members],
};

class FakeRecognition {
  static latest: FakeRecognition | null = null;
  static started = 0;
  lang = "";
  continuous = false;
  interimResults = false;
  onstart: (() => void) | null = null;
  onresult: ((event: unknown) => void) | null = null;
  onerror: ((event: unknown) => void) | null = null;
  onend: (() => void) | null = null;
  aborted = false;
  start() {
    FakeRecognition.latest = this;
    FakeRecognition.started += 1;
    this.onstart?.();
  }
  stop() {
    this.onend?.();
  }
  abort() {
    this.aborted = true;
  }
  say(text: string, isFinal = true) {
    this.onresult?.({ resultIndex: 0, results: [Object.assign([{ transcript: text }], { isFinal })] });
  }
}

beforeEach(() => {
  window.localStorage.clear();
  saveSession({ key: "k", username: "mic_family" });
  FakeRecognition.latest = null;
  FakeRecognition.started = 0;
  (window as unknown as Record<string, unknown>).SpeechRecognition = FakeRecognition;
});

afterEach(() => {
  cleanup();
  delete (window as unknown as Record<string, unknown>).SpeechRecognition;
});

function open() {
  render(
    <AuthProvider api={quietServer}>
      <TasksProvider>
        <MemoryRouter initialEntries={["/speak"]}>
          <Routes>
            <Route path="/speak" element={<SpeakScreen />} />
            <Route path="*" element={<div>left the screen</div>} />
          </Routes>
        </MemoryRouter>
      </TasksProvider>
    </AuthProvider>,
  );
}

function savedTitles(): string[] {
  const raw = window.localStorage.getItem("housekeeper.data.mic_family");
  const data = raw ? (JSON.parse(raw) as { tasks: Array<{ title: string; deletedAt: number | null }> }) : { tasks: [] };
  return data.tasks.filter((task) => task.deletedAt === null).map((task) => task.title);
}

describe("Speak screen", () => {
  it("starts listening as soon as it opens, with no second tap", async () => {
    open();
    await waitFor(() => expect(screen.getByText("Listening")).toBeTruthy());
    expect(FakeRecognition.started).toBeGreaterThan(0);
    expect(screen.getByText("Tap to finish")).toBeTruthy();
  });

  it("saves what is said and shows it", async () => {
    open();
    await waitFor(() => expect(screen.getByText("Listening")).toBeTruthy());
    act(() => FakeRecognition.latest?.say("Remind Rohan to water the plants tomorrow"));
    await waitFor(() => expect(savedTitles()).toContain("Water the plants"));
    expect(screen.getByText(/Saved: Water the plants/)).toBeTruthy();
  });

  it("discards a half-spoken sentence on Cancel", async () => {
    open();
    await waitFor(() => expect(screen.getByText("Listening")).toBeTruthy());
    act(() => FakeRecognition.latest?.say("Remind Rohan to"));
    fireEvent.click(screen.getByText("Cancel"));
    await waitFor(() => expect(screen.getByText("left the screen")).toBeTruthy());
    expect(savedTitles()).toEqual([]);
    expect(FakeRecognition.latest?.aborted).toBe(true);
  });

  it("goes to the board when Finish is tapped with nothing left to hear", async () => {
    open();
    await waitFor(() => expect(screen.getByText("Listening")).toBeTruthy());
    fireEvent.click(screen.getByText("Finish"));
    await waitFor(() => expect(screen.getByText("left the screen")).toBeTruthy());
  });
});
