import { DashboardHeading } from "@/components/dashboard/heading";
import { DeleteAccountSection } from "@/components/delete-account";
import { LegalLinks } from "@/components/legal-links";
import { ParentProfileForm } from "@/components/parents/profile-form";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { signOut } from "@/app/auth/actions";

export const dynamic = "force-dynamic";

/** Account + settings merged: one page for profile, security and
 * notification honesty. /parent/settings redirects here. */
export default async function ParentAccount() {
  const { supabase, user } = await requireUser();
  const workspace = await supabase.rpc("parent_workspace");
  if (workspace.error)
    throw new Error("Impossible de charger votre compte.");
  return (
    <>
      <DashboardHeading
        title="Mon compte"
        description="Votre profil, votre connexion et vos notifications."
        section="settings"
      />
      <div className="workspace-overview-grid">
        <section className="workspace-surface">
          <h2>Mon profil</h2>
          <p>{user.email}</p>
          <ParentProfileForm name={workspace.data?.profile?.display_name} />
          <p className="muted">
            Votre nom sert seulement à vous reconnaître. Il ne donne accès à
            aucun carnet.
          </p>
        </section>
        <section className="workspace-surface">
          <h2>Sécurité</h2>
          <p>
            L’accès à chaque carnet est vérifié séparément de votre compte.
          </p>
          <p>
            <Link className="button secondary" href="/forgot-password">
              Modifier mon mot de passe
            </Link>
          </p>
          <form action={signOut}>
            <button className="button secondary">Se déconnecter</button>
          </form>
        </section>
      </div>
      <section className="workspace-surface workspace-secondary">
        <h2>Notifications</h2>
        <p>
          Les rappels par e-mail ne sont pas encore disponibles : nous ne
          collectons ni numéro de téléphone ni préférence d’envoi.
        </p>
        <Link className="button secondary" href="/parent/notifications">
          Voir mes notifications
        </Link>
      </section>
      <section className="workspace-surface workspace-secondary">
        <h2>Mes accès aux carnets</h2>
        <p>
          Pour voir ou retirer votre accès à un carnet, ouvrez l’onglet
          « Partage » de l’enfant concerné.
        </p>
        <Link href="/parent/children">Voir mes enfants</Link>
      </section>
      <section className="workspace-surface workspace-secondary">
        <h2>Informations légales</h2>
        <LegalLinks className="account-legal-links" />
      </section>
      <DeleteAccountSection role="parent" />
    </>
  );
}
