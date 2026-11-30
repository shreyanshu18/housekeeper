// Generated from design-source/MicPrimer.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { MouseEvent } from "react";

export interface MicPrimerActions {
  readonly "allow"?: (event: MouseEvent<HTMLElement>) => void;
}

export default function MicPrimerScreen({ actions }: { readonly actions?: MicPrimerActions }) {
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
            boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
          }}
          to="/"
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
            display: "flex",
            gap: "4px",
            flex: "1",
            padding: "0 16px",
          }}
        >
          <div
            style={{
              flex: "1",
              height: "5px",
              borderRadius: "3px",
              background: "#14284B",
            }}
          />
          <div
            style={{
              flex: "1",
              height: "5px",
              borderRadius: "3px",
              background: "#E3E7F0",
            }}
          />
          <div
            style={{
              flex: "1",
              height: "5px",
              borderRadius: "3px",
              background: "#E3E7F0",
            }}
          />
          <div
            style={{
              flex: "1",
              height: "5px",
              borderRadius: "3px",
              background: "#E3E7F0",
            }}
          />
        </div>
        <div
          style={{
            width: "44px",
          }}
        />
      </div>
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
            stroke="#14284B"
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
          {"This app listens to you"}
        </div>
        <div
          style={{
            fontSize: "16px",
            lineHeight: "24px",
            color: "#5B6579",
            marginTop: "10px",
          }}
        >
          {"Everything starts with your voice. Allow the microphone to begin."}
        </div>
        <div
          style={{
            width: "100%",
            marginTop: "28px",
            background: "#fff",
            borderRadius: "24px",
            padding: "4px 16px",
            textAlign: "left",
            boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              minHeight: "56px",
              borderBottom: "1px solid #E3E7F0",
              fontSize: "14px",
              fontWeight: "500",
              lineHeight: "20px",
            }}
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
            {"Say tasks in Hindi, English or both"}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              minHeight: "56px",
              borderBottom: "1px solid #E3E7F0",
              fontSize: "14px",
              fontWeight: "500",
              lineHeight: "20px",
            }}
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
                x="5"
                y="11"
                width="14"
                height="10"
                rx="2"
              />
              <path
                d="M8 11V8a4 4 0 018 0v3"
              />
            </svg>
            {"We don't keep the audio"}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              minHeight: "56px",
              borderBottom: "1px solid transparent",
              fontSize: "14px",
              fontWeight: "500",
              lineHeight: "20px",
            }}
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
              <path
                d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z"
              />
            </svg>
            {"I work out who, what and when"}
          </div>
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
          to="/onboarding/family"
          onClick={actions?.["allow"]}
        >
          {"Allow microphone"}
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
          to="/onboarding/family"
        >
          {"Not now"}
        </Link>
      </div>
    </div>
  );
}
