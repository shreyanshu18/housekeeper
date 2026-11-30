import { Link } from "react-router-dom";
import { colors, shadows } from "../design/tokens";

/** Shown for an address that does not exist in the app. */
export default function NotFoundScreen() {
  return (
    <div style={{ minHeight: "var(--screen-height, 844px)", background: colors.surface, padding: "120px 24px 32px", display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{ fontSize: "32px", lineHeight: "38px", fontWeight: 800, letterSpacing: "-0.8px" }}>Page not found</div>
      <div style={{ fontSize: "16px", lineHeight: "24px", color: colors.muted }}>
        This address does not lead anywhere in Housekeeper. Your tasks are safe.
      </div>
      <Link
        to="/"
        style={{
          marginTop: "12px",
          height: "56px",
          borderRadius: "16px",
          background: colors.navy,
          color: "#fff",
          fontSize: "16px",
          fontWeight: 700,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textDecoration: "none",
          boxShadow: shadows.button,
        }}
      >
        Back to the start
      </Link>
    </div>
  );
}
