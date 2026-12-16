"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Heart, CalendarDays, Syringe } from "lucide-react";

export function ParentMobileNav() {
  const pathname = usePathname();
  const parent = pathname === "/parent" || pathname.startsWith("/parent/");
  if (!parent) return null;
  const childMatch = pathname.match(/^\/parent\/children\/([^/]+)/);
  const childId = childMatch?.[1];
  const items = [
    {
      href: "/parent",
      label: "Accueil",
      Icon: Home,
      active: pathname === "/parent",
    },
    {
      href: "/parent/children",
      label: "Enfants",
      Icon: Heart,
      active:
        pathname === "/parent/children" ||
        (!!childId &&
          !pathname.endsWith("/appointments") &&
          !pathname.endsWith("/vaccinations")),
    },
    {
      href: childId
        ? `/parent/children/${childId}/appointments`
        : "/parent/children",
      label: "Rendez-vous",
      Icon: CalendarDays,
      active: pathname.endsWith("/appointments"),
    },
    {
      href: childId
        ? `/parent/children/${childId}/vaccinations`
        : "/parent/children",
      label: "Vaccinations",
      Icon: Syringe,
      active: pathname.endsWith("/vaccinations"),
    },
  ];
  return (
    <nav className="parent-mobile-nav" aria-label="Accès rapides parent">
      {items.map(({ href, label, Icon, active }) => (
        <Link key={label} href={href} aria-current={active ? "page" : undefined}>
          <Icon size={21} aria-hidden="true" />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
