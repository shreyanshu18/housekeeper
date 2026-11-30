// Generated from design-source/TypeIt.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode, MouseEvent } from "react";

export interface TypeItSlots {
  readonly "draft"?: ReactNode;
}

export interface TypeItActions {
  readonly "send"?: (event: MouseEvent<HTMLElement>) => void;
}

export default function TypeItScreen({ slots, actions }: { readonly slots?: TypeItSlots; readonly actions?: TypeItActions }) {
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
          padding: "56px 24px 8px",
          display: "flex",
          alignItems: "center",
          gap: "4px",
          flexShrink: "0",
        }}
      >
        <Link
          aria-label="Back"
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "22px",
            background: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#0F1B33",
            boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
          }}
          to="/board"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#0F1B33"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path
              d="M15 5l-7 7 7 7"
            />
          </svg>
        </Link>
        <div
          style={{
            flex: "1",
            textAlign: "center",
            fontSize: "20px",
            fontWeight: "800",
            paddingRight: "44px",
            lineHeight: "26px",
          }}
        >
          {"Type a task"}
        </div>
        <div
          style={{
            width: "0",
          }}
        />
      </div>
      <div
        style={{
          flex: "1",
          padding: "24px 24px 0",
          minHeight: "0",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            fontSize: "16px",
            lineHeight: "24px",
            color: "#5B6579",
            margin: "0 4px 16px",
          }}
        >
          {"Type it the way you would say it. I will do the rest."}
        </div>
        <div
          style={{
            background: "#fff",
            borderRadius: "24px",
            padding: "20px",
            minHeight: "140px",
            border: "2px solid #14284B",
            fontSize: "24px",
            lineHeight: "30px",
            fontWeight: "700",
            letterSpacing: "-.5px",
          }}
        >
          {slots?.["draft"] ?? (
            <>
            {"Pay the electricity bill by Friday"}
            <span
              style={{
                color: "#F0B94D",
              }}
            >
              {"|"}
            </span>
            </>
          )}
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
          to="/speak/working"
          onClick={actions?.["send"]}
        >
          {"Send"}
        </Link>
        <Link
          style={{
            height: "44px",
            background: "transparent",
            border: "0",
            color: "#25488A",
            fontSize: "14px",
            fontWeight: "800",
            fontFamily: "inherit",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            lineHeight: "20px",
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
            stroke="#25488A"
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
          {"Use voice instead"}
        </Link>
      </div>
    </div>
  );
}
