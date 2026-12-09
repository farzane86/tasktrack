import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { PRIORITIES, PRIORITY_LABELS } from "../types";
import type { TaskFormValues } from "../types";
import { JalaliDateField } from "./JalaliDateField";

type TaskFormProps = {
  onSubmit: (values: TaskFormValues) => void;
  onCancel: () => void;
};

const emptyForm: TaskFormValues = { title: "", priority: "medium", dueDate: "" };

const fieldClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500";

export function TaskForm({ onSubmit, onCancel }: TaskFormProps) {
  const [form, setForm] = useState<TaskFormValues>(emptyForm);
  const [error, setError] = useState("");
  // Changing the key remounts the date field, which clears its internal selection.
  const [resetKey, setResetKey] = useState(0);

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  }

  function reset() {
    setForm(emptyForm);
    setError("");
    setResetKey(resetKey + 1);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (form.title.trim() === "") {
      setError("عنوان الزامی است");
      return;
    }
    onSubmit({ ...form, title: form.title.trim() });
    reset();
  }

  function handleCancel() {
    reset();
    onCancel();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium">
          عنوان
        </label>
        <input
          id="title"
          name="title"
          value={form.title}
          onChange={handleChange}
          className={fieldClass}
        />
        {error && <p className="mt-1 text-sm text-rose-600">{error}</p>}
      </div>

      <div>
        <label htmlFor="priority" className="mb-1 block text-sm font-medium">
          اولویت
        </label>
        <select
          id="priority"
          name="priority"
          value={form.priority}
          onChange={handleChange}
          className={fieldClass}
        >
          {PRIORITIES.map((key) => (
            <option key={key} value={key}>
              {PRIORITY_LABELS[key]}
            </option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className="mb-1 block text-sm font-medium">موعد (اختیاری)</legend>
        <JalaliDateField
          key={resetKey}
          value={form.dueDate}
          onChange={(dueDate) => setForm({ ...form, dueDate })}
        />
      </fieldset>

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={handleCancel}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm hover:bg-slate-100"
        >
          لغو
        </button>
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          افزودن
        </button>
      </div>
    </form>
  );
}
