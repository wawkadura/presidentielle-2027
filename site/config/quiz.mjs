// Les curseurs du quiz et de la page « Comparer ».
//
// Chaque curseur reprend une ou deux « options en débat » d'une fiche thème
// (partie 6 du document). On ne note personne : on dit seulement de quel côté
// du curseur une personne est placée PAR LES DOCUMENTS.
//
// Deux formes :
//  - "duel"   : deux directions, « a » et « b », dans l'ordre où le document
//               les cite (jamais dans un ordre politique) ;
//  - "accord" : une seule option, « pas d'accord » ↔ « d'accord ».
//
// Une position = [nom, côté, preuve] :
//  - côté   : "a", "b", "m" (entre les deux, écrit tel quel dans le document),
//             "pour" ou "contre" ;
//  - preuve : la lettre de l'option dont la rubrique « Qui la défend » nomme la
//             personne, ou { fiche: "…" } = un extrait EXACT de sa « Position
//             résumée » sur ce thème (matrice des candidats) ;
//  - 4e case facultative : une réserve écrite dans le document.
//
// Une personne absente d'un curseur n'y est « pas documentée » : ce n'est ni
// un accord ni un désaccord, et la question ne compte pas pour elle.
//
// `lib/quiz.ts` vérifie chaque preuve à la construction du site : si le nom ou
// l'extrait a disparu des documents, la construction s'arrête. Il faut alors
// relire le document et corriger ce fichier, jamais le document.

export const QUESTIONS = [
  // 01 — Finances publiques et fiscalité
  {
    id: "deficit", theme: "01", type: "duel",
    titre: "Réduire le déficit : par où commencer ?",
    a: { opt: "A", texte: "Baisser les dépenses publiques, sans hausse d'impôts" },
    b: { opt: "B", texte: "Faire payer plus les hauts patrimoines, les hauts revenus et les gros héritages" },
    positions: [
      ["Philippe", "a", "A"], ["Retailleau", "a", "A"], ["Le Pen", "a", "A"], ["Lisnard", "a", "A"], ["Attal", "a", "A"],
      ["Zemmour", "a", { fiche: "800 000 postes publics non renouvelés" }],
      ["Dupont-Aignan", "a", { fiche: "Économies d'environ 40 milliards d'euros par an au bout de cinq ans" }],
      ["Mélenchon", "b", "B"], ["Glucksmann", "b", "B"], ["Villepin", "b", "B"], ["Roussel", "b", "B"],
    ],
  },
  {
    id: "regle-budget", theme: "01", type: "duel",
    titre: "Faut-il une règle qui encadre le budget ?",
    a: { opt: "D", texte: "Oui : une « règle d'or » dans la Constitution ou dans une loi" },
    b: { opt: "D", texte: "Non : suspendre ou renégocier la règle européenne des 3 %" },
    positions: [
      ["Attal", "a", "D"], ["Philippe", "a", "D"], ["Le Pen", "a", "D"], ["Villepin", "a", "D"],
      ["Lisnard", "a", { fiche: "règle d'or sur les dépenses de fonctionnement" }],
      ["Mélenchon", "b", "D"],
    ],
  },

  // 02 — Emploi et pouvoir d'achat
  {
    id: "salaires", theme: "02", type: "duel",
    titre: "Augmenter les salaires : comment ?",
    a: { opt: "A", texte: "Par la loi : hausse du Smic, salaires indexés sur les prix, hausse générale" },
    b: { opt: "B", texte: "En baissant les cotisations ou la CSG, pour un salaire net plus élevé" },
    positions: [
      ["Mélenchon", "a", "A"], ["Roussel", "a", "A"], ["Le Pen", "a", "A"], ["Glucksmann", "a", "A"],
      ["Arthaud", "a", { fiche: "revenu minimal de 2 200 euros net indexé sur les prix" }],
      ["Attal", "b", "B"], ["Zemmour", "b", "B"], ["Lisnard", "b", "B"], ["Philippe", "b", "B"],
      ["Dupont-Aignan", "b", { fiche: "Smic net porté à 1 600 euros par baisse dégressive des cotisations salariales" }],
    ],
  },
  {
    id: "temps-travail", theme: "02", type: "accord", opt: "C",
    titre: "Faut-il allonger ou assouplir le temps de travail ?",
    enonce: "Fin des 35 heures obligatoires, durée annuelle relevée ou heures supplémentaires sans cotisations",
    positions: [["Philippe", "pour", "C"], ["Retailleau", "pour", "C"], ["Attal", "pour", "C"]],
  },
  {
    id: "chomage", theme: "02", type: "duel",
    titre: "Chômage et aides : quelle direction ?",
    a: { opt: "D", texte: "Raccourcir l'indemnisation du chômage, conditionner ou plafonner les aides" },
    b: { opt: "D", texte: "Garantir un emploi aux chômeurs de longue durée" },
    positions: [["Philippe", "a", "D"], ["Retailleau", "a", "D"], ["Attal", "a", "D"], ["Mélenchon", "b", "D"]],
  },

  // 03 — Santé et protection sociale
  {
    id: "remboursement", theme: "03", type: "duel",
    titre: "Qui doit rembourser les soins ?",
    a: { opt: "C", texte: "La Sécurité sociale, à 100 %" },
    b: { opt: "C", texte: "Chacun peut choisir un assureur privé dès le premier euro" },
    positions: [["Mélenchon", "a", "C"], ["Roussel", "a", "C"], ["Lisnard", "b", "C"]],
  },
  {
    id: "aides-sociales", theme: "03", type: "duel",
    titre: "Aides sociales : poser des conditions, ou relever les minima ?",
    a: { opt: "E", texte: "Conditionner, réserver ou fusionner des aides" },
    b: { opt: "E", texte: "Relever les minima sociaux" },
    positions: [["Zemmour", "a", "E"], ["Lisnard", "a", "E"], ["Retailleau", "a", "E"], ["Philippe", "a", "E"], ["Mélenchon", "b", "E"]],
  },

  // 04 — Retraites
  {
    id: "age-retraite", theme: "04", type: "duel",
    titre: "L'âge de départ à la retraite",
    a: { opt: "A", texte: "Le relever vers 65 ans, ou allonger la durée de cotisation" },
    b: { opt: "B", texte: "Le ramener à 62 ans, puis à 60 ans" },
    positions: [
      ["Philippe", "a", "A"], ["Lisnard", "a", "A"], ["Retailleau", "a", "A"],
      ["Dupont-Aignan", "m", { fiche: "Maintien de l'âge minimal de départ et de la durée de cotisation actuels" }],
      ["Mélenchon", "b", "B"], ["Roussel", "b", "B"], ["Le Pen", "b", "B"],
    ],
  },
  {
    id: "capitalisation", theme: "04", type: "accord", opt: "D",
    titre: "Faut-il ajouter une part de capitalisation aux retraites ?",
    enonce: "Une épargne placée, obligatoire ou collective, en plus du système actuel par répartition",
    positions: [["Philippe", "pour", "D"], ["Lisnard", "pour", "D"], ["Le Pen", "pour", "D"], ["Attal", "pour", "D"], ["Retailleau", "pour", "D"], ["Villepin", "pour", "D"]],
  },

  // 05 — Éducation et recherche
  {
    id: "examens", theme: "05", type: "accord", opt: "C",
    titre: "École : faut-il des examens pour passer d'un niveau à l'autre ?",
    enonce: "Examen de fin de primaire ou d'entrée au lycée, redoublement, groupes de niveau, fin du collège unique",
    positions: [["Attal", "pour", "C"], ["Retailleau", "pour", "C"], ["Lisnard", "pour", "C"], ["Zemmour", "pour", "C"]],
  },
  {
    id: "ecole-autonomie", theme: "05", type: "duel",
    titre: "Organisation des écoles : autonomie, ou mixité sociale ?",
    a: { opt: "D", texte: "Écoles autonomes, libre choix de l'école, fin de la carte scolaire" },
    b: { opt: "D", texte: "Mixité sociale : y associer le privé, revoir les secteurs scolaires" },
    positions: [["Lisnard", "a", "D"], ["Retailleau", "a", "D"], ["Philippe", "a", "D"], ["Mélenchon", "b", "D"], ["Villepin", "b", "D"]],
  },
  {
    id: "universite", theme: "05", type: "duel",
    titre: "L'entrée à l'université",
    a: { opt: "E", texte: "Sans sélection, études gratuites, fin de Parcoursup" },
    b: { opt: "E", texte: "Une sélection, laissée aux universités" },
    positions: [["Mélenchon", "a", "E"], ["Roussel", "a", "E"], ["Philippe", "b", "E"]],
  },

  // 06 — Climat, énergie, environnement
  {
    id: "nucleaire", theme: "06", type: "duel",
    titre: "Le nucléaire",
    a: { opt: "A", texte: "Prolonger les réacteurs et en construire de nouveaux" },
    b: { opt: "A", texte: "Programmer la sortie du nucléaire" },
    positions: [
      ["Roussel", "a", "A"], ["Philippe", "a", "A"], ["Attal", "a", "A"], ["Lisnard", "a", "A"],
      ["Dupont-Aignan", "a", { fiche: "Au moins 70 % de nucléaire dans la production d'électricité" }],
      ["Retailleau", "a", { fiche: "Parc nucléaire prolongé jusqu'à 80 ans" }],
      ["Mélenchon", "b", "A"],
    ],
  },
  {
    id: "renouvelables", theme: "06", type: "duel",
    titre: "Le solaire et l'éolien",
    a: { opt: "B", texte: "Accélérer leur déploiement" },
    b: { opt: "B", texte: "Arrêter les aides publiques, voire les nouvelles installations" },
    positions: [
      ["Mélenchon", "a", "B"],
      ["Philippe", "m", "B"],
      ["Retailleau", "b", "B"], ["Lisnard", "b", "B"],
      ["Le Pen", "b", "B", "Position rapportée par un média engagé, d'après le document."],
      ["Zemmour", "b", { fiche: "Fin du soutien public aux énergies renouvelables" }],
    ],
  },
  {
    id: "interdictions", theme: "06", type: "duel",
    titre: "Les interdictions écologiques déjà prévues",
    a: { opt: "D", texte: "Tenir le calendrier (voitures, logements mal isolés, zones à faibles émissions, sols)" },
    b: { opt: "D", texte: "Le reporter, l'assouplir ou le supprimer" },
    positions: [
      ["Villepin", "a", "D"],
      ["Le Pen", "b", "D"],
      ["Dupont-Aignan", "b", { fiche: "suppression des zones à faibles émissions" }],
    ],
  },

  // 07 — Sécurité et justice
  {
    id: "peines", theme: "07", type: "accord", opt: "A",
    titre: "Faut-il des peines plus dures ?",
    enonce: "Peines minimales (« peines planchers »), courtes peines de prison dès la première infraction, moins d'aménagements de peine",
    positions: [
      ["Philippe", "pour", "A"], ["Zemmour", "pour", "A"], ["Retailleau", "pour", "A"], ["Attal", "pour", "A"], ["Le Pen", "pour", "A"],
      ["Dupont-Aignan", "pour", { fiche: "peines planchers rétablies" }],
      ["Lisnard", "pour", { fiche: "fin des réductions de peine automatiques" }],
    ],
  },
  {
    id: "police-proximite", theme: "07", type: "accord", opt: "C",
    titre: "Faut-il développer la police de proximité et la prévention ?",
    enonce: "Des policiers et gendarmes affectés durablement à un quartier, plus de médiation et d'insertion des jeunes",
    positions: [["Mélenchon", "pour", "C"], ["Roussel", "pour", "C"], ["Villepin", "pour", "C"]],
  },

  // 08 — Immigration et intégration
  {
    id: "immigration-legale", theme: "08", type: "duel",
    titre: "L'immigration légale",
    a: { opt: "A", texte: "La réduire : plafonds, quotas, regroupement familial restreint" },
    b: { opt: "A", texte: "Garantir des titres de séjour longs et des voies d'entrée légales" },
    positions: [
      ["Lisnard", "a", "A"], ["Philippe", "a", "A"], ["Attal", "a", "A"], ["Retailleau", "a", "A"],
      ["Dupont-Aignan", "a", { fiche: "regroupement familial strictement limité" }],
      ["Zemmour", "a", { fiche: "deux millions d'immigrés en moins en cinq ans" }],
      ["Mélenchon", "b", "A"],
      ["Arthaud", "b", { fiche: "liberté de circulation et d'installation" }],
    ],
  },
  {
    id: "sans-papiers", theme: "08", type: "duel",
    titre: "Les personnes sans papiers",
    a: { opt: "D", texte: "Régulariser celles qui travaillent, étudient ou ont des enfants à l'école" },
    b: { opt: "D", texte: "Refuser toute régularisation et organiser le départ" },
    positions: [
      ["Mélenchon", "a", "D"],
      ["Arthaud", "a", { fiche: "Régularisation des sans-papiers et des salariés précaires" }],
      ["Zemmour", "b", "D"],
    ],
  },
  {
    id: "droits-etrangers", theme: "08", type: "duel",
    titre: "Aides sociales et nationalité pour les étrangers",
    a: { opt: "E", texte: "Poser des conditions : priorité nationale, délai de résidence, droit du sol restreint" },
    b: { opt: "E", texte: "Garder les mêmes droits pour tous et le droit du sol" },
    positions: [
      ["Le Pen", "a", "E"], ["Lisnard", "a", "E"], ["Philippe", "a", "E"], ["Retailleau", "a", "E"],
      ["Dupont-Aignan", "a", { fiche: "Suppression du droit du sol par référendum" }],
      ["Mélenchon", "b", "E"],
      ["Arthaud", "b", { fiche: "rejet de la « préférence nationale »" }],
    ],
  },

  // 09 — Logement et territoires
  {
    id: "construire", theme: "09", type: "duel",
    titre: "Construire plus de logements : qui s'en charge ?",
    a: { opt: "A", texte: "L'État : investissement public et logement social" },
    b: { opt: "B", texte: "Le privé : moins de normes, aides à l'achat et aux propriétaires bailleurs" },
    positions: [
      ["Mélenchon", "a", "A"], ["Roussel", "a", "A"], ["Attal", "a", "A"],
      ["Villepin", "m", "A", "Le document le cite pour les deux directions."],
      ["Philippe", "b", "B"], ["Retailleau", "b", "B"],
      ["Dupont-Aignan", "b", { fiche: "Trois Français sur quatre propriétaires en vingt ans" }],
    ],
  },
  {
    id: "loyers", theme: "09", type: "accord", opt: "C",
    titre: "Faut-il bloquer ou plafonner les loyers ?",
    enonce: "Geler ou encadrer les loyers, réquisitionner des logements vides, limiter les locations touristiques",
    positions: [["Mélenchon", "pour", "C"], ["Roussel", "pour", "C"]],
  },

  // 10 — Europe, international, défense
  {
    id: "europe", theme: "10", type: "duel",
    titre: "La France et l'Europe",
    a: { opt: "A", texte: "Aller plus loin ensemble : budget européen plus gros, défense commune" },
    b: { opt: "E", texte: "Se retirer de certains mécanismes : contribution réduite, OTAN, marché européen de l'électricité" },
    positions: [
      ["Attal", "a", "A"], ["Glucksmann", "a", "A"], ["Philippe", "a", "A"], ["Villepin", "a", "A"],
      ["Le Pen", "b", "E"], ["Zemmour", "b", "E"], ["Roussel", "b", "E"], ["Mélenchon", "b", "E"],
      ["Dupont-Aignan", "b", { fiche: "référendum sur l'appartenance à l'Union européenne, sortie de Schengen" }],
    ],
  },

  // 11 — Institutions et démocratie
  {
    id: "proportionnelle", theme: "11", type: "accord", opt: "A",
    titre: "Faut-il élire les députés à la proportionnelle ?",
    enonce: "Chaque parti a un nombre de députés proche de son score, au lieu du scrutin majoritaire à deux tours",
    positions: [["Glucksmann", "pour", "A"], ["Mélenchon", "pour", "A"]],
  },
  {
    id: "ric", theme: "11", type: "accord", opt: "B",
    titre: "Faut-il un référendum lancé par les citoyens ?",
    enonce: "Un référendum d'initiative citoyenne (RIC) : assez de signatures suffisent pour déclencher un vote",
    positions: [
      ["Mélenchon", "pour", "B"], ["Glucksmann", "pour", "B"], ["Villepin", "pour", "B"],
      ["Dupont-Aignan", "pour", { fiche: "Référendum d'initiative citoyenne à un million de pétitionnaires" }],
    ],
  },
  {
    id: "constitution", theme: "11", type: "duel",
    titre: "La Constitution",
    a: { opt: "C", texte: "Écrire une nouvelle Constitution (VIe République)" },
    b: { opt: "C", texte: "Garder la Ve République et réviser certains articles" },
    positions: [["Mélenchon", "a", "C"], ["Retailleau", "b", "C"], ["Attal", "b", "C"], ["Le Pen", "b", "C"], ["Philippe", "b", "C"]],
  },

  // 12 — Numérique et intelligence artificielle
  {
    id: "regles-ia", theme: "12", type: "duel",
    titre: "Les règles sur l'intelligence artificielle",
    a: { opt: "B", texte: "Ajouter des règles nationales : une autorité qui autorise ou contrôle les systèmes à risque" },
    b: { opt: "B", texte: "Alléger les règles européennes" },
    positions: [["Mélenchon", "a", "B"], ["Villepin", "a", "B"], ["Philippe", "b", "B"]],
  },
];

// Réglages du calcul de proximité (expliqués sur la page du quiz et sur la page Méthode).
export const REGLAGES = {
  // Poids d'un thème : 3 pour la première priorité, 1 pour la dernière et pour les thèmes non classés.
  poidsMax: 3,
  // Nombre de questions en commun en dessous duquel on n'affiche pas de proximité.
  minCommunes: 5,
  // Nombre de réponses à partir duquel le résultat est proposé.
  minReponses: 8,
};
