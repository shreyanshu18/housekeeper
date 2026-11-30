import { useState, type CSSProperties, type MouseEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import GeneratedInviteAuto from "../design/generated/InviteAuto";
import { useAuth } from "../store/auth";
import { useTasks } from "../store/tasks";
import { MemberAvatar, designCard, designPill } from "./designBits";

type SendState = "idle" | "busy" | "choose" | "copied" | "shown" | "sent" | "failed";

/** The message each person receives with their link. */
export function inviteMessage(member: string, url: string): string {
  return `${member}, join our family on Housekeeper. Tap to join: ${url}`;
}

const channel: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  height: "36px",
  padding: "0 14px",
  borderRadius: "18px",
  border: "1px solid #E3E7F0",
  background: "#fff",
  color: "#0F1B33",
  fontSize: "13px",
  fontWeight: 700,
  fontFamily: "inherit",
  textDecoration: "none",
  cursor: "pointer",
  lineHeight: "20px",
  boxSizing: "border-box",
};

type Share = (data: ShareData) => Promise<void>;

/**
 * The design's "Send each person a link" (V5). Send makes a one-use join link for that
 * person, then offers the ways to send it: WhatsApp, a text message, copy, or the phone's
 * share sheet. A person shows as sent only once one of those is used.
 */
export default function InviteScreen() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const fromFamily = params.get("from") === "family";
  const { members, me, prefs, setMembers } = useTasks();
  const { session, api } = useAuth();
  const [state, setState] = useState<Readonly<Record<string, SendState>>>({});
  const [links, setLinks] = useState<Readonly<Record<string, string>>>({});
  const [via, setVia] = useState<Readonly<Record<string, string>>>({});
  const others = members.filter((member) => member !== me);
  const share = (navigator as Navigator & { share?: Share }).share;

  const mark = (member: string, next: SendState) => setState((current) => ({ ...current, [member]: next }));
  const sentBy = (member: string, how: string) => {
    setVia((current) => ({ ...current, [member]: how }));
    mark(member, "sent");
  };

  async function makeLink(member: string) {
    if (session === null) {
      return;
    }
    if (links[member] !== undefined) {
      mark(member, "choose");
      return;
    }
    mark(member, "busy");
    // Save the family as shown first: the invitation adds a name to the server's list, which
    // would otherwise become the whole family.
    if (prefs.members.length === 0) {
      setMembers(members);
    }
    try {
      // The link carries their name, so joining sets who they are.
      const url = `${window.location.origin}/join/${await api.createFamilyInvite(session.key, member)}`;
      setLinks((current) => ({ ...current, [member]: url }));
      mark(member, "choose");
    } catch {
      mark(member, "failed");
    }
  }

  async function copy(member: string) {
    try {
      await navigator.clipboard.writeText(inviteMessage(member, links[member] ?? ""));
      mark(member, "copied");
    } catch {
      // No clipboard: show the link so it can be copied by hand.
      mark(member, "shown");
    }
  }

  async function shareSheet(member: string) {
    if (typeof share !== "function") {
      return;
    }
    try {
      await share.call(navigator, { title: "Join our family on Housekeeper", text: inviteMessage(member, ""), url: links[member] ?? "" });
      sentBy(member, "Shared");
    } catch {
      // Closing the share sheet is not an error: the choices stay open.
    }
  }

  const next = (event: MouseEvent<HTMLElement>) => {
    event.preventDefault();
    navigate(fromFamily ? "/family" : "/onboarding/first-task");
  };

  const back = (event: MouseEvent<HTMLElement>) => {
    event.preventDefault();
    navigate(fromFamily ? "/family" : "/onboarding/confirm");
  };

  return (
    <GeneratedInviteAuto
      slots={{
        "invite-list": (
          <>
            {others.map((member) => {
              const status = state[member] ?? "idle";
              const url = links[member] ?? "";
              const text = encodeURIComponent(inviteMessage(member, url));
              const choosing = status === "choose" || status === "copied" || status === "shown";
              const note =
                status === "sent"
                  ? `${via[member] ?? "Sent"}. They choose a password when they open it.`
                  : status === "copied"
                    ? `Copied. Paste it in a chat with ${member}.`
                    : status === "failed"
                      ? "Couldn't make a link. Try again."
                      : status === "choose"
                        ? `Send ${member}'s link by:`
                        : "Link opens with their name ready";
              return (
                <div key={member} style={{ ...designCard, flexWrap: "wrap" }}>
                  <MemberAvatar name={member} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: "16px", fontWeight: 800, lineHeight: "24px" }}>{member}</div>
                    {status === "shown" ? (
                      <input
                        readOnly
                        value={url}
                        aria-label={`Join link for ${member}`}
                        onFocus={(event) => event.currentTarget.select()}
                        style={{ width: "100%", boxSizing: "border-box", height: "32px", marginTop: "2px", borderRadius: "10px", border: "1px solid #E3E7F0", padding: "0 8px", fontSize: "13px", fontFamily: "inherit", color: "#0F1B33", background: "#F3F5FA" }}
                      />
                    ) : (
                      <div style={{ fontSize: "14px", lineHeight: "20px", color: status === "failed" ? "#B3261E" : status === "sent" ? "#1F7A4D" : "#5B6579" }}>{note}</div>
                    )}
                  </div>
                  {status === "sent" ? (
                    <button
                      type="button"
                      aria-label={`Sent to ${member}. Send again`}
                      onClick={() => mark(member, "choose")}
                      style={{ ...designPill, background: "#DFF3E7", color: "#1F7A4D" }}
                    >
                      Sent ✓
                    </button>
                  ) : choosing ? null : (
                    <button type="button" disabled={status === "busy"} onClick={() => void makeLink(member)} style={{ ...designPill, opacity: status === "busy" ? 0.6 : 1 }}>
                      {status === "busy" ? "…" : "Send"}
                    </button>
                  )}
                  {choosing ? (
                    <div role="group" aria-label={`Ways to send ${member}'s link`} style={{ display: "flex", flexWrap: "wrap", gap: "8px", width: "100%", marginTop: "12px" }}>
                      <a
                        href={`https://wa.me/?text=${text}`}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => sentBy(member, "Sent on WhatsApp")}
                        style={{ ...channel, background: "#1F7A4D", borderColor: "#1F7A4D", color: "#fff" }}
                      >
                        WhatsApp
                      </a>
                      <a href={`sms:?&body=${text}`} onClick={() => sentBy(member, "Sent by text message")} style={channel}>
                        Message
                      </a>
                      <button type="button" onClick={() => void copy(member)} style={channel}>
                        {status === "copied" ? "Copied ✓" : "Copy link"}
                      </button>
                      {typeof share === "function" ? (
                        <button type="button" onClick={() => void shareSheet(member)} style={channel}>
                          More…
                        </button>
                      ) : null}
                      {status === "copied" || status === "shown" ? (
                        <button type="button" onClick={() => sentBy(member, "Sent")} style={{ ...channel, background: "#14284B", borderColor: "#14284B", color: "#fff" }}>
                          I've sent it
                        </button>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              );
            })}
            <div style={{ fontSize: "14px", lineHeight: "20px", color: "#5B6579", margin: "12px 4px" }}>
              Each link works once. They choose their own name and password, and see the family's tasks.
            </div>
          </>
        ),
      }}
      actions={{ back, continue: next, later: next }}
    />
  );
}
