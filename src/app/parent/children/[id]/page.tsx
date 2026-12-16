import Link from "next/link";
import { notFound } from "next/navigation";
import { Syringe, CalendarDays, ChartNoAxesCombined, ShieldCheck } from "lucide-react";
import { ParentWorkflow } from "@/components/parents/workflow";
import { requireUser } from "@/lib/auth";
import { EntryCard } from "@/components/clinical/entry-card";
import { patientName, uuidPattern } from "@/lib/registry/types";
import { appointmentTime, todayCasablanca } from "@/lib/appointments/calendar";
import type { ParentBooklet } from "@/lib/parents/types";
import type { PatientVaccineItem } from "@/lib/vaccines/patient-types";
import { readClinicalAttributions } from "@/lib/clinical/read-attribution";
import { clinicianName } from "@/lib/clinical/attribution";
import { formatDateFr } from "@/lib/dates";
import {
  vaccineHeadlines,
  latestMeasures,
  formatMeasure,
} from "@/lib/parents/overview";

export const dynamic = "force-dynamic";

export default async function ChildOverview({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { supabase } = await requireUser();
  const { id } = await params;
  if (!uuidPattern.test(id)) notFound();
  const [bookletResult, references] = await Promise.all([
    supabase.rpc("parent_child_booklet", { p_child_id: id, p_page: 1 }),
    supabase.rpc("parent_vaccine_items", { p_child_id: id, p_page: 1 }),
  ]);
  const { data, error } = bookletResult;
  if (error?.code === "42501" || (!data && !error)) notFound();
  if (error) throw new Error("Impossible de charger ce carnet.");
  const booklet = data as ParentBooklet;
  const { child, link, entries, growth, appointments } = booklet;
  const attributions = await readClinicalAttributions(
    supabase,
    [
      ...entries.map((entry) => entry.professional_id),
      ...appointments.map((a) => a.professional_id),
    ],
    { children: [id] },
  );
  const today = todayCasablanca();
  const items =
    !references.error && references.data
      ? (references.data as { items: PatientVaccineItem[] }).items
      : [];
  const { overdue, next: nextVaccine } = vaccineHeadlines(items, child, today);
  const measures = latestMeasures(growth);
  const nextAppointment = appointments
    .filter(
      (a) =>
        a.effective_state === "scheduled" &&
        a.starts_at >= new Date().toISOString(),
    )
    .sort((a, b) => a.starts_at.localeCompare(b.starts_at))[0];

  return (
    <ParentWorkflow childId={id} childSection="overview" child={child}>
      <h1 id="main-content" tabIndex={-1} className="ds-headline">
        Vue d’ensemble
      </h1>
      <p className="muted">
        L’essentiel du carnet de {patientName(child)}. Une information absente
        ne signifie pas un soin manqué : demandez au soignant en cas de doute.
      </p>

      <div className="parent-overview-grid">
        <section
          className={`workspace-surface parent-overview-card${overdue.length ? " is-overdue" : ""}`}
        >
          <span className="eyebrow ds-kicker">Vaccinations</span>
          {overdue.length ? (
            <>
              <h2>
                {overdue.length} à vérifier avec le soignant
              </h2>
              <p>
                {overdue
                  .slice(0, 3)
                  .map(
                    (row) =>
                      `${row.item.dose_code} · ${row.item.vaccine_code} (référence du ${formatDateFr(row.startOn)})`,
                  )
                  .join(" ; ")}
                {overdue.length > 3 ? "…" : ""}
              </p>
              <p className="muted">
                La date de référence est passée et aucune dose n’est
                documentée ici. Cela ne prouve pas une dose manquée.
              </p>
            </>
          ) : nextVaccine ? (
            <>
              <h2>Prochaine référence vaccinale</h2>
              <p>
                <strong>
                  {nextVaccine.item.dose_code} · {nextVaccine.item.vaccine_code}
                </strong>{" "}
                à partir du {formatDateFr(nextVaccine.startOn)}.
              </p>
              <p className="muted">
                Date de routine : le soignant confirme le rendez-vous.
              </p>
            </>
          ) : (
            <>
              <h2>Aucune référence vaccinale à venir</h2>
              <p className="muted">
                Les doses déjà documentées restent dans l’onglet Vaccinations.
              </p>
            </>
          )}
          <Link
            className="button secondary"
            href={`/parent/children/${id}/vaccinations`}
          >
            <Syringe size={16} aria-hidden="true" /> Voir les vaccinations
          </Link>
        </section>

        <section className="workspace-surface parent-overview-card">
          <span className="eyebrow ds-kicker">Rendez-vous</span>
          {nextAppointment ? (
            <>
              <h2>{nextAppointment.purpose_label}</h2>
              <p>
                {appointmentTime(nextAppointment.starts_at)} ·{" "}
                {nextAppointment.facility_name} ·{" "}
                {clinicianName(attributions, nextAppointment.professional_id)}
              </p>
            </>
          ) : (
            <>
              <h2>Aucun rendez-vous à venir</h2>
              <p className="muted">
                Votre soignant vous donnera la prochaine date.
              </p>
            </>
          )}
          <Link
            className="button secondary"
            href={`/parent/children/${id}/appointments`}
          >
            <CalendarDays size={16} aria-hidden="true" /> Voir les rendez-vous
          </Link>
        </section>

        <section className="workspace-surface parent-overview-card">
          <span className="eyebrow ds-kicker">Croissance</span>
          {measures.length ? (
            <>
              <h2>Dernières mesures</h2>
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
            </>
          ) : (
            <>
              <h2>Aucune mesure enregistrée</h2>
              <p className="muted">
                Le soignant ajoutera le poids et la taille lors des visites.
              </p>
            </>
          )}
          <Link
            className="button secondary"
            href={`/parent/children/${id}/growth`}
          >
            <ChartNoAxesCombined size={16} aria-hidden="true" /> Voir la
            croissance
          </Link>
        </section>
      </div>

      <section className="workspace-surface parent-summary-group">
        <h2>Dernières informations du carnet</h2>
        {entries.length ? (
          <ol className="booklet-timeline booklet-clinical-timeline" role="list">
            {entries.slice(0, 5).map((entry) => (
              <li key={entry.id}>
                <EntryCard entry={entry} link={false} attributions={attributions} />
                <p className="no-print">
                  <Link href={`/parent/children/${id}/requests?entry=${entry.id}`}>
                    Demander une correction pour ce soin
                  </Link>
                </p>
              </li>
            ))}
          </ol>
        ) : (
          <p>
            Rien n’est encore enregistré. Les consultations, vaccins et mesures
            apparaîtront ici après les visites.
          </p>
        )}
        <div className="actions no-print">
          <Link
            className="button secondary"
            href={`/parent/children/${id}/consultations`}
          >
            Tout l’historique des soins
          </Link>
          {link.can_export && (
            <Link
              className="button primary"
              href={`/parent/children/${id}/privacy`}
            >
              <ShieldCheck size={16} aria-hidden="true" /> Montrer le QR au
              médecin
            </Link>
          )}
        </div>
      </section>
      <p className="fine">Bêta de test · Données fictives uniquement</p>
    </ParentWorkflow>
  );
}
