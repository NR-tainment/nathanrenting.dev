import type { HireDict } from "./types";

const nl: HireDict = {
  meta: {
    title: "Huur me in",
    description:
      "ZZP-inhuur via eenmanszaak, 2-3 dagen per week, €110-130/u. AI-automatisering met agents en spraak- en audiokwaliteit meten. Ook open voor een voltijdrol.",
  },
  h1: "Huur me in",
  availability: "Beschikbaar · 2-3 dagen per week · open voor voltijd",
  what: {
    heading: "Wat ik voor klanten doe",
    lead: "Klussen waar het team klein is, of waar het team eigenlijk gewoon jij bent. Ik bouw met een AI-codeerassistent (Claude Code): ik bepaal wat er gebouwd wordt, lees en test wat terugkomt en zorg dat het werkt. Zonder die assistent schrijf ik zelf geen code. Waar ik je mee help:",
    bullets: [
      {
        strong: "Een proces automatiseren met AI-agents.",
        body: "Mail, leads, rapportages, koppelingen via MCP. Zo opgezet dat een mens akkoord geeft voordat er iets de deur uit gaat.",
      },
      {
        strong: "Claude Code in je team.",
        body: "Laten zien hoe je met een codeerassistent bouwt, wat je wel en niet aan hem overlaat en hoe je controleert wat terugkomt.",
      },
      {
        strong: "Spraak- en audiokwaliteit meten.",
        body: "Voor voice-agents, callcenters en podcasts: loudness, clipping, ruis, uitval en wat een telefooncodec met spraak doet. Met AudioLab.tools, en met ruim tien jaar muziekproductie als oor.",
      },
      {
        strong: "Techniek uitleggen.",
        body: "Aan mensen die geen techneut zijn. Dat leerde ik in jaren IT- en cloudsupport.",
      },
    ],
  },
  practical: {
    heading: "Praktisch",
    marginNote: "(deze tabel is de afspraak. geen kleine lettertjes)",
    rows: [
      {
        label: "Beschikbaarheid",
        body: "2-3 dagen per week. Plek is op dit moment open.",
      },
      {
        label: "Tarief",
        highlight: "€110-130/u ZZP",
        body: ". Langere engagements bespreekbaar met korting.",
      },
      {
        label: "Inhuurvorm",
        body: "ZZP-inhuur via mijn eenmanszaak. NL-facturen met BTW. Daarnaast sta ik open voor een voltijdrol bij het juiste team.",
      },
      {
        label: "Locatie",
        body: "Remote vanuit Eindhoven, of op locatie in de regio.",
      },
      {
        label: "Hoe ik bouw",
        body: "Met Claude Code. Ik bepaal wat er gebouwd wordt, lees en test wat terugkomt. Zonder die assistent schrijf ik zelf geen code.",
      },
      {
        label: "Wat ik niet doe",
        body: "Klussen waarvoor je iemand zoekt die zelf, zonder assistent, code schrijft. Generieke CMS-bouw.",
      },
    ],
  },
  start: {
    heading: "Hoe te starten",
    steps: [
      {
        strong: "Schrijf me wat.",
        body: "Wat het probleem is, ruwe vorm van wat je zoekt, tijdshorizon. Eén alinea is genoeg.",
      },
      {
        strong: "Korte call (~30 min).",
        body: "Klikt het, scopen we het. Klikt het niet, zeg ik dat ook.",
      },
      {
        strong: "Eén betaalde week eerst.",
        body: "Voor langere engagements: één week werken om het ritme te checken voordat we doortrekken.",
      },
    ],
  },
  contact: {
    heading: "Schrijf me wat",
    body: "Eén alinea is genoeg. Wat het probleem is, ruwe vorm van wat je zoekt, tijdshorizon. Ik reageer meestal binnen één werkdag.",
    marginNote: "(alles hierboven is hoe ik werk. geen verkooppraat)",
  },
  form: {
    nameLabel: "naam",
    namePlaceholder: "hoe heet je?",
    emailLabel: "email",
    emailPlaceholder: "zodat ik kan reageren",
    messageLabel: "wat je nodig hebt",
    messagePlaceholder: "kort: wat is het probleem, ruwe vorm van wat je zoekt, tijdshorizon...",
    honeypot: "Website (laat leeg)",
    submit: "versturen →",
    submitting: "versturen...",
    altMail: "of mail",
    altMailLink: "direct",
    successTitle: "✓ ontvangen",
    successBody: "Reactie meestal binnen één werkdag.",
    urgent: "Bij urgentie:",
    errorMail: "Of mail direct:",
    errors: {
      rateLimited: "Te veel pogingen. Wacht even en probeer opnieuw.",
      invalid: "Controleer je naam, e-mailadres en bericht (minimaal 10 tekens).",
      failed: "Het versturen is niet gelukt.",
    },
  },
};

export default nl;
