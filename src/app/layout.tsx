import type { Metadata } from "next";
import "./globals.css";
import "./design-tokens.css";
import "./site-design.css";
import "./workspaces-2027.css";
import { Suspense } from "react";
import { ParentMobileNav } from "@/components/parent-mobile-nav";
import { SkipLink, SKIP_LINK_SCRIPT } from "@/components/skip-link";
export const metadata: Metadata = {
  metadataBase: new URL("https://mon-enfant.vercel.app"),
  title: "Mon Enfant · Le carnet de votre enfant",
  description:
    "Prototype du carnet de santé numérique de l’enfant — données fictives.",
  openGraph: {
    title: "Mon Enfant · Le carnet de votre enfant",
    description:
      "Prototype du carnet de santé numérique de l’enfant — données fictives.",
    url: "/",
    siteName: "Mon Enfant",
    locale: "fr_FR",
    type: "website",
  },
  robots: { index: true, follow: true },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" data-theme="light">
      <body>
        {/* Plain inline script, not next/script: beforeInteractive is
            queued through the Next runtime and still races hydration.
            This runs during HTML parsing, before any Tab/Enter. */}
        <script dangerouslySetInnerHTML={{ __html: SKIP_LINK_SCRIPT }} />
        <SkipLink />
        {children}
        <Suspense fallback={null}>
          <ParentMobileNav />
        </Suspense>
      </body>
    </html>
  );
}
