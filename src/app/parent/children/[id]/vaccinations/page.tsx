import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck, ChevronDown } from "lucide-react";
import { ParentWorkflow } from "@/components/parents/workflow";
import { EntryCard } from "@/components/clinical/entry-card";
import type { ClinicalEntry } from "@/lib/clinical/types";
import { requireUser } from "@/lib/auth";
import { uuidPattern } from "@/lib/registry/types";
import { VaccineRoutineReference } from "@/components/sharing/vaccine-reference";
import type { PatientVaccineItem } from "@/lib/vaccines/patient-types";
import type { ParentChild } from "@/lib/parents/types";
import { todayCasablanca } from "@/lib/appointments/calendar";
import { readClinicalAttributions } from "@/lib/clinical/read-attribution";
import { clinicianName } from "@/lib/clinical/attribution";
import { formatDateFr } from "@/lib/dates";
export const dynamic = "force-dynamic";
export default async function ParentVaccinations({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ page?: string; history_page?: string }>;
}) {
  const { supabase } = await requireUser();
  const { id } = await params;
  const q = await searchParams;
  const page = Number(q.page ?? 1);
  const historyPage = Number(q.history_page ?? 1);
  if (
    !uuidPattern.test(id) ||
    !Number.isInteger(page) ||
    page < 1 ||
    page > 10000 ||
    !Number.isInteger(historyPage) ||
    historyPage < 1 ||
    historyPage > 10000
  )
    notFound();
  const [references, history] = await Promise.all([
    supabase.rpc("parent_vaccine_items", { p_child_id: id, p_page: page }),
    supabase.rpc("parent_vaccination_history", {
      p_child_id: id,
      p_page: historyPage,
    }),
  ]);
  const { data, error } = references;
  if (history.error?.code === "42501") notFound();
  if (history.error)
    throw new Error("Impossible de charger l’historique vaccinal.");
  const recorded = history.data as { items: ClinicalEntry[]; total: number };
  if (error?.code === "42501") notFound();
  if (error)
    throw new Error("Impossible de charger les références vaccinales.");
  const view = data as {
    child: ParentChild;
    items: PatientVaccineItem[];
    total: number;
  };
  const attributions = await readClinicalAttributions(
    supabase,
    [
      ...recorded.items.map((entry) => entry.professional_id),
      ...view.items.flatMap((item) => [
        item.professional_id,
        ...item.documented_entries.map((entry) => entry.professional_id),
      ]),
    ],
    { children: [id] },
  );
  const today = todayCasablanca();
  return (
    <ParentWorkflow
      childId={id}
      childSection="vaccinations"
      child={view.child}
    >
      <h1 id="main-content" tabIndex={-1} className="ds-headline">
        Vaccinations
      </h1>
      <p className="muted">
        Les doses documentées et les dates de routine. Une information absente
        ne prouve pas une dose manquée.
      </p>
      <div className="workspace-vaccine-grid">
        <div>
          <section className="workspace-surface workspace-vaccine-history">
            <h2>Historique des vaccinations</h2>
            {recorded.items.length ? (
              recorded.items.map((entry) => (
                <details className="workspace-vaccine-record" key={entry.id}>
                  <summary>
                    <ShieldCheck size={20} aria-hidden="true" />
                    <div>
                      <h3>
                        {String(entry.payload.vaccine_label || "Vaccination")} ·{" "}
                        {String(
                          entry.payload.dose_label || "Dose non précisée",
                        )}
                      </h3>
                      <p className="muted">
                        {formatDateFr(entry.occurred_on) || "Date inconnue"} ·{" "}
                        {entry.occurrence_precision === "exact"
                          ? "Date déclarée exacte"
                          : "Date incertaine"}
                      </p>
                    </div>
                    <span className="workspace-chip">Dose documentée</span>
                    <ChevronDown size={17} aria-hidden="true" />
                  </summary>
                  <EntryCard entry={entry} link={false} attributions={attributions} />
                </details>
              ))
            ) : (
              <p className="workspace-empty">
                Aucune dose documentée pour le moment. Demandez au soignant si
                un vaccin a déjà été fait ailleurs.
              </p>
            )}
            <nav
              className="pagination"
              aria-label="Pages de l’historique vaccinal"
            >
              {historyPage > 1 && (
                <Link href={`?page=${page}&history_page=${historyPage - 1}`}>
                  Historique précédent
                </Link>
              )}
              <span>Page {historyPage}</span>
              {historyPage * 20 < recorded.total && (
                <Link href={`?page=${page}&history_page=${historyPage + 1}`}>
                  Historique suivant
                </Link>
              )}
            </nav>
          </section>
          <section className="workspace-surface workspace-secondary">
            <h2>Calendrier de routine</h2>
            {!view.items.length && (
              <p>
                Aucune référence de routine pour le moment. Les doses déjà
                documentées restent visibles ci-dessus.
              </p>
            )}
            {view.items.map((item) => (
              <article className="workspace-reference-record" key={item.id}>
                <h3>
                  {item.dose_code} · {item.vaccine_code}
                </h3>
                <p>
                  {item.state === "withdrawn"
                    ? "Référence retirée"
                    : item.documented_entries.length
                      ? "Dose documentée"
                      : "Dose non documentée ici"}
                </p>
                <VaccineRoutineReference
                  item={item}
                  child={view.child}
                  today={today}
                />
                <p className="muted">
                  Référence du calendrier de routine, suivie par{" "}
                  {clinicianName(attributions, item.professional_id)}.
                </p>
                {item.documented_entries.map((entry) => (
                  <p key={entry.id}>
                    {formatDateFr(entry.occurred_on) || "Date inconnue"} ·{" "}
                    {clinicianName(attributions, entry.professional_id)}
                  </p>
                ))}
              </article>
            ))}
            <nav className="pagination" aria-label="Pages des références">
              {page > 1 && (
                <Link href={`?page=${page - 1}&history_page=${historyPage}`}>
                  Page précédente
                </Link>
              )}
              <span>Page {page}</span>
              {page * 20 < view.total && (
                <Link href={`?page=${page + 1}&history_page=${historyPage}`}>
                  Page suivante
                </Link>
              )}
            </nav>
          </section>
        </div>
        <aside className="workspace-vaccine-aside">
          <section className="workspace-surface workspace-attention">
            <h2>À retenir</h2>
            <p className="muted">
              Votre soignant confirme les rendez-vous et les rattrapages. Les
              dates affichées sont des références de routine.
            </p>
            <Link
              className="button secondary"
              href={`/parent/children/${id}/privacy`}
            >
              Partager le carnet par QR
            </Link>
          </section>
        </aside>
      </div>
      <div className="actions">
        <Link
          className="button secondary"
          href={`/parent/children/${id}/consultations`}
        >
          Voir l’historique des soins
        </Link>
        <Link
          className="button secondary"
          href={`/parent/children/${id}/appointments`}
        >
          Consulter les rendez-vous
        </Link>
      </div>
    </ParentWorkflow>
  );
}
