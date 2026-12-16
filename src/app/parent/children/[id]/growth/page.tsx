import Link from "next/link";
import { notFound } from "next/navigation";
import { ParentWorkflow } from "@/components/parents/workflow";
import { GrowthChart } from "@/components/clinical/growth-chart";
import { requireUser } from "@/lib/auth";
import { uuidPattern } from "@/lib/registry/types";
import type { ParentBooklet } from "@/lib/parents/types";
import { readClinicalAttributions } from "@/lib/clinical/read-attribution";
import { clinicianName } from "@/lib/clinical/attribution";
import { formatDateFr } from "@/lib/dates";
import { latestMeasures, formatMeasure } from "@/lib/parents/overview";

export const dynamic = "force-dynamic";

export default async function ParentGrowth({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { supabase } = await requireUser();
  const { id } = await params;
  if (!uuidPattern.test(id)) notFound();
  const { data, error } = await supabase.rpc("parent_child_booklet", {
    p_child_id: id,
    p_page: 1,
  });
  if (error?.code === "42501" || (!data && !error)) notFound();
  if (error) throw new Error("Impossible de charger la croissance.");
  const booklet = data as ParentBooklet;
  const { child, growth } = booklet;
  const attributions = await readClinicalAttributions(
    supabase,
    growth.map((entry) => entry.professional_id),
    { children: [id] },
  );
  const measures = latestMeasures(growth);
  const rows = [...growth]
    .filter((entry) => entry.entry_state === "active")
    .sort((a, b) =>
      (b.occurred_on ?? "").localeCompare(a.occurred_on ?? ""),
    );
  const cell = (entry: (typeof rows)[number], field: string) =>
    typeof entry.payload[field] === "number"
      ? formatMeasure(Number(entry.payload[field]))
      : "—";
  return (
    <ParentWorkflow childId={id} childSection="growth" child={child}>
      <h1 id="main-content" tabIndex={-1} className="ds-headline">
        Croissance
      </h1>
      <p className="muted">
        Les mesures enregistrées par les professionnels. Pour une question sur
        une mesure, demandez au soignant qui suit votre enfant.
      </p>
      {measures.length ? (
        <section
          className="workspace-surface parent-overview-card"
          aria-label="Dernières mesures"
        >
          <span className="eyebrow ds-kicker">Dernières mesures</span>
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
        </section>
      ) : (
        <section className="workspace-surface parent-empty-state">
          <h2>Aucune mesure enregistrée</h2>
          <p>
            Le poids, la taille et le périmètre crânien apparaîtront ici après
            les visites.
          </p>
        </section>
      )}
      {rows.length > 0 && (
        <>
          <div className="parent-growth-grid">
            <GrowthChart entries={growth} field="weight_kg" label="Poids" unit="kg" />
            <GrowthChart entries={growth} field="height_cm" label="Taille" unit="cm" />
            <GrowthChart
              entries={growth}
              field="head_cm"
              label="Périmètre crânien"
              unit="cm"
            />
          </div>
          <section className="workspace-surface parent-summary-group">
            <h2>Toutes les mesures</h2>
            <div className="parent-data-table-wrap">
              <table className="parent-data-table">
                <caption className="sr-only">
                  Mesures de croissance enregistrées, de la plus récente à la
                  plus ancienne
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Date</th>
                    <th scope="col">Poids (kg)</th>
                    <th scope="col">Taille (cm)</th>
                    <th scope="col">Périmètre crânien (cm)</th>
                    <th scope="col">Enregistré par</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((entry) => (
                    <tr key={entry.id}>
                      <td>
                        {formatDateFr(entry.occurred_on) || "Date inconnue"}
                        {entry.occurrence_precision === "estimated"
                          ? " (estimée)"
                          : ""}
                      </td>
                      <td>{cell(entry, "weight_kg")}</td>
                      <td>{cell(entry, "height_cm")}</td>
                      <td>{cell(entry, "head_cm")}</td>
                      <td>
                        {clinicianName(attributions, entry.professional_id)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="muted">
              Une mesure vous semble fausse ?{" "}
              <Link href={`/parent/children/${id}/requests`}>
                Demandez une correction au professionnel
              </Link>
              .
            </p>
          </section>
        </>
      )}
    </ParentWorkflow>
  );
}
