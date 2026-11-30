// Generated from design-source/Week.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

export interface WeekSlots {
  readonly "week-days"?: ReactNode;
  readonly "week-list"?: ReactNode;
}

export default function WeekScreen({ slots }: { readonly slots?: WeekSlots }) {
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
          justifyContent: "space-between",
          flexShrink: "0",
        }}
      >
        <div
          style={{
            fontSize: "24px",
            lineHeight: "30px",
            fontWeight: "800",
            letterSpacing: "-.5px",
          }}
        >
          {"This week"}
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
          margin: "12px 24px 0",
          background: "#fff",
          borderRadius: "24px",
          padding: "12px 12px 12px 16px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
          flexShrink: "0",
        }}
      >
        <div
          style={{
            flex: "1",
            fontSize: "14px",
            lineHeight: "20px",
            color: "#5B6579",
          }}
        >
          {"Ask: "}
          <b
            style={{
              color: "#0F1B33",
            }}
          >
            {"\"What's on Thursday?\""}
          </b>
        </div>
        <Link
          aria-label="Ask by voice"
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "22px",
            border: "0",
            background: "#14284B",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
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
      <div
        style={{
          padding: "12px 12px 0",
          display: "flex",
          gap: "4px",
          flexShrink: "0",
        }}
      >
        {slots?.["week-days"] ?? (
          <>
          <div
            style={{
              flex: "1",
              height: "76px",
              borderRadius: "16px",
              background: "#fff",
              color: "#0F1B33",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              fontSize: "12px",
              fontWeight: "700",
              boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
              lineHeight: "16px",
            }}
          >
            <span
              style={{
                opacity: ".8",
              }}
            >
              {"S"}
            </span>
            <span
              style={{
                fontSize: "20px",
                fontWeight: "800",
                lineHeight: "26px",
              }}
            >
              {"29"}
            </span>
            <span
              style={{
                display: "flex",
                gap: "4px",
                height: "5px",
              }}
            >
              <span
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "3px",
                  background: "#25488A",
                }}
              />
              <span
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "3px",
                  background: "#25488A",
                }}
              />
              <span
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "3px",
                  background: "#25488A",
                }}
              />
            </span>
          </div>
          <div
            style={{
              flex: "1",
              height: "76px",
              borderRadius: "16px",
              background: "#fff",
              color: "#0F1B33",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              fontSize: "12px",
              fontWeight: "700",
              boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
              lineHeight: "16px",
            }}
          >
            <span
              style={{
                opacity: ".8",
              }}
            >
              {"M"}
            </span>
            <span
              style={{
                fontSize: "20px",
                fontWeight: "800",
                lineHeight: "26px",
              }}
            >
              {"30"}
            </span>
            <span
              style={{
                display: "flex",
                gap: "4px",
                height: "5px",
              }}
            >
              <span
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "3px",
                  background: "#25488A",
                }}
              />
            </span>
          </div>
          <div
            style={{
              flex: "1",
              height: "76px",
              borderRadius: "16px",
              background: "#fff",
              color: "#0F1B33",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              fontSize: "12px",
              fontWeight: "700",
              boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
              lineHeight: "16px",
            }}
          >
            <span
              style={{
                opacity: ".8",
              }}
            >
              {"T"}
            </span>
            <span
              style={{
                fontSize: "20px",
                fontWeight: "800",
                lineHeight: "26px",
              }}
            >
              {"1"}
            </span>
            <span
              style={{
                display: "flex",
                gap: "4px",
                height: "5px",
              }}
            >
              <span
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "3px",
                  background: "#25488A",
                }}
              />
              <span
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "3px",
                  background: "#25488A",
                }}
              />
            </span>
          </div>
          <div
            style={{
              flex: "1",
              height: "76px",
              borderRadius: "16px",
              background: "#14284B",
              color: "#fff",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              fontSize: "12px",
              fontWeight: "700",
              lineHeight: "16px",
            }}
          >
            <span
              style={{
                opacity: ".8",
              }}
            >
              {"W"}
            </span>
            <span
              style={{
                fontSize: "20px",
                fontWeight: "800",
                lineHeight: "26px",
              }}
            >
              {"2"}
            </span>
            <span
              style={{
                display: "flex",
                gap: "4px",
                height: "5px",
              }}
            >
              <span
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "3px",
                  background: "#F0B94D",
                }}
              />
              <span
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "3px",
                  background: "#F0B94D",
                }}
              />
            </span>
          </div>
          <div
            style={{
              flex: "1",
              height: "76px",
              borderRadius: "16px",
              background: "#fff",
              color: "#0F1B33",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              fontSize: "12px",
              fontWeight: "700",
              boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
              lineHeight: "16px",
            }}
          >
            <span
              style={{
                opacity: ".8",
              }}
            >
              {"T"}
            </span>
            <span
              style={{
                fontSize: "20px",
                fontWeight: "800",
                lineHeight: "26px",
              }}
            >
              {"3"}
            </span>
            <span
              style={{
                display: "flex",
                gap: "4px",
                height: "5px",
              }}
            >
              <span
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "3px",
                  background: "#25488A",
                }}
              />
            </span>
          </div>
          <div
            style={{
              flex: "1",
              height: "76px",
              borderRadius: "16px",
              background: "#fff",
              color: "#0F1B33",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              fontSize: "12px",
              fontWeight: "700",
              boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
              lineHeight: "16px",
            }}
          >
            <span
              style={{
                opacity: ".8",
              }}
            >
              {"F"}
            </span>
            <span
              style={{
                fontSize: "20px",
                fontWeight: "800",
                lineHeight: "26px",
              }}
            >
              {"4"}
            </span>
            <span
              style={{
                display: "flex",
                gap: "4px",
                height: "5px",
              }}
            >
              <span
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "3px",
                  background: "#25488A",
                }}
              />
            </span>
          </div>
          <div
            style={{
              flex: "1",
              height: "76px",
              borderRadius: "16px",
              background: "#fff",
              color: "#0F1B33",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              fontSize: "12px",
              fontWeight: "700",
              boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
              lineHeight: "16px",
            }}
          >
            <span
              style={{
                opacity: ".8",
              }}
            >
              {"S"}
            </span>
            <span
              style={{
                fontSize: "20px",
                fontWeight: "800",
                lineHeight: "26px",
              }}
            >
              {"5"}
            </span>
            <span
              style={{
                display: "flex",
                gap: "4px",
                height: "5px",
              }}
            />
          </div>
          </>
        )}
      </div>
      <div
        style={{
          flex: "1",
          padding: "24px 24px 0",
          minHeight: "0",
          overflowY: "auto",
        }}
      >
        {slots?.["week-list"] ?? (
          <>
          <div
            style={{
              background: "#FFF1D2",
              borderRadius: "24px",
              padding: "12px",
              marginBottom: "16px",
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
                  d="M12 3l10 18H2z"
                />
                <path
                  d="M12 10v5M12 18h.01"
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
                {"Papa has two things at 4:00 PM"}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  lineHeight: "20px",
                  color: "#6B4500",
                }}
              >
                {"Say \"move the dentist\" to fix it."}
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
                {"Dentist"}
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
                {"Wed, 4:00 PM"}
              </div>
            </div>
            <button
              aria-label="Mark Dentist done"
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
                {"Parent meeting"}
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
                {"Wed, 4:00 PM"}
              </div>
            </div>
            <button
              aria-label="Mark Parent meeting done"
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
