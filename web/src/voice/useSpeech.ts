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

export type SpeechError = "not-allowed" | "unsupported" | "other";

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

    recognition.onresult = (event) => {
      let interim = "";
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        const said = result[0].transcript.trim();
        if (result.isFinal) {
          if (said.length > 0) {
            onUtteranceRef.current?.(said);
          }
        } else {
          interim += result[0].transcript;
        }
      }
      setTranscript(interim.trim());
    };
    recognition.onstart = () => setListening(true);
    recognition.onerror = (event) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        setError("not-allowed");
      } else if (event.error !== "no-speech" && event.error !== "aborted") {
        setError("other");
      }
      setListening(false);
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
      setError("other");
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
