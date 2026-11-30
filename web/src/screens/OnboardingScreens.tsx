import { useCallback, useState } from "react";
import type { MouseEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import GeneratedFamilyConfirm from "../design/generated/FamilyConfirm";
import GeneratedFamilyIntro from "../design/generated/FamilyIntro";
import { useTasks } from "../store/tasks";
import { useSpeech } from "../voice/useSpeech";
import { MemberAvatar, designCard } from "./designBits";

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
