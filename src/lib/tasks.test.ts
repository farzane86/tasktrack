import { describe, expect, it } from "vitest";
import { filterTasks, isOverdue } from "./tasks";
import type { Task } from "../types";

const tasks: Task[] = [
  { id: 1, title: "Design login screen", isDone: false, priority: "high", dueDate: "2026-12-20" },
  { id: 2, title: "Fix pagination bug", isDone: true, priority: "medium", dueDate: "2026-12-05" },
  { id: 3, title: "Write API docs", isDone: false, priority: "low", dueDate: "" },
];

const ids = (list: Task[]) => list.map((task) => task.id);

describe("filterTasks", () => {
  it("returns every task with an empty search and the 'all' filter", () => {
    expect(ids(filterTasks(tasks, "", "all"))).toEqual([1, 2, 3]);
  });

  it("filters by status", () => {
    expect(ids(filterTasks(tasks, "", "done"))).toEqual([2]);
    expect(ids(filterTasks(tasks, "", "pending"))).toEqual([1, 3]);
  });

  it("searches the title, ignoring case and surrounding spaces", () => {
    expect(ids(filterTasks(tasks, "  LOGIN ", "all"))).toEqual([1]);
  });

  it("applies search and status together", () => {
    expect(ids(filterTasks(tasks, "pagination", "pending"))).toEqual([]);
    expect(ids(filterTasks(tasks, "pagination", "done"))).toEqual([2]);
  });

  it("does not modify the original list", () => {
    filterTasks(tasks, "login", "all");
    expect(tasks).toHaveLength(3);
  });
});

describe("isOverdue", () => {
  const today = "2026-12-10";

  it("is true for an unfinished task with a past due date", () => {
    expect(isOverdue({ ...tasks[0]!, dueDate: "2026-12-01" }, today)).toBe(true);
  });

  it("is false for finished tasks, future dates and tasks without a date", () => {
    expect(isOverdue({ ...tasks[1]!, dueDate: "2026-12-01" }, today)).toBe(false);
    expect(isOverdue(tasks[0]!, today)).toBe(false);
    expect(isOverdue(tasks[2]!, today)).toBe(false);
  });
});
