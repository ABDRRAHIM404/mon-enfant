import { DashboardHeading } from "@/components/dashboard/heading";
import { ParentWorkflow } from "@/components/parents/workflow";
import { requireUser } from "@/lib/auth";
import {
  CorrectionList,
  RequestPagination,
} from "@/components/parents/correction-list";
import type { CorrectionPage } from "@/lib/parents/types";
import { notFound } from "next/navigation";
import { readClinicalAttributions } from "@/lib/clinical/read-attribution";
export const dynamic = "force-dynamic";
export default async function Requests({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { supabase } = await requireUser();
  const page = Number((await searchParams).page ?? 1);
  if (!Number.isInteger(page) || page < 1 || page > 10000) notFound();
  const { data, error } = await supabase.rpc("parent_corrections", {
    p_page: page,
  });
  if (error) throw new Error("Impossible de charger les demandes.");
  const view = data as CorrectionPage;
  const attributions = await readClinicalAttributions(
    supabase,
    view.items.map((r) => r.response?.professional_id),
    { children: [...new Set(view.items.map((r) => r.child_id))] },
  );
  return (
    <ParentWorkflow active="requests">
      <DashboardHeading
        title="Mes demandes et réponses"
        description="Suivez vos questions et demandes de correction, et les réponses du professionnel."
        section="access"
      />
      <CorrectionList data={view} parent attributions={attributions} />
      <RequestPagination total={view.total} page={page} />
    </ParentWorkflow>
  );
}
