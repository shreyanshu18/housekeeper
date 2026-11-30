// Generated from design-source/Reassigned.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";

export default function ReassignedScreen() {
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
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "32px",
              background: "#D3EDDB",
              color: "#1F6B3A",
              fontSize: "16px",
              fontWeight: "800",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: "none",
              lineHeight: "24px",
            }}
          >
            {"R"}
          </div>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#5B6579"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path
              d="M9 5l7 7-7 7"
            />
          </svg>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "32px",
              background: "#FAD9D5",
              color: "#8A2E26",
              fontSize: "16px",
              fontWeight: "800",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: "none",
              lineHeight: "24px",
            }}
          >
            {"M"}
          </div>
        </div>
        <div
          style={{
            fontSize: "32px",
            lineHeight: "38px",
            fontWeight: "800",
            letterSpacing: "-.8px",
            marginTop: "28px",
          }}
        >
          {"No problem"}
        </div>
        <div
          style={{
            fontSize: "16px",
            lineHeight: "24px",
            color: "#5B6579",
            marginTop: "8px",
          }}
        >
          {"I asked Mum to buy the milk instead. Papa has been told."}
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
        <div
          style={{
            textAlign: "center",
            fontSize: "14px",
            color: "#5B6579",
            paddingBottom: "8px",
            lineHeight: "20px",
          }}
        >
          {"Mum was picked because she is free this evening."}
        </div>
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
          to="/board"
        >
          {"Close"}
        </Link>
      </div>
    </div>
  );
}
