import type { ClinicalEntry } from "@/lib/clinical/types";
import { routineReference } from "@/lib/vaccines/calendar";
import { bookletAge } from "@/lib/vaccines/booklet";
import type { PatientVaccineItem } from "@/lib/vaccines/patient-types";
import type { ParentChild } from "./types";

/** Presentation helpers for the parent overview. Existing data only:
 * routine references stay references — an undocumented past reference is
 * "à vérifier avec le soignant", never proof of a missed dose. */

export function sexLabel(sex: string): string | null {
  if (sex === "female") return "Fille";
  if (sex === "male") return "Garçon";
  return null;
}

export function childAgeLabel(
  child: Pick<ParentChild, "birth_date" | "birth_date_precision">,
  today: string,
): string | null {
  if (!child.birth_date || child.birth_date_precision !== "exact")
    return null;
  return bookletAge(child.birth_date, today);
}

export type VaccineHeadline = {
  item: PatientVaccineItem;
  startOn: string;
  endOn: string | null;
  state: "overdue" | "upcoming";
};

export function vaccineHeadlines(
  items: PatientVaccineItem[],
  child: ParentChild,
  today: string,
): { overdue: VaccineHeadline[]; next: VaccineHeadline | null } {
  const rows: VaccineHeadline[] = [];
  for (const item of items) {
    if (item.state === "withdrawn" || item.documented_entries.length)
      continue;
    const reference = routineReference(
      {
        doseCode: item.dose_code,
        vaccineCode: item.vaccine_code,
        age: item.age,
        eligibility: item.eligibility,
        automaticScheduling: item.automatic_scheduling,
      },
      {
        birthDate: child.birth_date,
        birthPrecision: child.birth_date_precision as
          "exact" | "estimated" | "unknown",
        sex: child.sex as "female" | "male" | "unknown",
      },
      { status: item.version_status, reviewVerified: item.review_verified },
    );
    if (!reference.startOn) continue;
    const endOn = reference.endOn ?? reference.startOn;
    rows.push({
      item,
      startOn: reference.startOn,
      endOn: reference.endOn,
      state: endOn < today ? "overdue" : "upcoming",
    });
  }
  const overdue = rows
    .filter((row) => row.state === "overdue")
    .sort((a, b) => a.startOn.localeCompare(b.startOn));
  const upcoming = rows
    .filter((row) => row.state === "upcoming")
    .sort((a, b) => a.startOn.localeCompare(b.startOn));
  return { overdue, next: upcoming[0] ?? null };
}

export type LatestMeasure = {
  field: "weight_kg" | "height_cm" | "head_cm";
  label: string;
  unit: string;
  value: number;
  date: string;
};

const measureFields = [
  { field: "weight_kg", label: "Poids", unit: "kg" },
  { field: "height_cm", label: "Taille", unit: "cm" },
  { field: "head_cm", label: "Périmètre crânien", unit: "cm" },
] as const;

export function latestMeasures(entries: ClinicalEntry[]): LatestMeasure[] {
  const active = entries.filter(
    (entry) =>
      entry.entry_state === "active" &&
      entry.occurrence_precision === "exact" &&
      entry.occurred_on,
  );
  const result: LatestMeasure[] = [];
  for (const { field, label, unit } of measureFields) {
    const candidates = active
      .filter((entry) => typeof entry.payload[field] === "number")
      .sort((a, b) => b.occurred_on!.localeCompare(a.occurred_on!));
    if (candidates.length)
      result.push({
        field,
        label,
        unit,
        value: Number(candidates[0].payload[field]),
        date: candidates[0].occurred_on!,
      });
  }
  return result;
}

export function formatMeasure(value: number): string {
  return value.toLocaleString("fr-MA", { maximumFractionDigits: 2 });
}
