import type { HireDict } from "./types";

const fr: HireDict = {
  meta: {
    title: "Engage-moi",
    description:
      "Mission en freelance via entreprise individuelle, 2-3 jours par semaine, 110-130 €/h. Automatisation IA avec des agents et mesure de la qualité de la voix et de l'audio. Aussi ouvert à un poste à temps plein.",
  },
  h1: "Engage-moi",
  availability: "Disponible · 2-3 jours par semaine · ouvert à un temps plein",
  what: {
    heading: "Ce que je fais pour mes clients",
    lead: "Des missions où l'équipe est réduite, ou où l'équipe, c'est en fait juste toi. Je construis avec un assistant de code IA (Claude Code) : je décide de ce qui est construit, je lis et teste ce qui en ressort et je fais en sorte que ça marche. Sans cet assistant, je n'écris pas de code moi-même. Ce sur quoi je peux t'aider :",
    bullets: [
      {
        strong: "Automatiser un processus avec des agents IA.",
        body: "Mails, leads, rapports, connexions via MCP. Conçu pour qu'un humain donne son accord avant que quoi que ce soit ne parte.",
      },
      {
        strong: "Claude Code dans ton équipe.",
        body: "Montrer comment construire avec un assistant de code, ce que tu peux lui confier ou non, et comment vérifier ce qui en ressort.",
      },
      {
        strong: "Mesurer la qualité de la voix et de l'audio.",
        body: "Pour les agents vocaux, les centres d'appels et les podcasts : loudness, écrêtage, bruit, coupures et ce qu'un codec téléphonique fait à la voix. Avec AudioLab.tools, et avec l'oreille de plus de dix ans de production musicale.",
      },
      {
        strong: "Expliquer la technique.",
        body: "À des gens qui ne sont pas techniciens. Je l'ai appris pendant des années de support IT et cloud.",
      },
    ],
  },
  practical: {
    heading: "En pratique",
    marginNote: "(ce tableau, c'est l'accord. pas de petites lignes)",
    rows: [
      {
        label: "Disponibilité",
        body: "2-3 jours par semaine. Un créneau est ouvert en ce moment.",
      },
      {
        label: "Tarif",
        highlight: "110-130 €/h freelance",
        body: ". Engagements plus longs négociables avec une remise.",
      },
      {
        label: "Forme de la mission",
        body: "Mission en freelance via mon entreprise individuelle. Factures NL avec TVA. Je suis aussi ouvert à un poste à temps plein dans la bonne équipe.",
      },
      {
        label: "Localisation",
        body: "En remote depuis Eindhoven, ou sur site dans la région.",
      },
      {
        label: "Comment je construis",
        body: "Avec Claude Code. Je décide de ce qui est construit, je lis et teste ce qui en ressort. Sans cet assistant, je n'écris pas de code moi-même.",
      },
      {
        label: "Ce que je ne fais pas",
        body: "Les missions où tu cherches quelqu'un qui écrit du code lui-même, sans assistant. La création de CMS génériques.",
      },
    ],
  },
  start: {
    heading: "Comment démarrer",
    steps: [
      {
        strong: "Écris-moi un mot.",
        body: "Le problème, en gros ce que tu cherches, à quelle échéance. Un paragraphe suffit.",
      },
      {
        strong: "Court échange (~30 min).",
        body: "Si ça matche, on cadre. Si ça ne matche pas, je te le dis aussi.",
      },
      {
        strong: "Une semaine payée d'abord.",
        body: "Pour les engagements plus longs : une semaine de travail pour vérifier le rythme avant d'aller plus loin.",
      },
    ],
  },
  contact: {
    heading: "Écris-moi un mot",
    body: "Un paragraphe suffit. Le problème, en gros ce que tu cherches, à quelle échéance. Je réponds généralement sous un jour ouvré.",
    marginNote: "(tout ce qui précède, c'est ma façon de travailler. pas de baratin commercial)",
  },
  form: {
    nameLabel: "nom",
    namePlaceholder: "comment tu t'appelles ?",
    emailLabel: "e-mail",
    emailPlaceholder: "pour que je puisse répondre",
    messageLabel: "ce dont tu as besoin",
    messagePlaceholder: "en bref : quel est le problème, en gros ce que tu cherches, à quelle échéance...",
    honeypot: "Site web (laisser vide)",
    submit: "envoyer →",
    submitting: "envoi...",
    altMail: "ou par mail",
    altMailLink: "directement",
    successTitle: "✓ reçu",
    successBody: "Je réponds généralement sous un jour ouvré.",
    urgent: "En cas d'urgence :",
    errorMail: "Ou écris directement :",
    errors: {
      rateLimited: "Trop de tentatives. Attends un instant et réessaie.",
      invalid: "Vérifie ton nom, ton e-mail et ton message (10 caractères minimum).",
      failed: "L'envoi n'a pas abouti.",
    },
  },
};

export default fr;
