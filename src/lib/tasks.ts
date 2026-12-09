import type { Filter, Task } from "../types";

export function filterTasks(tasks: Task[], searchValue: string, filter: Filter): Task[] {
  const query = searchValue.trim().toLowerCase();

  return tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(query);
    const matchesFilter =
      filter === "all" ||
      (filter === "done" && task.isDone) ||
      (filter === "pending" && !task.isDone);
    return matchesSearch && matchesFilter;
  });
}

export function isOverdue(task: Task, today: string): boolean {
  return !task.isDone && task.dueDate !== "" && task.dueDate < today;
}

// Local date as YYYY-MM-DD, the same format <input type="date"> produces.
export function getToday(): string {
  return new Date().toLocaleDateString("en-CA");
}
