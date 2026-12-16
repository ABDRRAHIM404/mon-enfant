import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  LockKeyhole,
  Mail,
  MapPin,
  MessageCircle,
  QrCode,
  ShieldCheck,
  Stethoscope,
  Syringe,
} from "lucide-react";
import { PublicHeader } from "@/components/public-header";
import { LEGAL_PAGES } from "@/components/legal-links";
import { HomeFeatureAnimation } from "@/components/home-feature-animation";
import { HomeCarnetFlip } from "@/components/home-carnet-flip";
import "./homepage.css";

export const metadata: Metadata = {
  title: "Mon Enfant · Le carnet de santé de votre enfant",
  description:
    "Mon Enfant est un logiciel de suivi pour les familles et leurs professionnels de santé. Retrouvez les vaccinations, les mesures de croissance et les rendez-vous dans le carnet numérique.",
};

const clinicianLogin = "/login?audience=clinician";
const contactEmail = "abdorrahimbounga1@gmail.com";

const founders = [
  {
    name: "Abdorrahim Bounga",
    role: "Cofondateur · Développeur",
    bio: "Abdorrahim conçoit et développe Mon Enfant. Il traduit les besoins des familles et des soignants en parcours simples, de la création du compte à la consultation du carnet.",
    whatsapp: "https://wa.me/212657143579",
    phone: "06 57 14 35 79",
  },
  {
    name: "Aimran",
    role: "Cofondateur · Infirmier",
    bio: "Aimran apporte le regard du soin au projet. Son expérience d’infirmier guide la manière de présenter les informations utiles aux familles et de faire une place au suivi entre deux visites.",
    whatsapp: "https://wa.me/212659181349",
    phone: "06 59 18 13 49",
  },
];

const questions = [
  {
    question: "Qui peut utiliser Mon Enfant ?",
    answer:
      "Les parents et les professionnels de santé qui suivent l’enfant. Chaque personne voit seulement les carnets auxquels elle a accès.",
  },
  {
    question: "Comment un parent accède-t-il au carnet ?",
    answer:
      "Le parent crée son compte, puis il est relié au carnet de son enfant. Il consulte les vaccinations, la croissance et les rendez-vous enregistrés par les soignants.",
  },
  {
    question: "Comment un soignant est-il vérifié ?",
    answer:
      "Le soignant envoie ses informations professionnelles. Un administrateur les vérifie avant d’ouvrir l’accès aux carnets. Un compte non vérifié ne voit pas les dossiers des enfants.",
  },
  {
    question: "Qui décide qui voit le carnet ?",
    answer:
      "Le parent. Il peut ouvrir un partage temporaire par QR pour un professionnel identifié, et le fermer à tout moment depuis l’onglet « Partage ».",
  },
  {
    question: "C’est déjà en service ?",
    answer:
      "Mon Enfant est en bêta de test, avec des données de santé fictives uniquement. Pour essayer ou poser une question, écrivez-nous — les contacts sont juste en dessous.",
  },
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
              Vaccinations, croissance et rendez-vous de votre enfant, réunis
              dans un seul carnet — chez chaque médecin, chaque infirmier, sans
              pages perdues.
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

        <HomeCarnetFlip />

        {/* 02 — Fonctionnalités */}
        <section
          className="homepage-section home-feature-section"
          id="fonctionnalites"
          aria-labelledby="feature-heading"
        >
          <div className="homepage-shell">
            <header className="homepage-section-heading">
              <p className="homepage-kicker">02 — Fonctionnalités</p>
              <h2 id="feature-heading">
                Deux espaces. <span>Un seul carnet.</span>
              </h2>
              <p>
                Les soignants renseignent le carnet pendant les soins. Les
                parents le consultent quand ils veulent.
              </p>
            </header>
            <div className="home-demo-audiences">
              <section
                className="home-demo-audience"
                aria-labelledby="demos-parent"
              >
                <figure className="home-demo-photo">
                  <Image
                    src="/brand/home-vaccination.webp"
                    alt="Un enfant vacciné, tenu par sa maman"
                    width={1200}
                    height={800}
                    sizes="(max-width: 860px) 92vw, 46vw"
                  />
                </figure>
                <div className="home-demo-audience-copy">
                  <p className="home-demo-tag">
                    <BookOpen aria-hidden="true" /> Pour les parents
                  </p>
                  <h3 id="demos-parent">Espace parent</h3>
                  <p>
                    Consultez les vaccinations, la courbe de croissance et les
                    rendez-vous de votre enfant, sans chercher le carnet papier.
                  </p>
                  <Link href="/login" className="home-demo-entry">
                    Accéder à l’espace parent{" "}
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </div>
                <div className="home-feature-panels">
                  <HomeFeatureAnimation
                    name="vaccinations"
                    description="Consulter les vaccinations de mon enfant"
                  />
                  <HomeFeatureAnimation
                    name="croissance"
                    description="Suivre sa courbe de croissance"
                  />
                </div>
              </section>
              <section
                className="home-demo-audience home-demo-audience-clinical"
                aria-labelledby="demos-clinician"
              >
                <figure className="home-demo-photo">
                  <Image
                    src="/brand/home-clinician.webp"
                    alt="Une soignante montre le carnet à un père et son fils"
                    width={1200}
                    height={800}
                    sizes="(max-width: 860px) 92vw, 46vw"
                  />
                </figure>
                <div className="home-demo-audience-copy">
                  <p className="home-demo-tag">
                    <Stethoscope aria-hidden="true" /> Pour les soignants
                  </p>
                  <h3 id="demos-clinician">Espace soignant</h3>
                  <p>
                    Médecins et infirmiers vérifiés organisent leur agenda et
                    renseignent les carnets auxquels ils ont accès.
                  </p>
                  <Link href={clinicianLogin} className="home-demo-entry">
                    Accéder à l’espace soignant{" "}
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </div>
                <div className="home-feature-panels">
                  <HomeFeatureAnimation
                    name="agenda"
                    description="Consulter l’agenda du cabinet"
                  />
                  <HomeFeatureAnimation
                    name="saisie-vaccination"
                    description="Documenter une vaccination"
                  />
                </div>
              </section>
            </div>
          </div>
        </section>

        {/* 03 — Confidentialité */}
        <section
          className="homepage-section homepage-privacy"
          id="securite"
          aria-labelledby="privacy-title"
        >
          <div className="homepage-shell homepage-privacy-layout">
            <div>
              <header className="homepage-section-heading">
                <p className="homepage-kicker">03 — Confidentialité</p>
                <h2 id="privacy-title">
                  Vous décidez <span>qui voit le carnet.</span>
                </h2>
                <p>
                  Un parent autorisé ouvre un partage temporaire pour un
                  professionnel identifié, et le révoque quand il veut. Personne
                  d’autre ne voit le dossier.
                </p>
              </header>
              <ul className="homepage-privacy-list">
                <li>
                  <LockKeyhole aria-hidden="true" />
                  <span>
                    <strong>Invitation vérifiée</strong>
                    Le soignant est identifié avant tout accès.
                  </span>
                </li>
                <li>
                  <QrCode aria-hidden="true" />
                  <span>
                    <strong>QR temporaire</strong>
                    L’accès dure le temps que vous choisissez.
                  </span>
                </li>
                <li>
                  <ShieldCheck aria-hidden="true" />
                  <span>
                    <strong>Partages révocables</strong>
                    Fermez l’accès depuis « Partage &amp; accès », à tout
                    moment.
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

        {/* 04 — Les fondateurs */}
        <section
          className="homepage-shell homepage-section homepage-founders"
          id="fondateurs"
          aria-labelledby="founders-title"
        >
          <div className="homepage-founder-copy">
            <header className="homepage-section-heading">
              <p className="homepage-kicker">04 — Les fondateurs</p>
              <h2 id="founders-title">
                Deux métiers, <span>des racines à Belfaa.</span>
              </h2>
              <p>
                Originaires de Belfaa, dans la province de Chtouka-Aït Baha,
                nous réunissons le développement et le soin autour d’une même
                idée : aider les familles à retrouver les informations utiles au
                suivi de leur enfant.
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

        {/* 05 — Questions */}
        <section
          className="homepage-section homepage-faq"
          id="questions"
          aria-labelledby="faq-title"
        >
          <div className="homepage-shell homepage-faq-layout">
            <header className="homepage-section-heading">
              <p className="homepage-kicker">05 — Questions</p>
              <h2 id="faq-title">
                Avant de <span>commencer.</span>
              </h2>
              <p>Les réponses simples, sans petit texte caché.</p>
            </header>
            <div className="homepage-faq-list">
              {questions.map(({ question, answer }) => (
                <details key={question} className="homepage-faq-item">
                  <summary>
                    {question}
                    <ChevronDown aria-hidden="true" />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 06 — Contact */}
        <section
          className="homepage-section homepage-contact"
          id="aide"
          aria-labelledby="contact-title"
        >
          <div className="homepage-shell homepage-contact-layout">
            <header className="homepage-section-heading">
              <p className="homepage-kicker">06 — Contact</p>
              <h2 id="contact-title">
                Parlons de <span>Mon Enfant.</span>
              </h2>
              <p>
                Une question sur le carnet, un retour d’expérience ou une idée
                de collaboration ? Écrivez-nous.
              </p>
              <p className="homepage-contact-help">
                Pour protéger votre enfant, évitez d’envoyer des informations
                médicales par e-mail ou WhatsApp.
              </p>
            </header>
            <address className="homepage-contact-links">
              {founders.map(({ name, whatsapp, phone }) => (
                <a
                  key={name}
                  href={whatsapp}
                >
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
      <footer className="homepage-shell homepage-footer">
        <div>
          <strong>mon enfant</strong>
          <p>Bêta de test · Données de santé fictives uniquement</p>
        </div>
        <nav aria-label="Liens utiles">
          <a href="#comment-ca-marche">Comment ça marche</a>
          <a href="#securite">Confidentialité et partage</a>
          <a href="#questions">Questions</a>
          <a href="#aide">Contact</a>
          <Link href="/forgot-password">Retrouver l’accès à mon compte</Link>
          <Link href={clinicianLogin}>
            Espace soignant <ArrowUpRight aria-hidden="true" />
          </Link>
          {LEGAL_PAGES.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
      </footer>
    </div>
  );
}
