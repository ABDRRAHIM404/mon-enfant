import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal-page";
import "../legal.css";

export const metadata: Metadata = {
  title: "Conditions d’utilisation · Mon Enfant",
  description:
    "Les règles d’utilisation de Mon Enfant, le carnet de santé numérique de votre enfant : comptes, partage par QR, responsabilités et droit applicable.",
};

export default function Conditions() {
  return (
    <LegalPage
      kicker="Informations légales · 01"
      title="Conditions"
      accent="d’utilisation."
      intro="Les règles simples qui encadrent l’utilisation de Mon Enfant par les parents et les soignants."
    >
      <LegalSection number="01" heading="Objet">
        <p>
          Mon Enfant est un carnet de santé numérique de l’enfant. Il permet
          aux parents de consulter le suivi de santé de leur enfant
          (consultations, vaccinations, croissance, rendez-vous) et aux
          soignants vérifiés d’y enregistrer ce suivi. Mon Enfant ne remplace
          ni le carnet papier officiel, ni l’avis d’un professionnel de
          santé, ni les services d’urgence.
        </p>
      </LegalSection>
      <LegalSection number="02" heading="Comptes">
        <p>
          L’inscription parent est réservée aux personnes majeures ayant
          l’autorité parentale ou la garde légale de l’enfant. L’inscription
          soignant est réservée aux professionnels de santé exerçant
          légalement au Maroc ; elle n’est active qu’après vérification des
          justificatifs par [À COMPLÉTER]. Chaque utilisateur est responsable
          de la confidentialité de son mot de passe et des actions faites
          depuis son compte.
        </p>
      </LegalSection>
      <LegalSection number="03" heading="Exactitude">
        <p>
          Le soignant est seul responsable du contenu médical qu’il saisit.
          Le parent s’engage à fournir des informations exactes sur l’enfant
          et à signaler toute erreur via la fonction « Demande de
          correction ». Les dates de vaccination affichées sont indicatives
          et doivent être confirmées par le soignant.
        </p>
      </LegalSection>
      <LegalSection number="04" heading="Partage">
        <p>
          Le parent peut autoriser un soignant à accéder au carnet,
          notamment par code QR à usage unique et à durée limitée. Il peut
          révoquer cet accès à tout moment. Il est interdit de partager ses
          identifiants ou un code QR avec une personne non autorisée.
        </p>
      </LegalSection>
      <LegalSection number="05" heading="Usages interdits">
        <p>
          Sont interdits : l’accès au dossier d’un enfant sans autorisation,
          l’usurpation d’identité (parent ou soignant), la saisie de fausses
          informations médicales, toute tentative de contournement de la
          sécurité, et l’extraction massive de données.
        </p>
      </LegalSection>
      <LegalSection number="06" heading="Disponibilité">
        <p>
          Le service est fourni « en l’état », sans garantie de disponibilité
          continue. [À COMPLÉTER] peut interrompre le service pour maintenance
          et s’efforce d’en informer les utilisateurs. En cas d’urgence
          médicale, contactez directement les services d’urgence ou votre
          soignant — n’utilisez pas Mon Enfant.
        </p>
      </LegalSection>
      <LegalSection number="07" heading="Responsabilité">
        <p>
          [À COMPLÉTER] n’est pas responsable des décisions médicales prises
          sur la base des informations saisies par les soignants, ni des
          erreurs de saisie. Sa responsabilité, si elle est engagée, est
          limitée dans les conditions prévues par la loi marocaine.
        </p>
      </LegalSection>
      <LegalSection number="08" heading="Suspension et fermeture">
        <p>
          [À COMPLÉTER] peut suspendre ou fermer un compte en cas de
          violation des présentes conditions, de justificatifs invalides ou
          de risque pour la sécurité des enfants, après information de
          l’utilisateur sauf urgence.
        </p>
      </LegalSection>
      <LegalSection number="09" heading="Modification">
        <p>
          Les conditions peuvent évoluer ; la version en vigueur est celle
          publiée sur le site, avec sa date. Toute modification importante
          sera signalée dans l’application ou par e-mail.
        </p>
      </LegalSection>
      <LegalSection number="10" heading="Droit applicable">
        <p>
          Droit marocain. En cas de litige, les parties cherchent d’abord une
          solution amiable ; à défaut, les tribunaux de [À COMPLÉTER] sont
          compétents.
        </p>
        <p>
          Voir aussi la{" "}
          <Link href="/confidentialite">politique de confidentialité</Link> et
          les <Link href="/mentions-legales">mentions légales</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
