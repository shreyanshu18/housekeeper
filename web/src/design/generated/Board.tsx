// Generated from design-source/Board.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

export interface BoardSlots {
  readonly "greeting"?: ReactNode;
  readonly "family-name"?: ReactNode;
  readonly "day-label"?: ReactNode;
  readonly "progress-title"?: ReactNode;
  readonly "hero-note"?: ReactNode;
  readonly "progress-track"?: ReactNode;
  readonly "week-strip"?: ReactNode;
  readonly "scope"?: ReactNode;
  readonly "task-list"?: ReactNode;
}

export default function BoardScreen({ slots }: { readonly slots?: BoardSlots }) {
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
      <div style={{ flex: "1", minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column" }}>
        <div
          style={{
            padding: "56px 24px 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: "0",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "14px",
                lineHeight: "20px",
                color: "#5B6579",
                fontWeight: "500",
              }}
            >
              {slots?.["greeting"] ?? (
                <>
                {"Good evening, Papa"}
                </>
              )}
            </div>
            <div
              style={{
                fontSize: "24px",
                lineHeight: "30px",
                fontWeight: "800",
                letterSpacing: "-.5px",
              }}
            >
              {slots?.["family-name"] ?? (
                <>
                {"Sharma family"}
                </>
              )}
            </div>
          </div>
          <div
            style={{
              display: "flex",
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
                marginLeft: "-8px",
                borderRadius: "16px",
                border: "2px solid #F3F5FA",
              }}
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
            </div>
            <div
              style={{
                marginLeft: "-8px",
                borderRadius: "16px",
                border: "2px solid #F3F5FA",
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
            </div>
          </div>
        </div>
        <div
          style={{
            margin: "24px 24px 0",
            borderRadius: "24px",
            padding: "16px 24px",
            background: "linear-gradient(135deg,#14284B,#25488A)",
            color: "#fff",
            flexShrink: "0",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: "500",
                  opacity: ".8",
                  lineHeight: "20px",
                }}
              >
                {slots?.["day-label"] ?? (
                  <>
                  {"Today"}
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
                {slots?.["progress-title"] ?? (
                  <>
                  {"1 of 4 done"}
                  </>
                )}
              </div>
            </div>
            <div
              style={{
                fontSize: "14px",
                opacity: ".8",
                textAlign: "right",
                lineHeight: "20px",
              }}
            >
              {slots?.["hero-note"] ?? (
                <>
                {"Everything has"}
                <br/>
                {"an owner"}
                </>
              )}
            </div>
          </div>
          <div
            style={{
              marginTop: "14px",
              height: "8px",
              borderRadius: "4px",
              background: "rgba(255,255,255,.18)",
            }}
          >
            {slots?.["progress-track"] ?? (
              <>
              <div
                style={{
                  width: "20%",
                  height: "8px",
                  borderRadius: "4px",
                  background: "#F0B94D",
                }}
              />
              </>
            )}
          </div>
        </div>
        <div
          style={{
            margin: "16px 24px 0",
            background: "#fff",
            borderRadius: "24px",
            padding: "12px 14px",
            boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
            flexShrink: "0",
          }}
        >
          {slots?.["week-strip"] ?? (
            <>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "10px",
              }}
            >
              <a
                aria-label="Previous week"
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "16px",
                  background: "#EEF2FA",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#0F1B33",
                  fontSize: "18px",
                  fontWeight: "700",
                  lineHeight: "1",
                  textDecoration: "none",
                }}
                href="#"
              >
                {"‹"}
              </a>
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: "800",
                  lineHeight: "20px",
                }}
              >
                {"November – December 2026"}
              </div>
              <a
                aria-label="Next week"
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "16px",
                  background: "#EEF2FA",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#0F1B33",
                  fontSize: "18px",
                  fontWeight: "700",
                  lineHeight: "1",
                  textDecoration: "none",
                }}
                href="#"
              >
                {"›"}
              </a>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  flex: "1",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    lineHeight: "16px",
                    color: "#5B6579",
                    fontWeight: "600",
                  }}
                >
                  {"Mon"}
                </span>
                <span
                  aria-current="date"
                  aria-label="Monday 30 November, today"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    fontWeight: "800",
                    background: "#14284B",
                    color: "#fff",
                  }}
                >
                  {"30"}
                </span>
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "3px",
                    background: "#F0B94D",
                  }}
                />
              </div>
              <div
                style={{
                  flex: "1",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    lineHeight: "16px",
                    color: "#5B6579",
                    fontWeight: "600",
                  }}
                >
                  {"Tue"}
                </span>
                <span
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    fontWeight: "700",
                  }}
                >
                  {"1"}
                </span>
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                  }}
                />
              </div>
              <div
                style={{
                  flex: "1",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    lineHeight: "16px",
                    color: "#5B6579",
                    fontWeight: "600",
                  }}
                >
                  {"Wed"}
                </span>
                <span
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    fontWeight: "700",
                  }}
                >
                  {"2"}
                </span>
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "3px",
                    background: "#F0B94D",
                  }}
                />
              </div>
              <div
                style={{
                  flex: "1",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    lineHeight: "16px",
                    color: "#5B6579",
                    fontWeight: "600",
                  }}
                >
                  {"Thu"}
                </span>
                <span
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    fontWeight: "700",
                  }}
                >
                  {"3"}
                </span>
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                  }}
                />
              </div>
              <div
                style={{
                  flex: "1",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    lineHeight: "16px",
                    color: "#5B6579",
                    fontWeight: "600",
                  }}
                >
                  {"Fri"}
                </span>
                <span
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    fontWeight: "700",
                  }}
                >
                  {"4"}
                </span>
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                  }}
                />
              </div>
              <div
                style={{
                  flex: "1",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    lineHeight: "16px",
                    color: "#5B6579",
                    fontWeight: "600",
                  }}
                >
                  {"Sat"}
                </span>
                <span
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    fontWeight: "700",
                  }}
                >
                  {"5"}
                </span>
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                  }}
                />
              </div>
              <div
                style={{
                  flex: "1",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    lineHeight: "16px",
                    color: "#5B6579",
                    fontWeight: "600",
                  }}
                >
                  {"Sun"}
                </span>
                <span
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "15px",
                    fontWeight: "700",
                  }}
                >
                  {"6"}
                </span>
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                  }}
                />
              </div>
            </div>
            </>
          )}
        </div>
        <div
          style={{
            padding: "12px 24px 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: "0",
          }}
        >
          <div
            style={{
              display: "flex",
              background: "#EEF2FA",
              borderRadius: "24px",
              padding: "4px",
            }}
          >
            {slots?.["scope"] ?? (
              <>
              <span
                style={{
                  height: "38px",
                  padding: "0 16px",
                  borderRadius: "19px",
                  background: "#fff",
                  color: "#0F1B33",
                  fontSize: "14px",
                  fontWeight: "800",
                  display: "flex",
                  alignItems: "center",
                  boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
                  lineHeight: "20px",
                }}
              >
                {"Everyone"}
              </span>
              <span
                style={{
                  height: "38px",
                  padding: "0 16px",
                  borderRadius: "19px",
                  color: "#5B6579",
                  fontSize: "14px",
                  fontWeight: "700",
                  display: "flex",
                  alignItems: "center",
                  lineHeight: "20px",
                }}
              >
                {"Mine"}
              </span>
              </>
            )}
          </div>
          <Link
            style={{
              height: "44px",
              padding: "0 16px",
              borderRadius: "22px",
              border: "1px solid #E3E7F0",
              background: "#fff",
              color: "#0F1B33",
              fontSize: "14px",
              fontWeight: "700",
              fontFamily: "inherit",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              lineHeight: "20px",
              boxSizing: "border-box",
              textDecoration: "none",
            }}
            to="/type"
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
                x="2"
                y="6"
                width="20"
                height="12"
                rx="3"
              />
              <path
                d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"
              />
            </svg>
            {"Type"}
          </Link>
        </div>
        <div
          style={{
            padding: "8px 24px 0",
            fontSize: "14px",
            lineHeight: "20px",
            color: "#5B6579",
            flexShrink: "0",
          }}
        >
          {"Say: "}
          <b
            style={{
              color: "#0F1B33",
            }}
          >
            {"\"Move the milk to tomorrow\""}
          </b>
        </div>
        <div
          style={{
            flex: "1 0 auto",
            padding: "12px 24px 0",
          }}
        >
          {slots?.["task-list"] ?? (
            <>
            <div
              style={{
                background: "#FFF1D2",
                borderRadius: "24px",
                padding: "12px",
                marginBottom: "16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "20px",
                    background: "#F0B94D",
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
                    flex: "1",
                  }}
                >
                  <div
                    style={{
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "800",
                      color: "#6B4500",
                    }}
                  >
                    {"Gas is due in 2 days. Book it?"}
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      lineHeight: "20px",
                      color: "#6B4500",
                      opacity: ".8",
                    }}
                  >
                    {"Say \"yes\" or \"not now\""}
                  </div>
                </div>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px",
                marginBottom: "10px",
                background: "#fff",
                borderRadius: "24px",
                boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
              }}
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
              <div
                style={{
                  flex: "1",
                }}
              >
                <div
                  style={{
                    fontSize: "16px",
                    lineHeight: "24px",
                    fontWeight: "700",
                  }}
                >
                  {"Rohan's parent meeting"}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginTop: "4px",
                    fontSize: "14px",
                    color: "#5B6579",
                    fontWeight: "500",
                    lineHeight: "20px",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#5B6579"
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
                  {"4:00 PM"}
                </div>
              </div>
              <button
                aria-label="Mark Rohan's parent meeting done"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "22px",
                  border: "2px solid #E3E7F0",
                  background: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
                type="button"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#5B6579"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12l5 5 9-10"
                  />
                </svg>
              </button>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px",
                marginBottom: "10px",
                background: "#fff",
                borderRadius: "24px",
                boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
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
                    fontWeight: "700",
                  }}
                >
                  {"Buy milk"}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginTop: "4px",
                    fontSize: "14px",
                    color: "#5B6579",
                    fontWeight: "500",
                    lineHeight: "20px",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#5B6579"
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
                  {"Evening"}
                </div>
              </div>
              <button
                aria-label="Mark Buy milk done"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "22px",
                  border: "2px solid #E3E7F0",
                  background: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
                type="button"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#5B6579"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12l5 5 9-10"
                  />
                </svg>
              </button>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px",
                marginBottom: "10px",
                background: "#fff",
                borderRadius: "24px",
                boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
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
                    fontWeight: "700",
                  }}
                >
                  {"Dadi's medicine"}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginTop: "4px",
                    fontSize: "14px",
                    color: "#5B6579",
                    fontWeight: "500",
                    lineHeight: "20px",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#5B6579"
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
                  {"8:00 PM"}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    marginTop: "6px",
                    fontSize: "14px",
                    fontWeight: "700",
                    color: "#6B4500",
                    lineHeight: "20px",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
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
                  {"Mum usually does this"}
                </div>
              </div>
              <button
                aria-label="Mark Dadi's medicine done"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "22px",
                  border: "2px solid #E3E7F0",
                  background: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
                type="button"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#5B6579"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12l5 5 9-10"
                  />
                </svg>
              </button>
            </div>
            </>
          )}
        </div>
      </div>
      <div
        style={{
          background: "#fff",
          borderRadius: "28px 28px 0 0",
          padding: "8px 24px 24px",
          display: "flex",
          alignItems: "center",
          boxShadow: "0 -1px 2px rgba(15,27,51,.05),0 -8px 24px rgba(15,27,51,.06)",
          flexShrink: "0",
        }}
      >
        <Link
          style={{
            flex: "1",
            height: "56px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            color: "#14284B",
            fontSize: "12px",
            fontWeight: "700",
            lineHeight: "16px",
          }}
          to="/board"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#14284B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path
              d="M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6h-6v6H5a1 1 0 01-1-1z"
            />
          </svg>
          {"Board"}
        </Link>
        <div
          style={{
            width: "88px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Link
            aria-label="Add by speaking"
            style={{
              width: "68px",
              height: "68px",
              borderRadius: "34px",
              border: "0",
              background: "#14284B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: "-36px",
              cursor: "pointer",
              boxShadow: "0 0 0 4px #FFF1D2,0 6px 14px rgba(20,40,75,.22)",
              boxSizing: "border-box",
              textDecoration: "none",
            }}
            to="/speak"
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
        </div>
        <Link
          style={{
            flex: "1",
            height: "56px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            color: "#5B6579",
            fontSize: "12px",
            fontWeight: "700",
            lineHeight: "16px",
          }}
          to="/family"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#5B6579"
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
          {"Family"}
        </Link>
      </div>
    </div>
  );
}
