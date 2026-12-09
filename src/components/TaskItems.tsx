import { formatJalali } from "../lib/jalali";
import { getToday, isOverdue } from "../lib/tasks";
import { PRIORITY_LABELS } from "../types";
import type { Priority, Task } from "../types";

type TaskItemsProps = {
  taskItems: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

const priorityColor: Record<Priority, string> = {
  low: "bg-sky-100 text-sky-800",
  medium: "bg-amber-100 text-amber-800",
  high: "bg-rose-100 text-rose-800",
};

export function TaskItems({ taskItems, onToggle, onDelete }: TaskItemsProps) {
  const today = getToday();

  return (
    <ul className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white">
      {taskItems.map((task) => {
        const overdue = isOverdue(task, today);

        return (
          <li key={task.id} className="flex items-start gap-3 p-4">
            <input
              type="checkbox"
              checked={task.isDone}
              onChange={() => onToggle(task.id)}
              aria-label={`علامت‌گذاری «${task.title}» به‌عنوان انجام‌شده`}
              className="mt-1 h-4 w-4 shrink-0 accent-indigo-600"
            />
            <div className="min-w-0 flex-1">
              <p
                className={`break-words font-medium ${
                  task.isDone ? "text-slate-400 line-through" : ""
                }`}
              >
                {task.title}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                <span className={`rounded-full px-2 py-0.5 font-medium ${priorityColor[task.priority]}`}>
                  {PRIORITY_LABELS[task.priority]}
                </span>
                {task.dueDate && (
                  <span className={overdue ? "font-medium text-rose-600" : "text-slate-500"}>
                    {overdue ? "گذشته · " : "موعد "}
                    {formatJalali(task.dueDate)}
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={() => onDelete(task.id)}
              className="shrink-0 rounded-md px-2 py-1 text-sm text-slate-500 hover:bg-rose-50 hover:text-rose-600"
            >
              حذف
            </button>
          </li>
        );
      })}
    </ul>
  );
}
