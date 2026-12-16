import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal-page";
import "../legal.css";

export const metadata: Metadata = {
  title: "Politique de confidentialité · Mon Enfant",
  description:
    "Quelles données Mon Enfant traite, pourquoi, qui peut les voir, où elles sont hébergées et vos droits selon la loi 09-08.",
};

export default function Confidentialite() {
  return (
    <LegalPage
      kicker="Informations légales · 02"
      title="Politique de"
      accent="confidentialité."
      intro="Quelles données nous traitons, pourquoi, qui peut les voir — et les droits que vous gardez sur le carnet de votre enfant."
    >
      <LegalSection number="01" heading="Responsable du traitement">
        <p>
          [À COMPLÉTER], [À COMPLÉTER], [À COMPLÉTER], Maroc. Contact données
          personnelles : [À COMPLÉTER]. Numéro de déclaration CNDP : [À
          COMPLÉTER].
        </p>
      </LegalSection>
      <LegalSection number="02" heading="Quelles données ?">
        <p>
          Compte parent (nom, e-mail, téléphone optionnel) ; compte soignant
          (nom, e-mail, numéro professionnel, justificatif de qualification)
          ; dossier de l’enfant (nom, date de naissance, sexe, consultations,
          prescriptions, allergies/risques, mesures de croissance,
          vaccinations, rendez-vous) ; autorisations d’accès et partages QR ;
          journaux de sécurité (qui a accédé à quoi, quand). Aucune donnée
          n’est vendue. Aucun traceur publicitaire ni outil d’analyse tiers
          n’est utilisé ; seuls les cookies nécessaires à la connexion sont
          déposés.
        </p>
      </LegalSection>
      <LegalSection number="03" heading="Pourquoi ?">
        <p>
          Tenir le carnet de santé de l’enfant et le rendre accessible aux
          parents et aux soignants qu’ils autorisent ; vérifier la qualité
          des soignants ; gérer les rendez-vous et notifications ; assurer la
          sécurité et la traçabilité des accès ; répondre aux demandes de
          correction.
        </p>
      </LegalSection>
      <LegalSection number="04" heading="Base légale">
        <p>
          Le consentement du parent (titulaire de l’autorité parentale) pour
          la création du dossier de l’enfant et chaque partage ;
          l’exécution du service pour le compte ; l’intérêt légitime et les
          obligations de sécurité pour les journaux d’accès. Le parent peut
          retirer son consentement à tout moment (révocation des accès,
          demande de suppression) sans affecter les soins déjà enregistrés
          par le soignant dans son propre registre.
        </p>
      </LegalSection>
      <LegalSection number="05" heading="Qui voit les données ?">
        <p>
          Le(s) parent(s) lié(s) à l’enfant ; les soignants expressément
          autorisés (accès révocable, QR à durée limitée) ; le personnel de
          [À COMPLÉTER] uniquement pour la vérification des soignants et le
          support, sans accès de routine aux dossiers enfants. Aucune
          transmission à des tiers à des fins commerciales.
        </p>
      </LegalSection>
      <LegalSection number="06" heading="Hébergement et transfert hors Maroc">
        <p>
          Les données sont hébergées chez Supabase (région Paris, France) et
          le site chez Vercel ; les e-mails transactionnels, s’ils sont
          activés, passent par Resend. Ce transfert hors du Maroc est déclaré
          à la CNDP conformément à la loi 09-08.
        </p>
      </LegalSection>
      <LegalSection number="07" heading="Durée de conservation">
        <p>
          Dossier enfant : pendant l’utilisation du service, puis [À
          COMPLÉTER]. Justificatifs soignants : [À COMPLÉTER]. Journaux de
          sécurité : [À COMPLÉTER]. Brouillons et invitations expirées :
          purge régulière.
        </p>
      </LegalSection>
      <LegalSection number="08" heading="Sécurité">
        <p>
          Chiffrement en transit (HTTPS), contrôle d’accès par rôle et par
          autorisation (RLS), journalisation des accès, justificatifs stockés
          dans un espace privé non public, codes QR à usage unique et
          expiration courte.
        </p>
      </LegalSection>
      <LegalSection number="09" heading="Vos droits (loi 09-08)">
        <p>
          Vous disposez d’un droit d’accès, de rectification et
          d’opposition, et pouvez demander la suppression de vos données dans
          les limites des obligations légales de conservation du dossier
          médical. Dans l’application : consultation et export du carnet,
          demande de correction, révocation des accès, et demande de
          suppression de votre compte depuis votre page « Mon compte »,
          traitée manuellement sous 30 jours. Pour toute autre demande : [À
          COMPLÉTER] ; réponse sous 30 jours. Vous pouvez aussi saisir la
          CNDP (Commission Nationale de contrôle de la protection des Données
          à caractère Personnel).
        </p>
      </LegalSection>
      <LegalSection number="10" heading="Enfants">
        <p>
          Le dossier est créé et contrôlé par le parent. À la majorité de
          l’enfant, [À COMPLÉTER].
        </p>
        <p>
          Voir aussi les{" "}
          <Link href="/conditions">conditions d’utilisation</Link> et les{" "}
          <Link href="/mentions-legales">mentions légales</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
