// Explications en clair des curseurs (thèmes 06 à 12). Texte simplifié : le texte d'origine reste dans les fiches thème.
export const EXPLICATIONS_2 = {
  "nucleaire": {
    question: "Faut-il garder et agrandir le parc de centrales nucléaires, ou arrêter peu à peu le nucléaire ?",
    exemple: "Si on prolonge et on construit, la France garde une électricité surtout nucléaire, avec de nouveaux réacteurs. Si on sort du nucléaire, les centrales ferment peu à peu et il faut produire l'électricité autrement.",
    mots: [
      ["réacteur nucléaire", "Machine d'une centrale qui produit de la chaleur, puis de l'électricité, à partir d'uranium."],
      ["EPR2", "Nouveau modèle de réacteur nucléaire, dont plusieurs exemplaires seraient construits."],
      ["prolonger les réacteurs", "Les faire fonctionner plus longtemps que prévu au départ."],
      ["sortie du nucléaire", "Fermer peu à peu les centrales et ne plus en construire."],
      ["production pilotable", "Production qu'on peut augmenter ou baisser selon les besoins, contrairement au vent ou au soleil."],
      ["mix électrique", "Répartition de la production d'électricité entre ses sources : nucléaire, eau, vent, soleil, gaz..."],
    ],
    aujourdhui: [
      { texte: "La France compte 57 réacteurs nucléaires.", preuve: "prolonger les 57 réacteurs et en construire de nouveaux ; ou fermer progressivement le parc et renoncer aux nouveaux réacteurs." },
      { texte: "La filière nucléaire fournit 67,7 % de la production d'électricité sans carbone.", preuve: "la construction s'appuie sur une filière qui fournit 67,7 % de la production sans carbone (SRC-0221) ; la sortie écarte le risque d'accident et les déchets." },
      { texte: "Le coût de construction de l'EPR de Flamanville est estimé à 23,7 milliards d'euros, contre 3,2 à 3,3 milliards visés en 2006.", preuve: "Le coût total de construction de l'EPR de Flamanville est estimé à 23,7 Md€ de 2023, intérêts intercalaires compris ; la cible de 2006 était de 3,2 à 3,3 Md€ de 2015, pour la seule construction" },
      { texte: "Le premier EPR a été raccordé au réseau douze ans après la date prévue.", preuve: "Le premier EPR a été raccordé douze ans après la date prévue" },
    ],
    a: {
      pour: ["La filière nucléaire fournit déjà 67,7 % de la production d'électricité, sans carbone."],
      contre: ["La construction de nouveaux réacteurs coûte cher et prend du temps, sans que les coûts et les délais soient maîtrisés."],
    },
    b: {
      pour: ["La sortie écarte le risque d'accident et les déchets."],
      contre: ["La sortie fait perdre une production qu'on peut piloter, alors que la consommation d'électricité doit augmenter."],
    },
  },

  "renouvelables": {
    question: "Faut-il installer plus vite des panneaux solaires et des éoliennes, ou arrêter les aides de l'État, voire les nouvelles installations ?",
    exemple: "Si on accélère, il y a plus de parcs solaires et d'éoliennes dans quelques années. Si on arrête les aides, il y en a moins, et l'État dépense moins.",
    mots: [
      ["énergies renouvelables", "Énergies qui se renouvellent naturellement : soleil, vent, eau."],
      ["éolien", "Électricité produite par des éoliennes, grâce au vent."],
      ["solaire (photovoltaïque)", "Électricité produite par des panneaux qui captent la lumière du soleil."],
      ["aides publiques", "Argent versé par l'État pour aider à installer ou à faire fonctionner ces équipements."],
      ["moratoire", "Pause décidée pour un temps : on n'installe plus de nouveaux équipements."],
      ["TWh (térawattheure)", "Unité qui mesure une quantité d'électricité produite ou consommée."],
      ["stockage", "Garder de l'électricité pour s'en servir plus tard, quand il n'y a plus de vent ni de soleil."],
    ],
    aujourdhui: [
      { texte: "En 2025, la France a produit 57,6 TWh avec l'eau, 50,4 avec le vent et 33,4 avec le soleil.", preuve: "Hydraulique 57,6 TWh ; éolien 50,4 ; solaire 33,4" },
      { texte: "L'objectif national est de 33 % d'énergies renouvelables dans la consommation d'énergie en 2030 (loi de 2019). Elles étaient à 9,3 % en 2005.", preuve: "9,3 % en 2005 ; objectif national : 23 % en 2020, 33 % en 2030 (loi de 2019, SRC-0638)" },
      { texte: "Un décret de février 2026 limite, jusqu'au 31 décembre 2028, le rythme du soutien public à l'éolien terrestre et au solaire à celui prévu par un décret de 2020.", preuve: "jusqu'au 31 décembre 2028, les rythmes de soutien à l'éolien terrestre et au photovoltaïque ne dépassent pas ceux de l'article 3, II du décret 2020-456" },
      { texte: "Une loi de mars 2023 a eu pour objet d'accélérer les énergies renouvelables.", preuve: "Accélération des énergies renouvelables" },
    ],
    a: {
      pour: [
        "L'accélération apporte de nouvelles capacités de production en quelques années.",
        "Elle réduit les importations de pétrole et de gaz (45,8 milliards d'euros en 2025).",
      ],
      contre: ["La production varie avec le vent et le soleil : elle demande des moyens de stockage et de réseau."],
    },
    b: {
      pour: ["L'arrêt des aides allège la dépense publique, alors que la France exporte déjà 93,5 TWh d'électricité."],
      contre: ["L'arrêt fragilise une filière industrielle et ses emplois."],
    },
  },

  "interdictions": {
    question: "Faut-il tenir le calendrier des interdictions écologiques déjà prévues (voitures, logements mal isolés, zones à faibles émissions, sols), ou le reporter, l'assouplir ou le supprimer ?",
    exemple: "Si on tient le calendrier, les règles arrivent aux dates prévues, par exemple pour les voitures neuves. Si on l'assouplit, les ménages ont plus de temps pour changer de voiture ou rénover leur logement.",
    mots: [
      ["zone à faibles émissions", "Zone d'une ville où les véhicules les plus polluants n'ont plus le droit de rouler."],
      ["artificialisation des sols", "Transformation de terres naturelles ou agricoles en terrains construits ou goudronnés."],
      ["diagnostic énergétique", "Note qui indique si un logement consomme beaucoup ou peu d'énergie."],
      ["logement mal isolé", "Logement qui laisse passer la chaleur ou le froid et consomme donc beaucoup d'énergie."],
      ["reporter", "Repousser une règle à une date plus lointaine."],
      ["émissions", "Gaz rejetés dans l'air, notamment par les voitures et les chauffages, qui réchauffent le climat."],
    ],
    aujourdhui: [
      { texte: "Le 21 mai 2026, le Conseil constitutionnel a censuré la suppression des zones à faibles émissions : elle n'avait pas de lien avec le texte de loi.", preuve: "censure, le 21 mai 2026, de la suppression des zones à faibles émissions, pour absence de lien avec le texte" },
      { texte: "Pour les voitures neuves en 2035, le texte européen en vigueur prévoit 100 % de réduction des émissions. La Commission européenne a proposé en décembre 2025 de ramener ce chiffre à 90 %.", preuve: "le texte en vigueur fixe une réduction de 100 % des émissions par rapport à l'objectif de 2021 ; la Commission a proposé le 16 décembre 2025 de la ramener à 90 %" },
      { texte: "Au 12 décembre 2026, le Parlement européen n'avait pas encore arrêté sa position sur ce changement.", preuve: "au 12 décembre 2026, le Parlement n'a pas arrêté sa position, le vote en plénière étant prévu le 15 décembre 2026" },
      { texte: "Le gouvernement vise 66 % de voitures neuves électriques en 2030.", preuve: "pour le gouvernement (66 % de voitures neuves électriques en 2030, [H2])" },
    ],
    a: {
      pour: ["Tenir le calendrier donne de la visibilité aux industriels."],
      contre: ["L'accompagnement des ménages est jugé insuffisant, même par ses soutiens."],
    },
    b: {
      pour: ["Assouplir protège les ménages qui ne peuvent pas changer de véhicule ou rénover."],
      contre: ["Assouplir crée du retard dans les transports, premier secteur qui rejette des gaz à effet de serre."],
    },
  },

  "securite": {
    question: "Face à la délinquance, faut-il d'abord punir plus dur, ou d'abord prévenir, avec une police de proximité, des éducateurs et des médiateurs ?",
    exemple: "Punir plus dur : le juge doit prononcer au moins une peine fixée à l'avance, et la prison s'applique dès la première infraction. Prévenir d'abord : les mêmes policiers restent dans un quartier, et des éducateurs et des médiateurs aident à régler les conflits. Les deux peuvent se combiner : le curseur dit ce qui passe en premier pour vous.",
    mots: [
      ["peines planchers", "Peines minimales : le juge ne peut pas prononcer moins que ce minimum fixé par la loi."],
      ["récidive", "Nouvelle condamnation pour des faits semblables, dans les conditions fixées par la loi."],
      ["aménagement de peine", "Peine de prison exécutée autrement qu'en cellule, par exemple avec un bracelet électronique ou en semi-liberté."],
      ["police de proximité", "Policiers affectés longtemps au même quartier, pour connaître les habitants."],
      ["médiation", "Aide d'une personne neutre pour régler un conflit sans passer par la justice."],
      ["prévention", "Actions pour éviter que des infractions soient commises."],
      ["quartier de reconquête républicaine", "Quartier où des moyens de police renforcés ont été déployés."],
    ],
    aujourdhui: [
      { texte: "Au 1er janvier 2026, les prisons comptent 86 140 détenus pour 63 411 places, soit 135,8 % des places.", preuve: "86 140 pour 63 411 places (135,8 %)" },
      { texte: "Une loi de 2007 sur la lutte contre la récidive porte sur les peines planchers.", preuve: "Lutte contre la récidive (peines planchers)" },
      { texte: "La France compte 62 quartiers de reconquête républicaine, avec des moyens de police renforcés. Leurs résultats sont difficiles à mesurer.", preuve: "sur les 62 quartiers de reconquête républicaine : les moyens renforcés ont été déployés ; les résultats de la police de sécurité du quotidien restent difficiles à évaluer" },
      { texte: "En 2025, 23 % des personnes interrogées disent ressentir de l'insécurité dans leur quartier (22 % en 2024).", preuve: "23 % des personnes interrogées déclarent un sentiment d'insécurité dans leur quartier en 2025 (22 % en 2024, SRC-0634)" },
    ],
    a: {
      pour: [
        "62 % des sortants de prison commettent de nouveau une infraction dans les cinq ans.",
        "Utiliser les aménagements pour gérer le nombre de détenus réduit la portée de la sanction.",
      ],
      contre: [
        "Il y aurait encore plus de détenus, alors que les prisons comptent déjà plus de détenus que de places.",
        "Le juge a moins de marge pour adapter la peine.",
      ],
    },
    b: {
      pour: [
        "Une présence stable améliore le renseignement local et la relation avec les habitants.",
        "23 % des personnes interrogées disent ressentir de l'insécurité dans leur quartier en 2025.",
      ],
      contre: [
        "Les policiers affectés à la proximité ne servent plus aux enquêtes ou aux interventions.",
        "Les résultats de la police de proximité sont difficiles à mesurer.",
      ],
    },
  },


  "immigration-legale": {
    question: "Faut-il réduire l'immigration légale avec des plafonds ou des quotas, ou garantir des titres de séjour longs et des voies d'entrée légales ?",
    exemple: "Avec des plafonds, le Parlement vote un nombre maximal d'entrées par motif, métier ou pays. Avec des titres longs, une personne autorisée à rester reçoit un titre valable longtemps, par exemple dix ans, et peut plus facilement travailler et se loger.",
    mots: [
      ["immigration légale", "Arrivée en France avec une autorisation : pour travailler, étudier, rejoindre sa famille ou demander protection."],
      ["titre de séjour", "Document qui autorise un étranger à vivre en France pendant une durée donnée."],
      ["plafond, quota", "Nombre maximal d'entrées autorisées, fixé à l'avance."],
      ["regroupement familial", "Possibilité pour un étranger qui vit en France d'y faire venir sa famille proche."],
      ["voie d'entrée légale", "Moyen officiel d'entrer en France : visa de travail, d'études, de famille..."],
      ["immigré", "Personne née étrangère à l'étranger et qui vit en France. Elle reste comptée comme immigrée même si elle devient française."],
      ["étranger", "Personne qui n'a pas la nationalité française, même si elle est née en France."],
    ],
    aujourdhui: [
      { texte: "En 2025, 384 230 premiers titres de séjour ont été délivrés (chiffre provisoire).", preuve: "384 230 (provisoire, rapport au Parlement du 28 septembre 2026 ; 377 462 dans le classeur du 30 juin 2026)" },
      { texte: "En 2025, ces titres sont délivrés surtout pour études (116 835), famille (90 959) et protection humanitaire (88 001).", preuve: "Étudiant 116 835 ; familial 90 959 ; humanitaire 88 001 ; économique 50 848 ; divers 30 819" },
      { texte: "Au 1er janvier 2025, la France compte 7 970 000 immigrés, soit 11,6 % de la population (chiffre provisoire).", preuve: "7 970 000, soit 11,6 % de la population (provisoire)" },
      { texte: "Une loi du 26 janvier 2024 vise à contrôler l'immigration et à améliorer l'intégration. Le Conseil constitutionnel l'a en partie censurée.", preuve: "Contrôler l'immigration, améliorer l'intégration ; censure partielle du 25 janvier 2024" },
    ],
    a: {
      pour: ["Les plafonds rendent le niveau des entrées débattu et voté."],
      contre: ["Les motifs familial et humanitaire relèvent en partie de la Constitution et de traités internationaux."],
    },
    b: {
      pour: ["Les titres longs facilitent l'emploi et le logement."],
      contre: ["Un titre long réduit la marge de manœuvre de l'administration."],
    },
  },

  "sans-papiers": {
    question: "Que faire des personnes sans papiers : régulariser celles qui travaillent, étudient ou ont des enfants à l'école, ou refuser toute régularisation et organiser leur départ ?",
    exemple: "Avec la régularisation, une personne qui travaille depuis des années reçoit un titre de séjour et peut avoir un emploi déclaré. Sans régularisation, elle ne reçoit pas de titre, et l'objectif est son départ.",
    mots: [
      ["sans-papiers", "Étranger qui vit en France sans titre de séjour valable."],
      ["régularisation", "Décision qui donne un titre de séjour à une personne qui n'en avait pas."],
      ["OQTF (obligation de quitter le territoire français)", "Décision qui ordonne à un étranger de quitter la France."],
      ["éloignement", "Départ d'un étranger de France, forcé, aidé ou volontaire."],
      ["emploi déclaré", "Travail déclaré aux administrations, avec un contrat et des cotisations."],
      ["cotisations", "Sommes versées par les salariés et les employeurs pour financer la protection sociale."],
      ["effet d'incitation", "Risque que la possibilité d'être régularisé pousse d'autres personnes à venir."],
    ],
    aujourdhui: [
      { texte: "En 2025, 156 058 mesures d'éloignement ont été prononcées, dont 137 602 obligations de quitter le territoire.", preuve: "156 058, dont 137 602 obligations de quitter le territoire" },
      { texte: "En 2025, environ 15 % de ces mesures ont été suivies d'un départ depuis la métropole (23 549 éloignements). Les personnes ne sont pas forcément les mêmes.", preuve: "23 549 éloignements depuis la métropole (majeurs, DGEF, fichier du 30 juin 2026), pour 156 180 mesures d'éloignement prononcées la même année (rapport au Parlement 2025, p. 65), soit environ 15 %" },
      { texte: "Environ 320 000 personnes sont sous une mesure d'éloignement qui n'a pas été exécutée.", preuve: "320 000 sont sous une mesure non exécutée" },
      { texte: "Il n'existe pas d'estimation officielle du nombre de personnes en situation irrégulière.", preuve: "relève lui-même des carences et l'absence d'estimation officielle du nombre de personnes en situation irrégulière" },
    ],
    a: {
      pour: ["La régularisation fait entrer dans l'emploi déclaré et dans les cotisations."],
      contre: ["Elle pourrait avoir un effet d'incitation."],
    },
    b: {
      pour: ["Refuser la régularisation évite de valider une entrée irrégulière."],
      contre: ["Des personnes restent sans droits, sans être éloignées."],
    },
  },

  "droits-etrangers": {
    question: "Faut-il poser des conditions aux aides sociales et à la nationalité pour les étrangers (priorité nationale, délai de résidence, droit du sol restreint), ou garder les mêmes droits pour tous et le droit du sol ?",
    exemple: "Avec des conditions, une personne étrangère doit attendre plusieurs années avant de toucher certaines aides. Avec les mêmes droits pour tous, elle y a accès comme les autres, et un enfant né en France peut devenir français.",
    mots: [
      ["priorité nationale (préférence nationale)", "Règle qui réserve ou donne en premier certaines aides aux Français."],
      ["délai de résidence", "Temps qu'il faut avoir passé en France avant de pouvoir toucher une aide."],
      ["droit du sol", "Règle qui permet de devenir français parce qu'on est né en France."],
      ["prestations sociales", "Aides versées par l'État ou la Sécurité sociale : allocations, aides au logement..."],
      ["aide médicale d'État", "Aide qui paie les soins de santé de certains étrangers sans titre de séjour."],
      ["assimilation", "Fait pour un étranger d'adopter pleinement les habitudes et la culture du pays."],
      ["nationalité", "Appartenance juridique à un pays : on est français, par exemple."],
    ],
    aujourdhui: [
      { texte: "Le 11 avril 2024, le Conseil constitutionnel a jugé qu'exiger cinq ans de résidence ou trente mois d'activité pour des prestations sociales va trop loin.", preuve: "subordonner des prestations sociales à cinq ans de résidence ou trente mois d'activité portait une atteinte disproportionnée aux exigences constitutionnelles" },
      { texte: "L'aide médicale d'État représenterait environ 1,3 milliard d'euros pour 465 000 bénéficiaires (chiffres non vérifiés à la source).", preuve: "L'aide médicale d'État représenterait environ 1,3 Md€ pour 465 000 bénéficiaires, chiffres cités en audition et non vérifiés à la source budgétaire" },
    ],
    a: {
      pour: ["Les conditions lient les droits à la durée de présence en France."],
      contre: ["La décision du Conseil constitutionnel de 2024 limite ces conditions."],
    },
    b: {
      pour: ["Garder les mêmes droits évite la pauvreté et le renoncement aux soins."],
      contre: ["Garder les mêmes droits coûte de l'argent."],
    },
  },

  "construire": {
    question: "Pour construire plus de logements, faut-il compter surtout sur l'État (argent public, logement social) ou sur le privé (moins de normes, aides à l'achat et aux propriétaires qui louent) ?",
    exemple: "Avec l'État, des programmes publics financent des logements sociaux. Avec le privé, des mesures pour acheter ou louer plus facilement, comme moins de frais d'achat ou moins de normes, encouragent les propriétaires et les constructeurs.",
    mots: [
      ["logement social", "Logement à loyer modéré, attribué sous conditions de ressources."],
      ["investissement public", "Argent de l'État ou des collectivités dépensé pour construire des équipements ou des logements."],
      ["bailleur", "Propriétaire qui met son logement en location."],
      ["accession à la propriété", "Fait de devenir propriétaire de son logement."],
      ["normes de construction", "Règles à respecter pour construire : sécurité, accessibilité, isolation..."],
      ["moratoire", "Pause décidée pour un temps : ici, on n'applique plus de nouvelles normes pendant quelques années."],
      ["loi SRU", "Loi du 13 décembre 2000 qui fixe une part minimale de logements sociaux dans certaines communes."],
      ["PIB", "Total des richesses produites en un an dans le pays."],
    ],
    aujourdhui: [
      { texte: "La loi SRU, du 13 décembre 2000, fixe une part minimale de logements sociaux dans certaines communes.", preuve: "loi du 13 décembre 2000 qui fixe une part minimale de logements sociaux dans certaines communes" },
      { texte: "Le parc social compte 5,4 millions de logements. Depuis 2019, il a augmenté de 6,0 % et la demande de 28,0 %.", preuve: "5,4 millions de logements (5 396 300 au 1er janvier 2025), 15,9 % des résidences principales ; + 6,0 % depuis 2019, quand la demande progresse de 28,0 %" },
      { texte: "Les mises en chantier ont atteint leur point le plus bas en 2024 (265 800 logements commencés), contre 493 800 au maximum en 2006.", preuve: "337 600 en 2000 ; maximum 493 800 en 2006 ; minimum 265 800 en 2024" },
      { texte: "En 2025, les aides au logement atteignent 45,9 milliards d'euros.", preuve: "Les aides au logement atteignent 45,9 Md€ en 2025" },
    ],
    a: {
      pour: [
        "Il y avait 2,8 millions de demandes de logement social fin 2024.",
        "Les logements sociaux financés sont passés de 143 342 en 2010 à 106 112 en 2022.",
      ],
      contre: [
        "Le coût s'ajoute à un déficit public de 5,1 % du PIB.",
        "Le foncier, les délais d'urbanisme et la capacité des entreprises limitent le rythme de construction.",
      ],
    },
    b: {
      pour: [
        "L'investissement en logements neufs recule de 14,4 % en 2025.",
        "Les autorisations de construire sont passées de 602 400 en 2006 à 328 500 en 2024.",
      ],
      contre: [
        "Les avantages fiscaux réduisent les recettes et peuvent profiter à des achats qui auraient eu lieu sans eux.",
        "Un moratoire sur les normes touche aussi la sécurité et l'accessibilité.",
      ],
    },
  },

  "loyers": {
    question: "Faut-il bloquer ou plafonner les loyers, réquisitionner des logements vides et limiter les locations touristiques ?",
    exemple: "Si oui, un propriétaire ne peut pas fixer le loyer comme il veut, et des logements vides peuvent être remis sur le marché. Si non, le loyer se fixe plus librement entre propriétaire et locataire.",
    mots: [
      ["encadrement des loyers", "Plafond de loyer à la signature ou au renouvellement du bail, expérimental, dans des communes volontaires."],
      ["gel des loyers", "Interdiction d'augmenter les loyers pendant une période."],
      ["réquisition", "Décision de l'État d'imposer l'usage d'un logement vide, par exemple pour y loger des personnes."],
      ["logement vacant", "Logement vide, qui n'est ni habité ni loué."],
      ["location touristique de courte durée", "Location d'un logement à des visiteurs pour quelques jours ou quelques semaines."],
      ["bail", "Contrat de location entre un propriétaire et un locataire."],
      ["indice de référence des loyers (IRL)", "Indice qui plafonne la hausse annuelle des loyers en cours de bail."],
      ["décile", "Tranche de 10 % de la population, classée par revenus."],
    ],
    aujourdhui: [
      { texte: "L'encadrement des loyers existe, mais à titre d'expérience et seulement dans des communes volontaires.", preuve: "plafond de loyer à la signature ou au renouvellement du bail, expérimental, dans des communes volontaires" },
      { texte: "Il est prolongé jusqu'au 24 novembre 2028 par la loi du 21 novembre 2026.", preuve: "L'encadrement des loyers est prolongé jusqu'au 24 novembre 2028, à périmètre constant, par la loi du 21 novembre 2026" },
      { texte: "Le dispositif concerne 1,2 million de locataires sur 7,7 millions (Cour des comptes, octobre 2026).", preuve: "le dispositif concerne 1,2 million de locataires sur 7,7 millions" },
      { texte: "En cours de bail, la hausse annuelle d'un loyer est plafonnée par un indice national, l'IRL.", preuve: "indice qui plafonne la hausse annuelle des loyers en cours de bail" },
    ],
    pour: [
      "Selon l'Institut des politiques publiques, l'encadrement a modéré les loyers de 2 à 4 %, soit 612 millions d'euros par an pour les locataires.",
      "7,6 % des logements sont vacants.",
    ],
    contre: [
      "À Paris, l'essentiel des gains va aux locataires plutôt aisés (entre le 7e et le 10e décile des revenus).",
      "Les propriétaires peuvent retirer des logements de la location.",
    ],
  },

  "europe": {
    question: "La France doit-elle aller plus loin avec l'Europe (budget européen plus gros, défense commune), ou se retirer de certains mécanismes (contribution réduite, OTAN, marché européen de l'électricité) ?",
    exemple: "Aller plus loin : des pays européens se défendent et achètent des armes ensemble, avec un budget commun plus gros. Se retirer de certains mécanismes : la France verse moins d'argent à l'Union ou quitte l'OTAN, mais reste dans l'Union.",
    mots: [
      ["Union européenne (UE)", "Groupe de pays européens qui ont des règles et un budget communs."],
      ["OTAN", "Alliance militaire de pays d'Europe et d'Amérique du Nord, qui se défendent ensemble."],
      ["commandement intégré de l'OTAN", "Structure militaire commune de l'OTAN. En sortir n'est pas la même chose que quitter l'OTAN."],
      ["défense commune", "Armée ou moyens de défense partagés entre plusieurs pays."],
      ["contribution au budget de l'Union", "Somme que la France verse chaque année au budget de l'Union européenne."],
      ["solde net", "Ce que la France verse à l'Union, moins ce que l'Union dépense en France. Il ne compte pas les effets du marché unique."],
      ["marché européen de l'électricité", "Règles communes pour acheter et vendre de l'électricité entre pays européens."],
      ["emprunt commun", "Argent emprunté ensemble par plusieurs pays, et remboursé ensemble."],
      ["traité", "Accord officiel entre des pays."],
    ],
    aujourdhui: [
      { texte: "En 2025, la France a versé environ 23 milliards d'euros au budget de l'Union ; 30,9 milliards sont prévus en 2027.", preuve: "22 962 M€ ; 30 906 M€ prévus en 2027" },
      { texte: "En 2025, une fois déduit ce que l'Union dépense en France, le solde est négatif d'environ 9,5 milliards d'euros (6,4 selon la Commission).", preuve: "−9 474 M€ (−0,31 % du revenu national) ; −6 446 M€ selon la Commission" },
      { texte: "La règle européenne sur les ressources de l'Union ne prévoit pas qu'un seul pays réduise sa contribution.", preuve: "La décision ne prévoit pas de réduction décidée par un seul État" },
      { texte: "Le traité de l'OTAN permet à tout pays de s'en retirer un an après avoir notifié sa décision.", preuve: "Le traité de l'Atlantique Nord (article 13) permet à toute partie de s'en retirer un an après notification de sa dénonciation au gouvernement des États-Unis" },
    ],
    a: {
      pour: [
        "Les efforts de défense vont de 2,10 % du PIB en Italie à 4,68 % en Pologne : ils ne sont pas les mêmes d'un pays à l'autre.",
        "Selon ses partisans, des achats communs réduisent le coût de chaque équipement.",
      ],
      contre: [
        "La sécurité nationale reste de la responsabilité de chaque État.",
        "Un nouveau traité demande l'accord de tous les États ; un projet de traité a été rejeté par référendum en 2005.",
      ],
    },
    b: {
      pour: [
        "Le solde net est de −9,5 milliards d'euros en 2025 selon la méthode française.",
        "Selon ses partisans, cela donnerait des marges budgétaires et diplomatiques.",
      ],
      contre: [
        "Le solde net ignore les effets du marché unique.",
        "La décision européenne sur les ressources de l'Union ne prévoit pas de réduction décidée par un seul État.",
      ],
    },
  },

  "defense": {
    question: "Faut-il augmenter le budget de l'armée dans les années qui viennent ?",
    exemple: "Si oui, la France dépenserait chaque année plus pour ses soldats, ses armes et ses munitions, et il faudrait trouver cet argent ailleurs ou emprunter. Si non, le budget resterait à son niveau actuel, et cet argent pourrait aller à autre chose.",
    mots: [
      ["budget de la défense", "L'argent que l'État dépense chaque année pour l'armée."],
      ["richesse nationale (PIB)", "La valeur de tout ce que le pays produit en un an. On compare souvent une dépense à ce total."],
      ["loi de programmation militaire", "Une loi qui fixe le budget de l'armée pour plusieurs années."],
      ["OTAN", "Alliance militaire de pays d'Europe et d'Amérique du Nord, qui se défendent ensemble."],
      ["geler un budget", "Le garder au même niveau, sans l'augmenter."],
    ],
    aujourdhui: [
      { texte: "En 2025, le budget de la défense, hors pensions, est de 51,1 milliards d'euros ; 63,4 milliards sont prévus en 2027.", preuve: "51,1 Md€ ; 63,4 Md€ prévus en 2027" },
      { texte: "Selon l'OTAN, la France consacre environ 2,22 % de sa richesse nationale à la défense en 2026 (estimation).", preuve: "2,22 % du PIB (estimation)" },
      { texte: "La loi de programmation actuelle vise au moins 2,5 % en 2030.", preuve: "La programmation actualisée vise un effort national d'au moins 2,5 % du PIB en 2030" },
      { texte: "En juin 2025, les pays de l'OTAN, France comprise, se sont engagés à atteindre 5 % en 2035, dont au moins 3,5 % pour la défense proprement dite.", preuve: "les Alliés se sont engagés à consacrer 5 % du PIB à la défense et à la sécurité d'ici 2035, dont au moins 3,5 % pour la défense au sens de l'OTAN" },
    ],
    pour: [
      "Les pays de l'OTAN, France comprise, se sont engagés en 2025 à dépenser plus pour leur défense d'ici 2035.",
      "La France est à environ 2,2 % de sa richesse nationale, moins que l'Allemagne (2,69 %), le Royaume-Uni (2,56 %) ou la Pologne (4,68 %).",
    ],
    contre: [
      "Le déficit public est déjà de 5,1 % de la richesse nationale en 2025.",
      "Selon Nathalie Arthaud, l'argent d'un nouveau porte-avions manquera aux hôpitaux et aux écoles.",
    ],
  },

  "proportionnelle": {
    question: "Faut-il élire les députés à la proportionnelle, pour que chaque parti ait un nombre de députés proche de son score ?",
    exemple: "Avec la proportionnelle, un parti qui obtient une part des voix obtient à peu près la même part des sièges. Avec le scrutin actuel, on élit un député par circonscription, en deux tours, et la part des sièges peut s'éloigner de celle des voix.",
    mots: [
      ["proportionnelle", "Mode de scrutin où les sièges sont répartis selon les voix obtenues par chaque liste."],
      ["scrutin majoritaire à deux tours", "Mode de scrutin où, dans chaque circonscription, un seul candidat est élu, celui qui arrive en tête."],
      ["circonscription", "Zone géographique où les électeurs élisent un député."],
      ["scrutin de liste", "Vote pour une liste de candidats présentée par un parti, et non pour une seule personne."],
      ["proportionnelle intégrale ou partielle", "Intégrale : tous les députés sont élus ainsi. Partielle : seulement une partie."],
      ["majorité absolue", "Plus de la moitié des sièges de l'Assemblée : 289 sur 577."],
      ["loi organique", "Loi à laquelle la Constitution renvoie, contrôlée d'office par le Conseil constitutionnel."],
    ],
    aujourdhui: [
      { texte: "Les députés sont élus au scrutin majoritaire à deux tours. Le mode de scrutin dépend de la loi.", preuve: "élire tout ou partie des députés au scrutin de liste proportionnel, ou conserver le scrutin majoritaire à deux tours" },
      { texte: "Le nombre de sièges de députés dépend d'une loi organique. Le mode de scrutin dépend d'une loi.", preuve: "Le mode de scrutin relève de la loi ; le nombre de sièges, de la loi organique" },
      { texte: "L'Assemblée nationale compte 577 sièges ; la majorité absolue est de 289.", preuve: "120 sièges sur 577 (RN) ; majorité absolue : 289" },
      { texte: "Aux législatives de 2024, au premier tour, le Rassemblement national a eu 29,26 % des voix, mais 125 sièges sur 577 au total. L'Union de la gauche a eu 28,06 % des voix et 178 sièges.", preuve: "au premier tour de 2024, RN 29,26 % des exprimés, Union de la gauche 28,06 %, Ensemble ! 20,04 %, LR 6,57 % ; sièges obtenus au total : Union de la gauche 178, Ensemble ! 150, RN 125, LR 39 sur 577" },
    ],
    pour: [
      "Une répartition des sièges plus proche des voix.",
      "Le scrutin majoritaire n'a donné de majorité absolue ni en 2022 ni en 2024.",
    ],
    contre: [
      "Il y aurait deux catégories de députés : élus dans une circonscription ou sur une liste.",
      "Les partis ne sont pas d'accord entre proportionnelle intégrale et partielle.",
    ],
  },

  "ric": {
    question: "Faut-il permettre aux citoyens de déclencher un référendum, s'ils réunissent assez de signatures ?",
    exemple: "Avec un RIC, une pétition qui réunit assez de signatures pourrait obliger à organiser un vote sur un sujet. Aujourd'hui, c'est le président qui décide d'un référendum, sur des sujets limités.",
    mots: [
      ["RIC (référendum d'initiative citoyenne)", "Référendum déclenché par les citoyens eux-mêmes, quand assez de signatures sont réunies."],
      ["référendum", "Vote où tous les électeurs répondent à une question, souvent par oui ou par non."],
      ["initiative partagée", "Procédure où des parlementaires et des électeurs demandent ensemble un référendum."],
      ["révision de la Constitution", "Modification du texte de la Constitution, qui suit une procédure particulière."],
      ["seuil", "Nombre minimal de signatures à réunir."],
      ["contrôle préalable", "Vérification, avant le vote, que la question posée respecte la Constitution."],
      ["quorum", "Nombre minimal de votants pour que le résultat compte."],
    ],
    aujourdhui: [
      { texte: "Le RIC n'existe pas dans la Constitution.", preuve: "absent de la Constitution ; son contenu varie selon les projets" },
      { texte: "Un référendum est décidé par le président, sur proposition du Gouvernement ou des deux assemblées, dans un champ limité.", preuve: "décidé par le président sur proposition du Gouvernement ou des deux assemblées, dans un champ limité" },
      { texte: "L'initiative partagée demande un cinquième des parlementaires et un dixième des électeurs inscrits.", preuve: "L'initiative partagée suppose un cinquième des parlementaires et un dixième des électeurs inscrits" },
      { texte: "Sept propositions d'initiative partagée ont été examinées, une seule était conforme, et aucun référendum n'a eu lieu.", preuve: "7 propositions examinées, 1 conforme, aucun référendum" },
    ],
    pour: [
      "Associer les électeurs aux décisions.",
      "L'initiative partagée n'a produit aucun référendum en sept propositions.",
    ],
    contre: [
      "Un juriste cité par la presse craint un affaiblissement de la protection des droits.",
      "Les seuils et le contrôle préalable restent à fixer par une loi organique.",
    ],
  },

  "constitution": {
    question: "Faut-il écrire une nouvelle Constitution (une VIe République), ou garder la Ve République et modifier certains articles ?",
    exemple: "Avec une nouvelle Constitution, une assemblée élue écrirait un texte neuf pour toutes les institutions. En gardant la Ve République, on modifie seulement des points précis du texte actuel, par exemple pour ajouter une règle d'or sur le budget.",
    mots: [
      ["Constitution", "Texte qui fixe l'organisation des pouvoirs et les grandes règles du pays."],
      ["Ve République", "Régime politique actuel de la France, défini par la Constitution en vigueur."],
      ["VIe République", "Nom donné à un nouveau régime, avec une nouvelle Constitution."],
      ["Assemblée constituante", "Assemblée élue pour écrire une nouvelle Constitution."],
      ["révision", "Modification d'articles de la Constitution actuelle."],
      ["Congrès", "Députés et sénateurs réunis ensemble pour voter une révision."],
      ["règle d'or budgétaire", "Règle qui limite le déficit de l'État."],
    ],
    aujourdhui: [
      { texte: "Pour réviser la Constitution, les deux assemblées votent le même texte, puis il y a un référendum ou un vote du Congrès aux trois cinquièmes.", preuve: "vote des deux assemblées en termes identiques ; puis référendum ou Congrès aux trois cinquièmes" },
      { texte: "25 révisions ont abouti depuis 1958 ; au moins 19 tentatives ont échoué.", preuve: "25 révisions abouties depuis 1958 ; au moins 19 tentatives échouées, dont cinq projets de l'exécutif depuis 2015" },
      { texte: "Aucune procédure n'est prévue pour passer à une VIe République ; deux voies sont débattues.", preuve: "Aucune procédure prévue ; voies débattues : article 89 ou article 11" },
      { texte: "La dernière révision citée, du 8 mars 2024, concerne la liberté de recourir à l'interruption volontaire de grossesse.", preuve: "Liberté de recourir à l'interruption volontaire de grossesse" },
    ],
    a: {
      pour: ["Adapter les institutions à une Assemblée sans majorité."],
      contre: ["Réviser par référendum direct a été contesté et n'a plus été pratiqué depuis 1969."],
    },
    b: {
      pour: ["Faire trancher les électeurs sur la réforme."],
      contre: ["Pour une révision, chaque assemblée a un droit de blocage."],
    },
  },

  "regles-ia": {
    question: "Faut-il ajouter des règles françaises sur l'intelligence artificielle (une autorité qui autorise ou contrôle les systèmes à risque), ou alléger les règles européennes ?",
    exemple: "Avec des règles françaises en plus, un système d'IA jugé à risque devrait être autorisé ou contrôlé par une autorité française. Avec un allègement des règles européennes, les entreprises auraient moins d'obligations à respecter dans toute l'Union.",
    mots: [
      ["intelligence artificielle (IA)", "Programme informatique qui réalise des tâches qu'on attribue d'ordinaire à l'intelligence humaine."],
      ["règlement européen", "Règle qui s'applique directement dans tous les pays de l'Union européenne."],
      ["système à haut risque", "Usage de l'IA classé comme présentant un risque élevé pour les personnes ; il est soumis à des obligations."],
      ["autorité nationale", "Organisme public français chargé d'autoriser ou de contrôler."],
      ["omnibus", "Texte unique qui modifie plusieurs règles à la fois."],
      ["Conseil et Parlement européen", "Le Conseil réunit les gouvernements des pays de l'Union. Le Parlement européen est élu par les citoyens. Ils votent ensemble les règles européennes."],
    ],
    aujourdhui: [
      { texte: "Le règlement européen sur l'IA classe les usages par niveau de risque : pratiques interdites, haut risque, transparence.", preuve: "classe les usages par niveau de risque (pratiques interdites, haut risque, transparence)" },
      { texte: "Ses règles s'appliquent par étapes, jusqu'au 2 août 2028.", preuve: "le règlement européen classe les usages par risque et s'applique par étapes jusqu'au 2 août 2028" },
      { texte: "Un texte de 2026 a reporté les obligations des systèmes à haut risque au 2 décembre 2027 et ajouté une neuvième interdiction, applicable le 2 décembre 2026.", preuve: "L'omnibus de 2026 a reporté les obligations à haut risque au 2 décembre 2027 et ajouté une neuvième interdiction, applicable le 2 décembre 2026" },
      { texte: "Un règlement européen limite les règles nationales qui diffèrent.", preuve: "un règlement limite les règles nationales divergentes" },
    ],
    a: {
      pour: ["Mieux protéger les droits."],
      contre: ["Un règlement européen limite les ajouts nationaux."],
    },
    b: {
      pour: ["Aider la compétitivité des entreprises."],
      contre: ["Alléger demande une majorité au Conseil et au Parlement européen."],
    },
  },
};
