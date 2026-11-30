import { useCallback, useState } from "react";
import type { MouseEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import GeneratedFamilyConfirm from "../design/generated/FamilyConfirm";
import GeneratedFamilyIntro from "../design/generated/FamilyIntro";
import GeneratedInviteAuto from "../design/generated/InviteAuto";
import { useAuth } from "../store/auth";
import { useTasks } from "../store/tasks";
import { useSpeech } from "../voice/useSpeech";
import { MemberAvatar, designCard, designPill } from "./designBits";

/** Names from one sentence: "I'm Papa. Mum, Rohan and Dadi live with me" -> four names. */
export function namesFrom(sentence: string): string[] {
  return sentence
    .split(/[,.;!?\n]|\band\b|&/i)
    .map((part) => part.replace(/\s+(?:lives?|stays?)\b.*$/i, ""))
    .map((part) => part.replace(/^\s*(i'?m|i am|my|our|and|the)\s+(husband|wife|son|daughter|kids?|children|mother|father)?\s*/i, "").trim())
    .map((part) => part.replace(/^(i'?m|my|our|and)\s+/i, "").trim())
    .filter((part) => part.length > 0 && part.length <= 24)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1));
}

/** "I'm Papa" or "I am Papa" -> "Papa": who is speaking. */
export function speakerFrom(sentence: string): string | null {
  const match = /\bI(?:'m| am)\s+([A-Za-z][\w-]*)/i.exec(sentence);
  return match ? match[1].charAt(0).toUpperCase() + match[1].slice(1) : null;
}

const highlight = { background: "#FFF1D2", borderRadius: "8px", padding: "0 4px" } as const;

/** Shows what was heard, with each name picked out as the design shows. */
function Heard({ text, listening }: { readonly text: string; readonly listening: boolean }) {
  const names = new Set(namesFrom(text).map((name) => name.toLowerCase()));
  const parts = text.split(/(\s+|[,.!?])/);
  return (
    <>
      {parts.map((part, index) =>
        names.has(part.toLowerCase()) ? (
          <span key={`${index}-${part}`} style={highlight}>
            {part}
          </span>
        ) : (
          <span key={`${index}-${part}`}>{part}</span>
        ),
      )}
      {listening ? <span style={{ color: "#F0B94D" }}>|</span> : null}
    </>
  );
}

/**
 * The design's "Tell me about your family" (V3). Tap the button and say who lives at
 * home; tap it again when done. Each name becomes a family member, and "I'm Papa" says
 * who you are.
 */
export function FamilyIntroScreen() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const fromFamily = params.get("from") === "family";
  const { addMember, setMembers, setMe } = useTasks();
  const [heard, setHeard] = useState("");
  const [typed, setTyped] = useState("");
  const onUtterance = useCallback((said: string) => setHeard((current) => `${current} ${said}`.trim()), []);
  const speech = useSpeech(onUtterance);
  const text = speech.supported ? `${heard} ${speech.transcript}`.trim() : typed;

  function finish(event: MouseEvent<HTMLElement>) {
    event.preventDefault();
    if (speech.supported && !speech.listening && text.length === 0) {
      speech.start();
      return;
    }
    speech.stop();
    const speaker = speakerFrom(text);
    const names = namesFrom(text);
    if (fromFamily) {
      for (const name of names) {
        addMember(name);
      }
    } else {
      // First-time setup: the family is exactly the people said, not the sample family.
      setMembers(names);
    }
    if (speaker !== null) {
      setMe(speaker);
    }
    navigate(fromFamily ? "/family" : "/onboarding/confirm");
  }

  return (
    <GeneratedFamilyIntro
      slots={{
        heard: (
          <>
            <div style={{ fontSize: "14px", fontWeight: 800, color: "#5B6579", letterSpacing: "1px", textTransform: "uppercase", lineHeight: "20px" }}>I heard</div>
            {speech.supported ? (
              <div style={{ fontSize: "24px", lineHeight: "30px", fontWeight: 800, marginTop: "8px", letterSpacing: "-.5px", minHeight: "60px" }}>
                {text.length > 0 ? (
                  <Heard text={text} listening={speech.listening} />
                ) : (
                  <span style={{ color: "#5B6579" }}>{speech.listening ? "Listening…" : "Tap the button below and start speaking."}</span>
                )}
              </div>
            ) : (
              <textarea
                value={typed}
                onChange={(event) => setTyped(event.target.value)}
                aria-label="Who lives at home"
                placeholder="I'm Papa. Mum, Rohan and Dadi live with me"
                rows={3}
                style={{ width: "100%", boxSizing: "border-box", marginTop: "8px", border: 0, outline: "none", resize: "none", fontFamily: "inherit", fontSize: "20px", lineHeight: "28px", fontWeight: 800, color: "#0F1B33", background: "transparent" }}
              />
            )}
          </>
        ),
      }}
      actions={{ finish }}
    />
  );
}

/** The design's "Is this your family?" (V4), with the real family. */
export function FamilyConfirmScreen() {
  const { members, me } = useTasks();
  return (
    <GeneratedFamilyConfirm
      slots={{
        "confirm-list": (
          <>
            {members.map((member) => (
              <div key={member} style={designCard}>
                <MemberAvatar name={member} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "16px", lineHeight: "24px", fontWeight: 800 }}>{member}</div>
                  <div style={{ fontSize: "14px", color: "#5B6579", lineHeight: "20px" }}>{member === me ? "You" : "Added from your words"}</div>
                </div>
                {member === me ? (
                  <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 8px", borderRadius: "14px", background: "#EEF2FA", color: "#25488A", border: "1px solid #EEF2FA", fontSize: "12px", fontWeight: 700, lineHeight: "16px" }}>
                    You
                  </span>
                ) : null}
              </div>
            ))}
          </>
        ),
      }}
    />
  );
}

type SendState = "idle" | "busy" | "sent" | "copied" | "shown" | "failed";

/**
 * The design's "Send each person a link" (V5). Each Send makes a one-use join link and
 * opens the phone's share sheet (or copies it). The person picks their own name and
 * password when they open it.
 */
export function InviteAutoScreen() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const fromFamily = params.get("from") === "family";
  const { members, me, prefs, setMembers } = useTasks();
  const { session, api } = useAuth();
  const [state, setState] = useState<Readonly<Record<string, SendState>>>({});
  const [links, setLinks] = useState<Readonly<Record<string, string>>>({});
  const others = members.filter((member) => member !== me);
  const mark = (member: string, next: SendState) => setState((current) => ({ ...current, [member]: next }));

  async function send(member: string) {
    if (session === null) {
      return;
    }
    mark(member, "busy");
    // Save the family as shown first: the invitation adds a name to the server's list, which
    // would otherwise become the whole family.
    if (prefs.members.length === 0) {
      setMembers(members);
    }
    let url: string;
    try {
      // One link per person, reused if Send is tapped again.
      // The link carries their name, so joining sets who they are.
      url = links[member] ?? `${window.location.origin}/join/${await api.createFamilyInvite(session.key, member)}`;
      setLinks((current) => ({ ...current, [member]: url }));
    } catch {
      mark(member, "failed");
      return;
    }
    const share = (navigator as Navigator & { share?: (data: ShareData) => Promise<void> }).share;
    if (typeof share === "function") {
      try {
        await share.call(navigator, { title: "Join our family on Housekeeper", text: `${member}, join our family on Housekeeper:`, url });
        mark(member, "sent");
      } catch (error) {
        // Closing the share sheet is not an error: the link is kept for the next tap.
        mark(member, error instanceof DOMException && error.name === "AbortError" ? "idle" : "shown");
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      mark(member, "copied");
    } catch {
      // No share sheet and no clipboard: show the link so it can be copied by hand.
      mark(member, "shown");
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
              const note =
                status === "copied"
                  ? `Link copied. Paste it in a message to ${member}.`
                  : status === "failed"
                    ? "Couldn't make a link. Try again."
                    : "Link opens with their name ready";
              return (
                <div key={member} style={designCard}>
                  <MemberAvatar name={member} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: "16px", fontWeight: 800, lineHeight: "24px" }}>{member}</div>
                    {status === "shown" ? (
                      <input
                        readOnly
                        value={links[member] ?? ""}
                        aria-label={`Join link for ${member}`}
                        onFocus={(event) => event.currentTarget.select()}
                        style={{ width: "100%", boxSizing: "border-box", height: "32px", marginTop: "2px", borderRadius: "10px", border: "1px solid #E3E7F0", padding: "0 8px", fontSize: "13px", fontFamily: "inherit", color: "#0F1B33", background: "#F3F5FA" }}
                      />
                    ) : (
                      <div style={{ fontSize: "14px", color: status === "failed" ? "#B3261E" : "#5B6579", lineHeight: "20px" }}>{note}</div>
                    )}
                  </div>
                  {status === "sent" || status === "copied" || status === "shown" ? (
                    <span style={{ fontSize: "14px", color: "#5B6579", fontWeight: 700, lineHeight: "20px" }}>{status === "shown" ? "Copy" : "Sent"}</span>
                  ) : (
                    <button type="button" disabled={status === "busy"} onClick={() => void send(member)} style={{ ...designPill, opacity: status === "busy" ? 0.6 : 1 }}>
                      {status === "busy" ? "…" : "Send"}
                    </button>
                  )}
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
