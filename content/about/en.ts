import type { AboutDict } from "./types";

const en: AboutDict = {
  meta: {
    title: "About me",
    description:
      "Nathan Renting, based in Eindhoven: AI automation with agents, and speech and audio quality measurement. Founder of AudioLab.tools. Builds with Claude Code. Background in IT support and music production.",
  },
  portraitAlt:
    "Hand-drawn chalk portrait of Nathan: bald bust with cyan headphones, friendly smile, small waveform doodle above his head.",
  h1: "About me",
  intro: {
    lead1: "Nathan Renting (legal name: Jonathan David Renting), based in ",
    leadHighlight: "Eindhoven",
    lead2: ".",
    p1: "What I do every day: being a dad. Beyond that: making music, listening, breathing, and watching my aquarium full of African filter shrimp. A tiny south-facing garden. I'd take music over sleep. ;)",
    p2: "And building AI automations, together with an AI coding assistant (Claude Code). I decide what gets built, read and test what comes back, and make sure it works for the people who have to use it.",
    p3Highlight: "I don't write code without that assistant.",
    p3: " I'd rather say so right away. What I do bring: knowing what needs to be built, the patience to test until it's right, and the ability to explain it to people who aren't technical.",
    p4: "AI tools always open: Claude Code for building, Claude for thinking things through, Perplexity for research.",
    p5Before: "What I've built this way, with its real status and usage numbers, is on ",
    p5LinkLabel: "the work page",
    p5After: ".",
  },
  origin: {
    heading: "Where I come from",
    marginNote: "(not a straight line, but there's a common thread)",
    p1: "From 18 to around 30 I worked in entertainment: DJ, event manager, dancer. Alongside that, well over ten years of music production, partly under my own artist names and partly as a ghost producer for other artists. Plus my own artwork and videos.",
    p2Before:
      "After that I spent years in IT and cloud support. That's where I learned to dig into problems that weren't mine, and to explain tech to people who'd rather not hear about it. ",
    p2Highlight: "No computer science degree, no developer career",
    p2After: ".",
    p3: "I've had the idea for Audio-Launch, a mobile music studio, since 2018. It only became a real app once I had an AI coding assistant; it's now in open testing on Google Play. Then came AudioLab.tools, an independent audio lab that measures what's actually in a recording and whether it meets your spec.",
    p4: "What all of that gave me: I know how audio should sound and what a producer, podcaster or voice team wants from a measurement. I bring the same approach to automation: first understand who has to work with it, then build.",
  },
  now: {
    heading: "What's running now",
    p1: "ECHO is my personal agent. It reads my email and LinkedIn and drafts replies, and nothing is sent without my approval. It runs on my own workstation and is for my use only.",
    p2: "Alongside that: AudioLab.tools with the browser labs, the API and the MCP server, the Android labs on Google Play, Audio-Launch in open testing and a few small games. Each app's status is on the work page.",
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
        body: "More than ten years of music production. I know what a measurement should tell you and how to check a result by ear and against reference files.",
      },
      {
        heading: "Data and hosting",
        body: "Supabase in the EU (Frankfurt), Vercel, Stripe, Sentry. I choose what gets used; the assistant sets it up and I check it.",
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
      "Honest about what works and what doesn't. No “done in 2 weeks” when it'll take 4. ",
    p1Highlight:
      "I'd rather have an ugly version that works early than a pretty roadmap that never gets built",
    p1After: ".",
    p2: "Honest about how I build. I work with an AI coding assistant and say so upfront. Everything I deliver, I've read and tested myself.",
    p3: "EU-first for customer data. Supabase in Frankfurt, Sentry in the EU, and a record of processing activities that I actually keep up to date. Simply because that's where my users and I live.",
  },
};

export default en;
