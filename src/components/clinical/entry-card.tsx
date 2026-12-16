import {
  clinicianName,
  type ClinicalAttributions,
} from "@/lib/clinical/attribution";
import Link from "next/link";
import { formatDateFr, formatDateTimeFr } from "@/lib/dates";
import {
  clinicalLabels,
  clinicalFieldLabels,
  clinicalValueLabels,
  sourceLabels,
  type ClinicalEntry,
} from "@/lib/clinical/types";
export function EntryCard({
  entry,
  link = true,
  attributions,
  heading = true,
  administrationAgeDays,
}: {
  entry: ClinicalEntry;
  link?: boolean;
  attributions?: ClinicalAttributions;
  heading?: boolean;
  administrationAgeDays?: number;
}) {
  return (
    <article className="panel clinical-entry">
      {heading && (
        <>
          <h3>
            {clinicalLabels[entry.kind]}
            {entry.entry_state === "withdrawn" ? " — retirée" : ""}
          </h3>
          <p className="fine">
            {formatDateFr(entry.occurred_on) || "Date inconnue"}
            {entry.occurrence_precision === "estimated"
              ? " (estimée)"
              : ""} · {sourceLabels[entry.source_type]} ·{" "}
            {entry.source_verified
              ? "Source contrôlée"
              : "Source non confirmée"}
          </p>
        </>
      )}
      {administrationAgeDays !== undefined && (
        <p className="fine">
          Âge à l’administration · {administrationAgeDays} jour
          {administrationAgeDays !== 1 ? "s" : ""}
        </p>
      )}
      <dl className="details">
        {Object.entries(entry.payload)
          .filter(([, value]) => value !== "")
          .map(([key, value]) => (
            <div key={key}>
              <dt>{clinicalFieldLabels[key] || key}</dt>
              <dd className="clinical-text">
                {typeof value === "string" &&
                [
                  "category",
                  "severity",
                  "matching_status",
                  "lot_status",
                  "site_status",
                  "provider_status",
                  "administration_facility_status",
                ].includes(key)
                  ? clinicalValueLabels[value] || value
                  : value}
              </dd>
            </div>
          ))}
      </dl>
      {entry.vaccine_mapping && (
        <p className="fine">
          Référence conservée : {entry.vaccine_mapping.dose_code} ·{" "}
          {entry.vaccine_mapping.version_label}
        </p>
      )}
      {entry.duplicate_review && (
        <div className="notice">
          <p>Doublon potentiel relu : {entry.duplicate_review.reason}</p>
          <p className="fine">
            {entry.duplicate_review.conflicting_entry_ids.length} révision(s)
            comparée(s)
          </p>
        </div>
      )}
      <p className="fine">
        Saisi par {clinicianName(attributions ?? {}, entry.professional_id)}
        {entry.facility_name ? ` · ${entry.facility_name}` : ""}
        {formatDateTimeFr(entry.recorded_at)
          ? ` · le ${formatDateTimeFr(entry.recorded_at)}`
          : ""}
      </p>
      {entry.source_reference && (
        <p className="fine">Référence : {entry.source_reference}</p>
      )}
      {entry.amendment_reason && (
        <p>Motif de correction / retrait : {entry.amendment_reason}</p>
      )}
      {link && (
        <Link
          className="text-link"
          href={`/patients/${entry.child_id}/records/${entry.root_id}`}
        >
          Historique et correction
        </Link>
      )}
    </article>
  );
}
