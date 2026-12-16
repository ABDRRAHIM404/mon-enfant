import type { ReactNode } from "react";
import { PublicHeader } from "./public-header";
import { LegalLinks } from "./legal-links";

/** Version date shown on every legal page; keep in step with
 * CONSENT_TEXT_VERSION in src/lib/consent.ts. */
export const LEGAL_VERSION_LABEL = "Version du 16 décembre 2026";

/**
 * Frame for the public legal pages: flat public header (no homepage pill),
 * editorial hero band, numbered sections, legal footer.
 */
export function LegalPage({
  kicker,
  title,
  accent,
  intro,
  children,
}: {
  kicker: string;
  title: string;
  accent: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="public-site legal-site">
      <PublicHeader />
      <main>
        <section className="legal-hero">
          <div className="legal-shell">
            <p className="legal-kicker">{kicker}</p>
            <h1 id="main-content" tabIndex={-1}>
              {title} <span>{accent}</span>
            </h1>
            <p className="legal-intro">{intro}</p>
            <p className="legal-version">{LEGAL_VERSION_LABEL}</p>
          </div>
        </section>
        <article className="legal-shell legal-article">{children}</article>
      </main>
      <footer className="legal-shell legal-footer">
        <div>
          <strong>mon enfant</strong>
          <p>{LEGAL_VERSION_LABEL}</p>
        </div>
        <LegalLinks className="legal-footer-links" />
      </footer>
    </div>
  );
}

export function LegalSection({
  number,
  heading,
  children,
}: {
  number: string;
  heading: string;
  children: ReactNode;
}) {
  return (
    <section className="legal-section">
      <p className="legal-section-number" aria-hidden="true">
        {number}
      </p>
      <div>
        <h2>{heading}</h2>
        {children}
      </div>
    </section>
  );
}
