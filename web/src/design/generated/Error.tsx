// Generated from design-source/Error.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";

export default function ErrorScreen() {
  return (
    <div
      style={{
        width: "390px",
        height: "var(--screen-height, 844px)",
        boxSizing: "border-box",
        background: "#F3F5FA",
        fontFamily: "'Manrope',sans-serif",
        color: "#0F1B33",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflowX: "hidden",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          flex: "1",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "safe center",
          padding: "0 24px",
          textAlign: "center",
          minHeight: "0",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            width: "104px",
            height: "104px",
            borderRadius: "52px",
            background: "#FBE3E0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#B3261E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path
              d="M12 3l10 18H2z"
            />
            <path
              d="M12 10v5M12 18h.01"
            />
          </svg>
        </div>
        <div
          style={{
            fontSize: "32px",
            lineHeight: "38px",
            fontWeight: "800",
            marginTop: "24px",
            letterSpacing: "-.8px",
          }}
        >
          {"Something went wrong"}
        </div>
        <div
          style={{
            fontSize: "16px",
            lineHeight: "24px",
            color: "#5B6579",
            marginTop: "8px",
          }}
        >
          {"This is on our side. Your words are saved, so nothing is lost."}
        </div>
      </div>
      <div
        style={{
          padding: "0 20px 32px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          flexShrink: "0",
        }}
      >
        <Link
          style={{
            width: "100%",
            height: "56px",
            borderRadius: "16px",
            background: "#14284B",
            color: "#fff",
            border: "0",
            boxShadow: "0 4px 12px rgba(20,40,75,.2)",
            fontSize: "16px",
            fontWeight: "700",
            fontFamily: "inherit",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            lineHeight: "24px",
            boxSizing: "border-box",
            textDecoration: "none",
          }}
          to="/speak"
        >
          {"Try again"}
        </Link>
        <Link
          style={{
            height: "44px",
            background: "transparent",
            border: "0",
            color: "#5B6579",
            fontSize: "14px",
            fontWeight: "700",
            fontFamily: "inherit",
            cursor: "pointer",
            lineHeight: "20px",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            boxSizing: "border-box",
            textDecoration: "none",
          }}
          to="/board"
        >
          {"Back to the board"}
        </Link>
      </div>
    </div>
  );
}
