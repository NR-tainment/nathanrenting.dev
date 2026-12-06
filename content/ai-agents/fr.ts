import type { AiAgentsDict } from "./types";

const fr: AiAgentsDict = {
  meta: {
    title: "Automatisation IA avec des agents · freelance, Eindhoven et UE en remote",
    description:
      "Automatiser un processus avec des agents IA : mails, leads, rapports, connexions via MCP. Construit avec Claude Code, testé et expliqué par Nathan Renting. Mission freelance, Eindhoven et UE en remote.",
  },
  eyebrow: "Service · Automatisation IA",
  h1Lead: "Automatisation IA avec des agents. ",
  h1Accent: "Avec un humain qui donne son accord",
  h1Tail: ".",
  intro:
    "J'automatise des processus avec des agents IA, avec un assistant de code IA (Claude Code). Je décide de ce qui est construit, je lis et teste ce qui en ressort et je fais en sorte que ça marche pour les gens qui doivent s'en servir. Sans cet assistant, je n'écris pas de code moi-même. Disponible 2-3 jours par semaine, depuis Eindhoven.",
  ctaPrimary: "Réserver un appel →",
  ctaSecondary: "Voir ECHO, mon propre agent",
  help: {
    heading: "Ce sur quoi j'aide",
    lead: "Le genre de travail où un agent fait vraiment gagner du temps :",
    bullets: [
      {
        strong: "Mails et messages.",
        body: "Lire les mails entrants, les trier et préparer une réponse. Tu la lis et tu cliques toi-même sur envoyer.",
      },
      {
        strong: "Leads et suivi.",
        body: "Garder la trace de qui a demandé quoi, de qui attend encore une réponse et de la prochaine étape.",
      },
      {
        strong: "Rapports.",
        body: "Rassembler les chiffres de quelques systèmes dans un aperçu fixe, avec la source.",
      },
      {
        strong: "Connexions via MCP.",
        body: "Faire travailler un agent avec tes mails, ton agenda, ton CRM ou tes propres systèmes, avec uniquement les droits nécessaires.",
      },
      {
        strong: "Claude Code dans ton équipe.",
        body: "Montrer comment construire avec un assistant de code, ce que tu lui confies et comment vérifier ce qui en ressort.",
      },
    ],
  },
  stack: {
    heading: "Avec quoi je travaille",
    leadHighlight: "Les outils suivent le problème",
    leadAfter: ". Voici ce que j'utilise le plus :",
    rows: [
      {
        label: "Construire",
        body: "Claude Code. Je décris ce qu'il faut, je lis ce qui en ressort et je le teste.",
      },
      {
        label: "Modèles",
        body: "Anthropic Claude. Des modèles locaux (Ollama) pour les tâches simples qui peuvent rester sur ta propre machine.",
      },
      {
        label: "Connecter",
        body: "MCP, pour qu'un agent travaille avec les systèmes existants plutôt qu'à côté.",
      },
      {
        label: "Hébergement",
        body: "Dans l'UE quand c'est possible : Supabase à Francfort, Sentry UE.",
      },
      {
        label: "Pas",
        body: "Pas d'agent qui envoie des mails, paie ou expédie quoi que ce soit seul, sans l'accord d'un humain.",
      },
    ],
  },
  proof: {
    heading: "Exemple : ECHO",
    marginNote: "(visible en direct pendant un appel)",
    p1: "J'utilise moi-même un agent tous les jours. ECHO lit mes mails et LinkedIn et prépare des réponses. Il n'envoie rien sans mon accord. Construit avec Claude Code, pour moi seul.",
    p2Before: "Ce qu'ECHO m'a appris pour le travail client : ",
    p2Highlight: "un agent n'est utile que si tu oses lui faire confiance",
    p2After:
      ". C'est pourquoi je prévois toujours un moment où un humain vérifie, et je teste avec de vrais exemples avant que quoi que ce soit soit mis en service.",
    link: "→ Voir le statut d'ECHO et de mes autres applis",
  },
  forWho: {
    heading: "Pour qui cela fonctionne le mieux",
    bullets: [
      {
        strong: "Les PME avec du travail manuel qui reste en plan",
        body: " : mails, suivi, rapports. Du travail pour lequel il n'y a pas d'équipe.",
      },
      {
        strong: "Les équipes qui veulent se lancer avec Claude Code",
        body: " et voir comment ça se passe en pratique, y compris là où ça coince.",
      },
      {
        strong: "Les équipes voix et parole",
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
        body: "Le problème, en gros ce que tu cherches, à quelle échéance. Un paragraphe suffit.",
      },
      {
        strong: "Un appel de 30 minutes.",
        body: "Si le courant passe, on cadre le projet. Sinon, je te le dis aussi. Je montre ECHO en direct si tu veux.",
      },
      {
        strong: "Une semaine payée d'abord.",
        body: "Pour les missions plus longues : une semaine de travail pour vérifier le rythme avant de poursuivre.",
      },
    ],
  },
  cta: {
    heading: "Prêt à démarrer ?",
    body: "Le tarif, la disponibilité et le formulaire se trouvent sur la page hire. Disponible 2-3 jours par semaine, en remote depuis Eindhoven ou sur site dans la région. Je suis aussi ouvert à un poste à temps plein dans la bonne équipe.",
    link: "→ Vers /hire (tarif + contact)",
  },
};

export default fr;
