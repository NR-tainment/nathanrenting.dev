import type { ProjectsDict } from "./types";

const fr: ProjectsDict = {
  meta: {
    title: "Réalisations et statut",
    description:
      "Les applis de Nathan Renting avec leur statut réel (en ligne, bêta, interne ou en pause) et des chiffres d'utilisation avec source et date : AudioLab.tools, les labs Android, Audio-Launch et les jeux.",
  },
  h1: "Réalisations et statut",
  intro:
    "Ce qui tourne aujourd'hui chez moi, avec son statut réel : en ligne (accessible à tous), bêta (public, mais encore en test), interne (en test interne uniquement, ou pour mon seul usage) ou en pause (en ligne, mais plus développé).",
  howBuilt:
    "Tout ce qui suit est construit avec un assistant de code IA (Claude Code). Je décide de ce qui est construit, je relis ce qu'il produit et je le teste. Sans cet assistant, je n'écris pas de code moi-même.",
  asOfLabel: "Situation au 6 décembre 2026",
  statusLabels: {
    live: "En ligne",
    beta: "Bêta",
    intern: "Interne",
    geparkeerd: "En pause",
  },
  groups: {
    audiolab: {
      heading: "AudioLab.tools",
      body: "Un labo audio indépendant basé à Eindhoven. Il mesure ce que révèle un enregistrement : loudness et true peak, écrêtage, bruit, coupures, la bande passante réellement présente dans le fichier et la façon dont la voix résiste à un codec téléphonique. Chaque résultat indique la règle de référence appliquée et la valeur mesurée.",
    },
    labs: {
      heading: "Labs Android sur Google Play",
      body: "Des applis de mesure d'AudioLab pour ton téléphone.",
    },
    audiolaunch: {
      heading: "Audio-Launch",
      body: "Un studio de musique mobile, avec Resonara : un univers de jeu où tu apprends le sound design.",
    },
    echo: {
      heading: "Mon propre agent",
      body: "Ce que j'utilise moi-même tous les jours.",
    },
    games: {
      heading: "Jeux",
      body: "De petits jeux, publiés sous NR-tainment.",
    },
  },
  apps: {
    audiolabLabs:
      "Sept vérifications gratuites qui tournent dans ton navigateur. Ton audio reste sur ton propre appareil.",
    audiolabApi:
      "Les mêmes mesures sous forme d'API hébergée, avec une offre gratuite et des forfaits payants.",
    audiolabMcp:
      "Un endpoint MCP hébergé, pour qu'un agent IA puisse utiliser AudioLab comme outil.",
    audiolabNpm:
      "Le serveur MCP sous forme de paquet npm pour Claude, Cursor et d'autres clients.",
    audiolabPypi: "Paquet Python pour l'API, depuis le 12 octobre 2026.",
    audiolabLive: "Un moniteur temps réel en ligne de commande. Encore en bêta.",
    levellab: "Mesure de loudness (LUFS). Sur Google Play, en développement actif.",
    roomlab: "Acoustique et réverbération (RT60). Sur Google Play, en développement actif.",
    noiselab: "Sonomètre. Sur Google Play, en développement actif.",
    tunelab: "Accordeur chromatique. Sur Google Play, en développement actif.",
    miclab: "Test de micro. Sur Google Play, mais plus en développement.",
    signallab: "Générateur de tonalité. Sur Google Play, mais plus en développement.",
    skilllab: "Entraînement de l'oreille. Sur Google Play, mais plus en développement.",
    hearlab: "Test auditif pour les cabinets d'audiologie. En test interne uniquement, non publié.",
    audiolaunch:
      "En test ouvert sur Google Play, tout le monde peut participer. Le site web est en ligne.",
    echo: "Lit mes e-mails et mon LinkedIn et prépare des réponses. N'envoie rien sans mon accord. Pour mon usage personnel.",
    scalo: "Test de tessiture vocale. Disponible sur Google Play, encore en bêta.",
    sssst: "Labyrinthe à billes. Disponible sur Google Play, encore en bêta.",
    hitmaker: "Tourne uniquement en local, pas encore publié.",
  },
  numbers: {
    heading: "Utilisation et croissance",
    intro:
      "Uniquement des chiffres issus de sources réelles, chacun avec sa source et sa date. Rien n'est estimé. Même les petits chiffres sont affichés tels quels.",
    partialNote: "* mois pas encore terminé",
    sourceLabel: "Source",
    countedLabel: "Compté le",
    methodLabel: "Méthode de comptage",
    rows: {
      audiolabAccounts: {
        label: "AudioLab : nouveaux comptes par mois",
        method:
          "Inscriptions par mois civil dans la base de données des comptes. Nos deux comptes personnels sont exclus. Un compte de test avec une autre adresse e-mail a pu rester dans le décompte.",
      },
      audiolabApiExternal: {
        label: "API AudioLab : analyses par des comptes externes, 30 derniers jours",
        method:
          "Au moins 60 analyses, effectuées par 16 comptes externes (du 6 novembre au 6 décembre). Non comptées : 194 analyses de nos propres comptes et clés, y compris des clés créées depuis notre propre adresse IP, et 296 analyses via des clés distribuées manuellement, que nous ne pouvons pas attribuer avec certitude.",
      },
      audiolabLabSessions: {
        label: "Labs navigateur AudioLab : visites avec un résultat de mesure, par mois",
        method:
          "Visites au cours desquelles quelqu'un a terminé une mesure dans le navigateur. Les comptes de test sont exclus. Nous n'affichons ni les pages vues ni les visiteurs : le site mesure son audience sans cookies, on ne peut donc pas les compter de façon fiable.",
      },
      labsInstalls: {
        label: "Labs Android : nouvelles installations par mois (les huit labs réunis)",
        method:
          "Nouvelles installations par appareil, d'après les rapports mensuels de Google Play. Au 2 décembre, les labs étaient installés sur 1 243 appareils.",
      },
      audiolaunchInstalls: {
        label: "Audio-Launch : nouvelles installations par mois (test ouvert)",
        method:
          "Nouvelles installations par appareil, d'après les rapports mensuels de Google Play. Au 2 décembre, l'appli était installée sur 298 appareils.",
      },
      npmMcp: {
        label: "npm : téléchargements de @audiolabtools/mcp-server par mois",
        method:
          "Le compteur de téléchargements du registre npm. Ce sont des téléchargements, pas des utilisateurs : les bots, les miroirs, la CI et nos propres installations sont inclus.",
      },
      pypi: {
        label: "PyPI : téléchargements de audiolabtools par mois",
        method:
          "pypistats.org, hors miroirs. Octobre commence le 12 octobre, jour de la première version. Là aussi : des téléchargements, pas des utilisateurs.",
      },
    },
    omitted:
      "Volontairement non affichés : les chiffres des jeux (encore trop petits), de HearLab et d'ECHO (internes) et d'anciens chiffres de rétention d'Audio-Launch.",
  },
};

export default fr;
