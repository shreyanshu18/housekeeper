import type { MouseEvent } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import GeneratedClarify from "../design/generated/Clarify";
import { unassignedOpen } from "../domain/assign";
import { ownerInitial, ownerTone } from "../domain/owners";
import { useTasks } from "../store/tasks";

/** "Pay the electricity bill" -> "pay the electricity bill", for "Who should …?" */
function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

/**
 * The design's one question (C5): asked only when nobody said a name and nobody has done
 * this kind of task before. Tapping a person, or saying "give it to Mum", sets the owner,
 * and the next task like it goes to them without asking.
 */
export default function ClarifyScreen() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { tasks, members, setOwner } = useTasks();
  const requested = params.get("id");
  const task =
    (requested !== null ? tasks.find((item) => item.id === requested && item.doneAt === null && item.owner === null) : undefined) ??
    unassignedOpen(tasks)[0];

  if (task === undefined) {
    return <Navigate to="/board" replace />;
  }

  function sayName(event: MouseEvent<HTMLElement>) {
    event.preventDefault();
    navigate("/speak");
  }

  return (
    <GeneratedClarify
      slots={{
        said: (
          <>
            You said <b style={{ color: "#0F1B33" }}>"{task.title}"</b>
          </>
        ),
        question: `Who should ${lowerFirst(task.title)}?`,
        reason: "Nobody has done this before, so I can't tell.",
        members: (
          <>
            {members.map((member) => {
              const tone = ownerTone(member);
              return (
                <button
                  key={member}
                  type="button"
                  onClick={() => {
                    setOwner(task.id, member);
                    navigate("/board", { replace: true });
                  }}
                  style={{
                    height: "88px",
                    borderRadius: "24px",
                    border: 0,
                    background: "#fff",
                    color: "#0F1B33",
                    fontSize: "16px",
                    fontWeight: 800,
                    fontFamily: "inherit",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
                    lineHeight: "24px",
                  }}
                >
                  <span
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "20px",
                      background: tone.background,
                      color: tone.text,
                      fontSize: "14px",
                      fontWeight: 800,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      lineHeight: "20px",
                    }}
                  >
                    {ownerInitial(member)}
                  </span>
                  {member}
                </button>
              );
            })}
          </>
        ),
      }}
      actions={{ "say-name": sayName }}
    />
  );
}
