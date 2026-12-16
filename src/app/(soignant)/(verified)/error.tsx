"use client";
import { WorkspaceError } from "@/components/workspace-error";

// Inside the verified layout, so the clinician shell stays on screen.
export default function VerifiedClinicianError({
  reset,
}: {
  reset: () => void;
}) {
  return (
    <WorkspaceError
      reset={reset}
      homeHref="/dashboard"
      homeLabel="Retour au tableau de bord"
    />
  );
}
