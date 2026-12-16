import Link from "next/link";
import { notFound } from "next/navigation";
import { ParentWorkflow } from "@/components/parents/workflow";
import { EntryCard } from "@/components/clinical/entry-card";
import { requireUser } from "@/lib/auth";
import { uuidPattern } from "@/lib/registry/types";
import { clinicalLabels, type ClinicalKind } from "@/lib/clinical/types";
import type { ParentBooklet } from "@/lib/parents/types";
import { readClinicalAttributions } from "@/lib/clinical/read-attribution";

export const dynamic = "force-dynamic";

const filters: { key: string; label: string; kinds: ClinicalKind[] | null }[] =
  [
    { key: "all", label: "Tous les soins", kinds: null },
    { key: "consultation", label: "Consultations", kinds: ["consultation"] },
    {
      key: "prescription",
      label: "Prescriptions",
      kinds: ["prescription"],
    },
    { key: "risk", label: "Risques et allergies", kinds: ["risk"] },
    { key: "vaccination", label: "Vaccinations", kinds: ["vaccination"] },
    { key: "growth", label: "Mesures", kinds: ["growth"] },
  ];

export default async function ParentConsultations({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ page?: string; kind?: string }>;
}) {
  const { supabase } = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const page = Number(query.page ?? 1);
  const filter =
    filters.find((item) => item.key === query.kind) ?? filters[0];
  if (!uuidPattern.test(id) || !Number.isInteger(page) || page < 1 || page > 10000)
    notFound();
  const { data, error } = await supabase.rpc("parent_child_booklet", {
    p_child_id: id,
    p_page: page,
  });
  if (error?.code === "42501" || (!data && !error)) notFound();
  if (error) throw new Error("Impossible de charger l’historique des soins.");
  const booklet = data as ParentBooklet;
  const entries = filter.kinds
    ? booklet.entries.filter((entry) => filter.kinds!.includes(entry.kind))
    : booklet.entries;
  const attributions = await readClinicalAttributions(
    supabase,
    entries.map((entry) => entry.professional_id),
    { children: [id] },
  );
  const pages = Math.max(1, Math.ceil(booklet.entry_total / 30));
  const href = (kind: string, targetPage = 1) =>
    `?kind=${kind}&page=${targetPage}`;
  return (
    <ParentWorkflow childId={id} childSection="consultations" child={booklet.child}>
      <h1 id="main-content" tabIndex={-1} className="ds-headline">
        Consultations et soins
      </h1>
      <p className="muted">
        L’historique enregistré par les professionnels, du plus récent au plus
        ancien.
      </p>
      <nav className="parent-filter-chips" aria-label="Filtrer les soins">
        {filters.map((item) => (
          <Link
            key={item.key}
            href={href(item.key)}
            aria-current={filter.key === item.key ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      {entries.length ? (
        <ol className="booklet-timeline booklet-clinical-timeline" role="list">
          {entries.map((entry) => (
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
        <section className="workspace-surface parent-empty-state">
          <h2>
            {filter.key === "all"
              ? "Aucun soin enregistré sur cette page"
              : `Aucun élément « ${clinicalLabels[filter.kinds![0]]} » sur cette page`}
          </h2>
          <p>
            Les soins apparaîtront ici après les visites chez le professionnel.
            Une information absente ne signifie pas un soin manqué.
          </p>
          {filter.key !== "all" && (
            <Link className="button secondary" href={href("all", page)}>
              Voir tous les soins
            </Link>
          )}
        </section>
      )}
      <nav className="actions no-print" aria-label="Pages de l’historique">
        {page > 1 && (
          <Link className="button secondary" href={href(filter.key, page - 1)}>
            Page précédente
          </Link>
        )}
        <span>
          Page {page} sur {pages}
        </span>
        {page < pages && (
          <Link className="button secondary" href={href(filter.key, page + 1)}>
            Page suivante
          </Link>
        )}
      </nav>
    </ParentWorkflow>
  );
}
