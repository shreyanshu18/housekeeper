// Generated from design-source/Family.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

export interface FamilySlots {
  readonly "family-list"?: ReactNode;
}

export default function FamilyScreen({ slots }: { readonly slots?: FamilySlots }) {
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
          {"Family"}
        </div>
        <Link
          style={{
            height: "44px",
            padding: "0 16px",
            borderRadius: "22px",
            border: "0",
            background: "#14284B",
            color: "#fff",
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
          to="/onboarding/invite?from=family"
        >
          {"Invite"}
        </Link>
      </div>
      <div
        style={{
          flex: "1",
          padding: "20px 24px 0",
          minHeight: "0",
          overflowY: "auto",
        }}
      >
        {slots?.["family-list"] ?? (
          <>
          <div
            style={{
              fontSize: "14px",
              lineHeight: "20px",
              color: "#5B6579",
              margin: "0 4px 12px",
            }}
          >
            {"What each person usually handles. I learn this from what you say."}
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
                width: "48px",
                height: "48px",
                borderRadius: "24px",
                background: "#FAD9D5",
                color: "#8A2E26",
                fontSize: "16px",
                fontWeight: "800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "none",
                lineHeight: "24px",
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
                {"Mum"}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  lineHeight: "20px",
                  color: "#5B6579",
                }}
              >
                {"Medicine, school forms · 2 open"}
              </div>
            </div>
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
                d="M9 5l7 7-7 7"
              />
            </svg>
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
                width: "48px",
                height: "48px",
                borderRadius: "24px",
                background: "#D6E4FA",
                color: "#1D4E9E",
                fontSize: "16px",
                fontWeight: "800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "none",
                lineHeight: "24px",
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
                  fontWeight: "800",
                }}
              >
                {"Papa (you)"}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  lineHeight: "20px",
                  color: "#5B6579",
                }}
              >
                {"Bills, parent meetings · 1 open"}
              </div>
            </div>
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
                d="M9 5l7 7-7 7"
              />
            </svg>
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
                width: "48px",
                height: "48px",
                borderRadius: "24px",
                background: "#D3EDDB",
                color: "#1F6B3A",
                fontSize: "16px",
                fontWeight: "800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "none",
                lineHeight: "24px",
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
                {"Rohan"}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  lineHeight: "20px",
                  color: "#5B6579",
                }}
              >
                {"Shopping, errands · 1 open"}
              </div>
            </div>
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
                d="M9 5l7 7-7 7"
              />
            </svg>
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
                width: "48px",
                height: "48px",
                borderRadius: "24px",
                background: "#F8E6BF",
                color: "#7A5200",
                fontSize: "16px",
                fontWeight: "800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "none",
                lineHeight: "24px",
              }}
            >
              {"D"}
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
                {"Dadi"}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  lineHeight: "20px",
                  color: "#5B6579",
                }}
              >
                {"Nothing yet · 0 open"}
              </div>
            </div>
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
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
          <Link
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "12px 16px",
              borderRadius: "24px",
              background: "#FFF1D2",
              color: "#6B4500",
              fontSize: "16px",
              fontWeight: "800",
              lineHeight: "24px",
            }}
            to="/family/assign"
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
            <span
              style={{
                flex: "1",
              }}
            >
              {"How I assign tasks"}
            </span>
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
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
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
            color: "#5B6579",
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
            stroke="#5B6579"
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
            color: "#14284B",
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
            stroke="#14284B"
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
