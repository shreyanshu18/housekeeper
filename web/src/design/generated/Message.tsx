// Generated from design-source/Message.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";

export default function MessageScreen() {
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
          padding: "56px 16px 12px",
          background: "#fff",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          boxShadow: "0 1px 0 #E3E7F0",
          flexShrink: "0",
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
        <div>
          <div
            style={{
              fontSize: "16px",
              fontWeight: "800",
              lineHeight: "24px",
            }}
          >
            {"Papa"}
          </div>
          <div
            style={{
              fontSize: "12px",
              color: "#5B6579",
              lineHeight: "16px",
            }}
          >
            {"Sharma family"}
          </div>
        </div>
      </div>
      <div
        style={{
          flex: "1",
          padding: "20px 16px",
          background: "#EEF2FA",
          minHeight: "0",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            maxWidth: "290px",
            background: "#fff",
            borderRadius: "16px 16px 16px 6px",
            padding: "12px",
            fontSize: "16px",
            lineHeight: "24px",
          }}
        >
          {"Rohan, I added a task for you: "}
          <b>
            {"Buy milk"}
          </b>
          {", today evening."}
        </div>
        <div
          style={{
            maxWidth: "290px",
            marginTop: "6px",
            background: "#fff",
            borderRadius: "16px 16px 16px 6px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "12px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              borderBottom: "1px solid #E3E7F0",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: "#14284B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#F0B94D"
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
              }}
            >
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: "800",
                  lineHeight: "20px",
                }}
              >
                {"Buy milk"}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#5B6579",
                  lineHeight: "16px",
                }}
              >
                {"Housekeeper task"}
              </div>
            </div>
          </div>
          <div
            style={{
              padding: "12px",
              textAlign: "center",
              fontSize: "16px",
              fontWeight: "800",
              color: "#25488A",
              lineHeight: "24px",
            }}
          >
            {"Open task"}
          </div>
        </div>
        <div
          style={{
            fontSize: "12px",
            color: "#5B6579",
            margin: "4px 4px",
            lineHeight: "16px",
          }}
        >
          {"3:12 PM"}
        </div>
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
        to="/invite/task"
      />
    </div>
  );
}
