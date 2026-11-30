// Generated from design-source/Welcome.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";

export default function WelcomeScreen() {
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
          position: "absolute",
          left: "-60px",
          top: "-60px",
          width: "260px",
          height: "260px",
          borderRadius: "130px",
          background: "#25488A",
          opacity: ".22",
        }}
      />
      <div
        style={{
          padding: "64px 24px 0",
          position: "relative",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "16px",
          fontWeight: "800",
          color: "#fff",
          lineHeight: "24px",
          flexShrink: "0",
        }}
      >
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "12px",
            background: "#F0B94D",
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
            stroke="#14284B"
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
        {"Housekeeper"}
      </div>
      <div
        style={{
          position: "relative",
          height: "250px",
          marginTop: "32px",
          flexShrink: "0",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "24px",
            top: "10px",
            width: "230px",
            background: "#fff",
            borderRadius: "16px",
            padding: "12px 12px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            transform: "rotate(-3deg)",
            color: "#0F1B33",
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
          <div>
            <div
              style={{
                fontSize: "14px",
                fontWeight: "700",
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
              {"Today, evening"}
            </div>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: "100px",
            top: "92px",
            width: "250px",
            background: "#F0B94D",
            borderRadius: "16px",
            padding: "12px 12px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            transform: "rotate(2deg)",
            color: "#0F1B33",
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
              d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z"
            />
          </svg>
          <div>
            <div
              style={{
                fontSize: "14px",
                fontWeight: "800",
                lineHeight: "20px",
              }}
            >
              {"Gas is due soon"}
            </div>
            <div
              style={{
                fontSize: "12px",
                opacity: ".8",
                lineHeight: "16px",
              }}
            >
              {"Last booked 38 days ago"}
            </div>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: "36px",
            top: "170px",
            width: "240px",
            background: "#fff",
            borderRadius: "16px",
            padding: "12px 12px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            transform: "rotate(-2deg)",
            color: "#0F1B33",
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
          <div>
            <div
              style={{
                fontSize: "14px",
                fontWeight: "700",
                lineHeight: "20px",
              }}
            >
              {"Dadi's medicine"}
            </div>
            <div
              style={{
                fontSize: "12px",
                color: "#5B6579",
                lineHeight: "16px",
              }}
            >
              {"8:00 PM"}
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          flex: "1",
          padding: "24px 24px 0",
          position: "relative",
          minHeight: "0",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            fontSize: "40px",
            lineHeight: "46px",
            fontWeight: "800",
            letterSpacing: "-1px",
            color: "#fff",
          }}
        >
          {"Just say it."}
          <br/>
          {"Home handles it."}
        </div>
        <div
          style={{
            fontSize: "16px",
            lineHeight: "24px",
            color: "#B9C6E0",
            marginTop: "12px",
          }}
        >
          {"Speak a task. I understand it, give it to the right person and remind them. No forms."}
        </div>
      </div>
      <div
        style={{
          padding: "0 24px 32px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          position: "relative",
          flexShrink: "0",
        }}
      >
        <Link
          style={{
            width: "100%",
            height: "56px",
            borderRadius: "16px",
            background: "#F0B94D",
            color: "#0F1B33",
            border: "0",
            boxShadow: "0 4px 12px rgba(240,185,77,.22)",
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
          to="/account/sign-up"
        >
          {"Get started"}
        </Link>
        <Link
          style={{
            height: "44px",
            background: "transparent",
            border: "0",
            color: "#B9C6E0",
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
          to="/account/sign-up"
        >
          {"I was invited"}
        </Link>
      </div>
    </div>
  );
}
