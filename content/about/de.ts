import type { AboutDict } from "./types";

const de: AboutDict = {
  meta: {
    title: "Über mich",
    description:
      "Nathan Renting aus Eindhoven: KI-Automatisierung mit Agenten und Messung von Sprach- und Audioqualität. Gründer von AudioLab.tools. Baut mit Claude Code. Hintergrund in IT-Support und Musikproduktion.",
  },
  portraitAlt:
    "Handgezeichnetes Kreide-Porträt von Nathan: Büste mit Glatze und cyanfarbenen Kopfhörern, freundliches Lächeln, kleine Wellenform-Kritzelei über dem Kopf.",
  h1: "Über mich",
  intro: {
    lead1: "Nathan Renting (offiziell: Jonathan David Renting). ",
    leadHighlight: "Eindhoven",
    lead2: ".",
    p1: "Was ich jeden Tag mache: Papa sein. Daneben Musik machen, hören, atmen und mein Aquarium mit afrikanischen Filtergarnelen beobachten. Ein handtuchgroßer Garten mit Südlage. Ich genieße Musik mehr als Schlaf. ;)",
    p2: "Und KI-Automatisierungen bauen, zusammen mit einem KI-Coding-Assistenten (Claude Code). Ich lege fest, was gebaut wird, lese und teste, was zurückkommt, und sorge dafür, dass es für die Menschen funktioniert, die damit arbeiten müssen.",
    p3Highlight: "Ohne diesen Assistenten schreibe ich selbst keinen Code.",
    p3: " Das sage ich lieber gleich dazu. Was ich mitbringe: das Wissen, was gebaut werden muss, die Geduld, zu testen, bis es stimmt, und die Fähigkeit, Nicht-Technikern zu erklären, was es tut.",
    p4: "KI-Tools sind bei mir immer offen. Claude Code zum Bauen, Claude zum Nachdenken, Perplexity für Recherche.",
    p5Before: "Was ich so gebaut habe, mit echtem Status und Nutzungszahlen, steht auf ",
    p5LinkLabel: "der Projektseite",
    p5After: ".",
  },
  origin: {
    heading: "Wo ich herkomme",
    marginNote: "(keine gerade Linie, aber ein roter Faden)",
    p1: "Von meinem 18. bis etwa zu meinem 30. Lebensjahr habe ich in der Entertainment-Branche gearbeitet. DJ, Eventmanager, Tänzer. Daneben gut zehn Jahre Musikproduktion: teils unter eigenen Künstlernamen, teils als Ghostproducer für andere Künstler. Eigenes Artwork und eigene Videos dazu.",
    p2Before:
      "Danach habe ich jahrelang im IT- und Cloud-Support gearbeitet. Dort habe ich gelernt, Probleme zu lösen, die nicht meine waren, und Technik Leuten zu erklären, die keine Lust darauf haben. ",
    p2Highlight: "Kein Informatikstudium, keine Entwicklerkarriere",
    p2After: ".",
    p3: "Die Idee zu Audio-Launch, einem mobilen Musikstudio, trage ich seit 2018 mit mir herum. Erst mit einem KI-Coding-Assistenten wurde daraus eine echte App; sie ist jetzt im offenen Test auf Google Play. Danach kam AudioLab.tools, ein unabhängiges Audiolabor, das misst, was in einer Aufnahme steckt und ob sie deiner Spezifikation entspricht.",
    p4: "Was mir das alles bringt: Ich weiß, wie Audio klingen soll und was ein Producer, Podcaster oder Voice-Team von einer Messung erwartet. Denselben Blick nutze ich bei der Automatisierung: erst verstehen, wer damit arbeiten muss, dann bauen.",
  },
  now: {
    heading: "Was gerade läuft",
    p1: "ECHO ist mein eigener Agent. Er liest meine Mails und LinkedIn, bereitet Antworten vor und verschickt nichts ohne meine Freigabe. Er läuft auf meinem eigenen Rechner und ist nur für mich gedacht.",
    p2: "Daneben: AudioLab.tools mit den Browser-Labs, der API und dem MCP-Server, die Android-Labs auf Google Play, Audio-Launch im offenen Test und ein paar kleine Spiele. Der Status jeder App steht auf der Projektseite.",
  },
  stack: {
    heading: "Werkzeuge",
    entries: [
      {
        heading: "Bauen",
        body: "Claude Code, jeden Tag. Ich beschreibe, was entstehen soll, lese, was zurückkommt, und teste es auf echten Geräten und mit echten Dateien.",
      },
      {
        heading: "Agenten",
        body: "MCP, um Agenten an Mail, Kalender und andere Systeme anzubinden. Claude fürs Nachdenken, lokale Modelle (Ollama), wo es geht.",
      },
      {
        heading: "Audio",
        body: "Gut zehn Jahre Musikproduktion. Ich weiß, was eine Messung aussagen muss und wie ich ein Ergebnis mit meinen Ohren und mit Referenzdateien prüfe.",
      },
      {
        heading: "Daten und Hosting",
        body: "Supabase in der EU (Frankfurt), Vercel, Stripe, Sentry. Ich wähle aus, was verwendet wird; der Assistent richtet es ein, ich prüfe es.",
      },
      {
        heading: "Support",
        body: "Jahre im IT- und Cloud-Support, Microsoft 365. Herausfinden, warum etwas nicht funktioniert, und es erklären.",
      },
      {
        heading: "Hardware",
        body: "Arbeitsrechner: Ryzen 7 3700X mit RX 6650 XT (8GB), Windows. ECHO läuft hier. Eine zweite, ältere AMD-Maschine ist mein Linux-Testrechner.",
      },
    ],
  },
  approach: {
    heading: "Wie ich in Projekten arbeite",
    marginNote: "(ehrlich = weniger Überraschungen später)",
    p1Before:
      "Ich sage ehrlich, was funktioniert und was nicht. Kein „fertig in 2 Wochen“, wenn es 4 Wochen sind. ",
    p1Highlight:
      "Lieber früh eine hässliche Version, die funktioniert, als eine schöne Roadmap, die nie gebaut wird",
    p1After: ".",
    p2: "Ich sage ehrlich, wie ich baue. Ich arbeite mit einem KI-Coding-Assistenten und sage das vorher. Was ich liefere, habe ich selbst gelesen und getestet.",
    p3: "Bei Kundendaten zuerst die EU. Supabase in Frankfurt, Sentry in der EU, ein Verarbeitungsverzeichnis, das auch wirklich gepflegt wird. Einfach dort, wo meine Nutzer und ich leben.",
  },
};

export default de;
