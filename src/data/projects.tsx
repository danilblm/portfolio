import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiDocker,
  SiExpress,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiSpring,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Voir le site
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            GitHub
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
const PROJECT_SKILLS = {
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  express: {
    title: "Express",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  react: {
    title: "React",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  tailwind: {
    title: "Tailwind",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  java: {
    title: "Java",
    bg: "black",
    fg: "white",
    icon: <FaJava />,
  },
  spring: {
    title: "Spring Boot",
    bg: "black",
    fg: "white",
    icon: <SiSpring />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  mongo: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
  mysql: {
    title: "MySQL",
    bg: "black",
    fg: "white",
    icon: <SiMysql />,
  },
  docker: {
    title: "Docker",
    bg: "black",
    fg: "white",
    icon: <SiDocker />,
  },
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live?: string;
};
const projects: Project[] = [
  {
    id: "lar-castellum",
    category: "Gestion hôtelière",
    title: "LAR Castellum",
    src: "/assets/projects-screenshots/the-booking-desk/landing.png",
    screenshots: [],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.express],
    },
    live: "",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl">
            Application complète de gestion hôtelière, livrée et utilisée en
            production par le client.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Mission</TypographyH3>
          <p className="font-mono mb-2">
            Développement de l&apos;interface React complète : tableau de bord
            avec statistiques (taux d&apos;occupation, chiffre d&apos;affaires,
            satisfaction), gestion des chambres, écran de réservation
            multi-étapes, comptabilité, gestion des suppléments et des
            utilisateurs.
          </p>
          <TypographyH3 className="my-4 mt-8">Intégration API</TypographyH3>
          <p className="font-mono mb-2">
            Intégration de l&apos;API REST côté Node.js / Express en
            collaboration avec le développeur back-end pour synchroniser
            l&apos;ensemble des données métier.
          </p>
          <TypographyH3 className="my-4 mt-8">Stack</TypographyH3>
          <p className="font-mono mb-2">
            React, JavaScript, HTML/CSS, REST API.
          </p>
          <p className="font-mono mb-2 mt-4 text-muted-foreground">
            Période : Mai — Août 2025 (4 mois, mission freelance).
          </p>
        </div>
      );
    },
  },
  {
    id: "amtech",
    category: "Gestion commerciale",
    title: "Amtech / M-TECH",
    src: "/assets/projects-screenshots/couponluxury/landing.png",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.js],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.express,
        PROJECT_SKILLS.postgres,
      ],
    },
    live: "",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl">
            API REST et application de gestion d&apos;une boutique de PC et
            téléphonie, utilisée quotidiennement par le client.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Back-end principal</TypographyH3>
          <p className="font-mono mb-2">
            Conception de l&apos;API REST en Node.js / Express et du schéma
            PostgreSQL pour une application de gestion commerciale complète.
          </p>
          <TypographyH3 className="my-4 mt-8">Modules livrés</TypographyH3>
          <ul className="list-disc ml-6 font-mono space-y-1">
            <li>Catalogue produits et fiches articles</li>
            <li>Gestion du stock en temps réel</li>
            <li>Caisse et facturation</li>
            <li>Achats fournisseurs</li>
            <li>Inventaire avec scan code-barres</li>
          </ul>
          <TypographyH3 className="my-4 mt-8">Front-end React</TypographyH3>
          <p className="font-mono mb-2">
            Développement d&apos;une partie du front-end React : catalogue,
            fiches produits, génération de tickets.
          </p>
          <TypographyH3 className="my-4 mt-8">Stack</TypographyH3>
          <p className="font-mono mb-2">
            Node.js, Express, PostgreSQL, React, Git.
          </p>
          <p className="font-mono mb-2 mt-4 text-muted-foreground">
            Période : Janvier — Mars 2025 (3 mois, mission freelance).
          </p>
        </div>
      );
    },
  },
  {
    id: "sonatrach",
    category: "Application métier",
    title: "Sonatrach — Gestion des agents",
    src: "/assets/projects-screenshots/codingducks/landing.png",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.js],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.express,
        PROJECT_SKILLS.mongo,
      ],
    },
    live: "",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl">
            Application interne du service médical pour la gestion des agents,
            utilisée en production par Sonatrach.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Périmètre</TypographyH3>
          <p className="font-mono mb-2">
            Gestion des dossiers médicaux, planification de rendez-vous, suivi
            administratif des agents.
          </p>
          <TypographyH3 className="my-4 mt-8">Mon rôle</TypographyH3>
          <p className="font-mono mb-2">
            Au sein d&apos;une équipe de 3, j&apos;ai pris en charge la majorité
            du développement applicatif : conception de l&apos;API REST en
            Node.js / Express et développement de l&apos;interface React. Les
            deux autres membres ont géré la modélisation de la base et la
            présentation du projet.
          </p>
          <TypographyH3 className="my-4 mt-8">Stack</TypographyH3>
          <p className="font-mono mb-2">
            Node.js, Express, React, MongoDB, Git.
          </p>
          <p className="font-mono mb-2 mt-4 text-muted-foreground">
            Période : 2024 — Stage de 6 mois.
          </p>
        </div>
      );
    },
  },
  {
    id: "ecommerce-spring",
    category: "Projet académique",
    title: "Back-end E-commerce — Spring Boot",
    src: "/assets/projects-screenshots/jra/1.png",
    screenshots: [],
    skills: {
      frontend: [],
      backend: [
        PROJECT_SKILLS.java,
        PROJECT_SKILLS.spring,
        PROJECT_SKILLS.mysql,
        PROJECT_SKILLS.postgres,
      ],
    },
    live: "",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl">
            Back-end complet d&apos;un site e-commerce développé seul en Java /
            Spring Boot dans le cadre du Master 1 Informatique (Université de
            Haute-Alsace).
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Fonctionnalités</TypographyH3>
          <ul className="list-disc ml-6 font-mono space-y-1">
            <li>Gestion des produits</li>
            <li>Panier et commandes</li>
            <li>Gestion des utilisateurs</li>
            <li>API REST documentée</li>
          </ul>
          <TypographyH3 className="my-4 mt-8">Persistance</TypographyH3>
          <p className="font-mono mb-2">
            Modélisation et persistance avec MySQL et PostgreSQL, build et
            dépendances avec Maven.
          </p>
          <TypographyH3 className="my-4 mt-8">Stack</TypographyH3>
          <p className="font-mono mb-2">
            Java, Spring Boot, MySQL, PostgreSQL, Maven, REST API.
          </p>
          <p className="font-mono mb-2 mt-4 text-muted-foreground">
            Période : 2025 — 2026 (projet universitaire, réalisé seul).
          </p>
        </div>
      );
    },
  },
];
export default projects;
