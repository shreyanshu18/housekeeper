import { Link } from "react-router-dom";
import { Avatar, Card, Header, Label, Page } from "../components/Ui";
import { colors } from "../design/tokens";
import { formatClock } from "../domain/format";
import type { Task } from "../domain/task";
import { useTasks } from "../store/tasks";

const WEEKDAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function dayLabel(day: Date, today: Date): string {
  const offset = Math.round((day.getTime() - today.getTime()) / 86_400_000);
  const prefix = offset === 0 ? "Today" : offset === 1 ? "Tomorrow" : WEEKDAY[day.getDay()];
  return `${prefix}, ${day.getDate()} ${MONTH[day.getMonth()]}`;
}

function TaskLine({ task }: { readonly task: Task }) {
  return (
    <Link to={`/task?id=${encodeURIComponent(task.id)}`} style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none", color: "inherit", padding: "8px 0" }}>
      <Avatar name={task.owner} size={36} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: "15px", fontWeight: 700, lineHeight: "20px" }}>{task.title}</div>
        <div style={{ fontSize: "13px", lineHeight: "18px", color: colors.muted }}>{task.owner ?? "Anyone"}</div>
      </div>
      <div style={{ fontSize: "13px", fontWeight: 700, color: colors.muted }}>
        {task.dueAt !== null ? formatClock(new Date(task.dueAt)) : ""}
      </div>
    </Link>
  );
}

/** The week ahead: every open task, grouped by the day it is due. */
export default function WeekScreen() {
  const { tasks } = useTasks();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const days = Array.from({ length: 7 }, (_, index) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + index));
  const open = tasks.filter((task) => task.doneAt === null);
  const dayOf = (task: Task) => {
    if (task.dueAt === null) {
      return null;
    }
    const due = new Date(task.dueAt);
    return new Date(due.getFullYear(), due.getMonth(), due.getDate()).getTime();
  };
  const scheduled = open.filter((task) => dayOf(task) !== null);
  const unscheduled = open.filter((task) => dayOf(task) === null);

  return (
    <Page>
      <Header title="This week" backTo="/board" />
      <div style={{ padding: "8px 20px 32px", display: "flex", flexDirection: "column", gap: "12px" }}>
        {days.map((day) => {
          const dayTasks = scheduled
            .filter((task) => dayOf(task) === day.getTime())
            .sort((a, b) => (a.dueAt ?? 0) - (b.dueAt ?? 0));
          return (
            <div key={day.getTime()}>
              <Label>{dayLabel(day, today)}</Label>
              <Card style={{ marginTop: "8px", padding: "4px 16px" }}>
                {dayTasks.length === 0 ? (
                  <div style={{ padding: "12px 0", fontSize: "14px", color: colors.muted }}>Nothing due</div>
                ) : (
                  dayTasks.map((task) => <TaskLine key={task.id} task={task} />)
                )}
              </Card>
            </div>
          );
        })}
        {unscheduled.length > 0 ? (
          <div>
            <Label>No time set</Label>
            <Card style={{ marginTop: "8px", padding: "4px 16px" }}>
              {unscheduled.map((task) => (
                <TaskLine key={task.id} task={task} />
              ))}
            </Card>
          </div>
        ) : null}
      </div>
    </Page>
  );
}
