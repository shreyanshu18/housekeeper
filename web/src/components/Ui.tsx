import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import { colors, shadows } from "../design/tokens";
import { ownerInitial, ownerTone } from "../domain/owners";
import { MicIcon } from "./icons";

/** The shared look of the real screens: the design's background, cards and buttons. */
export function Page({ children }: { readonly children: ReactNode }) {
  return (
    <div style={{ minHeight: "var(--screen-height, 844px)", background: colors.surface, display: "flex", flexDirection: "column", color: colors.ink }}>
      {children}
    </div>
  );
}

export function Header({ title, backTo, right }: { readonly title: string; readonly backTo: string; readonly right?: ReactNode }) {
  return (
    <div style={{ padding: "56px 24px 8px", display: "flex", alignItems: "center", gap: "8px" }}>
      <Link
        to={backTo}
        aria-label="Back"
        style={{
          width: "44px",
          height: "44px",
          borderRadius: "22px",
          background: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: shadows.card,
          flex: "none",
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={colors.ink} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </Link>
      <div style={{ flex: 1, fontSize: "20px", fontWeight: 800, lineHeight: "26px", textAlign: "center" }}>{title}</div>
      <div style={{ width: "44px", display: "flex", justifyContent: "flex-end" }}>{right}</div>
    </div>
  );
}

export function Title({ children }: { readonly children: ReactNode }) {
  return <h1 style={{ margin: 0, fontSize: "32px", lineHeight: "38px", fontWeight: 800, letterSpacing: "-0.8px" }}>{children}</h1>;
}

export function Lead({ children }: { readonly children: ReactNode }) {
  return <p style={{ margin: 0, fontSize: "16px", lineHeight: "24px", color: colors.muted }}>{children}</p>;
}

export function Label({ children }: { readonly children: ReactNode }) {
  return (
    <div style={{ fontSize: "12px", fontWeight: 800, letterSpacing: "1px", textTransform: "uppercase", color: colors.muted, margin: "8px 4px 0" }}>
      {children}
    </div>
  );
}

export function Card({ children, style }: { readonly children: ReactNode; readonly style?: CSSProperties }) {
  return (
    <div style={{ background: "#fff", borderRadius: "24px", padding: "16px", boxShadow: shadows.card, ...style }}>{children}</div>
  );
}

const buttonBase: CSSProperties = {
  width: "100%",
  height: "56px",
  borderRadius: "16px",
  fontSize: "16px",
  fontWeight: 700,
  fontFamily: "inherit",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textDecoration: "none",
  boxSizing: "border-box",
};

export function Button({
  children,
  onClick,
  to,
  variant = "primary",
  disabled = false,
}: {
  readonly children: ReactNode;
  readonly onClick?: () => void;
  readonly to?: string;
  readonly variant?: "primary" | "secondary" | "danger";
  readonly disabled?: boolean;
}) {
  const style: CSSProperties =
    variant === "primary"
      ? { ...buttonBase, background: colors.navy, color: "#fff", border: 0, boxShadow: shadows.button }
      : variant === "danger"
        ? { ...buttonBase, background: colors.danger, color: "#fff", border: 0 }
        : { ...buttonBase, background: "#fff", color: colors.ink, border: `1px solid ${colors.hairline}` };
  const finalStyle = { ...style, opacity: disabled ? 0.5 : 1 };
  if (to !== undefined) {
    return (
      <Link to={to} style={finalStyle}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} disabled={disabled} style={finalStyle}>
      {children}
    </button>
  );
}

export function Avatar({ name, size = 40 }: { readonly name: string | null; readonly size?: number }) {
  const tone = ownerTone(name);
  return (
    <div
      aria-hidden="true"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: `${size / 2}px`,
        background: tone.background,
        color: tone.text,
        fontSize: "14px",
        fontWeight: 800,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none",
      }}
    >
      {ownerInitial(name)}
    </div>
  );
}

export function Switch({ on, onChange, label }: { readonly on: boolean; readonly onChange: (next: boolean) => void; readonly label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      style={{
        width: "52px",
        height: "32px",
        borderRadius: "16px",
        border: 0,
        background: on ? colors.success : colors.hairline,
        position: "relative",
        cursor: "pointer",
        flex: "none",
        padding: 0,
      }}
    >
      <span
        style={{
          position: "absolute",
          top: "4px",
          left: on ? "24px" : "4px",
          width: "24px",
          height: "24px",
          borderRadius: "12px",
          background: "#fff",
          transition: "left 150ms ease",
        }}
      />
    </button>
  );
}

/** Bottom bar from the design: Board and Family, with the microphone in the middle. */
export function TabBar({ active }: { readonly active: "board" | "family" }) {
  const tab = (to: string, label: string, key: "board" | "family", icon: ReactNode) => (
    <Link
      to={to}
      aria-current={active === key ? "page" : undefined}
      style={{
        flex: 1,
        height: "56px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "4px",
        color: active === key ? colors.navy : colors.muted,
        fontSize: "12px",
        fontWeight: 700,
        textDecoration: "none",
      }}
    >
      {icon}
      {label}
    </Link>
  );
  return (
    <nav aria-label="Main" style={{ background: "#fff", borderRadius: "28px 28px 0 0", padding: "8px 24px 24px", display: "flex", alignItems: "center", boxShadow: shadows.card }}>
      {tab(
        "/board",
        "Board",
        "board",
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6h-6v6H5a1 1 0 01-1-1z" />
        </svg>,
      )}
      <div style={{ width: "88px", display: "flex", justifyContent: "center" }}>
        <Link
          to="/speak"
          aria-label="Add by speaking"
          style={{
            width: "68px",
            height: "68px",
            borderRadius: "34px",
            background: colors.navy,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: "-36px",
            boxShadow: `0 0 0 4px ${colors.goldSoft}, 0 6px 14px rgba(20,40,75,.22)`,
          }}
        >
          <MicIcon size={24} color="#fff" />
        </Link>
      </div>
      {tab(
        "/family",
        "Family",
        "family",
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6M16 5a3.5 3.5 0 010 7M18.5 14.5c2 .8 3 2.8 3 5.5" />
        </svg>,
      )}
    </nav>
  );
}
