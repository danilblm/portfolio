const config = {
  title: "Danil Bellahmer | Développeur Full Stack",
  description: {
    long: "Portfolio de Danil Bellahmer, développeur Full Stack spécialisé en Node.js, Express, Java/Spring Boot et React. Étudiant en M1 Informatique, admis en M2 Ingénierie de l'IA à l'Université Paris 8. Découvrez mes projets (Amtech, LAR Castellum, Sonatrach) et collaborons sur votre prochain projet.",
    short:
      "Portfolio de Danil Bellahmer, développeur Full Stack Node.js / Java orienté back-end.",
  },
  keywords: [
    "Danil Bellahmer",
    "portfolio",
    "développeur full stack",
    "node.js",
    "express",
    "java",
    "spring boot",
    "react",
    "postgresql",
    "mongodb",
    "docker",
    "alternance",
    "software engineer",
    "back-end",
    "Paris",
  ],
  author: "Danil Bellahmer",
  email: "danilbellahmer5@gmail.com",
  phone: "+33 7 59 17 02 65",
  location: "Paris, France",
  site: "https://danilbellahmer.dev",

  // for github stars button
  githubUsername: "danilblm",
  githubRepo: "portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "https://x.com/",
    linkedin: "https://www.linkedin.com/in/danil-bellahmer",
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    github: "https://github.com/danilblm",
  },
};
export { config };
