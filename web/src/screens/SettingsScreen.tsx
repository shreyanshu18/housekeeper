import { Link, useNavigate } from "react-router-dom";
import { Button, Card, Header, Label, Page, Switch } from "../components/Ui";
import { colors } from "../design/tokens";
import { useAuth } from "../store/auth";
import { useTasks } from "../store/tasks";

const QUIET_START = ["20:00", "21:00", "22:00", "23:00"];
const QUIET_END = ["05:00", "06:00", "07:00", "08:00"];

function Row({ label, hint, children }: { readonly label: string; readonly hint?: string; readonly children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "60px", padding: "10px 16px", borderBottom: `1px solid ${colors.hairline}` }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: "16px", fontWeight: 700 }}>{label}</div>
        {hint ? <div style={{ fontSize: "13px", color: colors.muted }}>{hint}</div> : null}
      </div>
      {children}
    </div>
  );
}

function Choice({ value, options, onChange, label }: { readonly value: string; readonly options: readonly string[]; readonly onChange: (next: string) => void; readonly label: string }) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      style={{ height: "40px", borderRadius: "12px", border: `1px solid ${colors.hairline}`, padding: "0 10px", fontSize: "15px", fontFamily: "inherit", background: "#fff" }}
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

/** Settings that really change how the app behaves on this phone. */
export default function SettingsScreen() {
  const navigate = useNavigate();
  const { prefs, updatePrefs } = useTasks();
  const { session, signOut } = useAuth();

  return (
    <Page>
      <Header title="Settings" backTo="/family" />
      <div style={{ padding: "8px 20px 32px", display: "flex", flexDirection: "column", gap: "12px" }}>
        <Label>Notifications</Label>
        <Card style={{ padding: 0, overflow: "hidden" }}>
          <Row label="Reminders" hint="The Reminder screen shows what is due next">
            <Switch label="Reminders" on={prefs.remindersOn} onChange={(on) => updatePrefs({ remindersOn: on })} />
          </Row>
          <Row label="Morning summary" hint="Your day, with a button to read it aloud">
            <Switch label="Morning summary" on={prefs.morningSummaryOn} onChange={(on) => updatePrefs({ morningSummaryOn: on })} />
          </Row>
          <Row label="Quiet hours" hint="The Reminder screen waits until these end">
            <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
              <Choice label="Quiet from" value={prefs.quietFrom} options={QUIET_START} onChange={(value) => updatePrefs({ quietFrom: value })} />
              <span style={{ color: colors.muted }}>to</span>
              <Choice label="Quiet until" value={prefs.quietTo} options={QUIET_END} onChange={(value) => updatePrefs({ quietTo: value })} />
            </div>
          </Row>
        </Card>

        <Label>Speaking</Label>
        <Card style={{ padding: 0, overflow: "hidden" }}>
          <Link to="/settings/language" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px", textDecoration: "none", color: colors.ink }}>
            <div>
              <div style={{ fontSize: "16px", fontWeight: 700 }}>Languages</div>
              <div style={{ fontSize: "13px", color: colors.muted }}>{prefs.languages.join(", ")}</div>
            </div>
            <span aria-hidden="true" style={{ color: colors.muted }}>›</span>
          </Link>
        </Card>

        <Label>Account</Label>
        <Card style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ fontSize: "15px", color: colors.muted }}>
            Signed in as <b style={{ color: colors.ink }}>{session?.username ?? "nobody"}</b>
          </div>
          <Button variant="secondary" to="/account">Account and sync</Button>
          <Button
            variant="danger"
            onClick={() => {
              void signOut().then(() => navigate("/", { replace: true }));
            }}
          >
            Sign out on this phone
          </Button>
        </Card>

        <p style={{ margin: "4px 4px 0", fontSize: "13px", lineHeight: "18px", color: colors.muted }}>
          Your tasks are kept as text. Your voice is never stored.
        </p>
      </div>
    </Page>
  );
}
