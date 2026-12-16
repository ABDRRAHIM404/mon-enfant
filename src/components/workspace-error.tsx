"use client";
import Link from "next/link";

export function WorkspaceError({
  reset,
  homeHref,
  homeLabel,
}: {
  reset: () => void;
  homeHref: string;
  homeLabel: string;
}) {
  return (
    <section className="panel" role="alert">
      <h1 id="main-content" tabIndex={-1}>
        Service momentanément indisponible
      </h1>
      <p>
        Cette page n’a pas pu s’afficher. Réessayez dans quelques instants, ou
        revenez à votre espace.
      </p>
      <p>
        <button className="button primary" onClick={reset}>
          Réessayer
        </button>{" "}
        <Link className="button secondary" href={homeHref}>
          {homeLabel}
        </Link>
      </p>
    </section>
  );
}
