import type { AboutDict } from "./types";

const de: AboutDict = {
  meta: {
    title: "Über mich",
    description:
      "Nathan Renting aus Eindhoven: KI-Automatisierung mit Agenten und Messung von Sprach- und Audioqualität. Gründer von AudioLab.tools. Baut mit Claude Code. Hintergrund in IT-Support und Musikproduktion.",
  },
  portraitAlt:
    "Handgezeichnetes Kreide-Porträt von Nathan: kahle Büste mit cyanfarbenen Kopfhörern, freundliches Lächeln, kleine Waveform-Kritzelei über dem Kopf.",
  h1: "Über mich",
  intro: {
    lead1: "Nathan Renting (offiziell: Jonathan David Renting). ",
    leadHighlight: "Eindhoven",
    lead2: ".",
    p1: "Was ich jeden Tag mache: Papa sein. Daneben Musik machen, hören, atmen und mein Aquarium mit afrikanischen Filtergarnelen beobachten. Ein Briefmarken-Garten mit Sonne im Süden. Ich genieße Musik mehr als Schlaf. ;)",
    p2: "Und KI-Automatisierungen bauen, zusammen mit einem KI-Coding-Assistenten (Claude Code). Ich lege fest, was gebaut wird, lese und teste, was zurückkommt, und sorge dafür, dass es für die Menschen funktioniert, die damit arbeiten müssen.",
    p3Highlight: "Ohne diesen Assistenten schreibe ich selbst keinen Code.",
    p3: " Das sage ich lieber gleich dazu. Was ich mitbringe: zu wissen, was gebaut werden muss, die Geduld, zu testen, bis es stimmt, und zu erklären, was es tut, für Leute, die keine Techniker sind.",
    p4: "KI-Tooling permanent offen. Claude Code zum Bauen, Claude zum Nachdenken, Perplexity für Recherche.",
    p5Before: "Was ich so gebaut habe, mit echtem Status und Nutzungszahlen, steht auf ",
    p5LinkLabel: "der Arbeitsseite",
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
    p3: "Die Idee für Audio-Launch, ein mobiles Musikstudio, habe ich seit 2018. Erst mit einem KI-Coding-Assistenten wurde daraus eine echte App; sie ist jetzt in einem offenen Test auf Google Play. Danach kam AudioLab.tools, ein unabhängiges Audiolabor, das misst, was eine Aufnahme zeigt und ob sie deiner Spezifikation entspricht.",
    p4: "Was das alles bringt: Ich weiß, wie Audio klingen soll und was ein Producer, Podcaster oder Voice-Team von einer Messung erwartet. Denselben Blick nutze ich bei der Automatisierung: erst verstehen, wer damit arbeiten muss, dann bauen.",
  },
  now: {
    heading: "Was gerade läuft",
    p1: "ECHO ist mein eigener Agent. Er liest meine Mails und LinkedIn, bereitet Antworten vor und verschickt nichts ohne meine Zustimmung. Er läuft an meinem eigenen Arbeitsplatz und ist nur für mich.",
    p2: "Daneben: AudioLab.tools mit den Browser-Labs, der API und dem MCP-Server, die Android-Labs auf Google Play, Audio-Launch im offenen Test und ein paar kleine Spiele. Der Status jeder App steht auf der Arbeitsseite.",
  },
  stack: {
    heading: "Werkzeug",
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
        body: "Arbeitsplatz: Ryzen 7 3700X mit RX 6650 XT (8GB), Windows. ECHO läuft hier. Eine zweite, ältere AMD-Maschine ist mein Linux-Testrechner.",
      },
    ],
  },
  approach: {
    heading: "Wie ich in Projekten arbeite",
    marginNote: "(ehrlich = weniger Überraschungen später)",
    p1Before:
      "Ehrlich darüber, was funktioniert und was nicht. Kein „fertig in 2 Wochen“, wenn es 4 Wochen sind. ",
    p1Highlight:
      "Lieber früh eine hässliche Version, die funktioniert, als eine schöne Roadmap, die nie gebaut wird",
    p1After: ".",
    p2: "Ehrlich darüber, wie ich baue. Ich arbeite mit einem KI-Coding-Assistenten und sage das vorher. Was ich liefere, habe ich selbst gelesen und getestet.",
    p3: "EU zuerst für Kundendaten. Supabase in Frankfurt, Sentry in der EU, ein Verarbeitungsverzeichnis, das auch wirklich gepflegt wird. Einfach dort, wo meine Nutzer und ich wohnen.",
  },
};

export default de;
