"use client";
import { WorkspaceError } from "@/components/workspace-error";

// Catches failures in the clinician layouts themselves (no shell to keep);
// page errors are caught closer in, inside each shell.
export default function ClinicianError({ reset }: { reset: () => void }) {
  return (
    <main className="workspace">
      <WorkspaceError
        reset={reset}
        homeHref="/dashboard"
        homeLabel="Retour au tableau de bord"
      />
    </main>
  );
}
