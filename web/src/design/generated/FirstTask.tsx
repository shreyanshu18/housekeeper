// Generated from design-source/FirstTask.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";

export default function FirstTaskScreen() {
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
          to="/onboarding/invite"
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
              background: "#14284B",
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
          {"Now say your first task"}
        </div>
        <div
          style={{
            fontSize: "16px",
            lineHeight: "24px",
            color: "#5B6579",
            marginTop: "8px",
          }}
        >
          {"I will do the rest."}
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
          <div
            style={{
              fontSize: "12px",
              fontWeight: "800",
              color: "#5B6579",
              letterSpacing: "1px",
              textTransform: "uppercase",
              lineHeight: "16px",
            }}
          >
            {"Try saying"}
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
            {"\"Remind Rohan to buy milk tomorrow evening\""}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: "44px",
          }}
        >
          <Link
            aria-label="Start speaking"
            style={{
              width: "112px",
              height: "112px",
              borderRadius: "56px",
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
            to="/speak"
          >
            <svg
              width="40"
              height="40"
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
          <div
            style={{
              fontSize: "14px",
              fontWeight: "700",
              color: "#5B6579",
              marginTop: "28px",
              lineHeight: "20px",
            }}
          >
            {"Tap and speak"}
          </div>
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
          to="/type"
        >
          {"Type it instead"}
        </Link>
      </div>
    </div>
  );
}
