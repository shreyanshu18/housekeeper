// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { ApiClient } from "../api/client";
import { saveMe, saveSession } from "../data/cache";
import { AuthProvider } from "../store/auth";
import { TasksProvider } from "../store/tasks";
import InviteScreen, { inviteMessage } from "./InviteScreen";

let invites = 0;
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
  createFamilyInvite: async (_key, name) => {
    invites += 1;
    return `tok-${name ?? "x"}`;
  },
  getFamilyInvite: async () => ({ invitedBy: "test_family", memberName: null, status: "open", expiresAt: 0 }),
  joinFamily: async () => ({ key: "k", username: "member" }),
  getMembers: async () => ({ members: ["Papa", "Rohan"], family: "test_family", rules: [] }),
  putMembers: async (_key, members) => [...members],
};

beforeEach(() => {
  window.localStorage.clear();
  invites = 0;
  saveSession({ key: "k", username: "test_family" });
  saveMe("test_family", "Papa");
});

afterEach(cleanup);

function open() {
  render(
    <AuthProvider api={server}>
      <TasksProvider>
        <MemoryRouter initialEntries={["/onboarding/invite"]}>
          <InviteScreen />
        </MemoryRouter>
      </TasksProvider>
    </AuthProvider>,
  );
}

describe("sending a family invite", () => {
  it("offers WhatsApp and a text message with the person's own link, and marks them sent", async () => {
    open();
    fireEvent.click(await screen.findByRole("button", { name: "Send" }));

    const ways = within(await screen.findByRole("group", { name: "Ways to send Rohan's link" }));
    const message = encodeURIComponent(inviteMessage("Rohan", `${window.location.origin}/join/tok-Rohan`));
    const whatsapp = ways.getByRole("link", { name: "WhatsApp" });
    expect(whatsapp.getAttribute("href")).toBe(`https://wa.me/?text=${message}`);
    expect(ways.getByRole("link", { name: "Message" }).getAttribute("href")).toBe(`sms:?&body=${message}`);

    whatsapp.addEventListener("click", (event) => event.preventDefault());
    fireEvent.click(whatsapp);
    expect(await screen.findByText(/Sent on WhatsApp/)).toBeTruthy();
    expect(screen.getByRole("button", { name: "Sent to Rohan. Send again" })).toBeTruthy();
  });

  it("makes one link per person, even when sent again", async () => {
    open();
    fireEvent.click(await screen.findByRole("button", { name: "Send" }));
    const whatsapp = await screen.findByRole("link", { name: "WhatsApp" });
    whatsapp.addEventListener("click", (event) => event.preventDefault());
    fireEvent.click(whatsapp);
    fireEvent.click(await screen.findByRole("button", { name: "Sent to Rohan. Send again" }));
    await waitFor(() => expect(screen.getByRole("group", { name: "Ways to send Rohan's link" })).toBeTruthy());
    expect(invites).toBe(1);
  });
});
