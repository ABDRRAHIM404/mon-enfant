import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BellRing,
  BookOpen,
  CalendarCheck2,
  CalendarDays,
  CalendarX2,
  Check,
  ClipboardList,
  Fingerprint,
  History,
  LockKeyhole,
  Mail,
  MapPin,
  MessageCircle,
  NotebookTabs,
  PencilLine,
  Printer,
  QrCode,
  ShieldCheck,
  Stethoscope,
  Syringe,
  TrendingUp,
  Users,
} from "lucide-react";
import { PublicHeader } from "@/components/public-header";
import { LEGAL_PAGES } from "@/components/legal-links";
import { HomeFeatureAnimation } from "@/components/home-feature-animation";
import { HomeCarnetFlip } from "@/components/home-carnet-flip";
import "./homepage.css";

export const metadata: Metadata = {
  title: "Mon Enfant · Le carnet de santé de votre enfant",
  description:
    "Mon Enfant est le carnet de santé numérique de l’enfant au Maroc : vaccinations, croissance, consultations et rendez-vous réunis dans un seul carnet, pour les parents et les soignants.",
};

const clinicianLogin = "/login?audience=clinician";
const contactEmail = "abdorrahimbounga1@gmail.com";

const founders = [
  {
    name: "Abdorrahim Bounga",
    role: "Cofondateur · Développeur",
    bio: "Il conçoit et développe Mon Enfant, des parcours parents aux outils des soignants.",
    whatsapp: "https://wa.me/212657143579",
    phone: "06 57 14 35 79",
  },
  {
    name: "Aimran",
    role: "Cofondateur · Infirmier",
    bio: "Il apporte le regard du soin : ce qui aide vraiment, entre deux visites.",
    whatsapp: "https://wa.me/212659181349",
    phone: "06 59 18 13 49",
  },
];

const problems = [
  {
    icon: NotebookTabs,
    title: "Le carnet papier se perd",
    text: "Oublié à la maison, abîmé, illisible… et tout l’historique de l’enfant disparaît avec lui.",
  },
  {
    icon: Users,
    title: "Chaque médecin, son registre",
    text: "Le pédiatre, le centre de santé, l’infirmier : chacun garde ses notes de son côté. Personne ne voit tout le parcours.",
  },
  {
    icon: CalendarX2,
    title: "Les dates de vaccination s’oublient",
    text: "Les parents doivent retenir chaque dose et chaque date. Une date manquée, et le retard commence.",
  },
  {
    icon: ClipboardList,
    title: "La journée du médecin est imprévisible",
    text: "Le soignant ne sait pas combien de patients viendront aujourd’hui, ni pour quel soin. Difficile d’organiser la journée.",
  },
];

const solutions = [
  {
    icon: Fingerprint,
    title: "Un seul carnet, un identifiant unique",
    text: "Chaque enfant a un identifiant unique. Son carnet le suit chez chaque médecin et chaque infirmier autorisé.",
  },
  {
    icon: BellRing,
    title: "Des notifications avant les rendez-vous",
    text: "Quand un rendez-vous ou une vaccination approche, le parent reçoit une notification dans l’application. Plus de date oubliée.",
  },
  {
    icon: CalendarCheck2,
    title: "Les dates calculées automatiquement",
    text: "Mon Enfant calcule les prochaines dates de vaccination et de rendez-vous. Le médecin peut ensuite les modifier selon l’enfant.",
  },
  {
    icon: ClipboardList,
    title: "L’agenda du jour, sans surprise",
    text: "Les parents confirment leur venue dans l’application — ou annulent, ou reportent. Le médecin voit dès le matin combien de patients sont attendus aujourd’hui, les créneaux libres, et reçoit une notification à chaque confirmation, annulation ou report.",
  },
];

const parentFeatures = [
  "Prochaine vaccination et doses à vérifier, en un coup d’œil",
  "Courbe de croissance : poids, taille, périmètre crânien",
  "Rendez-vous à venir et notifications dans l’application",
  "Historique des consultations et des prescriptions",
  "Partage QR temporaire, révocable à tout moment",
  "Résumé du carnet imprimable pour l’école ou un voyage",
];

const clinicianFeatures = [
  "Registre de patients, chaque enfant retrouvé par son identifiant",
  "Agenda du jour : patients confirmés, nombre attendu et créneaux libres",
  "Notification dès qu’un parent confirme, annule ou reporte",
  "Consultations et prescriptions documentées dans le carnet",
  "Vaccinations selon le calendrier national (PNI), dates ajustables",
  "Suivi de croissance avec courbes et dernières mesures",
  "Accès temporaire autorisé par le parent, jamais permanent",
];

/* Decorative pattern only — never a real, scannable code. */
const qrCells = Array.from({ length: 81 }, (_, index) => {
  const x = index % 9;
  const y = Math.floor(index / 9);
  const finder = (x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5);
  return finder || (x * 7 + y * 13) % 3 === 0;
});

export default function Home() {
  return (
    <div className="public-site homepage">
      <PublicHeader />
      <main>
        {/* Hero */}
        <section
          className="homepage-shell homepage-hero"
          aria-labelledby="main-content"
        >
          <div className="homepage-hero-copy">
            <p className="homepage-kicker">Carnet de santé numérique · Maroc</p>
            <h1 id="main-content" tabIndex={-1}>
              Son carnet de santé, <span>en ligne.</span>
            </h1>
            <p className="homepage-intro">
              Le carnet papier se perd, les dates s’oublient, chaque médecin
              garde son registre. Mon Enfant réunit vaccinations, croissance,
              consultations et rendez-vous dans un seul carnet numérique.
            </p>
            <div className="homepage-actions">
              <Link href="/login" className="button primary">
                <BookOpen aria-hidden="true" /> Espace parent
              </Link>
              <Link href={clinicianLogin} className="button secondary">
                <Stethoscope aria-hidden="true" /> Espace soignant
              </Link>
            </div>
            <p className="homepage-hero-note">
              Vaccinations · Croissance · Rendez-vous · Partage QR
            </p>
          </div>
          <figure className="homepage-hero-visual">
            <Image
              src="/brand/home-parent.webp"
              alt="Une maman et sa fille regardent le carnet sur un téléphone"
              width={1200}
              height={800}
              sizes="(max-width: 860px) 92vw, 46vw"
              priority
            />
            <figcaption className="homepage-hero-card homepage-hero-card-vaccine">
              <span className="homepage-hero-card-icon">
                <Syringe aria-hidden="true" />
              </span>
              <span>
                <strong>Vaccinations à jour</strong>
                <small>Prochaine dose : 4 mois</small>
              </span>
              <Check aria-hidden="true" className="homepage-hero-card-check" />
            </figcaption>
            <figcaption className="homepage-hero-card homepage-hero-card-visit">
              <span className="homepage-hero-card-icon">
                <CalendarDays aria-hidden="true" />
              </span>
              <span>
                <strong>Prochain rendez-vous</strong>
                <small>Mar. 10 déc. · 09:00</small>
              </span>
            </figcaption>
          </figure>
        </section>

        {/* 01 — Le problème */}
        <section
          className="homepage-section home-problem-section"
          id="probleme"
          aria-labelledby="problem-heading"
        >
          <div className="homepage-shell">
            <header className="homepage-section-heading">
              <p className="homepage-kicker">01 — Le problème</p>
              <h2 id="problem-heading">
                Le papier ne suit <span>plus l’enfant.</span>
              </h2>
              <p>
                Aujourd’hui, le suivi de santé de l’enfant repose sur un carnet
                papier et des registres séparés. Quatre problèmes, tous les
                jours, pour les parents comme pour les soignants.
              </p>
            </header>
            <div className="home-problem-grid">
              {problems.map(({ icon: Icon, title, text }, index) => (
                <article className="home-problem-card" key={title}>
                  <p className="home-problem-number">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <span className="home-problem-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 02 — La solution */}
        <section
          className="homepage-section home-solution-section"
          id="solution"
          aria-labelledby="solution-heading"
        >
          <div className="homepage-shell home-solution-layout">
            <div>
              <header className="homepage-section-heading">
                <p className="homepage-kicker">02 — La solution</p>
                <h2 id="solution-heading">
                  Un carnet qui <span>rappelle et calcule.</span>
                </h2>
                <p>
                  Mon Enfant remplace le papier par un carnet numérique partagé
                  entre les parents et les soignants autorisés.
                </p>
              </header>
              <ul className="home-solution-list">
                {solutions.map(({ icon: Icon, title, text }) => (
                  <li key={title}>
                    <span className="home-solution-icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <span>
                      <strong>{title}</strong>
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <figure
              className="home-solution-visual"
              aria-label="Exemple fictif : notification et date calculée"
            >
              <div className="home-phone">
                <p className="home-phone-brand">mon enfant</p>
                <div className="home-phone-notif">
                  <BellRing aria-hidden="true" />
                  <span>
                    <strong>Vaccination bientôt</strong>
                    <small>Prochaine dose dans 3 jours</small>
                  </span>
                </div>
                <div className="home-phone-date">
                  <p>Date calculée automatiquement</p>
                  <strong>4 mois · Pentavalent 3</strong>
                  <small>
                    <PencilLine aria-hidden="true" /> Le médecin peut la
                    modifier
                  </small>
                </div>
                <div className="home-phone-agenda">
                  <p>Aujourd’hui au cabinet</p>
                  <span>
                    <strong>09:00</strong> Vaccination
                  </span>
                  <span>
                    <strong>09:30</strong> Consultation
                  </span>
                  <span>
                    <strong>10:00</strong> Croissance
                  </span>
                </div>
              </div>
              <figcaption>Exemple fictif</figcaption>
            </figure>
          </div>
        </section>

        {/* 03 — Pour les parents */}
        <section
          className="homepage-section home-feature-section"
          id="parents"
          aria-labelledby="parents-heading"
        >
          <div className="homepage-shell">
            <header className="homepage-section-heading">
              <p className="homepage-kicker">03 — Pour les parents</p>
              <h2 id="parents-heading">
                Tout le carnet, <span>dans la poche.</span>
              </h2>
              <p>
                Le parent suit la santé de son enfant sans chercher le carnet
                papier, et décide qui peut le voir.
              </p>
            </header>
            <div className="home-audience-layout">
              <figure className="home-audience-photo">
                <Image
                  src="/brand/home-vaccination.webp"
                  alt="Un enfant vacciné, tenu par sa maman"
                  width={1200}
                  height={800}
                  sizes="(max-width: 860px) 92vw, 46vw"
                />
              </figure>
              <div>
                <ul className="home-check-list">
                  {parentFeatures.map((feature) => (
                    <li key={feature}>
                      <Check aria-hidden="true" /> {feature}
                    </li>
                  ))}
                </ul>
                <Link href="/login" className="home-demo-entry">
                  Accéder à l’espace parent <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="home-feature-panels home-feature-panels-wide">
              <HomeFeatureAnimation
                name="vaccinations"
                description="Consulter les vaccinations de mon enfant"
              />
              <HomeFeatureAnimation
                name="croissance"
                description="Suivre sa courbe de croissance"
              />
              <HomeFeatureAnimation
                name="guide-parent-qr"
                description="Partager le carnet par QR temporaire"
              />
            </div>
          </div>
        </section>

        {/* 04 — Pour les soignants */}
        <section
          className="homepage-section home-clinician-section"
          id="soignants"
          aria-labelledby="clinicians-heading"
        >
          <div className="homepage-shell">
            <header className="homepage-section-heading">
              <p className="homepage-kicker">04 — Pour les soignants</p>
              <h2 id="clinicians-heading">
                La journée, <span>visible d’avance.</span>
              </h2>
              <p>
                Médecins et infirmiers vérifiés voient qui vient aujourd’hui,
                retrouvent chaque enfant et documentent les soins dans son
                carnet.
              </p>
            </header>
            <div className="home-audience-layout home-audience-layout-reverse">
              <div>
                <ul className="home-check-list home-check-list-dark">
                  {clinicianFeatures.map((feature) => (
                    <li key={feature}>
                      <Check aria-hidden="true" /> {feature}
                    </li>
                  ))}
                </ul>
                <Link href={clinicianLogin} className="home-demo-entry">
                  Accéder à l’espace soignant{" "}
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
              <figure className="home-audience-photo">
                <Image
                  src="/brand/home-clinician.webp"
                  alt="Une soignante montre le carnet à un père et son fils"
                  width={1200}
                  height={800}
                  sizes="(max-width: 860px) 92vw, 46vw"
                />
              </figure>
            </div>
            <figure
              className="home-agenda-card"
              aria-label="Exemple fictif de l’agenda du jour du soignant"
            >
              <header>
                <div>
                  <p>Aujourd’hui au cabinet</p>
                  <strong>12 patients attendus</strong>
                </div>
                <span className="home-agenda-badge">
                  <BellRing aria-hidden="true" /> Confirmation reçue
                </span>
              </header>
              <ul>
                <li>
                  <time>09:00</time> Vaccination
                  <span className="home-agenda-state is-confirmed">
                    Confirmé
                  </span>
                </li>
                <li>
                  <time>09:30</time> Consultation
                  <span className="home-agenda-state is-confirmed">
                    Confirmé
                  </span>
                </li>
                <li>
                  <time>10:00</time> Créneau libre
                  <span className="home-agenda-state is-free">Libre</span>
                </li>
                <li>
                  <time>10:30</time> Croissance
                  <span className="home-agenda-state is-moved">Reporté</span>
                </li>
              </ul>
              <figcaption>
                Exemple fictif — le médecin est notifié dès qu’un parent
                confirme, annule ou reporte.
              </figcaption>
            </figure>
            <div className="home-feature-panels home-feature-panels-wide">
              <HomeFeatureAnimation
                name="agenda"
                description="Voir l’agenda et les patients du jour"
              />
              <HomeFeatureAnimation
                name="saisie-vaccination"
                description="Documenter une vaccination"
              />
              <HomeFeatureAnimation
                name="guide-consultation"
                description="Enregistrer une consultation"
              />
            </div>
          </div>
        </section>

        {/* 05 — Comment ça marche (flipping carnet) */}
        <HomeCarnetFlip />

        {/* 06 — Sécurité */}
        <section
          className="homepage-section homepage-privacy"
          id="securite"
          aria-labelledby="privacy-title"
        >
          <div className="homepage-shell homepage-privacy-layout">
            <div>
              <header className="homepage-section-heading">
                <p className="homepage-kicker">06 — Sécurité</p>
                <h2 id="privacy-title">
                  Vous décidez <span>qui voit le carnet.</span>
                </h2>
                <p>
                  Les données de santé d’un enfant sont sensibles. Mon Enfant
                  est construit pour que seuls les parents et les soignants
                  qu’ils autorisent y accèdent.
                </p>
              </header>
              <ul className="homepage-privacy-list">
                <li>
                  <LockKeyhole aria-hidden="true" />
                  <span>
                    <strong>Autorisation du parent</strong>
                    Aucun soignant ne voit un carnet sans l’autorisation d’un
                    parent. Les soignants sont vérifiés avant tout accès.
                  </span>
                </li>
                <li>
                  <QrCode aria-hidden="true" />
                  <span>
                    <strong>QR à usage unique, 5 minutes</strong>
                    Le partage par QR ne peut être scanné qu’une seule fois,
                    dans les cinq minutes.
                  </span>
                </li>
                <li>
                  <ShieldCheck aria-hidden="true" />
                  <span>
                    <strong>Accès limité et révocable</strong>
                    L’accès du soignant est limité dans le temps. Le parent le
                    ferme à tout moment depuis « Partage ».
                  </span>
                </li>
                <li>
                  <History aria-hidden="true" />
                  <span>
                    <strong>Journal d’audit</strong>
                    Chaque accès et chaque modification sont tracés. Les
                    corrections s’ajoutent, rien n’est effacé en silence.
                  </span>
                </li>
              </ul>
            </div>
            <figure className="homepage-privacy-visual" aria-hidden="true">
              <div className="homepage-privacy-qr">
                {qrCells.map((filled, index) => (
                  <i key={index} className={filled ? "is-filled" : undefined} />
                ))}
              </div>
              <figcaption>
                <ShieldCheck aria-hidden="true" /> Partage temporaire ·
                révocable
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 07 — Fondateurs + contact */}
        <section
          className="homepage-shell homepage-section homepage-founders"
          id="fondateurs"
          aria-labelledby="founders-title"
        >
          <div className="homepage-founder-copy">
            <header className="homepage-section-heading">
              <p className="homepage-kicker">07 — Les fondateurs</p>
              <h2 id="founders-title">
                Deux métiers, <span>des racines à Belfaa.</span>
              </h2>
              <p>
                Originaires de Belfaa, dans la province de Chtouka-Aït Baha,
                nous réunissons le développement et le soin autour d’une même
                idée : le carnet de l’enfant doit le suivre partout.
              </p>
            </header>
            <div className="homepage-founder-bios">
              {founders.map(({ name, role, bio }) => (
                <article className="homepage-founder" key={name}>
                  <p className="homepage-founder-role">{role}</p>
                  <h3>{name}</h3>
                  <p>{bio}</p>
                </article>
              ))}
            </div>
          </div>
          <figure className="homepage-founder-visual">
            <Image
              src="/brand/fondateurs-mon-enfant.webp"
              alt="Les deux cofondateurs de Mon Enfant, côte à côte dans un couloir"
              width={1122}
              height={1402}
              sizes="(max-width: 860px) 92vw, 39vw"
            />
            <figcaption>
              <MapPin aria-hidden="true" /> Belfaa · Chtouka-Aït Baha, Maroc
            </figcaption>
          </figure>
        </section>

        <section
          className="homepage-section homepage-contact"
          id="aide"
          aria-labelledby="contact-title"
        >
          <div className="homepage-shell homepage-contact-layout">
            <header className="homepage-section-heading">
              <p className="homepage-kicker">Contact</p>
              <h2 id="contact-title">
                Parlons de <span>Mon Enfant.</span>
              </h2>
              <p>
                Une question, un retour d’expérience ou une idée de
                collaboration ? Écrivez-nous.
              </p>
              <p className="homepage-contact-help">
                <TrendingUp aria-hidden="true" /> Pour protéger votre enfant,
                évitez d’envoyer des informations médicales par e-mail ou
                WhatsApp. <Printer aria-hidden="true" /> Le résumé imprimable se
                génère dans l’application.
              </p>
            </header>
            <address className="homepage-contact-links">
              {founders.map(({ name, whatsapp, phone }) => (
                <a key={name} href={whatsapp}>
                  <MessageCircle aria-hidden="true" />
                  <span>
                    <strong>{name}</strong>
                    <span>WhatsApp · {phone}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
              <a href={`mailto:${contactEmail}`}>
                <Mail aria-hidden="true" />
                <span>
                  <strong>Nous écrire par e-mail</strong>
                  <span>{contactEmail}</span>
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </address>
          </div>
        </section>
      </main>
      <footer className="homepage-footer">
        <div className="homepage-shell homepage-footer-main">
          <div className="homepage-footer-brand">
            <Link href="/" className="homepage-footer-logo">
              <Image
                src="/brand/emblem-light.png"
                width={40}
                height={40}
                alt=""
              />
              <span>mon enfant</span>
            </Link>
            <p>
              Le carnet qui grandit avec lui. Vaccinations, croissance,
              consultations et rendez-vous, réunis dans un seul carnet.
            </p>
          </div>
          <nav className="homepage-footer-col" aria-label="Produit">
            <h3>Produit</h3>
            <a href="#probleme">Le problème</a>
            <a href="#solution">La solution</a>
            <a href="#parents">Parents</a>
            <a href="#soignants">Soignants</a>
            <a href="#comment-ca-marche">Comment ça marche</a>
            <a href="#securite">Sécurité</a>
          </nav>
          <nav className="homepage-footer-col" aria-label="Compte">
            <h3>Compte</h3>
            <Link href="/login">Se connecter</Link>
            <Link href="/signup">Créer un compte parent</Link>
            <Link href="/signup?audience=clinician">
              Créer un compte soignant
            </Link>
            <Link href={clinicianLogin}>Espace soignant</Link>
            <Link href="/forgot-password">Mot de passe oublié</Link>
          </nav>
          <nav
            className="homepage-footer-col"
            aria-label="Informations légales"
          >
            <h3>Légal</h3>
            {LEGAL_PAGES.map(({ href, label }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="homepage-footer-col">
            <h3>Contact</h3>
            <a href="#aide">Nous contacter</a>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            <span>Belfaa · Chtouka-Aït Baha, Maroc</span>
          </div>
        </div>
        <div className="homepage-footer-bottom">
          <div className="homepage-shell homepage-footer-bottom-inner">
            <p>
              © 2026 Mon Enfant · Bêta de test · Données de santé fictives
              uniquement
            </p>
            <nav aria-label="Liens légaux">
              {LEGAL_PAGES.map(({ href, label }) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
