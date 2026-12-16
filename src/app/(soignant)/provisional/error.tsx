"use client";
import { WorkspaceError } from "@/components/workspace-error";

// Inside the provisional layout, so the clinician shell stays on screen.
export default function ProvisionalClinicianError({
  reset,
}: {
  reset: () => void;
}) {
  return (
    <WorkspaceError
      reset={reset}
      homeHref="/provisional"
      homeLabel="Retour à mon espace provisoire"
    />
  );
}
