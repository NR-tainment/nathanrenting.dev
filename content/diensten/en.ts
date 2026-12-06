import type { DienstenDict } from "./types";

const en: DienstenDict = {
  meta: {
    title: "Services",
    description:
      "Freelance AI automation with agents, and speech and audio quality measurement, from Eindhoven. Built with Claude Code. Freelance (ZZP), 2-3 days a week.",
  },
  h1: "Services",
  introBefore:
    "What I do as a freelancer, in concrete terms. One page per service, so you can quickly see if it fits. For terms and rates, see ",
  introLinkLabel: "/hire",
  introAfter: ". I'm also open to a full-time role with the right team.",
  responseTime: "I reply within 2 business days.",
  marginNote: "(one list, no sales funnel)",
  items: [
    {
      href: "/diensten/ai-agents-bouwen-nederland",
      title: "AI automation with agents",
      oneLiner:
        "Let an agent handle a process that's still manual work today: email, leads, reports. Built with Claude Code, tested by me. A person approves before anything goes out.",
      deliverable: "1-4 weeks · per process",
      tags: ["AI agents", "Automation", "MCP"],
    },
    {
      href: "/hire?topic=mcp",
      title: "Integrations via MCP",
      oneLiner:
        "Let an agent work with your email, calendar, CRM or your own systems. AudioLab has its own MCP server, so I know the other side too.",
      deliverable: "1-2 weeks",
      tags: ["MCP", "Integration"],
      wip: true,
    },
    {
      href: "/hire?topic=audio",
      title: "Measuring speech and audio quality",
      oneLiner:
        "For voice agents, call centers and podcasts: measure what's actually in the audio before you blame the model. With AudioLab.tools.",
      deliverable: "Fixed price per audit",
      tags: ["Voice AI", "Audio", "QA"],
      wip: true,
    },
    {
      href: "/hire?topic=devflow",
      title: "Claude Code in your team",
      oneLiner:
        "Showing how to build with a coding assistant: what to leave to it, how to check what comes back and where it goes wrong.",
      deliverable: "1-week pilot · your repo",
      tags: ["Claude Code", "MCP"],
      wip: true,
    },
  ],
  wipBadgeLabel: "ask →",
  outro:
    "One service has its own full page. Sounds like a fit? Email or call via /hire. Talking is always faster.",
};

export default en;
