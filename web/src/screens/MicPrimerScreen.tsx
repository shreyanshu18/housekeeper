import type { MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import GeneratedMicPrimer from "../design/generated/MicPrimer";

/**
 * The design's "This app listens to you" (V2). "Allow microphone" really asks the browser
 * for the microphone, so the first time the person speaks it just works. Then the family
 * setup follows; if the browser refuses, the design's mic-blocked screen explains how to fix it.
 */
export default function MicPrimerScreen() {
  const navigate = useNavigate();

  async function allow(event: MouseEvent<HTMLElement>) {
    event.preventDefault();
    if (navigator.mediaDevices?.getUserMedia === undefined) {
      // No microphone access in this browser: typing still works, so carry on.
      navigate("/onboarding/family");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // Only the permission was needed: stop listening straight away.
      for (const track of stream.getTracks()) {
        track.stop();
      }
      navigate("/onboarding/family");
    } catch (error) {
      const refused = error instanceof DOMException && (error.name === "NotAllowedError" || error.name === "SecurityError");
      navigate(refused ? "/states/mic-blocked" : "/onboarding/family");
    }
  }

  return <GeneratedMicPrimer actions={{ allow: (event) => void allow(event) }} />;
}
