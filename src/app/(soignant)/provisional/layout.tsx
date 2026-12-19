import { getProfessional } from "@/lib/auth";
import { ClinicianShell } from "@/components/clinician/shell";
import { RoutePrefetcher } from "@/components/route-prefetcher";

export default async function ProvisionalClinicianLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { profile } = await getProfessional();
  return (
    <ClinicianShell profile={profile} provisional>
      <RoutePrefetcher area="provisional" />
      {children}
    </ClinicianShell>
  );
}
