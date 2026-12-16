import { patientName, birthLabel } from "@/lib/registry/types";
import type { ParentChild } from "@/lib/parents/types";
import { childAgeLabel, sexLabel } from "@/lib/parents/overview";
import { todayCasablanca } from "@/lib/appointments/calendar";
import Link from "next/link";
import { NavigationFeedback } from "@/components/workspace-navigation";

export type ParentChildSection =
  | "overview"
  | "consultations"
  | "vaccinations"
  | "growth"
  | "appointments"
  | "privacy"
  | "summary"
  | "requests"
  // Legacy names kept so older callers keep compiling; mapped below.
  | "booklet";

const canonical = (section?: ParentChildSection) =>
  section === "booklet" || !section ? "overview" : section;

export function ParentChildNavigation({
  childId,
  active = "overview",
}: {
  childId: string;
  active?: ParentChildSection;
}) {
  const current = canonical(active);
  const items = [
    { key: "overview", label: "Vue d’ensemble", href: `/parent/children/${childId}` },
    {
      key: "consultations",
      label: "Consultations",
      href: `/parent/children/${childId}/consultations`,
    },
    {
      key: "vaccinations",
      label: "Vaccinations",
      href: `/parent/children/${childId}/vaccinations`,
    },
    {
      key: "growth",
      label: "Croissance",
      href: `/parent/children/${childId}/growth`,
    },
    {
      key: "appointments",
      label: "Rendez-vous",
      href: `/parent/children/${childId}/appointments`,
    },
    {
      key: "privacy",
      label: "Partage",
      href: `/parent/children/${childId}/privacy`,
    },
    {
      key: "summary",
      label: "Résumé",
      href: `/parent/children/${childId}/summary`,
    },
  ];
  return (
    <nav
      className="care-patient-nav parent-child-navigation no-print"
      aria-label="Rubriques du carnet de cet enfant"
    >
      {items.map((item) => (
        <Link
          key={item.key}
          href={item.href}
          aria-current={current === item.key ? "page" : undefined}
        >
          {item.label}
          <NavigationFeedback />
        </Link>
      ))}
    </nav>
  );
}

export function ParentChildHeader({
  child,
  childId,
  active,
}: {
  child?: ParentChild;
  childId: string;
  active?: ParentChildSection;
}) {
  const age = child ? childAgeLabel(child, todayCasablanca()) : null;
  const sex = child ? sexLabel(child.sex) : null;
  return (
    <>
      <nav className="care-breadcrumb no-print" aria-label="Fil d’Ariane">
        <Link href="/parent/children">← Mes enfants</Link>
      </nav>
      {child && (
        <div className="care-child-context parent-child-identity">
          <span className="care-child-symbol" aria-hidden="true">
            {patientName(child).slice(0, 1)}
          </span>
          <div>
            <strong>{patientName(child)}</strong>
            <span>
              {[sex, age, `Né(e) le ${birthLabel(child)}`]
                .filter(Boolean)
                .join(" · ")}
            </span>
          </div>
        </div>
      )}
      <ParentChildNavigation childId={childId} active={active} />
    </>
  );
}

/** Child-context wrapper only — the shell itself lives in parent/layout.tsx. */
export function ParentWorkflow({
  childId,
  child,
  childSection,
  children,
}: {
  active?: string;
  childId?: string;
  child?: ParentChild;
  childSection?: ParentChildSection;
  unread?: number;
  children: React.ReactNode;
}) {
  return (
    <div className="parent-workflow">
      {childId && (
        <ParentChildHeader
          child={child}
          childId={childId}
          active={childSection}
        />
      )}
      {children}
    </div>
  );
}
