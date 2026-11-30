// Generated from design-source/Offline.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";

export default function OfflineScreen() {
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
          margin: "56px 24px 0",
          background: "#FFF1D2",
          color: "#6B4500",
          borderRadius: "16px",
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "14px",
          lineHeight: "20px",
          fontWeight: "700",
          flexShrink: "0",
        }}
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
            d="M2 9a15 15 0 0120 0M5 13a10 10 0 0114 0M8.500 16.500a5 5 0 017 0"
          />
          <circle
            cx="12"
            cy="20"
            r="1"
          />
        </svg>
        {"You're offline. I saved your words and will sort them out when you're back."}
      </div>
      <div
        style={{
          padding: "24px 24px 0",
          fontSize: "24px",
          lineHeight: "30px",
          fontWeight: "800",
          letterSpacing: "-.5px",
          flexShrink: "0",
        }}
      >
        {"Sharma family"}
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
            }}
          >
            <div
              style={{
                fontSize: "16px",
                lineHeight: "24px",
                fontWeight: "700",
              }}
            >
              {"Rohan's parent meeting"}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginTop: "4px",
                fontSize: "14px",
                color: "#5B6579",
                fontWeight: "500",
                lineHeight: "20px",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#5B6579"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                />
                <path
                  d="M12 7v5l3 2"
                />
              </svg>
              {"4:00 PM"}
            </div>
          </div>
          <button
            aria-label="Mark Rohan's parent meeting done"
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "22px",
              border: "2px solid #E3E7F0",
              background: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
            type="button"
          >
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
                d="M5 12l5 5 9-10"
              />
            </svg>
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
            }}
          >
            <div
              style={{
                fontSize: "16px",
                lineHeight: "24px",
                fontWeight: "700",
              }}
            >
              {"Buy milk"}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginTop: "4px",
                fontSize: "14px",
                color: "#5B6579",
                fontWeight: "500",
                lineHeight: "20px",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#5B6579"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                />
                <path
                  d="M12 7v5l3 2"
                />
              </svg>
              {"Evening"}
            </div>
          </div>
          <button
            aria-label="Mark Buy milk done"
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "22px",
              border: "2px solid #E3E7F0",
              background: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
            type="button"
          >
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
                d="M5 12l5 5 9-10"
              />
            </svg>
          </button>
        </div>
        <div
          style={{
            fontSize: "14px",
            color: "#5B6579",
            margin: "8px 4px",
            lineHeight: "20px",
          }}
        >
          {"1 thing you said is waiting"}
        </div>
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
            color: "#14284B",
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
            stroke="#14284B"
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
            color: "#5B6579",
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
            stroke="#5B6579"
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
