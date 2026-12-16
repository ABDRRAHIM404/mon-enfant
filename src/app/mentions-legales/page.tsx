import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal-page";
import "../legal.css";

export const metadata: Metadata = {
  title: "Mentions légales · Mon Enfant",
  description:
    "Éditeur, hébergement et déclaration CNDP de Mon Enfant, le carnet de santé numérique de votre enfant.",
};

export default function MentionsLegales() {
  return (
    <LegalPage
      kicker="Informations légales · 03"
      title="Mentions"
      accent="légales."
      intro="Qui édite Mon Enfant, qui héberge le site et les données, et comment nous contacter."
    >
      <LegalSection number="01" heading="Éditeur">
        <dl>
          <div>
            <dt>Éditeur</dt>
            <dd>[À COMPLÉTER]</dd>
          </div>
          <div>
            <dt>Forme juridique</dt>
            <dd>[À COMPLÉTER]</dd>
          </div>
          <div>
            <dt>Capital</dt>
            <dd>[À COMPLÉTER]</dd>
          </div>
          <div>
            <dt>Adresse</dt>
            <dd>[À COMPLÉTER], [À COMPLÉTER], Maroc</dd>
          </div>
          <div>
            <dt>RC</dt>
            <dd>[À COMPLÉTER]</dd>
          </div>
          <div>
            <dt>ICE</dt>
            <dd>[À COMPLÉTER]</dd>
          </div>
          <div>
            <dt>IF</dt>
            <dd>[À COMPLÉTER]</dd>
          </div>
          <div>
            <dt>Directeur de la publication</dt>
            <dd>[À COMPLÉTER]</dd>
          </div>
          <div>
            <dt>Contact</dt>
            <dd>[À COMPLÉTER]</dd>
          </div>
        </dl>
      </LegalSection>
      <LegalSection number="02" heading="Hébergement">
        <dl>
          <div>
            <dt>Hébergement du site</dt>
            <dd>Vercel Inc., [À COMPLÉTER]</dd>
          </div>
          <div>
            <dt>Hébergement des données</dt>
            <dd>Supabase, [À COMPLÉTER], région Paris (France)</dd>
          </div>
        </dl>
      </LegalSection>
      <LegalSection number="03" heading="Données personnelles">
        <dl>
          <div>
            <dt>Déclaration CNDP n°</dt>
            <dd>[À COMPLÉTER]</dd>
          </div>
        </dl>
        <p>
          Le traitement de vos données est décrit dans la{" "}
          <Link href="/confidentialite">politique de confidentialité</Link>.
          L’utilisation du service est encadrée par les{" "}
          <Link href="/conditions">conditions d’utilisation</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
