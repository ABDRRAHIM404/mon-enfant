import Link from "next/link";
import { DashboardHeading } from "@/components/dashboard/heading";
import { HomeFeatureAnimation } from "@/components/home-feature-animation";
import "./beta-guide.css";

type Step = {
  id: string;
  title: string;
  steps: string[];
  href: string;
  action: string;
  demo?: string;
};

const parent: Step[] = [
  {
    id: "ajouter",
    title: "Ajouter mon enfant",
    steps: [
      "Dans Ajouter un enfant, écrivez son prénom, son nom et sa date de naissance.",
      "Cochez l’autorisation, puis montrez le QR au médecin. Il créera le carnet et vérifiera votre accès.",
    ],
    href: "/parent/add-child",
    action: "Ajouter un enfant",
    demo: "guide-invitation",
  },
  {
    id: "invitation",
    title: "Relier un carnet existant",
    steps: [
      "Ouvrez Relier un carnet et collez l’invitation remise par le soignant.",
      "Après vérification par le professionnel, le carnet apparaît dans Mes enfants.",
    ],
    href: "/parent/invitation",
    action: "Relier un carnet",
  },
  {
    id: "vue-ensemble",
    title: "Voir l’essentiel du carnet",
    steps: [
      "Dans Mes enfants, ouvrez le carnet. La Vue d’ensemble montre les vaccins à vérifier, le prochain rendez-vous et les dernières mesures.",
      "Les onglets Consultations, Vaccinations, Croissance et Rendez-vous donnent le détail.",
    ],
    href: "/parent/children",
    action: "Ouvrir Mes enfants",
  },
  {
    id: "vaccinations",
    title: "Suivre les vaccinations",
    steps: [
      "Ouvrez le carnet, puis l’onglet Vaccinations.",
      "Vous voyez les doses documentées et les dates de routine. Une dose absente ici ne prouve pas un vaccin manqué : demandez au soignant.",
    ],
    href: "/parent/children",
    action: "Ouvrir Mes enfants",
    demo: "vaccinations",
  },
  {
    id: "croissance",
    title: "Lire la croissance",
    steps: [
      "Ouvrez le carnet, puis l’onglet Croissance.",
      "Les dernières mesures, les courbes et le tableau complet sont sur la même page.",
    ],
    href: "/parent/children",
    action: "Ouvrir Mes enfants",
    demo: "croissance",
  },
  {
    id: "rendez-vous",
    title: "Retrouver un rendez-vous",
    steps: [
      "Ouvrez le carnet, puis l’onglet Rendez-vous.",
      "Pour confirmer ou déplacer un rendez-vous, contactez le cabinet.",
    ],
    href: "/parent/children",
    action: "Ouvrir Mes enfants",
  },
  {
    id: "partage",
    title: "Partager le carnet par QR",
    steps: [
      "Ouvrez le carnet, puis l’onglet Partage. Choisissez les informations à montrer.",
      "Confirmez votre consentement et présentez le QR au soignant. Le code sert une seule fois et expire en cinq minutes au plus.",
      "Vous pouvez révoquer un partage à tout moment depuis la même page.",
    ],
    href: "/parent/children",
    action: "Ouvrir Mes enfants",
    demo: "guide-parent-qr",
  },
  {
    id: "resume",
    title: "Imprimer le résumé",
    steps: [
      "Ouvrez le carnet, puis l’onglet Résumé.",
      "Imprimez la page ou téléchargez l’historique complet si votre accès l’autorise.",
    ],
    href: "/parent/children",
    action: "Ouvrir Mes enfants",
  },
  {
    id: "demandes",
    title: "Demander une correction",
    steps: [
      "Sous un soin du carnet, cliquez sur Demander une correction.",
      "Expliquez simplement ce qui semble faux. Suivez la réponse dans Mes demandes.",
    ],
    href: "/parent/requests",
    action: "Voir mes demandes",
  },
  {
    id: "compte",
    title: "Notifications et compte",
    steps: [
      "Les notifications vous préviennent des nouvelles informations du carnet.",
      "Dans Mon compte, gérez votre nom, votre mot de passe et votre connexion.",
    ],
    href: "/parent/account",
    action: "Ouvrir mon compte",
  },
];

const clinician: Step[] = [
  {
    id: "patients",
    title: "Trouver ou inscrire un enfant",
    steps: [
      "Recherchez dans Enfants par nom ou numéro de registre.",
      "Ouvrez un dossier autorisé, ou utilisez Ajouter un enfant pour inscrire un dossier dans votre périmètre.",
    ],
    href: "/patients",
    action: "Ouvrir le registre",
  },
  {
    id: "consultation",
    title: "Documenter une consultation",
    steps: [
      "Depuis Enfants, ouvrez un dossier autorisé puis Consultations.",
      "Saisissez le motif, la date et la source, puis enregistrez si votre compte dispose de l’autorisation.",
    ],
    href: "/patients?open=consultations",
    action: "Ouvrir les consultations",
    demo: "guide-consultation",
  },
  {
    id: "dose",
    title: "Enregistrer une vaccination",
    steps: [
      "Ouvrez le dossier de l’enfant, puis l’onglet Vaccinations.",
      "Renseignez la dose et sa provenance. Les repères calculés sont à vérifier contre votre registre.",
    ],
    href: "/patients?open=vaccinations",
    action: "Ouvrir les vaccinations",
    demo: "saisie-vaccination",
  },
  {
    id: "agenda",
    title: "Ouvrir l’agenda et planifier",
    steps: [
      "Choisissez une date dans Rendez-vous pour afficher les créneaux.",
      "Avec l’autorisation, utilisez Planifier un rendez-vous. Vérifiez le dossier, le lieu et l’horaire avant la confirmation.",
    ],
    href: "/appointments",
    action: "Ouvrir le calendrier",
    demo: "agenda",
  },
  {
    id: "mesures",
    title: "Enregistrer et vérifier les mesures",
    steps: [
      "Ouvrez le dossier de l’enfant, puis l’onglet Croissance.",
      "Avec l’autorisation, enregistrez la date et les valeurs mesurées, puis consultez la courbe.",
    ],
    href: "/patients?open=growth",
    action: "Ouvrir la croissance",
    demo: "croissance",
  },
  {
    id: "qr",
    title: "Scanner le QR d’un parent",
    steps: [
      "Connectez-vous avec votre compte soignant vérifié. Cliquez sur Scanner un QR partagé, puis sur Scanner avec la caméra.",
      "Autorisez la caméra et cadrez le QR. Vous pouvez aussi importer une image du QR ou coller le lien.",
      "Cliquez sur Ouvrir le partage. Le contenu est limité aux informations choisies par le parent et à la durée du partage.",
    ],
    href: "/share",
    action: "Ouvrir le scanner",
    demo: "guide-clinician-qr",
  },
  {
    id: "autorisations",
    title: "Vérifier mes autorisations",
    steps: [
      "Dans Mon compte soignant, vérifiez le statut du compte et ouvrez Mes autorisations.",
      "Si une action de saisie est indisponible, vérifiez l’autorisation associée avant de demander son examen.",
    ],
    href: "/account/clinical-permissions",
    action: "Voir mes autorisations",
  },
];

const provisional: Step[] = [
  {
    id: "provisoire",
    title: "Travailler avec un dossier provisoire",
    steps: [
      "Dans Enfants, ouvrez un de vos dossiers privés ou inscrivez un enfant fictif.",
      "Depuis le dossier, choisissez Consultations, Vaccinations, Croissance ou Rendez-vous selon l’information à saisir.",
      "Le dossier reste dans votre espace provisoire. L’examen du compte et l’accès à des dossiers partagés suivent des démarches distinctes.",
    ],
    href: "/provisional/children",
    action: "Ouvrir mes dossiers privés",
    demo: "guide-consultation",
  },
  {
    id: "compte",
    title: "Suivre la vérification de mon compte",
    steps: [
      "Ouvrez Mon compte soignant et consultez l’état de votre demande.",
      "Suivez le parcours de vérification proposé depuis votre compte.",
    ],
    href: "/account",
    action: "Ouvrir mon compte soignant",
  },
];

const guides = { parent, clinician, provisional };

const reportUrl = "/#aide";

export function BetaGuide({ audience }: { audience: keyof typeof guides }) {
  const sections = guides[audience];
  return (
    <div className="beta-guide">
      <DashboardHeading
        title={audience === "parent" ? "Guide parent" : "Guide soignant"}
        description="Suivez les étapes et les exemples animés pour prendre en main votre espace."
        section="guide"
        clinician={audience !== "parent"}
      />
      <nav className="beta-guide-index" aria-label="Sommaire du guide">
        {sections.map(({ id, title }) => (
          <a key={id} href={`#${id}`}>
            {title}
          </a>
        ))}
      </nav>
      {sections.map(({ id, title, steps, href, action, demo }) => (
        <section className="panel beta-guide-section" id={id} key={id}>
          <div>
            <h2>{title}</h2>
            <ol>
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <Link className="button secondary" href={href}>
              {action}
            </Link>
          </div>
          {demo && <HomeFeatureAnimation name={demo} description={title} />}
        </section>
      ))}
      <section className="panel" id="signaler-un-bug">
        <h2>Signaler un bug pendant la bêta</h2>
        <p>
          Utilisez des données fictives. Dans votre signalement, indiquez
          l’appareil, le navigateur, la page, les étapes et le résultat attendu.
        </p>
        <p>
          Avant d’ajouter une capture, masquez les informations de santé, les
          adresses e-mail et les QR.
        </p>
        <a className="button secondary" href={reportUrl}>
          Signaler un bug
        </a>
      </section>
    </div>
  );
}
