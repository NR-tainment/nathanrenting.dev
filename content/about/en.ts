import type { AboutDict } from "./types";

const en: AboutDict = {
  meta: {
    title: "About me",
    description:
      "Nathan Renting from Eindhoven: AI automation with agents and measuring speech and audio quality. Founder of AudioLab.tools. Builds with Claude Code. Background in IT support and music production.",
  },
  portraitAlt:
    "Hand-drawn chalk portrait of Nathan: bald bust with cyan headphones, friendly smile, small waveform doodle above his head.",
  h1: "About me",
  intro: {
    lead1: "Nathan Renting (officially: Jonathan David Renting). ",
    leadHighlight: "Eindhoven",
    lead2: ".",
    p1: "What I do every day: being a dad. Beyond that, making music, listening, breathing, and watching my aquarium full of African filter shrimp. A postage-stamp garden facing south. I enjoy music more than sleep. ;)",
    p2: "And building AI automations, together with an AI coding assistant (Claude Code). I decide what gets built, read and test what comes back and make sure it works for the people who have to use it.",
    p3Highlight: "Without that assistant I don't write code myself.",
    p3: " I'd rather say so right away. What I do bring: knowing what needs to be built, the patience to test until it's right, and explaining what it does to people who aren't technical.",
    p4: "AI tooling always open. Claude Code to build, Claude for thinking, Perplexity for research.",
    p5Before: "What I've built this way, with the real status and usage numbers, is on ",
    p5LinkLabel: "the work page",
    p5After: ".",
  },
  origin: {
    heading: "Where I come from",
    marginNote: "(not a straight line, but a common thread)",
    p1: "From age 18 to roughly 30 I worked in the entertainment industry. DJ, event manager, dancer. Alongside that, well over ten years of music production: partly under my own artist names, partly as a ghost producer for other artists. My own artwork and videos on top of it.",
    p2Before:
      "After that I worked for years in IT and cloud support. There I learned to dig into problems that weren't mine, and to explain tech to people who don't feel like hearing it. ",
    p2Highlight: "No computer science degree, no developer career",
    p2After: ".",
    p3: "I've had the idea for Audio-Launch, a mobile music studio, since 2018. Only with an AI coding assistant did it become a real app; it's now in an open test on Google Play. Then came AudioLab.tools, an independent audio lab that measures what a recording shows and whether it meets your spec.",
    p4: "What all of that gives me: I know how audio should sound and what a producer, podcaster or voice team wants from a measurement. I use the same view in automation: first understand who has to work with it, then build.",
  },
  now: {
    heading: "What's running now",
    p1: "ECHO is my own agent. It reads through my email and LinkedIn and drafts replies, and it sends nothing without my approval. It runs on my own workstation and is only for me.",
    p2: "Besides that: AudioLab.tools with the browser labs, the API and the MCP server, the Android labs on Google Play, Audio-Launch in open test and a few small games. The status of each app is on the work page.",
  },
  stack: {
    heading: "Tools",
    entries: [
      {
        heading: "Building",
        body: "Claude Code, every day. I describe what needs to happen, read what comes back and test it on real devices and real files.",
      },
      {
        heading: "Agents",
        body: "MCP to connect agents to email, calendar and other systems. Claude for the thinking, local models (Ollama) where possible.",
      },
      {
        heading: "Audio",
        body: "More than ten years of music production. I know what a measurement should tell you and how to check a result with my ears and with reference files.",
      },
      {
        heading: "Data and hosting",
        body: "Supabase in the EU (Frankfurt), Vercel, Stripe, Sentry. I choose what gets used; the assistant sets it up, I check it.",
      },
      {
        heading: "Support",
        body: "Years of IT and cloud support, Microsoft 365. Figuring out why something doesn't work, and explaining it.",
      },
      {
        heading: "Hardware",
        body: "Workstation: Ryzen 7 3700X with RX 6650 XT (8GB), Windows. ECHO runs here. A second, older AMD machine is my Linux test box.",
      },
    ],
  },
  approach: {
    heading: "How I work on projects",
    marginNote: "(honest = fewer surprises later)",
    p1Before:
      "Honest about what works and what doesn't. No “done in 2 weeks” when it's 4. ",
    p1Highlight:
      "I'd rather have an ugly version that works early than a pretty roadmap that never gets built",
    p1After: ".",
    p2: "Honest about how I build. I work with an AI coding assistant and say so upfront. What I deliver, I have read and tested myself.",
    p3: "EU-first for customer data. Supabase in Frankfurt, Sentry in the EU, a record of processing activities that's actually kept up to date. Simply where my users and I live.",
  },
};

export default en;
