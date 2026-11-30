// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isRepeat, useSpeech } from "./useSpeech";

type Result = { isFinal: boolean; 0: { transcript: string } };

class FakeRecognition {
  static latest: FakeRecognition | null = null;
  static starts = 0;
  lang = "";
  continuous = false;
  interimResults = false;
  onstart: (() => void) | null = null;
  onresult: ((event: { resultIndex: number; results: Result[] }) => void) | null = null;
  onerror: ((event: { error: string }) => void) | null = null;
  onend: (() => void) | null = null;
  results: Result[] = [];
  start() {
    FakeRecognition.latest = this;
    FakeRecognition.starts += 1;
    this.onstart?.();
  }
  stop() {
    this.onend?.();
  }
  abort() {}
  /** Android style: every event resends all results from the start of the session. */
  finish(text: string) {
    this.results = [...this.results, { isFinal: true, 0: { transcript: text } }];
    this.onresult?.({ resultIndex: 0, results: this.results });
  }
  fail(error: string) {
    this.onerror?.({ error });
    this.onend?.();
  }
}

beforeEach(() => {
  FakeRecognition.latest = null;
  FakeRecognition.starts = 0;
  (window as unknown as Record<string, unknown>).SpeechRecognition = FakeRecognition;
});

afterEach(() => {
  cleanup();
  delete (window as unknown as Record<string, unknown>).SpeechRecognition;
});

/** The recogniser the hook is using. */
function current(): FakeRecognition {
  if (FakeRecognition.latest === null) {
    throw new Error("not listening");
  }
  return FakeRecognition.latest;
}

function listen() {
  const heard: string[] = [];
  const hook = renderHook(() => useSpeech((text) => heard.push(text)));
  act(() => hook.result.current.start());
  return { hook, heard };
}

describe("useSpeech on real phones", () => {
  it("delivers each sentence once when Android resends earlier results", () => {
    const { heard } = listen();
    act(() => FakeRecognition.latest?.finish("Buy milk tomorrow"));
    act(() => FakeRecognition.latest?.finish("Call the doctor at 10am"));
    expect(heard).toEqual(["Buy milk tomorrow", "Call the doctor at 10am"]);
  });

  it("ignores the same sentence repeated straight away", () => {
    const { heard } = listen();
    act(() => FakeRecognition.latest?.finish("Buy milk tomorrow"));
    act(() => FakeRecognition.latest?.finish("buy milk tomorrow."));
    expect(heard).toEqual(["Buy milk tomorrow"]);
  });

  it("keeps listening through a brief network fault", () => {
    const { hook } = listen();
    const before = FakeRecognition.starts;
    act(() => FakeRecognition.latest?.fail("network"));
    expect(hook.result.current.error).toBeNull();
    expect(FakeRecognition.starts).toBe(before + 1);
  });

  it("reports a fault only when it keeps happening", () => {
    const { hook } = listen();
    const recognition = current();
    // Each restart fails before it starts, as a dead connection does.
    recognition.start = vi.fn();
    act(() => recognition.fail("network"));
    act(() => recognition.fail("network"));
    expect(hook.result.current.error).toBeNull();
    act(() => recognition.fail("network"));
    expect(hook.result.current.error).toBe("other");
  });

  it("says when the microphone cannot be reached", () => {
    const { hook } = listen();
    const recognition = current();
    recognition.start = vi.fn();
    act(() => {
      recognition.fail("audio-capture");
      recognition.fail("audio-capture");
      recognition.fail("audio-capture");
    });
    expect(hook.result.current.error).toBe("no-microphone");
  });

  it("clears an old error when listening starts again", () => {
    const { hook } = listen();
    act(() => FakeRecognition.latest?.fail("not-allowed"));
    expect(hook.result.current.error).toBe("not-allowed");
    act(() => hook.result.current.start());
    expect(hook.result.current.error).toBeNull();
  });
});

describe("isRepeat", () => {
  it("matches the same words soon after, ignoring case and punctuation", () => {
    expect(isRepeat({ text: "Buy milk.", at: 1000 }, "buy milk", 2000)).toBe(true);
    expect(isRepeat({ text: "Buy milk", at: 1000 }, "buy milk", 9000)).toBe(false);
    expect(isRepeat({ text: "Buy milk", at: 1000 }, "buy bread", 2000)).toBe(false);
  });
});
