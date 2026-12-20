// Explications en clair des curseurs (thèmes 01 à 05). Texte simplifié : le texte d'origine reste dans les fiches thème.
export const EXPLICATIONS_1 = {
  // ───────────── 01 — Finances publiques ─────────────
  "deficit": {
    question: "Chaque année, l'État dépense plus qu'il ne reçoit. Pour réduire cet écart, faut-il d'abord dépenser moins, ou faire payer davantage les plus riches ?",
    exemple: "Si on choisit de dépenser moins, des services ou des aides publiques seraient réduits, mais les impôts ne monteraient pas. Si on choisit de faire payer davantage les plus aisés, l'État recevrait plus d'argent, mais certaines personnes très riches paieraient plus d'impôts qu'aujourd'hui.",
    mots: [
      ["déficit public", "L'écart, sur une année, entre ce que l'État et les autres administrations dépensent et ce qu'ils reçoivent."],
      ["dépenses publiques", "Tout l'argent dépensé par l'État, les communes, les départements, les régions et la Sécurité sociale."],
      ["impôts", "L'argent que les habitants et les entreprises versent à l'État et aux collectivités."],
      ["hauts patrimoines", "Les personnes qui possèdent beaucoup de biens : logements, entreprises, placements."],
      ["hauts revenus", "Les personnes qui gagnent beaucoup d'argent chaque année."],
      ["héritages", "Ce qu'une personne reçoit de ses parents ou de ses proches après leur mort."],
    ],
    aujourdhui: [
      { texte: "En 2025, le déficit public français est de 5,1 % de la richesse produite dans l'année (le PIB).", preuve: "−5,1 % du PIB (−151,6 Md€)" },
      { texte: "Fin 2025, la dette publique (tout ce que l'État a emprunté et pas encore remboursé) est de 115,7 % du PIB.", preuve: "115,7 % du PIB (3 460,1 Md€, provisoire)" },
      { texte: "L'Union européenne fixe une limite de 3 % de déficit et de 60 % de dette.", preuve: "Seuils de 3 % de déficit et de 60 % de dette, trajectoire de dépenses nettes, procédure pour déficit excessif ; politique monétaire (zone euro)" },
      { texte: "Depuis juillet 2024, la France est dans une procédure européenne pour déficit trop élevé.", preuve: "La France fait l'objet d'une procédure pour déficit excessif depuis le 26 juillet 2024" },
    ],
    a: {
      pour: [
        "Les dépenses publiques françaises représentent 57,3 % de la richesse produite, contre 49,8 % en moyenne dans la zone euro.",
        "Les impôts et cotisations sont déjà au-dessus de la moyenne européenne.",
      ],
      contre: [
        "Réduire vite les dépenses peut ralentir l'activité économique à court terme.",
        "Les économies annoncées supposent de dire quelles aides ou quels services seraient touchés.",
      ],
    },
    b: {
      pour: [
        "Selon une étude citée par le Sénat, le taux d'impôt réellement payé baisse pour les personnes tout en haut de l'échelle des revenus.",
      ],
      contre: [
        "Sans plafond, une telle taxe risque d'être refusée par le Conseil constitutionnel, la juridiction qui vérifie les lois.",
        "Il est difficile d'estimer la valeur des biens, et l'argent récolté baisse si quelques contribuables très riches partent.",
      ],
    },
  },

  "regle-budget": {
    question: "Faut-il écrire dans la loi une règle qui oblige l'État à ne pas trop dépenser, ou au contraire assouplir les règles européennes qui limitent le déficit à 3 % ?",
    exemple: "Avec une règle stricte écrite dans la loi, les futurs gouvernements devraient respecter une limite, même quand ils voudraient dépenser plus. Avec des règles assouplies, un gouvernement pourrait emprunter davantage, par exemple pour financer de grands projets.",
    mots: [
      ["règle d'or", "Une règle écrite dans la Constitution ou dans une loi qui oblige à garder un budget équilibré ou presque."],
      ["Constitution", "Le texte de base du pays, au-dessus de toutes les autres lois."],
      ["règle européenne des 3 %", "La limite fixée par l'Union européenne : le déficit d'un pays ne doit pas dépasser 3 % de sa richesse annuelle."],
      ["déficit", "L'écart, sur une année, entre ce que l'État dépense et ce qu'il reçoit."],
      ["loi organique", "Une loi qui précise le fonctionnement des institutions ; elle est plus difficile à changer qu'une loi ordinaire."],
    ],
    aujourdhui: [
      { texte: "L'Union européenne fixe déjà une limite de 3 % de déficit et de 60 % de dette.", preuve: "Seuils de 3 % de déficit et de 60 % de dette, trajectoire de dépenses nettes, procédure pour déficit excessif ; politique monétaire (zone euro)" },
      { texte: "La Constitution prévoit déjà des lois qui fixent les objectifs du budget sur plusieurs années, avec un objectif d'équilibre.", preuve: "La Constitution prévoit déjà des lois de programmation avec un objectif d'équilibre" },
      { texte: "Un organisme de contrôle des finances publiques estime que la dernière loi de ce type, pour 2023-2027, n'a pas eu d'effet concret.", preuve: "la loi de programmation 2023-2027 « n'a eu aucun caractère opératoire »" },
      { texte: "Pour inscrire une règle d'or dans la Constitution, il faut la réviser, et cette révision n'a pas de procédure accélérée.", preuve: "Une révision constitutionnelle — nécessaire pour une « règle d'or » inscrite dans la Constitution — ne connaît pas de procédure accélérée" },
    ],
    a: {
      pour: ["Une règle écrite oblige aussi les gouvernements suivants à la respecter."],
      contre: ["Une règle trop rigide empêche de réagir vite à une crise."],
    },
    b: {
      pour: ["Desserrer la règle permet de financer des investissements."],
      contre: ["Ne plus respecter la règle expose la France à la procédure européenne et à la réaction de ceux qui lui prêtent de l'argent."],
    },
  },

  // ───────────── 02 — Emploi et pouvoir d'achat ─────────────
  "salaires": {
    question: "Pour que les salariés gagnent plus, faut-il que la loi impose des hausses, ou faut-il baisser les prélèvements pour que le salaire net augmente ?",
    exemple: "Avec une hausse imposée par la loi, le Smic ou les salaires montent, mais cela coûte plus cher aux employeurs. Avec une baisse des prélèvements, le salaire versé sur le compte en banque monte sans coûter plus cher à l'employeur, mais la Sécurité sociale reçoit moins d'argent.",
    mots: [
      ["Smic", "Le salaire minimum : le salaire le plus bas qu'un employeur a le droit de payer."],
      ["salaire brut", "Le salaire avant que les cotisations soient retirées."],
      ["salaire net", "Le salaire qu'on reçoit réellement, après les cotisations."],
      ["cotisations", "Une part du salaire versée pour financer la Sécurité sociale : santé, retraites, chômage."],
      ["CSG", "Une contribution prélevée sur les revenus, notamment les salaires, pour financer la Sécurité sociale."],
      ["indexer les salaires sur les prix", "Faire monter les salaires automatiquement quand les prix augmentent."],
    ],
    aujourdhui: [
      { texte: "Depuis le 1er décembre 2026, le Smic est de 12,51 € brut de l'heure, soit 1 897,35 € brut par mois pour 35 heures.", preuve: "12,51 € (1 897,35 € par mois sur 35 h), en vigueur depuis le 1er décembre 2026 (décret n° 2026-1082 du 25 novembre 2026)" },
      { texte: "La loi fixe les grands principes du droit du travail et de la Sécurité sociale.", preuve: "La loi fixe les principes fondamentaux du droit du travail et de la sécurité sociale" },
      { texte: "Les salaires de chaque secteur d'activité sont négociés entre employeurs et syndicats.", preuve: "Négociation collective, dont les salaires de branche ; gestion paritaire de l'assurance chômage" },
      { texte: "En 2026, l'État compte 74 milliards d'euros d'allègements de cotisations pour les employeurs.", preuve: "Les allègements généraux de cotisations atteignent 74 Md€ en 2026, montant brut qui ne compte pas les recettes liées aux emplois suscités" },
    ],
    a: {
      pour: [
        "En tenant compte des prix, le salaire net moyen du privé n'a progressé que de 2,5 % entre 2017 et 2025.",
        "Les études sur le salaire minimum trouvent en général des effets modestes sur l'emploi.",
      ],
      contre: [
        "Les effets sur l'emploi sont plus marqués pour les jeunes, les personnes peu qualifiées, et quand le salaire minimum est déjà élevé.",
        "Les allègements de cotisations sont calés sur le Smic : plus il monte, plus ils coûtent à l'État.",
      ],
    },
    b: {
      pour: [
        "Le gain ne rend pas le travail plus cher pour l'employeur.",
        "Entre le Smic et le salaire médian, 100 € de revenu en plus coûtent 300 à 400 € à l'employeur, selon une étude citée.",
      ],
      contre: [
        "La CSG et les cotisations financent la Sécurité sociale : les baisser demande de trouver d'autres ressources.",
        "Une baisse pour tous ne vise pas spécialement les bas salaires.",
      ],
    },
  },

  "temps-travail": {
    question: "Faut-il laisser travailler plus longtemps, en finissant avec les 35 heures obligatoires, en relevant la durée annuelle ou en supprimant les cotisations sur les heures supplémentaires ?",
    exemple: "Si on dit oui, un salarié pourrait travailler quelques heures de plus par semaine et gagner davantage, avec moins de prélèvements sur ces heures. Si on dit non, la durée de travail reste celle qu'on connaît et la Sécurité sociale garde ses recettes.",
    mots: [
      ["35 heures", "La durée légale du travail par semaine : au-delà, les heures sont des heures supplémentaires."],
      ["durée annuelle de travail", "Le nombre d'heures qu'un salarié travaille sur une année entière ; le chiffre de référence cité est 1 607 heures."],
      ["heures supplémentaires", "Les heures travaillées en plus de la durée prévue, normalement mieux payées."],
      ["cotisations", "Une part du salaire versée pour financer la Sécurité sociale : santé, retraites, chômage."],
      ["exonérer", "Ne pas faire payer. Ici : ne pas prélever d'impôt ou de cotisations sur ces heures."],
    ],
    aujourdhui: [
      { texte: "Le temps de travail relève de la loi, votée par le Parlement.", preuve: "Principes du droit du travail et de la sécurité sociale ; cotisations ; temps de travail ; indemnisation" },
      { texte: "Le débat part d'une durée annuelle de référence de 1 607 heures, que certains veulent relever.", preuve: "relever la durée annuelle de référence (1 607 heures) ou exonérer les heures supplémentaires" },
      { texte: "Des mesures sur les heures supplémentaires existent depuis 2007, mais les sources lues n'en donnent pas d'évaluation.", preuve: "aucune évaluation des exonérations d'heures supplémentaires (2007 et suivantes) n'a été lue pour cette fiche" },
    ],
    pour: [
      "Les défenseurs avancent un gain de plus de 1 000 € par an pour deux heures de plus au Smic.",
      "Ils citent aussi 230 € de plus par mois pour un salarié payé 2 115 € net.",
    ],
    contre: [
      "Les exonérations réduisent les recettes de la Sécurité sociale.",
      "Le gain dépend de la décision de l'employeur d'allonger la durée de travail.",
      "L'effet sur le nombre total d'emplois n'est pas établi.",
    ],
  },

  "chomage": {
    question: "Pour aider les chômeurs à retrouver un emploi, faut-il raccourcir et conditionner les aides, ou garantir un emploi à ceux qui sont au chômage depuis longtemps ?",
    exemple: "Si on raccourcit l'indemnisation, une personne au chômage touche son allocation moins longtemps et est poussée à reprendre un travail plus vite. Si on garantit un emploi, une personne au chômage depuis longtemps se verrait proposer un poste.",
    mots: [
      ["indemnisation du chômage", "L'argent versé chaque mois à une personne qui a perdu son emploi, pendant une durée limitée."],
      ["conditionner une aide", "Poser des conditions pour la recevoir, par exemple chercher activement du travail."],
      ["plafonner", "Fixer un montant maximum à ne pas dépasser."],
      ["chômeurs de longue durée", "Les personnes sans emploi depuis longtemps."],
      ["garantie d'emploi", "L'engagement de proposer un emploi à une personne au chômage."],
    ],
    aujourdhui: [
      { texte: "L'assurance chômage est gérée à parts égales par les représentants des salariés et des employeurs.", preuve: "Négociation collective, dont les salaires de branche ; gestion paritaire de l'assurance chômage" },
      { texte: "En 2025, le taux de chômage est de 7,7 % ; au troisième trimestre 2026, il est de 8,2 %.", preuve: "Le chômage remonte : 7,3 % en 2022, 8,2 % au troisième trimestre 2026" },
      { texte: "Une réforme de l'assurance chômage lancée en 2019 a été évaluée par un comité en 2024 et en 2025.", preuve: "rapport du comité d'évaluation, avril 2025, et rapport intermédiaire, février 2024" },
    ],
    a: {
      pour: [
        "Selon le comité d'évaluation de la réforme de 2019, une baisse de 10 % du salaire de référence réduit de 1,4 à 5 % le temps passé sans emploi.",
        "Des allocations qui baissent avec le temps accélèrent le retour à l'emploi salarié.",
      ],
      contre: [
        "Selon le même comité, la reprise d'emploi se fait surtout par des contrats de moins de 6 mois.",
        "Pour la moitié des cas, exiger une durée de travail plus longue avant d'avoir droit aux aides mène à un emploi peu durable.",
      ],
    },
    b: {
      pour: [],
      contre: [],
    },
  },

  // ───────────── 03 — Santé et protection sociale ─────────────
  "remboursement": {
    question: "Qui doit payer les soins : uniquement la Sécurité sociale, ou chacun peut-il choisir une assurance privée dès le premier euro ?",
    exemple: "Avec un remboursement à 100 % par la Sécurité sociale, on ne paierait plus rien chez le médecin ou à la pharmacie pour les soins couverts, mais les prélèvements publics augmenteraient. Avec le choix d'un assureur privé, chacun choisirait son assurance, et les assureurs se feraient concurrence.",
    mots: [
      ["Sécurité sociale", "Le système public qui rembourse une partie des soins, finance les retraites et verse des aides aux familles."],
      ["complémentaire santé (mutuelle)", "Une assurance qui rembourse une partie de ce que la Sécurité sociale ne rembourse pas."],
      ["assureur privé", "Une entreprise qui vend des assurances, qu'on choisit et qu'on paie."],
      ["dès le premier euro", "Dès le premier euro de dépense de soins, sans partie à payer soi-même."],
      ["reste à charge", "La part de la dépense de soins que les ménages paient eux-mêmes, après remboursement par la Sécurité sociale et la complémentaire."],
      ["ticket modérateur, franchise", "Des petites sommes que le patient paie lui-même sur certains soins ou médicaments."],
    ],
    aujourdhui: [
      { texte: "En 2025, les ménages paient eux-mêmes 7,7 % de leurs dépenses de soins, contre 10,3 % en 2010.", preuve: "7,7 % de la consommation de soins" },
      { texte: "Plus de 95 % des habitants ont une complémentaire santé ; 4 % n'en ont pas.", preuve: "Plus de 95 % de la population a une complémentaire, 4 % n'en ont pas, 13 % chez les chômeurs" },
      { texte: "La loi fixe les principes de la Sécurité sociale, et une loi de financement vote chaque année les dépenses d'assurance maladie.", preuve: "Les principes de la sécurité sociale relèvent de la loi, l'équilibre et l'ONDAM de la loi de financement annuelle" },
    ],
    a: {
      pour: ["Il n'y aurait qu'un seul payeur, et des frais de gestion seraient évités."],
      contre: ["Cela demande plus de dépenses publiques et plus de prélèvements."],
    },
    b: {
      pour: ["Les assureurs seraient en concurrence, selon son défenseur."],
      contre: ["Les assureurs pourraient choisir leurs clients selon leur état de santé ; ce risque n'est pas évalué dans les sources lues."],
    },
  },

  "aides-sociales": {
    question: "Pour les aides sociales, faut-il poser des conditions (nationalité, durée de résidence, activité) ou les regrouper, ou au contraire relever les montants minimums ?",
    exemple: "Si on pose des conditions ou si on regroupe les aides, certaines personnes ne pourraient plus les toucher, ou les recevraient sous une autre forme. Si on relève les minimums, les personnes qui vivent de ces aides toucheraient plus, et cela coûterait plus à l'État.",
    mots: [
      ["minima sociaux", "Des aides versées aux personnes qui ont très peu de ressources, comme le RSA ou l'aide aux adultes handicapés."],
      ["RSA", "Le revenu de solidarité active : une aide mensuelle pour les personnes sans ressources ou avec de très faibles ressources."],
      ["prestations non contributives", "Des aides qu'on touche sans avoir cotisé avant, selon sa situation et ses ressources."],
      ["conditionner", "Poser des conditions pour avoir droit à une aide."],
      ["fusionner des aides", "Regrouper plusieurs aides en une seule."],
      ["taux de pauvreté", "La part des habitants dont le revenu est sous un seuil fixé à 60 % du revenu du milieu de la population."],
    ],
    aujourdhui: [
      { texte: "Les minima sociaux sont versés sous condition de ressources : le RSA, l'aide aux adultes handicapés et le minimum vieillesse.", preuve: "Minima sociaux : prestations versées sous condition de ressources, dont le revenu de solidarité active (RSA), l'allocation aux adultes handicapés (AAH) et le minimum vieillesse" },
      { texte: "En 2024, le Conseil constitutionnel a jugé qu'exiger cinq ans de résidence pour certaines aides allait trop loin.", preuve: "Le Conseil constitutionnel a jugé en 2024 qu'exiger cinq ans de résidence pour certaines prestations portait une atteinte disproportionnée aux exigences constitutionnelles" },
      { texte: "En 2024, 15,4 % de la population vit sous le seuil de pauvreté.", preuve: "recul de la pauvreté, qui touche 15,4 % de la population en 2024" },
    ],
    a: {
      pour: ["Cela simplifierait les aides et encouragerait à travailler, selon leurs défenseurs."],
      contre: ["Une condition de durée de résidence se heurte à la décision du Conseil constitutionnel de 2024."],
    },
    b: {
      pour: ["Cela ferait reculer la pauvreté, qui touche 15,4 % de la population en 2024."],
      contre: ["Relever les minima aurait un coût, qui n'est pas chiffré dans les sources lues."],
    },
  },

  // ───────────── 04 — Retraites ─────────────
  "age-retraite": {
    question: "À quel âge doit-on pouvoir partir à la retraite : plus tard qu'aujourd'hui, ou plus tôt, vers 62 ans puis 60 ans ?",
    exemple: "Si l'âge de départ est relevé, une personne travaillerait quelques années de plus avant de toucher sa pension. S'il est abaissé, elle partirait plus tôt, et le système de retraites coûterait plus cher à financer.",
    mots: [
      ["âge légal de départ", "L'âge à partir duquel on a le droit de prendre sa retraite."],
      ["durée de cotisation", "Le nombre d'années (ou de trimestres) pendant lesquelles on a payé des cotisations pour avoir une retraite complète."],
      ["cotisations", "Une part du salaire versée pour financer les retraites et le reste de la Sécurité sociale."],
      ["décote", "Une baisse du montant de la pension quand on part sans avoir tous ses trimestres."],
      ["annuités", "Les années de cotisation."],
      ["taux plein", "Une pension sans baisse, quand on a tous ses trimestres."],
    ],
    aujourdhui: [
      { texte: "Une loi de 2023 a porté l'âge légal de 62 à 64 ans, mais ce relèvement est suspendu pour certaines générations.", preuve: "porté de 62 à 64 ans en 2023, relèvement suspendu pour les générations 1964 et début 1965" },
      { texte: "Fin décembre 2025, la loi sur le financement de la Sécurité sociale pour 2026 a suspendu le relèvement de l'âge.", preuve: "Financement de la sécurité sociale pour 2026 (suspension du relèvement de l'âge)" },
      { texte: "Après cette suspension, l'âge légal est de 62 ans et 9 mois pour les personnes nées en 1964, et de 64 ans à partir de celles nées en 1969.", preuve: "l'âge légal est de 62 ans et 9 mois pour la génération 1964 et de 64 ans à partir de celle de 1969" },
      { texte: "Sans tous ses trimestres, la pension baisse (décote), jusqu'à l'âge de 67 ans.", preuve: "trimestres donnant droit au taux plein ; en dessous, une décote s'applique jusqu'à 67 ans" },
    ],
    a: {
      pour: [
        "Selon la Cour des comptes, passer à 65 ans pour les générations 1968 à 1972 améliorerait le solde du système d'un peu moins de 5 milliards d'euros en 2035.",
        "Selon des modèles cités par le Conseil d'orientation des retraites, un an de plus crée 200 000 à 240 000 emplois au bout de vingt ans.",
      ],
      contre: [
        "Le Conseil d'orientation des retraites relève une hausse temporaire du chômage, des reports vers d'autres dépenses et moins de temps libre.",
        "Les départs anticipés limitent l'effet de la mesure.",
      ],
    },
    b: {
      pour: [
        "Un défenseur de cette idée invoque l'espérance de vie plus courte des ouvriers et des métiers pénibles, avec un financement par l'emploi et les revenus financiers.",
        "Un parti annonce un solde positif de 4,7 milliards d'euros en 2032.",
      ],
      contre: [
        "Selon le Conseil d'orientation des retraites, financer cette mesure par des cotisations ou en réduisant les pensions pèse sur l'activité.",
      ],
    },
  },

  "capitalisation": {
    question: "En plus des retraites actuelles, faut-il ajouter une épargne placée pour chacun, obligatoire ou collective ?",
    exemple: "Si on ajoute de la capitalisation, une partie de l'argent mis de côté pendant la vie de travail serait placée, et la retraite dépendrait aussi de ce que ces placements rapportent. Si on n'en ajoute pas, les retraites restent payées uniquement avec les cotisations des personnes qui travaillent.",
    mots: [
      ["répartition", "Le système actuel : les cotisations des personnes qui travaillent paient les retraites de l'année."],
      ["capitalisation", "Un système où chacun met de l'argent de côté, qui est placé, pour sa propre retraite."],
      ["pension", "L'argent versé chaque mois à une personne retraitée."],
      ["épargne", "De l'argent mis de côté plutôt que dépensé."],
      ["cotisations", "Une part du salaire versée pour financer les retraites."],
    ],
    aujourdhui: [
      { texte: "Aujourd'hui, les retraites sont surtout payées par les cotisations des actifs (répartition).", preuve: "Répartition : les cotisations des actifs financent les pensions de l'année" },
      { texte: "La capitalisation, c'est-à-dire l'épargne placée pour sa retraite, est surtout facultative en France.", preuve: "la capitalisation, épargne placée pour sa propre retraite, est surtout facultative en France" },
      { texte: "L'épargne retraite représente 2,2 % des prestations versées en 2023.", preuve: "l'épargne retraite représente 2,2 % des prestations en 2023" },
      { texte: "Des plans d'épargne retraite existent depuis une loi de 1997.", preuve: "Création des plans d'épargne retraite" },
    ],
    pour: [
      "Ses défenseurs la présentent comme un complément aux pensions de la répartition.",
      "Une proposition en attend une partie des 42 milliards d'euros d'économies visés.",
    ],
    contre: [
      "Des cotisations dirigées vers la capitalisation manqueraient à la répartition pendant la période de transition.",
    ],
  },

  // ───────────── 05 — Éducation et recherche ─────────────
  "examens": {
    question: "À l'école, faut-il réussir un examen pour passer d'un niveau à l'autre, et prévoir le redoublement, des groupes de niveau ou la fin du collège unique ?",
    exemple: "Si on dit oui, un élève devrait réussir un examen à la fin de l'école primaire pour entrer au collège, et pourrait redoubler en cas d'échec. Si on dit non, les élèves continueraient de passer au niveau suivant avec leur classe d'âge.",
    mots: [
      ["examen de passage", "Un examen à réussir pour entrer dans le cycle d'études suivant."],
      ["redoublement", "Refaire une année de classe parce qu'on n'a pas le niveau pour passer à la suivante."],
      ["groupes de niveau", "Des groupes d'élèves de même niveau dans une matière, au lieu d'une classe mélangée."],
      ["collège unique", "Le principe d'un même collège et d'un même parcours pour tous les élèves après l'école primaire."],
      ["primaire", "L'école avant le collège, de la maternelle au CM2."],
    ],
    aujourdhui: [
      { texte: "La loi fixe les principes de l'enseignement ; le reste de l'organisation de la scolarité peut être fixé par décret, sans vote.", preuve: "Principes fondamentaux de l'enseignement (loi) ; crédits de l'éducation et de la recherche ; organisation de la scolarité par décret et arrêté" },
      { texte: "En mathématiques, le score des élèves de quatrième à un test international passe de 530 en 1995 à 479 en 2023, sous la moyenne européenne.", preuve: "le score TIMSS en mathématiques passe de 530 en 1995 à 479 en 2023, sous la moyenne de l'UE et de l'OCDE (507)" },
    ],
    pour: [
      "En quatrième, le score en mathématiques à un test international est passé de 530 en 1995 à 479 en 2023, sous la moyenne européenne (507).",
    ],
    contre: [
      "Un examen qui sélectionne demande de prévoir une solution pour les élèves qui échouent.",
    ],
  },

  "ecole-autonomie": {
    question: "Comment organiser les écoles : donner plus de liberté aux écoles et aux familles, ou chercher d'abord à mélanger les milieux sociaux ?",
    exemple: "Avec des écoles autonomes et sans carte scolaire, une famille choisirait l'école de son enfant, et le chef d'établissement aurait plus de pouvoir. Avec une priorité à la mixité sociale, les secteurs scolaires seraient revus et l'école privée serait associée à l'objectif de mélange.",
    mots: [
      ["autonomie des écoles", "Des écoles qui décident elles-mêmes de davantage de choses, comme le recrutement ou le budget."],
      ["carte scolaire", "La règle qui décide dans quelle école publique un enfant va, selon son adresse."],
      ["secteur scolaire", "La zone autour d'un collège ou d'une école : les enfants qui y habitent y sont inscrits."],
      ["privé sous contrat", "Des écoles privées dont l'État paie les enseignants."],
      ["mixité sociale", "Le fait que des élèves de milieux différents étudient dans la même école."],
    ],
    aujourdhui: [
      { texte: "Pour les collèges publics, le département fixe les secteurs et le directeur académique y affecte les élèves.", preuve: "Le département fixe les secteurs des collèges publics ; le directeur académique y affecte les élèves" },
      { texte: "L'État finance 55 % de la dépense des écoles privées sous contrat au primaire et 68 % dans le second degré.", preuve: "L'État finance 55 % de la dépense du privé sous contrat dans le premier degré et 68 % dans le second" },
      { texte: "En mars 2026, la Cour des comptes a recensé 1 550 collèges où les milieux sociaux sont très peu mélangés.", preuve: "la Cour des comptes (mars 2026) recense 1 550 collèges très peu mixtes" },
    ],
    a: {
      pour: ["La Cour des comptes relève la rigidité des affectations d'élèves, décidées selon un barème."],
      contre: ["Sans secteurs scolaires, les élèves risquent de se regrouper davantage selon leur milieu."],
    },
    b: {
      pour: ["La part d'élèves très favorisés dans le privé sous contrat est passée de 26,4 % à 40,2 % entre 2000 et 2021."],
      contre: ["Avec des contraintes de mixité, les familles ont moins de choix."],
    },
  },

  "universite": {
    question: "Pour entrer à l'université, faut-il que tous les bacheliers puissent s'inscrire gratuitement, sans sélection, ou que les universités choisissent leurs étudiants ?",
    exemple: "Sans sélection, un bachelier pourrait s'inscrire dans la filière de son choix, mais il faudrait financer plus de places. Avec une sélection, chaque université choisirait ses étudiants, et certains bacheliers n'obtiendraient pas la filière voulue.",
    mots: [
      ["Parcoursup", "La plateforme nationale où les lycéens font leurs vœux pour les études supérieures."],
      ["sélection", "Le fait de choisir les étudiants admis, selon leur dossier ou leur niveau."],
      ["gratuité des études", "Des études sans frais d'inscription pour l'étudiant."],
      ["bachelier", "Une personne qui a réussi le baccalauréat."],
      ["université", "Un établissement public d'études supérieures, où l'on prépare des licences, des masters et des doctorats."],
    ],
    aujourdhui: [
      { texte: "L'entrée dans le supérieur passe par Parcoursup, une procédure nationale créée par une loi de 2018.", preuve: "Parcoursup : procédure nationale d'accès à l'enseignement supérieur, issue de la loi de 2018" },
      { texte: "En 2020, la Cour des comptes a jugé que Parcoursup fonctionne, mais qu'il manque de transparence.", preuve: "la Cour des comptes (2020) juge Parcoursup fonctionnel mais peu transparent" },
      { texte: "En 2025, plus de 3 millions d'étudiants sont inscrits dans le supérieur, dont 786 800 dans le privé.", preuve: "3 049 600, dont 786 800 dans le privé" },
    ],
    a: {
      pour: [],
      contre: ["La gratuité et l'accès sans sélection auraient un coût, qui n'est pas chiffré dans les sources lues."],
    },
    b: {
      pour: [],
      contre: ["La sélection écarte une partie des bacheliers."],
    },
  },
};
