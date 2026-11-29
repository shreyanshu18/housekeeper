import { useState } from "react";
import type { MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import GeneratedLanguage from "../design/generated/Language";
import { useTasks } from "../store/tasks";

const LANGUAGES = ["Hindi", "English", "Gujarati", "Marathi", "Tamil", "Bengali"] as const;

/** The design's "I speak" screen (F4). Choices are kept when Save is tapped. */
export default function LanguageScreen() {
  const navigate = useNavigate();
  const { prefs, updatePrefs } = useTasks();
  const [chosen, setChosen] = useState<readonly string[]>(prefs.languages);

  function toggle(language: string) {
    setChosen((current) => {
      const selected = current.includes(language);
      // At least one language stays selected.
      if (selected && current.length === 1) {
        return current;
      }
      return selected ? current.filter((item) => item !== language) : [...current, language];
    });
  }

  function save(event: MouseEvent<HTMLElement>) {
    event.preventDefault();
    updatePrefs({ languages: [...chosen] });
    navigate("/settings");
  }

  return (
    <GeneratedLanguage
      slots={{
        "language-list": (
          <>
            {LANGUAGES.map((language, index) => {
              const selected = chosen.includes(language);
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
                    minHeight: "60px",
                    padding: "0 16px",
                    border: 0,
                    borderBottom: index === LANGUAGES.length - 1 ? "none" : "1px solid #E3E7F0",
                    background: "#fff",
                    fontSize: "16px",
                    fontWeight: 700,
                    lineHeight: "24px",
                    fontFamily: "inherit",
                    color: "#0F1B33",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <span style={{ flex: 1 }}>{language}</span>
                  {selected ? (
                    <span style={{ width: "26px", height: "26px", borderRadius: "8px", background: "#14284B", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12l5 5 9-10" />
                      </svg>
                    </span>
                  ) : (
                    <span style={{ width: "26px", height: "26px", borderRadius: "8px", border: "2px solid #E3E7F0", boxSizing: "border-box" }} />
                  )}
                </button>
              );
            })}
          </>
        ),
      }}
      actions={{ save }}
    />
  );
}
