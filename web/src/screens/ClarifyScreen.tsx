import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { Avatar, Card, Header, Lead, Page } from "../components/Ui";
import { colors } from "../design/tokens";
import { unassignedOpen } from "../domain/assign";
import { useTasks } from "../store/tasks";

/** One question: who should do this task? Picking a person sets the owner. */
export default function ClarifyScreen() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { tasks, members, setOwner } = useTasks();
  const requested = params.get("id");
  const task =
    (requested !== null ? tasks.find((item) => item.id === requested && item.doneAt === null) : undefined) ??
    unassignedOpen(tasks)[0];

  if (task === undefined) {
    return <Navigate to="/board" replace />;
  }

  return (
    <Page>
      <Header title="One question" backTo="/board" />
      <div style={{ padding: "8px 20px 32px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <Lead>You said "{task.title}".</Lead>
        <div style={{ fontSize: "26px", lineHeight: "32px", fontWeight: 800, letterSpacing: "-0.5px" }}>Who should do it?</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {members.map((member) => (
            <Card key={member} style={{ padding: 0 }}>
              <button
                type="button"
                onClick={() => {
                  setOwner(task.id, member);
                  navigate("/board");
                }}
                style={{ width: "100%", display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", border: 0, background: "transparent", fontFamily: "inherit", fontSize: "16px", fontWeight: 700, color: colors.ink, cursor: "pointer", textAlign: "left" }}
              >
                <Avatar name={member} size={40} />
                {member}
              </button>
            </Card>
          ))}
        </div>
        <button
          type="button"
          onClick={() => navigate("/board")}
          style={{ height: "44px", border: 0, background: "transparent", color: colors.muted, fontSize: "15px", fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}
        >
          Leave it for now
        </button>
      </div>
    </Page>
  );
}
