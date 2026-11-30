import { useCallback, useEffect, useRef, useState } from "react";

/** Minimal typings for the Web Speech API, which browsers expose under prefixes. */
interface SpeechRecognitionResultLike {
  readonly isFinal: boolean;
  readonly 0: { readonly transcript: string };
}

interface SpeechRecognitionEventLike {
  readonly resultIndex: number;
  readonly results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorLike {
  readonly error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorLike) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

function getConstructor(): SpeechRecognitionConstructor | null {
  const scope = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return scope.SpeechRecognition ?? scope.webkitSpeechRecognition ?? null;
}

export type SpeechError = "not-allowed" | "no-microphone" | "unsupported" | "other";

/** Brief recognition faults in a row that are retried before the error is reported. */
const MAX_FAULTS = 2;
/** The same sentence again within this time is the recogniser repeating itself. */
const REPEAT_WINDOW_MS = 4000;

function normalise(text: string): string {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

/** True when Android Chrome delivers a sentence it has just delivered. */
export function isRepeat(last: { readonly text: string; readonly at: number } | null, said: string, now = Date.now()): boolean {
  return last !== null && now - last.at < REPEAT_WINDOW_MS && normalise(last.text) === normalise(said);
}

export interface SpeechState {
  readonly supported: boolean;
  readonly listening: boolean;
  /** The words being said right now, before the sentence is finished. */
  readonly transcript: string;
  readonly error: SpeechError | null;
  /** Starts listening. Call it from a tap, so the browser can ask for the microphone. */
  readonly start: () => void;
  /** Stops listening. A sentence already being heard is still delivered. */
  readonly stop: () => void;
  /** Stops listening and throws away anything not yet delivered. */
  readonly cancel: () => void;
}

/**
 * Live speech-to-text with the browser's built-in recogniser. Listening starts and stops
 * only when the person asks, so the browser's microphone prompt appears from a tap. Each
 * finished sentence is passed to `onUtterance` straight away, so it can be saved at once.
 * Browsers without the recogniser report `unsupported` so the app can offer typing.
 */
export function useSpeech(onUtterance?: (text: string) => void): SpeechState {
  const Recognition = getConstructor();
  const supported = Recognition !== null;
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState<SpeechError | null>(supported ? null : "unsupported");
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const stoppedByUserRef = useRef(true);
  const onUtteranceRef = useRef(onUtterance);
  /** The last sentence delivered and when, so a repeat of it is not saved twice. */
  const lastDeliveredRef = useRef<{ readonly text: string; readonly at: number } | null>(null);
  /** Brief faults (network, no microphone yet) in a row, retried before giving up. */
  const faultsRef = useRef(0);

  useEffect(() => {
    onUtteranceRef.current = onUtterance;
  }, [onUtterance]);

  const start = useCallback(() => {
    if (Recognition === null) {
      return;
    }
    recognitionRef.current?.abort();
    const recognition = new Recognition();
    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognitionRef.current = recognition;
    stoppedByUserRef.current = false;
    faultsRef.current = 0;
    setError(null);
    /** Results already delivered in this session. Android repeats finished results. */
    const delivered = new Set<number>();

    recognition.onresult = (event) => {
      let interim = "";
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        const said = result[0].transcript.trim();
        if (result.isFinal) {
          if (said.length > 0 && !delivered.has(index) && !isRepeat(lastDeliveredRef.current, said)) {
            delivered.add(index);
            lastDeliveredRef.current = { text: said, at: Date.now() };
            onUtteranceRef.current?.(said);
          }
        } else {
          interim += result[0].transcript;
        }
      }
      setTranscript(interim.trim());
    };
    recognition.onstart = () => {
      faultsRef.current = 0;
      setListening(true);
    };
    recognition.onerror = (event) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        stoppedByUserRef.current = true;
        setError("not-allowed");
        setListening(false);
        return;
      }
      if (event.error === "no-speech" || event.error === "aborted") {
        return;
      }
      // A network blip or a microphone that is busy for a moment: try again quietly
      // (the session restarts when it ends), and only give up after a few in a row.
      faultsRef.current += 1;
      if (faultsRef.current > MAX_FAULTS) {
        stoppedByUserRef.current = true;
        setError(event.error === "audio-capture" ? "no-microphone" : "other");
        setListening(false);
      }
    };
    recognition.onend = () => {
      if (recognitionRef.current !== recognition) {
        return;
      }
      // Chrome ends a session after silence; carry on unless the person stopped.
      if (!stoppedByUserRef.current) {
        try {
          recognition.start();
          return;
        } catch {
          // Fall through and stop listening.
        }
      }
      recognitionRef.current = null;
      setListening(false);
      setTranscript("");
    };

    try {
      recognition.start();
    } catch {
      // Usually a session that has not finished closing; one more try a moment later.
      window.setTimeout(() => {
        if (recognitionRef.current !== recognition) {
          return;
        }
        try {
          recognition.start();
        } catch {
          setError("other");
        }
      }, 300);
    }
  }, [Recognition]);

  const stop = useCallback(() => {
    stoppedByUserRef.current = true;
    recognitionRef.current?.stop();
  }, []);

  const cancel = useCallback(() => {
    stoppedByUserRef.current = true;
    const recognition = recognitionRef.current;
    recognitionRef.current = null;
    if (recognition !== null) {
      recognition.onresult = null;
      recognition.abort();
    }
    setListening(false);
    setTranscript("");
  }, []);

  // Leaving the screen stops listening, but a sentence already being heard is still delivered.
  useEffect(() => {
    return () => {
      stoppedByUserRef.current = true;
      recognitionRef.current?.stop();
    };
  }, []);

  return { supported, listening, transcript, error, start, stop, cancel };
}
