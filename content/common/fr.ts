import type { CommonDict } from "./types";

// FR chrome: needed now so the nav/footer/switcher render in French on /fr.
const fr: CommonDict = {
  nav: {
    home: "Accueil",
    work: "Réalisations",
    services: "Services",
    about: "À propos",
    hire: "Me recruter",
  },
  footer: {
    inhuur: "Me recruter",
    kvkLabel: "KvK",
    vatLabel: "N° TVA",
    builtWith: "Construit avec Claude Code. Next.js, café. Code source sur ",
    sourceLinkLabel: "github.com/NR-tainment",
    builtWithSuffix: ".",
  },
  switcher: {
    switchTo: {
      nl: "Passer au néerlandais",
      en: "Passer à l'anglais",
      de: "Passer à l'allemand",
      fr: "Passer au français",
    },
  },
};

export default fr;
