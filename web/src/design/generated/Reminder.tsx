// Generated from design-source/Reminder.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode, MouseEvent } from "react";

export interface ReminderSlots {
  readonly "reminder-clock"?: ReactNode;
  readonly "notification"?: ReactNode;
}

export interface ReminderActions {
  readonly "open"?: (event: MouseEvent<HTMLElement>) => void;
}

export default function ReminderScreen({ slots, actions }: { readonly slots?: ReminderSlots; readonly actions?: ReminderActions }) {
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
          padding: "96px 0 0",
          textAlign: "center",
          color: "#fff",
          flexShrink: "0",
        }}
      >
        {slots?.["reminder-clock"] ?? (
          <>
          <div
            style={{
              fontSize: "16px",
              fontWeight: "700",
              opacity: ".8",
              lineHeight: "24px",
            }}
          >
            {"Sunday, 29 November"}
          </div>
          <div
            style={{
              fontSize: "84px",
              lineHeight: "92px",
              fontWeight: "800",
              letterSpacing: "-3px",
            }}
          >
            {"3:45"}
          </div>
          </>
        )}
      </div>
      <div
        style={{
          padding: "32px 16px 0",
          flexShrink: "0",
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,.88)",
            borderRadius: "24px",
            padding: "12px",
            display: "flex",
            gap: "12px",
            color: "#0F1B33",
          }}
        >
          {slots?.["notification"] ?? (
            <>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: "#14284B",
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
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "14px",
                  fontWeight: "700",
                  lineHeight: "20px",
                }}
              >
                <span>
                  {"Housekeeper"}
                </span>
                <span
                  style={{
                    color: "#5B6579",
                    fontWeight: "500",
                  }}
                >
                  {"now"}
                </span>
              </div>
              <div
                style={{
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "800",
                  marginTop: "2px",
                }}
              >
                {"Rohan's parent meeting at 4:00 PM"}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  lineHeight: "20px",
                  color: "#5B6579",
                }}
              >
                {"Papa, this is yours. Leave in 15 minutes."}
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  marginTop: "10px",
                }}
              >
                <span
                  style={{
                    height: "32px",
                    padding: "0 12px",
                    borderRadius: "16px",
                    background: "#14284B",
                    color: "#fff",
                    fontSize: "14px",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    lineHeight: "20px",
                  }}
                >
                  {"Done"}
                </span>
                <span
                  style={{
                    height: "32px",
                    padding: "0 12px",
                    borderRadius: "16px",
                    background: "#EEF2FA",
                    fontSize: "14px",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    lineHeight: "20px",
                  }}
                >
                  {"Later"}
                </span>
                <span
                  style={{
                    height: "32px",
                    padding: "0 12px",
                    borderRadius: "16px",
                    background: "#EEF2FA",
                    fontSize: "14px",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    lineHeight: "20px",
                  }}
                >
                  {"Reply by voice"}
                </span>
              </div>
            </div>
            </>
          )}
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
        to="/task"
        onClick={actions?.["open"]}
      />
    </div>
  );
}
