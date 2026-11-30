// Generated from design-source/TaskLink.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode, MouseEvent } from "react";

export interface TaskLinkSlots {
  readonly "invite-avatar"?: ReactNode;
  readonly "invite-greeting"?: ReactNode;
  readonly "invite-title"?: ReactNode;
  readonly "invite-chips"?: ReactNode;
}

export interface TaskLinkActions {
  readonly "invite-done"?: (event: MouseEvent<HTMLElement>) => void;
}

export default function TaskLinkScreen({ slots, actions }: { readonly slots?: TaskLinkSlots; readonly actions?: TaskLinkActions }) {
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
          padding: "56px 24px 0",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "14px",
          fontWeight: "700",
          color: "#5B6579",
          lineHeight: "20px",
          flexShrink: "0",
        }}
      >
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "12px",
            background: "#14284B",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#F0B94D"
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
        {"Sharma family"}
      </div>
      <div
        style={{
          flex: "1",
          padding: "0 20px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "safe center",
          minHeight: "0",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            background: "#fff",
            borderRadius: "28px",
            padding: "24px",
            boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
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
              {slots?.["invite-avatar"] ?? (
                <>
                {"R"}
                </>
              )}
            </div>
            <div
              style={{
                fontSize: "16px",
                fontWeight: "700",
                lineHeight: "24px",
              }}
            >
              {slots?.["invite-greeting"] ?? (
                <>
                {"Hi Rohan, you have a task"}
                </>
              )}
            </div>
          </div>
          <div
            style={{
              fontSize: "32px",
              lineHeight: "38px",
              fontWeight: "800",
              letterSpacing: "-.8px",
              marginTop: "20px",
            }}
          >
            {slots?.["invite-title"] ?? (
              <>
              {"Buy milk"}
              </>
            )}
          </div>
          <div
            style={{
              display: "flex",
              gap: "8px",
              marginTop: "14px",
            }}
          >
            {slots?.["invite-chips"] ?? (
              <>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                  height: "28px",
                  padding: "0 8px",
                  borderRadius: "14px",
                  background: "#EEF2FA",
                  color: "#25488A",
                  border: "1px solid #EEF2FA",
                  fontSize: "12px",
                  fontWeight: "700",
                  lineHeight: "16px",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#25488A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                  />
                  <path
                    d="M12 7v5l3 2"
                  />
                </svg>
                {"Today, evening"}
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                  height: "28px",
                  padding: "0 8px",
                  borderRadius: "14px",
                  background: "#EEF2FA",
                  color: "#25488A",
                  border: "1px solid #EEF2FA",
                  fontSize: "12px",
                  fontWeight: "700",
                  lineHeight: "16px",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#25488A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle
                    cx="12"
                    cy="8"
                    r="4"
                  />
                  <path
                    d="M4 21c0-4 3.500-6 8-6s8 2 8 6"
                  />
                </svg>
                {"Papa said it"}
              </span>
              </>
            )}
          </div>
        </div>
      </div>
      <div
        style={{
          padding: "0 20px 32px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          flexShrink: "0",
        }}
      >
        <Link
          style={{
            width: "100%",
            height: "64px",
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
          to="/invite/done"
          onClick={actions?.["invite-done"]}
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
            <path
              d="M5 12l5 5 9-10"
            />
          </svg>
          {"Done"}
        </Link>
        <Link
          style={{
            height: "56px",
            borderRadius: "16px",
            border: "1px solid #E3E7F0",
            background: "#fff",
            color: "#0F1B33",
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
          to="/invite/reassigned"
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
          {"Say \"later\" or \"I can't\""}
        </Link>
      </div>
    </div>
  );
}
