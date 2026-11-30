import { Link } from "react-router-dom";
import { addDays, monthLabel, weekDays } from "../../domain/day";

const WEEKDAY_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** The design's round arrow buttons in the week calendar. */
const weekArrow = {
  width: "32px",
  height: "32px",
  borderRadius: "16px",
  border: 0,
  padding: 0,
  background: "#EEF2FA",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#0F1B33",
  fontSize: "18px",
  fontWeight: 700,
  lineHeight: 1,
  fontFamily: "inherit",
  cursor: "pointer",
} as const;

/**
 * The design's week calendar under the day's summary. Arrows move a week, a tap on a day
 * selects it, and the month opens the Week view.
 */
export function WeekStrip({
  day,
  today,
  hasTasks,
  onChange,
}: {
  readonly day: string;
  readonly today: string;
  readonly hasTasks: (key: string) => boolean;
  readonly onChange: (key: string) => void;
}) {
  const days = weekDays(day);

  return (
    <>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
        <button type="button" className="hk-hit" aria-label="Previous week" onClick={() => onChange(addDays(day, -7))} style={weekArrow}>
          ‹
        </button>
        <Link
          to={`/week?day=${day}`}
          aria-label={`${monthLabel(days)}. Open the week view`}
          className="hk-hit"
          style={{ fontSize: "14px", fontWeight: 800, lineHeight: "20px", color: "#0F1B33", textDecoration: "none" }}
        >
          {monthLabel(days)}
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          {days.includes(today) ? null : (
            <button type="button" className="hk-hit" onClick={() => onChange(today)} style={{ ...weekArrow, width: "auto", padding: "0 10px", fontSize: "12px", fontWeight: 800 }}>
              Today
            </button>
          )}
          <button type="button" className="hk-hit" aria-label="Next week" onClick={() => onChange(addDays(day, 7))} style={weekArrow}>
            ›
          </button>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {days.map((key, index) => {
          const selected = key === day;
          const isToday = key === today;
          const dayNumber = Number(key.slice(8));
          const busy = hasTasks(key);
          return (
            <button
              key={key}
              type="button"
              onClick={() => onChange(key)}
              aria-pressed={selected}
              aria-current={isToday ? "date" : undefined}
              aria-label={`${WEEKDAY_SHORT[index]} ${dayNumber}${isToday ? ", today" : ""}${busy ? ", has tasks" : ""}`}
              style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", border: 0, background: "transparent", padding: 0, fontFamily: "inherit", cursor: "pointer" }}
            >
              <span style={{ fontSize: "12px", lineHeight: "16px", color: "#5B6579", fontWeight: 600 }}>{WEEKDAY_SHORT[index]}</span>
              <span
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "15px",
                  fontWeight: selected || isToday ? 800 : 700,
                  background: selected ? "#14284B" : "transparent",
                  color: selected ? "#fff" : isToday ? "#25488A" : "#0F1B33",
                }}
              >
                {dayNumber}
              </span>
              <span style={{ width: "6px", height: "6px", borderRadius: "3px", background: busy ? "#F0B94D" : "transparent" }} />
            </button>
          );
        })}
      </div>
    </>
  );
}
