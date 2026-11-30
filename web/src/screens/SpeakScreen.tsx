import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import GeneratedSpeak from "../design/generated/Speak";
import { needsMoreWords } from "../domain/fragments";
import { formatDue } from "../domain/format";
import { DEFAULT_MEMBERS } from "../domain/owners";
import type { AssignRule } from "../domain/rules";
import type { Repeat } from "../domain/task";
import { useTasks } from "../store/tasks";
import { useSpeech } from "../voice/useSpeech";
import { routeFor, useCapture, type Outcome } from "./useCapture";

/* Non-capturing groups only: String.split keeps capture groups, which would break the odd/even check below. */
const TIME_WORDS =
  "\\b(?:today|tonight|tomorrow|morning|afternoon|evening|night|monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|midnight)\\b";
const CLOCK = "\\b\\d{1,2}(?::\\d{2})?\\s?(?:am|pm)\\b|\\b(?:at\\s+)?\\d{1,2}:\\d{2}\\b";
/** How long the line about the last saved sentence stays on screen. */
const FEEDBACK_MS = 6000;
/** After a sentence is acted on, this much quiet finishes the session by itself. */
const FINISH_AFTER_QUIET_MS = 2000;
/** A fragment that looks unfinished waits this long for the rest of the sentence. */
const JOIN_PAUSE_MS = 1500;
/** With the mic on and nothing heard for this long, listening stops. */
const SILENCE_MS = 8000;

interface Feedback {
  readonly text: string;
  /** Puts things back as they were, when the sentence can be undone. */
  readonly undo: (() => void) | null;
}

/** What the feedback line can undo with. */
interface UndoActions {
  readonly undoLastSaved: () => void;
  readonly setDue: (id: string, dueAt: number) => void;
  readonly updateRepeat: (id: string, repeat: Repeat) => void;
  readonly setRules: (rules: readonly AssignRule[]) => void;
}

const REPEAT_TEXT: Readonly<Record<Repeat, string>> = {
  none: "no longer repeats",
  daily: "repeats every day",
  weekly: "repeats every week",
  monthly: "repeats every month",
};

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

/** One short line describing what a sentence did, with Undo where it can be undone. */
function describe(outcome: Outcome, now: Date, actions: UndoActions): Feedback {
  switch (outcome.kind) {
    case "saved": {
      if (outcome.tasks.length > 1) {
        return { text: `Saved ${outcome.tasks.length} tasks`, undo: actions.undoLastSaved };
      }
      const task = outcome.tasks[0];
      const parts = [task.title, task.owner, task.dueAt !== null ? formatDue(task.dueAt, now) : null].filter(Boolean);
      return { text: `Saved: ${parts.join(" · ")}`, undo: actions.undoLastSaved };
    }
    case "done":
      return { text: `Marked done: ${outcome.task.title}`, undo: null };
    case "assigned":
      return { text: `${outcome.task.title} is now with ${outcome.owner}`, undo: null };
    case "moved": {
      const { task, previous } = outcome;
      return {
        text: `Moved: ${task.title} · ${formatDue(outcome.dueAt, now)}`,
        undo: previous !== null ? () => actions.setDue(task.id, previous) : null,
      };
    }
    case "repeated": {
      const { task, previous } = outcome;
      return { text: `${task.title} ${REPEAT_TEXT[outcome.repeat]}`, undo: () => actions.updateRepeat(task.id, previous) };
    }
    case "delete":
      return { text: "Are you sure?", undo: null };
    case "show":
      return { text: "Opening that day", undo: null };
    case "rule":
      return { text: `From now on, ${outcome.owner} does the ${outcome.words}`, undo: () => actions.setRules(outcome.previous) };
    case "unclear":
      return { text: "Didn't catch that. Try again.", undo: null };
  }
}

/** The design's Speak screen. Each sentence is saved as soon as it is heard. */
export default function SpeakScreen() {
  const navigate = useNavigate();
  const { members, undoLastSaved, setDue, updateRepeat, setRules } = useTasks();
  const capture = useCapture();
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const mountedRef = useRef(true);
  const finishTimerRef = useRef<number | null>(null);
  const pendingRef = useRef<{ readonly text: string; readonly timer: number } | null>(null);

  const cancelFinish = useCallback(() => {
    if (finishTimerRef.current !== null) {
      window.clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
  }, []);

  const processUtterance = useCallback(
    (utterance: string) => {
      cancelFinish();
      const outcome = capture(utterance);
      // Deleting always asks first, and a question opens its day; both only from a screen the person is still on.
      if (outcome.kind === "delete" || outcome.kind === "show") {
        if (mountedRef.current) {
          navigate(routeFor(outcome));
        }
        return;
      }
      setFeedback(describe(outcome, new Date(), { undoLastSaved, setDue, updateRepeat, setRules }));
      // Something was acted on: once the person goes quiet, the task is done and we leave.
      // A task nobody could be picked for goes to the design's one question first.
      if (outcome.kind !== "unclear") {
        const next = outcome.kind === "saved" && outcome.needsOwner !== null ? routeFor(outcome) : "/board";
        finishTimerRef.current = window.setTimeout(() => {
          finishTimerRef.current = null;
          if (mountedRef.current) {
            navigate(next, { replace: true });
          }
        }, FINISH_AFTER_QUIET_MS);
      }
    },
    [capture, navigate, cancelFinish, undoLastSaved, setDue, updateRepeat, setRules],
  );

  // A fragment that ends mid-sentence waits briefly; the next result joins it.
  const handleUtterance = useCallback(
    (utterance: string) => {
      const pending = pendingRef.current;
      if (pending !== null) {
        window.clearTimeout(pending.timer);
        pendingRef.current = null;
      }
      const joined = pending !== null ? `${pending.text} ${utterance}` : utterance;
      if (needsMoreWords(joined)) {
        const timer = window.setTimeout(() => {
          pendingRef.current = null;
          processUtterance(joined);
        }, JOIN_PAUSE_MS);
        pendingRef.current = { text: joined, timer };
        return;
      }
      processUtterance(joined);
    },
    [processUtterance],
  );

  const processRef = useRef(processUtterance);
  useEffect(() => {
    processRef.current = processUtterance;
  }, [processUtterance]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      cancelFinish();
      // Leaving with a fragment still waiting: save what was said rather than lose it.
      const pending = pendingRef.current;
      if (pending !== null) {
        window.clearTimeout(pending.timer);
        pendingRef.current = null;
        processRef.current(pending.text);
      }
    };
  }, [cancelFinish]);

  const speech = useSpeech(handleUtterance);
  const names = useMemo(() => [...new Set([...DEFAULT_MEMBERS, ...members])], [members]);

  // Still talking: keep the session open.
  useEffect(() => {
    if (speech.transcript.length > 0) {
      cancelFinish();
    }
  }, [speech.transcript, cancelFinish]);

  useEffect(() => {
    if (feedback === null) {
      return undefined;
    }
    const timer = window.setTimeout(() => setFeedback(null), FEEDBACK_MS);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  // Mic on but nothing heard for a while: stop, and say so.
  const stopListening = speech.stop;
  useEffect(() => {
    if (!speech.listening) {
      return undefined;
    }
    const timer = window.setTimeout(() => {
      stopListening();
      setFeedback({ text: "I didn't hear anything. Tap the mic to try again.", undo: null });
    }, SILENCE_MS);
    return () => window.clearTimeout(timer);
  }, [speech.listening, speech.transcript, feedback, stopListening]);

  useEffect(() => {
    if (speech.error === "not-allowed") {
      navigate("/states/mic-blocked", { replace: true });
    } else if (speech.error === "unsupported") {
      navigate("/type", { replace: true });
    } else if (speech.error === "other") {
      navigate("/states/error", { replace: true });
    }
  }, [speech.error, navigate]);

  /** The big button: a tap starts listening, and a tap while listening finishes. */
  function handleMic(event: MouseEvent<HTMLElement>) {
    event.preventDefault();
    if (speech.listening) {
      speech.stop();
      navigate("/board");
    } else {
      speech.start();
    }
  }

  function handleUndo() {
    cancelFinish();
    feedback?.undo?.();
    setFeedback({ text: "Undone", undo: null });
  }

  const transcriptNode = (
    <>
      {speech.transcript.length > 0 ? (
        <>
          <Transcript text={speech.transcript} names={names} />
          {speech.listening ? <span style={{ color: "#F0B94D" }}>|</span> : null}
        </>
      ) : (
        <span style={{ color: "#B9C6E0" }}>
          {speech.listening
            ? "Say a task. For example: remind Rohan to buy milk this evening."
            : "Tap the mic. Choose Allow when Chrome asks for the microphone."}
        </span>
      )}
      {feedback !== null ? (
        <div
          role="status"
          style={{
            marginTop: "20px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "12px 14px",
            borderRadius: "16px",
            background: "rgba(255,255,255,.1)",
            color: "#fff",
            fontSize: "15px",
            lineHeight: "20px",
          }}
        >
          <span style={{ flex: 1 }}>{feedback.text}</span>
          {feedback.undo !== null ? (
            <button
              type="button"
              onClick={handleUndo}
              style={{ border: 0, background: "transparent", color: "#F0B94D", fontSize: "15px", fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}
            >
              Undo
            </button>
          ) : null}
        </div>
      ) : null}
    </>
  );

  return (
    <GeneratedSpeak
      slots={{
        transcript: transcriptNode,
        "status-badge": (
          <>
            <span
              aria-hidden="true"
              style={{ width: "8px", height: "8px", borderRadius: "4px", background: speech.listening ? "#FF6B6B" : "#8592AB" }}
            />
            <span role="status">{speech.listening ? "Listening" : "Mic off"}</span>
          </>
        ),
        "mic-label": speech.listening ? "Tap to finish" : "Tap to speak",
      }}
      actions={{ stop: handleMic }}
    />
  );
}
