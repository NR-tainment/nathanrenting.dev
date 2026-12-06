import type { AboutDict } from "./types";

const fr: AboutDict = {
  meta: {
    title: "À propos",
    description:
      "Nathan Renting, basé à Eindhoven : automatisation IA avec des agents et mesure de la qualité de la voix et de l'audio. Fondateur d'AudioLab.tools. Il construit avec Claude Code. Parcours en support IT et en production musicale.",
  },
  portraitAlt:
    "Portrait de Nathan dessiné à la main, façon craie : buste, crâne chauve, casque audio cyan, sourire amical, petit gribouillis de forme d'onde au-dessus de la tête.",
  h1: "À propos",
  intro: {
    lead1: "Nathan Renting (à l'état civil : Jonathan David Renting). ",
    leadHighlight: "Eindhoven",
    lead2: ".",
    p1: "Au quotidien, je suis avant tout papa. À côté, je fais de la musique, j'en écoute, je respire et je contemple mon aquarium de crevettes filtreuses africaines. Un jardin grand comme un mouchoir de poche, plein sud. La musique me fait plus plaisir que le sommeil. ;)",
    p2: "Et je construis des automatisations IA, avec un assistant de code IA (Claude Code). Je décide de ce qui est construit, je relis et teste ce qu'il produit et je fais en sorte que ça fonctionne pour ceux qui vont s'en servir.",
    p3Highlight: "Sans cet assistant, je n'écris pas de code moi-même.",
    p3: " Je préfère le dire tout de suite. Ce que j'apporte : savoir ce qu'il faut construire, la patience de tester jusqu'à ce que ce soit juste, et expliquer ce que ça fait à des non-techniciens.",
    p4: "Des outils d'IA ouverts en permanence : Claude Code pour construire, Claude pour la réflexion, Perplexity pour la recherche.",
    p5Before: "Ce que j'ai construit ainsi, avec le statut réel et les chiffres d'utilisation, se trouve sur ",
    p5LinkLabel: "la page Réalisations",
    p5After: ".",
  },
  origin: {
    heading: "D'où je viens",
    marginNote: "(pas une ligne droite, mais un fil rouge)",
    p1: "De 18 à 30 ans environ, j'ai travaillé dans le monde du divertissement. DJ, event manager, danseur. En parallèle, plus de dix ans de production musicale : en partie sous mes propres noms d'artiste, en partie comme ghost producer pour d'autres artistes. Sans oublier mes propres visuels et vidéos.",
    p2Before:
      "Ensuite, j'ai travaillé des années dans le support IT et cloud. J'y ai appris à démêler des problèmes qui n'étaient pas les miens, et à expliquer la technique à des gens qui n'en ont aucune envie. ",
    p2Highlight: "Pas d'études d'informatique, pas de carrière de développeur",
    p2After: ".",
    p3: "J'ai l'idée d'Audio-Launch, un studio de musique mobile, depuis 2018. Il a fallu un assistant de code IA pour qu'elle devienne une vraie appli, aujourd'hui en test ouvert sur Google Play. Puis est venu AudioLab.tools, un labo audio indépendant qui mesure ce que révèle un enregistrement et vérifie s'il respecte tes spécifications.",
    p4: "Ce que j'en retire : je sais comment l'audio doit sonner et ce qu'un producteur, un podcasteur ou une équipe voix attend d'une mesure. J'applique le même regard à l'automatisation : d'abord comprendre qui va s'en servir, ensuite seulement construire.",
  },
  now: {
    heading: "Ce qui tourne en ce moment",
    p1: "ECHO est mon propre agent. Il lit mes e-mails et mon LinkedIn, prépare des réponses et n'envoie rien sans mon accord. Il tourne sur mon propre poste de travail et ne sert qu'à moi.",
    p2: "À côté : AudioLab.tools avec les labs navigateur, l'API et le serveur MCP, les labs Android sur Google Play, Audio-Launch en test ouvert et quelques petits jeux. Le statut de chaque appli figure sur la page Réalisations.",
  },
  stack: {
    heading: "Outils",
    entries: [
      {
        heading: "Construire",
        body: "Claude Code, tous les jours. Je décris ce qu'il faut, je relis ce qu'il produit et je le teste sur de vrais appareils et de vrais fichiers.",
      },
      {
        heading: "Agents",
        body: "MCP pour connecter des agents aux e-mails, à l'agenda et à d'autres systèmes. Claude pour la réflexion, des modèles locaux (Ollama) quand c'est possible.",
      },
      {
        heading: "Audio",
        body: "Plus de dix ans de production musicale. Je sais ce qu'une mesure doit dire et comment vérifier un résultat à l'oreille et avec des fichiers de référence.",
      },
      {
        heading: "Données et hébergement",
        body: "Supabase dans l'UE (Francfort), Vercel, Stripe, Sentry. Je choisis les outils, l'assistant les configure, je vérifie.",
      },
      {
        heading: "Support",
        body: "Des années de support IT et cloud, Microsoft 365. Trouver pourquoi quelque chose ne marche pas, et l'expliquer.",
      },
      {
        heading: "Matériel",
        body: "Poste de travail : Ryzen 7 3700X avec RX 6650 XT (8 Go), Windows. ECHO tourne ici. Une seconde machine AMD, plus ancienne, me sert de banc de test Linux.",
      },
    ],
  },
  approach: {
    heading: "Comment j'aborde les projets",
    marginNote: "(honnête = moins de surprises plus tard)",
    p1Before:
      "Honnête sur ce qui marche et ce qui ne marche pas. Pas de « prêt en 2 semaines » quand il en faut 4. ",
    p1Highlight:
      "Mieux vaut tôt une version moche qui marche qu'une belle roadmap qui ne sera jamais construite",
    p1After: ".",
    p2: "Honnête sur ma façon de construire. Je travaille avec un assistant de code IA et je le dis dès le départ. Ce que je livre, je l'ai relu et testé moi-même.",
    p3: "L'UE d'abord pour les données clients. Supabase à Francfort, Sentry dans l'UE, un registre des traitements réellement tenu à jour. Tout simplement là où mes utilisateurs et moi vivons.",
  },
};

export default fr;
