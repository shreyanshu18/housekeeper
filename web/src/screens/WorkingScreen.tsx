import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import GeneratedWorking from "../design/generated/Working";

const SHOW_RESULT_AFTER_MS = 1400;

/** Shows the design's "working it out" state briefly, then moves on to what was saved. */
export default function WorkingScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => navigate("/speak/saved", { replace: true }), SHOW_RESULT_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [navigate]);

  return <GeneratedWorking />;
}
