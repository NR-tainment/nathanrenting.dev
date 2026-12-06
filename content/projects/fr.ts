import type { ProjectsDict } from "./types";

const fr: ProjectsDict = {
  meta: {
    title: "Travaux et statut",
    description:
      "Les applis de Nathan Renting avec leur vrai statut (en ligne, bêta, interne ou en pause) et des chiffres d'utilisation avec source et date : AudioLab.tools, les labs Android, Audio-Launch et les jeux.",
  },
  h1: "Travaux et statut",
  intro:
    "Ce qui tourne aujourd'hui de mon côté, avec le vrai statut : en ligne (pour tout le monde), bêta (public, mais encore en test), interne (seulement en test interne ou pour moi seul) ou en pause (en ligne, mais plus en développement).",
  howBuilt:
    "Tout ce qui suit est construit avec un assistant de code IA (Claude Code). Je décide de ce qui est construit, je lis ce qui en ressort et je le teste. Sans cet assistant, je n'écris pas de code moi-même.",
  asOfLabel: "État au 6 décembre 2026",
  statusLabels: {
    live: "En ligne",
    beta: "Bêta",
    intern: "Interne",
    geparkeerd: "En pause",
  },
  groups: {
    audiolab: {
      heading: "AudioLab.tools",
      body: "Un labo audio indépendant basé à Eindhoven. Il mesure ce que montre un enregistrement : loudness et true peak, écrêtage, bruit, coupures, la bande passante réellement présente dans le fichier et la façon dont la voix résiste à un codec téléphonique. Chaque résultat est fourni avec la règle à laquelle il a été comparé et le chiffre.",
    },
    labs: {
      heading: "Labs Android sur Google Play",
      body: "Des applis de mesure d'AudioLab pour ton téléphone.",
    },
    audiolaunch: {
      heading: "Audio-Launch",
      body: "Un studio de musique mobile, avec Resonara : un monde de jeu où tu apprends le sound design.",
    },
    echo: {
      heading: "Mon propre agent",
      body: "Ce que j'utilise moi-même tous les jours.",
    },
    games: {
      heading: "Jeux",
      body: "Des petits jeux, publiés sous NR-tainment.",
    },
  },
  apps: {
    audiolabLabs:
      "Sept vérifications gratuites qui tournent dans ton navigateur. Ton audio reste sur ton propre appareil.",
    audiolabApi:
      "Les mêmes mesures sous forme d'API hébergée, avec un niveau gratuit et des forfaits payants.",
    audiolabMcp:
      "Un endpoint MCP hébergé, pour qu'un agent IA puisse utiliser AudioLab comme outil.",
    audiolabNpm:
      "Le serveur MCP sous forme de paquet npm pour Claude, Cursor et d'autres clients.",
    audiolabPypi: "Paquet Python pour l'API, depuis le 12 octobre 2026.",
    audiolabLive: "Un moniteur en direct en ligne de commande. Encore en bêta.",
    levellab: "Mesure de loudness (LUFS). Sur Google Play, en développement actif.",
    roomlab: "Acoustique et réverbération (RT60). Sur Google Play, en développement actif.",
    noiselab: "Sonomètre. Sur Google Play, en développement actif.",
    tunelab: "Accordeur chromatique. Sur Google Play, en développement actif.",
    miclab: "Test de micro. Sur Google Play, mais plus en développement.",
    signallab: "Générateur de tonalité. Sur Google Play, mais plus en développement.",
    skilllab: "Entraînement de l'oreille. Sur Google Play, mais plus en développement.",
    hearlab: "Test auditif pour les cabinets d'audiologie. Seulement en test interne, pas publié.",
    audiolaunch:
      "Test ouvert sur Google Play, tout le monde peut participer. Le site web est en ligne.",
    echo: "Lit mes mails et LinkedIn et prépare des réponses. N'envoie rien sans mon accord. Pour moi seul.",
    scalo: "Test de tessiture vocale. Test ouvert sur Google Play.",
    sssst: "Test interne sur Google Play.",
    hitmaker: "Tourne seulement en local, pas encore publié.",
  },
  numbers: {
    heading: "Utilisation et croissance",
    intro:
      "Uniquement des chiffres issus de vraies sources, chacun avec sa source et sa date. Rien n'est estimé. Même un petit chiffre est affiché tel quel.",
    partialNote: "* mois pas encore complet",
    sourceLabel: "Source",
    countedLabel: "Compté le",
    methodLabel: "Méthode de comptage",
    rows: {
      audiolabAccounts: {
        label: "AudioLab : nouveaux comptes par mois",
        method:
          "Inscriptions par mois civil dans la base de données des comptes. Nos deux propres comptes en sont exclus. Un compte de test sur une autre adresse e-mail a pu y rester.",
      },
      audiolabApiExternal: {
        label: "API AudioLab : analyses par des comptes externes, 30 derniers jours",
        method:
          "Au moins 60 analyses, par 16 comptes externes (du 6 novembre au 6 décembre). Non comptées : 194 analyses de nos propres comptes et clés, y compris des clés créées depuis notre propre adresse IP, et 296 analyses via des clés distribuées manuellement que nous ne pouvons pas attribuer à quelqu'un avec certitude.",
      },
      audiolabLabSessions: {
        label: "Labs navigateur AudioLab : visites avec un résultat de mesure par mois",
        method:
          "Visites au cours desquelles quelqu'un a terminé une mesure dans le navigateur. Les comptes de test sont exclus. Nous n'affichons pas les pages vues ni les visiteurs : le site mesure sans cookies, donc ils ne peuvent pas être comptés de façon fiable.",
      },
      labsInstalls: {
        label: "Labs Android : nouvelles installations par mois (les huit labs ensemble)",
        method:
          "Nouvelles installations par appareil, d'après les rapports mensuels de Google Play. Novembre va jusqu'au 18 novembre inclus. Au 18 novembre, les labs étaient installés sur 969 appareils.",
      },
      audiolaunchInstalls: {
        label: "Audio-Launch : nouvelles installations par mois (test ouvert)",
        method:
          "Nouvelles installations par appareil, d'après les rapports mensuels de Google Play. Novembre va jusqu'au 18 novembre inclus. Au 18 novembre, l'appli était installée sur 271 appareils.",
      },
      npmMcp: {
        label: "npm : téléchargements de @audiolabtools/mcp-server par mois",
        method:
          "Le comptage de téléchargements du registre npm. Ce sont des téléchargements, pas des utilisateurs : les bots, les miroirs, la CI et nos propres installations sont comptés.",
      },
      pypi: {
        label: "PyPI : téléchargements de audiolabtools par mois",
        method:
          "pypistats.org, sans les miroirs. Octobre commence le 12 octobre, jour de la première version. Ici aussi : des téléchargements, pas des utilisateurs.",
      },
    },
    omitted:
      "Volontairement non affichés : les chiffres des jeux (trop petits, ou seulement en test interne), de HearLab et d'ECHO (internes) et d'anciens chiffres de rétention d'Audio-Launch.",
  },
};

export default fr;
