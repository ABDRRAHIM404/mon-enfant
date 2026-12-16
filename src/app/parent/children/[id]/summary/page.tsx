import Link from "next/link";
import { notFound } from "next/navigation";
import { ParentWorkflow } from "@/components/parents/workflow";
import { PrintButton } from "@/components/clinical/print-button";
import { requireUser } from "@/lib/auth";
import {
  patientName,
  birthLabel,
  historyLabels,
  uuidPattern,
} from "@/lib/registry/types";
import { appointmentTime, todayCasablanca } from "@/lib/appointments/calendar";
import { appointmentStates } from "@/lib/appointments/types";
import { clinicalLabels } from "@/lib/clinical/types";
import type { ClinicalEntry } from "@/lib/clinical/types";
import type { ParentBooklet } from "@/lib/parents/types";
import type { PatientVaccineItem } from "@/lib/vaccines/patient-types";
import { readClinicalAttributions } from "@/lib/clinical/read-attribution";
import { clinicianName } from "@/lib/clinical/attribution";
import { formatDateFr } from "@/lib/dates";
import {
  vaccineHeadlines,
  latestMeasures,
  formatMeasure,
  childAgeLabel,
  sexLabel,
} from "@/lib/parents/overview";

export const dynamic = "force-dynamic";

export default async function ParentSummary({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { supabase } = await requireUser();
  const { id } = await params;
  if (!uuidPattern.test(id)) notFound();
  const [bookletResult, history, references] = await Promise.all([
    supabase.rpc("parent_child_booklet", { p_child_id: id, p_page: 1 }),
    supabase.rpc("parent_vaccination_history", { p_child_id: id, p_page: 1 }),
    supabase.rpc("parent_vaccine_items", { p_child_id: id, p_page: 1 }),
  ]);
  const { data, error } = bookletResult;
  if (error?.code === "42501" || (!data && !error)) notFound();
  if (error) throw new Error("Impossible de charger le résumé.");
  const booklet = data as ParentBooklet;
  const { child, link, entries, growth, appointments } = booklet;
  const recorded =
    !history.error && history.data
      ? (history.data as { items: ClinicalEntry[] }).items
      : [];
  const items =
    !references.error && references.data
      ? (references.data as { items: PatientVaccineItem[] }).items
      : [];
  const attributions = await readClinicalAttributions(
    supabase,
    [
      ...entries.map((entry) => entry.professional_id),
      ...recorded.map((entry) => entry.professional_id),
      ...appointments.map((a) => a.professional_id),
    ],
    { children: [id] },
  );
  const today = todayCasablanca();
  const { overdue, next: nextVaccine } = vaccineHeadlines(items, child, today);
  const measures = latestMeasures(growth);
  const upcoming = appointments
    .filter((a) => a.effective_state === "scheduled")
    .sort((a, b) => a.starts_at.localeCompare(b.starts_at));
  const byKind = (kind: ClinicalEntry["kind"]) =>
    entries.filter((entry) => entry.kind === kind);

  return (
    <ParentWorkflow childId={id} childSection="summary" child={child}>
      <h1 id="main-content" tabIndex={-1} className="ds-headline">
        Résumé du carnet
      </h1>
      <p className="muted no-print">
        Tout l’essentiel sur une page, à imprimer ou à montrer au soignant.
      </p>
      <div className="actions no-print">
        <PrintButton />
        {link.can_export && (
          <a className="button secondary" href={`/parent/children/${id}/export`}>
            Télécharger l’historique complet (JSON)
          </a>
        )}
      </div>

      <section className="workspace-surface parent-summary-group">
        <span className="eyebrow ds-kicker">Enfant</span>
        <h2>{patientName(child)}</h2>
        <p>
          {[
            sexLabel(child.sex),
            childAgeLabel(child, today),
            `Né(e) le ${birthLabel(child)}`,
            historyLabels[child.history_status],
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <p className="fine">Bêta de test · Données fictives uniquement</p>
      </section>

      <section className="workspace-surface parent-summary-group">
        <span className="eyebrow ds-kicker">Vaccinations</span>
        <h2>Doses documentées</h2>
        {recorded.length ? (
          <ul>
            {recorded.map((entry) => (
              <li key={entry.id}>
                <strong>
                  {String(entry.payload.vaccine_label || "Vaccination")} ·{" "}
                  {String(entry.payload.dose_label || "Dose non précisée")}
                </strong>{" "}
                — {formatDateFr(entry.occurred_on) || "date inconnue"} ·{" "}
                {clinicianName(attributions, entry.professional_id)}
              </li>
            ))}
          </ul>
        ) : (
          <p>Aucune dose documentée dans ce carnet pour le moment.</p>
        )}
        {overdue.length > 0 && (
          <p>
            <strong>À vérifier avec le soignant :</strong>{" "}
            {overdue
              .map((row) => `${row.item.dose_code} · ${row.item.vaccine_code}`)
              .join(", ")}
            . Une référence passée sans dose documentée ne prouve pas une dose
            manquée.
          </p>
        )}
        {nextVaccine && (
          <p>
            <strong>Prochaine référence :</strong> {nextVaccine.item.dose_code}{" "}
            · {nextVaccine.item.vaccine_code}, à partir du{" "}
            {formatDateFr(nextVaccine.startOn)}.
          </p>
        )}
      </section>

      <section className="workspace-surface parent-summary-group">
        <span className="eyebrow ds-kicker">Croissance</span>
        <h2>Dernières mesures</h2>
        {measures.length ? (
          <div className="parent-measure-row">
            {measures.map((measure) => (
              <div key={measure.field}>
                <strong>
                  {formatMeasure(measure.value)} {measure.unit}
                </strong>
                <span>
                  {measure.label} · {formatDateFr(measure.date)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p>Aucune mesure enregistrée.</p>
        )}
      </section>

      <section className="workspace-surface parent-summary-group">
        <span className="eyebrow ds-kicker">Rendez-vous</span>
        <h2>Rendez-vous à venir</h2>
        {upcoming.length ? (
          <ul>
            {upcoming.map((appointment) => (
              <li key={appointment.id}>
                <strong>{appointment.purpose_label}</strong> —{" "}
                {appointmentTime(appointment.starts_at)} ·{" "}
                {appointment.facility_name} ·{" "}
                {appointmentStates[appointment.effective_state]}
              </li>
            ))}
          </ul>
        ) : (
          <p>Aucun rendez-vous à venir enregistré.</p>
        )}
      </section>

      {(["consultation", "prescription", "risk"] as const).map((kind) => (
        <section
          className="workspace-surface parent-summary-group"
          key={kind}
        >
          <span className="eyebrow ds-kicker">{clinicalLabels[kind]}</span>
          <h2>{clinicalLabels[kind]}</h2>
          {byKind(kind).length ? (
            <ul>
              {byKind(kind).map((entry) => (
                <li key={entry.id}>
                  {formatDateFr(entry.occurred_on) || "Date inconnue"} ·{" "}
                  {entry.facility_name} ·{" "}
                  {clinicianName(attributions, entry.professional_id)}
                  {entry.payload.reason
                    ? ` — ${String(entry.payload.reason)}`
                    : entry.payload.description
                      ? ` — ${String(entry.payload.description)}`
                      : entry.payload.medication
                        ? ` — ${String(entry.payload.medication)}`
                        : ""}
                </li>
              ))}
            </ul>
          ) : (
            <p>Rien d’enregistré dans cette rubrique.</p>
          )}
        </section>
      ))}

      <p className="no-print">
        <Link href={`/parent/children/${id}/consultations`}>
          Voir tout l’historique des soins
        </Link>
      </p>
    </ParentWorkflow>
  );
}
