import Link from "next/link";

/** The three public legal pages, linked from the homepage footer, the auth
 * pages and both account pages. */
export const LEGAL_PAGES = [
  { href: "/conditions", label: "Conditions d’utilisation" },
  { href: "/confidentialite", label: "Confidentialité" },
  { href: "/mentions-legales", label: "Mentions légales" },
] as const;

export function LegalLinks({ className }: { className?: string }) {
  return (
    <nav className={className} aria-label="Informations légales">
      {LEGAL_PAGES.map(({ href, label }) => (
        <Link key={href} href={href}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
