import { Card, Header, Label, Lead, Page } from "../components/Ui";
import { colors } from "../design/tokens";
import { useTasks } from "../store/tasks";

const LANGUAGES = ["English", "Hindi", "Gujarati", "Marathi", "Tamil", "Bengali"] as const;

/** The languages your family speaks. The app's screens stay in English. */
export default function LanguageScreen() {
  const { prefs, updatePrefs } = useTasks();

  function toggle(language: string) {
    const selected = prefs.languages.includes(language);
    if (selected && prefs.languages.length === 1) {
      return;
    }
    updatePrefs({
      languages: selected ? prefs.languages.filter((item) => item !== language) : [...prefs.languages, language],
    });
  }

  return (
    <Page>
      <Header title="Languages" backTo="/settings" />
      <div style={{ padding: "8px 24px 0", display: "flex", flexDirection: "column", gap: "12px" }}>
        <Lead>Pick every language your family uses. At least one stays selected.</Lead>
        <Label>I speak</Label>
        <Card style={{ padding: 0, overflow: "hidden" }}>
          {LANGUAGES.map((language, index) => {
            const selected = prefs.languages.includes(language);
            return (
              <button
                key={language}
                type="button"
                role="checkbox"
                aria-checked={selected}
                onClick={() => toggle(language)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px",
                  border: 0,
                  borderTop: index === 0 ? "none" : `1px solid ${colors.hairline}`,
                  background: "#fff",
                  fontSize: "16px",
                  fontWeight: 700,
                  fontFamily: "inherit",
                  color: colors.ink,
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                {language}
                <span
                  aria-hidden="true"
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "8px",
                    border: `2px solid ${selected ? colors.success : colors.hairline}`,
                    background: selected ? colors.successSoft : "#fff",
                    color: colors.success,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "14px",
                    fontWeight: 800,
                  }}
                >
                  {selected ? "✓" : ""}
                </span>
              </button>
            );
          })}
        </Card>
        <p style={{ margin: 0, fontSize: "13px", lineHeight: "18px", color: colors.muted }}>
          The app's screens stay in English for now. Voice input listens in English.
        </p>
      </div>
    </Page>
  );
}
