import type { HireDict } from "./types";

const fr: HireDict = {
  meta: {
    title: "Travaillons ensemble",
    description:
      "Missions en freelance via mon entreprise individuelle, 2 à 3 jours par semaine, 110-130 €/h. Automatisation IA avec des agents et mesure de la qualité de la voix et de l'audio. Également ouvert à un poste à temps plein.",
  },
  h1: "Travaillons ensemble",
  availability: "Disponible · 2 à 3 jours par semaine · ouvert à un temps plein",
  what: {
    heading: "Ce que je fais pour mes clients",
    lead: "Des missions où l'équipe est petite, voire où l'équipe, c'est toi. Je construis avec un assistant de code IA (Claude Code) : je décide de ce qui est construit, je relis et teste ce qu'il produit et je fais en sorte que ça fonctionne. Sans cet assistant, je n'écris pas de code moi-même. Là où je peux t'aider :",
    bullets: [
      {
        strong: "Automatiser un processus avec des agents IA.",
        body: "E-mails, leads, reporting, intégrations via MCP. Conçu pour qu'un humain valide avant que quoi que ce soit ne parte.",
      },
      {
        strong: "Claude Code dans ton équipe.",
        body: "Montrer comment construire avec un assistant de code, ce que tu peux lui confier ou non, et comment vérifier ce qu'il produit.",
      },
      {
        strong: "Mesurer la qualité de la voix et de l'audio.",
        body: "Pour les agents vocaux, les centres d'appels et les podcasts : loudness, écrêtage, bruit, coupures et l'effet d'un codec téléphonique sur la voix. Avec AudioLab.tools, et une oreille formée par plus de dix ans de production musicale.",
      },
      {
        strong: "Expliquer la technique.",
        body: "À des non-techniciens. Je l'ai appris pendant des années de support IT et cloud.",
      },
    ],
  },
  practical: {
    heading: "En pratique",
    marginNote: "(ce tableau, c'est notre accord. pas de petits caractères)",
    rows: [
      {
        label: "Disponibilité",
        body: "2 à 3 jours par semaine. Une place est libre en ce moment.",
      },
      {
        label: "Tarif",
        highlight: "110-130 €/h en freelance",
        body: ". Remise possible pour les missions longues.",
      },
      {
        label: "Statut",
        body: "Freelance via mon entreprise individuelle. Factures néerlandaises avec TVA. Je suis aussi ouvert à un poste à temps plein, dans une équipe qui me correspond.",
      },
      {
        label: "Localisation",
        body: "À distance depuis Eindhoven, ou sur site dans la région.",
      },
      {
        label: "Comment je construis",
        body: "Avec Claude Code. Je décide de ce qui est construit, je relis et teste ce qu'il produit. Sans cet assistant, je n'écris pas de code moi-même.",
      },
      {
        label: "Ce que je ne fais pas",
        body: "Les missions où tu cherches quelqu'un qui code lui-même, sans assistant. Le développement de CMS génériques.",
      },
    ],
  },
  start: {
    heading: "Comment démarrer",
    steps: [
      {
        strong: "Écris-moi quelques lignes.",
        body: "Le problème, ce que tu cherches dans les grandes lignes, ton échéance. Un paragraphe suffit.",
      },
      {
        strong: "Un court appel (~30 min).",
        body: "Si le courant passe, on définit le périmètre. Sinon, je te le dis aussi.",
      },
      {
        strong: "D'abord une semaine rémunérée.",
        body: "Pour les missions longues : une semaine de travail pour tester le rythme avant d'aller plus loin.",
      },
    ],
  },
  contact: {
    heading: "Écris-moi quelques lignes",
    body: "Un paragraphe suffit. Le problème, ce que tu cherches dans les grandes lignes, ton échéance. Je réponds généralement sous un jour ouvré.",
    marginNote: "(tout ce qui précède, c'est ma façon de travailler. pas de baratin commercial)",
  },
  form: {
    nameLabel: "nom",
    namePlaceholder: "comment tu t'appelles ?",
    emailLabel: "e-mail",
    emailPlaceholder: "pour que je puisse te répondre",
    messageLabel: "ce dont tu as besoin",
    messagePlaceholder: "en bref : le problème, ce que tu cherches dans les grandes lignes, ton échéance...",
    honeypot: "Site web (laisser vide)",
    submit: "envoyer →",
    submitting: "envoi en cours...",
    altMail: "ou par e-mail",
    altMailLink: "directement",
    successTitle: "✓ bien reçu",
    successBody: "Je réponds généralement sous un jour ouvré.",
    urgent: "En cas d'urgence :",
    errorMail: "Ou écris-moi directement :",
    errors: {
      rateLimited: "Trop de tentatives. Attends un instant et réessaie.",
      invalid: "Vérifie ton nom, ton e-mail et ton message (10 caractères minimum).",
      failed: "L'envoi n'a pas abouti.",
    },
  },
};

export default fr;
