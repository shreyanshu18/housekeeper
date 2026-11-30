// Generated from design-source/Fixed.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";

export default function FixedScreen() {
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
          padding: "64px 24px 0",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          flexShrink: "0",
        }}
      >
        <div
          style={{
            width: "52px",
            height: "52px",
            borderRadius: "26px",
            background: "#F0B94D",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flex: "none",
          }}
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
              d="M5 12l5 5 9-10"
            />
          </svg>
        </div>
        <div
          style={{
            fontSize: "32px",
            lineHeight: "38px",
            fontWeight: "800",
            letterSpacing: "-.8px",
          }}
        >
          {"Got it. Changed."}
        </div>
      </div>
      <div
        style={{
          padding: "20px 24px 0",
          flexShrink: "0",
        }}
      >
        <div
          style={{
            background: "#fff",
            borderRadius: "24px",
            padding: "16px",
            fontSize: "16px",
            lineHeight: "24px",
            color: "#5B6579",
            boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
          }}
        >
          {"You said "}
          <b
            style={{
              color: "#0F1B33",
            }}
          >
            {"\"Make Dadi's medicine 7 PM\""}
          </b>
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
              display: "flex",
              alignItems: "center",
              gap: "12px",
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
                fontSize: "20px",
                fontWeight: "800",
                lineHeight: "26px",
              }}
            >
              {"Dadi's medicine"}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginTop: "20px",
            }}
          >
            <div
              style={{
                fontSize: "20px",
                fontWeight: "700",
                color: "#5B6579",
                textDecoration: "line-through",
                lineHeight: "26px",
              }}
            >
              {"8:00 PM"}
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
            <div
              style={{
                fontSize: "32px",
                fontWeight: "800",
                color: "#25488A",
                lineHeight: "38px",
                letterSpacing: "-.8px",
              }}
            >
              {"7:00 PM"}
            </div>
          </div>
          <div
            style={{
              fontSize: "14px",
              color: "#5B6579",
              marginTop: "12px",
              lineHeight: "20px",
            }}
          >
            {"Mum has been told about the new time."}
          </div>
        </div>
      </div>
      <div
        style={{
          padding: "0 20px 32px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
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
          {"Anything else? Say it"}
        </Link>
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
          {"Undo"}
        </Link>
      </div>
    </div>
  );
}
