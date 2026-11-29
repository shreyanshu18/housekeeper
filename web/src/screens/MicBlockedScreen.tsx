import GeneratedMicBlocked from "../design/generated/MicBlocked";

/**
 * The design's "Microphone is off" (S1). A web page cannot open the browser's settings,
 * so it says where the switch is, and "Try again" goes back to speaking.
 */
export default function MicBlockedScreen() {
  return (
    <GeneratedMicBlocked
      slots={{
        "blocked-help": "Tap the lock icon next to the web address, set Microphone to Allow, then try again. You can also type your tasks.",
        "blocked-button": "Try again",
      }}
    />
  );
}
