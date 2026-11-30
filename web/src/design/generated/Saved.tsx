// Generated from design-source/Saved.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode, MouseEvent } from "react";

export interface SavedSlots {
  readonly "saved-title"?: ReactNode;
  readonly "saved-sub"?: ReactNode;
  readonly "saved-list"?: ReactNode;
}

export interface SavedActions {
  readonly "undo"?: (event: MouseEvent<HTMLElement>) => void;
}

export default function SavedScreen({ slots, actions }: { readonly slots?: SavedSlots; readonly actions?: SavedActions }) {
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
          display: "flex",
          alignItems: "center",
          gap: "12px",
          flexShrink: "0",
        }}
      >
        <div
          style={{
            width: "52px",
            height: "52px",
            borderRadius: "26px",
            background: "#F0B94D",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flex: "none",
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
              d="M5 12l5 5 9-10"
            />
          </svg>
        </div>
        <div>
          <div
            style={{
              fontSize: "32px",
              lineHeight: "38px",
              fontWeight: "800",
              letterSpacing: "-.8px",
            }}
          >
            {slots?.["saved-title"] ?? (
              <>
              {"Saved 2 tasks"}
              </>
            )}
          </div>
          <div
            style={{
              fontSize: "14px",
              color: "#5B6579",
              lineHeight: "20px",
            }}
          >
            {slots?.["saved-sub"] ?? (
              <>
              {"Telling Rohan and Mum in 10 seconds."}
              </>
            )}
          </div>
        </div>
      </div>
      <div
        style={{
          flex: "1",
          padding: "24px 24px 0",
          minHeight: "0",
          overflowY: "auto",
        }}
      >
        {slots?.["saved-list"] ?? (
          <>
          <div
            style={{
              padding: "12px",
              marginBottom: "10px",
              background: "#fff",
              borderRadius: "24px",
              boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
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
              <div
                style={{
                  flex: "1",
                }}
              >
                <div
                  style={{
                    fontSize: "16px",
                    lineHeight: "24px",
                    fontWeight: "800",
                  }}
                >
                  {"Buy milk"}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    color: "#5B6579",
                    fontWeight: "500",
                    lineHeight: "20px",
                  }}
                >
                  {"Rohan · Today, evening"}
                </div>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                marginTop: "10px",
                padding: "8px 8px",
                borderRadius: "12px",
                background: "#F3F5FA",
                fontSize: "12px",
                lineHeight: "16px",
                fontWeight: "700",
                color: "#5B6579",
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
                <path
                  d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z"
                />
              </svg>
              {"You said \"Rohan\""}
            </div>
          </div>
          <div
            style={{
              padding: "12px",
              marginBottom: "10px",
              background: "#fff",
              borderRadius: "24px",
              boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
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
              <div
                style={{
                  flex: "1",
                }}
              >
                <div
                  style={{
                    fontSize: "16px",
                    lineHeight: "24px",
                    fontWeight: "800",
                  }}
                >
                  {"Dadi's medicine"}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    color: "#5B6579",
                    fontWeight: "500",
                    lineHeight: "20px",
                  }}
                >
                  {"Mum · Today, 8:00 PM"}
                </div>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                marginTop: "10px",
                padding: "8px 8px",
                borderRadius: "12px",
                background: "#F3F5FA",
                fontSize: "12px",
                lineHeight: "16px",
                fontWeight: "700",
                color: "#5B6579",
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
                <path
                  d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z"
                />
              </svg>
              {"Mum usually does this"}
            </div>
          </div>
          <div
            style={{
              margin: "4px 4px 0",
            }}
          >
            <div
              style={{
                height: "6px",
                borderRadius: "3px",
                background: "#E3E7F0",
              }}
            >
              <div
                style={{
                  width: "70%",
                  height: "6px",
                  borderRadius: "3px",
                  background: "#F0B94D",
                }}
              />
            </div>
            <div
              style={{
                fontSize: "14px",
                lineHeight: "20px",
                color: "#5B6579",
                marginTop: "8px",
              }}
            >
              {"Undo now so nobody gets the wrong task."}
            </div>
          </div>
          </>
        )}
      </div>
      <div
        style={{
          background: "#fff",
          borderRadius: "28px 28px 0 0",
          padding: "20px 24px 32px",
          boxShadow: "0 -1px 2px rgba(15,27,51,.05),0 -8px 24px rgba(15,27,51,.06)",
          flexShrink: "0",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <Link
            aria-label="Speak a fix"
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "32px",
              border: "0",
              background: "#14284B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: "none",
              cursor: "pointer",
              boxShadow: "0 0 0 4px #FFF1D2,0 6px 14px rgba(20,40,75,.22)",
              boxSizing: "border-box",
              textDecoration: "none",
            }}
            to="/speak/fixed"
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
          </Link>
          <div>
            <div
              style={{
                fontSize: "16px",
                lineHeight: "24px",
                fontWeight: "800",
              }}
            >
              {"Not right? Just say it."}
            </div>
            <div
              style={{
                fontSize: "14px",
                lineHeight: "20px",
                color: "#5B6579",
              }}
            >
              {"\"Make it 7 PM\" or \"Give it to Papa\""}
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: "8px",
            marginTop: "16px",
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
              onClick={actions?.["undo"]}
            >
              {"Undo"}
            </Link>
          </div>
          <div
            style={{
              flex: "2",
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
            >
              {"Looks good"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
