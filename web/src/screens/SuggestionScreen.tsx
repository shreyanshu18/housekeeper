import { useNavigate } from "react-router-dom";
import GeneratedSuggestion from "../design/generated/Suggestion";
import { classifyAnswer } from "../domain/answers";
import { leastBusyMember, unassignedOpen } from "../domain/assign";
import { useVoiceAnswer } from "../voice/useVoiceAnswer";
import { useTasks } from "../store/tasks";
import { MemberAvatar, SparkleIcon } from "./designBits";

const primary = {
  width: "100%",
  height: "56px",
  borderRadius: "16px",
  border: 0,
  background: "#14284B",
  color: "#fff",
  fontSize: "16px",
  fontWeight: 700,
  fontFamily: "inherit",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  lineHeight: "24px",
} as const;
const secondary = { ...primary, background: "#fff", color: "#0F1B33", border: "1px solid #E3E7F0" } as const;

/**
 * The design's suggestion sheet (C8). For a task nobody has, it suggests the person with
 * the lightest day, as "How I assign tasks" describes. Yes gives it to them; saying a name
 * gives it to someone else.
 */
export default function SuggestionScreen() {
  const navigate = useNavigate();
  const { tasks, members, setOwner } = useTasks();
  const task = unassignedOpen(tasks)[0];
  const suggested = task !== undefined ? leastBusyMember(tasks, members) : null;

  // "Yes" gives it to the suggested person, a name gives it to that person, "no" leaves it.
  function onAnswer(said: string) {
    if (task === undefined || suggested === null) {
      return;
    }
    const answer = classifyAnswer(said, members);
    if (answer.kind === "yes" || answer.kind === "name") {
      setOwner(task.id, answer.kind === "name" ? answer.name : suggested);
      navigate("/board");
    } else if (answer.kind === "no") {
      navigate("/board");
    }
  }
  const speech = useVoiceAnswer(onAnswer, task !== undefined);

  const heading = (title: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      <div style={{ width: "56px", height: "56px", borderRadius: "16px", background: "#F0B94D", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
        <SparkleIcon size={24} />
      </div>
      <div style={{ fontSize: "24px", lineHeight: "30px", fontWeight: 800, letterSpacing: "-.5px" }}>{title}</div>
    </div>
  );

  if (task === undefined || suggested === null) {
    return (
      <GeneratedSuggestion
        slots={{
          "suggestion-sheet": (
            <>
              {heading("Everything has an owner")}
              <div style={{ marginTop: "16px", background: "#FFF1D2", borderRadius: "16px", padding: "12px", fontSize: "14px", lineHeight: "20px", color: "#6B4500", fontWeight: 500 }}>
                There is nothing for me to suggest right now.
              </div>
              <button type="button" style={{ ...primary, marginTop: "20px" }} onClick={() => navigate("/board")}>
                Back to the board
              </button>
            </>
          ),
        }}
      />
    );
  }

  return (
    <GeneratedSuggestion
      slots={{
        "suggestion-sheet": (
          <>
            {heading(`Give "${task.title}" to ${suggested}?`)}
            <div style={{ marginTop: "16px", background: "#FFF1D2", borderRadius: "16px", padding: "12px", fontSize: "14px", lineHeight: "20px", color: "#6B4500", fontWeight: 500 }}>
              Nobody was named for this, and nobody has done it before.
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "14px", fontSize: "14px", color: "#5B6579", fontWeight: 500, lineHeight: "20px" }}>
              <MemberAvatar name={suggested} size={40} />
              {`I'll give it to ${suggested}, who has the lightest day.`}
            </div>
            <button
              type="button"
              style={{ ...primary, marginTop: "20px" }}
              onClick={() => (speech.listening ? speech.stop() : speech.start())}
              aria-pressed={speech.listening}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="9" y="3" width="6" height="11" rx="3" />
                <path d="M5 11a7 7 0 0014 0M12 18v3" />
              </svg>
              {speech.listening ? "Listening… say \"yes\" or \"no\"" : "Say \"yes\" or \"no\""}
            </button>
            <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
              <button
                type="button"
                style={secondary}
                onClick={() => {
                  setOwner(task.id, suggested);
                  navigate("/board");
                }}
              >
                {`Yes, give it`}
              </button>
              <button type="button" style={secondary} onClick={() => navigate("/board")}>
                Not now
              </button>
            </div>
          </>
        ),
      }}
    />
  );
}
