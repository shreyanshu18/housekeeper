import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import { colors, shadows } from "../design/tokens";

/** Shared frame for the account pages, in the same style as the onboarding screens. */
export function AuthLayout({
  title,
  intro,
  backTo,
  children,
}: {
  readonly title: string;
  readonly intro: string;
  readonly backTo: string;
  readonly children: ReactNode;
}) {
  return (
    <div style={{ minHeight: "var(--screen-height, 844px)", background: colors.surface, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "56px 24px 8px", display: "flex", alignItems: "center" }}>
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
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={colors.ink} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
      </div>
      <div style={{ padding: "16px 24px 32px", display: "flex", flexDirection: "column", gap: "16px" }}>
        <h1 style={{ margin: 0, fontSize: "32px", lineHeight: "38px", fontWeight: 800, letterSpacing: "-0.8px" }}>{title}</h1>
        <p style={{ margin: 0, fontSize: "16px", lineHeight: "24px", color: colors.muted }}>{intro}</p>
        {children}
      </div>
    </div>
  );
}

export const fieldLabel: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  fontSize: "14px",
  fontWeight: 700,
  color: colors.muted,
};

export const fieldInput: CSSProperties = {
  width: "100%",
  minHeight: "56px",
  padding: "0 16px",
  borderRadius: "16px",
  border: `1px solid ${colors.hairline}`,
  background: "#fff",
  fontSize: "16px",
  color: colors.ink,
  fontFamily: "inherit",
};

export const primaryButton: CSSProperties = {
  width: "100%",
  height: "56px",
  borderRadius: "16px",
  border: 0,
  background: colors.navy,
  color: "#fff",
  fontSize: "16px",
  fontWeight: 700,
  fontFamily: "inherit",
  cursor: "pointer",
  boxShadow: shadows.button,
};

export const secondaryButton: CSSProperties = {
  ...primaryButton,
  background: "#fff",
  color: colors.ink,
  border: `1px solid ${colors.hairline}`,
  boxShadow: "none",
};

export function ErrorNote({ message }: { readonly message: string | null }) {
  if (message === null) {
    return null;
  }
  return (
    <div role="alert" style={{ fontSize: "14px", lineHeight: "20px", color: colors.danger, fontWeight: 600 }}>
      {message}
    </div>
  );
}

export function Hint({ children }: { readonly children: ReactNode }) {
  return <span style={{ fontSize: "13px", lineHeight: "18px", color: colors.muted, fontWeight: 500 }}>{children}</span>;
}
