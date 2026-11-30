// Generated from design-source/Suggestion.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

export interface SuggestionSlots {
  readonly "suggestion-sheet"?: ReactNode;
}

export default function SuggestionScreen({ slots }: { readonly slots?: SuggestionSlots }) {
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
            {slots?.["suggestion-sheet"] ?? (
              <>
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
                      d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z"
                    />
                  </svg>
                </div>
                <div
                  style={{
                    fontSize: "24px",
                    lineHeight: "30px",
                    fontWeight: "800",
                    letterSpacing: "-.5px",
                  }}
                >
                  {"Book the gas cylinder?"}
                </div>
              </div>
              <div
                style={{
                  marginTop: "16px",
                  background: "#FFF1D2",
                  borderRadius: "16px",
                  padding: "12px",
                  fontSize: "14px",
                  lineHeight: "20px",
                  color: "#6B4500",
                  fontWeight: "500",
                }}
              >
                {"Last booked 38 days ago. A cylinder usually lasts about 40 days in your home."}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginTop: "14px",
                  fontSize: "14px",
                  color: "#5B6579",
                  fontWeight: "500",
                  lineHeight: "20px",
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
                {"I'll give it to Papa, since he booked it last time."}
              </div>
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
                  marginTop: "20px",
                  lineHeight: "24px",
                  boxSizing: "border-box",
                  textDecoration: "none",
                }}
                to="/board"
              >
                <svg
                  width="24"
                  height="24"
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
                {"Say \"yes\" or \"no\""}
              </Link>
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  marginTop: "8px",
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
                    {"Yes, book it"}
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
                    {"Not now"}
                  </Link>
                </div>
              </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
