// Generated from design-source/NotUnderstood.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";

export default function NotUnderstoodScreen() {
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
            background: "#FFF1D2",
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
            stroke="#6B4500"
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
          {"I did not catch that"}
        </div>
        <div
          style={{
            fontSize: "16px",
            lineHeight: "24px",
            color: "#5B6579",
            marginTop: "8px",
          }}
        >
          {"Say it again, a little slower. Or type it."}
        </div>
        <div
          style={{
            width: "100%",
            marginTop: "20px",
            background: "#fff",
            borderRadius: "16px",
            padding: "16px",
            fontSize: "20px",
            lineHeight: "26px",
            textAlign: "left",
            boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
          }}
        >
          {"Remind ... buy ... tomorrow"}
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
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect
              x="9"
              y="3"
              width="6"
              height="11"
              rx="3"
            />
            <path
              d="M5 11a7 7 0 0014 0M12 18v3"
            />
          </svg>
          {"Try again"}
        </Link>
        <Link
          style={{
            width: "100%",
            height: "56px",
            borderRadius: "16px",
            background: "#fff",
            color: "#0F1B33",
            border: "1px solid #E3E7F0",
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
          to="/type"
        >
          {"Type it instead"}
        </Link>
      </div>
    </div>
  );
}
