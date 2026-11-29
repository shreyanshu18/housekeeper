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
  readonly transcript: string;
  readonly error: SpeechError | null;
  readonly stop: () => void;
}

/**
 * Live speech-to-text with the browser's built-in recogniser. Works in Chrome,
 * Edge and Safari. Browsers without it report `unsupported` so the app can offer typing.
 */
export function useSpeech(autoStart: boolean): SpeechState {
  const Recognition = getConstructor();
  const supported = Recognition !== null;
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState<SpeechError | null>(supported ? null : "unsupported");
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const finalRef = useRef("");
  const stoppedByUserRef = useRef(false);

  const stop = useCallback(() => {
    stoppedByUserRef.current = true;
    recognitionRef.current?.stop();
    setListening(false);
  }, []);

  useEffect(() => {
    if (!autoStart || Recognition === null) {
      return;
    }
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
        if (result.isFinal) {
          finalRef.current = `${finalRef.current} ${result[0].transcript}`.trim();
        } else {
          interim += result[0].transcript;
        }
      }
      setTranscript(`${finalRef.current} ${interim}`.trim());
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
      // Chrome ends a session after silence; restart unless the person tapped stop.
      if (!stoppedByUserRef.current && recognitionRef.current === recognition) {
        try {
          recognition.start();
        } catch {
          setListening(false);
        }
      } else {
        setListening(false);
      }
    };

    // Start once the effect has returned, so any state change happens outside the effect body.
    queueMicrotask(() => {
      try {
        recognition.start();
      } catch {
        setError("other");
      }
    });

    return () => {
      stoppedByUserRef.current = true;
      recognitionRef.current = null;
      recognition.abort();
    };
  }, [autoStart, Recognition]);

  return { supported, listening, transcript, error, stop };
}
