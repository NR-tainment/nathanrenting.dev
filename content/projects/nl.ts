import type { ProjectsDict } from "./types";

const nl: ProjectsDict = {
  meta: {
    title: "Werk en status",
    description:
      "De apps van Nathan Renting met hun echte status (live, beta, intern of geparkeerd) en gebruikscijfers met bron en datum: AudioLab.tools, de Android-labs, Audio-Launch en de games.",
  },
  h1: "Werk en status",
  intro:
    "Wat er vandaag van mij draait, met de echte status: live (voor iedereen), beta (publiek, maar nog in test), intern (alleen een interne test of alleen voor mezelf) of geparkeerd (staat online, maar er wordt niet aan gebouwd).",
  howBuilt:
    "Alles hieronder is gebouwd met een AI-codeerassistent (Claude Code). Ik bepaal wat er gebouwd wordt, lees wat terugkomt en test het. Zonder die assistent schrijf ik zelf geen code.",
  asOfLabel: "Stand van 6 december 2026",
  statusLabels: {
    live: "Live",
    beta: "Beta",
    intern: "Intern",
    geparkeerd: "Geparkeerd",
  },
  groups: {
    audiolab: {
      heading: "AudioLab.tools",
      body: "Een onafhankelijk audiolab uit Eindhoven. Het meet wat een opname laat zien: loudness en true peak, clipping, ruis, uitval, de bandbreedte die echt in het bestand zit en hoe spraak een telefooncodec doorstaat. Elk resultaat komt met de regel waartegen het is getoetst en het getal.",
    },
    labs: {
      heading: "Android-labs op Google Play",
      body: "Losse meet-apps van AudioLab voor je telefoon.",
    },
    audiolaunch: {
      heading: "Audio-Launch",
      body: "Een mobiele muziekstudio, met Resonara: een spelwereld waarin je sound design leert.",
    },
    echo: {
      heading: "Eigen agent",
      body: "Wat ik zelf elke dag gebruik.",
    },
    games: {
      heading: "Games",
      body: "Kleine spellen, uitgebracht onder NR-tainment.",
    },
  },
  apps: {
    audiolabLabs:
      "Zeven gratis checks die in je browser draaien. Je audio blijft op je eigen toestel.",
    audiolabApi:
      "Dezelfde metingen als gehoste API, met een gratis laag en betaalde pakketten.",
    audiolabMcp:
      "Een gehost MCP-endpoint, zodat een AI-agent AudioLab als tool kan gebruiken.",
    audiolabNpm:
      "De MCP-server als npm-pakket voor Claude, Cursor en andere clients.",
    audiolabPypi: "Python-pakket voor de API, sinds 12 oktober 2026.",
    audiolabLive: "Een live monitor op de opdrachtregel. Nog in beta.",
    levellab: "Loudness-meter (LUFS). Op Google Play, er wordt actief aan gebouwd.",
    roomlab: "Akoestiek en nagalm (RT60). Op Google Play, er wordt actief aan gebouwd.",
    noiselab: "Geluidsniveaumeter. Op Google Play, er wordt actief aan gebouwd.",
    tunelab: "Chromatische stemapp. Op Google Play, er wordt actief aan gebouwd.",
    miclab: "Microfooncheck. Staat op Google Play, maar er wordt niet aan gebouwd.",
    signallab: "Toongenerator. Staat op Google Play, maar er wordt niet aan gebouwd.",
    skilllab: "Gehoortraining. Staat op Google Play, maar er wordt niet aan gebouwd.",
    hearlab: "Hoorcheck voor audiologiepraktijken. Alleen in een interne test, niet gepubliceerd.",
    audiolaunch:
      "Open test op Google Play, iedereen kan meedoen. De website staat live.",
    echo: "Leest mijn mail en LinkedIn door en zet antwoorden klaar. Verstuurt niets zonder mijn akkoord. Alleen voor mezelf.",
    scalo: "Zangbereiktest. Open test op Google Play.",
    sssst: "Interne test op Google Play.",
    hitmaker: "Draait alleen lokaal, nog niet gepubliceerd.",
  },
  numbers: {
    heading: "Gebruik en groei",
    intro:
      "Alleen cijfers uit echte bronnen, elk met bron en datum. Niets is geschat. Ook een klein cijfer staat er gewoon bij.",
    partialNote: "* maand nog niet compleet",
    sourceLabel: "Bron",
    countedLabel: "Geteld op",
    methodLabel: "Hoe geteld",
    rows: {
      audiolabAccounts: {
        label: "AudioLab: nieuwe accounts per maand",
        method:
          "Aanmeldingen per kalendermaand in de accountdatabase. Onze twee eigen accounts zijn eruit gehaald. Een testaccount op een ander e-mailadres kan erin zijn blijven staan.",
      },
      audiolabApiExternal: {
        label: "AudioLab API: analyses door externe accounts, laatste 30 dagen",
        method:
          "Minstens 60 analyses, van 16 externe accounts (6 november tot 6 december). Niet meegeteld: 194 analyses van onze eigen accounts en sleutels, ook sleutels die vanaf ons eigen IP-adres zijn aangemaakt, en 296 analyses via handmatig uitgegeven sleutels die we niet met zekerheid aan iemand kunnen toewijzen.",
      },
      audiolabLabSessions: {
        label: "AudioLab browserlabs: bezoeken met een meetresultaat per maand",
        method:
          "Bezoeken waarin iemand een meting in de browser afrondde. Testaccounts zijn uitgesloten. Paginaweergaven en bezoekers tonen we niet: de site meet zonder cookies, dus die zijn niet betrouwbaar te tellen.",
      },
      labsInstalls: {
        label: "Android-labs: nieuwe installaties per maand (alle acht labs samen)",
        method:
          "Nieuwe installaties per toestel uit de maandrapporten van Google Play. November loopt tot en met 18 november. Op 18 november stonden de labs op 969 toestellen.",
      },
      audiolaunchInstalls: {
        label: "Audio-Launch: nieuwe installaties per maand (open test)",
        method:
          "Nieuwe installaties per toestel uit de maandrapporten van Google Play. November loopt tot en met 18 november. Op 18 november stond de app op 271 toestellen.",
      },
      npmMcp: {
        label: "npm: downloads van @audiolabtools/mcp-server per maand",
        method:
          "De downloadtelling van het npm-register. Dat zijn downloads, geen gebruikers: bots, mirrors, CI en onze eigen installaties tellen mee.",
      },
      pypi: {
        label: "PyPI: downloads van audiolabtools per maand",
        method:
          "pypistats.org, zonder mirrors. Oktober begint op 12 oktober, de dag van de eerste release. Ook hier: downloads, geen gebruikers.",
      },
    },
    omitted:
      "Bewust niet getoond: cijfers van de games (te klein, of alleen een interne test), van HearLab en ECHO (intern) en oudere retentiecijfers van Audio-Launch.",
  },
};

export default nl;
