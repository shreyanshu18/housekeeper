// Generated from design-source/Recurring.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode, MouseEvent } from "react";

export interface RecurringSlots {
  readonly "repeat-title"?: ReactNode;
  readonly "repeat-said"?: ReactNode;
}

export interface RecurringActions {
  readonly "repeat"?: (event: MouseEvent<HTMLElement>) => void;
}

export default function RecurringScreen({ slots, actions }: { readonly slots?: RecurringSlots; readonly actions?: RecurringActions }) {
  return (
    <div
      style={{
        width: "390px",
        height: "var(--screen-height, 844px)",
        boxSizing: "border-box",
        background: "#6B7487",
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
          background: "rgba(15,27,51,.5)",
          display: "flex",
          alignItems: "safe flex-end",
          minHeight: "0",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            width: "100%",
            background: "#fff",
            borderRadius: "28px 28px 0 0",
            padding: "12px 16px 32px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "5px",
              borderRadius: "3px",
              background: "#E3E7F0",
              margin: "0 auto 16px",
            }}
          />
          <div
            style={{
              padding: "0 8px",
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
                  width: "56px",
                  height: "56px",
                  borderRadius: "16px",
                  background: "#F0B94D",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0F1B33"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M17 2l4 4-4 4M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 01-3 3H3"
                  />
                </svg>
              </div>
              <div>
                <div
                  style={{
                    fontSize: "24px",
                    lineHeight: "30px",
                    fontWeight: "800",
                    letterSpacing: "-.5px",
                  }}
                >
                  {slots?.["repeat-title"] ?? (
                    <>
                    {"Repeat the gas cylinder?"}
                    </>
                  )}
                </div>
              </div>
            </div>
            <div
              style={{
                marginTop: "16px",
                background: "#F3F5FA",
                borderRadius: "16px",
                padding: "12px",
                fontSize: "14px",
                lineHeight: "20px",
                color: "#5B6579",
              }}
            >
              {slots?.["repeat-said"] ?? (
                <>
                {"You said "}
                <b
                  style={{
                    color: "#0F1B33",
                  }}
                >
                  {"\"Book gas every month\""}
                </b>
                </>
              )}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                marginTop: "16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  minHeight: "56px",
                  padding: "0 16px",
                  borderRadius: "16px",
                  border: "2px solid #14284B",
                  background: "#EEF2FA",
                  fontSize: "16px",
                  fontWeight: "700",
                  lineHeight: "24px",
                }}
              >
                <span
                  style={{
                    flex: "1",
                  }}
                >
                  {"Every month"}
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    color: "#5B6579",
                    fontWeight: "500",
                    lineHeight: "20px",
                  }}
                >
                  {"As you said"}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  minHeight: "56px",
                  padding: "0 16px",
                  borderRadius: "16px",
                  border: "1px solid #E3E7F0",
                  background: "#fff",
                  fontSize: "16px",
                  fontWeight: "700",
                  lineHeight: "24px",
                }}
              >
                <span
                  style={{
                    flex: "1",
                  }}
                >
                  {"Every 40 days"}
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    color: "#5B6579",
                    fontWeight: "500",
                    lineHeight: "20px",
                  }}
                >
                  {"What I noticed"}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  minHeight: "56px",
                  padding: "0 16px",
                  borderRadius: "16px",
                  border: "1px solid #E3E7F0",
                  background: "#fff",
                  fontSize: "16px",
                  fontWeight: "700",
                  lineHeight: "24px",
                }}
              >
                <span
                  style={{
                    flex: "1",
                  }}
                >
                  {"Every week"}
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    color: "#5B6579",
                    fontWeight: "500",
                    lineHeight: "20px",
                  }}
                />
              </div>
            </div>
            <div
              style={{
                display: "flex",
                gap: "8px",
                marginTop: "20px",
              }}
            >
              <div
                style={{
                  flex: "1",
                }}
              >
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
                  {"Just once"}
                </Link>
              </div>
              <div
                style={{
                  flex: "1",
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
                  onClick={actions?.["repeat"]}
                >
                  {"Repeat"}
                </Link>
              </div>
            </div>
            <div
              style={{
                textAlign: "center",
                fontSize: "14px",
                color: "#5B6579",
                marginTop: "12px",
                lineHeight: "20px",
              }}
            >
              {"Or say \"repeat\" or \"just once\""}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
