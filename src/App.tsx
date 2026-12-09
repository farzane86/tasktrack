import { useState } from "react";
import type { ChangeEvent } from "react";
import { Modal } from "./components/Modal";
import { TaskForm } from "./components/TaskForm";
import { TaskItems } from "./components/TaskItems";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { faNumber } from "./lib/jalali";
import { filterTasks } from "./lib/tasks";
import { FILTERS, FILTER_LABELS } from "./types";
import type { Filter, Task, TaskFormValues } from "./types";

const initialTasks: Task[] = [
  { id: 1, title: "طراحی صفحه ورود", isDone: false, priority: "high", dueDate: "2026-12-20" },
  { id: 2, title: "رفع باگ صفحه‌بندی", isDone: true, priority: "medium", dueDate: "2026-12-05" },
  { id: 3, title: "نوشتن مستندات API", isDone: false, priority: "low", dueDate: "2026-12-28" },
  { id: 4, title: "بررسی درخواست‌های ادغام", isDone: false, priority: "medium", dueDate: "2026-12-01" },
  { id: 5, title: "آماده‌سازی دمو اسپرینت", isDone: false, priority: "high", dueDate: "" },
];

function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasktrack.tasks", initialTasks);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  function toggleTask(id: number) {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, isDone: !task.isDone } : task)));
  }

  function deleteTask(id: number) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function addTask(values: TaskFormValues) {
    const newTask: Task = { id: Date.now(), isDone: false, ...values };
    setTasks([...tasks, newTask]);
    setIsModalOpen(false);
  }

  function handleSearch(e: ChangeEvent<HTMLInputElement>) {
    setSearchValue(e.target.value);
  }

  function handleFilterChange(e: ChangeEvent<HTMLSelectElement>) {
    setFilter(e.target.value as Filter);
  }

  const visible = filterTasks(tasks, searchValue, filter);

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
      <header className="mb-6 flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold tracking-tight">TaskTrack</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          تسک جدید
        </button>
      </header>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={searchValue}
          onChange={handleSearch}
          placeholder="جستجوی تسک‌ها"
          aria-label="جستجوی تسک‌ها"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <select
          value={filter}
          onChange={handleFilterChange}
          aria-label="فیلتر وضعیت"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:w-40"
        >
          {FILTERS.map((key) => (
            <option key={key} value={key}>
              {FILTER_LABELS[key]}
            </option>
          ))}
        </select>
      </div>

      <p className="mb-2 text-sm text-slate-500">
        {faNumber(visible.length)} از {faNumber(tasks.length)} تسک
      </p>

      {visible.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 bg-white py-12 text-center text-slate-500">
          تسکی پیدا نشد.
        </p>
      ) : (
        <TaskItems taskItems={visible} onToggle={toggleTask} onDelete={deleteTask} />
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="تسک جدید">
        <TaskForm onSubmit={addTask} onCancel={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
}

export default App;
