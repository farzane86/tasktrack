import { describe, expect, it } from "vitest";
import { faNumber, formatJalali, fromJalaliParts, monthLength, toJalaliParts } from "./jalali";

describe("jalali conversion", () => {
  it("converts Nowruz 1405 in both directions", () => {
    expect(toJalaliParts("2026-03-21")).toEqual({ jy: 1405, jm: 1, jd: 1 });
    expect(fromJalaliParts(1405, 1, 1)).toBe("2026-03-21");
  });

  it("round-trips dates through the Jalali calendar", () => {
    for (const iso of ["2024-02-29", "2026-12-08", "2027-03-20", "2030-01-01"]) {
      const parts = toJalaliParts(iso);
      expect(parts).not.toBeNull();
      expect(fromJalaliParts(parts!.jy, parts!.jm, parts!.jd)).toBe(iso);
    }
  });

  it("returns null for text that is not an ISO date", () => {
    expect(toJalaliParts("")).toBeNull();
    expect(toJalaliParts("12/08/2026")).toBeNull();
  });
});

describe("monthLength", () => {
  it("handles 31-day, 30-day and leap-year months", () => {
    expect(monthLength(1405, 1)).toBe(31);
    expect(monthLength(1405, 7)).toBe(30);
    expect(monthLength(1405, 12)).toBe(29);
    expect(monthLength(1403, 12)).toBe(30);
  });
});

describe("formatJalali", () => {
  it("formats an ISO date with Persian month names and digits", () => {
    const text = formatJalali("2026-03-21");
    expect(text).toContain("فروردین");
    expect(text).toContain("۱۴۰۵");
  });

  it("returns an empty string for an empty or invalid date", () => {
    expect(formatJalali("")).toBe("");
    expect(formatJalali("nope")).toBe("");
  });
});

describe("faNumber", () => {
  it("uses Persian digits without thousands separators", () => {
    expect(faNumber(1405)).toBe("۱۴۰۵");
  });
});
