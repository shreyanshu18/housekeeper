import { Component, type ErrorInfo, type ReactNode } from "react";
import { colors } from "../design/tokens";

interface State {
  readonly failed: boolean;
}

/**
 * Catches an unexpected error in a screen and shows a recovery message, instead of a
 * blank page. Tasks are saved on the device, so reloading does not lose them.
 */
export class ErrorBoundary extends Component<{ readonly children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Screen failed", error, info.componentStack);
  }

  render(): ReactNode {
    if (!this.state.failed) {
      return this.props.children;
    }
    return (
      <div role="alert" style={{ minHeight: "844px", padding: "96px 24px", display: "flex", flexDirection: "column", gap: "16px", background: colors.surface }}>
        <div style={{ fontSize: "24px", lineHeight: "30px", fontWeight: 800 }}>Something went wrong on this screen.</div>
        <div style={{ fontSize: "16px", lineHeight: "24px", color: colors.muted }}>
          Your tasks are safe. Reload the page to carry on.
        </div>
        <button
          type="button"
          onClick={() => window.location.assign("/board")}
          style={{ height: "56px", borderRadius: "16px", border: 0, background: colors.navy, color: "#fff", fontSize: "16px", fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}
        >
          Go to the board
        </button>
      </div>
    );
  }
}
