"use client";
import { WorkspaceShell } from "@/components/workspace-shell";
import { WorkspaceError } from "@/components/workspace-error";

// There is no parent layout yet (each page wraps itself in WorkspaceShell),
// so the boundary renders the shell itself to keep the navigation.
export default function ParentError({ reset }: { reset: () => void }) {
  return (
    <WorkspaceShell area="parent">
      <WorkspaceError
        reset={reset}
        homeHref="/parent"
        homeLabel="Retour à mon espace parent"
      />
    </WorkspaceShell>
  );
}
