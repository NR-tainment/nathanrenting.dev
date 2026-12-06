import type { HomeDict } from "./types";

// FR home dictionary. Translated from NL (source of truth) against the same
// HomeDict contract. Same JSX/structure, only the human-readable strings differ.
const fr: HomeDict = {
  meta: {
    title: "Nathan Renting · automatisation IA (agents) · qualité voix et audio",
  },
  hero: {
    availability: "Disponible · freelance 2 à 3 jours par semaine · ouvert à un temps plein",
    headlineLead: "L'automatisation IA avec des ",
    headlineUnderline: "agents.",
    headlineAfterDoodle: " ",
    headlineAccent1: "Mesurer la qualité",
    headlineMid: " ",
    headlineAccent2: "de la voix et de l'audio",
    headlineTail: ". Depuis Eindhoven.",
    intro:
      "Je construis avec un assistant de code IA (Claude Code). Je décide de ce qui est construit, je relis ce qu'il produit et je le teste. Sans cet assistant, je n'écris pas de code moi-même. C'est ainsi qu'est né AudioLab.tools, un labo audio indépendant avec comptes utilisateurs, API et serveur MCP, ainsi que des applis Android sur Google Play.",
    ctaPrimary: "Voir ce qui tourne →",
    ctaSecondary: "Travaillons ensemble",
    marginNote: "(statut et chiffres sur la page Réalisations)",
  },
  work: {
    heading: "Ce qui tourne",
    marginNote: "(statut réel, pas une roadmap)",
    statusLink: "→ Toutes les applis, avec statut et chiffres d'utilisation",
  },
  projects: {
    audiolab: {
      href: "/projects#audiolab",
      title: "AudioLab.tools",
      oneLiner:
        "Labo audio indépendant. Des vérifications gratuites dans ton navigateur, une API, un serveur MCP et des paquets sur npm et PyPI. Il mesure ce que révèle un enregistrement et vérifie s'il respecte tes spécifications.",
      tags: ["Labs navigateur", "API", "MCP"],
      status: "En ligne",
      externalUrl: "https://audiolab.tools",
    },
    labs: {
      href: "/projects#labs",
      title: "Labs Android",
      oneLiner:
        "Les applis de mesure d'AudioLab sur Google Play. LevelLab, RoomLab, NoiseLab et TuneLab sont publiées et en développement. MicLab, SignalLab et SkillLab sont publiées mais en pause.",
      tags: ["Android", "Google Play"],
      status: "En ligne",
    },
    audiolaunch: {
      href: "/projects#audiolaunch",
      title: "Audio-Launch",
      oneLiner:
        "Studio de musique mobile avec Resonara, un univers de jeu où tu apprends le sound design. En test ouvert sur Google Play.",
      tags: ["Android", "Musique"],
      status: "Bêta",
      externalUrl: "https://audio-launch.com",
    },
    echo: {
      href: "/projects#echo",
      title: "ECHO",
      oneLiner:
        "Mon propre agent. Il lit mes e-mails et mon LinkedIn et prépare des réponses. Il n'envoie rien sans mon accord.",
      tags: ["Agents", "MCP"],
      status: "Interne",
    },
    games: {
      href: "/projects#games",
      title: "Jeux",
      oneLiner:
        "Scalo (test de tessiture vocale) et Sssst (labyrinthe à billes) sont disponibles en bêta sur Google Play. Hitmaker n'est pas encore publié.",
      tags: ["Android", "Jeux"],
      status: "Bêta",
    },
  },
  bring: {
    heading: "Comment je travaille",
    highlight: "En toute transparence",
    body:
      " : je construis avec Claude Code, et je préfère le dire tout de suite. Mon travail, c'est tout le reste : décider de ce qui est construit, relire et tester ce qu'il produit, et faire en sorte que ça fonctionne pour ceux qui vont s'en servir. Expliquer la technique à des non-techniciens, je l'ai appris pendant des années de support IT et cloud. L'audio, je le connais grâce à plus de dix ans de production musicale.",
  },
  faqHeading: "Questions fréquentes",
  faq: [
    {
      q: "Que fait Nathan Renting ?",
      a: "Je construis des automatisations IA avec des agents et je mesure la qualité de la voix et de l'audio, pour des agents vocaux, des centres d'appels et des podcasts. Je suis le fondateur d'AudioLab.tools, un labo audio indépendant basé à Eindhoven.",
    },
    {
      q: "Nathan écrit-il du code lui-même ?",
      a: "Non. Je construis avec un assistant de code IA (Claude Code). Je décide de ce qui est construit, je relis et teste ce qu'il produit et je fais en sorte que ça fonctionne. Sans cet assistant, je n'écris pas de code moi-même.",
    },
    {
      q: "Nathan est-il disponible pour des missions en freelance ?",
      a: "Oui. Je suis disponible en freelance, 2 à 3 jours par semaine, à distance ou sur site dans la région d'Eindhoven. Je suis aussi ouvert à un poste à temps plein, dans une équipe qui me correspond.",
    },
    {
      q: "En quoi Nathan peut-il aider ?",
      a: "Automatiser un processus avec des agents IA : e-mails, leads, reporting et intégrations via MCP. Mesurer la qualité de la voix et de l'audio pour des agents vocaux, des centres d'appels et des podcasts. Et expliquer la technique à des non-techniciens.",
    },
    {
      q: "Où en sont les applis de Nathan ?",
      a: "La page Réalisations indique pour chaque appli son statut réel (en ligne, bêta, interne ou en pause) et ses chiffres d'utilisation, toujours avec la source et la date.",
    },
    {
      q: "Quel est le tarif de Nathan ?",
      a: "À titre indicatif, entre 110 et 130 € de l'heure. Pour un projet, le prix se discute selon le périmètre et la durée.",
    },
  ],
  cta: {
    body:
      "Disponible pour des missions en freelance, 2 à 3 jours par semaine. À distance depuis Eindhoven, ou sur site dans la région. Je suis aussi ouvert à un poste à temps plein, dans une équipe qui me correspond.",
    link: "→ Travailler avec moi",
  },
};

export default fr;
