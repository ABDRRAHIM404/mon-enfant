import { routineReference } from "@/lib/vaccines/calendar";
import type { PatientVaccineItem } from "@/lib/vaccines/patient-types";
import type { ParentChild } from "@/lib/parents/types";
import { formatDateFr } from "@/lib/dates";
const unavailable: Record<string, string> = {
  unreviewed_version: "Date de routine non calculée pour le moment.",
  disabled_reference_only:
    "Le soignant décide de la date pour cette dose.",
  birth_date_uncertain:
    "Date de naissance incertaine : date de routine non calculée.",
  eligibility_unknown: "Le soignant vérifiera si cette dose concerne votre enfant.",
  ineligible: "Le soignant vérifiera si cette dose concerne votre enfant.",
};
export function VaccineRoutineReference({
  item,
  child,
  today,
}: {
  item: PatientVaccineItem;
  child: ParentChild;
  today: string;
}) {
  if (item.state === "withdrawn")
    return <p>Référence retirée par le soignant.</p>;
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
  if (!reference.startOn)
    return <p>{unavailable[reference.state] ?? "Date non calculée."}</p>;
  return (
    <>
      <p>
        {reference.isWindow
          ? `Période de routine : du ${formatDateFr(reference.startOn)} au ${formatDateFr(reference.endOn)}`
          : `Date de routine : ${formatDateFr(reference.startOn)}`}
      </p>
      {reference.endOn &&
        reference.endOn >= today &&
        !item.documented_entries.length && (
          <p className="notice">
            À prévoir : le soignant confirmera le rendez-vous.
          </p>
        )}
    </>
  );
}
