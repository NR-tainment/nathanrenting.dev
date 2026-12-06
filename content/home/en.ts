import type { HomeDict } from "./types";

const en: HomeDict = {
  meta: {
    title: "Nathan Renting · AI automation (agents) · speech/audio quality",
  },
  hero: {
    availability: "Available · freelance 2-3 days per week · open to full-time",
    headlineLead: "AI automation with ",
    headlineUnderline: "agents.",
    headlineAfterDoodle: " ",
    headlineAccent1: "Measuring",
    headlineMid: " ",
    headlineAccent2: "speech and audio quality",
    headlineTail: ". From Eindhoven.",
    intro:
      "I build with an AI coding assistant (Claude Code). I decide what gets built, read what comes back and test it. Without that assistant I don't write code myself. That's how AudioLab.tools came about, an independent audio lab with accounts, an API and an MCP server, plus Android apps on Google Play.",
    ctaPrimary: "See what's running →",
    ctaSecondary: "Hire me",
    marginNote: "(status and numbers are on the work page)",
  },
  work: {
    heading: "What's running",
    marginNote: "(real status, not a roadmap)",
    statusLink: "→ All apps with status and usage numbers",
  },
  projects: {
    audiolab: {
      href: "/projects#audiolab",
      title: "AudioLab.tools",
      oneLiner:
        "Independent audio lab. Free checks in your browser, an API, an MCP server and packages on npm and PyPI. Measures what a recording shows and whether it meets your spec.",
      tags: ["Browser labs", "API", "MCP"],
      status: "Live",
      externalUrl: "https://audiolab.tools",
    },
    labs: {
      href: "/projects#labs",
      title: "Android labs",
      oneLiner:
        "AudioLab's measurement apps on Google Play. LevelLab, RoomLab, NoiseLab and TuneLab are live and in development; MicLab, SignalLab and SkillLab are live but parked.",
      tags: ["Android", "Google Play"],
      status: "Live",
    },
    audiolaunch: {
      href: "/projects#audiolaunch",
      title: "Audio-Launch",
      oneLiner:
        "Mobile music studio with Resonara, a game world where you learn sound design. Open test on Google Play.",
      tags: ["Android", "Music"],
      status: "Beta",
      externalUrl: "https://audio-launch.com",
    },
    echo: {
      href: "/projects#echo",
      title: "ECHO",
      oneLiner:
        "My own agent. Reads through my email and LinkedIn and drafts replies. Sends nothing without my approval.",
      tags: ["Agents", "MCP"],
      status: "Internal",
    },
    games: {
      href: "/projects#games",
      title: "Games",
      oneLiner:
        "Scalo (vocal range test, open test on Google Play), Sssst (internal test) and Hitmaker (not yet published).",
      tags: ["Android", "Games"],
      status: "Beta · internal",
    },
  },
  bring: {
    heading: "How I work",
    highlight: "Upfront and honest",
    body:
      ": I build with Claude Code, and I'd rather say so right away. My work is in everything around it: deciding what gets built, reading and testing what comes back, and making sure it works for the people who have to use it. I learned to explain tech to non-technical people in years of IT and cloud support. I know audio from more than ten years of music production.",
  },
  faqHeading: "Frequently asked questions",
  faq: [
    {
      q: "What does Nathan Renting do?",
      a: "I build AI automations with agents and I measure speech and audio quality, for voice agents, call centers and podcasts. I'm the founder of AudioLab.tools, an independent audio lab from Eindhoven.",
    },
    {
      q: "Does Nathan write code himself?",
      a: "No. I build with an AI coding assistant (Claude Code). I decide what gets built, read and test what comes back and make sure it works. Without that assistant I don't write code myself.",
    },
    {
      q: "Is Nathan available for freelance / contract work?",
      a: "Yes. I'm available for freelance (ZZP) work, 2-3 days per week, remote or on-site in the Eindhoven region. I'm also open to a full-time role at the right team.",
    },
    {
      q: "What does Nathan help with?",
      a: "Automating a process with AI agents: email, leads, reports and integrations via MCP. Measuring speech and audio quality for voice agents, call centers and podcasts. And explaining tech to people who aren't technical.",
    },
    {
      q: "How are Nathan's apps doing?",
      a: "The work page lists the real status of each app (live, beta, internal or parked) and the usage numbers, each with source and date.",
    },
    {
      q: "What does it cost to hire Nathan?",
      a: "Indicative €110-130 per hour. I keep project pricing negotiable depending on scope and duration.",
    },
  ],
  cta: {
    body:
      "Open for freelance (ZZP) work, 2-3 days per week. Remote from Eindhoven, or on-site in the region. I'm also open to a full-time role at the right team.",
    link: "→ How to hire me",
  },
};

export default en;
