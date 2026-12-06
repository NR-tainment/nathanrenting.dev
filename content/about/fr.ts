import type { AboutDict } from "./types";

const fr: AboutDict = {
  meta: {
    title: "À propos",
    description:
      "Nathan Renting, d'Eindhoven : automatisation IA avec des agents et mesure de la qualité de la voix et de l'audio. Fondateur d'AudioLab.tools. Construit avec Claude Code. Parcours en support IT et en production musicale.",
  },
  portraitAlt:
    "Portrait à la craie dessiné à la main de Nathan : buste chauve avec un casque cyan, sourire amical, petit gribouillis de waveform au-dessus de la tête.",
  h1: "À propos",
  intro: {
    lead1: "Nathan Renting (officiellement : Jonathan David Renting). ",
    leadHighlight: "Eindhoven",
    lead2: ".",
    p1: "Ce que je fais au quotidien : être papa. À côté de ça, faire de la musique, écouter, respirer et regarder mon aquarium rempli de crevettes filtreuses africaines. Un jardin grand comme un timbre, exposé plein sud. J'apprécie la musique plus que le sommeil. ;)",
    p2: "Et construire des automatisations IA, avec un assistant de code IA (Claude Code). Je décide de ce qui est construit, je lis et teste ce qui en ressort et je fais en sorte que ça marche pour les gens qui doivent s'en servir.",
    p3Highlight: "Sans cet assistant, je n'écris pas de code moi-même.",
    p3: " Je préfère le dire tout de suite. Ce que j'apporte : savoir ce qu'il faut construire, la patience de tester jusqu'à ce que ce soit juste, et expliquer ce que ça fait à des gens qui ne sont pas techniciens.",
    p4: "Outils d'IA ouverts en permanence. Claude Code pour construire, Claude pour la réflexion, Perplexity pour la recherche.",
    p5Before: "Ce que j'ai construit ainsi, avec le vrai statut et les chiffres d'utilisation, se trouve sur ",
    p5LinkLabel: "la page travaux",
    p5After: ".",
  },
  origin: {
    heading: "D'où je viens",
    marginNote: "(pas une ligne droite, mais un fil rouge)",
    p1: "De mes 18 ans à environ mes 30 ans, j'ai travaillé dans l'industrie du divertissement. DJ, event manager, danseur. En parallèle, plus de dix ans de production musicale : en partie sous mes propres noms d'artiste, en partie comme ghostproducer pour d'autres artistes. Avec mes propres artworks et vidéos en plus.",
    p2Before:
      "Ensuite, j'ai travaillé des années dans le support IT et cloud. J'y ai appris à démêler des problèmes qui n'étaient pas les miens, et à expliquer la technique à des gens qui n'en ont aucune envie. ",
    p2Highlight: "Pas d'études d'informatique, pas de carrière de développeur",
    p2After: ".",
    p3: "L'idée d'Audio-Launch, un studio de musique mobile, je l'ai depuis 2018. C'est seulement avec un assistant de code IA qu'elle est devenue une vraie appli, aujourd'hui en test ouvert sur Google Play. Ensuite est venu AudioLab.tools, un labo audio indépendant qui mesure ce que montre un enregistrement et s'il respecte ta spec.",
    p4: "Ce que tout ça apporte : je sais comment l'audio doit sonner et ce qu'un producteur, un podcasteur ou une équipe voix attend d'une mesure. J'applique le même regard à l'automatisation : d'abord comprendre qui doit s'en servir, ensuite seulement construire.",
  },
  now: {
    heading: "Ce qui tourne en ce moment",
    p1: "ECHO est mon propre agent. Il lit mes mails et LinkedIn, prépare des réponses et n'envoie rien sans mon accord. Il tourne sur mon propre poste de travail et ne sert qu'à moi.",
    p2: "À côté : AudioLab.tools avec les labs navigateur, l'API et le serveur MCP, les labs Android sur Google Play, Audio-Launch en test ouvert et quelques petits jeux. Le statut de chaque appli est sur la page travaux.",
  },
  stack: {
    heading: "Outils",
    entries: [
      {
        heading: "Construire",
        body: "Claude Code, tous les jours. Je décris ce qu'il faut, je lis ce qui en ressort et je le teste sur de vrais appareils et de vrais fichiers.",
      },
      {
        heading: "Agents",
        body: "MCP pour connecter des agents aux mails, à l'agenda et à d'autres systèmes. Claude pour la réflexion, des modèles locaux (Ollama) quand c'est possible.",
      },
      {
        heading: "Audio",
        body: "Plus de dix ans de production musicale. Je sais ce qu'une mesure doit dire et comment vérifier un résultat avec mes oreilles et avec des fichiers de référence.",
      },
      {
        heading: "Données et hébergement",
        body: "Supabase dans l'UE (Francfort), Vercel, Stripe, Sentry. Je choisis ce qui est utilisé, l'assistant le met en place, je le vérifie.",
      },
      {
        heading: "Support",
        body: "Des années de support IT et cloud, Microsoft 365. Chercher pourquoi quelque chose ne marche pas, et l'expliquer.",
      },
      {
        heading: "Matériel",
        body: "Poste de travail : Ryzen 7 3700X avec RX 6650 XT (8 Go), Windows. ECHO tourne ici. Une seconde machine AMD plus ancienne me sert de banc de test Linux.",
      },
    ],
  },
  approach: {
    heading: "Comment j'aborde les projets",
    marginNote: "(honnête = moins de surprises plus tard)",
    p1Before:
      "Honnête sur ce qui marche et ce qui ne marche pas. Pas de « prêt en 2 semaines » quand c'est 4. ",
    p1Highlight:
      "Je préfère une version moche qui marche tôt plutôt qu'une belle roadmap qui ne sera jamais construite",
    p1After: ".",
    p2: "Honnête sur la façon dont je construis. Je travaille avec un assistant de code IA et je le dis dès le départ. Ce que je livre, je l'ai lu et testé moi-même.",
    p3: "L'UE d'abord pour les données clients. Supabase à Francfort, Sentry dans l'UE, un registre des traitements réellement tenu à jour. Tout simplement là où mes utilisateurs et moi vivons.",
  },
};

export default fr;
