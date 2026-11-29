import { useEffect, useMemo } from "react";
import type { MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import GeneratedSpeak from "../design/generated/Speak";
import { DEFAULT_MEMBERS } from "../domain/owners";
import { useTasks } from "../store/tasks";
import { useSpeech } from "../voice/useSpeech";
import { useCapture } from "./useCapture";

/* Non-capturing groups only: String.split keeps capture groups, which would break the odd/even check below. */
const TIME_WORDS =
  "\\b(?:today|tonight|tomorrow|morning|afternoon|evening|night|monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|midnight)\\b";
const CLOCK = "\\b\\d{1,2}(?::\\d{2})?\\s?(?:am|pm)\\b|\\b(?:at\\s+)?\\d{1,2}:\\d{2}\\b";

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Renders the transcript with names and times picked out in gold, as the design shows. */
function Transcript({ text, names }: { readonly text: string; readonly names: readonly string[] }) {
  const pattern = useMemo(() => {
    const nameAlternatives = names.map(escapeRegExp).join("|");
    return new RegExp(`(\\b(?:${nameAlternatives})\\b|${TIME_WORDS}|${CLOCK})`, "gi");
  }, [names]);

  const parts = text.split(pattern);
  return (
    <>
      {parts.map((part, index) => {
        const highlighted = index % 2 === 1;
        return highlighted ? (
          <span
            key={`${index}-${part}`}
            style={{
              background: "rgba(240,185,77,.42)",
              color: "#FFE9B8",
              borderRadius: "8px",
              padding: "0 4px",
            }}
          >
            {part}
          </span>
        ) : (
          <span key={`${index}-${part}`}>{part}</span>
        );
      })}
    </>
  );
}

/** The design's Speak screen, listening through the browser's speech recogniser. */
export default function SpeakScreen() {
  const navigate = useNavigate();
  const { members } = useTasks();
  const capture = useCapture();
  const speech = useSpeech(true);
  const names = useMemo(() => [...new Set([...DEFAULT_MEMBERS, ...members])], [members]);

  useEffect(() => {
    if (speech.error === "not-allowed") {
      navigate("/states/mic-blocked", { replace: true });
    } else if (speech.error === "unsupported") {
      navigate("/type", { replace: true });
    } else if (speech.error === "other") {
      navigate("/states/error", { replace: true });
    }
  }, [speech.error, navigate]);

  function handleStop(event: MouseEvent<HTMLElement>) {
    event.preventDefault();
    speech.stop();
    capture(speech.transcript);
  }

  const transcriptNode =
    speech.transcript.length > 0 ? (
      <>
        <Transcript text={speech.transcript} names={names} />
        {speech.listening ? <span style={{ color: "#F0B94D" }}>|</span> : null}
      </>
    ) : (
      <span style={{ color: "#B9C6E0" }}>
        {speech.listening ? "Say a task. For example: remind Rohan to buy milk this evening." : "Starting the microphone…"}
      </span>
    );

  return <GeneratedSpeak slots={{ transcript: transcriptNode }} actions={{ stop: handleStop }} />;
}

