import type { ProjectsDict } from "./types";

const en: ProjectsDict = {
  meta: {
    title: "Work and status",
    description:
      "Nathan Renting's apps with their real status (live, beta, internal or parked) and usage numbers with source and date: AudioLab.tools, the Android labs, Audio-Launch and the games.",
  },
  h1: "Work and status",
  intro:
    "What of mine is running today, with the real status: live (for everyone), beta (public, but still in testing), internal (only an internal test or only for me) or parked (online, but not being worked on).",
  howBuilt:
    "Everything below was built with an AI coding assistant (Claude Code). I decide what gets built, read what comes back and test it. Without that assistant I don't write code myself.",
  asOfLabel: "As of 6 December 2026",
  statusLabels: {
    live: "Live",
    beta: "Beta",
    intern: "Internal",
    geparkeerd: "Parked",
  },
  groups: {
    audiolab: {
      heading: "AudioLab.tools",
      body: "An independent audio lab from Eindhoven. It measures what a recording shows: loudness and true peak, clipping, noise, dropouts, the bandwidth that's really in the file and how speech holds up through a phone codec. Every result comes with the rule it was checked against and the number.",
    },
    labs: {
      heading: "Android labs on Google Play",
      body: "Separate AudioLab measurement apps for your phone.",
    },
    audiolaunch: {
      heading: "Audio-Launch",
      body: "A mobile music studio, with Resonara: a game world where you learn sound design.",
    },
    echo: {
      heading: "My own agent",
      body: "What I use myself every day.",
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
    audiolabPypi: "Python package for the API, since 12 October 2026.",
    audiolabLive: "A live monitor on the command line. Still in beta.",
    levellab: "Loudness meter (LUFS). On Google Play, actively being worked on.",
    roomlab: "Acoustics and reverb (RT60). On Google Play, actively being worked on.",
    noiselab: "Sound level meter. On Google Play, actively being worked on.",
    tunelab: "Chromatic tuner. On Google Play, actively being worked on.",
    miclab: "Microphone check. On Google Play, but not being worked on.",
    signallab: "Tone generator. On Google Play, but not being worked on.",
    skilllab: "Ear training. On Google Play, but not being worked on.",
    hearlab: "Hearing check for audiology practices. Only in an internal test, not published.",
    audiolaunch:
      "Open test on Google Play, anyone can join. The website is live.",
    echo: "Reads through my email and LinkedIn and drafts replies. Sends nothing without my approval. Only for me.",
    scalo: "Vocal range test. Open test on Google Play.",
    sssst: "Internal test on Google Play.",
    hitmaker: "Runs locally only, not yet published.",
  },
  numbers: {
    heading: "Usage and growth",
    intro:
      "Only numbers from real sources, each with source and date. Nothing is estimated. Small numbers are listed too.",
    partialNote: "* month not yet complete",
    sourceLabel: "Source",
    countedLabel: "Counted on",
    methodLabel: "How counted",
    rows: {
      audiolabAccounts: {
        label: "AudioLab: new accounts per month",
        method:
          "Sign-ups per calendar month in the account database. Our two own accounts are excluded. A test account on a different email address may still be included.",
      },
      audiolabApiExternal: {
        label: "AudioLab API: analyses by external accounts, last 30 days",
        method:
          "At least 60 analyses, from 16 external accounts (6 November to 6 December). Not counted: 194 analyses from our own accounts and keys, including keys created from our own IP address, and 296 analyses via manually issued keys that we can't attribute to anyone with certainty.",
      },
      audiolabLabSessions: {
        label: "AudioLab browser labs: visits with a measurement result per month",
        method:
          "Visits in which someone completed a measurement in the browser. Test accounts are excluded. We don't show page views or visitors: the site measures without cookies, so those can't be counted reliably.",
      },
      labsInstalls: {
        label: "Android labs: new installs per month (all eight labs combined)",
        method:
          "New installs per device from the Google Play monthly reports. November runs up to and including 18 November. On 18 November the labs were on 969 devices.",
      },
      audiolaunchInstalls: {
        label: "Audio-Launch: new installs per month (open test)",
        method:
          "New installs per device from the Google Play monthly reports. November runs up to and including 18 November. On 18 November the app was on 271 devices.",
      },
      npmMcp: {
        label: "npm: downloads of @audiolabtools/mcp-server per month",
        method:
          "The npm registry download count. These are downloads, not users: bots, mirrors, CI and our own installs are included.",
      },
      pypi: {
        label: "PyPI: downloads of audiolabtools per month",
        method:
          "pypistats.org, without mirrors. October starts on 12 October, the day of the first release. Here too: downloads, not users.",
      },
    },
    omitted:
      "Deliberately not shown: numbers for the games (too small, or only an internal test), for HearLab and ECHO (internal) and older retention numbers for Audio-Launch.",
  },
};

export default en;
