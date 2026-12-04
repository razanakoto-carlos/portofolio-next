import ProjectCard, { type Project } from "./ProjectCard";

import devlinks from "../assets/devlinks.jpg";
import nexboard from "../assets/moveCard.png";
import expense from "../assets/expense.jpg";
import instat from "../assets/instat2.jpg";
import meteo from "../assets/meteo-1.jpg";
import wordle from "../assets/guess.jpg";
import conge from "../assets/conge.jpg";

// Ordre : projets les plus représentatifs d'abord
export const projects: Project[] = [
  {
    title: "DevLinks Hub",
    tag: "Projet personnel",
    date: "2026",
    description:
      "Annuaire de développeurs : chaque développeur crée un profil public pour présenter ses compétences, ses projets et ses liens. Connexion OAuth Google et GitHub avec Better Auth, annuaire paginé avec recherche et filtres par compétence, upload d'avatar via Cloudinary. Déployé sur Vercel.",
    techs: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Better Auth", "Tailwind CSS", "Cloudinary"],
    image: devlinks,
    placeholder: "🔗",
    link: "https://github.com/razanakoto-carlos/devlinks",
    liveLink: "https://devlinks-hub.vercel.app",
  },
  {
    title: "Nexboard",
    tag: "Projet personnel",
    date: "2026",
    description:
      "Application Kanban full-stack inspirée de Trello : boards multiples avec rôles owner / member et drag & drop avec dnd-kit. Authentification JWT en cookies httpOnly, état géré avec Zustand et TanStack Query (mises à jour optimistes). Backend en couches (routes → controllers → services) avec Prisma et PostgreSQL.",
    techs: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL", "Zustand", "TanStack Query", "dnd-kit"],
    image: nexboard,
    placeholder: "📋",
    link: "https://github.com/razanakoto-carlos/nexboard",
    liveLink: null,
  },
  {
    title: "Expense Tracker",
    tag: "Projet personnel",
    date: "2026",
    description:
      "Application full-stack de gestion des dépenses : authentification JWT, dashboard mensuel et statistiques par catégorie. Backend en couches (routes → controllers) avec Prisma et PostgreSQL, conteneurisé avec Docker.",
    techs: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL", "Docker"],
    image: expense,
    placeholder: "💸",
    link: "https://github.com/razanakoto-carlos/expense-tracker-app",
    liveLink: null,
  },
  {
    title: "API REST E-commerce",
    tag: "Projet personnel",
    date: "2025",
    description:
      "API REST d'e-commerce avec authentification JWT et Google OAuth, contrôle d'accès par rôles (client, vendeur, admin) et endpoints catalogue (recherche, filtres, pagination), panier et upload d'images. Architecture en couches, accompagnée d'une vitrine React.",
    techs: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Google OAuth", "React"],
    image: null,
    placeholder: "🛒",
    link: "https://github.com/razanakoto-carlos/ecommerce-rest-api",
    liveLink: null,
  },
  {
    title: "Realtime Chat App",
    tag: "Projet personnel",
    date: "2025",
    description:
      "Application de chat full-stack en temps réel : conversations privées et groupes, messagerie instantanée via Socket.IO, indicateur « en train d'écrire » et accusés de lecture. Authentification JWT (vérifiée aussi au handshake Socket.IO), mots de passe hashés avec bcrypt et photos de profil hébergées sur Cloudinary.",
    techs: ["React", "TypeScript", "Socket.IO", "Express", "MongoDB", "Zustand", "TanStack Query", "Cloudinary"],
    image: null,
    placeholder: "💬",
    link: "https://github.com/razanakoto-carlos/realtime-chat-app",
    liveLink: null,
  },
  {
    title: "Gestion de Projets — INSTAT",
    tag: "Stage — INSTAT Madagascar",
    date: "Déc. 2024 – Mars 2025",
    description:
      "Application de gestion de projets réalisée en stage à l'Institut National de la Statistique : gestion des rôles, circuit de validation progressive et génération de rapports.",
    techs: ["Laravel", "PHP", "Tailwind CSS", "MySQL"],
    image: instat,
    placeholder: "📊",
    link: "https://github.com/razanakoto-carlos/gestionProjet",
    liveLink: null,
  },
  {
    title: "Weather App — Météo",
    tag: "Application web",
    date: "2025",
    description:
      "Application météo en TypeScript consommant l'API OpenWeather avec fetch() natif : conditions en temps réel et prévisions sur 5 jours avec icônes dynamiques, interface responsive.",
    techs: ["TypeScript", "HTML5", "CSS3", "OpenWeather API"],
    image: meteo,
    placeholder: "🌤️",
    link: "https://github.com/razanakoto-carlos/weather-app-typescript",
    liveLink: null,
  },
  {
    title: "Wordle",
    tag: "Projet personnel",
    date: "2026",
    description:
      "Jeu de devinettes de mots inspiré de Wordle : grille 6×5 avec retour coloré (vert, jaune, gris), détection victoire/défaite et design responsive mobile, tablette et desktop.",
    techs: ["React", "Tailwind CSS"],
    image: wordle,
    placeholder: "🟩",
    link: "https://github.com/razanakoto-carlos/wordle-clone",
    liveLink: null,
  },
  {
    title: "Gestion de Congé",
    tag: "Projet académique",
    date: "2024",
    description:
      "Application web de gestion des demandes de congés en PHP natif, architecture MVC et Bootstrap. Workflow complet : demande → validation → notification.",
    techs: ["PHP", "MVC", "MySQL", "Bootstrap"],
    image: conge,
    placeholder: "🏖️",
    link: "https://github.com/razanakoto-carlos/G_Conge_MVC_PHP",
    liveLink: null,
  },
];

export default function Work() {
  return (
    <section
      id="projets"
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <p className="font-mono text-emerald-400 light:text-emerald-700 text-xs tracking-widest mb-2">
        {"// ce que j'ai construit"}
      </p>
      <h2 className="text-2xl font-bold text-white border-b border-white/10 light:text-slate-900 light:border-slate-200 pb-4 mb-10">
        Mes Projets
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
