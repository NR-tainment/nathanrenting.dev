import type { ProjectsDict } from "./types";

const de: ProjectsDict = {
  meta: {
    title: "Arbeit und Status",
    description:
      "Die Apps von Nathan Renting mit ihrem echten Status (live, Beta, intern oder pausiert) und Nutzungszahlen mit Quelle und Datum: AudioLab.tools, die Android-Labs, Audio-Launch und die Spiele.",
  },
  h1: "Arbeit und Status",
  intro:
    "Was heute von mir läuft, mit dem echten Status: live (für alle), Beta (öffentlich, aber noch im Test), intern (nur ein interner Test oder nur für mich) oder pausiert (online, aber es wird nicht weiter daran gebaut).",
  howBuilt:
    "Alles hier unten ist mit einem KI-Coding-Assistenten (Claude Code) gebaut. Ich lege fest, was gebaut wird, lese, was zurückkommt, und teste es. Ohne diesen Assistenten schreibe ich selbst keinen Code.",
  asOfLabel: "Stand: 6. Dezember 2026",
  statusLabels: {
    live: "Live",
    beta: "Beta",
    intern: "Intern",
    geparkeerd: "Pausiert",
  },
  groups: {
    audiolab: {
      heading: "AudioLab.tools",
      body: "Ein unabhängiges Audiolabor aus Eindhoven. Es misst, was eine Aufnahme zeigt: Lautheit und True Peak, Clipping, Rauschen, Aussetzer, die Bandbreite, die wirklich in der Datei steckt, und wie Sprache einen Telefoncodec übersteht. Jedes Ergebnis kommt mit der Regel, gegen die es geprüft wurde, und mit der Zahl.",
    },
    labs: {
      heading: "Android-Labs auf Google Play",
      body: "Einzelne Mess-Apps von AudioLab für dein Handy.",
    },
    audiolaunch: {
      heading: "Audio-Launch",
      body: "Ein mobiles Musikstudio, mit Resonara: einer Spielwelt, in der du Sounddesign lernst.",
    },
    echo: {
      heading: "Eigener Agent",
      body: "Was ich selbst jeden Tag nutze.",
    },
    games: {
      heading: "Spiele",
      body: "Kleine Spiele, veröffentlicht unter NR-tainment.",
    },
  },
  apps: {
    audiolabLabs:
      "Sieben kostenlose Checks, die in deinem Browser laufen. Dein Audio bleibt auf deinem eigenen Gerät.",
    audiolabApi:
      "Dieselben Messungen als gehostete API, mit einer kostenlosen Stufe und bezahlten Paketen.",
    audiolabMcp:
      "Ein gehosteter MCP-Endpunkt, damit ein KI-Agent AudioLab als Tool nutzen kann.",
    audiolabNpm:
      "Der MCP-Server als npm-Paket für Claude, Cursor und andere Clients.",
    audiolabPypi: "Python-Paket für die API, seit 12. Oktober 2026.",
    audiolabLive: "Ein Live-Monitor für die Kommandozeile. Noch in Beta.",
    levellab: "Lautheitsmesser (LUFS). Auf Google Play, wird aktiv weiterentwickelt.",
    roomlab: "Akustik und Nachhall (RT60). Auf Google Play, wird aktiv weiterentwickelt.",
    noiselab: "Schallpegelmesser. Auf Google Play, wird aktiv weiterentwickelt.",
    tunelab: "Chromatische Stimm-App. Auf Google Play, wird aktiv weiterentwickelt.",
    miclab: "Mikrofon-Check. Auf Google Play, wird aber nicht weiterentwickelt.",
    signallab: "Tongenerator. Auf Google Play, wird aber nicht weiterentwickelt.",
    skilllab: "Gehörtraining. Auf Google Play, wird aber nicht weiterentwickelt.",
    hearlab: "Hörtest für audiologische Praxen. Nur in einem internen Test, nicht veröffentlicht.",
    audiolaunch:
      "Offener Test auf Google Play, jeder kann mitmachen. Die Website ist live.",
    echo: "Liest meine Mails und LinkedIn und bereitet Antworten vor. Verschickt nichts ohne meine Zustimmung. Nur für mich.",
    scalo: "Stimmumfang-Test. Offener Test auf Google Play.",
    sssst: "Interner Test auf Google Play.",
    hitmaker: "Läuft nur lokal, noch nicht veröffentlicht.",
  },
  numbers: {
    heading: "Nutzung und Wachstum",
    intro:
      "Nur Zahlen aus echten Quellen, jede mit Quelle und Datum. Nichts ist geschätzt. Auch eine kleine Zahl steht einfach dabei.",
    partialNote: "* Monat noch nicht vollständig",
    sourceLabel: "Quelle",
    countedLabel: "Gezählt am",
    methodLabel: "Wie gezählt",
    rows: {
      audiolabAccounts: {
        label: "AudioLab: neue Accounts pro Monat",
        method:
          "Anmeldungen pro Kalendermonat in der Account-Datenbank. Unsere zwei eigenen Accounts sind herausgenommen. Ein Testaccount mit einer anderen E-Mail-Adresse kann noch enthalten sein.",
      },
      audiolabApiExternal: {
        label: "AudioLab API: Analysen durch externe Accounts, letzte 30 Tage",
        method:
          "Mindestens 60 Analysen, von 16 externen Accounts (6. November bis 6. Dezember). Nicht mitgezählt: 194 Analysen von unseren eigenen Accounts und Schlüsseln, auch Schlüssel, die von unserer eigenen IP-Adresse erstellt wurden, und 296 Analysen über manuell ausgegebene Schlüssel, die wir niemandem sicher zuordnen können.",
      },
      audiolabLabSessions: {
        label: "AudioLab Browser-Labs: Besuche mit einem Messergebnis pro Monat",
        method:
          "Besuche, in denen jemand eine Messung im Browser abgeschlossen hat. Testaccounts sind ausgeschlossen. Seitenaufrufe und Besucher zeigen wir nicht: Die Seite misst ohne Cookies, deshalb lassen sie sich nicht zuverlässig zählen.",
      },
      labsInstalls: {
        label: "Android-Labs: neue Installationen pro Monat (alle acht Labs zusammen)",
        method:
          "Neue Installationen pro Gerät aus den Monatsberichten von Google Play. Der November läuft bis einschließlich 18. November. Am 18. November waren die Labs auf 969 Geräten installiert.",
      },
      audiolaunchInstalls: {
        label: "Audio-Launch: neue Installationen pro Monat (offener Test)",
        method:
          "Neue Installationen pro Gerät aus den Monatsberichten von Google Play. Der November läuft bis einschließlich 18. November. Am 18. November war die App auf 271 Geräten installiert.",
      },
      npmMcp: {
        label: "npm: Downloads von @audiolabtools/mcp-server pro Monat",
        method:
          "Die Downloadzählung der npm-Registry. Das sind Downloads, keine Nutzer: Bots, Mirrors, CI und unsere eigenen Installationen zählen mit.",
      },
      pypi: {
        label: "PyPI: Downloads von audiolabtools pro Monat",
        method:
          "pypistats.org, ohne Mirrors. Der Oktober beginnt am 12. Oktober, dem Tag des ersten Releases. Auch hier: Downloads, keine Nutzer.",
      },
    },
    omitted:
      "Bewusst nicht gezeigt: Zahlen der Spiele (zu klein oder nur ein interner Test), von HearLab und ECHO (intern) und ältere Retention-Zahlen von Audio-Launch.",
  },
};

export default de;
