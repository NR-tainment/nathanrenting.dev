import type { HomeDict } from "./types";

// FR home dictionary. Translated from NL (source of truth) against the same
// HomeDict contract. Same JSX/structure, only the human-readable strings differ.
const fr: HomeDict = {
  meta: {
    title: "Nathan Renting · automatisation IA (agents) · qualité de la voix et de l'audio",
  },
  hero: {
    availability: "Disponible · freelance 2-3 jours par semaine · ouvert à un temps plein",
    headlineLead: "L'automatisation IA avec des ",
    headlineUnderline: "agents.",
    headlineAfterDoodle: " ",
    headlineAccent1: "Mesurer la qualité",
    headlineMid: " ",
    headlineAccent2: "de la voix et de l'audio",
    headlineTail: ". Depuis Eindhoven.",
    intro:
      "Je construis avec un assistant de code IA (Claude Code). Je décide de ce qui est construit, je lis ce qui en ressort et je le teste. Sans cet assistant, je n'écris pas de code moi-même. C'est ainsi qu'est né AudioLab.tools, un labo audio indépendant avec des comptes, une API et un serveur MCP, ainsi que des applis Android sur Google Play.",
    ctaPrimary: "Voir ce qui tourne →",
    ctaSecondary: "Engage-moi",
    marginNote: "(statut et chiffres sur la page travaux)",
  },
  work: {
    heading: "Ce qui tourne",
    marginNote: "(vrai statut, pas une roadmap)",
    statusLink: "→ Toutes les applis avec statut et chiffres d'utilisation",
  },
  projects: {
    audiolab: {
      href: "/projects#audiolab",
      title: "AudioLab.tools",
      oneLiner:
        "Labo audio indépendant. Des vérifications gratuites dans ton navigateur, une API, un serveur MCP et des paquets sur npm et PyPI. Il mesure ce que montre un enregistrement et s'il respecte ta spec.",
      tags: ["Labs navigateur", "API", "MCP"],
      status: "En ligne",
      externalUrl: "https://audiolab.tools",
    },
    labs: {
      href: "/projects#labs",
      title: "Labs Android",
      oneLiner:
        "Les applis de mesure d'AudioLab sur Google Play. LevelLab, RoomLab, NoiseLab et TuneLab sont en ligne et en développement. MicLab, SignalLab et SkillLab sont en ligne mais en pause.",
      tags: ["Android", "Google Play"],
      status: "En ligne",
    },
    audiolaunch: {
      href: "/projects#audiolaunch",
      title: "Audio-Launch",
      oneLiner:
        "Studio de musique mobile avec Resonara, un monde de jeu où tu apprends le sound design. Test ouvert sur Google Play.",
      tags: ["Android", "Musique"],
      status: "Bêta",
      externalUrl: "https://audio-launch.com",
    },
    echo: {
      href: "/projects#echo",
      title: "ECHO",
      oneLiner:
        "Mon propre agent. Il lit mes mails et LinkedIn et prépare des réponses. Il n'envoie rien sans mon accord.",
      tags: ["Agents", "MCP"],
      status: "Interne",
    },
    games: {
      href: "/projects#games",
      title: "Jeux",
      oneLiner:
        "Scalo (test de tessiture vocale, test ouvert sur Google Play), Sssst (test interne) et Hitmaker (pas encore publié).",
      tags: ["Android", "Jeux"],
      status: "Bêta · interne",
    },
  },
  bring: {
    heading: "Comment je travaille",
    highlight: "Honnête dès le départ",
    body:
      " : je construis avec Claude Code, et je préfère le dire tout de suite. Mon travail, c'est tout ce qu'il faut autour : décider de ce qui est construit, lire et tester ce qui en ressort, et faire en sorte que ça marche pour les gens qui doivent s'en servir. Expliquer la technique à des gens qui ne sont pas techniciens, je l'ai appris pendant des années de support IT et cloud. L'audio, je le connais grâce à plus de dix ans de production musicale.",
  },
  faqHeading: "Questions fréquentes",
  faq: [
    {
      q: "Que fait Nathan Renting ?",
      a: "Je construis des automatisations IA avec des agents et je mesure la qualité de la voix et de l'audio, pour des agents vocaux, des centres d'appels et des podcasts. Je suis le fondateur d'AudioLab.tools, un labo audio indépendant basé à Eindhoven.",
    },
    {
      q: "Nathan écrit-il du code lui-même ?",
      a: "Non. Je construis avec un assistant de code IA (Claude Code). Je décide de ce qui est construit, je lis et teste ce qui en ressort et je fais en sorte que ça marche. Sans cet assistant, je n'écris pas de code moi-même.",
    },
    {
      q: "Nathan est-il disponible en freelance / indépendant ?",
      a: "Oui. Je suis disponible en freelance, 2-3 jours par semaine, en remote ou sur site dans la région d'Eindhoven. Je suis aussi ouvert à un poste à temps plein dans la bonne équipe.",
    },
    {
      q: "Sur quoi Nathan peut-il aider ?",
      a: "Automatiser un processus avec des agents IA : mails, leads, rapports et connexions via MCP. Mesurer la qualité de la voix et de l'audio pour des agents vocaux, des centres d'appels et des podcasts. Et expliquer la technique à des gens qui ne sont pas techniciens.",
    },
    {
      q: "Où en sont les applis de Nathan ?",
      a: "La page travaux donne pour chaque appli le vrai statut (en ligne, bêta, interne ou en pause) et les chiffres d'utilisation, toujours avec la source et la date.",
    },
    {
      q: "Combien coûte l'engagement de Nathan ?",
      a: "À titre indicatif, 110-130 € de l'heure. Les prix au projet restent négociables, selon la portée et la durée.",
    },
  ],
  cta: {
    body:
      "Ouvert aux missions en freelance, 2-3 jours par semaine. En remote depuis Eindhoven, ou sur site dans la région. Je suis aussi ouvert à un poste à temps plein dans la bonne équipe.",
    link: "→ Comment m'engager",
  },
};

export default fr;
