import Link from "next/link";
import { AuthPageShell } from "@/components/auth-shell";
export default function NotFound() {
  return (
    <AuthPageShell
      eyebrow="MON ENFANT · 404"
      title="Cette page est introuvable."
      description="Retrouvez votre espace depuis l’accueil."
    >
      <p>
        <Link className="button primary" href="/">
          Retour à l’accueil
        </Link>
      </p>
    </AuthPageShell>
  );
}
