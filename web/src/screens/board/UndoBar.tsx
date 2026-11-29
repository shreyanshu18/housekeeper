import { useEffect, useState } from "react";

/** Counts down once a second from `start` to zero. `stop` ends it at once. */
export function useCountdown(start: number): readonly [number, () => void] {
  const [left, setLeft] = useState(start);
  useEffect(() => {
    if (left <= 0) {
      return undefined;
    }
    const timer = window.setTimeout(() => setLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [left]);
  return [left, () => setLeft(0)] as const;
}

/** The design's dark saved bar (C1b): what happened, a countdown, and a gold Undo. */
export function UndoBar({ title, line, onUndo }: { readonly title: string; readonly line: string; readonly onUndo: () => void }) {
  return (
    <div
      role="status"
      style={{
        position: "fixed",
        left: "50%",
        transform: "translateX(-50%)",
        bottom: "104px",
        width: "min(calc(100vw - 40px), 350px)",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "8px 12px 8px 16px",
        borderRadius: "24px",
        background: "#0F1B33",
        color: "#fff",
        boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
        zIndex: 10,
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: "14px", lineHeight: "20px", fontWeight: 800, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{title}</div>
        <div style={{ fontSize: "14px", lineHeight: "20px", opacity: 0.8 }}>{line}</div>
      </div>
      <button
        type="button"
        onClick={onUndo}
        style={{ height: "44px", padding: "0 16px", borderRadius: "22px", border: 0, background: "#F0B94D", color: "#0F1B33", fontSize: "14px", fontWeight: 800, fontFamily: "inherit", cursor: "pointer", lineHeight: "20px", flex: "none" }}
      >
        Undo
      </button>
    </div>
  );
}
