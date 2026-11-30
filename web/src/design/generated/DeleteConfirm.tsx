// Generated from design-source/DeleteConfirm.dc.html by scripts/generate-screens.mjs.
// Do not edit by hand: change the design or scripts/screens.json and regenerate.
import { Link } from "react-router-dom";
import type { ReactNode, MouseEvent } from "react";

export interface DeleteConfirmSlots {
  readonly "task-said"?: ReactNode;
  readonly "task-title"?: ReactNode;
  readonly "delete-note"?: ReactNode;
  readonly "voice-hint"?: ReactNode;
}

export interface DeleteConfirmActions {
  readonly "confirm"?: (event: MouseEvent<HTMLElement>) => void;
}

export default function DeleteConfirmScreen({ slots, actions }: { readonly slots?: DeleteConfirmSlots; readonly actions?: DeleteConfirmActions }) {
  return (
    <div
      style={{
        width: "390px",
        height: "var(--screen-height, 844px)",
        boxSizing: "border-box",
        background: "#6B7487",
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
          flex: "1",
          background: "rgba(15,27,51,.5)",
          display: "flex",
          alignItems: "safe flex-end",
          minHeight: "0",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            width: "100%",
            background: "#fff",
            borderRadius: "28px 28px 0 0",
            padding: "12px 16px 32px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "5px",
              borderRadius: "3px",
              background: "#E3E7F0",
              margin: "0 auto 16px",
            }}
          />
          <div
            style={{
              padding: "0 8px",
            }}
          >
            <div
              style={{
                background: "#F3F5FA",
                borderRadius: "16px",
                padding: "12px",
                fontSize: "14px",
                lineHeight: "20px",
                color: "#5B6579",
              }}
            >
              {slots?.["task-said"] ?? (
                <>
                {"You said "}
                <b
                  style={{
                    color: "#0F1B33",
                  }}
                >
                  {"\"Delete the milk task\""}
                </b>
                </>
              )}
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
                  width: "56px",
                  height: "56px",
                  borderRadius: "16px",
                  background: "#FBE3E0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#B3261E"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"
                  />
                </svg>
              </div>
              <div
                style={{
                  fontSize: "24px",
                  lineHeight: "30px",
                  fontWeight: "800",
                  letterSpacing: "-.5px",
                }}
              >
                {slots?.["task-title"] ?? (
                  <>
                  {"Delete \"Buy milk\"?"}
                  </>
                )}
              </div>
            </div>
            <div
              style={{
                fontSize: "14px",
                lineHeight: "20px",
                color: "#5B6579",
                marginTop: "12px",
              }}
            >
              {slots?.["delete-note"] ?? (
                <>
                {"Rohan will be told it is cancelled. You can undo for 10 seconds."}
                </>
              )}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                marginTop: "20px",
              }}
            >
              <Link
                style={{
                  width: "100%",
                  height: "56px",
                  borderRadius: "16px",
                  border: "0",
                  background: "#B3261E",
                  color: "#fff",
                  fontSize: "16px",
                  fontWeight: "700",
                  fontFamily: "inherit",
                  cursor: "pointer",
                  lineHeight: "24px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxSizing: "border-box",
                  textDecoration: "none",
                }}
                to="/board"
                onClick={actions?.["confirm"]}
              >
                {"Delete"}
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
                to="/task"
              >
                {"Keep it"}
              </Link>
              <div
                style={{
                  textAlign: "center",
                  fontSize: "14px",
                  color: "#5B6579",
                  lineHeight: "20px",
                }}
              >
                {slots?.["voice-hint"] ?? (
                  <>
                  {"Or say \"yes, delete\" or \"keep it\""}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
