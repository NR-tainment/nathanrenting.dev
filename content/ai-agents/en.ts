import type { AiAgentsDict } from "./types";

const en: AiAgentsDict = {
  meta: {
    title: "AI automation with agents · freelance, Eindhoven and EU remote",
    description:
      "Automating a process with AI agents: email, leads, reports, integrations via MCP. Built with Claude Code, tested and explained by Nathan Renting. Freelance (ZZP) hire, Eindhoven and EU remote.",
  },
  eyebrow: "Service · AI automation",
  h1Lead: "AI automation with agents. ",
  h1Accent: "With a person who approves",
  h1Tail: ".",
  intro:
    "I automate processes with AI agents, together with an AI coding assistant (Claude Code). I decide what gets built, read and test what comes back and make sure it works for the people who have to use it. Without that assistant I don't write code myself. Available 2-3 days per week, from Eindhoven.",
  ctaPrimary: "Book a call →",
  ctaSecondary: "See ECHO, my own agent",
  help: {
    heading: "What I help with",
    lead: "The kind of work where an agent really saves time:",
    bullets: [
      {
        strong: "Email and messages.",
        body: "Reading through incoming email, sorting it and drafting a reply. You read it and press send yourself.",
      },
      {
        strong: "Leads and follow-up.",
        body: "Keeping track of who asked what, who still needs an answer and what the next step is.",
      },
      {
        strong: "Reports.",
        body: "Pulling numbers from a few systems into a fixed overview, with the source alongside.",
      },
      {
        strong: "Integrations via MCP.",
        body: "Letting an agent work with your email, calendar, CRM or your own systems, with only the permissions it needs.",
      },
      {
        strong: "Claude Code in your team.",
        body: "Showing how to build with a coding assistant, what you leave to it and how you check what comes back.",
      },
    ],
  },
  stack: {
    heading: "What I work with",
    leadHighlight: "The tools follow the problem",
    leadAfter: ". This is what I use most:",
    rows: [
      {
        label: "Building",
        body: "Claude Code. I describe what needs to happen, read what comes back and test it.",
      },
      {
        label: "Models",
        body: "Anthropic Claude. Local models (Ollama) for simple tasks that can stay on your own machine.",
      },
      {
        label: "Connecting",
        body: "MCP, so an agent can work with existing systems instead of next to them.",
      },
      {
        label: "Hosting",
        body: "In the EU where possible: Supabase in Frankfurt, Sentry EU.",
      },
      {
        label: "Not",
        body: "No agent that emails, pays or sends anything on its own without a person approving.",
      },
    ],
  },
  proof: {
    heading: "Example: ECHO",
    marginNote: "(you can see it live in a call)",
    p1: "I use an agent myself every day. ECHO reads through my email and LinkedIn and drafts replies. It sends nothing without my approval. Built with Claude Code, only for me.",
    p2Before: "What ECHO taught me for client work: ",
    p2Highlight: "an agent is only useful if you dare to trust it",
    p2After:
      ". That's why I always build in a moment where a person checks, and I test with real examples before anything goes into use.",
    link: "→ See the status of ECHO and my other apps",
  },
  forWho: {
    heading: "Who this works best for",
    bullets: [
      {
        strong: "Small businesses with manual work that piles up",
        body: ": email, follow-up, reports. Work there's no team for.",
      },
      {
        strong: "Teams that want to start with Claude Code",
        body: " and want to see how that goes in practice, including where it goes wrong.",
      },
      {
        strong: "Voice and speech teams",
        body: " that want to know whether their problem is in the audio or in the model. That's what AudioLab.tools measures.",
      },
    ],
  },
  how: {
    heading: "How it works",
    marginNote: "(honest = fewer surprises later)",
    steps: [
      {
        strong: "A short email or message.",
        body: "What the problem is, a rough shape of what you're after, your time horizon. One paragraph is enough.",
      },
      {
        strong: "A 30-minute call.",
        body: "If it clicks, we scope it. If it doesn't, I'll tell you that too. I'll show ECHO live if you want.",
      },
      {
        strong: "One paid week first.",
        body: "For longer jobs: one week of work to check the rhythm before we go further.",
      },
    ],
  },
  cta: {
    heading: "Ready to start?",
    body: "Rate, availability and the form are on the hire page. Available 2-3 days per week, remote from Eindhoven or on-site in the region. I'm also open to a full-time role at the right team.",
    link: "→ To /hire (rate + contact)",
  },
};

export default en;
