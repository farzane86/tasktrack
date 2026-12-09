import { jalaaliMonthLength, toGregorian, toJalaali } from "jalaali-js";

export const JALALI_MONTHS = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

const digitsFormatter = new Intl.NumberFormat("fa-IR", { useGrouping: false });

const dateFormatter = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export type JalaliParts = { jy: number; jm: number; jd: number };

export function faNumber(value: number): string {
  return digitsFormatter.format(value);
}

function parseIso(iso: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  return { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) };
}

// Dates are stored as ISO (YYYY-MM-DD) so they sort and compare as plain strings.
// The Jalali calendar is only used at the edges: display and input.
export function formatJalali(iso: string): string {
  const parsed = parseIso(iso);
  if (!parsed) return "";
  return dateFormatter.format(new Date(parsed.year, parsed.month - 1, parsed.day));
}

export function toJalaliParts(iso: string): JalaliParts | null {
  const parsed = parseIso(iso);
  if (!parsed) return null;
  return toJalaali(parsed.year, parsed.month, parsed.day);
}

export function fromJalaliParts(jy: number, jm: number, jd: number): string {
  const { gy, gm, gd } = toGregorian(jy, jm, jd);
  return `${gy}-${String(gm).padStart(2, "0")}-${String(gd).padStart(2, "0")}`;
}

export function monthLength(jy: number, jm: number): number {
  return jalaaliMonthLength(jy, jm);
}

export function getJalaliYear(): number {
  const now = new Date();
  return toJalaali(now.getFullYear(), now.getMonth() + 1, now.getDate()).jy;
}
