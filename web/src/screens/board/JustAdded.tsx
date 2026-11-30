import { useEffect, useRef, type ReactNode } from "react";

/** Room kept clear at the bottom of the board for the Undo bar. */
const UNDO_BAR_ROOM = 96;

/** The nearest ancestor that scrolls, which is what holds the board's list. */
function scroller(element: HTMLElement): HTMLElement | null {
  for (let parent = element.parentElement; parent !== null; parent = parent.parentElement) {
    if (/(auto|scroll)/.test(getComputedStyle(parent).overflowY) && parent.scrollHeight > parent.clientHeight) {
      return parent;
    }
  }
  return null;
}

/**
 * The tasks that were just saved, for anyone and any day, so the person can check them
 * at once. The board scrolls only as far as needed to show them above the Undo bar.
 */
export function JustAdded({ children }: { readonly children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    const box = element === null ? null : scroller(element);
    if (element === null || box === null) {
      return;
    }
    const group = element.getBoundingClientRect();
    const view = box.getBoundingClientRect();
    const hidden = group.bottom - (view.bottom - UNDO_BAR_ROOM);
    if (hidden > 0) {
      // Never past the group's own heading when there are more tasks than fit.
      box.scrollBy?.({ top: Math.min(hidden, group.top - view.top - 12), behavior: "smooth" });
    }
  }, []);

  return (
    <section ref={ref} aria-label="Just added" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <h2 style={{ margin: 0, fontSize: "14px", lineHeight: "20px", fontWeight: 800, color: "#8A6410" }}>Just added</h2>
      {children}
    </section>
  );
}

/** A gold outline that marks a new task. */
export function NewMark({ children }: { readonly children: ReactNode }) {
  return <div style={{ borderRadius: "20px", boxShadow: "0 0 0 2px #F0B94D" }}>{children}</div>;
}
