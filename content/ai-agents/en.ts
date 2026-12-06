import type { AiAgentsDict } from "./types";

const en: AiAgentsDict = {
  meta: {
    title: "AI automation with agents · freelance, Eindhoven and EU remote",
    description:
      "Automating a process with AI agents: email, leads, reports, integrations via MCP. Built with Claude Code, tested and explained by Nathan Renting. Freelance (ZZP), Eindhoven and remote across the EU.",
  },
  eyebrow: "Service · AI automation",
  h1Lead: "AI automation with agents. ",
  h1Accent: "With a person who signs off",
  h1Tail: ".",
  intro:
    "I automate processes with AI agents, together with an AI coding assistant (Claude Code). I decide what gets built, read and test what comes back, and make sure it works for the people who have to use it. I don't write code without that assistant. Available 2-3 days a week, based in Eindhoven.",
  ctaPrimary: "Book a call →",
  ctaSecondary: "See ECHO, my personal agent",
  help: {
    heading: "What I help with",
    lead: "The kind of work where an agent really saves time:",
    bullets: [
      {
        strong: "Email and messages.",
        body: "Reading and sorting incoming email and drafting a reply. You review it and hit send yourself.",
      },
      {
        strong: "Leads and follow-up.",
        body: "Keeping track of who asked what, who still needs an answer and what the next step is.",
      },
      {
        strong: "Reports.",
        body: "Pulling numbers from a few systems into a standard overview, with the source shown alongside.",
      },
      {
        strong: "Integrations via MCP.",
        body: "Letting an agent work with your email, calendar, CRM or your own systems, with only the permissions it needs.",
      },
      {
        strong: "Claude Code in your team.",
        body: "Showing how to build with a coding assistant, what to leave to it and how to check what comes back.",
      },
    ],
  },
  stack: {
    heading: "What I work with",
    leadHighlight: "The problem decides the tools",
    leadAfter: ". Here's what I use most:",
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
        body: "MCP, so an agent can work inside existing systems instead of alongside them.",
      },
      {
        label: "Hosting",
        body: "In the EU where possible: Supabase in Frankfurt, Sentry EU.",
      },
      {
        label: "Never",
        body: "An agent that emails, pays or sends anything on its own, without a person's approval.",
      },
    ],
  },
  proof: {
    heading: "Example: ECHO",
    marginNote: "(I can demo it live on a call)",
    p1: "I use an agent myself every day. ECHO reads my email and LinkedIn and drafts replies. Nothing is sent without my approval. Built with Claude Code, for my use only.",
    p2Before: "What ECHO taught me for client work: ",
    p2Highlight: "an agent is only useful if you're willing to trust it",
    p2After:
      ". That's why I always build in a step where a person checks, and I test with real examples before anything goes into use.",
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
        strong: "Teams that want to get started with Claude Code",
        body: " and see how it works in practice, including where it goes wrong.",
      },
      {
        strong: "Voice and speech teams",
        body: " who want to know whether their problem is in the audio or in the model. That's what AudioLab.tools measures.",
      },
    ],
  },
  how: {
    heading: "How it works",
    marginNote: "(honest = fewer surprises later)",
    steps: [
      {
        strong: "A short email or message.",
        body: "What the problem is, the rough shape of what you're after, your timeline. One paragraph is enough.",
      },
      {
        strong: "A 30-minute call.",
        body: "If it clicks, we scope it. If it doesn't, I'll tell you that too. I'll demo ECHO live if you like.",
      },
      {
        strong: "One paid week first.",
        body: "For longer projects: one week of work to see how we work together before going further.",
      },
    ],
  },
  cta: {
    heading: "Ready to start?",
    body: "Rate, availability and the contact form are on the hire page. Available 2-3 days a week, remote from Eindhoven or on-site in the region. I'm also open to a full-time role with the right team.",
    link: "→ Go to /hire (rate + contact)",
  },
};

export default en;
