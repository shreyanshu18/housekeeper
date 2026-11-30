import { useState } from "react";
import { Link } from "react-router-dom";
import GeneratedFamily from "../design/generated/Family";
import { openCounts } from "../domain/assign";
import { DEFAULT_MEMBERS } from "../domain/owners";
import type { Task } from "../domain/task";
import { useTasks } from "../store/tasks";
import { Chevron, MemberAvatar, designCardButton } from "./designBits";

/** "Buy milk, Dadi's medicine": the last two different things a person was given. */
export function usuallyHandles(member: string, tasks: readonly Task[]): string {
  const titles: string[] = [];
  for (const task of [...tasks].sort((a, b) => b.createdAt - a.createdAt)) {
    if (task.owner === member && !titles.includes(task.title)) {
      titles.push(task.title);
    }
    if (titles.length === 2) {
      break;
    }
  }
  if (titles.length === 0) {
    return "Nothing yet";
  }
  return titles.join(", ");
}

const smallAction = {
  height: "36px",
  padding: "0 14px",
  borderRadius: "18px",
  border: "1px solid #E3E7F0",
  background: "#fff",
  color: "#0F1B33",
  fontSize: "14px",
  fontWeight: 700,
  fontFamily: "inherit",
  cursor: "pointer",
} as const;

/**
 * The design's Family screen (F1): who is in the family, what each person usually
 * handles, and how many tasks each has open. Tapping a person shows "This is me" and,
 * for people added here, "Remove".
 */
export default function FamilyScreen() {
  const { members, tasks, me, setMe, removeMember, prefs } = useTasks();
  const [open, setOpen] = useState<string | null>(null);
  const counts = openCounts(tasks, members);

  return (
    <GeneratedFamily
      slots={{
        "family-list": (
          <>
            <div style={{ fontSize: "14px", lineHeight: "20px", color: "#5B6579", margin: "0 4px 12px" }}>
              What each person usually handles. I learn this from what you say.
            </div>
            {members.map((member) => {
              const isOpen = open === member;
              const removable = prefs.members.includes(member) && !(DEFAULT_MEMBERS as readonly string[]).includes(member);
              return (
                <div key={member}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : member)}
                    style={{ ...designCardButton, marginBottom: isOpen ? "6px" : "10px" }}
                  >
                    <MemberAvatar name={member} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: "16px", lineHeight: "24px", fontWeight: 800 }}>{me === member ? `${member} (you)` : member}</div>
                      <div style={{ fontSize: "14px", lineHeight: "20px", color: "#5B6579", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {`${usuallyHandles(member, tasks)} · ${counts.get(member) ?? 0} open`}
                      </div>
                    </div>
                    <Chevron open={isOpen} />
                  </button>
                  {isOpen ? (
                    <div style={{ display: "flex", gap: "8px", padding: "0 8px 12px" }}>
                      {me === member ? (
                        <button type="button" style={smallAction} onClick={() => setMe(null)}>
                          This is not me
                        </button>
                      ) : (
                        <button type="button" style={smallAction} onClick={() => setMe(member)}>
                          This is me
                        </button>
                      )}
                      {removable ? (
                        <button type="button" style={{ ...smallAction, color: "#B3261E" }} onClick={() => removeMember(member)}>
                          Remove
                        </button>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              );
            })}
            <Link
              to="/family/assign"
              style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", borderRadius: "24px", background: "#FFF1D2", color: "#6B4500", fontSize: "16px", fontWeight: 800, lineHeight: "24px", textDecoration: "none" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B4500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z" />
              </svg>
              <span style={{ flex: 1 }}>How I assign tasks</span>
              <Chevron color="#6B4500" />
            </Link>
            <Link
              to="/onboarding/family?from=family"
              className="hk-hit"
              style={{ display: "block", textAlign: "center", margin: "14px 0 0", fontSize: "14px", fontWeight: 700, lineHeight: "20px", color: "#25488A", textDecoration: "none" }}
            >
              Add someone by voice
            </Link>
          </>
        ),
      }}
    />
  );
}
