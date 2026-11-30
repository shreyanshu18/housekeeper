// Generated from design-source/Summary.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

export interface SummarySlots {
  readonly "summary-head"?: ReactNode;
  readonly "listen"?: ReactNode;
  readonly "summary-body"?: ReactNode;
}

export default function SummaryScreen({ slots }: { readonly slots?: SummarySlots }) {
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
          flexShrink: "0",
        }}
      >
        {slots?.["summary-head"] ?? (
          <>
          <div
            style={{
              fontSize: "14px",
              color: "#5B6579",
              fontWeight: "500",
              lineHeight: "20px",
            }}
          >
            {"Sunday, 29 November"}
          </div>
          <div
            style={{
              fontSize: "32px",
              lineHeight: "38px",
              fontWeight: "800",
              letterSpacing: "-.8px",
              marginTop: "4px",
            }}
          >
            {"Good morning, Papa"}
          </div>
          </>
        )}
      </div>
      <div
        style={{
          margin: "20px 24px 0",
          borderRadius: "24px",
          padding: "20px",
          background: "linear-gradient(135deg,#14284B,#25488A)",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          gap: "16px",
          flexShrink: "0",
        }}
      >
        {slots?.["listen"] ?? (
          <>
          <button
            aria-label="Listen to summary"
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "28px",
              border: "0",
              background: "#F0B94D",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: "none",
              cursor: "pointer",
            }}
            type="button"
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
                d="M8 5l11 7-11 7z"
              />
            </svg>
          </button>
          <div>
            <div
              style={{
                fontSize: "20px",
                lineHeight: "26px",
                fontWeight: "800",
              }}
            >
              {"Listen to your day"}
            </div>
            <div
              style={{
                fontSize: "14px",
                opacity: ".8",
                lineHeight: "20px",
              }}
            >
              {"20 seconds"}
            </div>
          </div>
          </>
        )}
      </div>
      <div
        style={{
          flex: "1",
          padding: "20px 24px 0",
          minHeight: "0",
          overflowY: "auto",
        }}
      >
        {slots?.["summary-body"] ?? (
          <>
          <div
            style={{
              background: "#fff",
              borderRadius: "24px",
              padding: "4px 16px",
              boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
            }}
          >
            <div
              style={{
                fontSize: "12px",
                fontWeight: "800",
                color: "#5B6579",
                letterSpacing: "1px",
                textTransform: "uppercase",
                padding: "12px 0 4px",
                lineHeight: "16px",
              }}
            >
              {"Today, 3 things"}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                minHeight: "60px",
                borderBottom: "1px solid #E3E7F0",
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
                  fontSize: "16px",
                  fontWeight: "700",
                  lineHeight: "24px",
                }}
              >
                {"Rohan's parent meeting"}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  color: "#5B6579",
                  fontWeight: "500",
                  lineHeight: "20px",
                }}
              >
                {"4:00 PM"}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                minHeight: "60px",
                borderBottom: "1px solid #E3E7F0",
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
                  fontSize: "16px",
                  fontWeight: "700",
                  lineHeight: "24px",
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
                {"Evening"}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                minHeight: "60px",
                borderBottom: "1px solid #E3E7F0",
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
                  fontSize: "16px",
                  fontWeight: "700",
                  lineHeight: "24px",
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
                {"8:00 PM"}
              </div>
            </div>
          </div>
          <div
            style={{
              marginTop: "12px",
              background: "#FFF1D2",
              borderRadius: "24px",
              padding: "12px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                flex: "1",
              }}
            >
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: "800",
                  color: "#6B4500",
                  lineHeight: "24px",
                }}
              >
                {"Everything has an owner"}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  color: "#6B4500",
                  opacity: ".8",
                  lineHeight: "20px",
                }}
              >
                {"I gave the electricity bill to Mum."}
              </div>
            </div>
            <Link
              style={{
                height: "44px",
                padding: "0 16px",
                borderRadius: "22px",
                border: "0",
                background: "#0F1B33",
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
              to="/speak/fixed"
            >
              {"Change"}
            </Link>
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
          {"Open the board"}
        </Link>
      </div>
    </div>
  );
}
