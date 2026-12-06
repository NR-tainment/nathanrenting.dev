import type { ProjectsDict } from "./types";

const en: ProjectsDict = {
  meta: {
    title: "Work and status",
    description:
      "Nathan Renting's apps with their real status (live, beta, internal or on hold) and usage numbers, each with source and date: AudioLab.tools, the Android labs, Audio-Launch and the games.",
  },
  h1: "Work and status",
  intro:
    "What I have running today, with its real status: live (available to everyone), beta (public, but still in testing), internal (internal testing only, or just for me) or on hold (online, but not being worked on).",
  howBuilt:
    "Everything below was built with an AI coding assistant (Claude Code). I decide what gets built, read what comes back and test it. I don't write code without that assistant.",
  asOfLabel: "As of 6 December 2026",
  statusLabels: {
    live: "Live",
    beta: "Beta",
    intern: "Internal",
    geparkeerd: "On hold",
  },
  groups: {
    audiolab: {
      heading: "AudioLab.tools",
      body: "An independent audio lab from Eindhoven. It measures what's actually in a recording: loudness and true peak, clipping, noise, dropouts, the real bandwidth of the file and how speech holds up through a phone codec. Every result shows the number and the rule it was checked against.",
    },
    labs: {
      heading: "Android labs on Google Play",
      body: "Standalone AudioLab measurement apps for your phone.",
    },
    audiolaunch: {
      heading: "Audio-Launch",
      body: "A mobile music studio, with Resonara: a game world where you learn sound design.",
    },
    echo: {
      heading: "My personal agent",
      body: "The one I use myself every day.",
    },
    games: {
      heading: "Games",
      body: "Small games, released under NR-tainment.",
    },
  },
  apps: {
    audiolabLabs:
      "Seven free checks that run in your browser. Your audio stays on your own device.",
    audiolabApi:
      "The same measurements as a hosted API, with a free tier and paid plans.",
    audiolabMcp:
      "A hosted MCP endpoint, so an AI agent can use AudioLab as a tool.",
    audiolabNpm:
      "The MCP server as an npm package for Claude, Cursor and other clients.",
    audiolabPypi: "Python package for the API, available since 12 October 2026.",
    audiolabLive: "A live command-line monitor. Still in beta.",
    levellab: "Loudness meter (LUFS). On Google Play, in active development.",
    roomlab: "Acoustics and reverb (RT60). On Google Play, in active development.",
    noiselab: "Sound level meter. On Google Play, in active development.",
    tunelab: "Chromatic tuner. On Google Play, in active development.",
    miclab: "Microphone check. On Google Play, but on hold.",
    signallab: "Tone generator. On Google Play, but on hold.",
    skilllab: "Ear training. On Google Play, but on hold.",
    hearlab: "Hearing check for audiology practices. Internal testing only, not published.",
    audiolaunch:
      "Open testing on Google Play; anyone can join. The website is live.",
    echo: "Reads my email and LinkedIn and drafts replies. Nothing is sent without my approval. For my use only.",
    scalo: "Vocal range test. Available on Google Play, still in beta.",
    sssst: "Marble maze. Available on Google Play, still in beta.",
    hitmaker: "Runs locally only, not yet published.",
  },
  numbers: {
    heading: "Usage and growth",
    intro:
      "Only numbers from real sources, each with its source and date. Nothing is estimated, and small numbers are shown too.",
    partialNote: "* month not yet complete",
    sourceLabel: "Source",
    countedLabel: "Counted on",
    methodLabel: "How it's counted",
    rows: {
      audiolabAccounts: {
        label: "AudioLab: new accounts per month",
        method:
          "Sign-ups per calendar month in the account database. Our own two accounts are excluded. A test account under a different email address may still be included.",
      },
      audiolabApiExternal: {
        label: "AudioLab API: analyses by external accounts, last 30 days",
        method:
          "At least 60 analyses, from 16 external accounts (6 November to 6 December). Not counted: 194 analyses from our own accounts and keys, including keys created from our own IP address, and 296 analyses via manually issued keys that we can't reliably attribute to anyone.",
      },
      audiolabLabSessions: {
        label: "AudioLab browser labs: visits with a measurement result per month",
        method:
          "Visits in which someone completed a measurement in the browser. Test accounts are excluded. We don't show page views or visitors: the site measures without cookies, so those can't be counted reliably.",
      },
      labsInstalls: {
        label: "Android labs: new installs per month (all eight labs combined)",
        method:
          "New installs per device from the Google Play monthly reports. On 2 December the labs were installed on 1,243 devices.",
      },
      audiolaunchInstalls: {
        label: "Audio-Launch: new installs per month (open testing)",
        method:
          "New installs per device from the Google Play monthly reports. On 2 December the app was installed on 298 devices.",
      },
      npmMcp: {
        label: "npm: downloads of @audiolabtools/mcp-server per month",
        method:
          "The npm registry download count. These are downloads, not users: bots, mirrors, CI and our own installs are included.",
      },
      pypi: {
        label: "PyPI: downloads of audiolabtools per month",
        method:
          "pypistats.org, excluding mirrors. October starts on 12 October, the day of the first release. Here too: downloads, not users.",
      },
    },
    omitted:
      "Deliberately not shown: numbers for the games (still too small), for HearLab and ECHO (internal) and older retention numbers for Audio-Launch.",
  },
};

export default en;
