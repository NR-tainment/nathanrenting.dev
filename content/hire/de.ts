import type { HireDict } from "./types";

const de: HireDict = {
  meta: {
    title: "Mich buchen",
    description:
      "Freelance-Einsatz über mein Einzelunternehmen, 2-3 Tage pro Woche, €110-130/Std. KI-Automatisierung mit Agenten und Messung von Sprach- und Audioqualität. Auch offen für eine Vollzeitstelle.",
  },
  h1: "Mich buchen",
  availability: "Verfügbar · 2-3 Tage pro Woche · offen für Vollzeit",
  what: {
    heading: "Was ich für Kunden mache",
    lead: "Aufgaben für kleine Teams, oder für Teams, die eigentlich nur aus dir bestehen. Ich baue mit einem KI-Coding-Assistenten (Claude Code): Ich lege fest, was gebaut wird, lese und teste, was zurückkommt, und sorge dafür, dass es funktioniert. Ohne diesen Assistenten schreibe ich selbst keinen Code. Wobei ich dir helfe:",
    bullets: [
      {
        strong: "Einen Prozess mit KI-Agenten automatisieren.",
        body: "Mails, Leads, Berichte, Anbindungen über MCP. So aufgesetzt, dass ein Mensch freigibt, bevor etwas rausgeht.",
      },
      {
        strong: "Claude Code in deinem Team.",
        body: "Zeigen, wie man mit einem Coding-Assistenten baut, was man ihm überlässt und was nicht, und wie man prüft, was zurückkommt.",
      },
      {
        strong: "Sprach- und Audioqualität messen.",
        body: "Für Voice-Agenten, Callcenter und Podcasts: Lautheit, Clipping, Rauschen, Aussetzer und was ein Telefoncodec mit Sprache macht. Mit AudioLab.tools und einem Ohr, geschult durch gut zehn Jahre Musikproduktion.",
      },
      {
        strong: "Technik erklären.",
        body: "Für Leute, die keine Techniker sind. Das habe ich in Jahren im IT- und Cloud-Support gelernt.",
      },
    ],
  },
  practical: {
    heading: "Praktisch",
    marginNote: "(diese Tabelle gilt. kein Kleingedrucktes)",
    rows: [
      {
        label: "Verfügbarkeit",
        body: "2-3 Tage pro Woche. Aktuell ist ein Platz frei.",
      },
      {
        label: "Honorar",
        highlight: "€110-130/Std. freiberuflich",
        body: ". Für längere Einsätze ist ein Rabatt verhandelbar.",
      },
      {
        label: "Einsatzform",
        body: "Freelance-Einsatz über mein Einzelunternehmen. Rechnungen aus den Niederlanden, mit Mehrwertsteuer. Außerdem bin ich offen für eine Vollzeitstelle im richtigen Team.",
      },
      {
        label: "Standort",
        body: "Remote aus Eindhoven oder vor Ort in der Region.",
      },
      {
        label: "Wie ich baue",
        body: "Mit Claude Code. Ich lege fest, was gebaut wird, lese und teste, was zurückkommt. Ohne diesen Assistenten schreibe ich selbst keinen Code.",
      },
      {
        label: "Was ich nicht mache",
        body: "Aufträge, für die du jemanden suchst, der ohne Assistenten selbst Code schreibt. CMS-Websites von der Stange.",
      },
    ],
  },
  start: {
    heading: "Wie es losgeht",
    steps: [
      {
        strong: "Schreib mir kurz.",
        body: "Worum es geht, grob umrissen, was du suchst, und dein Zeitrahmen. Ein Absatz reicht.",
      },
      {
        strong: "Kurzes Gespräch (~30 Min.).",
        body: "Passt es, legen wir den Umfang fest. Passt es nicht, sage ich das auch.",
      },
      {
        strong: "Zuerst eine bezahlte Woche.",
        body: "Für längere Einsätze: eine Woche Arbeit, um zu sehen, ob der Rhythmus passt, bevor wir weitermachen.",
      },
    ],
  },
  contact: {
    heading: "Schreib mir kurz",
    body: "Ein Absatz reicht: worum es geht, grob umrissen, was du suchst, und dein Zeitrahmen. Ich antworte meist innerhalb eines Werktags.",
    marginNote: "(alles oben ist meine Arbeitsweise. kein Verkaufsgerede)",
  },
  form: {
    nameLabel: "name",
    namePlaceholder: "wie heißt du?",
    emailLabel: "e-mail",
    emailPlaceholder: "damit ich antworten kann",
    messageLabel: "was du brauchst",
    messagePlaceholder: "kurz: worum es geht, was du ungefähr suchst, Zeitrahmen...",
    honeypot: "Website (leer lassen)",
    submit: "senden →",
    submitting: "wird gesendet...",
    altMail: "oder per Mail",
    altMailLink: "direkt",
    successTitle: "✓ erhalten",
    successBody: "Ich antworte meist innerhalb eines Werktags.",
    urgent: "Wenn es eilt:",
    errorMail: "Oder schreib direkt per Mail:",
    errors: {
      rateLimited: "Zu viele Versuche. Warte kurz und versuche es erneut.",
      invalid: "Bitte prüfe Name, E-Mail und Nachricht (mindestens 10 Zeichen).",
      failed: "Das Senden hat nicht geklappt.",
    },
  },
};

export default de;
