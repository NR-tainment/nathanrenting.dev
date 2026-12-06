import type { AiAgentsDict } from "./types";

const fr: AiAgentsDict = {
  meta: {
    title: "Automatisation IA avec des agents · freelance, Eindhoven et à distance dans l'UE",
    description:
      "Automatiser un processus avec des agents IA : e-mails, leads, reporting, intégrations via MCP. Construit avec Claude Code, testé et expliqué par Nathan Renting. En freelance, à Eindhoven ou à distance dans l'UE.",
  },
  eyebrow: "Service · Automatisation IA",
  h1Lead: "Automatisation IA avec des agents. ",
  h1Accent: "Avec un humain qui valide",
  h1Tail: ".",
  intro:
    "J'automatise des processus avec des agents IA, en m'appuyant sur un assistant de code IA (Claude Code). Je décide de ce qui est construit, je relis et teste ce qu'il produit et je fais en sorte que ça fonctionne pour ceux qui vont s'en servir. Sans cet assistant, je n'écris pas de code moi-même. Disponible 2 à 3 jours par semaine, depuis Eindhoven.",
  ctaPrimary: "Réserver un appel →",
  ctaSecondary: "Découvrir ECHO, mon propre agent",
  help: {
    heading: "Là où j'interviens",
    lead: "Le genre de travail où un agent fait vraiment gagner du temps :",
    bullets: [
      {
        strong: "E-mails et messages.",
        body: "Lire les e-mails entrants, les trier et préparer une réponse. Tu la relis et c'est toi qui cliques sur Envoyer.",
      },
      {
        strong: "Leads et suivi.",
        body: "Savoir qui a demandé quoi, qui attend encore une réponse et quelle est la prochaine étape.",
      },
      {
        strong: "Reporting.",
        body: "Regrouper les chiffres de quelques systèmes dans un récapitulatif standard, sources à l'appui.",
      },
      {
        strong: "Intégrations via MCP.",
        body: "Faire travailler un agent avec tes e-mails, ton agenda, ton CRM ou tes propres systèmes, avec uniquement les droits nécessaires.",
      },
      {
        strong: "Claude Code dans ton équipe.",
        body: "Montrer comment construire avec un assistant de code, ce que tu lui confies et comment vérifier ce qu'il produit.",
      },
    ],
  },
  stack: {
    heading: "Avec quoi je travaille",
    leadHighlight: "L'outil dépend du problème",
    leadAfter: ". Voici ce que j'utilise le plus :",
    rows: [
      {
        label: "Construire",
        body: "Claude Code. Je décris ce qu'il faut, je relis ce qu'il produit et je le teste.",
      },
      {
        label: "Modèles",
        body: "Anthropic Claude. Des modèles locaux (Ollama) pour les tâches simples qui peuvent rester sur ta propre machine.",
      },
      {
        label: "Intégrer",
        body: "MCP, pour qu'un agent travaille avec les systèmes existants plutôt qu'à côté.",
      },
      {
        label: "Hébergement",
        body: "Dans l'UE quand c'est possible : Supabase à Francfort, Sentry dans l'UE.",
      },
      {
        label: "Exclu",
        body: "Pas d'agent qui envoie des e-mails, paie ou expédie quoi que ce soit de lui-même, sans validation humaine.",
      },
    ],
  },
  proof: {
    heading: "Exemple : ECHO",
    marginNote: "(démo en direct pendant un appel)",
    p1: "J'utilise moi-même un agent tous les jours. ECHO lit mes e-mails et mon LinkedIn et prépare des réponses. Il n'envoie rien sans mon accord. Construit avec Claude Code, pour mon usage personnel.",
    p2Before: "Ce qu'ECHO m'a appris pour mes missions clients : ",
    p2Highlight: "un agent n'est utile que si tu oses lui faire confiance",
    p2After:
      ". C'est pourquoi je prévois toujours une étape où un humain vérifie, et je teste avec de vrais exemples avant toute mise en service.",
    link: "→ Voir le statut d'ECHO et de mes autres applis",
  },
  forWho: {
    heading: "Pour qui c'est le plus adapté",
    bullets: [
      {
        strong: "Les PME dont les tâches manuelles s'accumulent",
        body: " : e-mails, suivi, reporting. Du travail sans équipe pour s'en charger.",
      },
      {
        strong: "Les équipes qui veulent se lancer avec Claude Code",
        body: " et voir comment ça se passe en pratique, y compris là où ça coince.",
      },
      {
        strong: "Les équipes voix",
        body: " qui veulent savoir si leur problème vient de l'audio ou du modèle. C'est ce que mesure AudioLab.tools.",
      },
    ],
  },
  how: {
    heading: "Comment ça se passe",
    marginNote: "(honnête = moins de surprises plus tard)",
    steps: [
      {
        strong: "Un court e-mail ou message.",
        body: "Le problème, ce que tu cherches dans les grandes lignes, ton échéance. Un paragraphe suffit.",
      },
      {
        strong: "Un appel de 30 minutes.",
        body: "Si le courant passe, on définit le périmètre. Sinon, je te le dis aussi. Je te montre ECHO en direct si tu veux.",
      },
      {
        strong: "D'abord une semaine rémunérée.",
        body: "Pour les missions longues : une semaine de travail pour tester le rythme avant d'aller plus loin.",
      },
    ],
  },
  cta: {
    heading: "Prêt à démarrer ?",
    body: "Le tarif, les disponibilités et le formulaire de contact sont sur la page /hire. Disponible 2 à 3 jours par semaine, à distance depuis Eindhoven ou sur site dans la région. Je suis aussi ouvert à un poste à temps plein, dans une équipe qui me correspond.",
    link: "→ Vers /hire (tarif + contact)",
  },
};

export default fr;
