import type { CSSProperties, ReactNode } from "react";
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

/** The value text at the end of a settings row ("8:00 AM"). */
export const settingsValue: CSSProperties = { fontSize: "14px", color: "#5B6579", fontWeight: 500, lineHeight: "20px" };
