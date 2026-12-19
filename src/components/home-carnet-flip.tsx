"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  QrCode,
  ShieldCheck,
  Syringe,
} from "lucide-react";
import "./home-carnet-flip.css";

/*
 * "Comment ça marche" — the carnet itself, not a phone.
 * Steps scroll on the right; the sticky booklet on the left flips
 * one page per step. The booklet is decorative: the step text
 * carries the real content for assistive technology.
 */

const steps = [
  {
    number: "01",
    title: "Le carnet de votre enfant",
    text: "Un seul carnet, qui suit votre enfant chez chaque médecin et chaque infirmier. Plus de pages perdues, plus d'informations éparpillées.",
  },
  {
    number: "02",
    title: "Les vaccinations, à jour",
    text: "Chaque dose est notée avec sa date. Vous voyez ce qui est fait et ce qui arrive, sans deviner.",
  },
  {
    number: "03",
    title: "La croissance, en un coup d'œil",
    text: "Poids et taille sont notés à chaque visite. La courbe montre comment votre enfant grandit, visite après visite.",
  },
  {
    number: "04",
    title: "Les rendez-vous, sans oubli",
    text: "Le prochain rendez-vous est écrit dans le carnet. Le soignant voit son agenda, vous voyez votre date.",
  },
  {
    number: "05",
    title: "Vous décidez qui le voit",
    text: "Un QR temporaire ouvre le carnet au professionnel que vous choisissez. Vous pouvez fermer l'accès quand vous voulez.",
  },
];

function CoverPage() {
  return (
    <div className="carnet-page-face carnet-cover">
      <Image
        src="/brand/emblem-light.png"
        alt=""
        width={84}
        height={84}
        className="carnet-cover-emblem"
      />
      <p className="carnet-cover-brand">mon enfant</p>
      <p className="carnet-cover-sub">Le carnet qui grandit avec lui</p>
      <div className="carnet-cover-child">
        <span>Carnet de</span>
        <strong>Hind</strong>
        <small>Exemple fictif</small>
      </div>
    </div>
  );
}

function VaccinationPage() {
  const rows = [
    { label: "BCG", detail: "À la naissance", done: true },
    { label: "Pentavalent 1", detail: "2 mois", done: true },
    { label: "Pentavalent 2", detail: "3 mois", done: true },
    { label: "Pentavalent 3", detail: "4 mois", done: false },
  ];
  return (
    <div className="carnet-page-face">
      <PageHead icon={<Syringe aria-hidden="true" />} title="Vaccinations" />
      <ul className="carnet-rows">
        {rows.map((row) => (
          <li key={row.label} className={row.done ? "is-done" : "is-next"}>
            <span className="carnet-row-check">
              {row.done ? <Check aria-hidden="true" /> : null}
            </span>
            <span className="carnet-row-label">{row.label}</span>
            <span className="carnet-row-detail">{row.detail}</span>
          </li>
        ))}
      </ul>
      <p className="carnet-stamp">À jour</p>
      <PageFoot number="02" />
    </div>
  );
}

function GrowthPage() {
  return (
    <div className="carnet-page-face">
      <PageHead
        icon={<ChartNoAxesCombined aria-hidden="true" />}
        title="Croissance"
      />
      <svg
        className="carnet-chart"
        viewBox="0 0 300 170"
        role="img"
        aria-label="Courbe de croissance fictive"
      >
        {[30, 70, 110, 150].map((y) => (
          <line key={y} x1="16" x2="288" y1={y} y2={y} className="carnet-chart-grid" />
        ))}
        <polyline
          points="24,148 78,128 132,104 186,78 240,52 282,34"
          className="carnet-chart-line"
        />
        {[
          [24, 148],
          [78, 128],
          [132, 104],
          [186, 78],
          [240, 52],
          [282, 34],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="5" className="carnet-chart-dot" />
        ))}
      </svg>
      <ul className="carnet-rows carnet-rows-compact">
        <li>
          <span className="carnet-row-label">Poids</span>
          <span className="carnet-row-detail">7,4 kg</span>
        </li>
        <li>
          <span className="carnet-row-label">Taille</span>
          <span className="carnet-row-detail">68 cm</span>
        </li>
      </ul>
      <PageFoot number="03" />
    </div>
  );
}

function AppointmentPage() {
  const rows = [
    { label: "Consultation de suivi", detail: "Mar. 10 déc. · 09:00" },
    { label: "Vaccination", detail: "Mar. 10 déc. · 10:30" },
    { label: "Contrôle de croissance", detail: "Janv. · à confirmer" },
  ];
  return (
    <div className="carnet-page-face">
      <PageHead icon={<CalendarDays aria-hidden="true" />} title="Rendez-vous" />
      <ul className="carnet-rows carnet-rows-appointments">
        {rows.map((row) => (
          <li key={row.label}>
            <span className="carnet-row-label">{row.label}</span>
            <span className="carnet-row-detail">{row.detail}</span>
          </li>
        ))}
      </ul>
      <p className="carnet-note">Prochain rendez-vous écrit dans le carnet.</p>
      <PageFoot number="04" />
    </div>
  );
}

function SharingPage() {
  // Decorative pattern only — never a real, scannable code.
  const cells = Array.from({ length: 81 }, (_, index) => {
    const x = index % 9;
    const y = Math.floor(index / 9);
    const finder =
      (x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5);
    return finder || (x * 7 + y * 13) % 3 === 0;
  });
  return (
    <div className="carnet-page-face">
      <PageHead icon={<QrCode aria-hidden="true" />} title="Partage" />
      <div className="carnet-qr" aria-hidden="true">
        {cells.map((filled, index) => (
          <i key={index} className={filled ? "is-filled" : undefined} />
        ))}
      </div>
      <p className="carnet-share-line">
        <ShieldCheck aria-hidden="true" /> Accès temporaire, révocable à tout
        moment.
      </p>
      <PageFoot number="05" />
    </div>
  );
}

function PageHead({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <header className="carnet-page-head">
      <span className="carnet-page-icon">{icon}</span>
      <h3>{title}</h3>
      <small>Exemple fictif</small>
    </header>
  );
}

function PageFoot({ number }: { number: string }) {
  return (
    <footer className="carnet-page-foot">
      <span>mon enfant</span>
      <span>{number} / 05</span>
    </footer>
  );
}

const pages = [
  <CoverPage key="cover" />,
  <VaccinationPage key="vaccinations" />,
  <GrowthPage key="croissance" />,
  <AppointmentPage key="rendez-vous" />,
  <SharingPage key="partage" />,
];

export function HomeCarnetFlip() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    stepRefs.current.forEach((step) => {
      if (step) observer.observe(step);
    });
    return () => observer.disconnect();
  }, []);

  const goToStep = (index: number) => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    stepRefs.current[index]?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  return (
    <section
      className="carnet-section"
      id="comment-ca-marche"
      aria-labelledby="carnet-heading"
    >
      <div className="homepage-shell">
        <header className="carnet-heading">
          <p className="carnet-label">05 — Comment ça marche</p>
          <h2 id="carnet-heading">
            Un carnet. <span>Chaque page compte.</span>
          </h2>
          <p className="carnet-intro">
            Faites défiler : le carnet se feuillette comme celui en papier,
            sauf qu’il ne se perd pas.
          </p>
          <div className="carnet-start">
            <article className="carnet-start-card">
              <BookOpen aria-hidden="true" />
              <div>
                <strong>Le parent crée le dossier</strong>
                <p>Il autorise ensuite le médecin à le consulter.</p>
              </div>
            </article>
            <article className="carnet-start-card">
              <QrCode aria-hidden="true" />
              <div>
                <strong>Le médecin crée le dossier</strong>
                <p>Il le partage ensuite avec le parent.</p>
              </div>
            </article>
          </div>
          <p className="carnet-start-control">
            <ShieldCheck aria-hidden="true" />
            Dans les deux cas, le parent garde le contrôle de l’accès.
          </p>
        </header>

        <div className="carnet-layout">
          <div className="carnet-stage">
            <div className={`carnet-book${active > 0 ? " is-open" : ""}`} aria-hidden="true">
              <div className="carnet-book-back" />
              {pages.map((page, index) => {
                const flipped = index < active;
                return (
                  <div
                    key={index}
                    className={`carnet-page${flipped ? " is-flipped" : ""}${
                      index === active ? " is-active" : ""
                    }`}
                    style={{
                      zIndex: flipped ? index + 1 : pages.length + 2 - index,
                    }}
                  >
                    {page}
                    <div className="carnet-page-face carnet-page-back">
                      <BookOpen aria-hidden="true" />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="carnet-progress">
              <span className="carnet-progress-count">
                {steps[active].number} / 05
              </span>
              <div className="carnet-progress-dots">
                {steps.map((step, index) => (
                  <button
                    key={step.number}
                    type="button"
                    className={index === active ? "is-active" : undefined}
                    aria-label={`Aller à l'étape ${step.number} : ${step.title}`}
                    aria-current={index === active ? "step" : undefined}
                    onClick={() => goToStep(index)}
                  />
                ))}
              </div>
            </div>
          </div>

          <ol className="carnet-steps">
            {steps.map((step, index) => (
              <li
                key={step.number}
                ref={(element) => {
                  stepRefs.current[index] = element;
                }}
                data-index={index}
                className={`carnet-step${index === active ? " is-active" : ""}`}
              >
                <p className="carnet-step-number">{step.number}</p>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
