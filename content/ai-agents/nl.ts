import type { AiAgentsDict } from "./types";

const nl: AiAgentsDict = {
  meta: {
    title: "AI-automatisering met agents · freelance, Eindhoven en EU remote",
    description:
      "Een proces automatiseren met AI-agents: mail, leads, rapportages, koppelingen via MCP. Gebouwd met Claude Code, getest en uitgelegd door Nathan Renting. ZZP-inhuur, Eindhoven en EU remote.",
  },
  eyebrow: "Dienst · AI-automatisering",
  h1Lead: "AI-automatisering met agents. ",
  h1Accent: "Met een mens die akkoord geeft",
  h1Tail: ".",
  intro:
    "Ik automatiseer processen met AI-agents, samen met een AI-codeerassistent (Claude Code). Ik bepaal wat er gebouwd wordt, lees en test wat terugkomt en zorg dat het werkt voor de mensen die ermee moeten werken. Zonder die assistent schrijf ik zelf geen code. Beschikbaar 2-3 dagen per week, vanuit Eindhoven.",
  ctaPrimary: "Plan een call →",
  ctaSecondary: "Zie ECHO, mijn eigen agent",
  help: {
    heading: "Waar ik mee help",
    lead: "Het soort werk waar een agent echt tijd scheelt:",
    bullets: [
      {
        strong: "Mail en berichten.",
        body: "Binnenkomende mail doorlezen, sorteren en een antwoord klaarzetten. Jij leest het en drukt zelf op verzenden.",
      },
      {
        strong: "Leads en opvolging.",
        body: "Bijhouden wie wat vroeg, wie nog antwoord moet krijgen en wat de volgende stap is.",
      },
      {
        strong: "Rapportages.",
        body: "Cijfers uit een paar systemen bij elkaar zetten in een vast overzicht, met de bron erbij.",
      },
      {
        strong: "Koppelingen via MCP.",
        body: "Een agent laten werken met je mail, agenda, CRM of eigen systemen, met alleen de rechten die nodig zijn.",
      },
      {
        strong: "Claude Code in je team.",
        body: "Laten zien hoe je met een codeerassistent bouwt, wat je eraan overlaat en hoe je controleert wat terugkomt.",
      },
    ],
  },
  stack: {
    heading: "Waarmee ik werk",
    leadHighlight: "Het gereedschap volgt het probleem",
    leadAfter: ". Dit gebruik ik het meest:",
    rows: [
      {
        label: "Bouwen",
        body: "Claude Code. Ik beschrijf wat er moet komen, lees wat terugkomt en test het.",
      },
      {
        label: "Modellen",
        body: "Anthropic Claude. Lokale modellen (Ollama) voor eenvoudige taken die op je eigen machine kunnen blijven.",
      },
      {
        label: "Koppelen",
        body: "MCP, zodat een agent met bestaande systemen kan werken in plaats van ernaast.",
      },
      {
        label: "Hosting",
        body: "In de EU waar het kan: Supabase in Frankfurt, Sentry EU.",
      },
      {
        label: "Niet",
        body: "Geen agent die zelfstandig mailt, betaalt of verstuurt zonder dat een mens akkoord geeft.",
      },
    ],
  },
  proof: {
    heading: "Voorbeeld: ECHO",
    marginNote: "(live te zien in een call)",
    p1: "Ik gebruik zelf elke dag een agent. ECHO leest mijn mail en LinkedIn door en zet antwoorden klaar. Hij verstuurt niets zonder mijn akkoord. Gebouwd met Claude Code, alleen voor mezelf.",
    p2Before: "Wat ECHO me geleerd heeft voor klantwerk: ",
    p2Highlight: "een agent is pas nuttig als je hem durft te vertrouwen",
    p2After:
      ". Daarom bouw ik altijd een moment in waarop een mens meekijkt, en test ik met echte voorbeelden voordat iets in gebruik gaat.",
    link: "→ Bekijk de status van ECHO en mijn andere apps",
  },
  forWho: {
    heading: "Voor wie dit het beste werkt",
    bullets: [
      {
        strong: "MKB met handwerk dat blijft liggen",
        body: ": mail, opvolging, rapportages. Werk waar geen team voor is.",
      },
      {
        strong: "Teams die met Claude Code willen beginnen",
        body: " en willen zien hoe dat in de praktijk gaat, inclusief waar het misgaat.",
      },
      {
        strong: "Voice- en spraakteams",
        body: " die willen weten of hun probleem in de audio zit of in het model. Daar meet AudioLab.tools.",
      },
    ],
  },
  how: {
    heading: "Hoe het werkt",
    marginNote: "(eerlijk = minder verrassingen later)",
    steps: [
      {
        strong: "Korte mail of bericht.",
        body: "Wat het probleem is, ruwe vorm van wat je zoekt, tijdshorizon. Eén alinea is genoeg.",
      },
      {
        strong: "Call van 30 minuten.",
        body: "Klikt het, scopen we het. Klikt het niet, zeg ik dat ook. ECHO laat ik live zien als je dat wil.",
      },
      {
        strong: "Eén betaalde week eerst.",
        body: "Voor langere klussen: één week werken om het ritme te checken voordat we doortrekken.",
      },
    ],
  },
  cta: {
    heading: "Klaar om te starten?",
    body: "Tarief, beschikbaarheid en het formulier staan op de inhuurpagina. Beschikbaar 2-3 dagen per week, remote vanuit Eindhoven of op locatie in de regio. Daarnaast sta ik open voor een voltijdrol bij het juiste team.",
    link: "→ Naar /hire (tarief + contact)",
  },
};

export default nl;
