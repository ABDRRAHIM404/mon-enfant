import { describe, expect, it } from "vitest";
import {
  vaccineHeadlines,
  latestMeasures,
  childAgeLabel,
  sexLabel,
} from "../src/lib/parents/overview";
import type { ParentChild } from "../src/lib/parents/types";
import type { PatientVaccineItem } from "../src/lib/vaccines/patient-types";
import type { ClinicalEntry } from "../src/lib/clinical/types";

const child = {
  id: "11111111-1111-4111-8111-111111111111",
  universal_id: "QA",
  given_name: "Enfant",
  family_name: "Fictif",
  name_status: "recorded",
  birth_date: "2025-01-01",
  birth_date_precision: "exact",
  sex: "female",
  history_status: "unknown",
} satisfies ParentChild;

const item = (overrides: Partial<PatientVaccineItem>): PatientVaccineItem =>
  ({
    id: "item",
    child_id: child.id,
    version_id: "v1",
    dose_code: "PENTA1",
    vaccine_code: "PENTA",
    professional_id: "pro",
    facility_id: "fac",
    created_at: "2025-01-01T00:00:00Z",
    version_label: "v1",
    version_status: "approved",
    review_verified: true,
    state: "active",
    revision: 1,
    documented_entries: [],
    age: { unit: "weeks", value: 6 },
    source_age: { unit: "weeks", value: 6 },
    eligibility: "all",
    automatic_scheduling: true,
    ...overrides,
  }) as PatientVaccineItem;

describe("parent overview headlines", () => {
  it("flags past undocumented references as overdue and finds the next one", () => {
    const { overdue, next } = vaccineHeadlines(
      [
        item({ id: "past" }),
        item({
          id: "future",
          dose_code: "RR1",
          vaccine_code: "RR",
          age: { unit: "months", value: 9 },
          source_age: { unit: "months", value: 9 },
        }),
      ],
      child,
      "2025-03-01",
    );
    expect(overdue.map((row) => row.item.id)).toEqual(["past"]);
    expect(next?.item.id).toBe("future");
  });

  it("never flags documented or withdrawn references", () => {
    const { overdue, next } = vaccineHeadlines(
      [
        item({
          documented_entries: [
            {
              id: "e1",
              root_id: "r1",
              professional_id: "pro",
              occurred_on: "2025-02-15",
            },
          ],
        }),
        item({ id: "gone", state: "withdrawn" }),
      ],
      child,
      "2025-03-01",
    );
    expect(overdue).toEqual([]);
    expect(next).toBeNull();
  });

  it("does not invent dates for unapproved catalog versions", () => {
    const { overdue, next } = vaccineHeadlines(
      [item({ version_status: "draft", review_verified: false })],
      child,
      "2025-03-01",
    );
    expect(overdue).toEqual([]);
    expect(next).toBeNull();
  });

  it("latest measures use exact active entries only", () => {
    const entry = (overrides: Partial<ClinicalEntry>): ClinicalEntry =>
      ({
        id: "e",
        root_id: "r",
        previous_id: null,
        revision: 1,
        child_id: child.id,
        kind: "growth",
        author_id: "a",
        professional_id: "pro",
        facility_id: "fac",
        facility_name: "Centre fictif",
        occurred_on: "2025-02-01",
        occurrence_precision: "exact",
        source_type: "observed",
        source_reference: null,
        source_verified: true,
        payload: { weight_kg: 5 },
        entry_state: "active",
        amendment_reason: null,
        recorded_at: "2025-02-01T00:00:00Z",
        ...overrides,
      }) as ClinicalEntry;
    const measures = latestMeasures([
      entry({ id: "old", payload: { weight_kg: 4, height_cm: 55 } }),
      entry({
        id: "new",
        occurred_on: "2025-03-01",
        payload: { weight_kg: 5.5 },
      }),
      entry({
        id: "estimated",
        occurred_on: "2025-04-01",
        occurrence_precision: "estimated",
        payload: { weight_kg: 9 },
      }),
      entry({
        id: "withdrawn",
        occurred_on: "2025-05-01",
        entry_state: "withdrawn",
        payload: { weight_kg: 10 },
      }),
    ]);
    expect(measures).toEqual([
      {
        field: "weight_kg",
        label: "Poids",
        unit: "kg",
        value: 5.5,
        date: "2025-03-01",
      },
      {
        field: "height_cm",
        label: "Taille",
        unit: "cm",
        value: 55,
        date: "2025-02-01",
      },
    ]);
  });

  it("age and sex labels stay honest", () => {
    expect(childAgeLabel(child, "2025-07-01")).toBe("6 mois");
    expect(
      childAgeLabel({ ...child, birth_date_precision: "estimated" }, "2025-07-01"),
    ).toBeNull();
    expect(sexLabel("female")).toBe("Fille");
    expect(sexLabel("unknown")).toBeNull();
  });
});
