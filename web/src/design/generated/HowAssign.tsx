// Generated from design-source/HowAssign.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";

export default function HowAssignScreen() {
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
          to="/family"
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
          {"How I assign tasks"}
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
            fontSize: "16px",
            lineHeight: "24px",
            color: "#5B6579",
            margin: "0 4px 16px",
          }}
        >
          {"Nobody has to pick an owner. I choose in this order."}
        </div>
        <div
          style={{
            background: "#fff",
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "12px",
              padding: "16px",
              borderBottom: "1px solid #E3E7F0",
            }}
          >
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "16px",
                background: "#14284B",
                color: "#fff",
                fontSize: "14px",
                fontWeight: "800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "none",
                lineHeight: "20px",
              }}
            >
              {"1"}
            </div>
            <div>
              <div
                style={{
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "800",
                }}
              >
                {"The name you say"}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  lineHeight: "20px",
                  color: "#5B6579",
                  marginTop: "2px",
                }}
              >
                {"\"Remind Rohan to buy milk\" goes to Rohan."}
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              gap: "12px",
              padding: "16px",
              borderBottom: "1px solid #E3E7F0",
            }}
          >
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "16px",
                background: "#14284B",
                color: "#fff",
                fontSize: "14px",
                fontWeight: "800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "none",
                lineHeight: "20px",
              }}
            >
              {"2"}
            </div>
            <div>
              <div
                style={{
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "800",
                }}
              >
                {"Who usually does it"}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  lineHeight: "20px",
                  color: "#5B6579",
                  marginTop: "2px",
                }}
              >
                {"If Mum always handles medicine, it goes to Mum."}
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              gap: "12px",
              padding: "16px",
              borderBottom: "1px solid #E3E7F0",
            }}
          >
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "16px",
                background: "#14284B",
                color: "#fff",
                fontSize: "14px",
                fontWeight: "800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "none",
                lineHeight: "20px",
              }}
            >
              {"3"}
            </div>
            <div>
              <div
                style={{
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "800",
                }}
              >
                {"Who has the least today"}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  lineHeight: "20px",
                  color: "#5B6579",
                  marginTop: "2px",
                }}
              >
                {"Otherwise I pick the person with the lightest day."}
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              gap: "12px",
              padding: "16px",
              borderBottom: "1px solid #E3E7F0",
            }}
          >
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "16px",
                background: "#14284B",
                color: "#fff",
                fontSize: "14px",
                fontWeight: "800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "none",
                lineHeight: "20px",
              }}
            >
              {"4"}
            </div>
            <div>
              <div
                style={{
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "800",
                }}
              >
                {"I ask once"}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  lineHeight: "20px",
                  color: "#5B6579",
                  marginTop: "2px",
                }}
              >
                {"If I still cannot tell, I ask one question."}
              </div>
            </div>
          </div>
        </div>
        <div
          style={{
            marginTop: "16px",
            background: "#FFF1D2",
            borderRadius: "24px",
            padding: "16px",
            display: "flex",
            gap: "12px",
            alignItems: "center",
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6B4500"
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
          <div
            style={{
              fontSize: "14px",
              lineHeight: "20px",
              color: "#6B4500",
              fontWeight: "700",
            }}
          >
            {"Teach me by voice: \"From now on, Rohan does the milk.\""}
          </div>
        </div>
      </div>
    </div>
  );
}
