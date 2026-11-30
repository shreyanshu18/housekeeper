// Generated from design-source/Done.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

export interface DoneSlots {
  readonly "done-message"?: ReactNode;
}

export default function DoneScreen({ slots }: { readonly slots?: DoneSlots }) {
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
            width: "112px",
            height: "112px",
            borderRadius: "56px",
            background: "#FFF1D2",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "76px",
              height: "76px",
              borderRadius: "38px",
              background: "#F0B94D",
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
              stroke="#0F1B33"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path
                d="M5 12l5 5 9-10"
              />
            </svg>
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
          {"All done"}
        </div>
        <div
          style={{
            fontSize: "16px",
            lineHeight: "24px",
            color: "#5B6579",
            marginTop: "8px",
          }}
        >
          {slots?.["done-message"] ?? (
            <>
            {"Papa has been told that milk is sorted."}
            </>
          )}
        </div>
      </div>
      <div
        style={{
          padding: "0 20px 32px",
          flexShrink: "0",
        }}
      >
        <div
          style={{
            fontSize: "14px",
            textAlign: "center",
            color: "#5B6579",
            marginBottom: "12px",
            lineHeight: "20px",
          }}
        >
          {"Want to add tasks of your own?"}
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
          {"Open the board"}
        </Link>
      </div>
    </div>
  );
}
