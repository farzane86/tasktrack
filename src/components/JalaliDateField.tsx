import { useState } from "react";
import type { ChangeEvent } from "react";
import {
  JALALI_MONTHS,
  faNumber,
  fromJalaliParts,
  getJalaliYear,
  monthLength,
  toJalaliParts,
} from "../lib/jalali";

type JalaliDateFieldProps = {
  value: string; // ISO date (YYYY-MM-DD) or ""
  onChange: (isoDate: string) => void;
};

type Parts = { year: string; month: string; day: string };

const selectClass =
  "w-full rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500";

function partsFromIso(iso: string): Parts {
  const jalali = toJalaliParts(iso);
  if (!jalali) return { year: "", month: "", day: "" };
  return { year: String(jalali.jy), month: String(jalali.jm), day: String(jalali.jd) };
}

export function JalaliDateField({ value, onChange }: JalaliDateFieldProps) {
  // Partial picks (e.g. only the year) live here until all three parts are chosen.
  const [parts, setParts] = useState<Parts>(() => partsFromIso(value));

  const currentYear = getJalaliYear();
  const years = Array.from({ length: 7 }, (_, i) => currentYear - 1 + i);
  const dayCount = parts.year && parts.month ? monthLength(Number(parts.year), Number(parts.month)) : 31;
  const days = Array.from({ length: dayCount }, (_, i) => i + 1);

  function handleChange(e: ChangeEvent<HTMLSelectElement>) {
    const next = { ...parts, [e.target.name]: e.target.value };

    if (next.year && next.month && next.day) {
      const max = monthLength(Number(next.year), Number(next.month));
      if (Number(next.day) > max) next.day = String(max);
    }

    setParts(next);
    const isComplete = next.year !== "" && next.month !== "" && next.day !== "";
    onChange(isComplete ? fromJalaliParts(Number(next.year), Number(next.month), Number(next.day)) : "");
  }

  return (
    <div className="grid grid-cols-3 gap-2">
      <select name="day" value={parts.day} onChange={handleChange} aria-label="روز" className={selectClass}>
        <option value="">روز</option>
        {days.map((day) => (
          <option key={day} value={day}>
            {faNumber(day)}
          </option>
        ))}
      </select>
      <select name="month" value={parts.month} onChange={handleChange} aria-label="ماه" className={selectClass}>
        <option value="">ماه</option>
        {JALALI_MONTHS.map((name, index) => (
          <option key={name} value={index + 1}>
            {name}
          </option>
        ))}
      </select>
      <select name="year" value={parts.year} onChange={handleChange} aria-label="سال" className={selectClass}>
        <option value="">سال</option>
        {years.map((year) => (
          <option key={year} value={year}>
            {faNumber(year)}
          </option>
        ))}
      </select>
    </div>
  );
}
