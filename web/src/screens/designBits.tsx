import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ownerInitial, ownerTone } from "../domain/owners";

/**
 * Pieces repeated across the design's screens, with the design's exact values, so the
 * live screens look the same as the canvas.
 */

export const designShadow = "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)";

/** The white rounded row card used for people and tasks. */
export const designCard: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  padding: "12px",
  marginBottom: "10px",
  background: "#fff",
  borderRadius: "24px",
  boxShadow: designShadow,
};

/** The same card as a button, for rows that do something when tapped. */
export const designCardButton: CSSProperties = {
  ...designCard,
  width: "100%",
  boxSizing: "border-box",
  border: 0,
  fontFamily: "inherit",
  color: "#0F1B33",
  textAlign: "left",
  cursor: "pointer",
};

/** The navy pill button ("Send", "Invite"). */
export const designPill: CSSProperties = {
  height: "44px",
  padding: "0 16px",
  borderRadius: "22px",
  border: 0,
  background: "#14284B",
  color: "#fff",
  fontSize: "14px",
  fontWeight: 700,
  fontFamily: "inherit",
  cursor: "pointer",
  lineHeight: "20px",
  flex: "none",
};

/** The small uppercase section label ("NOTIFICATIONS"). */
export const designSectionLabel: CSSProperties = {
  fontSize: "12px",
  fontWeight: 800,
  color: "#5B6579",
  letterSpacing: "1px",
  textTransform: "uppercase",
  margin: "20px 4px 8px",
  lineHeight: "16px",
};

/** A person's coloured circle with their first letter, at the design's two sizes. */
export function MemberAvatar({ name, size = 48 }: { readonly name: string | null; readonly size?: 40 | 48 }) {
  const tone = ownerTone(name);
  return (
    <span
      aria-hidden="true"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: `${size / 2}px`,
        background: tone.background,
        color: tone.text,
        fontSize: size === 48 ? "16px" : "14px",
        fontWeight: 800,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none",
        lineHeight: size === 48 ? "24px" : "20px",
      }}
    >
      {ownerInitial(name)}
    </span>
  );
}

/** The design's on/off switch. */
export function DesignSwitch({ on, label, onChange }: { readonly on: boolean; readonly label: string; readonly onChange: (next: boolean) => void }) {
  return (
    <button
      type="button"
      className="hk-hit"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      style={{ width: "52px", height: "32px", borderRadius: "16px", border: 0, padding: 0, background: on ? "#14284B" : "#E3E7F0", position: "relative", flex: "none", cursor: "pointer" }}
    >
      <span
        style={{ position: "absolute", top: "3px", left: on ? "22px" : "3px", width: "26px", height: "26px", borderRadius: "13px", background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,.25)", transition: "left 150ms ease" }}
      />
    </button>
  );
}

/** The chevron at the end of a row. */
export function Chevron({ color = "#5B6579", open = false }: { readonly color?: string; readonly open?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", transform: open ? "rotate(90deg)" : "none", transition: "transform 150ms ease" }}>
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

/** A settings row: icon tile, label and a value or control at the end. */
export function SettingsRow({ icon, label, last = false, children }: { readonly icon: ReactNode; readonly label: string; readonly last?: boolean; readonly children?: ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "60px", padding: "0 16px", borderBottom: last ? "none" : "1px solid #E3E7F0" }}>
      <div style={{ width: "36px", height: "36px", borderRadius: "12px", background: "#EEF2FA", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>{icon}</div>
      <div style={{ flex: 1, fontSize: "16px", fontWeight: 700, lineHeight: "24px" }}>{label}</div>
      {children}
    </div>
  );
}

/** A task row as the Board and Week view draw it: owner, title, time and a done button. */
export function DesignTaskCard({
  task,
  when,
  onToggle,
}: {
  readonly task: { readonly id: string; readonly title: string; readonly owner: string | null; readonly doneAt: number | null };
  readonly when: string;
  readonly onToggle: () => void;
}) {
  const done = task.doneAt !== null;
  return (
    <div style={designCard}>
      <MemberAvatar name={task.owner} size={40} />
      <Link to={`/task?id=${encodeURIComponent(task.id)}`} style={{ flex: 1, minWidth: 0, textDecoration: "none", color: "inherit" }}>
        <div style={{ fontSize: "16px", lineHeight: "24px", fontWeight: 700, color: done ? "#5B6579" : "#0F1B33", textDecoration: done ? "line-through" : "none" }}>{task.title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "4px", fontSize: "14px", color: "#5B6579", fontWeight: 500, lineHeight: "20px" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B6579" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          {when}
        </div>
      </Link>
      <button
        type="button"
        aria-label={`Mark ${task.title} ${done ? "not done" : "done"}`}
        aria-pressed={done}
        onClick={onToggle}
        style={{ width: "44px", height: "44px", borderRadius: "22px", border: `2px solid ${done ? "#1F7A4D" : "#E3E7F0"}`, background: done ? "#DFF3E7" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flex: "none" }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={done ? "#1F7A4D" : "#5B6579"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12l5 5 9-10" />
        </svg>
      </button>
    </div>
  );
}

/** The design's gold note card with an icon ("Gas is due in 2 days", clashes). */
export function GoldNote({ icon, title, line }: { readonly icon: ReactNode; readonly title: string; readonly line: string }) {
  return (
    <div style={{ background: "#FFF1D2", borderRadius: "24px", padding: "12px", marginBottom: "16px", display: "flex", gap: "12px", alignItems: "center" }}>
      <div style={{ width: "40px", height: "40px", borderRadius: "20px", background: "#F0B94D", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>{icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: "14px", lineHeight: "20px", fontWeight: 800, color: "#6B4500" }}>{title}</div>
        <div style={{ fontSize: "14px", lineHeight: "20px", color: "#6B4500", opacity: 0.8 }}>{line}</div>
      </div>
    </div>
  );
}

/** The design's sparkle icon, used for suggestions. */
export function SparkleIcon({ color = "#0F1B33", size = 20 }: { readonly color?: string; readonly size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z" />
    </svg>
  );
}

/** The value text at the end of a settings row ("8:00 AM"). */
export const settingsValue: CSSProperties = { fontSize: "14px", color: "#5B6579", fontWeight: 500, lineHeight: "20px" };
