import { requireApprovedDoctor } from "@/lib/auth";
import { ClinicalWorkspace } from "@/components/clinician/care-workspace";
import {
  CorrectionList,
  RequestPagination,
} from "@/components/parents/correction-list";
import type { CorrectionPage } from "@/lib/parents/types";
import { notFound } from "next/navigation";
import { readClinicalAttributions } from "@/lib/clinical/read-attribution";
export const dynamic = "force-dynamic";
export default async function ParentRequests({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { supabase } = await requireApprovedDoctor();
  const page = Number((await searchParams).page ?? 1);
  if (!Number.isInteger(page) || page < 1 || page > 10000) notFound();
  const { data, error } = await supabase.rpc("doctor_parent_corrections", {
    p_page: page,
  });
  if (error)
    throw new Error("Impossible de charger les demandes des responsables.");
  const view = data as CorrectionPage;
  const attributions = await readClinicalAttributions(
    supabase,
    view.items.map((r) => r.response?.professional_id),
    { children: [...new Set(view.items.map((r) => r.child_id))] },
  );
  return (
    <ClinicalWorkspace active="tools">
      <section className="page-heading">
        <h1 id="main-content" tabIndex={-1}>
          Demandes des responsables
        </h1>
        <p>
          Demandes pour les enfants dont vous gérez actuellement les accès. Les
          réponses sont conservées ; une correction clinique doit être
          enregistrée dans son circuit habituel.
        </p>
      </section>
      <CorrectionList data={view} attributions={attributions} />
      <RequestPagination total={view.total} page={page} />
    </ClinicalWorkspace>
  );
}
