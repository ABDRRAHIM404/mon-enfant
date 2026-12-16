"use client";
import Link from "next/link";
import { AuthPageShell } from "@/components/auth-shell";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <AuthPageShell
      eyebrow="MON ENFANT"
      title="Service momentanément indisponible"
      description="Votre demande n’a pas pu aboutir. Réessayez dans quelques instants."
    >
      <p>
        <button className="button primary" onClick={reset}>
          Réessayer
        </button>{" "}
        <Link className="button secondary" href="/">
          Retour à l’accueil
        </Link>
      </p>
    </AuthPageShell>
  );
}
