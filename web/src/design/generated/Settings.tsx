// Generated from design-source/Settings.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

export interface SettingsSlots {
  readonly "settings-body"?: ReactNode;
}

export default function SettingsScreen({ slots }: { readonly slots?: SettingsSlots }) {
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
          {"Settings"}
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
          padding: "0 20px",
          minHeight: "0",
          overflowY: "auto",
        }}
      >
        {slots?.["settings-body"] ?? (
          <>
          <div
            style={{
              fontSize: "12px",
              fontWeight: "800",
              color: "#5B6579",
              letterSpacing: "1px",
              textTransform: "uppercase",
              margin: "20px 4px 8px",
              lineHeight: "16px",
            }}
          >
            {"Notifications"}
          </div>
          <div
            style={{
              background: "#fff",
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
            }}
          >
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
                  <path
                    d="M6 16V11a6 6 0 1112 0v5l1.500 2h-15zM10 21h4"
                  />
                </svg>
              </div>
              <div
                style={{
                  flex: "1",
                  fontSize: "16px",
                  fontWeight: "700",
                  lineHeight: "24px",
                }}
              >
                {"Reminders"}
              </div>
              <div
                style={{
                  width: "52px",
                  height: "32px",
                  borderRadius: "16px",
                  background: "#14284B",
                  position: "relative",
                  flex: "none",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "3px",
                    left: "22px",
                    width: "26px",
                    height: "26px",
                    borderRadius: "13px",
                    background: "#fff",
                    boxShadow: "0 1px 3px rgba(0,0,0,.25)",
                  }}
                />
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
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="16"
                    rx="3"
                  />
                  <path
                    d="M3 10h18M8 3v4M16 3v4"
                  />
                </svg>
              </div>
              <div
                style={{
                  flex: "1",
                  fontSize: "16px",
                  fontWeight: "700",
                  lineHeight: "24px",
                }}
              >
                {"Morning summary"}
              </div>
              <span
                style={{
                  fontSize: "14px",
                  color: "#5B6579",
                  fontWeight: "500",
                  lineHeight: "20px",
                }}
              >
                {"8:00 AM"}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                minHeight: "60px",
                padding: "0 16px",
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
              </div>
              <div
                style={{
                  flex: "1",
                  fontSize: "16px",
                  fontWeight: "700",
                  lineHeight: "24px",
                }}
              >
                {"Quiet hours"}
              </div>
              <span
                style={{
                  fontSize: "14px",
                  color: "#5B6579",
                  fontWeight: "500",
                  lineHeight: "20px",
                }}
              >
                {"10 PM to 7 AM"}
              </span>
            </div>
          </div>
          <div
            style={{
              fontSize: "12px",
              fontWeight: "800",
              color: "#5B6579",
              letterSpacing: "1px",
              textTransform: "uppercase",
              margin: "20px 4px 8px",
              lineHeight: "16px",
            }}
          >
            {"Speaking"}
          </div>
          <div
            style={{
              background: "#fff",
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                minHeight: "60px",
                padding: "0 16px",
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
                  flex: "1",
                  fontSize: "16px",
                  fontWeight: "700",
                  lineHeight: "24px",
                }}
              >
                {"I speak"}
              </div>
              <span
                style={{
                  fontSize: "14px",
                  color: "#5B6579",
                  fontWeight: "500",
                  lineHeight: "20px",
                }}
              >
                {"Hindi, English"}
              </span>
            </div>
          </div>
          <div
            style={{
              fontSize: "12px",
              fontWeight: "800",
              color: "#5B6579",
              letterSpacing: "1px",
              textTransform: "uppercase",
              margin: "20px 4px 8px",
              lineHeight: "16px",
            }}
          >
            {"Family"}
          </div>
          <div
            style={{
              background: "#fff",
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
            }}
          >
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
                    cx="9"
                    cy="8"
                    r="3.500"
                  />
                  <path
                    d="M2.500 20c0-3.500 3-6 6.500-6s6.500 2.500 6.500 6M16 5a3.500 3.500 0 010 7M18.500 14.500c2 .8 3 2.800 3 5.500"
                  />
                </svg>
              </div>
              <div
                style={{
                  flex: "1",
                  fontSize: "16px",
                  fontWeight: "700",
                  lineHeight: "24px",
                }}
              >
                {"Family code"}
              </div>
              <span
                style={{
                  fontSize: "14px",
                  color: "#5B6579",
                  fontWeight: "500",
                  lineHeight: "20px",
                }}
              >
                {"SHRM42"}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                minHeight: "60px",
                padding: "0 16px",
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
                  <path
                    d="M6 6l12 12M18 6L6 18"
                  />
                </svg>
              </div>
              <div
                style={{
                  flex: "1",
                  fontSize: "16px",
                  fontWeight: "700",
                  lineHeight: "24px",
                }}
              >
                {"Leave family"}
              </div>
            </div>
          </div>
          <div
            style={{
              fontSize: "12px",
              lineHeight: "16px",
              color: "#5B6579",
              margin: "16px 8px",
            }}
          >
            {"We keep your tasks as text. Audio is never stored."}
          </div>
          </>
        )}
      </div>
    </div>
  );
}
