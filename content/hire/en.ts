import type { HireDict } from "./types";

const en: HireDict = {
  meta: {
    title: "Hire me",
    description:
      "Freelance (ZZP) hire via sole proprietorship, 2-3 days/week, €110-130/hr. AI automation with agents and measuring speech and audio quality. Also open to a full-time role.",
  },
  h1: "Hire me",
  availability: "Available · 2-3 days per week · open to full-time",
  what: {
    heading: "What I do for clients",
    lead: "Work where the team is small, or where the team is basically just you. I build with an AI coding assistant (Claude Code): I decide what gets built, read and test what comes back and make sure it works. Without that assistant I don't write code myself. What I help you with:",
    bullets: [
      {
        strong: "Automating a process with AI agents.",
        body: "Email, leads, reports, integrations via MCP. Set up so a person approves before anything goes out.",
      },
      {
        strong: "Claude Code in your team.",
        body: "Showing how to build with a coding assistant, what you do and don't leave to it and how you check what comes back.",
      },
      {
        strong: "Measuring speech and audio quality.",
        body: "For voice agents, call centers and podcasts: loudness, clipping, noise, dropouts and what a phone codec does to speech. With AudioLab.tools, and with more than ten years of music production as my ear.",
      },
      {
        strong: "Explaining tech.",
        body: "To people who aren't technical. I learned that in years of IT and cloud support.",
      },
    ],
  },
  practical: {
    heading: "Practical",
    marginNote: "(this table is the deal. no fine print)",
    rows: [
      {
        label: "Availability",
        body: "2-3 days per week. A slot is currently open.",
      },
      {
        label: "Rate",
        highlight: "€110-130/hr freelance",
        body: ". Longer engagements negotiable with a discount.",
      },
      {
        label: "Engagement model",
        body: "Freelance (ZZP) hire via my sole proprietorship. NL invoices with VAT. I'm also open to a full-time role at the right team.",
      },
      {
        label: "Location",
        body: "Remote from Eindhoven, or on-site in the region.",
      },
      {
        label: "How I build",
        body: "With Claude Code. I decide what gets built, read and test what comes back. Without that assistant I don't write code myself.",
      },
      {
        label: "What I don't do",
        body: "Jobs where you're looking for someone who writes code on their own, without an assistant. Generic CMS builds.",
      },
    ],
  },
  start: {
    heading: "How to start",
    steps: [
      {
        strong: "Drop me a line.",
        body: "What the problem is, the rough shape of what you're after, your timeline. One paragraph is enough.",
      },
      {
        strong: "Short call (~30 min).",
        body: "If it clicks, we scope it. If it doesn't, I'll say so too.",
      },
      {
        strong: "One paid week first.",
        body: "For longer engagements: one week of work to check the rhythm before we commit further.",
      },
    ],
  },
  contact: {
    heading: "Drop me a line",
    body: "One paragraph is enough. What the problem is, the rough shape of what you're after, your timeline. I usually reply within one working day.",
    marginNote: "(everything above is how I work. no sales pitch)",
  },
  form: {
    nameLabel: "name",
    namePlaceholder: "what's your name?",
    emailLabel: "email",
    emailPlaceholder: "so I can reply",
    messageLabel: "what you need",
    messagePlaceholder: "short: what the problem is, rough shape of what you're after, timeline...",
    honeypot: "Website (leave empty)",
    submit: "send →",
    submitting: "sending...",
    altMail: "or email",
    altMailLink: "directly",
    successTitle: "✓ received",
    successBody: "I usually reply within one working day.",
    urgent: "If it's urgent:",
    errorMail: "Or email directly:",
    errors: {
      rateLimited: "Too many attempts. Wait a moment and try again.",
      invalid: "Please check your name, email and message (at least 10 characters).",
      failed: "Sending failed.",
    },
  },
};

export default en;
