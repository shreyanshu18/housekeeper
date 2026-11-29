import { Link } from "react-router-dom";
import GeneratedSettings from "../design/generated/Settings";
import { useAuth } from "../store/auth";
import { useTasks } from "../store/tasks";
import { DesignSwitch, SettingsRow, designSectionLabel, designShadow, settingsValue } from "./designBits";

/** Quiet hours the row steps through on each tap. */
const QUIET_CHOICES: ReadonlyArray<{ readonly from: string; readonly to: string }> = [
  { from: "21:00", to: "06:00" },
  { from: "22:00", to: "07:00" },
  { from: "23:00", to: "07:00" },
];

/** "22:00" -> "10 PM" */
export function hourLabel(clock: string): string {
  const hour = Number(clock.slice(0, 2));
  const suffix = hour >= 12 ? "PM" : "AM";
  const twelve = hour % 12 === 0 ? 12 : hour % 12;
  return `${twelve} ${suffix}`;
}

const groupCard = { background: "#fff", borderRadius: "24px", overflow: "hidden", boxShadow: designShadow } as const;
const rowButton = { display: "block", width: "100%", border: 0, padding: 0, background: "transparent", fontFamily: "inherit", color: "#0F1B33", textAlign: "left", cursor: "pointer" } as const;

function Icon({ path }: { readonly path: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#25488A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

/** The design's Settings screen (F3), with each row working. */
export default function SettingsScreen() {
  const { prefs, updatePrefs } = useTasks();
  const { session } = useAuth();
  const quietIndex = QUIET_CHOICES.findIndex((choice) => choice.from === prefs.quietFrom && choice.to === prefs.quietTo);

  function nextQuietHours() {
    const next = QUIET_CHOICES[(quietIndex + 1) % QUIET_CHOICES.length];
    updatePrefs({ quietFrom: next.from, quietTo: next.to });
  }

  return (
    <GeneratedSettings
      slots={{
        "settings-body": (
          <>
            <div style={designSectionLabel}>Notifications</div>
            <div style={groupCard}>
              <SettingsRow icon={<Icon path="M6 16V11a6 6 0 1112 0v5l1.500 2h-15zM10 21h4" />} label="Reminders">
                <DesignSwitch label="Reminders" on={prefs.remindersOn} onChange={(on) => updatePrefs({ remindersOn: on })} />
              </SettingsRow>
              <button type="button" style={rowButton} onClick={() => updatePrefs({ morningSummaryOn: !prefs.morningSummaryOn })} aria-label={`Morning summary, ${prefs.morningSummaryOn ? "on at 8 AM" : "off"}`}>
                <SettingsRow icon={<Icon path="M3 5h18v16H3zM3 10h18M8 3v4M16 3v4" />} label="Morning summary">
                  <span style={settingsValue}>{prefs.morningSummaryOn ? "8:00 AM" : "Off"}</span>
                </SettingsRow>
              </button>
              <button type="button" style={rowButton} onClick={nextQuietHours} aria-label={`Quiet hours, ${hourLabel(prefs.quietFrom)} to ${hourLabel(prefs.quietTo)}. Tap to change`}>
                <SettingsRow icon={<Icon path="M5 11h14v10H5zM8 11V8a4 4 0 018 0v3" />} label="Quiet hours" last>
                  <span style={settingsValue}>{`${hourLabel(prefs.quietFrom)} to ${hourLabel(prefs.quietTo)}`}</span>
                </SettingsRow>
              </button>
            </div>

            <div style={designSectionLabel}>Speaking</div>
            <div style={groupCard}>
              <Link to="/settings/language" style={{ ...rowButton, textDecoration: "none" }}>
                <SettingsRow icon={<Icon path="M9 3h6v11H9zM5 11a7 7 0 0014 0M12 18v3" />} label="I speak" last>
                  <span style={settingsValue}>{prefs.languages.join(", ")}</span>
                </SettingsRow>
              </Link>
            </div>

            <div style={designSectionLabel}>Family</div>
            <div style={groupCard}>
              <SettingsRow icon={<Icon path="M9 4.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7zM2.500 20c0-3.500 3-6 6.500-6s6.500 2.500 6.500 6M16 5a3.500 3.500 0 010 7" />} label="Family account">
                <span style={settingsValue}>{session?.username ?? ""}</span>
              </SettingsRow>
              <Link to="/account" style={{ ...rowButton, textDecoration: "none" }}>
                <SettingsRow icon={<Icon path="M6 6l12 12M18 6L6 18" />} label="Leave family" last />
              </Link>
            </div>

            <div style={{ fontSize: "12px", lineHeight: "16px", color: "#5B6579", margin: "16px 8px" }}>
              We keep your tasks as text. Audio is never stored.
            </div>
          </>
        ),
      }}
    />
  );
}
