import type { HireDict } from "./types";

const en: HireDict = {
  meta: {
    title: "Hire me",
    description:
      "Freelance (ZZP) through my sole proprietorship, 2-3 days a week, €110-130/hr. AI automation with agents, and speech and audio quality measurement. Also open to a full-time role.",
  },
  h1: "Hire me",
  availability: "Available · 2-3 days a week · open to full-time roles",
  what: {
    heading: "What I do for clients",
    lead: "Work for small teams, or teams that are basically just you. I build with an AI coding assistant (Claude Code): I decide what gets built, read and test what comes back, and make sure it works. I don't write code without that assistant. What I can help with:",
    bullets: [
      {
        strong: "Automating a process with AI agents.",
        body: "Email, leads, reports, integrations via MCP. Set up so that a person approves before anything goes out.",
      },
      {
        strong: "Claude Code in your team.",
        body: "Showing how to build with a coding assistant: what to leave to it and what not, and how to check what comes back.",
      },
      {
        strong: "Measuring speech and audio quality.",
        body: "For voice agents, call centers and podcasts: loudness, clipping, noise, dropouts and what a phone codec does to speech. With AudioLab.tools, and an ear trained by more than ten years of music production.",
      },
      {
        strong: "Explaining tech.",
        body: "To people who aren't technical. Years of IT and cloud support taught me how.",
      },
    ],
  },
  practical: {
    heading: "Practical",
    marginNote: "(this table is the deal. no fine print)",
    rows: [
      {
        label: "Availability",
        body: "2-3 days a week. I currently have an opening.",
      },
      {
        label: "Rate",
        highlight: "€110-130/hr freelance",
        body: ". Discount negotiable for longer engagements.",
      },
      {
        label: "Engagement model",
        body: "Freelance (ZZP) through my sole proprietorship. Dutch invoices with VAT. I'm also open to a full-time role with the right team.",
      },
      {
        label: "Location",
        body: "Remote from Eindhoven, or on-site in the region.",
      },
      {
        label: "How I build",
        body: "With Claude Code. I decide what gets built, read and test what comes back. I don't write code without that assistant.",
      },
      {
        label: "What I don't do",
        body: "Jobs that need someone who writes code on their own, without an assistant. Generic CMS builds.",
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
        body: "If it clicks, we scope it. If it doesn't, I'll tell you that too.",
      },
      {
        strong: "One paid week first.",
        body: "For longer engagements: one week of work to see how we work together before committing further.",
      },
    ],
  },
  contact: {
    heading: "Drop me a line",
    body: "One paragraph is enough. What the problem is, the rough shape of what you're after, your timeline. I usually reply within one business day.",
    marginNote: "(everything above is how I work. no sales pitch)",
  },
  form: {
    nameLabel: "name",
    namePlaceholder: "what's your name?",
    emailLabel: "email",
    emailPlaceholder: "so I can reply",
    messageLabel: "what you need",
    messagePlaceholder: "briefly: the problem, the rough shape of what you're after, your timeline...",
    honeypot: "Website (leave blank)",
    submit: "send →",
    submitting: "sending...",
    altMail: "or email",
    altMailLink: "directly",
    successTitle: "✓ received",
    successBody: "I usually reply within one business day.",
    urgent: "If it's urgent:",
    errorMail: "Or email directly:",
    errors: {
      rateLimited: "Too many attempts. Please wait a moment and try again.",
      invalid: "Please check your name, email and message (at least 10 characters).",
      failed: "Sending failed.",
    },
  },
};

export default en;
