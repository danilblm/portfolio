export enum SkillNames {
  JS = "js",
  TS = "ts",
  HTML = "html",
  CSS = "css",
  REACT = "react",
  TAILWIND = "tailwind",
  NODEJS = "nodejs",
  EXPRESS = "express",
  JAVA = "java",
  SPRING = "spring",
  PYTHON = "python",
  FASTAPI = "fastapi",
  POSTGRES = "postgres",
  MONGODB = "mongodb",
  MYSQL = "mysql",
  GIT = "git",
  GITHUB = "github",
  DOCKER = "docker",
  MAVEN = "maven",
}
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
};
export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JS]: {
    id: 1,
    name: "js",
    label: "JavaScript",
    shortDescription: "Le langage du web, partout, tout le temps.",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  [SkillNames.TS]: {
    id: 2,
    name: "ts",
    label: "TypeScript",
    shortDescription: "JavaScript avec un typage robuste.",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  [SkillNames.HTML]: {
    id: 3,
    name: "html",
    label: "HTML",
    shortDescription: "La structure de toute page web.",
    color: "#e34c26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  [SkillNames.CSS]: {
    id: 4,
    name: "css",
    label: "CSS",
    shortDescription: "Style, responsive et animations.",
    color: "#563d7c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  [SkillNames.REACT]: {
    id: 5,
    name: "react",
    label: "React",
    shortDescription: "Interfaces composables et réactives.",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  [SkillNames.TAILWIND]: {
    id: 6,
    name: "tailwind",
    label: "Tailwind",
    shortDescription: "Utility-first CSS pour itérer vite.",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
  },
  [SkillNames.NODEJS]: {
    id: 7,
    name: "nodejs",
    label: "Node.js",
    shortDescription: "Mon runtime back-end principal.",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  [SkillNames.EXPRESS]: {
    id: 8,
    name: "express",
    label: "Express",
    shortDescription: "Framework Node pour APIs REST.",
    color: "#fff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  [SkillNames.JAVA]: {
    id: 9,
    name: "java",
    label: "Java",
    shortDescription: "Back-end robuste et typé.",
    color: "#f89820",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  [SkillNames.SPRING]: {
    id: 10,
    name: "spring",
    label: "Spring Boot",
    shortDescription: "APIs Java production-ready.",
    color: "#6db33f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
  },
  [SkillNames.PYTHON]: {
    id: 11,
    name: "python",
    label: "Python",
    shortDescription: "Polyvalent : scripts, data, IA.",
    color: "#3776ab",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  [SkillNames.FASTAPI]: {
    id: 12,
    name: "fastapi",
    label: "FastAPI",
    shortDescription: "APIs Python rapides et typées.",
    color: "#009688",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  },
  [SkillNames.POSTGRES]: {
    id: 13,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription: "SQL puissant et fiable.",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  [SkillNames.MONGODB]: {
    id: 14,
    name: "mongodb",
    label: "MongoDB",
    shortDescription: "Base NoSQL document-oriented.",
    color: "#4db33d",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  [SkillNames.MYSQL]: {
    id: 15,
    name: "mysql",
    label: "MySQL",
    shortDescription: "Le SGBD relationnel classique.",
    color: "#00758f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  [SkillNames.GIT]: {
    id: 16,
    name: "git",
    label: "Git",
    shortDescription: "Versioning au quotidien.",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  [SkillNames.GITHUB]: {
    id: 17,
    name: "github",
    label: "GitHub",
    shortDescription: "Hébergement & CI/CD.",
    color: "#000000",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  [SkillNames.DOCKER]: {
    id: 18,
    name: "docker",
    label: "Docker",
    shortDescription: "Containerisation et Docker Compose.",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  [SkillNames.MAVEN]: {
    id: 19,
    name: "maven",
    label: "Maven",
    shortDescription: "Build & dépendances Java.",
    color: "#c71a36",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/maven/maven-original.svg",
  },
};

export type Experience = {
  id: number;
  startDate: string;
  endDate: string;
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    startDate: "Mai 2025",
    endDate: "Août 2025",
    title: "Développeur Front-end — Freelance",
    company: "LAR Castellum — Application de gestion hôtelière",
    description: [
      "Développé l'interface React complète d'une application de gestion hôtelière, livrée et utilisée en production.",
      "Réalisé : tableau de bord (taux d'occupation, CA, satisfaction), gestion des chambres, réservation multi-étapes, comptabilité, suppléments et utilisateurs.",
      "Intégré l'API REST côté Node.js / Express en collaboration avec le développeur back-end.",
    ],
    skills: [
      SkillNames.REACT,
      SkillNames.JS,
      SkillNames.HTML,
      SkillNames.CSS,
      SkillNames.NODEJS,
      SkillNames.EXPRESS,
    ],
  },
  {
    id: 2,
    startDate: "Janv. 2025",
    endDate: "Mars 2025",
    title: "Développeur Back-end & Front-end — Freelance",
    company: "Amtech / M-TECH — Gestion boutique PC & téléphonie",
    description: [
      "Conçu l'API REST (Node.js / Express) et le schéma PostgreSQL d'une application de gestion commerciale utilisée quotidiennement par le client.",
      "Implémenté : catalogue produits, gestion du stock, caisse, facturation, achats fournisseurs, inventaire avec scan code-barres.",
      "Développé également une partie du front-end React (catalogue, fiches produits, génération de tickets).",
    ],
    skills: [
      SkillNames.NODEJS,
      SkillNames.EXPRESS,
      SkillNames.POSTGRES,
      SkillNames.REACT,
      SkillNames.JS,
      SkillNames.GIT,
    ],
  },
  {
    id: 3,
    startDate: "2024",
    endDate: "6 mois",
    title: "Stagiaire Développeur Full Stack",
    company: "Sonatrach — Application de gestion des agents (service médical)",
    description: [
      "Développé l'application interne de gestion des agents (dossiers médicaux, planification de rendez-vous, suivi administratif), utilisée en production.",
      "Pris en charge la majorité du développement applicatif (API REST + interface React) au sein d'une équipe de 3.",
      "Les deux autres membres ont géré la modélisation de la base et la présentation.",
    ],
    skills: [
      SkillNames.NODEJS,
      SkillNames.EXPRESS,
      SkillNames.REACT,
      SkillNames.MONGODB,
      SkillNames.GIT,
    ],
  },
];

export const themeDisclaimers = {
  light: [
    "Attention : le light mode émet une luminosité quasi-stellaire !",
    "Prudence : light mode activé. À ne pas reproduire à la maison.",
    "Seuls les pros tiennent autant de blancheur. Lunettes de soleil recommandées !",
    "Tiens-toi prêt : le light mode va tout illuminer plus que ton avenir.",
    "Activation du light mode... Tu es vraiment sûr·e que tes yeux sont prêts ?",
  ],
  dark: [
    "Light mode ? Je commençais à m'inquiéter... bienvenue du bon côté !",
    "Passage en dark mode... C'était comment, la vie là-bas dans la lumière ?",
    "Dark mode activé ! Merci du fond du cœur — et du fond de mes rétines.",
    "Bienvenue dans l'ombre. La lumière, c'était surcoté de toute façon.",
    "Dark mode ON ! Enfin quelqu'un avec du goût.",
  ],
};
