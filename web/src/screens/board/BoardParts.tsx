import { designShadow } from "../designBits";

export type Scope = "everyone" | "mine";

/** The design's Everyone / Mine switch. */
export function ScopeSwitch({ value, onChange }: { readonly value: Scope; readonly onChange: (next: Scope) => void }) {
  const option = (scope: Scope, label: string) => {
    const active = value === scope;
    return (
      <button
        type="button"
        className="hk-hit"
        aria-pressed={active}
        onClick={() => onChange(scope)}
        style={{
          height: "38px",
          padding: "0 16px",
          borderRadius: "19px",
          border: 0,
          background: active ? "#fff" : "transparent",
          color: active ? "#0F1B33" : "#5B6579",
          fontSize: "14px",
          fontWeight: active ? 800 : 700,
          lineHeight: "20px",
          boxShadow: active ? designShadow : "none",
          cursor: "pointer",
          fontFamily: "inherit",
        }}
      >
        {label}
      </button>
    );
  };
  return (
    <>
      {option("everyone", "Everyone")}
      {option("mine", "Mine")}
    </>
  );
}

/** Asks which family member this phone belongs to, so Mine can show their tasks. */
export function WhoAreYou({ members, onPick }: { readonly members: readonly string[]; readonly onPick: (member: string) => void }) {
  return (
    <div style={{ background: "#fff", borderRadius: "24px", boxShadow: designShadow, padding: "16px", marginBottom: "12px" }}>
      <div style={{ fontSize: "16px", fontWeight: 800, lineHeight: "24px" }}>Who are you?</div>
      <div style={{ fontSize: "14px", lineHeight: "20px", color: "#5B6579", marginBottom: "12px" }}>Pick your name. Mine will then show only your tasks.</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {members.map((member) => (
          <button
            key={member}
            type="button"
            onClick={() => onPick(member)}
            style={{ height: "38px", padding: "0 14px", borderRadius: "19px", border: "1px solid #E3E7F0", background: "#fff", color: "#0F1B33", fontSize: "14px", fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}
          >
            {member}
          </button>
        ))}
      </div>
    </div>
  );
}

export const emptyNote = { fontSize: "16px", lineHeight: "24px", color: "#5B6579", padding: "24px 4px" } as const;
