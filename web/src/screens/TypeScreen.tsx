import { useState } from "react";
import type { MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import GeneratedTypeIt from "../design/generated/TypeIt";
import { colors } from "../design/tokens";
import { routeFor, useCapture } from "./useCapture";

/** The design's Type a task screen, with a real text field. */
export default function TypeScreen() {
  const [draft, setDraft] = useState("");
  const [unclear, setUnclear] = useState(false);
  const capture = useCapture();
  const navigate = useNavigate();

  function handleSend(event: MouseEvent<HTMLElement>) {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    const outcome = capture(draft);
    // Not understood: say so here and keep what was typed, so it can be fixed.
    if (outcome.kind === "unclear") {
      setUnclear(true);
      return;
    }
    navigate(routeFor(outcome));
  }

  return (
    <GeneratedTypeIt
      slots={{
        draft: (
          <>
          <textarea
            aria-label="Your task"
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
              setUnclear(false);
            }}
            aria-describedby={unclear ? "type-unclear" : undefined}
            placeholder="Pay the electricity bill by Friday"
            autoFocus
            rows={3}
            style={{
              width: "100%",
              minHeight: "96px",
              border: 0,
              outline: "none",
              resize: "none",
              background: "transparent",
              font: "inherit",
              fontSize: "24px",
              lineHeight: "30px",
              fontWeight: 700,
              letterSpacing: "-0.5px",
              color: colors.ink,
            }}
          />
          {unclear ? (
            <div id="type-unclear" role="alert" style={{ marginTop: "8px", fontSize: "14px", lineHeight: "20px", color: "#8A4B00", fontWeight: 600 }}>
              I couldn't tell what to do. Try what, who and when, like "Remind Rohan to buy milk tomorrow".
            </div>
          ) : null}
          </>
        ),
      }}
      actions={{ send: handleSend }}
    />
  );
}
