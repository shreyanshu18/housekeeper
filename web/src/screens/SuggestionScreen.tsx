import { useNavigate } from "react-router-dom";
import { Avatar, Button, Card, Header, Lead, Page } from "../components/Ui";
import { colors } from "../design/tokens";
import { leastBusyMember, unassignedOpen } from "../domain/assign";
import { useTasks } from "../store/tasks";

/**
 * A suggestion for a task nobody has taken yet. It suggests the person with the
 * lightest load, as the design's "How I assign tasks" describes.
 */
export default function SuggestionScreen() {
  const navigate = useNavigate();
  const { tasks, members, setOwner } = useTasks();
  const waiting = unassignedOpen(tasks);
  const task = waiting[0];
  const suggested = task !== undefined ? leastBusyMember(tasks, members) : null;

  if (task === undefined || suggested === null) {
    return (
      <Page>
        <Header title="Suggestion" backTo="/board" />
        <div style={{ padding: "16px 24px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "24px", lineHeight: "30px", fontWeight: 800 }}>Everything has an owner</div>
          <Lead>There is nothing for me to suggest right now.</Lead>
          <Button to="/board">Back to the board</Button>
        </div>
      </Page>
    );
  }

  return (
    <Page>
      <Header title="Suggestion" backTo="/board" />
      <div style={{ padding: "8px 20px 32px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <div style={{ fontSize: "26px", lineHeight: "32px", fontWeight: 800, letterSpacing: "-0.5px" }}>Who should do "{task.title}"?</div>
        <Card style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px" }}>
          <Avatar name={suggested} size={44} />
          <div>
            <div style={{ fontSize: "16px", fontWeight: 800 }}>I suggest {suggested}</div>
            <div style={{ fontSize: "14px", color: colors.muted }}>They have the lightest day right now.</div>
          </div>
        </Card>
        <Button
          onClick={() => {
            setOwner(task.id, suggested);
            navigate("/board");
          }}
        >
          Yes, give it to {suggested}
        </Button>
        <Button variant="secondary" to={`/speak/clarify?id=${encodeURIComponent(task.id)}`}>
          Someone else
        </Button>
        <Button variant="secondary" to="/board">
          Not now
        </Button>
      </div>
    </Page>
  );
}
