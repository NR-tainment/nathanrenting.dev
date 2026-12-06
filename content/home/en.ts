import type { HomeDict } from "./types";

const en: HomeDict = {
  meta: {
    title: "Nathan Renting · AI automation with agents · speech and audio quality",
  },
  hero: {
    availability: "Available · freelance, 2-3 days a week · open to full-time roles",
    headlineLead: "AI automation with ",
    headlineUnderline: "agents.",
    headlineAfterDoodle: " ",
    headlineAccent1: "Measuring",
    headlineMid: " ",
    headlineAccent2: "speech and audio quality",
    headlineTail: ". Based in Eindhoven.",
    intro:
      "I build with an AI coding assistant (Claude Code). I decide what gets built, read what comes back and test it. I don't write code without that assistant. That's how I built AudioLab.tools, an independent audio lab with user accounts, an API and an MCP server, as well as Android apps on Google Play.",
    ctaPrimary: "See what's running →",
    ctaSecondary: "Hire me",
    marginNote: "(status and numbers are on the work page)",
  },
  work: {
    heading: "What's running",
    marginNote: "(real status, not a roadmap)",
    statusLink: "→ All apps, with status and usage numbers",
  },
  projects: {
    audiolab: {
      href: "/projects#audiolab",
      title: "AudioLab.tools",
      oneLiner:
        "Independent audio lab. Free checks in your browser, an API, an MCP server and packages on npm and PyPI. Measures what's actually in a recording and whether it meets your spec.",
      tags: ["Browser labs", "API", "MCP"],
      status: "Live",
      externalUrl: "https://audiolab.tools",
    },
    labs: {
      href: "/projects#labs",
      title: "Android labs",
      oneLiner:
        "AudioLab's measurement apps on Google Play. LevelLab, RoomLab, NoiseLab and TuneLab are live and in active development; MicLab, SignalLab and SkillLab are live but on hold.",
      tags: ["Android", "Google Play"],
      status: "Live",
    },
    audiolaunch: {
      href: "/projects#audiolaunch",
      title: "Audio-Launch",
      oneLiner:
        "Mobile music studio with Resonara, a game world where you learn sound design. In open testing on Google Play.",
      tags: ["Android", "Music"],
      status: "Beta",
      externalUrl: "https://audio-launch.com",
    },
    echo: {
      href: "/projects#echo",
      title: "ECHO",
      oneLiner:
        "My personal agent. It reads my email and LinkedIn and drafts replies. Nothing is sent without my approval.",
      tags: ["Agents", "MCP"],
      status: "Internal",
    },
    games: {
      href: "/projects#games",
      title: "Games",
      oneLiner:
        "Scalo (vocal range test) and Sssst (marble maze) are available in beta on Google Play. Hitmaker is not yet published.",
      tags: ["Android", "Games"],
      status: "Beta",
    },
  },
  bring: {
    heading: "How I work",
    highlight: "Upfront and honest",
    body:
      ": I build with Claude Code, and I'd rather say so right away. My contribution is everything around it: deciding what gets built, reading and testing what comes back, and making sure it works for the people who have to use it. Years of IT and cloud support taught me to explain tech to non-technical people. More than ten years of music production taught me audio.",
  },
  faqHeading: "Frequently asked questions",
  faq: [
    {
      q: "What does Nathan Renting do?",
      a: "I build AI automations with agents and I measure speech and audio quality for voice agents, call centers and podcasts. I'm the founder of AudioLab.tools, an independent audio lab based in Eindhoven.",
    },
    {
      q: "Does Nathan write code himself?",
      a: "No. I build with an AI coding assistant (Claude Code). I decide what gets built, read and test what comes back, and make sure it works. I don't write code without that assistant.",
    },
    {
      q: "Is Nathan available for freelance or contract work?",
      a: "Yes. I'm available for freelance (ZZP) work, 2-3 days a week, remote or on-site in the Eindhoven region. I'm also open to a full-time role with the right team.",
    },
    {
      q: "What does Nathan help with?",
      a: "Automating a process with AI agents: email, leads, reports and integrations via MCP. Measuring speech and audio quality for voice agents, call centers and podcasts. And explaining tech to people who aren't technical.",
    },
    {
      q: "How are Nathan's apps doing?",
      a: "The work page lists the real status of each app (live, beta, internal or on hold) and the usage numbers, each with its source and date.",
    },
    {
      q: "What does it cost to hire Nathan?",
      a: "Roughly €110-130 per hour. Project pricing is negotiable, depending on scope and duration.",
    },
  ],
  cta: {
    body:
      "Available for freelance (ZZP) work, 2-3 days a week. Remote from Eindhoven, or on-site in the region. I'm also open to a full-time role with the right team.",
    link: "→ How to hire me",
  },
};

export default en;
