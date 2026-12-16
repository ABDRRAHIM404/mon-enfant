"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  UsersRound,
  Plus,
  ShieldCheck,
  Bell,
  ClipboardList,
  BookOpen,
  UserRound,
  LogOut,
} from "lucide-react";
import { NavigationFeedback } from "@/components/workspace-navigation";
import { signOut } from "@/app/auth/actions";

const items = [
  { key: "home", label: "Tableau de bord", href: "/parent", Icon: Home },
  { key: "children", label: "Mes enfants", href: "/parent/children", Icon: UsersRound },
  { key: "add", label: "Ajouter un enfant", href: "/parent/add-child", Icon: Plus },
  { key: "invitation", label: "Relier un carnet", href: "/parent/invitation", Icon: ShieldCheck },
  { key: "notifications", label: "Notifications", href: "/parent/notifications", Icon: Bell },
  { key: "requests", label: "Mes demandes", href: "/parent/requests", Icon: ClipboardList },
  { key: "guide", label: "Guide et aide", href: "/parent/guide", Icon: BookOpen },
  { key: "account", label: "Mon compte", href: "/parent/account", Icon: UserRound },
] as const;

function activeKey(pathname: string): string {
  if (pathname === "/parent") return "home";
  if (pathname.startsWith("/parent/add-child")) return "add";
  if (pathname.startsWith("/parent/children")) return "children";
  if (pathname.startsWith("/parent/invitation")) return "invitation";
  if (pathname.startsWith("/parent/notifications")) return "notifications";
  if (pathname.startsWith("/parent/requests")) return "requests";
  if (pathname.startsWith("/parent/guide")) return "guide";
  if (
    pathname.startsWith("/parent/account") ||
    pathname.startsWith("/parent/settings")
  )
    return "account";
  return "home";
}

export function ParentNavLinks({ unread }: { unread?: number }) {
  const pathname = usePathname() ?? "/parent";
  const active = activeKey(pathname);
  return (
    <>
      <span className="parent-nav-kicker" aria-hidden="true">
        Espace parent
      </span>
      {items.map(({ key, label, href, Icon }) => (
        <Link
          key={key}
          href={href}
          title={label}
          aria-current={active === key ? "page" : undefined}
        >
          <Icon size={17} aria-hidden="true" />
          <span className="rail-label">{label}</span>
          {key === "notifications" && unread !== undefined && unread > 0 && (
            <span className="notification-count">{unread}</span>
          )}
          <NavigationFeedback />
        </Link>
      ))}
      <form action={signOut}>
        <button className="text-link workspace-signout" title="Se déconnecter">
          <LogOut size={17} aria-hidden="true" />
          <span className="rail-label">Se déconnecter</span>
        </button>
      </form>
    </>
  );
}
