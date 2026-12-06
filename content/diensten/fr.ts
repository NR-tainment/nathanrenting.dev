import type { DienstenDict } from "./types";

const fr: DienstenDict = {
  meta: {
    title: "Services",
    description:
      "Automatisation IA avec des agents et mesure de la qualité de la voix et de l'audio, en freelance depuis Eindhoven. Construit avec Claude Code. Missions en freelance, 2 à 3 jours par semaine.",
  },
  h1: "Services",
  introBefore:
    "Ce que je fais en freelance, concrètement. Une page par service, pour que tu voies vite si ça répond à ton besoin. Pour les modalités et le tarif : voir ",
  introLinkLabel: "/hire",
  introAfter: ". Je suis aussi ouvert à un poste à temps plein, dans une équipe qui me correspond.",
  responseTime: "Réponse sous 2 jours ouvrés.",
  marginNote: "(une seule liste, pas de tunnel de vente)",
  items: [
    {
      href: "/diensten/ai-agents-bouwen-nederland",
      title: "Automatisation IA avec des agents",
      oneLiner:
        "Confier à un agent un processus qui se fait aujourd'hui à la main : e-mails, leads, reporting. Construit avec Claude Code, testé par moi. Un humain valide avant que quoi que ce soit ne parte.",
      deliverable: "1 à 4 semaines · par processus",
      tags: ["Agents IA", "Automatisation", "MCP"],
    },
    {
      href: "/hire?topic=mcp",
      title: "Intégrations via MCP",
      oneLiner:
        "Faire travailler un agent avec tes e-mails, ton agenda, ton CRM ou tes propres systèmes. AudioLab a son propre serveur MCP, donc je connais aussi l'autre côté.",
      deliverable: "1 à 2 semaines",
      tags: ["MCP", "Intégration"],
      wip: true,
    },
    {
      href: "/hire?topic=audio",
      title: "Mesurer la qualité de la voix et de l'audio",
      oneLiner:
        "Pour les agents vocaux, les centres d'appels et les podcasts : mesurer d'abord ce que révèle l'audio, avant d'accuser le modèle. Avec AudioLab.tools.",
      deliverable: "Forfait par audit",
      tags: ["Voice AI", "Audio", "QA"],
      wip: true,
    },
    {
      href: "/hire?topic=devflow",
      title: "Claude Code dans ton équipe",
      oneLiner:
        "Montrer comment construire avec un assistant de code : ce que tu lui confies, comment vérifier ce qu'il produit et où ça coince.",
      deliverable: "Pilote d'1 semaine · ton repo",
      tags: ["Claude Code", "MCP"],
      wip: true,
    },
  ],
  wipBadgeLabel: "sur demande →",
  outro:
    "Un seul service a déjà sa page détaillée. Quelque chose t'intéresse ? Écris-moi ou appelle-moi via /hire. Le plus rapide reste d'en parler.",
};

export default fr;
