import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  UsersRound,
  Plus,
  ChevronRight,
  Syringe,
  ChartNoAxesCombined,
  CalendarDays,
  Bell,
  ShieldCheck,
  Stethoscope,
  FileText,
} from "lucide-react";
import { patientName, birthLabel } from "@/lib/registry/types";
import type { ParentBooklet, ParentWorkspaceData } from "@/lib/parents/types";
import type { AppointmentRow } from "@/lib/appointments/types";
import type { PatientVaccineItem } from "@/lib/vaccines/patient-types";
import { clinicalLabels } from "@/lib/clinical/types";
import { appointmentTime, todayCasablanca } from "@/lib/appointments/calendar";
import {
  ParentProfileForm,
  ParentProfileDisclosure,
} from "@/components/parents/profile-form";
import { NavigationFeedback } from "@/components/workspace-navigation";
import { requireUser } from "@/lib/auth";
import { formatDateFr } from "@/lib/dates";
import { vaccineHeadlines, childAgeLabel, sexLabel } from "@/lib/parents/overview";

export const dynamic = "force-dynamic";

/** Legacy ?view= surfaces now redirect to the canonical child tabs. */
const legacyViews: Record<string, string> = {
  children: "/parent/children",
  vaccinations: "vaccinations",
  growth: "growth",
  appointments: "appointments",
  access: "privacy",
  documents: "/parent/children",
};

export default async function ParentWorkspace({
  searchParams,
}: {
  searchParams: Promise<{ view?: string; child?: string; page?: string }>;
}) {
  const query = await searchParams;
  const { view } = query;
  if (view && legacyViews[view]) {
    const target = legacyViews[view];
    if (target.startsWith("/")) redirect(target);
    redirect(
      query.child
        ? `/parent/children/${query.child}/${target}`
        : "/parent/children",
    );
  }
  const { supabase } = await requireUser();
  const { data, error } = await supabase.rpc("parent_home_summary");
  if (error?.code === "42501") redirect("/login");
  if (error) throw new Error("Impossible de charger votre espace parent.");
  const {
    profile,
    children,
    claims,
    next_appointment: next,
    unread_total: unread,
  } = data as ParentWorkspaceData & {
    next_appointment: AppointmentRow | null;
    unread_total: number;
  };
  const selected = query.child
    ? children.find((child) => child.id === query.child)
    : children[0];
  if (query.child && !selected) notFound();

  let recent: ParentBooklet["entries"] = [];
  let vaccineLine: string | null = null;
  let vaccineOverdue = false;
  if (selected) {
    const [booklet, references] = await Promise.all([
      supabase.rpc("parent_child_booklet", {
        p_child_id: selected.id,
        p_page: 1,
      }),
      supabase.rpc("parent_vaccine_items", {
        p_child_id: selected.id,
        p_page: 1,
      }),
    ]);
    if (booklet.error?.code === "42501" || (!booklet.data && !booklet.error))
      notFound();
    if (booklet.error)
      throw new Error("Impossible de charger l’activité du carnet.");
    recent = (booklet.data as ParentBooklet).entries.slice(0, 4);
    if (!references.error && references.data) {
      const items = (references.data as { items: PatientVaccineItem[] }).items;
      const { overdue, next: nextVaccine } = vaccineHeadlines(
        items,
        selected,
        todayCasablanca(),
      );
      if (overdue.length) {
        vaccineOverdue = true;
        vaccineLine = `${overdue.length} vaccination${overdue.length > 1 ? "s" : ""} à vérifier avec le soignant (référence passée, sans dose documentée).`;
      } else if (nextVaccine) {
        vaccineLine = `Prochaine référence vaccinale : ${nextVaccine.item.dose_code} · ${nextVaccine.item.vaccine_code}, à partir du ${formatDateFr(nextVaccine.startOn)}.`;
      }
    }
  }
  const nextChild =
    next && children.find((child) => child.id === next.child_id);
  const quickLinks = selected
    ? [
        { href: `/parent/children/${selected.id}/consultations`, title: "Consultations", Icon: Stethoscope },
        { href: `/parent/children/${selected.id}/vaccinations`, title: "Vaccinations", Icon: Syringe },
        { href: `/parent/children/${selected.id}/growth`, title: "Croissance", Icon: ChartNoAxesCombined },
        { href: `/parent/children/${selected.id}/appointments`, title: "Rendez-vous", Icon: CalendarDays },
        { href: `/parent/children/${selected.id}/privacy`, title: "Partage", Icon: ShieldCheck },
        { href: `/parent/children/${selected.id}/summary`, title: "Résumé", Icon: FileText },
      ]
    : [];

  return (
    <>
      <section className="workspace-heading parent-welcome">
        <div>
          <span className="eyebrow ds-kicker">Espace parent</span>
          <h1 id="main-content" tabIndex={-1}>
            Mes carnets de santé
          </h1>
          <p className="muted">
            L’essentiel pour vos enfants : vaccins, rendez-vous et dernières
            informations du carnet.
          </p>
        </div>
        <div className="actions">
          <Link className="button primary" href="/parent/add-child">
            <Plus size={17} aria-hidden="true" /> Ajouter un enfant
          </Link>
          <Link className="button secondary" href="/parent/invitation">
            Relier un carnet
          </Link>
        </div>
      </section>

      {selected ? (
        <div className="parent-living-layout">
          <section
            className="parent-current-booklet workspace-surface"
            aria-labelledby="selected-child-heading"
          >
            {children.length > 1 && (
              <form className="parent-booklet-picker" action="/parent">
                <label>
                  Carnet à afficher
                  <select name="child" defaultValue={selected.id}>
                    {children.map((child) => (
                      <option key={child.id} value={child.id}>
                        {patientName(child)}
                      </option>
                    ))}
                  </select>
                </label>
                <button type="submit" className="button secondary">
                  Afficher
                </button>
              </form>
            )}
            <div className="parent-booklet-heading">
              <span className="parent-booklet-avatar" aria-hidden="true">
                {patientName(selected).slice(0, 1)}
              </span>
              <div>
                <h2 id="selected-child-heading">{patientName(selected)}</h2>
                <p>
                  {[
                    sexLabel(selected.sex),
                    childAgeLabel(selected, todayCasablanca()),
                    `Né(e) le ${birthLabel(selected)}`,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              <Link
                className="button primary"
                href={`/parent/children/${selected.id}`}
              >
                Ouvrir le carnet <ChevronRight size={17} aria-hidden="true" />
              </Link>
            </div>
            {vaccineLine && (
              <p className={vaccineOverdue ? "notice" : "muted"}>
                <Syringe size={16} aria-hidden="true" /> {vaccineLine}{" "}
                <Link href={`/parent/children/${selected.id}/vaccinations`}>
                  Voir les vaccinations
                </Link>
              </p>
            )}
            <div className="parent-recent">
              <h3>Dernières informations du carnet</h3>
              {recent.length ? (
                <ol className="booklet-timeline" role="list">
                  {recent.map((entry) => (
                    <li key={entry.id}>
                      <div>
                        <strong>{clinicalLabels[entry.kind]}</strong>
                        {entry.facility_name && <p>{entry.facility_name}</p>}
                      </div>
                      <span className="fine">
                        {formatDateFr(entry.occurred_on) || "Date inconnue"}
                        {entry.occurrence_precision === "estimated"
                          ? " (estimée)"
                          : ""}
                      </span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="empty-state">
                  Rien n’est encore enregistré dans ce carnet. Le professionnel
                  ajoutera les soins lors des visites.
                </p>
              )}
            </div>
            <nav
              className="parent-booklet-links"
              aria-label="Rubriques du carnet affiché"
            >
              {quickLinks.map(({ href, title, Icon }) => (
                <Link key={href} href={href}>
                  <Icon size={17} aria-hidden="true" /> {title}
                  <NavigationFeedback />
                </Link>
              ))}
            </nav>
          </section>
          <aside
            className="parent-family-overview"
            aria-label="Suivi de la famille"
          >
            <section className="workspace-surface">
              <CalendarDays size={21} aria-hidden="true" />
              <h2>Prochain rendez-vous</h2>
              {next && nextChild ? (
                <>
                  <p>
                    <strong>{next.purpose_label}</strong>
                  </p>
                  <p className="muted">
                    {patientName(nextChild)} · {appointmentTime(next.starts_at)}
                  </p>
                  <Link
                    className="text-link"
                    href={`/parent/children/${next.child_id}/appointments`}
                  >
                    Voir les rendez-vous
                  </Link>
                </>
              ) : (
                <p className="muted">
                  Aucun rendez-vous à venir. Votre soignant vous donnera la
                  prochaine date.
                </p>
              )}
            </section>
            <section className="workspace-surface">
              <Bell size={21} aria-hidden="true" />
              <h2>Notifications</h2>
              <p className="muted">
                {unread
                  ? `${unread} mise${unread > 1 ? "s" : ""} à jour non lue${unread > 1 ? "s" : ""}.`
                  : "Tout est à jour."}
              </p>
              <Link className="text-link" href="/parent/notifications">
                Voir les notifications
              </Link>
            </section>
          </aside>
        </div>
      ) : (
        <section className="workspace-surface parent-empty-state">
          <UsersRound size={38} aria-hidden="true" />
          <h2>Aucun carnet relié</h2>
          <p>
            Ajoutez une fiche à présenter au médecin, ou reliez un carnet
            existant avec l’invitation d’un soignant.
          </p>
          <div className="actions">
            <Link className="button primary" href="/parent/add-child">
              Ajouter un enfant
            </Link>
            <Link className="button secondary" href="/parent/invitation">
              Utiliser mon invitation
            </Link>
          </div>
        </section>
      )}
      {claims.length > 0 && (
        <section className="workspace-surface workspace-secondary">
          <h2>Mes demandes d’accès</h2>
          <div className="record-list">
            {claims.map((claim) => (
              <article key={claim.id}>
                <p>
                  {
                    (
                      {
                        pending: "En attente de vérification",
                        approved: "Demande approuvée",
                        rejected: "Demande refusée",
                        cancelled: "Demande annulée",
                      } as Record<string, string>
                    )[claim.state]
                  }
                </p>
                <p className="fine">
                  Envoyée le {formatDateFr(claim.created_at)}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
      <ParentProfileDisclosure initiallyOpen={!profile}>
        <div className="two-columns">
          <section>
            <h2>Mon profil</h2>
            <ParentProfileForm name={profile?.display_name} />
          </section>
          <section>
            <h2>Relier le carnet d’un enfant</h2>
            <p>
              Le professionnel qui suit votre enfant vous remettra une
              invitation personnelle. Votre identité sera vérifiée avant
              l’ouverture du carnet.
            </p>
            <Link className="button secondary" href="/parent/invitation">
              Utiliser mon invitation
            </Link>
          </section>
        </div>
      </ParentProfileDisclosure>
    </>
  );
}
