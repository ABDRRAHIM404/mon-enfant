import Link from "next/link";
import { redirect } from "next/navigation";
import { Plus, UsersRound } from "lucide-react";
import { DashboardHeading } from "@/components/dashboard/heading";
import { requireUser } from "@/lib/auth";
import { patientName, birthLabel } from "@/lib/registry/types";
import { todayCasablanca } from "@/lib/appointments/calendar";
import { childAgeLabel, sexLabel } from "@/lib/parents/overview";
import type { ParentWorkspaceData } from "@/lib/parents/types";

export const dynamic = "force-dynamic";

export default async function ParentChildren() {
  const { supabase } = await requireUser();
  const { data, error } = await supabase.rpc("parent_home_summary");
  if (error?.code === "42501") redirect("/login");
  if (error) throw new Error("Impossible de charger vos enfants.");
  const { children } = data as ParentWorkspaceData;
  const today = todayCasablanca();
  return (
    <>
      <DashboardHeading
        title="Mes enfants"
        description="Les carnets reliés à votre compte après vérification."
        section="children"
      />
      {children.length ? (
        <div className="workspace-child-grid parent-children-list">
          {children.map((child) => (
            <article className="workspace-child-card" key={child.id}>
              <UsersRound
                className="workspace-avatar"
                size={48}
                aria-hidden="true"
              />
              <div>
                <h2>
                  <Link href={`/parent/children/${child.id}`}>
                    {patientName(child)}
                  </Link>
                </h2>
                <p className="muted">
                  {[
                    sexLabel(child.sex),
                    childAgeLabel(child, today),
                    `Né(e) le ${birthLabel(child)}`,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <span className="workspace-chip">Accès vérifié</span>
                <div className="actions parent-child-actions">
                  <Link href={`/parent/children/${child.id}`}>Vue d’ensemble</Link>
                  <Link href={`/parent/children/${child.id}/vaccinations`}>
                    Vaccinations
                  </Link>
                  <Link href={`/parent/children/${child.id}/growth`}>
                    Croissance
                  </Link>
                  <Link href={`/parent/children/${child.id}/appointments`}>
                    Rendez-vous
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <section className="workspace-surface parent-empty-state">
          <UsersRound size={38} aria-hidden="true" />
          <h2>Aucun carnet relié</h2>
          <p>
            Préparez une fiche à montrer au médecin, ou utilisez l’invitation
            remise par le soignant de votre enfant.
          </p>
          <div className="actions">
            <Link className="button primary" href="/parent/add-child">
              <Plus size={17} aria-hidden="true" /> Ajouter un enfant
            </Link>
            <Link className="button secondary" href="/parent/invitation">
              Utiliser mon invitation
            </Link>
          </div>
        </section>
      )}
      {children.length > 0 && (
        <div className="actions">
          <Link className="button secondary" href="/parent/add-child">
            <Plus size={17} aria-hidden="true" /> Ajouter un enfant
          </Link>
          <Link className="button secondary" href="/parent/invitation">
            Relier un carnet existant
          </Link>
        </div>
      )}
    </>
  );
}
