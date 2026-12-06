import type { DienstenDict } from "./types";

const de: DienstenDict = {
  meta: {
    title: "Leistungen",
    description:
      "Freiberufliche KI-Automatisierung mit Agenten und Messung von Sprach- und Audioqualität, aus Eindhoven. Gebaut mit Claude Code. Freelance-Einsatz, 2-3 Tage pro Woche.",
  },
  h1: "Leistungen",
  introBefore:
    "Was ich freiberuflich mache, konkret. Pro Leistung eine Seite, damit du schnell siehst, ob es passt. Für Ablauf und Tarif: siehe ",
  introLinkLabel: "/hire",
  introAfter: ". Außerdem bin ich offen für eine Vollzeitstelle im richtigen Team.",
  responseTime: "Antwort innerhalb von 2 Werktagen.",
  marginNote: "(eine Liste, kein Sales-Funnel)",
  items: [
    {
      href: "/diensten/ai-agents-bouwen-nederland",
      title: "KI-Automatisierung mit Agenten",
      oneLiner:
        "Einen Prozess, der heute Handarbeit ist, mit einem Agenten laufen lassen: Mails, Leads, Berichte. Gebaut mit Claude Code, von mir getestet. Ein Mensch stimmt zu, bevor etwas rausgeht.",
      deliverable: "1-4 Wochen · pro Prozess",
      tags: ["KI-Agenten", "Automatisierung", "MCP"],
    },
    {
      href: "/hire?topic=mcp",
      title: "Anbindungen über MCP",
      oneLiner:
        "Einen Agenten mit deinen Mails, deinem Kalender, deinem CRM oder deinen eigenen Systemen arbeiten lassen. AudioLab hat selbst einen MCP-Server, ich kenne also auch die andere Seite.",
      deliverable: "1-2 Wochen",
      tags: ["MCP", "Integration"],
      wip: true,
    },
    {
      href: "/hire?topic=audio",
      title: "Sprach- und Audioqualität messen",
      oneLiner:
        "Für Voice-Agenten, Callcenter und Podcasts: erst messen, was das Audio zeigt, bevor du dem Modell die Schuld gibst. Mit AudioLab.tools.",
      deliverable: "Festpreis pro Audit",
      tags: ["Voice AI", "Audio", "QA"],
      wip: true,
    },
    {
      href: "/hire?topic=devflow",
      title: "Claude Code in deinem Team",
      oneLiner:
        "Zeigen, wie man mit einem Coding-Assistenten baut: was man ihm überlässt, wie man prüft, was zurückkommt, und wo es schiefgeht.",
      deliverable: "1 Woche Pilot · dein Repo",
      tags: ["Claude Code", "MCP"],
      wip: true,
    },
  ],
  wipBadgeLabel: "Anfragen →",
  outro:
    "Eine Leistung hat eine ausgearbeitete Seite. Passt etwas? Mail oder Anruf über /hire. Ein Gespräch ist immer schneller.",
};

export default de;
