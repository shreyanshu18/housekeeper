// Generated from design-source/Language.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode, MouseEvent } from "react";

export interface LanguageSlots {
  readonly "language-list"?: ReactNode;
}

export interface LanguageActions {
  readonly "save"?: (event: MouseEvent<HTMLElement>) => void;
}

export default function LanguageScreen({ slots, actions }: { readonly slots?: LanguageSlots; readonly actions?: LanguageActions }) {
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
          to="/settings"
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
          {"I speak"}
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
          padding: "8px 24px 0",
          minHeight: "0",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            fontSize: "14px",
            lineHeight: "20px",
            color: "#5B6579",
            margin: "0 4px 16px",
          }}
        >
          {"Pick every language your family uses. The app screens stay in English."}
        </div>
        <div
          style={{
            background: "#fff",
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
          }}
        >
          {slots?.["language-list"] ?? (
            <>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                minHeight: "60px",
                padding: "0 16px",
                borderBottom: "1px solid #E3E7F0",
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
                {"Hindi"}
              </span>
              <div
                style={{
                  width: "26px",
                  height: "26px",
                  borderRadius: "8px",
                  background: "#14284B",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="16"
                  height="16"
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
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                minHeight: "60px",
                padding: "0 16px",
                borderBottom: "1px solid #E3E7F0",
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
                {"English"}
              </span>
              <div
                style={{
                  width: "26px",
                  height: "26px",
                  borderRadius: "8px",
                  background: "#14284B",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="16"
                  height="16"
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
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                minHeight: "60px",
                padding: "0 16px",
                borderBottom: "1px solid #E3E7F0",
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
                {"Gujarati"}
              </span>
              <div
                style={{
                  width: "26px",
                  height: "26px",
                  borderRadius: "8px",
                  border: "2px solid #E3E7F0",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                minHeight: "60px",
                padding: "0 16px",
                borderBottom: "1px solid #E3E7F0",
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
                {"Marathi"}
              </span>
              <div
                style={{
                  width: "26px",
                  height: "26px",
                  borderRadius: "8px",
                  border: "2px solid #E3E7F0",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                minHeight: "60px",
                padding: "0 16px",
                borderBottom: "1px solid #E3E7F0",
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
                {"Tamil"}
              </span>
              <div
                style={{
                  width: "26px",
                  height: "26px",
                  borderRadius: "8px",
                  border: "2px solid #E3E7F0",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                minHeight: "60px",
                padding: "0 16px",
                borderBottom: "1px solid #E3E7F0",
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
                {"Bengali"}
              </span>
              <div
                style={{
                  width: "26px",
                  height: "26px",
                  borderRadius: "8px",
                  border: "2px solid #E3E7F0",
                }}
              />
            </div>
            </>
          )}
        </div>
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
          to="/settings"
          onClick={actions?.["save"]}
        >
          {"Save"}
        </Link>
      </div>
    </div>
  );
}
