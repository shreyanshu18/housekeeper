import { useEffect, useRef } from "react";
import { useSpeech, type SpeechState } from "./useSpeech";

/**
 * Listens for a spoken answer on a screen that asks a question ("Delete Buy milk?").
 * With `autoStart`, listening starts by itself, but only when the microphone is already
 * allowed, so no permission prompt appears without a tap.
 */
export function useVoiceAnswer(onAnswer: (said: string) => void, autoStart: boolean): SpeechState {
  const speech = useSpeech(onAnswer);
  const startRef = useRef(speech.start);

  useEffect(() => {
    startRef.current = speech.start;
  }, [speech.start]);

  useEffect(() => {
    if (!autoStart || !speech.supported || navigator.permissions === undefined) {
      return undefined;
    }
    let active = true;
    navigator.permissions
      .query({ name: "microphone" as PermissionName })
      .then((status) => {
        if (active && status.state === "granted") {
          startRef.current();
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [autoStart, speech.supported]);

  return speech;
}
