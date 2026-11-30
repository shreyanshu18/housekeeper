// Generated from design-source/TaskDetail.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode, MouseEvent } from "react";

export interface TaskDetailSlots {
  readonly "due-chip"?: ReactNode;
  readonly "title"?: ReactNode;
  readonly "details"?: ReactNode;
  readonly "activity"?: ReactNode;
}

export interface TaskDetailActions {
  readonly "mark-done"?: (event: MouseEvent<HTMLElement>) => void;
}

export default function TaskDetailScreen({ slots, actions }: { readonly slots?: TaskDetailSlots; readonly actions?: TaskDetailActions }) {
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
          {"Task"}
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
            marginBottom: "8px",
          }}
        >
          {slots?.["due-chip"] ?? (
            <>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                height: "28px",
                padding: "0 8px",
                borderRadius: "14px",
                background: "#FFF1D2",
                color: "#6B4500",
                border: "1px solid #FFF1D2",
                fontSize: "12px",
                fontWeight: "700",
                lineHeight: "16px",
              }}
            >
              {"Due soon"}
            </span>
            </>
          )}
        </div>
        <div
          style={{
            fontSize: "32px",
            lineHeight: "38px",
            fontWeight: "800",
            letterSpacing: "-.8px",
          }}
        >
          {slots?.["title"] ?? (
            <>
            {"Rohan's parent meeting"}
            </>
          )}
        </div>
        <div
          style={{
            marginTop: "20px",
            background: "#fff",
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
          }}
        >
          {slots?.["details"] ?? (
            <>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                minHeight: "60px",
                padding: "0 16px",
                borderBottom: "1px solid #E3E7F0",
              }}
            >
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "12px",
                  background: "#EEF2FA",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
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
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                  />
                  <path
                    d="M12 7v5l3 2"
                  />
                </svg>
              </div>
              <div
                style={{
                  flex: "1",
                  fontSize: "14px",
                  color: "#5B6579",
                  fontWeight: "500",
                  lineHeight: "20px",
                }}
              >
                {"When"}
              </div>
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: "700",
                  lineHeight: "24px",
                }}
              >
                {"Today, 4:00 PM"}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                minHeight: "60px",
                padding: "0 16px",
                borderBottom: "1px solid #E3E7F0",
              }}
            >
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "12px",
                  background: "#EEF2FA",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "none",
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
                  <circle
                    cx="12"
                    cy="8"
                    r="4"
                  />
                  <path
                    d="M4 21c0-4 3.500-6 8-6s8 2 8 6"
                  />
                </svg>
              </div>
              <div
                style={{
                  flex: "1",
                  fontSize: "14px",
                  color: "#5B6579",
                  fontWeight: "500",
                  lineHeight: "20px",
                }}
              >
                {"Who"}
              </div>
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: "700",
                  lineHeight: "24px",
                }}
              >
                {"Papa"}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 16px",
                fontSize: "14px",
                lineHeight: "20px",
                color: "#6B4500",
                background: "#FFF1D2",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#6B4500"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z"
                />
              </svg>
              {"You said \"Papa goes to the parent meeting\"."}
            </div>
            </>
          )}
        </div>
        <div
          style={{
            fontSize: "12px",
            fontWeight: "800",
            color: "#5B6579",
            letterSpacing: "1px",
            textTransform: "uppercase",
            margin: "24px 4px 12px",
            lineHeight: "16px",
          }}
        >
          {"Activity"}
        </div>
        <div
          style={{
            padding: "0 4px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          {slots?.["activity"] ?? (
            <>
            <div
              style={{
                display: "flex",
                gap: "12px",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "16px",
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
              <div
                style={{
                  fontSize: "14px",
                  lineHeight: "20px",
                }}
              >
                <b>
                  {"Mum"}
                </b>
                {" said it, I saved it"}
                <div
                  style={{
                    color: "#5B6579",
                    fontSize: "12px",
                    lineHeight: "16px",
                  }}
                >
                  {"Yesterday, 9:12 PM"}
                </div>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                gap: "12px",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "16px",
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
              <div
                style={{
                  fontSize: "14px",
                  lineHeight: "20px",
                }}
              >
                <b>
                  {"Papa"}
                </b>
                {" was told"}
                <div
                  style={{
                    color: "#5B6579",
                    fontSize: "12px",
                    lineHeight: "16px",
                  }}
                >
                  {"Yesterday, 9:12 PM"}
                </div>
              </div>
            </div>
            </>
          )}
        </div>
      </div>
      <div
        style={{
          padding: "16px 24px 32px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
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
          to="/board"
          onClick={actions?.["mark-done"]}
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
          {"Mark done"}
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
          {"Say: \"move it\", \"give it to Rohan\""}
        </Link>
      </div>
    </div>
  );
}
