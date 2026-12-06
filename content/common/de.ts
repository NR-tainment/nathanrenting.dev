import type { CommonDict } from "./types";

// DE chrome: needed now so the nav/footer/switcher render in German on /de.
const de: CommonDict = {
  nav: {
    home: "Start",
    work: "Projekte",
    services: "Leistungen",
    about: "Über mich",
    hire: "Buchen",
  },
  footer: {
    inhuur: "Buchen",
    kvkLabel: "KvK-Nr.",
    vatLabel: "USt-IdNr.",
    builtWith: "Gebaut mit Claude Code. Next.js, Kaffee. Quellcode auf ",
    sourceLinkLabel: "github.com/NR-tainment",
    builtWithSuffix: ".",
  },
  switcher: {
    switchTo: {
      nl: "Auf Niederländisch wechseln",
      en: "Auf Englisch wechseln",
      de: "Auf Deutsch wechseln",
      fr: "Auf Französisch wechseln",
    },
  },
};

export default de;
