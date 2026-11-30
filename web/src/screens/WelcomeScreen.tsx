import GeneratedWelcome from "../design/generated/Welcome";

/**
 * The design's Welcome screen, brought to life: the task cards arrive one by one as if
 * just spoken, then float; the logo listens; the headline and button come in after.
 * The motion lives in index.css (.hk-welcome) so the generated screen stays as designed.
 */
export default function WelcomeScreen() {
  return (
    <div className="hk-welcome">
      <GeneratedWelcome />
    </div>
  );
}
