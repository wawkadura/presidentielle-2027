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
// Une position = [nom, côté, preuve, précisions] :
//  - côté   : "a", "b" (tout à fait de ce côté), "plutot-a", "plutot-b",
//             "m" (entre les deux), "pour", "contre", "plutot-pour",
//             "plutot-contre" ;
//  - preuve : la lettre de l'option dont la rubrique « Qui la défend » nomme la
//             personne, ou { fiche: "…" } = un extrait EXACT de sa « Position
//             résumée » sur ce thème (matrice des candidats) ;
//  - précisions (4e case, facultative) : une chaîne = une réserve écrite dans
//             le document ; ou { nuance, extrait, reserve }.
//
// « Plutôt » se mérite : la personne est de ce côté, mais les documents disent
// aussi autre chose (une mesure qui va dans l'autre sens, une version atténuée,
// ou seulement une partie de la proposition). Il faut alors :
//  - nuance  : une phrase simple qui le dit ;
//  - extrait : les mots EXACTS du document qui le prouvent (fiche du thème ou
//              « Position résumée » de la personne).
// Sans cela, la personne est placée « tout à fait » du côté où le document la
// cite. On ne devine jamais une intensité.
//
// Une personne absente d'un curseur n'y est « pas documentée » : ce n'est ni
// un accord ni un désaccord, et la question ne compte pas pour elle.
//
// Toutes les questions sont montrées sur la page « Comparer ». Le quiz ne
// garde que celles où au moins REGLAGES.minPlaces personnes sont placées, et
// pas toutes du même côté (calcul fait dans lib/quiz.ts, jamais à la main).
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
      ["Attal", "a", { fiche: "Il s'engage à n'augmenter aucun impôt pendant le quinquennat et propose 150 Md€ d'économies, dont 100 000 postes en moins dans l'État et les collectivités" }],
      ["Lisnard", "a", { fiche: "Il annonce 80 Md€ d'économies dès la première année et au moins 200 Md€ par an en fin de quinquennat (Saint-Raphaël, 3 juillet 2026)" }],
      ["Philippe", "a", { fiche: "Déficit ramené sous 2,5 % de la richesse nationale à la fin du quinquennat, soit près de 150 Md€ d'économies, sans aucun nouvel impôt pendant cinq ans" }],
      ["Retailleau", "a", { fiche: "Il présente un plan de 197 Md€ d'économies en 2032, dont 146 Md€ pour réduire le déficit et 51 Md€ rendus aux ménages et aux entreprises" }],
      ["Zemmour", "a", { fiche: "il propose 800 000 postes publics non renouvelés, soit un tiers des départs à la retraite, sans licenciements, avec 2,2 millions d'emplois protégés" }],
      ["Dupont-Aignan", "plutot-a", { fiche: "Il propose un « projet d'assainissement des comptes publics » pour « rendre aux Français » les milliards qu'il juge gaspillés (Union européenne, aide à l'Ukraine, éolien, fausses cartes Vitale)" }, { nuance: "Il propose d'assainir les comptes en réduisant des dépenses qu'il juge gaspillées et de baisser les taxes, sans hausse d'impôt sur les hauts patrimoines dans ses textes.", extrait: "Il propose un « projet d'assainissement des comptes publics » pour « rendre aux Français » les milliards qu'il juge gaspillés (Union européenne, aide à l'Ukraine, éolien, fausses cartes Vitale)" }],
      ["Le Pen", "plutot-a", { fiche: "Annonce 140 milliards d'euros d'économies nettes d'ici 2032 par rapport à 2026 et environ 30 milliards d'euros de baisses d'impôts" }, { nuance: "Elle annonce des économies et des baisses d'impôts, mais soutient aussi une taxation des superprofits, ce qui fait payer plus certains revenus.", extrait: "Soutient une taxation des superprofits et une limitation des rachats d'actions, sans montant" }],
      ["Villepin", "m", { fiche: "il écrit que la baisse de la dépense publique fera l'essentiel de l'effort, par l'abolition des niches fiscales et sociales (environ 175 Md€ par an, éteintes en cinq ans)" }, { nuance: "Il écrit que la baisse de la dépense fera l'essentiel de l'effort, mais il s'agit de supprimer des niches fiscales et sociales, c'est-à-dire des avantages d'impôt ou de cotisations ; le reste vient de hausses d'impôts, dont le patrimoine.", extrait: "il écrit que le dernier tiers de l'effort vient de hausses d'impôts" }],
      ["Roussel", "plutot-b", { fiche: "Il cite une « juste contribution des grandes fortunes » et la lutte contre la fraude fiscale, sans taux ni assiette" }, { nuance: "Il ne cite que les grandes fortunes, sans taux ni assiette, et ne publie ni objectif de déficit ni montant d'économies ; rien sur les hauts revenus ni sur les héritages.", extrait: "la seule économie nommée est le gel des budgets militaires" }],
      ["Glucksmann", "b", { fiche: "Il propose une contribution exceptionnelle sur les plus hauts patrimoines, une seule année, pour 50 Md€" }],
      ["Mélenchon", "b", { fiche: "Il propose un impôt sur le revenu à 14 tranches, l'ISF rétabli et renforcé, la fin de la flat tax et un héritage maximal de 12 millions d'euros" }],
    ],
  },
  {
    id: "regle-budget", theme: "01", type: "duel",
    titre: "Faut-il une règle qui encadre le budget ?",
    a: { opt: "D", texte: "Oui : une « règle d'or » dans la Constitution ou dans une loi" },
    b: { opt: "D", texte: "Non : suspendre ou renégocier la règle européenne des 3 %" },
    positions: [
      ["Attal", "a", { fiche: "Il veut inscrire dans la Constitution une double règle d'or, par référendum, avec un déficit sous 3 % avant 2032 et un déficit nul en 2037" }],
      ["Le Pen", "a", { fiche: "Veut inscrire une règle d'or budgétaire dans la Constitution par référendum" }],
      ["Philippe", "a", { fiche: "Règle d'or budgétaire inscrite dans la Constitution, adoptée par référendum dès le début du quinquennat" }],
      ["Retailleau", "a", { fiche: "Il propose de demander au Président de soumettre au référendum, dans les cent jours, le projet de loi constitutionnelle de 2011 sur l'équilibre des finances publiques (la règle d'or), puis des lois-cadres de trois ans au moins" }],
      ["Villepin", "a", { fiche: "Il propose une loi organique fixant une règle pluriannuelle de déficit sur les cinq ans de la législature, opposable aux lois de finances" }],
      ["Mélenchon", "b", { fiche: "il propose de suspendre pour tous la règle des 3 % de déficit, avec d'autres États" }],
    ],
  },

  // 02 — Emploi et pouvoir d'achat
  {
    id: "salaires", theme: "02", type: "duel",
    titre: "Augmenter les salaires : comment ?",
    a: { opt: "A", texte: "Par la loi : hausse du Smic, salaires indexés sur les prix, hausse générale" },
    b: { opt: "B", texte: "En baissant les cotisations ou la CSG, pour un salaire net plus élevé" },
    positions: [
      ["Arthaud", "a", { fiche: "Elle propose un Smic à 2 200 € net, « un minimum », pour salariés, travailleurs handicapés et retraités" }],
      ["Mélenchon", "a", { fiche: "Il propose le SMIC à 1 700 euros net immédiatement et l'indexation des salaires sur l'inflation dans le privé et le public" }],
      ["Roussel", "a", { fiche: "Il propose un SMIC à 2 200 € brut par mois (contre 1 867 € depuis le 1er juin 2026)" }],
      ["Glucksmann", "m", { fiche: "Il annonce un Smic à 1 700 € net par mois, en combinant la hausse du salaire brut et la baisse de la CSG" }, { nuance: "Il annonce à la fois une hausse du Smic (côté loi) et une baisse de la CSG (côté salaire net).", extrait: "il propose une CSG progressive jusqu'à 4 000 € net par mois" }],
      ["Philippe", "plutot-b", { fiche: "Heures au-delà de 35 heures exonérées d'impôt et de cotisations salariales, cotisations patronales supprimées au-delà de la 37e heure" }, { nuance: "Il baisse les cotisations sur les heures travaillées au-delà de 35 heures, pas sur tous les salaires ; il ne propose pas de hausse du Smic, sauf son alignement à Mayotte.", extrait: "exonérées d'impôt et de cotisations salariales" }],
      ["Attal", "b", { fiche: "Il propose de supprimer la CSG sur les 3 000 premiers euros bruts de chaque salaire (« droit au brut »), pour un gain pouvant aller jusqu'à 270 € nets par mois dès l'été 2027" }],
      ["Dupont-Aignan", "b", { fiche: "il propose un Smic à 1 600 € net par une baisse des cotisations salariales" }],
      ["Lisnard", "b", { fiche: "Il propose de baisser les cotisations patronales et salariales : 120 Md€ rendus en salaire net, soit 250 € net par mois pour un revenu médian de 2 500 € (La Gagne, 29 août 2026)" }],
      ["Retailleau", "b", { fiche: "Il propose de baisser les cotisations de 30 Md€ par an, la moitié pour les salariés (environ 500 € nets par an au salaire médian) et la moitié pour les entreprises" }],
      ["Villepin", "b", { fiche: "Il propose de basculer plus de 200 Md€ de cotisations vers la CSG sur dix ans, pour +200 € nets par mois en moyenne et +100 € au Smic" }],
      ["Zemmour", "b", { fiche: "Il annonce 10 % de hausse de revenus pour tous les actifs par la suppression de la CSG" }],
    ],
  },
  {
    id: "temps-travail", theme: "02", type: "accord", opt: "C",
    titre: "Faut-il allonger ou assouplir le temps de travail ?",
    enonce: "Fin des 35 heures obligatoires, durée annuelle relevée ou heures supplémentaires sans cotisations",
    positions: [
      ["Lisnard", "pour", { fiche: "il annonce la sortie du cadre des 35 heures (Lyon, 13 décembre 2026)" }],
      ["Philippe", "pour", { fiche: "Fin des 35 heures obligatoires, durée du travail fixée dans l'entreprise par accord" }],
      ["Retailleau", "pour", { fiche: "Il propose un seuil « zéro cotisation » à partir de 1 623 heures par an, au lieu de 1 607, avec le temps de travail annualisé : au-delà, plus aucune cotisation sociale sur les heures supplémentaires (la CSG et la CRDS restent dues)" }],
      ["Attal", "plutot-pour", { fiche: "Il propose de supprimer le plafond légal d'heures supplémentaires (220 heures par an à défaut d'accord collectif)" }, { nuance: "Les documents le citent pour la fin du plafond d'heures supplémentaires et pour une semaine de quatre jours à heures constantes, pas pour un allongement général ni pour un changement de la durée légale.", extrait: "Il propose de supprimer le plafond légal d'heures supplémentaires (220 heures par an à défaut d'accord collectif) ; Il propose une semaine de quatre jours « si on le souhaite et quand c'est possible », à nombre d'heures mensuelles constant" }],
      ["Dupont-Aignan", "plutot-pour", { fiche: "il propose de défiscaliser les heures supplémentaires" }, { nuance: "Il propose de défiscaliser les heures supplémentaires, mais ne dit rien de la fin des 35 heures.", extrait: "il propose de défiscaliser les heures supplémentaires" }],
      ["Arthaud", "plutot-contre", { fiche: "elle propose de répartir le travail entre tous, de baisser le temps et la charge de travail sans perte de salaire et de ne licencier personne quand le travail diminue" }, { nuance: "Elle veut réduire le temps de travail et critique les projets de « travailler plus », mais les documents ne disent rien de la fin des 35 heures ni des heures supplémentaires.", extrait: "elle propose de répartir le travail entre tous, de baisser le temps et la charge de travail sans perte de salaire et de ne licencier personne quand le travail diminue" }],
      ["Mélenchon", "contre", { fiche: "il propose de rétablir immédiatement les 35 heures légales, les 32 heures dans les métiers pénibles ou de nuit et une sixième semaine de congés payés" }, { reserve: "Placé d'après la mesure inverse qu'il propose (retour aux 35 heures, 32 heures dans les métiers pénibles) ; son programme ne commente pas les projets d'allongement." }],
      ["Roussel", "contre", { fiche: "il répond à David Lisnard, qui veut en finir avec les 35 heures, que ce projet obligerait les salariés à « travailler plus sans gagner plus » (compte rendu du site de campagne)" }, { reserve: "D'après le résumé, sur son site de campagne, de sa réponse à David Lisnard ; ce n'est pas une mesure de programme." }],
    ],
  },
  {
    id: "chomage", theme: "02", type: "duel",
    titre: "Chômage et aides : quelle direction ?",
    a: { opt: "D", texte: "Raccourcir l'indemnisation du chômage, conditionner ou plafonner les aides" },
    b: { opt: "D", texte: "Garantir un emploi aux chômeurs de longue durée" },
    positions: [
      ["Attal", "a", { fiche: "Il veut reprendre la réforme de l'assurance chômage : durée maximale d'indemnisation de 15 mois et durée minimale de cotisation de 8 mois" }],
      ["Philippe", "a", { fiche: "Indemnisation du chômage limitée à 12 mois au lieu de 18 (moins de 50 ans selon le site, sauf seniors selon le livret)" }],
      ["Retailleau", "a", { fiche: "Il propose de réduire les durées d'indemnisation du chômage et de plafonner les allocations : fin de l'indemnisation au refus d'une troisième offre raisonnable, indemnisation des ruptures conventionnelles limitée à six mois, dégressivité accélérée au-dessus de 3 000 € nets" }],
      ["Zemmour", "a", { fiche: "indemnisation du chômage ramenée de 18 à 12 mois, allocation de 75 % du salaire au début et de 50 % à la fin, trois mois de travail exigés pour un mois indemnisé, ruptures conventionnelles exclues" }, { reserve: "D'après la presse, qui rapporte son entretien du 26 novembre 2026 ; ses pages de campagne n'en parlent pas." }],
      ["Dupont-Aignan", "plutot-a", { fiche: "il propose de « plafonner le cumul des aides sociales en dessous du SMIC »" }, { nuance: "Il propose de plafonner le cumul des aides sociales ; rien n'est relevé sur la durée d'indemnisation du chômage.", extrait: "il propose de « plafonner le cumul des aides sociales en dessous du SMIC »" }],
      ["Lisnard", "plutot-a", { fiche: "il propose une allocation sociale unique plafonnée (Lyon, 13 décembre 2026)" }, { nuance: "Il propose de plafonner les aides (une allocation sociale unique plafonnée) ; sur l'assurance chômage, il parle de réforme sans dire s'il raccourcit l'indemnisation.", extrait: "il propose une allocation sociale unique plafonnée" }],
      ["Mélenchon", "b", { fiche: "il propose une garantie d'emploi : tout chômeur de longue durée pourra se voir proposer un emploi au moins au SMIC revalorisé, sur la base du volontariat" }],
    ],
  },

  // 03 — Santé et protection sociale
  {
    id: "remboursement", theme: "03", type: "duel",
    titre: "Qui doit rembourser les soins ?",
    a: { opt: "C", texte: "La Sécurité sociale, à 100 %" },
    b: { opt: "C", texte: "Chacun peut choisir un assureur privé dès le premier euro" },
    positions: [
      ["Mélenchon", "a", { fiche: "Il propose le « 100 % Sécu » : soins prescrits remboursés à 100 %, complémentaires santé intégrées à la Sécurité sociale, zéro reste à charge" }],
      ["Roussel", "a", { fiche: "Il propose que la Sécurité sociale rembourse 100 % des soins prescrits, financée par les cotisations et gérée par les assurés sociaux" }],
      ["Lisnard", "b", { fiche: "dès le premier euro" }],
    ],
  },
  {
    id: "aides-sociales", theme: "03", type: "duel",
    titre: "Aides sociales : poser des conditions, ou relever les minima ?",
    a: { opt: "E", texte: "Conditionner, réserver ou fusionner des aides" },
    b: { opt: "E", texte: "Relever les minima sociaux" },
    positions: [
      ["Lisnard", "a", { fiche: "il propose des prestations sociales non contributives conditionnées à dix ans de résidence régulière (Lyon, 13 décembre 2026)" }, { reserve: "Dix ans de résidence au meeting de Lyon ; il avait parlé de cinq ans en août 2026." }],
      ["Retailleau", "a", { fiche: "Il propose de fusionner douze dispositifs en un Revenu familial de 240 € par enfant et par mois, conditionné à une résidence régulière et à cinq ans d'activité professionnelle" }],
      ["Zemmour", "a", { fiche: "Il propose de réserver les aides sociales non contributives et les allocations familiales aux Français et de supprimer l'AME" }],
      ["Philippe", "plutot-a", { fiche: "RSA des délinquants condamnés suspendu automatiquement sauf décision contraire du maire, amendes impayées prélevées sur les prestations sociales, aides versées aux étrangers alignées sur la moyenne européenne" }, { nuance: "Il fusionne des aides et pose des conditions ciblées (RSA suspendu pour les délinquants condamnés) ; rien n'est relevé sur le niveau des minima sociaux.", extrait: "RSA des délinquants condamnés suspendu automatiquement" }],
      ["Le Pen", "m", { fiche: "Veut suspendre l'APA et l'Aspa au-delà de 3 000 euros de pension" }, { nuance: "Elle défend les deux côtés : plafonner des aides pour les pensions élevées et revaloriser le minimum vieillesse.", extrait: "Défend la revalorisation des pensions et du minimum vieillesse, sans montant" }],
      ["Arthaud", "plutot-b", { fiche: "elle demande une augmentation massive des allocations et des pensions, indexée sur les prix" }, { nuance: "Elle demande de relever les allocations et les pensions, mais les textes ne nomment pas les minima sociaux et ne disent rien du conditionnement ou de la fusion des aides.", extrait: "elle demande une augmentation massive des allocations et des pensions, indexée sur les prix" }],
      ["Mélenchon", "b", { fiche: "il propose une garantie d'autonomie qui porte le revenu mensuel au seuil de pauvreté (1 337 euros pour une personne seule) et le relèvement des minima sociaux" }],
    ],
  },

  // 04 — Retraites
  {
    id: "age-retraite", theme: "04", type: "duel",
    titre: "L'âge de départ à la retraite",
    a: { opt: "A", texte: "Le relever vers 65 ans, ou allonger la durée de cotisation" },
    b: { opt: "B", texte: "Le ramener à 62 ans, puis à 60 ans" },
    positions: [
      ["Lisnard", "a", { fiche: "Il dit qu'augmenter l'âge de départ à la retraite est incontournable : une dernière réforme paramétrique (BFMTV et Le Figaro, 22 novembre 2026)" }],
      ["Philippe", "a", { fiche: "Âge de départ porté progressivement à 65 ans et durée de cotisation à 45 ans en moins de dix ans, sans hausse des cotisations ni baisse des pensions" }],
      ["Retailleau", "plutot-a", { fiche: "Il propose le droit de partir dès 63 ans et un taux plein garanti à 65 ans quelle que soit la durée cotisée, ces deux âges évoluant ensuite avec l'espérance de vie selon une formule inscrite dans la loi" }, { nuance: "L'âge de départ passe à 63 ans puis évolue avec l'espérance de vie, mais le taux plein est ramené de 67 à 65 ans et la pension n'est réduite que d'environ 7 % par année manquante avant 65 ans.", extrait: "Il propose que la pension baisse d'environ 7 % par année de départ avant 65 ans (86 % de la pension à 63 ans, 93 % à 64 ans), et ramène de 67 à 65 ans l'âge d'annulation de la décote" }],
      ["Glucksmann", "plutot-b", { fiche: "au débat du 4 octobre 2026, il se prononce pour l'abrogation de la réforme de 2023 et un âge de 62 ans" }, { nuance: "Il veut revenir à 62 ans, mais il écarte un retour à 60 ans ; il veut aussi un départ plus tôt pour certains et plus tard pour d'autres.", extrait: "et écarte un retour à 60 ans" }],
      ["Le Pen", "plutot-b", { fiche: "Propose un départ en cinq paliers de six mois de 60 à 62 ans, avec 40 annuités pour ceux qui ont commencé avant 20 ans et 42 après 23 ans" }, { nuance: "Elle revient vers 60 ans par paliers, mais selon franceinfo elle ne propose plus un retour à 60 ans pour tous.", extrait: "Ne propose plus un retour à la retraite à 60 ans mais un départ à 62 ans avec aménagements, selon franceinfo en juillet 2026" }],
      ["Mélenchon", "b", { fiche: "Il propose d'abroger la réforme qui porte l'âge de départ à 64 ans, puis d'abaisser l'âge jusqu'à restaurer la retraite à 60 ans à taux plein pour 40 annuités de cotisations" }],
      ["Roussel", "b", { fiche: "Il demande l'abrogation totale de la réforme de 2023, qui a reporté l'âge légal à 64 ans, et le retour de la retraite à 60 ans à taux plein" }],
    ],
  },
  {
    id: "capitalisation", theme: "04", type: "accord", opt: "D",
    titre: "Faut-il ajouter une part de capitalisation aux retraites ?",
    enonce: "Une épargne placée, obligatoire ou collective, en plus du système actuel par répartition",
    positions: [
      ["Attal", "pour", { fiche: "Il propose un pilier de capitalisation à côté de la répartition, avec un plan d'épargne retraite de 1 000 € ouvert par l'État à chaque naissance" }],
      ["Le Pen", "pour", { fiche: "Veut un second pilier de retraite par capitalisation, obligatoire et universel, d'abord pour les actifs jusqu'à 52 ans" }],
      ["Lisnard", "pour", { fiche: "il propose une capitalisation obligatoire : 24 points de cotisation en répartition et 3 en capitalisation sur 27 ou 28, avec 30 Md€ restant à financer (BFMTV et Le Figaro, 22 novembre 2026)" }],
      ["Philippe", "pour", { fiche: "Capitalisation collective étendue à tous les salariés et plan d'épargne retraite ouvert à chaque Français, abondé de 500 € par l'État dès le premier emploi, en plus de la répartition" }],
      ["Retailleau", "pour", { fiche: "Il propose un compte de capital individuel bloqué jusqu'au départ, alimenté par une cotisation de 1 % du salaire versée pour moitié par le salarié et pour moitié par l'employeur (6 Md€ en 2032), avec pour objectif 25 à 30 % de capitalisation pour les jeunes entrants" }],
      ["Dupont-Aignan", "plutot-pour", { fiche: "il propose un capital de 10 000 € à chaque naissance, financé par la moitié de la contribution nette à l'UE et placé dans un fonds souverain, pour « un minimum retraite par capitalisation à 60 ans »" }, { nuance: "Il propose un capital placé dans un fonds souverain pour une retraite par capitalisation ; ce texte ne dit pas que ce capital s'ajoute à la répartition.", extrait: "il propose un capital de 10 000 € à chaque naissance, financé par la moitié de la contribution nette à l'UE et placé dans un fonds souverain, pour « un minimum retraite par capitalisation à 60 ans »" }],
      ["Villepin", "plutot-pour", { fiche: "il propose une capitalisation publique à rendement fixe, avec 15 Md€ par an versés sur des comptes individuels via le Fonds France" }, { nuance: "La capitalisation publique fait partie du système proposé, mais ce système doit d'abord être fixé après un an de consensus puis un référendum.", extrait: "le nouveau système doit être fixé après un an de consensus, puis un référendum au plus tard en juin 2028 (débat parlementaire jusqu'en avril 2028 dans un autre passage)" }],
      ["Zemmour", "plutot-pour", { fiche: "une sortie progressive de la répartition vers des comptes individuels de capitalisation en 20 à 30 ans, les personnes nées avant 1980 restant dans la répartition" }, { nuance: "Il veut la capitalisation, mais à la place de la répartition et non en plus ; la presse le rapporte d'après son entretien du 26 novembre 2026.", extrait: "une sortie progressive de la répartition vers des comptes individuels de capitalisation en 20 à 30 ans" }],
      ["Mélenchon", "plutot-contre", { fiche: "il propose de supprimer les avantages fiscaux de la retraite par capitalisation pour financer la répartition" }, { nuance: "Il veut retirer les avantages fiscaux de l'épargne retraite pour financer la répartition, et son programme ne propose aucune part de capitalisation ; il n'écrit pas en toutes lettres qu'il en refuse une.", extrait: "aucune part de capitalisation n'est proposée dans le programme" }],
    ],
  },

  // 05 — Éducation et recherche
  {
    id: "selection", theme: "05", type: "duel",
    titre: "École et université : faut-il plus de sélection ?",
    a: { opt: "C", texte: "Plus de sélection : un examen pour entrer au collège ou au lycée, des universités qui choisissent leurs étudiants" },
    b: { opt: "E", texte: "Moins de sélection : pas d'examen de passage, université ouverte à tous les bacheliers" },
    positions: [
      ["Retailleau", "a", { fiche: "Il propose un examen d'entrée en sixième qui détermine l'affectation en groupes de niveau, revus régulièrement, et de tourner la page du collège unique" }],
      ["Attal", "plutot-a", { fiche: "Il propose un certificat d'études pour entrer au collège et un brevet obligatoire pour entrer au lycée" }, { nuance: "Il veut des examens pour entrer au collège et au lycée ; rien n'est relevé de lui sur la sélection à l'université.", extrait: "Pas de position relevée sur la sélection à l'université ni sur la gratuité des études" }],
      ["Lisnard", "plutot-a", { fiche: "Il propose d'instaurer un examen de passage en sixième (Valeurs actuelles, 18 décembre 2026)" }, { nuance: "Il veut un examen pour entrer en sixième ; sur l'université hors médecine, seul son parti s'est exprimé.", extrait: "pas de position personnelle relevée sur l'université hors médecine, le redoublement ou la recherche hors santé" }],
      ["Philippe", "plutot-a", { fiche: "Sélection à l'université laissée aux universités, avec fermeture des formations à faible taux de diplomation et d'insertion" }, { nuance: "Il laisse les universités choisir leurs étudiants ; rien n'est relevé de lui sur un examen de passage à l'école.", extrait: "Pas de position relevée sur un examen de passage, le redoublement, le libre choix de l'école, la carte scolaire ni la recherche" }],
      ["Zemmour", "plutot-a", { fiche: "Il propose la fin du collège unique et des examens exigeants à chaque cycle" }, { nuance: "Il veut des examens à chaque cycle ; rien n'est relevé de lui sur l'entrée à l'université.", extrait: "pas de position du candidat relevée sur la recherche, l'entrée à l'université ni le choix de l'école" }],
      ["Mélenchon", "plutot-b", { fiche: "il propose l'accès sans sélection de tous les bacheliers, le démantèlement de Parcoursup et la gratuité de l'enseignement supérieur de la licence au doctorat" }, { nuance: "Il veut l'université ouverte à tous les bacheliers ; rien n'est relevé de lui sur les examens de passage à l'école.", extrait: "pas de position relevée sur des examens de passage ou le redoublement" }],
      ["Roussel", "plutot-b", { fiche: "il propose d'abroger Parcoursup et MonMaster : tout bachelier pourrait s'inscrire dans la filière de son choix et tout titulaire d'une licence accéder à un master" }, { nuance: "Il veut que tout bachelier s'inscrive dans la filière de son choix ; rien n'est relevé de lui sur les examens de passage à l'école.", extrait: "sur les examens, le redoublement, la carte scolaire, le libre choix de l'école et la gratuité des études, pas de position du candidat relevée" }],
    ],
  },
  {
    id: "ecole-autonomie", theme: "05", type: "duel",
    titre: "Organisation des écoles : autonomie, ou mixité sociale ?",
    a: { opt: "D", texte: "Écoles autonomes, libre choix de l'école, fin de la carte scolaire" },
    b: { opt: "D", texte: "Mixité sociale : y associer le privé, revoir les secteurs scolaires" },
    positions: [
      ["Retailleau", "a", { fiche: "Il propose de supprimer la carte scolaire et la règle non écrite du « 80-20 », de rendre aux familles la liberté de choisir l'école, et de créer 1 000 établissements publics innovants d'ici 2032, libres de leur recrutement et de leurs méthodes" }],
      ["Lisnard", "plutot-a", { fiche: "crédit éducation" }, { nuance: "Il supprime la carte scolaire seulement en ville et veut lier le financement public des écoles privées à la mixité.", extrait: "il propose de supprimer la carte scolaire en milieu urbain et de créer un « crédit éducation » pour que les familles choisissent leur école, tout en gardant la sectorisation en zone rurale (France 2, 10 décembre 2026, Lyon, 13 décembre 2026, et Valeurs actuelles, 18 décembre 2026)" }],
      ["Philippe", "plutot-a", { fiche: "Statut d'école publique autonome : le chef d'établissement adapte méthodes, horaires, uniforme et discipline et participe au recrutement, avec des évaluations de performance publiées" }, { nuance: "Seule l'autonomie des écoles est écrite ; rien n'est relevé sur le libre choix de l'école ni sur la carte scolaire.", extrait: "Statut d'école publique autonome" }],
      ["Attal", "m", { fiche: "Il veut plus d'autonomie pour les chefs d'établissement, qui organisent eux-mêmes le remplacement des professeurs absents" }, { nuance: "Il donne plus d'autonomie aux chefs d'établissement ; la fermeture des cent collèges « les plus ségrégués » va dans le sens de la mixité sociale, sans que ces mots soient écrits.", extrait: "Il veut fermer les 100 collèges qui concentrent le plus de difficultés et répartir leurs élèves dans d'autres établissements" }],
      ["Glucksmann", "plutot-b", { fiche: "il plaide pour appliquer un principe de mixité sociale au privé" }, { nuance: "Il est cité seulement pour la mixité sociale appliquée au privé, pas pour la révision de la carte scolaire.", extrait: "pas de position du candidat relevée sur la carte scolaire" }],
      ["Villepin", "plutot-b", { fiche: "Il écrit que le privé largement financé sur fonds publics doit prendre sa part de la mixité sociale" }, { nuance: "Il veut que le privé prenne sa part de la mixité sociale ; rien n'est relevé sur la carte scolaire.", extrait: "Il écrit que le privé largement financé sur fonds publics doit prendre sa part de la mixité sociale" }],
      ["Mélenchon", "b", { fiche: "il propose d'abroger le « choc des savoirs », une nouvelle carte scolaire contre la ségrégation socio-scolaire et un malus de financement public pour les établissements privés sous contrat qui y contribuent" }],
    ],
  },

  // 06 — Climat, énergie, environnement
  {
    id: "nucleaire", theme: "06", type: "duel",
    titre: "Le nucléaire",
    a: { opt: "A", texte: "Prolonger les réacteurs et en construire de nouveaux" },
    b: { opt: "A", texte: "Programmer la sortie du nucléaire" },
    positions: [
      ["Attal", "a", { fiche: "Il présente un plan « Messmer II » : confirmer la commande de 14 EPR 2 et viser un réacteur construit par an, sans affaiblir la sûreté" }],
      ["Lisnard", "a", { fiche: "Il présente le développement du nucléaire et de l'hydroélectricité comme un fondement de sa politique énergétique (Lyon, 13 décembre 2026)" }],
      ["Philippe", "a", { fiche: "8 réacteurs nucléaires supplémentaires en plus des 6 déjà prévus, soit 14 nouveaux réacteurs" }],
      ["Retailleau", "a", { fiche: "Il propose de fixer d'emblée un horizon de 80 ans pour les centrales nucléaires, la mise en œuvre étant conditionnée selon le site aux conclusions de l'autorité de sûreté nucléaire (ASNR)" }],
      ["Dupont-Aignan", "plutot-a", { fiche: "Il propose de baisser le prix de l'électricité « en s'appuyant sur nos centrales nucléaires »" }, { nuance: "Il s'appuie sur les centrales existantes pour baisser les prix ; il ne propose rien sur la prolongation ou la construction de réacteurs.", extrait: "Il propose de baisser le prix de l'électricité « en s'appuyant sur nos centrales nucléaires »" }],
      ["Glucksmann", "plutot-a", { fiche: "il veut prolonger et sécuriser les réacteurs nucléaires existants" }, { nuance: "Il prolonge les réacteurs existants, mais le livret ne parle pas d'en construire de nouveaux.", extrait: "le livret ne mentionne pas de nouveaux réacteurs" }],
      ["Roussel", "plutot-a", { fiche: "il propose 20 EPR2 et 12 petits réacteurs d'ici 2050, dans un pôle public de l'énergie financé par l'État" }, { nuance: "Il propose de construire de nouveaux réacteurs ; la prolongation des réacteurs existants n'est écrite que dans un texte de son parti.", extrait: "il propose 20 EPR2 et 12 petits réacteurs d'ici 2050" }],
      ["Villepin", "plutot-a", { fiche: "Il propose la poursuite du programme de six EPR2, les coûts et options étant à examiner avant les tranches suivantes" }, { nuance: "Il propose de construire de nouveaux réacteurs (six EPR2), mais la prolongation des réacteurs existants n'est pas relevée et les tranches suivantes dépendent d'un examen des coûts.", extrait: "les coûts et options étant à examiner avant les tranches suivantes" }],
      ["Le Pen", "plutot-a", { fiche: "Veut relancer le traité Euratom pour construire des réacteurs, sans nombre donné" }, { nuance: "Elle veut construire des réacteurs, sans en donner le nombre ; rien n'est relevé sur la prolongation des réacteurs existants.", extrait: "Veut relancer le traité Euratom pour construire des réacteurs, sans nombre donné" }],
      ["Mélenchon", "b", { fiche: "il propose de fermer progressivement les centrales nucléaires existantes sans les prolonger au-delà de 60 ans de durée de vie et d'arrêter le programme EPR2" }],
    ],
  },
  {
    id: "renouvelables", theme: "06", type: "duel",
    titre: "Le solaire et l'éolien",
    a: { opt: "B", texte: "Accélérer leur déploiement" },
    b: { opt: "B", texte: "Arrêter les aides publiques, voire les nouvelles installations" },
    positions: [
      ["Glucksmann", "a", { fiche: "il veut au moins doubler d'ici 2035 les capacités installées de production d'énergie renouvelable" }],
      ["Attal", "plutot-a", { fiche: "Il veut que l'hydraulique, le solaire, l'éolien, les gaz renouvelables et la géoénergie accélèrent aussi" }, { nuance: "Il demande d'accélérer ces filières, mais le texte ne fixe aucun objectif chiffré pour le solaire et l'éolien et la priorité affichée va au nucléaire.", extrait: "Pas d'objectif chiffré relevé pour le solaire et l'éolien" }],
      ["Mélenchon", "plutot-a", { fiche: "il propose d'atteindre 100 % d'énergies renouvelables au plus tard en 2060, par la montée en puissance des énergies renouvelables, la sobriété et l'efficacité, et de sortir des fossiles avant 2050" }, { nuance: "Il veut accélérer les énergies renouvelables, mais il interdit les installations solaires et éoliennes qui demandent des coupes rases de forêt.", extrait: "il propose d'interdire l'installation de photovoltaïque et d'éolien exigeant des coupes rases" }],
      ["Roussel", "plutot-a", { fiche: "Il propose de doubler la production d'électricité décarbonée d'ici 2050, en s'appuyant autant sur les énergies renouvelables que sur le nucléaire" }, { nuance: "Il veut s'appuyer sur les renouvelables autant que sur le nucléaire, mais ses textes ne parlent ni du rythme d'installation ni des aides publiques.", extrait: "en s'appuyant autant sur les énergies renouvelables que sur le nucléaire" }],
      ["Villepin", "plutot-a", { fiche: "il écrit « nucléaire et renouvelable contre les fossiles » et propose un éolien en mer industrialisé" }, { nuance: "Il propose un éolien en mer industrialisé, mais les capacités sont choisies technologie par technologie selon le prix, et aucun objectif d'accélération n'est relevé pour le solaire.", extrait: "il propose que les capacités de production d'électricité soient décidées technologie par technologie selon le prix de long terme" }],
      ["Philippe", "m", { fiche: "Énergies renouvelables développées là où elles sont efficaces, aux côtés du nucléaire, avec une obligation de stockage pour le photovoltaïque" }, { nuance: "Il veut développer les renouvelables « là où elles sont efficaces » : ni accélération générale, ni arrêt des aides.", extrait: "là où elles sont efficaces" }],
      ["Dupont-Aignan", "plutot-b", { fiche: "dont l'arrêt des projets éoliens et un moratoire sur le ZAN (zéro artificialisation nette)" }, { nuance: "Il reprend l'arrêt des projets éoliens ; il ne dit rien du solaire.", extrait: "dont l'arrêt des projets éoliens et un moratoire sur le ZAN (zéro artificialisation nette)" }],
      ["Le Pen", "plutot-b", { fiche: "S'engage à « cesser les subventionnements à perte des énergies intermittentes », selon l'AFP" }, { nuance: "Elle s'engage à cesser les subventions « à perte » ; l'arrêt des nouvelles installations (moratoire sur le solaire) n'est rapporté que par un seul média.", extrait: "Soutiendrait un moratoire sur le solaire, selon Reporterre seul" }],
      ["Retailleau", "b", { fiche: "Il propose d'abroger le volet électricité de la PPE 3, de ne plus lancer d'appels d'offres photovoltaïques et éoliens en mer tant que la demande n'augmente pas nettement, et de supprimer les avantages fiscaux et tarifaires des installations photovoltaïques mises en service après la loi" }],
    ],
  },
  {
    id: "interdictions", theme: "06", type: "duel",
    titre: "Les interdictions écologiques déjà prévues",
    a: { opt: "D", texte: "Tenir le calendrier (voitures, logements mal isolés, zones à faibles émissions, sols)" },
    b: { opt: "D", texte: "Le reporter, l'assouplir ou le supprimer" },
    positions: [
      ["Villepin", "plutot-a", { fiche: "il propose de maintenir le zéro artificialisation nette, avec un marché intercommunal des droits à artificialiser" }, { nuance: "Seul l'objectif sur les sols est relevé ; rien sur les voitures, la rénovation ni les zones à faibles émissions, et un marché de droits à artificialiser est ajouté.", extrait: "avec un marché intercommunal des droits à artificialiser" }],
      ["Mélenchon", "m", { fiche: "il propose d'interdire réellement la location des passoires thermiques et d'isoler au moins 700 000 logements par an" }, { nuance: "Il veut faire appliquer l'interdiction de louer les passoires thermiques, mais suspendre les zones à faibles émissions dans leur conception actuelle.", extrait: "il propose un moratoire sur les zones à faibles émissions dans leur conception actuelle" }],
      ["Dupont-Aignan", "plutot-b", { fiche: "un moratoire sur le ZAN (zéro artificialisation nette)" }, { nuance: "Il reprend une pause sur la règle qui limite le bétonnage des sols ; il ne dit rien des zones à faibles émissions ni des logements mal isolés.", extrait: "un moratoire sur le ZAN (zéro artificialisation nette)" }],
      ["Le Pen", "plutot-b", { fiche: "Veut rendre le diagnostic de performance énergétique indicatif et mettre fin au zéro artificialisation nette" }, { nuance: "Elle assouplit deux interdictions sur quatre (logements mal isolés, sols) ; rien relevé sur les voitures ni les zones à faibles émissions.", extrait: "Veut rendre le diagnostic de performance énergétique indicatif et mettre fin au zéro artificialisation nette" }],
      ["Lisnard", "plutot-b", { fiche: "il s'engage à supprimer les zones à faibles émissions par une loi dès son arrivée au pouvoir (publication du 21 mai 2026)" }, { nuance: "Il veut supprimer les zones à faibles émissions ; rien n'est relevé de sa part sur les voitures ni sur la rénovation des logements.", extrait: "pas de position du candidat relevée sur le calendrier des voitures thermiques, la rénovation des logements" }],
      ["Philippe", "plutot-b", { fiche: "Moratoire de cinq ans sur les normes de construction : interdiction de louer les passoires thermiques suspendue pendant le quinquennat et paliers 2028 et 2031 de la RE2020 suspendus" }, { nuance: "Il suspend l'interdiction de louer les logements mal isolés ; rien n'est relevé sur les voitures ni sur les zones à faibles émissions.", extrait: "interdiction de louer les passoires thermiques suspendue" }],
      ["Retailleau", "plutot-b", { fiche: "Il propose de lever les interdictions de louer liées au DPE, de geler les normes de construction pendant dix ans sans les paliers 2028 et 2031 de la RE2020, et d'abroger le ZAN" }, { nuance: "Il lève l'interdiction de louer les logements mal isolés et supprime la règle qui limite le bétonnage des sols ; rien n'est relevé sur les voitures ni sur les zones à faibles émissions.", extrait: "Pas de position relevée sur les zones à faibles émissions ni sur l'échéance 2035 pour les voitures thermiques" }],
    ],
  },

  // 07 — Sécurité et justice
  {
    id: "securite", theme: "07", type: "duel",
    titre: "Délinquance : punir plus dur, ou prévenir d'abord ?",
    a: { opt: "A", texte: "Punir plus dur : peines minimales, prison dès la première infraction, moins d'aménagements de peine" },
    b: { opt: "C", texte: "Prévenir d'abord : police de proximité, éducateurs et médiateurs dans les quartiers" },
    positions: [
      ["Attal", "a", { fiche: "Il veut supprimer les remises de peine et les aménagements de peine pour les multirécidivistes, réduire à quatre les types de peines avec des seuils minimaux et instaurer la perpétuité réelle pour les auteurs de viols en série" }],
      ["Lisnard", "a", { fiche: "il propose de rétablir les peines planchers pour les récidivistes et les agresseurs des forces de l'ordre (Lyon, 13 décembre 2026)" }],
      ["Philippe", "a", { fiche: "Peines planchers rétablies (atteintes aux dépositaires de l'autorité publique, professeurs), peines de prison courtes exécutées dès la première infraction, juge de l'application des peines supprimé" }],
      ["Retailleau", "a", { fiche: "Il propose d'inscrire le droit à la sécurité dans la Constitution, ce qui rendrait possibles des peines minimales que les juges devront obligatoirement prononcer pour les infractions les plus graves, l'abaissement de la majorité pénale à quinze ans et la rétention de sûreté pour les terroristes en fin de peine" }],
      ["Zemmour", "a", { fiche: "Il propose des peines planchers, une loi anti-casseurs, la fin des aménagements de peine et de l'excuse de minorité" }],
      ["Le Pen", "plutot-a", { fiche: "Annonce la certitude des poursuites, de la peine et de son exécution, et la règle du casseur-payeur" }, { nuance: "Elle veut des peines toujours exécutées, et plus lourdes pour certains crimes ; rien n'est relevé sur les peines planchers, les courtes peines ni la prévention.", extrait: "Pas de position relevée sur les peines planchers, les courtes peines, la police de proximité ni la prévention" }],
      ["Villepin", "m", { fiche: "Il propose « plus de peine sans exécution », avec des incarcérations courtes systématisées dans des centres à sécurité réduite" }, { nuance: "Il défend les deux côtés : des peines de prison courtes toujours exécutées, et deux fois plus de médiateurs dans les quartiers.", extrait: "il propose de doubler le nombre de médiateurs sociaux dans les quartiers prioritaires" }],
      ["Mélenchon", "b", { fiche: "Il propose de rétablir la police de proximité et de démanteler les brigades anticriminalité et les BRAV-M" }],
      ["Roussel", "b", { fiche: "Il propose de rétablir la police de proximité, supprimée en 2003, avec des recrutements de policiers, gendarmes et douaniers de proximité et une direction dédiée" }],
    ],
  },

  // 08 — Immigration et intégration
  {
    id: "immigration-legale", theme: "08", type: "duel",
    titre: "L'immigration légale",
    a: { opt: "A", texte: "La réduire : plafonds, quotas, regroupement familial restreint" },
    b: { opt: "A", texte: "Garantir des titres de séjour longs et des voies d'entrée légales" },
    positions: [
      ["Attal", "a", { fiche: "Il propose un système à points et des quotas migratoires révisés tous les deux ans, votés par le Parlement" }],
      ["Dupont-Aignan", "a", { fiche: "Il propose de « bloquer l'immigration » et affirme que le rétablissement des frontières « limitera l'immigration »" }],
      ["Lisnard", "a", { fiche: "Il propose une immigration choisie par quotas, avec pour objectif de diviser par huit la délivrance des titres de séjour (Lyon, 13 décembre 2026)" }],
      ["Philippe", "a", { fiche: "Immigration légale divisée par deux, pour revenir au niveau d'il y a 15 ans" }],
      ["Retailleau", "a", { fiche: "Il propose de limiter l'immigration de travail aux talents et aux saisonniers avec un système à points, de diviser par deux le flux d'étudiants étrangers pour revenir à 200 000 étudiants étrangers (445 000 en 2024-2025), et de faire fixer par la loi des quotas de visas et de titres de séjour" }],
      ["Zemmour", "a", { fiche: "Il propose d'arrêter l'immigration légale et illégale" }],
      ["Arthaud", "b", { fiche: "elle demande la liberté de circulation et d'installation pour chaque être humain" }],
      ["Mélenchon", "b", { fiche: "Il propose la carte de séjour de dix ans comme titre de séjour de référence et des visas plus faciles à obtenir" }],
    ],
  },
  {
    id: "sans-papiers", theme: "08", type: "duel",
    titre: "Les personnes sans papiers",
    a: { opt: "D", texte: "Régulariser celles qui travaillent, étudient ou ont des enfants à l'école" },
    b: { opt: "D", texte: "Refuser toute régularisation et organiser le départ" },
    positions: [
      ["Arthaud", "a", { fiche: "Elle demande la régularisation de tous les sans-papiers" }],
      ["Glucksmann", "plutot-a", { fiche: "au débat du 4 octobre 2026, il se prononce pour la régularisation des travailleurs sans papiers" }, { nuance: "Il parle des personnes qui travaillent ; rien n'est relevé de lui sur les étudiants ni les parents d'enfants scolarisés.", extrait: "la régularisation des travailleurs sans papiers" }],
      ["Mélenchon", "a", { fiche: "il propose de régulariser les travailleurs, les étudiants et les parents d'enfants scolarisés sans papiers" }],
      ["Attal", "plutot-b", { fiche: "Il veut organiser les départs : 3 000 places de rétention en plus d'ici 2030, interdiction du territoire pour tout délit commis par un étranger en situation irrégulière et aide au développement conditionnée aux retours" }, { nuance: "Les mesures décrivent l'organisation des départs, mais aucune phrase ne dit qu'il refuse toute régularisation ; la mesure sur Schengen vise seulement les régularisations massives décidées par un État seul.", extrait: "Il veut qu'aucun État de l'espace Schengen ne puisse plus décider seul de régularisations massives" }],
      ["Philippe", "plutot-b", { fiche: "Pas de régularisation massive (« verrou Schengen »), sanctions européennes contre les passeurs" }, { nuance: "Il écarte une régularisation « massive », pas toute régularisation ; rien n'est relevé sur les départs forcés.", extrait: "Pas de régularisation massive" }],
      ["Retailleau", "plutot-b", { fiche: "Il propose de supprimer l'admission exceptionnelle au séjour et le mécanisme des métiers en tension, la régularisation devenant une décision du seul ministre de l'Intérieur, avec une seule voie très étroite pour les victimes d'exploitation, et de faire du départ forcé et immédiat la règle" }, { nuance: "Il ferme la régularisation par le travail et l'admission exceptionnelle, mais laisse une régularisation décidée par le seul ministre de l'Intérieur et une voie étroite pour les victimes d'exploitation.", extrait: "avec une seule voie très étroite pour les victimes d'exploitation" }],
      ["Zemmour", "plutot-b", { fiche: "il propose de « remigrer » les étrangers en situation irrégulière, les délinquants et les chômeurs de longue durée" }, { nuance: "Les documents 2027 le citent pour le départ des étrangers en situation irrégulière, mais ne disent rien de la régularisation.", extrait: "pas de position du candidat relevée pour 2027 sur le droit du sol, la naturalisation ni la régularisation" }],
    ],
  },
  {
    id: "droits-etrangers", theme: "08", type: "duel",
    titre: "Aides sociales et nationalité pour les étrangers",
    a: { opt: "E", texte: "Poser des conditions : priorité nationale, délai de résidence, droit du sol restreint" },
    b: { opt: "E", texte: "Garder les mêmes droits pour tous et le droit du sol" },
    positions: [
      ["Le Pen", "a", { fiche: "Veut une priorité nationale, avec les aides au logement et le logement social réservés aux Français" }],
      ["Lisnard", "a", { fiche: "il propose de conditionner les prestations sociales non contributives à dix ans de résidence régulière (Lyon, 13 décembre 2026)" }, { reserve: "Dix ans de résidence au meeting de Lyon ; il avait parlé de cinq ans en août 2026." }],
      ["Retailleau", "a", { fiche: "Il propose de conditionner l'accès des étrangers aux prestations sociales à cinq ans de séjour régulier et de travail, principe à inscrire dans la Constitution, et de supprimer l'AME" }],
      ["Zemmour", "a", { fiche: "il propose de réserver les aides sociales non contributives, les allocations familiales et le logement social aux Français" }],
      ["Attal", "plutot-a", { fiche: "Il prévoit qu'il n'y ait plus aucune prestation sociale à l'expiration du titre de séjour" }, { nuance: "Il pose une condition : avoir un titre de séjour en cours ; rien n'est relevé de lui sur un délai de résidence, la priorité nationale ou le droit du sol.", extrait: "Il prévoit qu'il n'y ait plus aucune prestation sociale à l'expiration du titre de séjour" }],
      ["Philippe", "plutot-a", { fiche: "Aides sociales versées aux étrangers alignées sur la moyenne européenne, nationalité « jamais automatique » sans revenir sur le droit du sol, double peine rétablie" }, { nuance: "Il pose des conditions sur les aides, mais ne revient pas sur le droit du sol (suspendu à Mayotte seulement).", extrait: "sans revenir sur le droit du sol" }],
      ["Arthaud", "plutot-b", { fiche: "elle rejette la « préférence nationale », qu'elle attribue à Marine Le Pen" }, { nuance: "Elle rejette la priorité nationale, mais les documents ne disent rien de ses positions sur le droit du sol ni sur un délai de résidence.", extrait: "elle rejette la « préférence nationale », qu'elle attribue à Marine Le Pen" }],
      ["Mélenchon", "b", { fiche: "il propose le droit du sol intégral, rétabli sur tout le territoire, et le droit de vote des étrangers aux élections locales" }],
    ],
  },

  // 09 — Logement et territoires
  {
    id: "construire", theme: "09", type: "duel",
    titre: "Construire plus de logements : qui s'en charge ?",
    a: { opt: "A", texte: "L'État : investissement public et logement social" },
    b: { opt: "B", texte: "Le privé : moins de normes, aides à l'achat et aux propriétaires bailleurs" },
    positions: [
      ["Mélenchon", "a", { fiche: "Il propose de produire 200 000 logements publics par an et 30 000 logements pour jeunes pendant cinq ans" }],
      ["Roussel", "plutot-a", { fiche: "il propose de produire 2 millions de logements en cinq ans, dont 200 000 logements sociaux par an, avec le retour de 15 Md€ par an d'aides de l'État à la construction et une « loi SRU 2 »" }, { nuance: "Le cœur du plan est l'État (aides à la construction, logements sociaux), mais il compte aussi un million de logements dans le privé, avec des prêts à taux zéro.", extrait: "un million dans le parc social et un million dans le privé, avec des prêts à taux zéro" }],
      ["Villepin", "m", { fiche: "Il propose 500 000 logements par an, dont 100 000 logements sociaux par an" }, { nuance: "Il est cité des deux côtés : 100 000 logements sociaux par an et une Banque publique du logement (État), mais aussi un statut unique du bailleur privé avec un avantage fiscal pour les travaux.", extrait: "il propose un statut unique du bailleur privé avec amortissement fiscal des travaux" }],
      ["Attal", "plutot-b", { fiche: "Il veut réformer le statut du bailleur privé, simplifier les normes de construction et supprimer pendant deux ans l'impôt sur la plus-value lors de la vente d'un logement" }, { nuance: "Une Banque nationale pour le logement et la caution de l'État pour tous les locataires sont des outils publics ; aucun investissement public dans le logement social n'est relevé.", extrait: "Il propose une Banque nationale pour le logement, où l'État achète une partie du logement avec l'acquéreur pour baisser les mensualités ; Il propose que l'État se porte caution pour tous les locataires, en étendant la garantie Visale, et recouvre lui-même les impayés" }],
      ["Le Pen", "plutot-b", { fiche: "Veut mettre fin à l'objectif de zéro artificialisation nette et rendre le diagnostic de performance énergétique indicatif" }, { nuance: "Elle veut surtout moins de règles et la vente d'une partie des HLM, mais elle vise aussi 100 000 logements sociaux par an.", extrait: "Vise 100 000 logements sociaux par an" }],
      ["Philippe", "plutot-b", { fiche: "Droits de mutation supprimés pour le premier achat des moins de 35 ans, prêt à taux zéro « famille » à chaque naissance, prélèvement forfaitaire unique sur les revenus locatifs, IFI supprimé sur les logements loués longtemps" }, { nuance: "Il compte surtout sur les aides à l'achat et aux propriétaires bailleurs ; il regroupe aussi les bailleurs sociaux, sans annoncer d'investissement public.", extrait: "Bailleurs sociaux regroupés en foncières de 100 000 logements" }],
      ["Retailleau", "b", { fiche: "Il propose un statut du bailleur privé avec un amortissement de 4 % par an, des intérêts d'emprunt déductibles pour les familles, et un gel des normes de construction pendant dix ans" }],
    ],
  },
  {
    id: "loyers", theme: "09", type: "accord", opt: "C",
    titre: "Faut-il bloquer ou plafonner les loyers ?",
    enonce: "Geler ou encadrer les loyers, réquisitionner des logements vides, limiter les locations touristiques",
    positions: [
      ["Mélenchon", "pour", { fiche: "il propose de geler les loyers le temps de déployer l'encadrement des loyers partout, à la baisse dans les grandes villes" }],
      ["Roussel", "pour", { fiche: "il propose d'encadrer les loyers dans les zones tendues" }],
      ["Retailleau", "contre", { fiche: "Il propose de supprimer l'encadrement des loyers et de laisser le loyer librement fixé entre le bailleur et le locataire à la signature du bail" }],
    ],
  },

  // 10 — Europe, international, défense
  {
    id: "europe", theme: "10", type: "duel",
    titre: "La France et l'Europe",
    a: { opt: "A", texte: "Aller plus loin ensemble : budget européen plus gros, défense commune" },
    b: { opt: "E", texte: "Se retirer de certains mécanismes : contribution réduite, OTAN, marché européen de l'électricité" },
    positions: [
      ["Attal", "a", { fiche: "Il propose les États-Unis d'Europe : un noyau de pays volontaires avec une économie unique, un budget commun et un Trésor européen qui emprunte" }],
      ["Glucksmann", "a", { fiche: "il veut augmenter de façon substantielle le budget de l'Union, avec de nouvelles ressources propres, sans montant" }],
      ["Philippe", "plutot-a", { fiche: "Au moins 1 % de la richesse nationale des pays de l'Union consacré à des armements fabriqués en Europe, avec une préférence européenne" }, { nuance: "Il veut une défense et un marché unique plus intégrés ; rien n'est relevé sur le budget européen ni sur la contribution de la France.", extrait: "Marché unique achevé en priorité" }],
      ["Villepin", "plutot-a", { fiche: "Il propose un pacte de souveraineté européen et un conseil de sécurité européen à cinq États" }, { nuance: "Il propose d'aller plus loin ensemble, mais il critique aussi le retour dans le commandement intégré de l'OTAN, sans proposer d'en sortir.", extrait: "il critique le retour dans le commandement intégré de l'OTAN (introduction du chap. 11), sans proposition de sortie de l'OTAN relevée" }],
      ["Lisnard", "m", { fiche: "il propose de sortir le nucléaire des contraintes de la réglementation européenne sur sa tarification (France Industrie, 2 décembre 2026)" }, { nuance: "Il est cité des deux côtés : il veut sortir le nucléaire des règles européennes de prix et refuse une dette européenne de plus, mais il défend un marché européen des capitaux et écarte toute sortie de l'Union.", extrait: "il défend la constitution d'un véritable marché européen des capitaux" }],
      ["Retailleau", "m", { fiche: "Il propose de s'opposer à l'European Grid Package (un paquet européen sur les réseaux électriques) et de saisir la Cour de justice de l'Union lorsque la Commission excède ses compétences" }, { nuance: "Il veut ne plus appliquer les règles européennes contraires à la Constitution et s'oppose à un paquet européen sur les réseaux électriques, mais il écrit que ce n'est ni un Frexit ni une sortie du droit européen ; rien n'est relevé sur la contribution française ni sur l'OTAN.", extrait: "écrit que ce n'est ni un Frexit ni une sortie du droit européen" }],
      ["Le Pen", "plutot-b", { fiche: "Veut baisser significativement la contribution française au budget de l'Union européenne" }, { nuance: "Elle réduit la contribution, mais ne demande plus de sortir de l'euro ni de l'Union.", extrait: "Ne demande plus de sortie de l'euro ni de l'Union, selon la chronique de franceinfo du 8 juillet 2026" }],
      ["Dupont-Aignan", "b", { fiche: "Il juge « beaucoup plus périlleux de rester dans l'Union européenne » que d'en sortir" }],
      ["Mélenchon", "b", { fiche: "il propose un moratoire sur certaines règles européennes (semestre européen, libre circulation des marchandises et des capitaux, concurrence, libre-échange), la suspension pour tous de la règle des 3 % et la sortie coordonnée du marché européen de l'énergie" }],
      ["Roussel", "b", { fiche: "Il propose que la France sorte de l'OTAN, qu'il juge caduque, et qu'elle arrête de s'aligner sur les États-Unis" }],
    ],
  },
  {
    id: "defense", theme: "10", type: "accord", opt: "F",
    titre: "Faut-il augmenter le budget de l'armée ?",
    enonce: "Porter les dépenses de défense à 3 % ou 3,5 % de la richesse nationale dans les dix ans, au lieu de les geler",
    positions: [
      ["Attal", "pour", { fiche: "Il propose de porter l'effort de défense à 3 % de la richesse nationale en 2032 puis 3,5 % en 2035, et un nouveau Livre blanc de la défense dès 2027" }],
      ["Lisnard", "pour", { fiche: "Il annonce porter l'effort de défense à 3 % du PIB en trois ans (Lyon, 13 décembre 2026)" }],
      ["Philippe", "plutot-pour", { fiche: "Loi de programmation militaire « de massification » (soldats, drones tactiques, munitions à l'échelle de 700 000 obus par an) et dissuasion nucléaire préservée et modernisée" }, { nuance: "Il veut une armée plus nombreuse et mieux équipée, mais ne donne ni montant ni part de la richesse nationale.", extrait: "Loi de programmation militaire « de massification »" }],
      ["Villepin", "plutot-pour", { fiche: "il propose une loi de programmation militaire 2031-2036 visant 3,5 % du PIB pour la défense, sous conditions" }, { nuance: "Il vise 3,5 % de la richesse nationale, mais « sous conditions » et dans une loi qui commence en 2031.", extrait: "visant 3,5 % du PIB pour la défense, sous conditions" }],
      ["Mélenchon", "plutot-contre", { fiche: "il propose de se retirer immédiatement du commandement intégré de l'OTAN puis, par étapes, de l'organisation, et de rejeter le « tribut » de 5 % du PIB en dépenses de défense" }, { nuance: "Il refuse l'objectif de 5 % fixé par l'OTAN, mais ne dit pas quel budget il veut pour l'armée.", extrait: "pas de montant de cette contribution relevé dans le programme, ni de position sur le budget de défense en pourcentage du PIB" }],
      ["Arthaud", "contre", { fiche: "Elle affirme « pas un euro de plus pour la guerre » et refuse la rallonge de 36 milliards d'euros votée pour l'armée" }],
      ["Roussel", "contre", { fiche: "il propose de geler les budgets militaires, face à l'objectif de 5 % du PIB de l'OTAN, sans donner de montant" }],
    ],
  },

  // 11 — Institutions et démocratie
  {
    id: "proportionnelle", theme: "11", type: "accord", opt: "A",
    titre: "Faut-il élire les députés à la proportionnelle ?",
    enonce: "Chaque parti a un nombre de députés proche de son score, au lieu du scrutin majoritaire à deux tours",
    positions: [
      ["Glucksmann", "pour", { fiche: "Il promet d'instaurer la proportionnelle aux élections législatives « sitôt élu président », avant toute dissolution" }],
      ["Mélenchon", "pour", { fiche: "il propose d'élire l'Assemblée nationale au scrutin proportionnel, par la loi" }],
      ["Le Pen", "plutot-pour", { fiche: "Veut un scrutin proportionnel avec prime majoritaire" }, { nuance: "Elle veut la proportionnelle, mais avec une prime majoritaire, c'est-à-dire des sièges en plus pour la liste arrivée en tête.", extrait: "Veut un scrutin proportionnel avec prime majoritaire" }],
    ],
  },
  {
    id: "ric", theme: "11", type: "accord", opt: "B",
    titre: "Faut-il un référendum lancé par les citoyens ?",
    enonce: "Un référendum d'initiative citoyenne (RIC) : assez de signatures suffisent pour déclencher un vote",
    positions: [
      ["Dupont-Aignan", "pour", { fiche: "Il propose un RIC « à partir d'un million de signatures »" }],
      ["Glucksmann", "pour", { fiche: "il veut généraliser le « référendum d'initiative citoyenne et délibératif »" }, { reserve: "Seul le nom du dispositif est cité, sans seuil de signatures ni procédure." }],
      ["Le Pen", "pour", { fiche: "Propose un référendum d'initiative populaire limité aux lois, sans révision de la Constitution, à partir de deux millions de signatures" }],
      ["Lisnard", "pour", { fiche: "vraiment institué et rendu praticable" }],
      ["Mélenchon", "pour", { fiche: "il propose le référendum d'initiative citoyenne : des citoyens qui réunissent assez de signatures peuvent révoquer des élus, proposer ou abroger une loi et modifier la Constitution" }],
      ["Villepin", "pour", { fiche: "Il propose un référendum citoyen sur pétition validée par le Conseil constitutionnel, avec 5 millions de signatures, après un processus d'au moins un an" }],
      ["Retailleau", "plutot-pour", { fiche: "Il propose d'abaisser le seuil populaire du référendum d'initiative partagée d'un dixième à un vingtième du corps électoral, soit environ 2,5 millions de citoyens, et de l'ouvrir à tout sujet" }, { nuance: "Il abaisse le seuil du référendum d'initiative partagée à environ 2,5 millions de signatures, mais ne propose pas un référendum que les seules signatures suffisent à déclencher.", extrait: "Pas de position relevée sur la proportionnelle ni sur un référendum d'initiative citoyenne où les signatures suffisent seules" }],
    ],
  },
  {
    id: "constitution", theme: "11", type: "duel",
    titre: "La Constitution",
    a: { opt: "C", texte: "Écrire une nouvelle Constitution (VIe République)" },
    b: { opt: "C", texte: "Garder la Ve République et réviser certains articles" },
    positions: [
      ["Mélenchon", "a", { fiche: "Il propose de convoquer une Assemblée constituante pour passer à la 6e République, par un référendum (article 11), le projet de Constitution étant soumis à référendum" }],
      ["Attal", "plutot-b", { fiche: "Il présente la plus grande réforme des institutions depuis 1958 et veut la soumettre aux Français par référendum après l'élection" }, { nuance: "Il propose une grande réforme institutionnelle, avec plusieurs révisions de la Constitution (règle d'or, « Constitution du travail », préférence travail, délai de deux mois), mais aucun texte ne dit qu'il veut garder la Ve République ni qu'il veut en changer.", extrait: "Il veut inscrire dans la Constitution un délai maximal de deux mois pour répondre aux porteurs de projets, le silence valant accord" }],
      ["Glucksmann", "plutot-b", { fiche: "il propose d'inscrire la « République écologique » à l'article 1er de la Constitution, par la procédure de révision de l'article 89" }, { nuance: "Il propose de réviser des articles de la Constitution, mais aucun texte de lui lu ne dit s'il garde la Ve République ou s'il en change.", extrait: "aucun texte du candidat lu n'emploie l'expression « VIe République »" }],
      ["Philippe", "b", { fiche: "Veut préserver l'équilibre de la Ve République et la faire évoluer par des révisions" }],
      ["Le Pen", "b", { fiche: "Veut « restaurer » la Ve République, non la remplacer" }],
      ["Lisnard", "b", { fiche: "Il dit à Bayeux que la Constitution doit pouvoir, à terme, être révisée directement par référendum (17 juin 2026)" }],
      ["Retailleau", "b", { fiche: "Il propose de réviser la Constitution actuelle par douze mesures (référendum législatif, dernier mot démocratique, droit à la sécurité, laïcité), soumises au peuple dès la rentrée 2027 selon la FAQ, et ne propose pas de nouvelle Constitution" }],
      ["Villepin", "b", { fiche: "il propose une réforme constitutionnelle pour conforter la Ve République, avec une charte sociale, une charte environnementale et les droits des femmes" }],
    ],
  },

  // 12 — Numérique et intelligence artificielle
  {
    id: "regles-ia", theme: "12", type: "duel",
    titre: "Les règles sur l'intelligence artificielle",
    a: { opt: "B", texte: "Ajouter des règles nationales : une autorité qui autorise ou contrôle les systèmes à risque" },
    b: { opt: "B", texte: "Alléger les règles européennes" },
    positions: [
      ["Mélenchon", "a", { fiche: "Il propose de créer une autorité nationale de l'intelligence artificielle qui délivre une autorisation de mise sur le marché aux systèmes d'IA à haut risque" }],
      ["Villepin", "a", { fiche: "Il propose une autorité de sûreté de l'IA, avec évaluation indépendante avant déploiement, signalement des incidents graves et règles de responsabilité" }],
      ["Attal", "plutot-b", { fiche: "Il veut réviser en profondeur le règlement européen sur l'IA (AI Act) pour libérer les innovateurs" }, { nuance: "Il défend aussi une régulation internationale et une agence internationale de l'IA, sans autorité nationale relevée, « sans entraver l'innovation ».", extrait: "Il défend une régulation internationale de l'IA et une agence internationale de l'IA pour prévenir les risques de sécurité globale, « sans entraver l'innovation »" }],
      ["Philippe", "plutot-b", { fiche: "Simplifier le cadre juridique européen de l'IA, sans renoncer à une régulation éthique et protectrice des enfants" }, { nuance: "Il veut alléger les règles européennes, en gardant une régulation éthique et qui protège les enfants.", extrait: "sans renoncer à une régulation éthique et protectrice des enfants" }],
      ["Retailleau", "plutot-b", { fiche: "Il propose d'appliquer à l'IA le principe selon lequel la France n'imposera jamais plus que ce que l'Europe exige, de recentrer la CNIL et d'instaurer un régime expérimental de dérogation de trois ans au RGPD et à l'AI Act pour des projets stratégiques" }, { nuance: "Il veut des dérogations aux règles européennes et aucune règle nationale en plus, mais il garde une interdiction de la reconnaissance faciale en temps réel pour la surveillance de masse.", extrait: "Il propose d'interdire la reconnaissance faciale en temps réel dans l'espace public à des fins de surveillance de masse et d'autoriser dans un cadre légal et contrôlé la vision par ordinateur pour la sécurité intérieure" }],
    ],
  },
];

// Réglages du quiz (expliqués sur la page du quiz et sur la page Méthode).
export const REGLAGES = {
  // Poids d'un thème : 3 pour la première priorité, 1 pour la dernière et pour les thèmes non classés.
  poidsMax: 3,
  // Une question n'entre dans le quiz que si au moins 6 des 12 personnes y sont
  // placées, et pas toutes du même côté. Sinon elle reste sur la page
  // « Comparer », mais ne compte pas dans le résultat. La règle s'applique
  // toute seule, à chaque mise à jour des documents.
  minPlaces: 6,
  // Nombre de questions en commun en dessous duquel on n'affiche pas de proximité.
  minCommunes: 6,
  // Nombre de réponses à partir duquel le résultat est proposé.
  minReponses: 8,
};
