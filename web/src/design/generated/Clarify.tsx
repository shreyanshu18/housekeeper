// Generated from design-source/Clarify.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode, MouseEvent } from "react";

export interface ClarifySlots {
  readonly "said"?: ReactNode;
  readonly "question"?: ReactNode;
  readonly "reason"?: ReactNode;
  readonly "members"?: ReactNode;
}

export interface ClarifyActions {
  readonly "say-name"?: (event: MouseEvent<HTMLElement>) => void;
}

export default function ClarifyScreen({ slots, actions }: { readonly slots?: ClarifySlots; readonly actions?: ClarifyActions }) {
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
          padding: "64px 24px 0",
          fontSize: "12px",
          fontWeight: "800",
          color: "#5B6579",
          letterSpacing: "1px",
          textTransform: "uppercase",
          lineHeight: "16px",
          flexShrink: "0",
        }}
      >
        {"One quick question"}
      </div>
      <div
        style={{
          padding: "12px 24px 0",
          flexShrink: "0",
        }}
      >
        <div
          style={{
            background: "#fff",
            borderRadius: "24px",
            padding: "16px",
            fontSize: "16px",
            lineHeight: "24px",
            color: "#5B6579",
            boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
          }}
        >
          {slots?.["said"] ?? (
            <>
            {"You said "}
            <b
              style={{
                color: "#0F1B33",
              }}
            >
              {"\"Pay the electricity bill by Friday\""}
            </b>
            </>
          )}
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
          {slots?.["question"] ?? (
            <>
            {"Who should pay the electricity bill?"}
            </>
          )}
        </div>
        <div
          style={{
            fontSize: "14px",
            color: "#5B6579",
            marginTop: "8px",
            lineHeight: "20px",
          }}
        >
          {slots?.["reason"] ?? (
            <>
            {"Nobody has done this before, so I can't tell."}
            </>
          )}
        </div>
      </div>
      <div
        style={{
          flex: "1",
          padding: "0 20px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "8px",
          alignContent: "safe center",
          minHeight: "0",
          overflowY: "auto",
        }}
      >
        {slots?.["members"] ?? (
          <>
          <Link
            style={{
              height: "88px",
              borderRadius: "24px",
              border: "0",
              background: "#fff",
              color: "#0F1B33",
              fontSize: "16px",
              fontWeight: "800",
              fontFamily: "inherit",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
              lineHeight: "24px",
              boxSizing: "border-box",
              textDecoration: "none",
            }}
            to="/board/saved"
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "20px",
                background: "#D6E4FA",
                color: "#1D4E9E",
                fontSize: "14px",
                fontWeight: "800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "none",
                lineHeight: "20px",
              }}
            >
              {"P"}
            </div>
            {"Papa"}
          </Link>
          <Link
            style={{
              height: "88px",
              borderRadius: "24px",
              border: "0",
              background: "#fff",
              color: "#0F1B33",
              fontSize: "16px",
              fontWeight: "800",
              fontFamily: "inherit",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
              lineHeight: "24px",
              boxSizing: "border-box",
              textDecoration: "none",
            }}
            to="/board/saved"
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "20px",
                background: "#FAD9D5",
                color: "#8A2E26",
                fontSize: "14px",
                fontWeight: "800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "none",
                lineHeight: "20px",
              }}
            >
              {"M"}
            </div>
            {"Mum"}
          </Link>
          <Link
            style={{
              height: "88px",
              borderRadius: "24px",
              border: "0",
              background: "#fff",
              color: "#0F1B33",
              fontSize: "16px",
              fontWeight: "800",
              fontFamily: "inherit",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
              lineHeight: "24px",
              boxSizing: "border-box",
              textDecoration: "none",
            }}
            to="/board/saved"
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "20px",
                background: "#D3EDDB",
                color: "#1F6B3A",
                fontSize: "14px",
                fontWeight: "800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "none",
                lineHeight: "20px",
              }}
            >
              {"R"}
            </div>
            {"Rohan"}
          </Link>
          <Link
            style={{
              height: "88px",
              borderRadius: "24px",
              border: "0",
              background: "#fff",
              color: "#0F1B33",
              fontSize: "16px",
              fontWeight: "800",
              fontFamily: "inherit",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
              lineHeight: "24px",
              boxSizing: "border-box",
              textDecoration: "none",
            }}
            to="/board/saved"
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "20px",
                background: "#F8E6BF",
                color: "#7A5200",
                fontSize: "14px",
                fontWeight: "800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "none",
                lineHeight: "20px",
              }}
            >
              {"D"}
            </div>
            {"Dadi"}
          </Link>
          </>
        )}
      </div>
      <div
        style={{
          padding: "0 20px 32px",
          flexShrink: "0",
        }}
      >
        <Link
          style={{
            width: "100%",
            height: "56px",
            borderRadius: "16px",
            border: "0",
            background: "#14284B",
            color: "#fff",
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
          to="/board/saved"
          onClick={actions?.["say-name"]}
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
          {"Or say a name"}
        </Link>
        <div
          style={{
            textAlign: "center",
            fontSize: "14px",
            color: "#5B6579",
            marginTop: "12px",
            lineHeight: "20px",
          }}
        >
          {"I'll remember this next time."}
        </div>
      </div>
    </div>
  );
}
