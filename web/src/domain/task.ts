export type Repeat = "none" | "daily" | "weekly" | "monthly";

export interface Task {
  readonly id: string;
  readonly title: string;
  readonly owner: string | null;
  /** Due time as epoch milliseconds, or null when no time was given. */
  readonly dueAt: number | null;
  /** Completion time as epoch milliseconds, or null while the task is open. */
  readonly doneAt: number | null;
  readonly createdAt: number;
  readonly repeat: Repeat;
}

export interface NewTask {
  readonly title: string;
  readonly owner: string | null;
  readonly dueAt: number | null;
}
