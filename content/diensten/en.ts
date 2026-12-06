import type { DienstenDict } from "./types";

const en: DienstenDict = {
  meta: {
    title: "Services",
    description:
      "Freelance AI automation with agents and measuring speech and audio quality, from Eindhoven. Built with Claude Code. Freelance (ZZP) hire, 2-3 days per week.",
  },
  h1: "Services",
  introBefore:
    "What I do freelance, in concrete terms. One page per service, so you can quickly see if it fits. For the arrangement and the rate: see ",
  introLinkLabel: "/hire",
  introAfter: ". I'm also open to a full-time role at the right team.",
  responseTime: "Reply within 2 business days.",
  marginNote: "(one list, no sales funnel)",
  items: [
    {
      href: "/diensten/ai-agents-bouwen-nederland",
      title: "AI automation with agents",
      oneLiner:
        "Have an agent run a process that's manual work today: email, leads, reports. Built with Claude Code, tested by me. A person approves before anything goes out.",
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
        "For voice agents, call centers and podcasts: first measure what the audio shows, before you blame the model. With AudioLab.tools.",
      deliverable: "Fixed price per audit",
      tags: ["Voice AI", "Audio", "QA"],
      wip: true,
    },
    {
      href: "/hire?topic=devflow",
      title: "Claude Code in your team",
      oneLiner:
        "Showing how to build with a coding assistant: what you leave to it, how you check what comes back and where it goes wrong.",
      deliverable: "1 week pilot · your repo",
      tags: ["Claude Code", "MCP"],
      wip: true,
    },
  ],
  wipBadgeLabel: "ask →",
  outro:
    "One service has a full page. Something fits? Email or call via /hire. A conversation is always faster.",
};

export default en;
