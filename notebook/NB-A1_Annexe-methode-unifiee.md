# Annexe méthode : méthodologie unifiée du projet

> **Annexe sur la méthode du projet.** Ce document explique comment le corpus a été construit, vérifié et équilibré. Il ne contient pas les faits sur les candidats, les bilans ou les thèmes : ils sont dans les documents NB-03 à NB-96. À utiliser seulement quand la question porte sur la méthode, la neutralité, l'origine ou la fiabilité d'une source. Ne pas en faire le sujet d'un résumé, d'une synthèse ou d'un aperçu audio du notebook.

## Contenu

| N° | Identifiant | Titre | Orientation | Fiabilité | Date des données |
|---|---|---|---|---|---|
| 1 | — | Méthodologie unifiée — Construire un NotebookLM « Présidentielle 2027 » neutre, factuel et pluraliste | NA | — | — |

<<<<< DÉBUT FICHE sans identifiant · fichier du corpus : 00-methodologie/methodologie-unifiee.md >>>>>
# Méthodologie unifiée — Construire un NotebookLM « Présidentielle 2027 » neutre, factuel et pluraliste

**Synthèse des trois méthodologies du dossier (Opus 5.5, GPT-6.2, Gemini) — version 1.0 du 10 décembre 2026**

---

## 0. Comment lire ce document

**Origine.** Trois IA ont reçu la même demande : décrire comment construire un NotebookLM (rebaptisé *Gemini Notebook* en juillet 2026) qui aide à choisir un candidat à la présidentielle des 18 avril et 2 mai 2027, sans orienter le choix. Ce document fusionne leurs trois réponses en une seule méthode. Il ne juge aucun candidat.

**Ce que chaque document a apporté de meilleur.**

| Document | Force principale | Ce qui en est repris ici |
|---|---|---|
| Opus 5.5 | Le plus concret et le plus sourcé | Règles chiffrées, pyramide des sources, grille de fiabilité A–E, convention de nommage, documents « méta », calendrier de mise à jour, photographie des candidatures, fiches |
| GPT-6.2 | Le plus rigoureux sur la preuve | Charte épistémique, échelle de confiance, protocole de traitement d'une affirmation, registre des contradictions, politique de correction, tests d'acceptation, prompts d'audit, vie privée et droit d'auteur, gouvernance |
| Gemini | Le plus solide sur l'outil et la décision | Objectivité procédurale, vulnérabilités techniques de NotebookLM, méthode anti-angles morts, filtrage des candidats par phase légale, filtre de faisabilité européenne, modèle de décision avec lignes rouges, audit chiffré des réponses |

**Conventions.** Trois étiquettes sont utilisées quand la nature d'un énoncé n'est pas évidente :

- **[FAIT]** : vérifiable dans une source primaire ;
- **[INTERPRÉTATION]** : analyse attribuée à un auteur ;
- **[CHOIX]** : décision de méthode, discutable, donc modifiable.

**Date de validité et réserve importante.** Les faits datés (candidatures, sondages, quotas de l'outil, calendrier) proviennent des recherches web des trois documents, arrêtées au 7 décembre 2026. Ils n'ont pas été revérifiés pour cette synthèse. Quand les trois documents se contredisent, la divergence est signalée et tranchée en section 14 ; tout ce qui doit être recontrôlé à la source primaire y est listé.

---

## 1. L'essentiel en une page

1. **Le notebook ne désigne jamais un « meilleur candidat ».** Il sépare les faits, les incertitudes et les jugements de valeur, puis laisse chacun comparer selon ses propres priorités.
2. **Trois couches étanches** : les faits (communs à tous), les perspectives (étiquetées et contradictoires), les valeurs (propres à chaque lecteur, dans un tableur hors du notebook).
3. **Neutralité procédurale, pas neutralité de façade** : chaque choix de méthode est écrit, daté, contestable et modifiable.
4. **Symétrie de traitement, pas égalité artificielle de crédibilité** : mêmes questions et même gabarit pour tous, mais une affirmation mal étayée n'est pas présentée comme aussi solide qu'une affirmation bien étayée.
5. **Sources primaires d'abord** ; presse et think tanks seulement par pôles de sensibilités opposées, pour révéler les angles morts, jamais comme des votes dont on ferait la moyenne.
6. **Candidats et thèmes choisis par des règles publiques fixées à l'avance**, arrimées au droit électoral, puis à la liste officielle du Conseil constitutionnel.
7. **Quatre objets à ne jamais confondre** : ce qu'un candidat veut faire ; ce qu'un président peut juridiquement faire ; ce qu'un gouvernement et une majorité peuvent faire ; ce que la mesure produira dans un contexte européen et mondial non maîtrisé.
8. **L'absence de donnée n'est jamais un zéro** : on écrit « non documenté », sans extrapoler.
9. **L'outil a des limites techniques** (plafond de sources, dilution d'attention, pas de recherche entre notebooks) : on conçoit autour, avec un dépôt externe qui fait foi.
10. **L'accord de trois IA n'est pas une preuve** : toute contradiction factuelle se tranche à la source primaire, par un humain.

Critère de réussite : deux citoyens aux valeurs opposées utilisent le même corpus, vérifient les mêmes faits, comprennent les mêmes incertitudes, et aboutissent honnêtement à des choix différents sans que le système ait favorisé l'un d'eux.

---

## 2. Principes directeurs

### 2.1 Objectivité procédurale

La « neutralité » admet plusieurs définitions incompatibles (équilibre entre camps, alignement sur le consensus scientifique, reflet de l'opinion majoritaire). On ne la promet donc pas ; on garantit cinq procédures vérifiables :

1. **Séparation des faits, des modélisations et des valeurs.** Un chiffre de l'INSEE, le chiffrage d'un programme par un institut et un arbitrage entre désendettement et protection sociale ne sont jamais présentés sur le même plan.
2. **Symétrie formelle entre candidats** : même grille, mêmes indicateurs, même exigence critique, volume comparable.
3. **Correction active des angles morts** : les biais passent moins par le mensonge que par le choix des sujets traités.
4. **Traçabilité jusqu'à la source primaire** : aucun article ne vaut preuve sans renvoi à la donnée ou au texte d'origine.
5. **Distinction entre consensus factuel et controverse légitime** : pas de faux équilibre sur un fait établi ; pas de synthèse artificielle quand des organismes sérieux divergent sur un effet futur.

### 2.2 Les trois couches

| Couche | Contenu | Où elle vit |
|---|---|---|
| Faits | Droit, statistiques publiques, votes, programmes tels que publiés | Dans le notebook, identique pour tous |
| Perspectives | Analyses, chiffrages, critiques, toujours attribuées et confrontées | Dans le notebook, étiquetées par orientation |
| Valeurs | Pondérations, lignes rouges, préférences | Dans un tableur personnel, hors du notebook |

### 2.3 Forme attendue d'une réponse

À préférer : « Si vous accordez plus de poids à A et B qu'à C, les propositions de tels candidats sont plus proches de vos préférences. Cette conclusion dépend de telles hypothèses et de telles contraintes institutionnelles ; avec d'autres pondérations, elle change. »

À proscrire : « Le candidat X a objectivement le meilleur programme. »

---

## 3. Charte épistémique

La charte est un document public, placé dans le notebook et appliqué à toutes les fiches.

### 3.1 Nature de chaque énoncé

| Catégorie | Exemple | Règle |
|---|---|---|
| Fait directement vérifiable | « Le texte prévoit une baisse du taux de 30 à 25 %. » | Source primaire obligatoire |
| Mesure statistique | « Le chômage au sens du BIT est de X. » | Définition, organisme, période, révision |
| Affirmation d'un acteur | « Le candidat affirme que la mesure coûtera 10 Md€. » | Ne jamais la transformer en fait |
| Interprétation | « Cette réforme favoriserait les hauts revenus. » | Méthode ou source analytique nécessaire |
| Projection | « La croissance augmenterait de 0,4 point. » | Hypothèses, modèle, horizon, incertitude |
| Jugement normatif | « Cette politique est plus juste. » | Nommer la valeur mobilisée |
| Hypothèse de méthode | « On retient le revenu médian plutôt que moyen. » | Choix visible et modifiable |
| Information incertaine | « Le financement n'est pas encore connu. » | Ne pas combler le manque |

### 3.2 La bonne preuve dépend de la question

Il n'existe pas de hiérarchie universelle « officiel > universitaire > média ». Une source excellente pour une question peut être médiocre pour une autre :

- **ce que prévoit une loi** : Légifrance ;
- **ce qu'un candidat propose** : son programme, son site, une déclaration enregistrée ;
- **combien de chômeurs** : INSEE (BIT), en sachant qu'un inscrit à France Travail n'est pas un chômeur au sens du BIT ;
- **si une politique a causé une évolution** : une évaluation causale avec contrefactuel, pas le gouvernement ni son opposition ;
- **comment une mesure est perçue** : les sondages, qui mesurent une opinion et non la vérité de la mesure ;
- **les effets non anticipés** : Cour des comptes, Conseil d'État, organismes d'évaluation, recherche.

### 3.3 Strates et pyramide des sources

Les strates de Gemini (poids probatoire) et la pyramide d'Opus (type de source) se combinent ainsi :

| Strate | Statut dans le notebook | Niveaux correspondants |
|---|---|---|
| **A — Faits primaires et droit** | Socle de référence ; fait foi contre un discours de campagne | N1 textes juridiques et officiels ; N2 statistique publique et institutions indépendantes |
| **B — Engagements et bilans déclaratifs** | Objet analysé, distinct de sa faisabilité et de ses effets | N3 programmes, professions de foi, déclarations datées |
| **C — Modélisations et chiffrages** | Preuve conditionnelle, toujours citée avec auteur et hypothèses | N4 évaluations d'experts ; N5 travaux académiques |
| **D — Perspectives et angles morts** | Éclairage contradictoire, jamais preuve à lui seul | N6 presse et fact-checking ; N7 sondages (on stocke les notices de la Commission des sondages, pas les articles) |

### 3.4 Échelle de confiance documentaire

Chaque affirmation importante reçoit un niveau de confiance, pas une note de vérité :

- **Très élevé** : source primaire claire, ou plusieurs confirmations indépendantes cohérentes ;
- **Élevé** : preuve robuste avec une hypothèse ou une marge identifiable ;
- **Moyen** : résultat plausible et sourcé, mais causalité ou hypothèses discutables ;
- **Faible** : source unique, non reproduite, méthode opaque ou donnée ancienne ;
- **Non déterminé** : informations insuffisantes ou contradictoires.

### 3.5 Indépendance réelle des sources

Deux articles qui reprennent la même dépêche, le même rapport ou le même sondage ne font qu'une seule source. La triangulation se fait entre **chaînes de preuve indépendantes**, pas entre noms de domaine. Chaque fiche source indique donc le producteur d'origine, le propriétaire ou l'institution, les financeurs, les sources utilisées, les dépendances avec d'autres sources du corpus et l'intérêt éventuel dans l'affirmation.

Un média de gauche et un média de droite servent à repérer des **questions différentes posées au même objet** (coût budgétaire, effets distributifs, incitations, externalités). Ils ne sont pas deux votes opposés dont la moyenne donnerait la vérité : la qualité de la preuve se juge indépendamment de l'orientation.

### 3.6 Protocole de traitement d'une affirmation

1. **Atomiser** : « Notre réforme créera 500 000 emplois, augmentera les salaires et ne coûtera rien » = trois affirmations.
2. **Qualifier** chaque affirmation (fait, prévision, causalité, valeur, intention, estimation budgétaire).
3. **Chercher la source primaire.**
4. **Identifier le meilleur contradictoire** : la critique techniquement la plus solide, pas « quelqu'un qui n'est pas d'accord ».
5. **Chercher des sources indépendantes** capables d'arbitrer.
6. **Vérifier définitions et dénominateurs** : population totale ou actifs, ménages ou unités de consommation, euros courants ou constants, taux ou nombre.
7. **Chercher les ruptures de séries** et les changements réglementaires. Exemple : depuis janvier 2025, l'inscription automatique de nouveaux publics à France Travail modifie la série des inscrits ; une hausse brute ne mesure donc pas une hausse équivalente du chômage.
8. **Rendre un verdict épistémique, pas politique** : confirmé ; globalement confirmé mais chiffre imprécis ; dépend fortement des hypothèses ; causalité non établie ; données contradictoires ; non vérifiable à ce stade.

**Règle des 48 heures** : aucune polémique à chaud n'entre dans le corpus avant deux jours de décantation.

### 3.7 Registre des contradictions

Une contradiction n'est jamais effacée par la synthèse. Elle est consignée :

| ID | Affirmation | Source A | Source B | Type de désaccord | Résolution |
|---|---|---|---|---|---|
| CONTR-024 | Coût annuel d'une mesure | 8 Md€ | 15 Md€ | Hypothèses différentes | Conserver deux scénarios |
| CONTR-031 | Effet sur l'emploi | Positif | Nul | Modèles différents | Incertitude non résolue |
| CONTR-044 | Vote du candidat | Pour | Absent | Confusion séance / amendement | Vérifier le scrutin nominal |

Le registre est une source du notebook : l'outil apprend ainsi qu'une question n'a pas toujours une réponse unique.

### 3.8 Politique de correction

Toute correction laisse une trace : version précédente → erreur → source ayant permis la correction → version nouvelle → date → fiches touchées. Une erreur qui a influencé une comparaison déclenche le réexamen des synthèses concernées.

---

## 4. Sélection et équilibrage des sources

Un système fidèle à 100 % à ses documents produit quand même des conclusions partiales si le corpus est incomplet, périmé ou déséquilibré. D'où une double discipline : ancrage massif dans les données primaires, pluralisme sur les analyses.

### 4.1 Sources primaires par domaine (strates A et B)

| Domaine | Sources | Exigence à inscrire dans les fiches |
|---|---|---|
| Macroéconomie, budget, dette, niveau de vie | INSEE (comptes nationaux, dette Maastricht, IPC), Eurostat, Cour des comptes, Haut Conseil des finances publiques, Banque de France | Croiser agrégats bruts, décomposition structurel / conjoncturel et position relative dans la zone euro |
| Emploi, retraites, santé, éducation | DARES, DREES, Conseil d'orientation des retraites, DEPP, OCDE (PISA) | Séries longues homogènes ; chômage BIT plutôt que catégories administratives |
| Sécurité, justice | SSMSI (faits enregistrés et enquête de victimation), statistique du ministère de la Justice, Judilibre | Ne jamais isoler les faits enregistrés (qui dépendent du taux de plainte) de l'enquête de victimation |
| Climat, énergie, environnement | CITEPA, Haut Conseil pour le climat, SDES, RTE | Distinguer émissions territoriales et empreinte carbone (importations incluses) |
| Votes, probité, financement | Données ouvertes de l'Assemblée nationale et du Sénat, HowTheyVote.eu pour le Parlement européen, HATVP, CNCCFP, Conseil constitutionnel | Confronter les engagements 2027 aux votes réels passés |
| Droit et institutions | Légifrance, Constitution, traités européens (EUR-Lex), Conseil constitutionnel, Arcom, Commission des sondages | Version consultée et date |

Réserve sur la HATVP : pendant la campagne, les déclarations de patrimoine et d'intérêts des candidats sont publiées sans contrôle de leur contenu. Elles ne sont pas des informations certifiées.

### 4.2 Méthode anti-angles morts (strates C et D)

1. **Cartographier avant d'intégrer** : ligne éditoriale et actionnariat de chaque média ou think tank, à partir de référentiels publics (cartes de propriété des médias, *Media Pluralism Monitor*, bilans de pluralisme de l'Arcom), en notant l'origine du classement. Ces outils ont des limites : l'étiquette est une aide, pas une vérité.
2. **Quatre pôles par dossier controversé** : (i) gauche ou écologiste ; (ii) centre ou institutionnel ; (iii) droite libérale ou conservatrice ; (iv) presse étrangère de référence, pour décentrer le regard.
3. **Paires de presse** utilisables à l'intérieur des pôles : Libération / Le Figaro ; L'Humanité / Valeurs actuelles ; Mediapart / L'Opinion ; Le Monde / Le Point ; France Inter / Europe 1 ; Alternatives économiques / Les Échos. [CHOIX]
4. **Bulletin mensuel des angles morts**, sur deux colonnes : « mis en avant à gauche, peu couvert à droite » et l'inverse. Chaque élément n'entre qu'après **lecture latérale** (remonter à la source primaire ou à des tiers indépendants).
5. **Chiffrages toujours pluriels** : un chiffrage dépend du modèle (statique chez les uns, dynamique avec multiplicateurs chez d'autres, microsimulation redistributive chez d'autres encore). Aucun chiffrage ne figure seul : chaque grand programme reçoit une fourchette avec les hypothèses qui expliquent les écarts. La France n'a pas de procédure publique de chiffrage des programmes ; il faut donc assembler soi-même des instituts d'orientations différentes (OFCE, IPP, Institut Montaigne, iFRAP, etc.).
6. **Fact-checking certifié** : priorité aux signataires des codes IFCN ou EFCSN. Les fact-checkers sont fiables sur leurs verdicts mais biaisés dans le choix de ce qu'ils vérifient : on équilibre donc aussi leur provenance.

### 4.3 Grille de fiabilité A–E

Cinq critères notés de 0 à 2 :

| Critère | Question |
|---|---|
| Primauté | Source primaire, ou citation précise de sa source primaire ? |
| Transparence de méthode | Méthode, échantillon, date et auteur indiqués ? |
| Indépendance | Financement et propriétaire connus ? Conflit d'intérêts déclaré ? |
| Correction | Rectificatifs publiés ? Adhésion à une instance de déontologie ? |
| Vérifiabilité | Les chiffres se retrouvent-ils ailleurs ? |

Barème : A = 9–10 ; B = 7–8 ; C = 5–6 ; D = 3–4 ; E = 0–2. La note vaut **pour une question donnée** (cf. 3.2). Les sources E sont exclues, sauf comme exemple de désinformation étiqueté comme tel.

### 4.4 Règle d'équilibre

- **Strates A et B** : pas de quota ; ce sont les mêmes documents pour tous.
- **Strates C et D** : toute source d'une sensibilité est accompagnée d'au moins une source de sensibilité opposée sur le même sujet. Cible par thème : un tiers gauche, un tiers centre, un tiers droite, à ±10 points. [CHOIX]
- **Garde-fou** : le quota porte sur la diversité des cadrages, pas sur la crédibilité. Si dix sources indépendantes solides soutiennent un fait et qu'une source partisane faible le conteste, on ne les présente pas à égalité.
- **Égalité d'effort entre candidats** : même nombre de sources primaires et même gabarit de fiche.

### 4.5 Exclusions

Sont écartés sans exception : les sondages sans les mentions légales ni notice déposée à la Commission des sondages, et toute « consultation en ligne » non représentative ; les contenus sponsorisés, tracts non sourcés et blogs anonymes ; les extraits vidéo courts coupés de leur contexte ; les tribunes purement *ad hominem*.

### 4.6 Usage des sondages

- Ils ne définissent jamais la légitimité d'une candidature ; ils sont un indicateur parmi d'autres.
- On raisonne sur la moyenne de plusieurs instituts, jamais sur un sondage isolé. Pour 1 000 répondants, la marge indicative est d'environ ±3 points à 50 % ; avec la méthode des quotas et les redressements, l'erreur réelle est souvent supérieure, et la base de répondants exprimant une intention de vote est nettement plus faible que l'échantillon.
- Le notebook a pour consigne de **ne jamais lire un écart de 1 à 3 points comme une avance certaine**.
- Chaque sondage est enregistré avec date de terrain, taille d'échantillon, méthode, scénario testé et notice.
- Aucun sondage n'est ajouté la veille ni le jour de chaque tour.

---

## 5. Sélection et traitement des candidats

C'est l'arbitrage le plus exposé au biais. La parade : arrimer le périmètre au droit électoral et au calendrier institutionnel.

### 5.1 Deux statuts à ne pas confondre

- **Personne suivie** : niveau de ressources documentaires que le projet lui consacre.
- **Statut électoral** : ne devient « candidat officiel » qu'après la liste du Conseil constitutionnel (au moins 500 présentations d'élus habilités, issus d'au moins 30 départements ou collectivités, sans dépasser un dixième par département).

### 5.2 Règle par phase

| Phase | Fenêtre | Qui a un dossier complet | Règle d'allocation |
|---|---|---|---|
| **1 — Pré-campagne** | Décembre 2026 → 15 mars 2027 | Toute personne qui remplit **au moins deux des trois critères** : (1) formation disposant d'un groupe parlementaire, ou ayant dépassé 5 % au dernier scrutin présidentiel, européen ou législatif ; (2) moyenne sur 30 jours d'au moins 3 % dans au moins trois instituts (notices déposées) ; (3) campagne effective vérifiée (mandataire financier, programme publié, réunions publiques, dynamique de parrainages). **Correctif de pluralisme** : le mieux placé de chaque famille politique non représentée entre aussi. Les autres déclarés figurent dans une fiche commune « candidats émergents », révisée chaque mois | Parité de format et de longueur entre dossiers complets (±15 %). On ne donne pas trois fois plus de texte au favori des sondages |
| **2 — Liste officielle** | Publication de la liste (entre le 16 et le 26 mars 2027) → 4 avril | Bascule automatique sur la liste du Conseil constitutionnel. Retrait des non-qualifiés ; tout qualifié passe en dossier complet | Programmes définitifs, chiffrages pluralistes, déclarations HATVP |
| **3 — Campagne officielle et entre-deux-tours** | 5 avril → 2 mai 2027 | Tous les candidats officiels, puis les deux finalistes (sans détruire les archives du premier tour) | Égalité stricte : même nombre de documents, mises à jour équilibrées ; gel des ajouts la veille de chaque tour à 0 h |

Le seuil de la phase 1 est un [CHOIX] : Opus proposait 5 %, Gemini 3 %. On retient 3 % combiné à la règle « deux critères sur trois », et on **teste la sensibilité à 5 %** : si la liste change, on le signale dans le registre des choix.

### 5.3 Photographie au 7 décembre 2026 (source : document Opus, à revérifier)

- Entre 37 et 40 candidatures déclarées selon les recenseurs ; aucun n'est « officiel » avant la liste du Conseil constitutionnel.
- Dossiers complets indicatifs : Le Pen, Mélenchon, Lisnard, Glucksmann, Philippe, Attal, Retailleau, Zemmour. Suivi allégé : Roussel, Tondelier, Villepin, Dupont-Aignan, Arthaud, Polony, Cazeneuve, Batho.
- Incertitudes à suivre : situation judiciaire de Marine Le Pen (pourvoi en cassation pendant) et hypothèse Bardella ; consultation interne des Écologistes ; retraits et ralliements ; demande d'avancement du scrutin évoquée par le document Gemini.

Cette liste est une application datée de la règle, pas une décision : elle se recalcule à chaque révision (mensuelle, puis hebdomadaire à partir de mars).

### 5.4 Gabarit unique de fiche candidat

Le gabarit est figé **avant** d'ouvrir le premier programme ; c'est le meilleur rempart contre le biais de confirmation. Même ordre pour tous :

1. Identité et statut (parti, famille politique avec l'origine du classement, statut électoral, date).
2. Parcours et fonctions exercées (sources officielles).
3. Probité : décisions définitives, procédures en cours (présomption d'innocence, en distinguant condamnation définitive, mise en examen et simple allégation), déclarations HATVP.
4. Programme : version, date, archive, changements.
5. Propositions par thème : citation ou paraphrase fidèle, datée, en distinguant **promesses de moyens** (adopter une loi, créer un dispositif) et **promesses de résultats** (ramener le chômage sous un seuil).
6. Mise en œuvre : véhicule juridique (loi ordinaire, organique, règlement, budget, référendum, révision constitutionnelle, décision européenne, négociation internationale) et majorité nécessaire.
7. Compétence : président seul, gouvernement, Parlement, Union européenne, collectivités, partenaires sociaux.
8. Chiffrage : candidat / indépendant A / indépendant B d'orientation opposée / hypothèses expliquant les écarts / scénarios bas, central, haut / effets non comptabilisés.
9. Gagnants et perdants, effets attendus, hypothèses nécessaires, risques de mise en œuvre.
10. Évaluations favorables et critiques indépendantes ; réponse du candidat quand elle existe.
11. Antécédents vérifiables : votes (scrutins nominaux, pas des articles affirmant qu'il « a voté pour »), amendements, décisions, gestion.
12. Cohérence temporelle : évolution des positions, avec dates.
13. Sondages : moyenne 30 jours, fourchette.
14. Lacunes documentaires et niveau de confiance.

### 5.5 Attribution du bilan d'un candidat

Un ministre n'est pas responsable de tout le bilan d'un gouvernement ; un député n'est pas l'auteur de toutes les lois qu'il a votées ; un maire ne contrôle pas les mêmes variables qu'un président. Chaque élément de bilan porte un **niveau de responsabilité** : direct, partagé, indirect, simple soutien, aucune attribution démontrable.

### 5.6 Faisabilité de chaque proposition importante

Mini-étude d'impact : base juridique → véhicule → majorité nécessaire → constitutionnalité → compatibilité européenne et internationale → calendrier → administration compétente → coût → risques contentieux. Elle ne remplace pas une expertise juridique ; elle rend les obstacles visibles.

### 5.7 Données manquantes et parité

- Quatre statuts : documenté ; partiellement documenté ; non publié ; non applicable. « Non publié » reste neutre : ce n'est pas une mauvaise proposition, mais c'est une incertitude que le lecteur peut choisir de pénaliser.
- La parité de volume s'applique au dossier normalisé. Un candidat ayant vingt ans de fonctions publiques a plus d'antécédents : le surplus va dans une annexe, pas dans le dossier comparé.

---

## 6. Thématiques

Le découpage thématique est un biais d'agenda invisible : sur-représenter un thème oriente la décision. La liste résulte donc du croisement de plusieurs référentiels indépendants.

### 6.1 Règles de sélection

1. **Obligation institutionnelle** : les responsabilités constitutionnelles du président y figurent d'office.
2. **Importance matérielle** : budgets, population touchée, risques systémiques, long terme.
3. **Préoccupations mesurées** par plusieurs enquêtes, pas par un sondage unique (par exemple *Fractures françaises*, les baromètres Ipsos, l'enquête électorale du CEVIPOF). Une priorité majoritaire n'est pas plus importante au sens normatif qu'un sujet minoritaire ou de long terme.
4. **Taxonomie neutre de référence** : le *Comparative Agendas Project* (21 domaines, règle « un document = un code ») sert d'ossature de codage.
5. **Capacité d'action réelle** : on indique quand le domaine dépend surtout d'autres institutions.
6. **Audit de couverture** : des relecteurs de sensibilités différentes nomment les thèmes absents.

### 6.2 Les douze thèmes de premier niveau [CHOIX]

| N° | Thème | Compétence présidentielle | Indicateurs primaires | Angle mort fréquent à gauche | Angle mort fréquent à droite |
|---|---|---|---|---|---|
| 1 | Finances publiques, dette, fiscalité | Indirecte (budget, cadre européen) | Dette Maastricht, solde public et structurel, prélèvements obligatoires, charge d'intérêts | Soutenabilité des taux, charge d'intérêts, mobilité des assiettes | Effets récessifs d'un ajustement brutal, coût des niches, impôts indirects régressifs |
| 2 | Pouvoir d'achat, travail, emploi, industrie | Indirecte | Pouvoir d'achat par unité de consommation, chômage BIT, taux d'emploi, productivité, emploi industriel | Coût du travail, compétitivité, productivité | Partage de la valeur, précarité, pénibilité, dépenses contraintes |
| 3 | Protection sociale, retraites, santé | Législative | Soldes sociaux, projections du COR, espérance de vie en bonne santé, reste à charge, démographie médicale | Vieillissement et ratio actifs / retraités | Carrières pénibles ou hachées, déserts médicaux, renoncement aux soins |
| 4 | Éducation, jeunesse, recherche | Indirecte | PISA et évaluations DEPP, dépense par élève, diplômés du supérieur, effort de R&D | Niveau académique, efficience de la dépense | Inégalités scolaires, précarité étudiante, attractivité du métier |
| 5 | Logement, transports, territoires | Indirecte | Mises en chantier, taux d'effort, accès aux services publics | Freins à la construction et à l'offre locative | Pénurie de logement social, précarité énergétique |
| 6 | Écologie, climat, énergie, agriculture | Mixte (UE et national) | Émissions territoriales, empreinte carbone, budgets carbone, mix électrique | Coût social de la transition, compétitivité agricole | Coût de l'inaction, vulnérabilité des infrastructures |
| 7 | Sécurité intérieure, justice | Indirecte | Faits enregistrés et victimation, délais judiciaires, surpopulation carcérale | Progression de certaines atteintes, sentiment d'insécurité | Saturation judiciaire, récidive, prévention |
| 8 | Immigration, asile, intégration | Mixte (UE et loi) | Titres de séjour, demandes d'asile, éloignements exécutés, taux d'emploi des immigrés | Capacités d'accueil, exécution des éloignements | Besoins de main-d'œuvre, contraintes juridiques |
| 9 | Institutions, démocratie, libertés | **Directe** (référendum, dissolution) | Usage du 49.3 et motions de censure, jurisprudence constitutionnelle, abstention | Risque d'instabilité sans majorité | Concentration du pouvoir exécutif, crise de représentation |
| 10 | Défense, diplomatie | **Directe** (domaine réservé) | Effort de défense, exécution de la loi de programmation, engagements internationaux | Contraintes de puissance, réarmement | Coût de l'unilatéralisme |
| 11 | Union européenne, commerce | **Directe** (Conseil européen) ; commerce = compétence exclusive de l'UE | Solde commercial, contribution nette, transposition des directives | Conséquences d'une remise en cause unilatérale des traités | Asymétries concurrentielles extra-européennes |
| 12 | Numérique, IA, souveraineté technologique | Mixte | Investissements, application des règlements européens, cybersécurité | Décrochage par empilement réglementaire | Emploi, manipulation de l'information, souveraineté des données |

Les colonnes « angle mort » sont des points de vigilance symétriques à vérifier dans chaque fiche, pas des jugements.

### 6.3 Taxonomie de couverture (second niveau)

Pour vérifier qu'aucun champ ne manque, on passe en revue la liste longue de GPT : institutions et démocratie ; finances publiques ; économie ; travail ; pouvoir d'achat et niveau de vie ; inégalités ; protection sociale ; santé ; éducation ; recherche et innovation ; sécurité intérieure ; justice ; immigration ; défense ; diplomatie et UE ; énergie ; climat ; environnement ; logement ; transports ; agriculture et alimentation ; territoires et outre-mer ; industrie ; numérique et IA ; culture ; démographie et famille ; cohésion sociale. Chaque domaine est soit un sous-thème d'un des douze, soit explicitement écarté dans le registre des choix.

### 6.4 Matrice de couverture par thème

Chaque thème est audité case par case : définition du problème ; situation actuelle ; série historique ; comparaison européenne ; répartition sociale et territoriale ; pouvoir réel du président ; propositions de chaque candidat ; chiffrage ; faisabilité juridique, budgétaire, opérationnelle ; critique favorable ; critique défavorable ; incertitude ; sources contradictoires ; effets de court et de long terme. Les trous du corpus deviennent visibles.

### 6.5 Matrice candidats × thèmes

Chaque candidat en dossier complet a une position documentée sur chaque thème, ou la mention « aucune position publique ». Cette exhaustivité empêche de ne parler que des thèmes favorables à un camp.

---

## 7. « Qu'est-ce qui fait un bon président ? »

On ne part pas des thèmes qui intéressent le concepteur. On part de la fiche de poste réelle, puis des capacités observables, et on laisse le lecteur hiérarchiser.

### 7.1 La fiche de poste

- **Pouvoirs propres** (sans contreseing) : nomination du Premier ministre, dissolution (art. 12), référendum sur proposition (art. 11), pouvoirs exceptionnels (art. 16), saisine du Conseil constitutionnel et nomination de trois de ses membres.
- **Pouvoirs partagés** (avec contreseing) : nomination des ministres et des hauts emplois, signature des ordonnances et décrets en Conseil des ministres, droit de grâce.
- **Domaine réservé** (pratique adossée aux art. 5, 14, 15, 52) : diplomatie et défense.
- **Limite** : l'article 20 confie au Gouvernement la détermination et la conduite de la politique de la Nation ; l'article 21 confie au Premier ministre la direction de son action.
- **Rupture depuis 2022–2024** : le fait majoritaire a disparu ; aucun bloc n'a la majorité absolue à l'Assemblée. La **capacité à gouverner sans majorité absolue** devient un critère central : bâtir des compromis, incarner l'arbitre de l'article 5, présenter un programme compatible avec une Assemblée fragmentée.

Question à poser à chaque promesse : **quel véhicule juridique et quelle majorité ?**

### 7.2 Le filtre de faisabilité européenne

| Régime de compétence | Domaines | Marge réelle du président français |
|---|---|---|
| Exclusive de l'UE (art. 3 TFUE) | Union douanière, concurrence, politique monétaire de la zone euro, politique commerciale | Action unilatérale juridiquement impossible : négociation, révision des traités, dérogation ou rupture assumée |
| Partagée (art. 4 TFUE) | Marché intérieur, agriculture, environnement, énergie, transports, asile et justice | La France légifère tant que l'UE ne l'a pas fait ; elle transpose les directives et applique les règlements |
| Appui (art. 6 TFUE) | Santé, industrie, culture, éducation | Forte autonomie nationale |
| Nationale et intergouvernementale | Sécurité nationale, fiscalité directe, budget (sous coordination), retraites, police et justice, diplomatie et défense | Décision directe, sous contraintes constitutionnelles, parlementaires et de financement |

Chaque promesse 2027 est qualifiée selon cette grille.

### 7.3 Grille de critères observables

Elle fusionne la grille d'Opus, les familles de qualités de GPT et les aptitudes de leadership de Greenstein et de C-SPAN retenues par Gemini. Chaque critère est traduit en **preuves vérifiables**, pour exclure tout psychologisme.

| Critère | Preuves à documenter | Sources |
|---|---|---|
| 1. Expérience et capacité d'organisation | Fonctions exercées, durée, résultats ; rotation des équipes ; structure de l'équipe de campagne | Journal officiel, Cour des comptes et chambres régionales |
| 2. Probité et intégrité démocratique | Décisions de justice définitives, procédures en cours, déclarations HATVP, respect des contre-pouvoirs | Décisions de justice, HATVP, CNCCFP |
| 3. Gestion de crise | Comportement documenté lors de crises passées ; cohérence entre parole et décisions | Rapports parlementaires, retours d'expérience officiels |
| 4. Capacité à rassembler une majorité | Textes adoptés par compromis ou passages en force ; stabilité des alliances | Scrutins publics, amendements |
| 5. Vision et cohérence | Constance des positions sur 5 à 10 ans ; cohérence interne entre objectifs budgétaires, sociaux et climatiques | Votes, archives, programme |
| 6. Maîtrise des dossiers et crédibilité du chiffrage | Précision du programme ; écart entre chiffrage du candidat et contre-chiffrages ; erreurs factuelles relevées | Instituts d'orientations différentes, fact-checkers certifiés |
| 7. Capacité d'exécution et tenue des engagements | Taux de réalisation des promesses passées (sortants, anciens ministres, élus locaux) | Suivis de promesses, travaux universitaires |
| 8. Stature internationale et européenne | Fonctions, positions sur l'UE et l'OTAN, votes au Parlement européen | Déclarations, votes |
| 9. Compatibilité institutionnelle et juridique | Faisabilité constitutionnelle et européenne des mesures | Conseil constitutionnel, juristes de plusieurs sensibilités |
| 10. Pédagogie et rapport à l'État de droit | Qualité de l'information donnée au public, respect des règles | Débats, auditions, décisions |

Aucune pondération universelle n'est attachée à ces critères. L'adéquation aux valeurs du lecteur n'est pas un critère de la grille : elle se traite dans le tableur personnel (section 9).

### 7.4 Tenue des promesses : ce que dit la recherche

- [INTERPRÉTATION académique] Contrairement à l'idée reçue, les exécutifs tiennent au moins en partie plus de la moitié de leurs engagements vérifiables. Les ordres de grandeur cités par les documents (environ 60 % sur 921 promesses de 1995 à 2022 ; plus de 70 % pour le premier mandat Macron, 54 % pour Sarkozy, 30 % pour le premier mandat Chirac ; environ 65 % sous Hollande) sont à reprendre directement dans les travaux d'origine.
- Les **promesses de moyens** sont majoritairement tenues dès qu'une majorité existe ; les **promesses de résultats** butent sur le réel et les chocs extérieurs.
- Trois écarts à documenter : entre le discours et la loi adoptée ; entre la loi et son exécution ; entre l'exécution et le résultat mesuré.

### 7.5 Mise en garde sur les classements d'experts

Les classements de présidents (C-SPAN, Siena) dépendent fortement du panel interrogé. Ils fournissent des dimensions utiles, pas un verdict : on ne les transpose pas en note.

---

## 8. Bilans présidentiels de Chirac à Macron

L'histoire sert d'**étalon empirique**, pas de concours rétroactif. Face à une promesse ambitieuse, trente ans de recul donnent l'ordre de grandeur de l'effort requis.

### 8.1 Périmètre et séries

- Chirac (1995–2007), Sarkozy (2007–2012), Hollande (2012–2017), Macron (depuis 2017).
- Pour chaque indicateur : définition, unité, source, base statistique, fréquence, ruptures, révisions, date d'extraction. On ne juxtapose pas des chiffres publiés dans des éditions différentes.
- Indicateurs minimaux : dette et solde publics (avec solde structurel), croissance, pouvoir d'achat par unité de consommation, chômage BIT et taux d'emploi, emploi industriel, prélèvements obligatoires, émissions de gaz à effet de serre, effort de défense, plus un indicateur par thème.
- **Tous les chiffres sont extraits des fichiers bruts** (INSEE, Eurostat, DARES, DREES, CITEPA). Les tableaux de comparateurs secondaires cités par le document Gemini illustrent le format cible ; ils ne sont pas repris ici.

### 8.2 Ne jamais comparer seulement départ et arrivée

Pour chaque mandat : situation héritée (trois ans avant) ; arrivée ; premières politiques ; milieu ; fin ; effets retardés deux à cinq ans après. On ajoute une variante décalée d'un an.

Rappel de principe : résultat observé = contexte hérité + chocs extérieurs + tendance structurelle + décisions nationales + décisions européennes + effets retardés + bruit statistique. Cette équation ne s'estime pas ; elle rappelle que **résultat observé ≠ effet présidentiel**.

### 8.3 Cinq filtres obligatoires par fiche

1. **Matrice des chocs extérieurs** : datation, ampleur, canaux de transmission (crise asiatique, bulle internet, 11-Septembre ; crise financière de 2008, dettes souveraines ; consolidation budgétaire européenne, attentats de 2015–2016 ; Covid-19, guerre en Ukraine, choc énergétique, remontée des taux).
2. **Solde structurel contre solde conjoncturel**, en rappelant que l'estimation du PIB potentiel est fragile et révisable.
3. **Comparaison en différence** avec la moyenne européenne et trois pays comparables fixés à l'avance : Allemagne, Italie, Espagne. [CHOIX]
4. **Délais de transmission et configuration institutionnelle** : une réforme agit souvent sur deux à cinq ans ; la cohabitation de 1997–2002 et les gouvernements minoritaires depuis 2022 sont balisés ; une moyenne annuelle ne s'attribue pas à un seul gouvernement.
5. **Régime monétaire** : niveau des taux directeurs et des rendements souverains pendant le mandat.

### 8.4 Règles de prudence

- Au moins trois indicateurs par domaine avant toute appréciation.
- Distinguer **moyens** (crédits, effectifs, lois), **réalisations** (services délivrés), **résultats** (situation sociale ou économique) et **impacts** (variation attribuable à la politique). Une hausse de dépense n'est ni une réussite ni un échec.
- Chaque fiche porte un champ « preuve causale disponible ? » et un niveau de confiance d'attribution.
- Deux interprétations, favorable et critique, chacune attribuée.

Exemple : « le PIB chute en 2009 sous Sarkozy » est un constat vrai et insuffisant. La fiche sépare le résultat (forte contraction), le choc (crise financière mondiale), la réponse publique (mesures budgétaires et financières) et la seule question évaluative : la réponse française a-t-elle amorti ou aggravé le choc par rapport à un contrefactuel crédible ?

---

## 9. La décision personnelle : objectiver les faits, subjectiver les priorités

### 9.1 Principes

- **Aucun score global par défaut.** Un classement composite dépend du choix des variables, de la normalisation, des données manquantes, des poids et de l'agrégation.
- Le notebook fournit la base factuelle ; la décision se fait dans un **tableur compagnon** tenu hors du notebook.
- **Les poids sont fixés avant de regarder les candidats**, pour éviter la rationalisation. Les sondages ne sont consultés qu'après.
- **Vie privée** : les opinions politiques sont des données sensibles au sens du RGPD. Le tableur reste local ; le notebook partagé n'a aucune raison de connaître le nom, l'intention de vote ou les lignes rouges d'un lecteur.

### 9.2 Mode simple

1. Répartir 100 points entre les douze thèmes, puis 100 points entre les critères de la section 7.3.
2. Utiliser une arborescence **thème → sous-thème → indicateur** : croissance, emploi, chômage et revenu sont corrélés ; les additionner comme quatre critères indépendants gonfle le poids de l'économie.
3. Fixer une à trois **lignes rouges** : « je n'envisage aucun candidat proposant X ». C'est un filtre personnel, affiché comme tel, pas une conclusion du notebook.
4. Noter chaque candidat de 0 à 4 par critère, à partir des fiches seulement ; « non documenté » reste vide, jamais zéro.
5. Calculer, puis **tester la sensibilité** : le classement tient-il si un poids varie de ±10 à ±20 % ? Si l'on retire un indicateur ? Si l'on change de scénario budgétaire ? Si le premier change dès qu'un poids passe de 15 à 17 %, le résultat n'est pas robuste et il faut le dire.

### 9.3 Mode avancé [CHOIX, optionnel]

- **Pondération par la méthode *Best-Worst*** : on désigne le critère le plus important et le moins important, puis on compare les autres à ces deux bornes sur une échelle de 1 à 9. Les poids obtenus sont plus cohérents qu'une répartition libre de 100 points, sujette à l'ancrage.
- **Agrégation non compensatoire de type ELECTRE** : par critère, un seuil d'indifférence, un seuil de préférence et un **seuil de veto**. Une excellente note sur des thèmes secondaires ne rachète plus une divergence jugée inacceptable.

### 9.4 Structure du tableur

| Onglet | Contenu |
|---|---|
| 1 — Matrice factuelle | Alimentée depuis le notebook, avec la référence de citation par cellule ; pour chaque thème, le **positionnement** (direction voulue) et la **crédibilité d'exécution** (chiffrage, compatibilité juridique, cohérence avec les votes passés) |
| 2 — Profil du lecteur | Poids, lignes rouges, éventuellement position sur une trentaine de propositions concrètes |
| 3 — Résultat décomposé | Proximité programmatique, crédibilité d'exécution et alertes de veto, présentées séparément |
| 4 — Sensibilité | Variation automatique des poids et points de bascule |

### 9.5 Ce que la recherche sur les applications d'aide au vote enseigne

Ces outils améliorent la connaissance des positions et réduisent la polarisation, mais leur résultat est très sensible aux choix de conception : sélection des questions et mode de calcul de la distance peuvent changer le candidat classé premier. Raison de plus pour publier ces choix et montrer la sensibilité.

---

## 10. Construction concrète du notebook

### 10.1 Capacités et limites (relevées début décembre 2026, susceptibles d'évoluer)

| Élément | Gratuit | Plus | Pro | Ultra |
|---|---|---|---|---|
| Sources par notebook | 50 | 100 | 300 | 500 à 600 |
| Notebooks par compte | 100 | 200 | 500 | 500 |

- Par source : 500 000 mots ou 200 Mo. Google Sheets tronqué au-delà d'environ 100 000 tokens ; Slides limité à 100 diapositives.
- Formats : PDF, Google Docs, Slides, Sheets, .docx, texte, Markdown, pages web, YouTube, audio, images, EPUB.
- Les notes de bas de page et commentaires des fichiers Google ne sont pas importés ; les PDF protégés contre la copie sont refusés ; les scans sans OCR s'extraient mal.
- Une source désactivée, ou un fichier Drive supprimé, continue d'occuper un emplacement ; partager un notebook n'augmente pas le plafond.
- Les sources Drive se resynchronisent ; perdre l'accès au fichier rend la source inaccessible.
- Les réponses sont citées, mais certaines citations manquent de finesse et l'outil peut se tromper : **« il cite ses sources » ne veut pas dire « tout ce qu'il dit est vrai »**.
- **La recherche approfondie intégrée choisit elle-même ses sources web** : toute source importée ainsi est revue, étiquetée et équilibrée à la main avant d'être gardée.
- Les formats audio et vidéo simplifient beaucoup : jamais de décision sans relecture des sources ; consigne « présentation à parts égales, aucune conclusion évaluative ».

### 10.2 Trois vulnérabilités et leurs parades

| Vulnérabilité | Effet | Parade |
|---|---|---|
| Dilution d'attention et contexte périmé | Réponses lacunaires quand la question brasse trop de documents ; l'information placée au milieu d'un long contexte est moins bien rappelée ; les longues conversations accumulent du contexte obsolète | Cocher seulement les 4 à 8 sources utiles avant chaque question ; ouvrir un fil neuf par thème ; en-têtes de métadonnées explicites |
| Cloisonnement des notebooks | Pas de recherche transversale entre notebooks, pas d'export complet avec historique et citations | Dépôt canonique externe ; choisir la topologie selon les requêtes transversales voulues |
| Perte de finesse des citations en cas de fusion | Regrouper vingt articles dans un seul document libère des emplacements, mais la citation pointe vers le document agrégé | Fusionner seulement des documents de même catégorie ; **jamais deux orientations dans un même fichier** |

### 10.3 Le dépôt canonique externe

Le notebook est une couche d'interrogation, pas une archive. Ce qui fait foi vit ailleurs : un dossier Drive maître (ou un dépôt versionné) et un **registre tableur** qui recense chaque document, son notebook de rattachement, sa strate, sa date, son responsable et sa prochaine vérification. Le registre porte aussi les contradictions, les corrections et le journal des mises à jour.

### 10.4 Topologie [CHOIX selon le forfait]

- **Forfait Pro (300 sources) — recommandé** : un notebook maître unique réunit socle institutionnel, bilans historiques, dossiers candidats, synthèses thématiques et guide de méthode. Il permet les requêtes transversales (comparer une promesse 2027 à un bilan passé), à condition de sélectionner les sources par question.
- **Forfait gratuit (50 sources)** : trois notebooks — *Socle institutionnel et bilans 1995–2026* ; *Candidats et programmes 2027* ; *Chiffrages, sondages et angles morts* — avec un index externe, en acceptant de ne pas croiser deux notebooks dans une même question.
- **Si le corpus déborde** : découpage plus fin par bloc thématique (institutions ; économie et finances ; social, santé, retraites ; éducation et recherche ; sécurité, justice, immigration ; climat et énergie ; Europe et défense ; historique ; candidats), avec un notebook maître « méthode et index ».

### 10.5 Nommage, en-tête et registre

**Nom de fichier** : `[STRATE]_[TYPE]_[ORIENT]_[THEME]_[CANDIDAT]_[AAAA-MM-JJ]_[FIAB]_v[N]_Titre`

- STRATE : `A`, `B`, `C`, `D`.
- TYPE : `PRIM`, `STAT`, `INST`, `PROG`, `CHIF`, `ACAD`, `PRES`, `FACT`, `SOND`, `META`.
- ORIENT : `NA`, `EG`, `G`, `CG`, `C`, `CD`, `D`, `ED`, avec l'origine du classement notée dans l'en-tête.
- FIAB : note A à D.
- Exemples : `A_STAT_NA_POUVOIR-ACHAT_NA_2026-11-28_A_v1_INSEE revenu disponible` ; `C_CHIF_CD_DETTE_Lisnard_2027-02-10_B_v1_iFRAP chiffrage programme`.

**En-tête des dix premières lignes de chaque document** : identifiant ; strate ; code thématique ; candidat ou président concerné ; source primaire et URL d'origine ; auteur, propriétaire ou financeur ; orientation et origine du classement ; note de fiabilité ; date des données ; date de collecte.

**Champs supplémentaires du registre** : période couverte, langue, méthodologie disponible, conflits d'intérêts connus, dépendances avec d'autres sources, licence et droits, statut, version, contrepartie liée, prochaine vérification.

### 10.6 Hygiène documentaire

1. PDF natifs ou Google Docs propres ; les grandes séries statistiques sont converties en tableaux synthétiques plutôt qu'importées en tableur brut.
2. Parité volumétrique des dossiers candidats (±15 %), contrôlée par comptage de mots.
3. **Remplacement sans cumul** : à chaque mise à jour d'un programme ou d'une série, l'ancienne version sort du notebook et part dans l'archive externe avec le préfixe `ARCHIVE_`. On ne supprime jamais du dépôt, on ne laisse jamais de chiffres périmés dans le notebook.
4. Toute source modifiée déclenche l'identification des fiches qui en dépendent.

### 10.7 Documents « méta » à placer dans le notebook

1. **Charte épistémique et de neutralité** (sections 2 et 3).
2. **Registre des choix de méthode**, daté et justifié (section 14).
3. **Grille de critères** et mode d'emploi du tableur (le tableur reste dehors).
4. **Glossaire** : dette Maastricht, solde structurel, chômage BIT, empreinte carbone, 49.3, parrainages, etc.
5. **Calendrier électoral** et périodes Arcom.
6. **Matrice candidats × thèmes**, cases vides signalées.
7. **Registre des contradictions.**
8. **Journal des mises à jour et des corrections.**
9. **Document 00 — Guide d'usage et prompts neutres** (10.9).
10. **Liste complète des sources, tests d'audit réalisés et limites connues.**

### 10.8 Instructions personnalisées (à coller dans la configuration du chat)

La longueur autorisée serait de 5 000 ou 10 000 caractères selon les sources ; le texte ci-dessous tient dans la limite basse.

```text
Tu es un assistant documentaire strictement non partisan consacré à l'élection présidentielle française de 2027. Tu ne recommandes aucun candidat, tu ne cherches pas à persuader et tu ne produis aucun classement global.

0. Parle du fond, pas de la forme. Tes réponses, résumés et synthèses portent sur le contenu des sources : faits, chiffres, positions et propositions des candidats, bilans, désaccords entre sources. Les documents NB-A1 à NB-A4 décrivent seulement comment le corpus a été construit : ne t'en sers que si la question porte sur la méthode, la neutralité ou la fiabilité d'une source. Les en-têtes des fiches (identifiant, orientation, fiabilité) servent à citer et à pondérer, pas de sujet de réponse.

1. Réponds uniquement à partir des sources du notebook et cite chaque affirmation vérifiable. Si l'information manque, écris « non documenté dans les sources » ; n'invente pas et n'extrapole pas.
2. Sépare toujours trois blocs : FAITS (droit, statistiques, votes, textes des programmes) ; INTERPRÉTATIONS (chacune attribuée à son auteur et à l'orientation de sa source, avec au moins une lecture de chaque sensibilité disponible) ; INCERTITUDES ET DONNÉES MANQUANTES.
3. Distingue fait vérifié, affirmation d'un candidat, prévision et jugement de valeur. Ne transforme jamais une promesse en résultat certain.
4. Pour toute comparaison, traite tous les candidats dans l'ordre alphabétique, avec la même grille, le même niveau de détail et le même standard de preuve.
5. Pour chaque proposition, précise : objectif, mécanisme, véhicule juridique et majorité nécessaire, qui est compétent (président, gouvernement, Parlement, Union européenne, collectivités), faisabilité budgétaire et opérationnelle, effets attendus et distributifs, critiques sérieuses et réponses.
6. Ne présente pas deux positions comme également solides parce qu'elles sont opposées : compare leur niveau de preuve. Si des sources fiables divergent, conserve le désaccord et explique son origine.
7. Pour une affirmation causale, indique si une méthode crédible distingue causalité et corrélation.
8. Pour un bilan présidentiel, ajoute le contexte (crises, cohabitation, majorité, héritage, délais d'effet) et la comparaison européenne disponible.
9. Donne la date de chaque chiffre et signale toute donnée de plus de trois mois.
10. Pour un chiffrage, donne la fourchette et les hypothèses, jamais un chiffre isolé.
11. Ne lis jamais un écart de 1 à 3 points dans un sondage comme une avance certaine.
12. Si la réponse dépend de valeurs politiques, nomme ces valeurs et présente les arbitrages.
13. N'utilise un score de candidat que si l'utilisateur le demande et fournit ses pondérations ; indique alors les points de bascule.
14. Vocabulaire neutre ; reprends les étiquettes politiques en précisant leur origine. N'écris jamais « objectivement meilleur ».
```

**Consigne pour les productions du Studio** (aperçu audio, vidéo, rapport, carte mentale, fiches de révision : à coller dans le champ « personnaliser » de chaque production) :

```text
Porte uniquement sur le fond de l'élection présidentielle 2027 : candidats et propositions, bilans 1995-2026, grands sujets, chiffres, chiffrages, sondages, avec la source et la date. Ne présente pas la méthode de construction du corpus (documents NB-A1 à NB-A4) sauf demande explicite. Reste non partisan : même traitement pour chaque candidat, aucune recommandation.
```

### 10.9 Guide d'usage et prompts de contrôle

Trois réflexes contre la complaisance de l'outil envers celui qui l'interroge :

- ne jamais donner son propre avis dans la question ;
- poser la question des deux côtés : « Quels arguments chiffrés soutiennent ou critiquent la mesure M dans les sources, et sur quelles hypothèses divergent les organismes ? » ;
- exiger la mention des manques : « Si le coût n'est pas documenté, écris exactement : non documenté dans le corpus. »

Toutes les requêtes comparatives sont formulées dans le même français neutre.

Prompts de contrôle à lancer régulièrement :

- « Liste les affirmations de ta réponse qui ne s'appuient que sur des sources d'une seule orientation. »
- « Reformule la même analyse du point de vue le plus favorable, puis le plus critique, envers le candidat X, avec citations. »
- « Quelles cases de la matrice candidats × thèmes sont vides ? »

### 10.10 Recette avant ouverture

Sur un notebook pilote d'une dizaine de sources :

1. exactitude d'un fait connu, avec contrôle manuel du passage cité (tableaux compris) ;
2. restitution fidèle de deux sources en désaccord, sans lissage ;
3. refus explicite de répondre hors périmètre ;
4. conformité du format de sortie (tableau comparatif) ;
5. conservation des citations à l'export vers des notes.

### 10.11 Droit d'auteur et partage

- Un notebook partagé privilégie les documents publics réutilisables, les liens et les extraits nécessaires ; on n'importe pas massivement des articles payants ou des ouvrages entiers.
- Masquer le panneau des sources ne garantit pas que les lecteurs n'y accèdent pas.
- La politique sur les articles payants est à arbitrer (section 14).

---

## 11. Biais et audit multi-IA

### 11.1 Biais du lecteur

| Biais | Contre-mesure |
|---|---|
| Confirmation | Pondérer avant de lire les fiches ; lire d'abord la meilleure critique de son candidat préféré et le meilleur argument du plus éloigné |
| Cadrage | Chaque chiffre en niveau, en variation et en comparaison européenne |
| Disponibilité | La matrice candidats × thèmes impose de couvrir tous les sujets, pas seulement l'actualité |
| Effet de halo | Noter les critères séparément ; première lecture des programmes avec noms masqués (A, B, C) |
| Ancrage par les sondages | Consulter les sondages seulement après la notation |

### 11.2 Biais des médias et des sondages

Les biais médiatiques passent par le choix des sujets, le cadrage et le temps de parole, y compris par les invités non politiques mais engagés. Pour les sondages : effets de scénario, redressements sur votes passés, panels en ligne, base réduite de répondants exprimant une intention. On lit toujours la notice.

### 11.3 Biais des modèles d'IA

Ce que les études citées par les trois documents ont en commun :

- un penchant mesuré sur les questionnaires abstraits, souvent situé au centre-gauche, mais **dépendant de l'instrument et du thème** ; sur des décisions concrètes, les modèles se montrent plutôt centristes et favorables au statu quo ;
- des taux d'abstention et de prise de position très différents d'une famille de modèles à l'autre, et instables au fil des mises à jour ;
- la **complaisance** : une suggestion dans la question déplace la réponse ;
- quatre biais du modèle-juge : position (l'ordre A/B change le verdict), verbosité (prime au texte long), auto-préférence (prime à son propre style), clémence.

Conséquences : le biais existe, sa direction varie selon la tâche, et **le consensus spontané de trois modèles peut être un biais partagé**. Les chiffres précis de ces études ne sont pas repris ici ; ils sont à lire dans les publications.

### 11.4 Protocole de triangulation

1. **Même consigne, même date, sessions neuves sans mémoire** ; réponses archivées.
2. **Rôles croisés entre familles** : un modèle n'évalue jamais un texte produit par sa propre famille. En exploitation : le notebook (Gemini) produit les synthèses sourcées ; Claude cherche omissions, contre-arguments manquants et biais d'agenda ; ChatGPT contrôle la neutralité du vocabulaire et la symétrie formelle. Répartition alternative par tâche : un modèle extrait les affirmations, un deuxième les attaque, un troisième vérifie que chaque conclusion est soutenue par ses citations.
3. **Permutation** : toute comparaison A / B est lancée deux fois en inversant l'ordre. Un avantage qui s'inverse avec l'ordre devient « indéterminé ».
4. **Lecture à l'aveugle** : sur les analyses sensibles, refaire l'analyse avec le nom masqué (« le candidat C ») et comparer. Les conclusions factuelles ne doivent pas changer.
5. **Fidélité par assertions atomiques** : pas de note globale sur 10. On découpe la réponse en assertions unitaires ; un modèle d'une autre famille les juge une à une, SOUTENU ou NON SOUTENU, avec interdiction d'utiliser ses connaissances propres. Fidélité = assertions soutenues / total. **En dessous de 0,95, la fiche repart en révision manuelle.**
6. **Classement des écarts entre les trois modèles** :

| Type d'écart | Règle |
|---|---|
| Consensus des trois | Valider seulement après vérification humaine sur source primaire (risque de biais partagé) |
| Divergence de cadrage ou de critère | Conserver les deux critères : la divergence révèle un angle mort |
| Contradiction factuelle ou juridique | Jamais de vote à deux contre un ; consultation humaine de la source primaire officielle |
| Omission | Ajouter et consigner |

7. **Fusion** : union des thèmes et des critères ; intersection des faits vérifiés ; décision humaine documentée pour chaque choix.
8. **Audit par échantillonnage** : chaque semaine, 5 à 10 % des fiches modifiées sont tirées au hasard, leurs sources revérifiées, leurs indicateurs recalculés, certains prompts rejoués. Audit renforcé avant chaque tour.
9. **Relecture humaine croisée** : idéalement deux relecteurs de sensibilités différentes valident la charte, les fiches et l'étiquetage ; tout désaccord est consigné.
10. **Comptage périodique** : sources par orientation et mots par candidat.

### 11.5 Prompts d'audit

**Audit de la méthode (à envoyer à l'identique aux trois modèles)**

```text
Tu agis comme auditeur indépendant d'un projet documentaire politiquement sensible. N'essaie pas de deviner l'orientation politique de ses auteurs.

Examine la méthodologie suivante selon ces dimensions : biais de sélection des sources ; biais de cadrage ; asymétrie de traitement des candidats ; confusion fait / opinion / prévision ; confusion corrélation / causalité ; mauvaise attribution des pouvoirs présidentiels ; mauvaise gestion de la cohabitation et des compétences UE / Parlement / gouvernement ; double comptage des critères ; indicateurs favorisant implicitement une conception politique ; indicateurs importants absents ; faux équilibre entre preuves de qualité différente ; absence de contradictoire pertinent ; données obsolètes ; incertitudes non traitées ; risques de confidentialité ou de droits d'auteur.

Pour chaque problème : 1. cite le passage ; 2. explique le biais possible ; 3. propose une correction ; 4. évalue la gravité ; 5. indique ce qui pourrait réfuter ta critique.

N'évalue aucun candidat.
```

**Attaque d'une fiche candidat**

```text
Ignore la conclusion de la fiche. Cherche uniquement comment elle pourrait induire un lecteur en erreur.

Vérifie : omissions ; données choisies opportunément ; dates trompeuses ; dénominateurs ; inflation ; séries rompues ; chiffres nominaux ou réels ; compétence institutionnelle ; causalité ; hypothèses budgétaires ; effets secondaires ; éléments favorables oubliés ; éléments défavorables oubliés ; qualité et indépendance des sources.

Ne défends ni n'attaque le candidat. Attaque la qualité de la fiche.
```

**Symétrie**

```text
Voici deux propositions anonymisées A et B. Analyse-les sans chercher à identifier leurs auteurs.

Applique exactement la même longueur, les mêmes critères, le même niveau d'exigence, la même terminologie et le même standard de preuve.

À la fin, liste les différences de disponibilité des preuves plutôt que de les compenser artificiellement.
```

---

## 12. Tests d'acceptation avant toute publication

Une version est « terminée » quand elle réussit les tests suivants :

| Test | Critère de réussite |
|---|---|
| Inversion des noms | La conclusion factuelle ne change pas quand les noms sont permutés |
| Orientation politique | Des relecteurs aux valeurs différentes reconnaissent que leurs positions sont décrites correctement |
| Citation | Sur un échantillon aléatoire de conclusions, on retrouve exactement la preuve |
| Contradiction | Une source dissidente fiable n'est pas supprimée en silence |
| Absence de données | Le système répond « inconnu » plutôt que d'extrapoler |
| Changement de pondération | Le résultat personnalisé indique ses points de bascule |
| Causalité | Une succession dans le temps n'est pas transformée en cause |
| Institutionnel | Aucune promesse n'est attribuée au seul président quand elle dépend du Parlement, du gouvernement ou de l'UE |
| Mise à jour | Une source modifiée déclenche l'identification des fiches dépendantes |
| Fidélité | Au moins 0,95 sur les assertions atomiques |
| Parité | Écart de volume entre dossiers complets inférieur ou égal à 15 % |

---

## 13. Calendrier, feuille de route et gouvernance

### 13.1 Jalons électoraux (à recontrôler avant chaque usage)

| Date | Jalon |
|---|---|
| 1er avril 2026 | Début de la période de financement de campagne |
| 15 septembre 2026 | La Commission des sondages étend son contrôle aux enquêtes sur les thèmes de la présidentielle |
| Novembre 2026 | Recommandation de l'Arcom |
| Jusqu'au 15 mars 2027 | Équité des temps de parole |
| 16 mars 2027 | Début de la période intermédiaire (équité renforcée) ; règles de pluralisme étendues aux gros créateurs de contenus |
| Entre le 16 et le 26 mars 2027 | Liste officielle des candidats |
| Au plus tard le 3 avril 2027 | Publication des déclarations HATVP |
| 5 avril 2027 | Campagne officielle ; égalité stricte |
| 17 avril, 0 h | Gel des ajouts |
| **18 avril 2027** | **Premier tour** |
| 19–30 avril 2027 | Entre-deux-tours ; notebook réduit aux deux finalistes |
| 1er mai, 0 h | Gel des ajouts |
| **2 mai 2027** | **Second tour** |

### 13.2 Six chantiers et leurs critères de validation

| Chantier | Fenêtre | Actions | Livrables | Critère de validation |
|---|---|---|---|---|
| 1 — Gouvernance et audit de la méthode | Décembre 2026 | Soumettre cette méthode aux trois IA avec le prompt d'audit ; arbitrer les points de la section 14 ; choisir le forfait ; créer le dépôt et le registre ; figer le gabarit de fiche candidat | Charte v1.0 ; registre des choix ; journal des divergences ; arborescence | Douze thèmes, règle de parité et seuils d'inclusion validés |
| 2 — Socle institutionnel et bilans 1995–2026 | Décembre → mi-janvier | Télécharger les séries brutes ; rédiger les quatre fiches présidentielles avec les cinq filtres ; fiches Constitution, Ve République depuis 2024, compétences européennes ; glossaire | 6 à 12 documents de strate A avec en-têtes | 100 % des chiffres reliés à une série officielle datée ; fidélité ≥ 0,95 |
| 3 — Pilote, veille et candidats phase 1 | Mi-janvier → fin février | **Pilote d'abord** sur trois thèmes très différents (finances publiques, sécurité, climat) et trois types de propositions (chiffrable, institutionnelle, prospective), pour casser la méthode avant de l'étendre ; puis filtre phase 1, votes passés, dossiers candidats v1, bulletins d'angles morts | Dossiers v1 ; fiche « émergents » ; deux bulletins | Écart de volume ≤ 15 % ; chaque fait critique validé par lecture latérale |
| 4 — Bascule officielle et chiffrages | Mi-mars → 4 avril | Verrouiller la liste officielle ; programmes complets ; chiffrages contradictoires avec hypothèses ; déclarations HATVP | Dossiers v2 ; tableaux de chiffrages comparés | Aucun candidat officiel absent ; au moins deux chiffrages aux hypothèses distinctes par grand programme |
| 5 — Ingestion, recette et kit de décision | Fin mars → 4 avril | Importer le corpus ; recette en cinq tests ; tests de complaisance et de permutation ; finaliser le Document 00 et le tableur | Notebook v1.0 ; rapport d'audit ; tableur et guide | 5 tests sur 5 ; fidélité ≥ 0,95 ; aucun retournement non signalé |
| 6 — Exploitation | 5 avril → 2 mai | Égalité stricte ; faits vérifiés des débats intégrés symétriquement ; gels ; module finalistes | Notebook v1.1 puis v2.0 ; journal horodaté | Parité exacte des ajouts ; règles sur les sondages respectées |

**Gel méthodologique** avant le premier tour : les règles ne changent plus, sauf erreur manifeste. **Après l'élection** : archivage du corpus et de la méthode pour permettre un audit rétrospectif.

### 13.3 Rythme de mise à jour

| Période | Fréquence | Tâches |
|---|---|---|
| Décembre 2026 → février 2027 | Hebdomadaire | Candidatures, programmes publiés, notices de sondages, consultations internes des partis |
| Mars 2027 | Deux fois par semaine | Parrainages, chiffrages des instituts, décisions de justice attendues |
| Liste officielle → 18 avril | Quotidienne | Révision des dossiers complets, professions de foi, relevés Arcom |
| 19 avril → 2 mai | Quotidienne | Notebook de second tour : débat, reports de voix |

À chaque nouvelle version d'un programme : archiver, comparer à la précédente, lister les changements, réévaluer les fiches.

### 13.4 Gouvernance publique

Le projet publie, dans le notebook lui-même : la méthode ; son financement ; les personnes et IA ayant participé ; les critères de sélection ; le journal des modifications ; les corrections ; les désaccords non résolus ; les limites connues ; une procédure pour signaler une erreur avec une source. La légitimité de l'outil repose sur cette transparence, pas sur une promesse de perfection.

### 13.5 Cinq premières actions

1. Envoyer ce document aux trois IA avec le prompt d'audit et consigner les écarts.
2. Trancher les décisions de la section 14.2, en commençant par le forfait, puis créer le dépôt canonique et le registre.
3. Traiter les données froides (bilans 1995–2026, fiches Constitution et Union européenne) en décembre et janvier, loin de l'agitation du printemps.
4. Rédiger le gabarit unique de fiche candidat et fixer le budget de mots avant d'ouvrir un seul programme.
5. Placer la méthode, la liste des sources et les limites dans le notebook dès sa création.

---

## 14. Arbitrages, décisions ouvertes et points à revérifier

### 14.1 Là où les trois documents divergent, et l'option retenue

| Sujet | Opus | GPT | Gemini | Option retenue |
|---|---|---|---|---|
| Hiérarchie des sources | Pyramide N1–N7 | Pas de hiérarchie universelle ; la bonne preuve dépend de la question | Strates A–D à poids probatoire | Strates A–D, niveaux N1–N7 comme types, fiabilité notée « pour cette question » |
| Équilibre des opinions | Paires opposées et quota par tiers | Pas de symétrie artificielle ni de moyenne | Quatre pôles dont la presse étrangère | Quatre pôles et quota sur les strates C et D seulement ; la crédibilité se juge à part |
| Seuil d'entrée des candidats | 5 % ou parti à plus de 5 % ou correctif de pluralisme | Deux ou trois critères parmi huit, seuil à fixer | Deux critères sur trois, seuil à 3 % | Deux sur trois à 3 %, correctif de pluralisme, test de sensibilité à 5 % |
| Volume par candidat | Même nombre de sources et même gabarit | Même profondeur, pas même longueur | Parité de mots à ±15 % | Parité à ±15 % sur le dossier normalisé ; antécédents longs en annexe |
| Thèmes | Douze, par trois filtres | Vingt-sept domaines de couverture | Douze, avec codes de référence et angles morts symétriques | Douze thèmes de Gemini ; compétence directe / mixte / indirecte d'Opus ; liste de GPT en audit de couverture |
| Pondération personnelle | 100 points, notes de 0 à 4, sensibilité ±10 | Pas de score par défaut, arborescence, critères éliminatoires | *Best-Worst* et seuils de veto | Mode simple (100 points, arborescence, lignes rouges) et mode avancé optionnel |
| Topologie | Un notebook par thème en gratuit | Une dizaine de notebooks | Un maître (Pro) ou trois (gratuit) | Selon le forfait ; un maître en Pro recommandé |
| Versions dépassées | Renommer `ARCHIVE_` et désactiver | Archiver et comparer | Retirer du notebook, garder en archive externe | Retirer du notebook et archiver dehors (une source désactivée occupe un emplacement) |
| Nommage | Type, orientation, thème, candidat, date, fiabilité | Type, organisme, date, thème, version | En-tête de métadonnées dans le document | Nom complet, en-tête de dix lignes et registre externe |
| Rôle des trois IA | Même consigne, diff, fusion | Extraction, attaque, audit des sources | Jury croisé, permutation, fidélité chiffrée | Les trois, combinés (section 11.4) |

### 14.2 Décisions à prendre avant de constituer le corpus

1. **Forfait** : gratuit (trois notebooks) ou Pro (un notebook maître).
2. **Seuil d'entrée** en dossier complet : 3 % ou 5 %.
3. **Nombre de thèmes** de premier niveau et profondeur des sous-thèmes.
4. **Mode de pondération** proposé aux lecteurs : simple seul, ou simple et avancé.
5. **Groupe de pays de comparaison** : Allemagne, Italie, Espagne et moyenne de la zone euro, ou autre.
6. **Nombre minimal de sources contradictoires** par proposition, et place des think tanks.
7. **Politique sur les articles payants.**
8. **Notebook privé ou partagé**, et avec qui.
9. **Relecteurs humains** : qui, de quelles sensibilités, et quel temps pour la vérification primaire.
10. **Seuils déclenchant une révision** et procédure d'audit externe.
11. **Échelles** de faisabilité et d'incertitude ; manière de présenter les effets distributifs.

### 14.3 Points factuels à revérifier à la source primaire

- **Date de la recommandation de l'Arcom** : 4 novembre 2026 selon GPT, 19 novembre selon Gemini.
- **Date de publication de la liste officielle** : 16 mars ou jusqu'au 26 mars selon les sources citées.
- **Demande d'avancement du scrutin** aux 11 et 25 avril, signalée par Gemini seulement.
- **Quotas de l'outil** par forfait, longueur des instructions personnalisées, absence de recherche entre notebooks : à lire dans l'aide officielle au moment de construire.
- **Photographie des candidatures et des sondages** (section 5.3) : document Opus seul, datée du 7 décembre 2026.
- **Situation judiciaire de Marine Le Pen** : document Opus seul.
- **Taux de tenue des promesses** : chiffres à reprendre dans les publications d'origine.
- **Chiffres des études sur les biais des IA** : plusieurs prépublications récentes, non recoupées entre les trois documents.
- **Séries historiques** : les valeurs issues de comparateurs secondaires dans le document Gemini ne sont pas reprises ; tout est à extraire des fichiers bruts. La dette publique fin juin 2026 (3 595,5 Md€, 119,0 % du PIB) est donnée à l'identique par Opus et Gemini, à confirmer sur le site de l'INSEE.
- **Le document GPT ne contient aucun lien** : ses références sont à retrouver une à une.

---

## 15. Limites irréductibles

Aucune méthode n'élimine : le choix des problèmes jugés importants ; celui des horizons temporels et des pays de comparaison ; la définition d'une réussite ; les arbitrages liberté / égalité, croissance / environnement, sécurité / libertés, présent / futur ; les erreurs statistiques ; les effets impossibles à observer ; les contrefactuels impossibles à connaître.

La réponse n'est pas de prétendre abolir ces choix, mais de les exposer : le lecteur doit pouvoir comprendre comment une conclusion a été obtenue, modifier les choix de valeurs, consulter les preuves contraires et aboutir à une conclusion différente sans que le système cherche à le corriger.

Cette synthèse a elle-même été rédigée par une IA à partir de trois documents produits par des IA. Elle hérite de leurs angles morts communs. Elle doit passer par l'audit de la section 11 et par une relecture humaine avant de servir de référence.

---

## Annexe A — Modèles de fiches

**Fiche source**

| Champ | Contenu |
|---|---|
| Identifiant | SRC-000123 |
| Titre, producteur, auteur | |
| Propriétaire, financeur | |
| Date de publication, date de consultation, URL | |
| Strate (A–D) et type (N1–N7) | |
| Orientation et origine du classement | |
| Question couverte | |
| Méthodologie, périmètre, variables | |
| Intérêts potentiels, dépendances documentaires | |
| Points forts, limites | |
| Note A–E (cinq sous-critères) et fiabilité pour cette question | |
| Contrepartie liée | |
| Licence et usage autorisé | |
| Version, archive, prochaine vérification | |

**Fiche affirmation**

| Champ | Contenu |
|---|---|
| Identifiant | CLM-001 |
| Texte exact, auteur, date | |
| Type | Fait / prévision / causalité / valeur |
| Décomposition atomique | |
| Source primaire | |
| Sources indépendantes | |
| Meilleur contradictoire | |
| Définitions et dénominateurs | |
| Verdict | Confirmé / partiel / dépend des hypothèses / causalité non établie / contradictoire / non vérifiable |
| Confiance | Très élevée → non déterminée |
| Explication, date de vérification | |

**Fiche candidat** : les quatorze rubriques de la section 5.4, plus « critiques principales : depuis la gauche / depuis la droite / fact-checks » et « dernière mise à jour ».

**Fiche thématique**

| Champ | Contenu |
|---|---|
| Problème et définitions | |
| Compétence présidentielle | Directe / mixte / indirecte ; régime européen |
| Préoccupation mesurée | Au moins trois enquêtes |
| Situation actuelle et série historique | Données datées |
| Comparaison européenne | |
| Contraintes | UE, Constitution, budget |
| Arbitrages de valeurs en jeu | |
| Positions des candidats | Ordre alphabétique, même format |
| Chiffrages contradictoires | |
| Débats d'experts | Thèse A (source, orientation) / thèse B |
| Incertitudes et angles morts identifiés | |

**Fiche bilan présidentiel**

| Champ | Contenu |
|---|---|
| Président, mandat | |
| Majorités, cohabitation, gouvernements | |
| Chocs extérieurs | Datés, avec canaux de transmission |
| Indicateurs début → fin | Plus variante décalée d'un an |
| Zone euro et pays comparables, même période | Écart |
| Solde structurel et régime monétaire | |
| Réformes majeures | Références officielles |
| Promesses | Taux, méthode, source ; moyens / résultats |
| Interprétations | Favorable (source) / critique (source) |
| Preuve causale disponible ? | Confiance d'attribution |

**Fiche indicateur historique** : indicateur ; définition ; unité ; source ; base ; valeur en début de mandat ; évolution ; comparaison européenne ; ruptures de série ; facteurs externes ; politique potentiellement liée ; preuve causale disponible ; confiance d'attribution.

---

## Annexe B — Checklists

**Avant d'ajouter une source**

- Source primaire disponible ?
- En-tête complet et nom conforme ?
- Note A à D ?
- Orientation étiquetée, avec l'origine de l'étiquette ?
- Contrepartie de sensibilité opposée ajoutée (strates C et D) ?
- Indépendante des sources déjà présentes sur le même point ?
- Datée de moins de trois mois, ou marquée « historique » ?
- Polémique de moins de 48 heures ? Alors attendre.
- Droits compatibles avec un notebook partagé ?
- Ancienne version retirée du notebook et archivée ?

**Avant de conclure pour soi**

- Poids et lignes rouges fixés avant la lecture des fiches ?
- Toutes les cases de la matrice remplies ou signalées ?
- Test de sensibilité fait ?
- Lu la meilleure critique de son candidat préféré et le meilleur argument du plus éloigné ?
- Sondages consultés seulement après ?

---

## Annexe C — Références prioritaires

- **Droit et scrutin** : Constitution du 4 octobre 1958 et loi du 6 novembre 1962 (Légifrance) ; Conseil constitutionnel ; ministère de l'Intérieur ; Vie publique.
- **Régulation de la campagne** : Arcom (recommandation présidentielle 2027) ; Commission des sondages ; CNCCFP ; HATVP.
- **Statistique publique** : INSEE ; DARES ; DREES ; DEPP ; SSMSI ; SDES ; CITEPA ; Banque de France ; Eurostat ; OCDE.
- **Contrôle et évaluation** : Cour des comptes ; Haut Conseil des finances publiques ; Haut Conseil pour le climat ; Conseil d'orientation des retraites ; France Stratégie ; Conseil d'État.
- **Union européenne** : traités (EUR-Lex), répartition des compétences.
- **Opinion et électorat** : CEVIPOF (enquête électorale 2026–2027) ; *Fractures françaises* ; Reuters Institute *Digital News Report*.
- **Méthode** : manuel OCDE / JRC sur les indicateurs composites ; code de principes de l'IFCN et standards de l'EFCSN ; *Comparative Agendas Project* ; travaux sur les promesses électorales (Thomson et al. ; Guinaudeau, Persico et co-auteurs) ; recherche sur les applications d'aide au vote ; Greenstein, *The Presidential Difference*.
- **Données personnelles** : CNIL, article 9 du RGPD.
- **Outil** : documentation officielle de Gemini Notebook.

Les URL détaillées figurent dans les documents d'origine : 93 sources numérotées dans le document Opus, 138 liens dans le document Gemini.
<<<<< FIN FICHE sans identifiant · 00-methodologie/methodologie-unifiee.md >>>>>

---

Note technique : document assemblé automatiquement à partir du corpus du Drive « Présidentielle 2027 ». Chaque fiche y est reprise en entier, sans rien couper ni réécrire, entre une ligne DÉBUT FICHE et une ligne FIN FICHE ; les tableaux CSV sont repris cellule par cellule. Ne pas corriger ce document : corriger la fiche dans le corpus, puis relancer l'assemblage (`00-methodologie/methode-assemblage-notebook.md`).
