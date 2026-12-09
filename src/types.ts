export type Priority = "low" | "medium" | "high";
export type Filter = "all" | "done" | "pending";

export type Task = {
  id: number;
  title: string;
  isDone: boolean;
  priority: Priority;
  dueDate: string; // ISO date (YYYY-MM-DD) or ""
};

export type TaskFormValues = Omit<Task, "id" | "isDone">;

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: "کم",
  medium: "متوسط",
  high: "زیاد",
};

export const FILTER_LABELS: Record<Filter, string> = {
  all: "همه",
  done: "انجام‌شده",
  pending: "در انتظار",
};

export const PRIORITIES = Object.keys(PRIORITY_LABELS) as Priority[];
export const FILTERS = Object.keys(FILTER_LABELS) as Filter[];
