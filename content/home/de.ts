import type { HomeDict } from "./types";

const de: HomeDict = {
  meta: {
    title: "Nathan Renting · KI-Automatisierung (Agenten) · Sprach- und Audioqualität",
  },
  hero: {
    availability: "Verfügbar · freiberuflich 2-3 Tage pro Woche · offen für Vollzeit",
    headlineLead: "KI-Automatisierung mit ",
    headlineUnderline: "Agenten.",
    headlineAfterDoodle: " ",
    headlineAccent1: "Sprach- und Audioqualität",
    headlineMid: " ",
    headlineAccent2: "messen",
    headlineTail: ". Aus Eindhoven.",
    intro:
      "Ich baue mit einem KI-Coding-Assistenten (Claude Code). Ich lege fest, was gebaut wird, lese, was zurückkommt, und teste es. Ohne diesen Assistenten schreibe ich selbst keinen Code. So entstand AudioLab.tools, ein unabhängiges Audiolabor mit Accounts, einer API und einem MCP-Server, dazu Android-Apps auf Google Play.",
    ctaPrimary: "Sieh dir an, was läuft →",
    ctaSecondary: "Mich buchen",
    marginNote: "(Status und Zahlen stehen auf der Projektseite)",
  },
  work: {
    heading: "Was läuft",
    marginNote: "(echter Status, keine Roadmap)",
    statusLink: "→ Alle Apps mit Status und Nutzungszahlen",
  },
  projects: {
    audiolab: {
      href: "/projects#audiolab",
      title: "AudioLab.tools",
      oneLiner:
        "Unabhängiges Audiolabor. Kostenlose Checks im Browser, eine API, ein MCP-Server und Pakete auf npm und PyPI. Misst, was in einer Aufnahme steckt und ob sie deiner Spezifikation entspricht.",
      tags: ["Browser-Labs", "API", "MCP"],
      status: "Live",
      externalUrl: "https://audiolab.tools",
    },
    labs: {
      href: "/projects#labs",
      title: "Android-Labs",
      oneLiner:
        "Mess-Apps von AudioLab auf Google Play. LevelLab, RoomLab, NoiseLab und TuneLab sind live und werden weiterentwickelt; MicLab, SignalLab und SkillLab sind live, aber pausiert.",
      tags: ["Android", "Google Play"],
      status: "Live",
    },
    audiolaunch: {
      href: "/projects#audiolaunch",
      title: "Audio-Launch",
      oneLiner:
        "Mobiles Musikstudio mit Resonara, einer Spielwelt, in der du Sounddesign lernst. Offener Test auf Google Play.",
      tags: ["Android", "Musik"],
      status: "Beta",
      externalUrl: "https://audio-launch.com",
    },
    echo: {
      href: "/projects#echo",
      title: "ECHO",
      oneLiner:
        "Mein eigener Agent. Liest meine Mails und LinkedIn und bereitet Antworten vor. Verschickt nichts ohne meine Freigabe.",
      tags: ["Agenten", "MCP"],
      status: "Intern",
    },
    games: {
      href: "/projects#games",
      title: "Spiele",
      oneLiner:
        "Scalo (Stimmumfang-Test) und Sssst (Murmel-Labyrinth) gibt es als Beta auf Google Play. Hitmaker ist noch nicht veröffentlicht.",
      tags: ["Android", "Spiele"],
      status: "Beta",
    },
  },
  bring: {
    heading: "Wie ich arbeite",
    highlight: "Ehrlich vorweg",
    body:
      ": Ich baue mit Claude Code, und das sage ich lieber gleich dazu. Meine Arbeit steckt in dem, was drumherum passieren muss: festlegen, was gebaut wird, lesen und testen, was zurückkommt, und dafür sorgen, dass es für die Menschen funktioniert, die damit arbeiten müssen. Technik für Leute erklären, die keine Techniker sind, habe ich in meinen Jahren im IT- und Cloud-Support gelernt. Audio kenne ich aus gut zehn Jahren Musikproduktion.",
  },
  faqHeading: "Häufig gestellte Fragen",
  faq: [
    {
      q: "Was macht Nathan Renting?",
      a: "Ich baue KI-Automatisierungen mit Agenten und messe Sprach- und Audioqualität, für Voice-Agenten, Callcenter und Podcasts. Ich bin der Gründer von AudioLab.tools, einem unabhängigen Audiolabor aus Eindhoven.",
    },
    {
      q: "Schreibt Nathan selbst Code?",
      a: "Nein. Ich baue mit einem KI-Coding-Assistenten (Claude Code). Ich lege fest, was gebaut wird, lese und teste, was zurückkommt, und sorge dafür, dass es funktioniert. Ohne diesen Assistenten schreibe ich selbst keinen Code.",
    },
    {
      q: "Ist Nathan für freiberufliche Aufträge verfügbar?",
      a: "Ja. Ich bin als Freelancer verfügbar, 2-3 Tage pro Woche, remote oder vor Ort in der Region Eindhoven. Außerdem bin ich offen für eine Vollzeitstelle im richtigen Team.",
    },
    {
      q: "Wobei hilft Nathan?",
      a: "Einen Prozess mit KI-Agenten automatisieren: Mails, Leads, Berichte und Anbindungen über MCP. Sprach- und Audioqualität messen für Voice-Agenten, Callcenter und Podcasts. Und Technik für Leute erklären, die keine Techniker sind.",
    },
    {
      q: "Wie steht es um Nathans Apps?",
      a: "Auf der Projektseite stehen pro App der echte Status (live, Beta, intern oder pausiert) und die Nutzungszahlen, jeweils mit Quelle und Datum.",
    },
    {
      q: "Was kostet eine Zusammenarbeit mit Nathan?",
      a: "Richtwert €110-130 pro Stunde. Projektpreise sind verhandelbar, je nach Umfang und Dauer.",
    },
  ],
  cta: {
    body:
      "Offen für freiberufliche Aufträge, 2-3 Tage pro Woche. Remote aus Eindhoven oder vor Ort in der Region. Außerdem bin ich offen für eine Vollzeitstelle im richtigen Team.",
    link: "→ So kannst du mich buchen",
  },
};

export default de;
