import type { AboutDict } from "./types";

const nl: AboutDict = {
  meta: {
    title: "Over mij",
    description:
      "Nathan Renting uit Eindhoven: AI-automatisering met agents en spraak- en audiokwaliteit meten. Oprichter van AudioLab.tools. Bouwt met Claude Code. Achtergrond in IT-support en muziekproductie.",
  },
  portraitAlt:
    "Hand-getekend chalk-portret van Nathan: kale buste met cyan headphones, vriendelijke smile, kleine waveform-doodle boven het hoofd.",
  h1: "Over mij",
  intro: {
    lead1: "Nathan Renting (officieel: Jonathan David Renting). ",
    leadHighlight: "Eindhoven",
    lead2: ".",
    p1: "Wat ik dagelijks doe: papa zijn. Daarbuiten muziek maken, luisteren, ademen, en kijken naar mijn aquarium met Afrikaanse weef-garnalen. Postzegeltuin met zon op het zuiden. Geniet meer van muziek dan van slaap. ;)",
    p2: "En AI-automatiseringen bouwen, samen met een AI-codeerassistent (Claude Code). Ik bepaal wat er gebouwd wordt, lees en test wat terugkomt en zorg dat het werkt voor de mensen die ermee moeten werken.",
    p3Highlight: "Zonder die assistent schrijf ik zelf geen code.",
    p3: " Dat zeg ik er liever meteen bij. Wat ik wel meebreng: weten wat er gebouwd moet worden, het geduld om te testen tot het klopt, en uitleggen wat het doet aan mensen die geen techneut zijn.",
    p4: "AI-tooling permanent open. Claude Code om te bouwen, Claude voor denkwerk, Perplexity voor onderzoek.",
    p5Before: "Wat ik zo gebouwd heb, met de echte status en gebruikscijfers, staat op ",
    p5LinkLabel: "de werkpagina",
    p5After: ".",
  },
  origin: {
    heading: "Waar ik vandaan kom",
    marginNote: "(geen rechte lijn, wel een rode draad)",
    p1: "Van mijn 18e tot ongeveer mijn 30e werkte ik in de entertainment-industrie. DJ, eventmanager, dancer. Daarnaast ruim tien jaar bezig met muziekproductie: deels onder eigen artiestennamen, deels als ghostproducer voor andere artiesten. Eigen artwork en video's erbij.",
    p2Before:
      "Daarna werkte ik jaren in IT- en cloudsupport. Daar leerde ik problemen uitzoeken die niet van mij waren, en techniek uitleggen aan mensen die er geen zin in hebben. ",
    p2Highlight: "Geen informaticaopleiding, geen ontwikkelaarscarrière",
    p2After: ".",
    p3: "Het idee voor Audio-Launch, een mobiele muziekstudio, heb ik sinds 2018. Pas met een AI-codeerassistent werd het een echte app; die staat nu in een open test op Google Play. Daarna volgde AudioLab.tools, een onafhankelijk audiolab dat meet wat een opname laat zien en of die aan je spec voldoet.",
    p4: "Wat dat alles oplevert: ik weet hoe audio hoort te klinken en wat een producer, podcaster of voice-team van een meting wil. Diezelfde blik gebruik ik bij automatisering: eerst snappen wie ermee moet werken, dan pas bouwen.",
  },
  now: {
    heading: "Wat er nu draait",
    p1: "ECHO is mijn eigen agent. Hij leest mijn mail en LinkedIn door en zet antwoorden klaar, en verstuurt niets zonder mijn akkoord. Hij draait op mijn eigen werkplek en is alleen voor mezelf.",
    p2: "Daarnaast: AudioLab.tools met de browserlabs, de API en de MCP-server, de Android-labs op Google Play, Audio-Launch in open test en een paar kleine games. Per app staat de status op de werkpagina.",
  },
  stack: {
    heading: "Gereedschap",
    entries: [
      {
        heading: "Bouwen",
        body: "Claude Code, elke dag. Ik beschrijf wat er moet komen, lees wat terugkomt en test het op echte toestellen en echte bestanden.",
      },
      {
        heading: "Agents",
        body: "MCP om agents aan mail, agenda en andere systemen te koppelen. Claude voor het denkwerk, lokale modellen (Ollama) waar dat kan.",
      },
      {
        heading: "Audio",
        body: "Ruim tien jaar muziekproductie. Ik weet wat een meting moet zeggen en hoe ik een uitkomst controleer met mijn oren en met referentiebestanden.",
      },
      {
        heading: "Data en hosting",
        body: "Supabase in de EU (Frankfurt), Vercel, Stripe, Sentry. Ik kies wat er gebruikt wordt; de assistent richt het in, ik controleer het.",
      },
      {
        heading: "Support",
        body: "Jaren IT- en cloudsupport, Microsoft 365. Uitzoeken waarom iets niet werkt, en het uitleggen.",
      },
      {
        heading: "Hardware",
        body: "Werkplek: Ryzen 7 3700X met RX 6650 XT (8GB), Windows. ECHO draait hier. Een tweede, oudere AMD-machine is mijn Linux-testbak.",
      },
    ],
  },
  approach: {
    heading: "Hoe ik in projecten zit",
    marginNote: "(eerlijk = minder verrassingen later)",
    p1Before:
      "Eerlijk over wat werkt en wat niet. Geen “klaar in 2 weken” als het 4 weken is. ",
    p1Highlight:
      "Liever vroeg een lelijke versie die werkt dan een mooie roadmap die nooit gebouwd wordt",
    p1After: ".",
    p2: "Eerlijk over hoe ik bouw. Ik werk met een AI-codeerassistent en zeg dat vooraf. Wat ik lever, heb ik zelf gelezen en getest.",
    p3: "EU-eerst voor klantdata. Supabase in Frankfurt, Sentry in de EU, een verwerkingsregister dat ook echt bijgehouden wordt. Gewoon waar mijn gebruikers en ik wonen.",
  },
};

export default nl;
