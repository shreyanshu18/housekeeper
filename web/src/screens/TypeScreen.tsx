import { useState } from "react";
import type { MouseEvent } from "react";
import GeneratedTypeIt from "../design/generated/TypeIt";
import { colors } from "../design/tokens";
import { useCapture } from "./useCapture";

/** The design's Type a task screen, with a real text field. */
export default function TypeScreen() {
  const [draft, setDraft] = useState("");
  const capture = useCapture();

  function handleSend(event: MouseEvent<HTMLElement>) {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    capture(draft);
  }

  return (
    <GeneratedTypeIt
      slots={{
        draft: (
          <textarea
            aria-label="Your task"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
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
        ),
      }}
      actions={{ send: handleSend }}
    />
  );
}
