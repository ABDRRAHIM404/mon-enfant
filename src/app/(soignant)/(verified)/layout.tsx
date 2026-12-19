import { requireApprovedDoctor } from "@/lib/auth";
import { ClinicianShell } from "@/components/clinician/shell";
import { RoutePrefetcher } from "@/components/route-prefetcher";

export default async function VerifiedClinicianLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { profile } = await requireApprovedDoctor();
  return (
    <ClinicianShell profile={profile}>
      <RoutePrefetcher area="clinician" />
      {children}
    </ClinicianShell>
  );
}
