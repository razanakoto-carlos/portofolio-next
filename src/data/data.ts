export interface Experience {
  title: string;
  company: string;
  dates: string;
  bullets: string[];
  current: boolean;
  /** Distinction affichée en badge (ex. un classement) */
  highlight?: string;
}

const experiences: Experience[] = [
  {
    title: "Tech Lead — Irooa",
    company: "Orange Summer Challenge 2026",
    dates: "6 juil. – 13 nov. 2026",
    highlight: "🏆 2e place",
    bullets: [
      "Programme d'innovation de l'Orange Digital Center : notre équipe s'est classée 2e avec Irooa, marketplace agricole B2B reliant producteurs et entreprises acheteuses.",
      "Responsable technique, principalement sur le backend : architecture, conception et développement des fonctionnalités, choix techniques.",
      "Contribution au frontend (React, TypeScript, Tailwind CSS) selon les besoins, notamment pour l'intégration de l'API REST.",
      "Déploiement et mise en production ; organisation du travail Git en branches et pull requests.",
    ],
    current: false,
  },
  {
    title: "Stagiaire Développeur Web",
    company: "INSTAT Madagascar",
    dates: "Déc. 2024 – Mars 2025",
    bullets: [
      "Développement d'une application de gestion de projets avec Laravel et Tailwind CSS.",
      "Mise en place de la gestion des rôles, d'un circuit de validation progressive et de la génération de rapports.",
      "Collaboration avec l'équipe technique de l'Institut National de la Statistique.",
    ],
    current: false,
  },
];

const education: Experience[] = [
  {
    title: "Master II en Génie Logiciel (en cours)",
    company: "IS-INFO, Ampasamadinika",
    dates: "2020 – Présent",
    bullets: [
      "Institut Supérieur d'Informatique : Licence en Informatique de gestion obtenue avec la mention Très Bien, puis Master II en Génie Logiciel.",
    ],
    current: true,
  },
  {
    title: "Baccalauréat en Électronique",
    company: "Lycée Technique et Professionnel Alarobia",
    dates: "2019 – 2020",
    bullets: [],
    current: false,
  },
];

export function getExperiences(): Experience[] {
  return experiences;
}

export function getEducation(): Experience[] {
  return education;
}
