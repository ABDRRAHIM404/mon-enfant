import Link from "next/link";
import { DashboardHeading } from "@/components/dashboard/heading";
import { ParentProfileForm } from "@/components/parents/profile-form";
import { WorkspaceShell } from "@/components/workspace-shell";
import { requireUser } from "@/lib/auth";
export const dynamic = "force-dynamic";
export default async function Settings() {
  const { supabase, user } = await requireUser();
  const workspace = await supabase.rpc("parent_workspace");
  if (workspace.error)
    throw new Error("Impossible de charger vos paramètres.");
  return (
    <WorkspaceShell area="parent" active="settings">
      <Link href="/parent">← Mon espace parent</Link>
      <DashboardHeading
        title="Paramètres"
        description="Gérez votre compte et vos préférences."
        section="settings"
      />
      <div className="workspace-overview-grid">
        <section className="workspace-surface">
          <h2>Informations du compte</h2>
          <p>{user.email}</p>
          <ParentProfileForm name={workspace.data?.profile?.display_name} />
          <p className="fine">
            Votre nom n’accorde aucun accès au carnet d’un enfant.
          </p>
        </section>
        <section className="workspace-surface">
          <h2>Sécurité</h2>
          <p>
            Vos accès aux carnets restent vérifiés séparément de votre compte.
          </p>
          <p>
            <Link className="button secondary" href="/forgot-password">
              Modifier mon mot de passe
            </Link>
          </p>
          <Link href="/parent/account">Consulter mon compte</Link>
        </section>
      </div>
      <section className="workspace-surface workspace-secondary">
        <h2>Contact et notifications</h2>
        <p>
          Les rappels par e-mail ne sont pas encore disponibles. Nous ne
          collectons donc ni numéro de téléphone ni préférence d’envoi pour le
          moment.
        </p>
        <p>
          Vos notifications restent consultables dans votre espace parent.
        </p>
        <Link className="button secondary" href="/parent/notifications">
          Voir mes notifications
        </Link>
      </section>
      <section className="workspace-surface workspace-secondary">
        <h2>Mes accès aux carnets</h2>
        <p>
          Vous pouvez retirer votre accès depuis chaque carnet. Pour consulter
          les accès à un enfant, ouvrez « Partage et accès » depuis son carnet.
        </p>
        <Link href="/parent/account">Consulter mon compte</Link>
      </section>
    </WorkspaceShell>
  );
}
