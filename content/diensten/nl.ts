import type { DienstenDict } from "./types";

const nl: DienstenDict = {
  meta: {
    title: "Diensten",
    description:
      "Freelance AI-automatisering met agents en spraak- en audiokwaliteit meten, vanuit Eindhoven. Gebouwd met Claude Code. ZZP-inhuur, 2-3 dagen per week.",
  },
  h1: "Diensten",
  introBefore:
    "Wat ik freelance doe, in concrete vorm. Per dienst één pagina, zodat je snel ziet of het past. Voor de afspraak en het tarief: zie ",
  introLinkLabel: "/hire",
  introAfter: ". Daarnaast sta ik open voor een voltijdrol bij het juiste team.",
  responseTime: "Antwoord binnen 2 werkdagen.",
  marginNote: "(één lijst, geen sales-funnel)",
  items: [
    {
      href: "/diensten/ai-agents-bouwen-nederland",
      title: "AI-automatisering met agents",
      oneLiner:
        "Een proces dat nu handwerk is laten draaien met een agent: mail, leads, rapportages. Gebouwd met Claude Code, door mij getest. Een mens geeft akkoord voordat er iets de deur uit gaat.",
      deliverable: "1-4 weken · per proces",
      tags: ["AI-agents", "Automatisering", "MCP"],
    },
    {
      href: "/hire?topic=mcp",
      title: "Koppelingen via MCP",
      oneLiner:
        "Een agent laten werken met je mail, agenda, CRM of eigen systemen. AudioLab heeft zelf een MCP-server, dus ik ken ook de andere kant.",
      deliverable: "1-2 weken",
      tags: ["MCP", "Integratie"],
      wip: true,
    },
    {
      href: "/hire?topic=audio",
      title: "Spraak- en audiokwaliteit meten",
      oneLiner:
        "Voor voice-agents, callcenters en podcasts: eerst meten wat de audio laat zien, voordat je het model de schuld geeft. Met AudioLab.tools.",
      deliverable: "Vaste prijs per audit",
      tags: ["Voice AI", "Audio", "QA"],
      wip: true,
    },
    {
      href: "/hire?topic=devflow",
      title: "Claude Code in je team",
      oneLiner:
        "Laten zien hoe je met een codeerassistent bouwt: wat je eraan overlaat, hoe je controleert wat terugkomt en waar het misgaat.",
      deliverable: "1 week pilot · jouw repo",
      tags: ["Claude Code", "MCP"],
      wip: true,
    },
  ],
  wipBadgeLabel: "vraag aan →",
  outro:
    "Eén dienst heeft een uitgewerkte pagina. Past iets? Mail of bel via /hire. Sneller is altijd een gesprek.",
};

export default nl;
