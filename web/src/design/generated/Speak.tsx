// Generated from design-source/Speak.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode, MouseEvent } from "react";

export interface SpeakSlots {
  readonly "status-badge"?: ReactNode;
  readonly "transcript"?: ReactNode;
  readonly "waveform"?: ReactNode;
  readonly "mic-button"?: ReactNode;
  readonly "mic-label"?: ReactNode;
}

export interface SpeakActions {
  readonly "cancel"?: (event: MouseEvent<HTMLElement>) => void;
  readonly "stop"?: (event: MouseEvent<HTMLElement>) => void;
}

export default function SpeakScreen({ slots, actions }: { readonly slots?: SpeakSlots; readonly actions?: SpeakActions }) {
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
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: "-120px",
          marginLeft: "-220px",
          width: "440px",
          height: "440px",
          borderRadius: "220px",
          background: "radial-gradient(circle,rgba(240,185,77,.14),rgba(240,185,77,0) 60%)",
        }}
      />
      <div
        style={{
          padding: "56px 24px 0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
          flexShrink: "0",
        }}
      >
        <Link
          style={{
            height: "44px",
            padding: "0 16px",
            borderRadius: "22px",
            border: "1px solid rgba(255,255,255,.25)",
            background: "transparent",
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
          to="/board"
          onClick={actions?.["cancel"]}
        >
          {"Cancel"}
        </Link>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            height: "36px",
            padding: "0 12px",
            borderRadius: "18px",
            background: "rgba(255,255,255,.12)",
            fontSize: "14px",
            fontWeight: "700",
            lineHeight: "20px",
          }}
        >
          {slots?.["status-badge"] ?? (
            <>
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "4px",
                background: "#FF6B6B",
              }}
            />
            {"Listening"}
            </>
          )}
        </div>
      </div>
      <div
        style={{
          flex: "1",
          padding: "40px 24px 0",
          position: "relative",
          minHeight: "0",
          overflowY: "auto",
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
          {slots?.["transcript"] ?? (
            <>
            {"Remind "}
            <span
              style={{
                background: "rgba(240,185,77,.42)",
                color: "#FFE9B8",
                borderRadius: "8px",
                padding: "0 4px",
              }}
            >
              {"Rohan"}
            </span>
            {" to buy milk "}
            <span
              style={{
                background: "rgba(240,185,77,.42)",
                color: "#FFE9B8",
                borderRadius: "8px",
                padding: "0 4px",
              }}
            >
              {"this evening"}
            </span>
            {", and "}
            <span
              style={{
                background: "rgba(240,185,77,.42)",
                color: "#FFE9B8",
                borderRadius: "8px",
                padding: "0 4px",
              }}
            >
              {"Mum"}
            </span>
            {" has Dadi's medicine at "}
            <span
              style={{
                background: "rgba(240,185,77,.42)",
                color: "#FFE9B8",
                borderRadius: "8px",
                padding: "0 4px",
              }}
            >
              {"eight"}
            </span>
            <span
              style={{
                color: "#F0B94D",
              }}
            >
              {"|"}
            </span>
            </>
          )}
        </div>
        <div
          style={{
            fontSize: "14px",
            lineHeight: "20px",
            color: "#B9C6E0",
            marginTop: "20px",
          }}
        >
          {"Names and times are highlighted as I hear them."}
        </div>
      </div>
      <div
        style={{
          padding: "0 24px 40px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
          position: "relative",
          flexShrink: "0",
        }}
      >
        <svg
          width="260"
          height="48"
          viewBox="0 0 260 48"
          aria-hidden="true"
        >
          {slots?.["waveform"] ?? (
            <>
            <g
              fill="#F0B94D"
            >
              <rect
                x="6"
                y="18"
                width="5"
                height="12"
                rx="2.500"
              />
              <rect
                x="26"
                y="10"
                width="5"
                height="28"
                rx="2.500"
              />
              <rect
                x="46"
                y="4"
                width="5"
                height="40"
                rx="2.500"
              />
              <rect
                x="66"
                y="14"
                width="5"
                height="20"
                rx="2.500"
              />
              <rect
                x="86"
                y="8"
                width="5"
                height="32"
                rx="2.500"
              />
              <rect
                x="106"
                y="16"
                width="5"
                height="16"
                rx="2.500"
              />
              <rect
                x="126"
                y="2"
                width="5"
                height="44"
                rx="2.500"
              />
              <rect
                x="146"
                y="12"
                width="5"
                height="24"
                rx="2.500"
              />
              <rect
                x="166"
                y="6"
                width="5"
                height="36"
                rx="2.500"
              />
              <rect
                x="186"
                y="16"
                width="5"
                height="16"
                rx="2.500"
              />
              <rect
                x="206"
                y="10"
                width="5"
                height="28"
                rx="2.500"
              />
              <rect
                x="226"
                y="18"
                width="5"
                height="12"
                rx="2.500"
              />
              <rect
                x="246"
                y="20"
                width="5"
                height="8"
                rx="2.500"
              />
            </g>
            </>
          )}
        </svg>
        <Link
          aria-label={slots?.["mic-button"] === undefined ? "Stop and review" : undefined}
          style={{
            width: "84px",
            height: "84px",
            borderRadius: "42px",
            border: "0",
            background: "#F0B94D",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 0 0 5px rgba(240,185,77,.18)",
            boxSizing: "border-box",
            textDecoration: "none",
          }}
          to="/speak/working"
          onClick={actions?.["stop"]}
        >
          {slots?.["mic-button"] ?? (
            <>
            <div
              style={{
                width: "26px",
                height: "26px",
                borderRadius: "8px",
                background: "#0F1B33",
              }}
            />
            </>
          )}
        </Link>
        <div
          style={{
            fontSize: "14px",
            fontWeight: "700",
            color: "#B9C6E0",
            lineHeight: "20px",
          }}
        >
          {slots?.["mic-label"] ?? (
            <>
            {"Tap to finish"}
            </>
          )}
        </div>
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
            textDecoration: "underline",
            lineHeight: "20px",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            boxSizing: "border-box",
          }}
          to="/type"
        >
          {"Type instead"}
        </Link>
      </div>
    </div>
  );
}
