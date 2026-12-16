import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { PublicHeader } from "./public-header";
import { LegalLinks } from "./legal-links";
import { AuthForm } from "./auth-form";
import { supabaseConfig } from "@/lib/supabase/config";

// One frame for every public account page: login/signup (AuthShell) and the
// recovery, error and not-found pages (AuthPageShell).
export function AuthPageShell({
  eyebrow,
  title,
  description,
  storyLabel = "Un carnet pour votre famille",
  storyTitle = "Votre famille, au cœur du suivi",
  storyText = "Retrouvez le carnet de santé et les rendez-vous de vos enfants.",
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  storyLabel?: string;
  storyTitle?: string;
  storyText?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="public-site">
      <PublicHeader />
      <main className="auth-layout">
        <section className="auth-story" aria-label={storyLabel}>
          <div className="story-copy">
            <h2>{storyTitle}</h2>
            <p>{storyText}</p>
          </div>
        </section>
        <section className="auth-main">
          <div className="auth-card">
            <span className="eyebrow">{eyebrow}</span>
            <h1 id="main-content" tabIndex={-1}>
              {title}
            </h1>
            {description && <p className="muted">{description}</p>}
            {children}
          </div>
          <p className="fine auth-bottom">
            <LockKeyhole size={13} /> Bêta de test · Données fictives uniquement
          </p>
          <LegalLinks className="auth-legal-links" />
        </section>
      </main>
    </div>
  );
}

export function AuthShell({
  mode,
  parent = true,
  invitation = false,
}: {
  mode: "login" | "signup";
  parent?: boolean;
  invitation?: boolean;
}) {
  const configured = !!supabaseConfig();
  return (
    <AuthPageShell
      eyebrow={parent ? "Espace parent" : "Médecin / Infirmier(ère)"}
      title={
        mode === "login"
          ? "Se connecter"
          : parent
            ? "Créer mon compte"
            : "Créer un compte"
      }
      description={
        mode === "login"
          ? parent
            ? "Accédez à votre espace parent sécurisé."
            : "Accédez à votre espace médecin / infirmier(ère)."
          : parent
            ? "Un compte parent, avant de relier un carnet existant."
            : "Confirmez votre e-mail, puis ouvrez votre espace privé avec un statut non vérifié."
      }
      storyLabel={
        parent ? "Un carnet pour votre famille" : "Médecin / Infirmier(ère)"
      }
      storyTitle={
        parent
          ? "Votre famille, au cœur du suivi"
          : mode === "signup"
            ? "Rejoignez Mon Enfant"
            : "Un espace dédié aux soignants"
      }
      storyText={
        parent
          ? "Retrouvez le carnet de santé et les rendez-vous de vos enfants."
          : mode === "signup"
            ? "Créez votre compte soignant. La vérification professionnelle peut être soumise ensuite."
            : "Pour les médecins et infirmier(ère)s."
      }
    >
      {!parent && mode === "login" && (
        <p className="notice clinician-notice">
          Vous n’êtes pas encore vérifié ? Vous pouvez utiliser votre espace.
          Vos dossiers restent provisoires et privés.
        </p>
      )}
      {!configured && (
        <div className="notice">
          <LockKeyhole size={20} />
          <div>
            <strong>Configuration en cours</strong>
            <p>
              La connexion sera disponible après le raccordement de Supabase.
              Aucune donnée de santé n’est accessible.
            </p>
          </div>
        </div>
      )}
      <AuthForm
        mode={mode}
        configured={configured}
        destination={
          parent ? (invitation ? "parent-invitation" : "parent") : "account"
        }
      />
      <p className="auth-switch">
        {mode === "login" ? "Vous n’avez pas de compte ?" : "Déjà un compte ?"}{" "}
        <Link
          href={
            (mode === "login" ? "/signup" : "/login") +
            (parent
              ? invitation
                ? "?audience=parent&next=invitation"
                : ""
              : "?audience=clinician")
          }
        >
          {mode === "login"
            ? parent
              ? "Créer un compte parent"
              : "Créer un compte soignant"
            : "Se connecter"}
        </Link>
      </p>
      {!parent && (
        <p className="auth-switch">
          <Link href="/login">Accéder à l’espace parent</Link>
        </p>
      )}
    </AuthPageShell>
  );
}
