// Generated from design-source/FamilyIntro.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode, MouseEvent } from "react";

export interface FamilyIntroSlots {
  readonly "heard"?: ReactNode;
}

export interface FamilyIntroActions {
  readonly "finish"?: (event: MouseEvent<HTMLElement>) => void;
}

export default function FamilyIntroScreen({ slots, actions }: { readonly slots?: FamilyIntroSlots; readonly actions?: FamilyIntroActions }) {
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
            boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
          }}
          to="/onboarding/microphone"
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
            display: "flex",
            gap: "4px",
            flex: "1",
            padding: "0 16px",
          }}
        >
          <div
            style={{
              flex: "1",
              height: "5px",
              borderRadius: "3px",
              background: "#14284B",
            }}
          />
          <div
            style={{
              flex: "1",
              height: "5px",
              borderRadius: "3px",
              background: "#14284B",
            }}
          />
          <div
            style={{
              flex: "1",
              height: "5px",
              borderRadius: "3px",
              background: "#E3E7F0",
            }}
          />
          <div
            style={{
              flex: "1",
              height: "5px",
              borderRadius: "3px",
              background: "#E3E7F0",
            }}
          />
        </div>
        <div
          style={{
            width: "44px",
          }}
        />
      </div>
      <div
        style={{
          padding: "24px 24px 0",
          flexShrink: "0",
        }}
      >
        <div
          style={{
            fontSize: "32px",
            lineHeight: "38px",
            fontWeight: "800",
            letterSpacing: "-.8px",
          }}
        >
          {"Tell me about your family"}
        </div>
        <div
          style={{
            fontSize: "16px",
            lineHeight: "24px",
            color: "#5B6579",
            marginTop: "8px",
          }}
        >
          {"Say who lives at home. First names are enough."}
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
        <div
          style={{
            background: "#fff",
            borderRadius: "24px",
            padding: "20px",
            boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
          }}
        >
          {slots?.["heard"] ?? (
            <>
            <div
              style={{
                fontSize: "14px",
                fontWeight: "800",
                color: "#5B6579",
                letterSpacing: "1px",
                textTransform: "uppercase",
                lineHeight: "20px",
              }}
            >
              {"I heard"}
            </div>
            <div
              style={{
                fontSize: "24px",
                lineHeight: "30px",
                fontWeight: "800",
                marginTop: "8px",
                letterSpacing: "-.5px",
              }}
            >
              {"I'm "}
              <span
                style={{
                  background: "#FFF1D2",
                  borderRadius: "8px",
                  padding: "0 4px",
                }}
              >
                {"Papa"}
              </span>
              {". "}
              <span
                style={{
                  background: "#FFF1D2",
                  borderRadius: "8px",
                  padding: "0 4px",
                }}
              >
                {"Mum"}
              </span>
              {", "}
              <span
                style={{
                  background: "#FFF1D2",
                  borderRadius: "8px",
                  padding: "0 4px",
                }}
              >
                {"Rohan"}
              </span>
              {" and "}
              <span
                style={{
                  background: "#FFF1D2",
                  borderRadius: "8px",
                  padding: "0 4px",
                }}
              >
                {"Dadi"}
              </span>
              {" live with me"}
              <span
                style={{
                  color: "#F0B94D",
                }}
              >
                {"|"}
              </span>
            </div>
            </>
          )}
        </div>
        <div
          style={{
            fontSize: "14px",
            lineHeight: "20px",
            color: "#5B6579",
            margin: "16px 4px 0",
          }}
        >
          {"Example: \"I'm Anita. My husband Raj and our kids Aarav and Meera.\""}
        </div>
      </div>
      <div
        style={{
          padding: "0 24px 40px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
          flexShrink: "0",
        }}
      >
        <svg
          width="200"
          height="36"
          viewBox="0 0 200 36"
          aria-hidden="true"
        >
          <g
            fill="#25488A"
          >
            <rect
              x="6"
              y="14"
              width="5"
              height="8"
              rx="2.500"
            />
            <rect
              x="26"
              y="8"
              width="5"
              height="20"
              rx="2.500"
            />
            <rect
              x="46"
              y="2"
              width="5"
              height="32"
              rx="2.500"
            />
            <rect
              x="66"
              y="10"
              width="5"
              height="16"
              rx="2.500"
            />
            <rect
              x="86"
              y="4"
              width="5"
              height="28"
              rx="2.500"
            />
            <rect
              x="106"
              y="12"
              width="5"
              height="12"
              rx="2.500"
            />
            <rect
              x="126"
              y="6"
              width="5"
              height="24"
              rx="2.500"
            />
            <rect
              x="146"
              y="12"
              width="5"
              height="12"
              rx="2.500"
            />
            <rect
              x="166"
              y="15"
              width="5"
              height="6"
              rx="2.500"
            />
          </g>
        </svg>
        <Link
          aria-label="Finish"
          style={{
            width: "84px",
            height: "84px",
            borderRadius: "42px",
            border: "0",
            background: "#14284B",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 0 0 4px #FFF1D2,0 6px 14px rgba(20,40,75,.22)",
            boxSizing: "border-box",
            textDecoration: "none",
          }}
          to="/onboarding/confirm"
          onClick={actions?.["finish"]}
        >
          <div
            style={{
              width: "26px",
              height: "26px",
              borderRadius: "8px",
              background: "#F0B94D",
            }}
          />
        </Link>
        <div
          style={{
            fontSize: "14px",
            fontWeight: "700",
            color: "#5B6579",
            lineHeight: "20px",
          }}
        >
          {"Tap when you're done"}
        </div>
      </div>
    </div>
  );
}
