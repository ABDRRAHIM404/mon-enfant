import Link from "next/link";
import { randomUUID } from "node:crypto";
import { CorrectionResponseForm } from "./request-forms";
import {
  correctionCategories,
  correctionOutcomes,
  type CorrectionPage,
} from "@/lib/parents/types";
import {
  clinicianName,
  type ClinicalAttributions,
} from "@/lib/clinical/attribution";
import { formatDateTimeFr } from "@/lib/dates";
export function CorrectionList({
  data,
  parent = false,
  attributions,
}: {
  data: CorrectionPage;
  parent?: boolean;
  attributions?: ClinicalAttributions;
}) {
  return (
    <div className="record-list">
      {data.items.map((request) => (
        <article key={request.id} className="panel">
          <h2>{correctionCategories[request.category] ?? "Autre question"}</h2>
          <p>
            {[request.child_given_name, request.child_family_name]
              .filter(Boolean)
              .join(" ") || "Identité inconnue"}{" "}
          </p>
          <p className="fine">
            Envoyée le {formatDateTimeFr(request.created_at)}{" "}
            {!parent && `par ${request.guardian_display_name}`}
          </p>
          <p className="clinical-text">{request.message}</p>
          {request.entry_revision && (
            <p className="muted">Concerne un soin du carnet.</p>
          )}
          {!parent && (
            <Link
              className="text-link"
              href={
                request.root_id
                  ? `/patients/${request.child_id}/records/${request.root_id}`
                  : `/patients/${request.child_id}`
              }
            >
              Consulter le dossier et son historique
            </Link>
          )}
          {request.response ? (
            <div className="notice stacked-notice">
              <h3>{correctionOutcomes[request.response.outcome]}</h3>
              <p className="clinical-text">{request.response.message}</p>
              <p className="fine">
                {formatDateTimeFr(request.response.created_at)}
                {request.response.professional_id &&
                  ` · ${clinicianName(attributions ?? {}, request.response.professional_id)}`}
              </p>
              {request.response.correction_entry_id && (
                <p className="muted">
                  Le carnet a été corrigé par le professionnel.
                </p>
              )}
            </div>
          ) : (
            <>
              <p className="notice">En attente de traitement</p>
              <CorrectionResponseForm
                requestId={request.id}
                childId={request.child_id}
                operationId={randomUUID()}
                parent={parent}
                corrections={request.correction_options}
              />
            </>
          )}
        </article>
      ))}
      {!data.items.length && (
        <section className="workspace-surface parent-empty-state">
          <h2>Aucune demande</h2>
          <p>
            {parent
              ? "Vos questions et demandes de correction apparaîtront ici."
              : "Aucune demande des parents pour le moment."}
          </p>
        </section>
      )}
    </div>
  );
}
export function RequestPagination({
  total,
  page,
}: {
  total: number;
  page: number;
}) {
  return (
    <nav className="actions" aria-label="Pages des demandes">
      {page > 1 && (
        <Link className="button secondary" href={`?page=${page - 1}`}>
          Page précédente
        </Link>
      )}
      {page * 30 < total && (
        <Link className="button secondary" href={`?page=${page + 1}`}>
          Page suivante
        </Link>
      )}
    </nav>
  );
}
