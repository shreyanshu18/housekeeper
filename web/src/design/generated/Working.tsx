// Generated from design-source/Working.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";

export default function WorkingScreen() {
  return (
    <div
      style={{
        width: "390px",
        height: "var(--screen-height, 844px)",
        boxSizing: "border-box",
        background: "linear-gradient(170deg,#14284B 0%,#0A1730 100%)",
        fontFamily: "'Manrope',sans-serif",
        color: "#fff",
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
          fontSize: "14px",
          fontWeight: "700",
          color: "#B9C6E0",
          letterSpacing: "1px",
          textTransform: "uppercase",
          lineHeight: "20px",
          flexShrink: "0",
        }}
      >
        {"Almost there"}
      </div>
      <div
        style={{
          padding: "24px 24px 0",
          fontSize: "24px",
          lineHeight: "30px",
          fontWeight: "700",
          opacity: ".8",
          letterSpacing: "-.5px",
          flexShrink: "0",
        }}
      >
        {"Remind Rohan to buy milk this evening, and Mum has Dadi's medicine at eight"}
      </div>
      <div
        style={{
          flex: "1",
          padding: "32px 24px 0",
          minHeight: "0",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,.08)",
            borderRadius: "24px",
            padding: "8px 24px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              minHeight: "60px",
              borderBottom: "1px solid rgba(255,255,255,.1)",
            }}
          >
            <div
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "14px",
                background: "#F0B94D",
                border: "0",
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
            <div
              style={{
                fontSize: "16px",
                fontWeight: "700",
                opacity: "1",
                lineHeight: "24px",
              }}
            >
              {"Heard you"}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              minHeight: "60px",
              borderBottom: "1px solid rgba(255,255,255,.1)",
            }}
          >
            <div
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "14px",
                background: "#F0B94D",
                border: "0",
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
            <div
              style={{
                fontSize: "16px",
                fontWeight: "700",
                opacity: "1",
                lineHeight: "24px",
              }}
            >
              {"Found 2 tasks"}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              minHeight: "60px",
              borderBottom: "1px solid rgba(255,255,255,.1)",
            }}
          >
            <div
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "14px",
                background: "#F0B94D",
                border: "0",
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
            <div
              style={{
                fontSize: "16px",
                fontWeight: "700",
                opacity: "1",
                lineHeight: "24px",
              }}
            >
              {"Matched names and times"}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              minHeight: "60px",
              borderBottom: "1px solid rgba(255,255,255,.1)",
            }}
          >
            <div
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "14px",
                background: "transparent",
                border: "2px solid #F0B94D",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            />
            <div
              style={{
                fontSize: "16px",
                fontWeight: "700",
                opacity: "0.9",
                lineHeight: "24px",
              }}
            >
              {"Checking for clashes"}
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          padding: "0 24px 48px",
          textAlign: "center",
          fontSize: "14px",
          color: "#B9C6E0",
          lineHeight: "20px",
          flexShrink: "0",
        }}
      >
        {"This takes a few seconds."}
      </div>
      <Link
        aria-label="Continue"
        style={{
          position: "absolute",
          top: "0",
          left: "0",
          right: "0",
          bottom: "0",
        }}
        to="/speak/saved"
      />
    </div>
  );
}
