"use client";
import { WorkspaceError } from "@/components/workspace-error";

// The parent layout renders the shell, so the boundary keeps nav context.
export default function ParentError({ reset }: { reset: () => void }) {
  return (
    <WorkspaceError
      reset={reset}
      homeHref="/parent"
      homeLabel="Retour à mon espace parent"
    />
  );
}
