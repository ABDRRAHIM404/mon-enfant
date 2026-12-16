import { describe, expect, it } from "vitest";
import { formatDateFr, formatDateTimeFr } from "@/lib/dates";

describe("French date helpers", () => {
  it("formats date-only values in French", () => {
    expect(formatDateFr("2026-12-04")).toBe("4 décembre 2026");
    expect(formatDateFr("2026-12-04T10:15:00.000Z")).toBe("4 décembre 2026");
  });
  it("formats timestamps in Casablanca time", () => {
    expect(formatDateTimeFr("2026-12-04T10:15:00.000Z")).toBe(
      "4 décembre 2026 à 10:15",
    );
  });
  it("returns null for missing or invalid values", () => {
    expect(formatDateFr(null)).toBeNull();
    expect(formatDateFr("not-a-date")).toBeNull();
    expect(formatDateTimeFr(undefined)).toBeNull();
    expect(formatDateTimeFr("")).toBeNull();
  });
});
