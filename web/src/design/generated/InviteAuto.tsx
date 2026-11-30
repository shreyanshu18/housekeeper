// Generated from design-source/InviteAuto.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode, MouseEvent } from "react";

export interface InviteAutoSlots {
  readonly "invite-list"?: ReactNode;
}

export interface InviteAutoActions {
  readonly "back"?: (event: MouseEvent<HTMLElement>) => void;
  readonly "continue"?: (event: MouseEvent<HTMLElement>) => void;
  readonly "later"?: (event: MouseEvent<HTMLElement>) => void;
}

export default function InviteAutoScreen({ slots, actions }: { readonly slots?: InviteAutoSlots; readonly actions?: InviteAutoActions }) {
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
          to="/onboarding/confirm"
          onClick={actions?.["back"]}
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
          {"Send each person a link"}
        </div>
        <div
          style={{
            fontSize: "16px",
            lineHeight: "24px",
            color: "#5B6579",
            marginTop: "8px",
          }}
        >
          {"They tap it and they are in. No sign-up, no code."}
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
        {slots?.["invite-list"] ?? (
          <>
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
                  fontWeight: "800",
                  lineHeight: "24px",
                }}
              >
                {"Mum"}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  color: "#5B6579",
                  lineHeight: "20px",
                }}
              >
                {"Link opens with her name ready"}
              </div>
            </div>
            <span
              style={{
                fontSize: "14px",
                color: "#5B6579",
                fontWeight: "700",
                lineHeight: "20px",
              }}
            >
              {"Sent"}
            </span>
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
                  fontWeight: "800",
                  lineHeight: "24px",
                }}
              >
                {"Rohan"}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  color: "#5B6579",
                  lineHeight: "20px",
                }}
              >
                {"Link opens with his name ready"}
              </div>
            </div>
            <button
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
              }}
              type="button"
            >
              {"Send"}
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
                  fontWeight: "800",
                  lineHeight: "24px",
                }}
              >
                {"Dadi"}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  color: "#5B6579",
                  lineHeight: "20px",
                }}
              >
                {"Shares a phone? Add her to Mum's"}
              </div>
            </div>
            <button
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
              }}
              type="button"
            >
              {"Send"}
            </button>
          </div>
          <div
            style={{
              fontSize: "14px",
              lineHeight: "20px",
              color: "#5B6579",
              margin: "12px 4px",
            }}
          >
            {"Tasks for anyone who has not joined yet are sent to them as messages."}
          </div>
          </>
        )}
      </div>
      <div
        style={{
          padding: "0 20px 32px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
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
          to="/onboarding/first-task"
          onClick={actions?.["continue"]}
        >
          {"Continue"}
        </Link>
        <Link
          style={{
            height: "44px",
            background: "transparent",
            border: "0",
            color: "#5B6579",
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
          to="/onboarding/first-task"
          onClick={actions?.["later"]}
        >
          {"Do this later"}
        </Link>
      </div>
    </div>
  );
}
