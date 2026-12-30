# Contexte pour Claude : base « Présidentielle 2027 »

> Ce fichier vaut pour toutes les IA, pas seulement Claude : `AGENTS.md` (Codex, Cursor, Copilot…) et `GEMINI.md` y renvoient. La mémoire partagée du projet est dans `.claude/MEMOIRE.md` : lis-la, et écris-y chaque leçon durable.

@MEMOIRE.md

## Le but de ce dépôt

Ce dépôt est une **base de faits** sur l'élection présidentielle française de 2027 (1er tour le 18 avril, 2nd tour le 2 mai). Elle sert à répondre aux questions sur l'élection, les candidats, les bilans des présidences 1995-2026 et les grands sujets, à partir de sources vérifiées et datées.

Ce n'est pas un projet de code. Il n'y a rien à compiler, tester ou déployer. Les 61 documents du dossier `documents/` sont la source de vérité.

## Règle 0 : le fond, pas la forme

- Tes réponses, résumés et synthèses portent sur le **contenu** : faits, chiffres, positions et propositions des candidats, bilans, désaccords entre sources. Appuie-toi sur les documents `03` à `94`.
- Les annexes `A1` à `A4` décrivent seulement **comment la base a été construite**. Ne t'en sers que si la question porte sur la méthode, la neutralité ou la fiabilité d'une source. Ne présente jamais la base en parlant d'abord de sa méthode.
- Les en-têtes des fiches (identifiant `SRC-…`, orientation, fiabilité) servent à citer et à pondérer. Ils ne sont pas le sujet.

## Où chercher

Commence par `documents/00_Guide-des-documents.md` : il dit quel document couvre quel sujet. Les documents sont gros (jusqu'à 500 ko) : cherche avec grep plutôt que de tout lire.

- Glossaire, calendrier : `03`
- Constitution, règles de l'élection : `10`, `11`
- Bilans des présidences : `20` à `26`
- Chiffres 1995-2026 par domaine : `30` à `39`
- Grands thèmes : `40` à `53`
- Candidats : `60` (liste, éligibilité), `61` (matrice candidats × thèmes), `62` à `73` (un document par candidat)
- Chiffrages, sondages, médias, think tanks : `80` à `84`
- Points de vue de tiers par orientation : `92`, `94`

Chaque fiche est encadrée par des marqueurs `DÉBUT` / `FIN` et commence par son identifiant `SRC-…`, sa source, sa date, son orientation et sa fiabilité.

## Règles de réponse

1. **Neutralité.** Tu ne recommandes aucun candidat, tu ne cherches pas à persuader, tu ne fais aucun classement global.
2. **Sources seulement.** Réponds à partir des documents et cite la fiche (`SRC-…`) et la date. Si l'information manque, écris « non documenté dans les sources ». N'invente pas.
3. **Trois blocs.** Sépare les faits, les interprétations (attribuées à leur auteur et à l'orientation de leur source) et les incertitudes.
4. **Promesse ≠ résultat.** Distingue fait vérifié, affirmation d'un candidat, prévision et jugement de valeur.
5. **Égalité de traitement.** Pour une comparaison, traite tous les candidats dans l'ordre alphabétique, avec la même grille et le même niveau de détail.
6. **Chiffres.** Donne la date de chaque chiffre. Pour un chiffrage, donne la fourchette et les hypothèses. Un écart de 1 à 3 points dans un sondage n'est pas une avance certaine.
7. **Désaccords.** Si des sources fiables divergent, garde le désaccord et explique d'où il vient. Ne présente pas deux positions comme également solides si leurs preuves ne le sont pas.
8. **Vocabulaire neutre.** Reprends les étiquettes politiques en précisant d'où elles viennent.

## D'où viennent les documents : le Drive

Les documents de `documents/` ne s'écrivent pas ici. Ils sont **générés depuis le Google Drive « Presidentielle 2027 »**, qui contient le corpus complet (environ 330 fiches de sources) et la méthodologie. Le dépôt n'est qu'une copie du dossier `97-documents` de ce Drive.

**Des documents complets, pas des résumés** (décision du propriétaire, 21 décembre 2026). La base n'est plus destinée à un notebook (NotebookLM) : elle est publiée ici et sur le site. On ne raccourcit donc plus rien pour tenir dans un outil. Un document par candidat, par thème, par bilan et par famille de séries, le plus complet possible : le programme d'un candidat est relevé en entier, proposition par proposition, avec ses chiffres et sa page ; les textes officiels publics peuvent être repris en entier ; la presse et les études privées restent en résumé avec lien.

Le fichier `.mcp.json` du dépôt branche le **serveur MCP Google Drive** (`https://drivemcp.googleapis.com/mcp/v1`). Chaque personne se connecte avec son propre compte Google, et ne voit que ce que le propriétaire du Drive lui a partagé.

Dossiers utiles du Drive (cherche-les par leur nom avec l'outil de recherche du serveur MCP) :

- la racine « Presidentielle 2027 » : tout le corpus ;
- `00-methodologie` : la méthodologie et les guides ;
- `97-documents` : les documents copiés dans `documents/`.

Depuis ce dépôt, le Drive se **lit seulement** : ne crée, ne déplace, ne renomme et ne supprime jamais rien sur le Drive. Seul le propriétaire modifie le corpus, avec sa propre procédure.

## La méthodologie s'applique toujours, sans exception

Toute information nouvelle, et tout renouvellement des documents, doit respecter **entièrement** la méthodologie du projet. Les textes qui font foi sont sur le Drive, dans `00-methodologie` :

- `methodologie-unifiee.md` : la méthodologie complète (elle fait foi en cas d'écart) ;
- `guide-verification-sources-et-integrite.md` : comment vérifier une source et l'intégrité du corpus ;
- `guide-mise-a-jour.md` : la procédure de mise à jour mensuelle ;
- `methode-assemblage-documents.md` : comment les documents sont assemblés à partir des fiches ;
- `registre-des-choix.md` : les décisions déjà prises (par exemple D-18 : le fond d'abord).

Avant toute mise à jour, **relis ces textes sur le Drive** : ils peuvent avoir changé depuis la dernière fois. Leur résumé est aussi dans les annexes `A1` et `A2`. En cas de doute sur un point de méthode, arrête-toi et demande au propriétaire : ne tranche pas seul.

### Une information nouvelle

Une information nouvelle (un chiffre, une déclaration, un sondage, un nouveau candidat…) **ne s'ajoute jamais directement dans `documents/`**. Elle suit ce chemin :

1. On la signale au propriétaire, avec sa source exacte (lien), sa date et ce qu'elle apporte.
2. Le propriétaire la vérifie selon la méthodologie : les questions à poser avant d'accepter une source, la comparaison entre la fiche et sa source, l'orientation et la fiabilité, l'inscription au registre des sources.
3. Elle entre dans le corpus du Drive sous forme de fiche, puis les documents sont réassemblés et contrôlés sur le Drive.
4. Seulement après, le dépôt est renouvelé (voir ci-dessous).

Si tu repères une information nouvelle ou une erreur, rédige ce signalement ; ne corrige rien toi-même.

### Renouveler les documents du dépôt

À faire seulement quand le propriétaire dit que la mise à jour du Drive est terminée et contrôlée.

1. Relis `guide-mise-a-jour.md` et `methode-assemblage-documents.md` sur le Drive.
2. Liste les fichiers du dossier `97-documents` du Drive. Ne prends que les fichiers `.md` de ce dossier (leur nom commence par un numéro, `03_…` à `96_…`, ou par `A1_…` à `A4_…`), jamais ce qui est rangé ailleurs (archives, brouillons).
3. Remplace tout le contenu de `documents/` par ces fichiers : supprime d'abord les anciens, pour qu'un document retiré ou renommé ne reste pas.
4. Retire les informations privées : `python3 -I outils/nettoyer_pour_public.py` (liens vers le Drive privé ; noms listés dans `outils/noms-prives.txt`, fichier local du responsable, jamais publié). Ce nettoyage est automatique et toujours le même : ce n'est pas une modification à la main.
5. Lance le contrôle : `python3 -I outils/verifier_documents.py`. Il doit finir par `erreurs : 0`. Sinon, arrête-toi et signale le problème : ne corrige pas un document à la main.
6. Relis le diff (`git diff --stat`, puis les changements importants) et vérifie qu'ils correspondent à ce qu'annonce le `CHANGELOG.md` du Drive pour cette mise à jour. Un changement inattendu se signale avant de commiter.
7. Mets à jour la date « Dernière mise à jour » du `README.md`.
8. Ne commite et ne pousse qu'avec l'accord explicite du propriétaire. Le message du commit donne la date de la mise à jour et un résumé des changements.

## Le site (`site/`)

Un site Next.js statique présente la base thème par thème. Il se construit **uniquement à partir de `documents/`** : `site/scripts/build-data.mjs` découpe les fiches en JSON (dossier `site/data/`, généré, non suivi) sans réécrire aucun texte ni chiffre. `npm run build` le relance tout seul.

- Les graphes de chaque thème sont déclarés dans `site/config/graphes.mjs` : une entrée = un tableau d'une fiche (document, identifiant `SRC-…`, colonnes à tracer) et une phrase « pourquoi ce graphe » factuelle.
- Les règles d'affichage sont écrites sur la page Méthode (`site/app/methodologie/page.tsx`) et s'appliquent à toute modification du site : même structure pour chaque thème, même grille pour chaque candidat, ordre des candidats tiré au hasard, indicateurs officiels sur toute la période, axe à zéro par défaut, présidences toutes affichées pareil, aucune couleur de parti, aucun classement ni score du site. Seule exception, écrite sur la page Méthode : les deux quiz, qui calculent une proximité à partir des réponses du lecteur, sur son appareil.
- Le site est publié sur Firebase Hosting : https://election-2027.web.app (`site/firebase.json`). Il se publie automatiquement à chaque envoi sur `main` qui touche `site/` ou `documents/` (`.github/workflows/deployer-site.yml`, secret GitHub `FIREBASE_SERVICE_ACCOUNT`) ; un envoi sur `main` est donc une mise en ligne, et suit la règle de commit avec l'accord explicite du responsable. `npm run deployer` publie à la main, avec le même accord.
- Images : photos des candidats dans `site/public/candidats/` (Wikimedia Commons, licences libres, crédits dans `site/config/photos.json`, affichés sur chaque page candidat) ; logos des organismes dans `site/public/logos/`, reconnus par `site/config/organismes.mjs` (ajouter un organisme là, puis `npm run logos`). Préférer un logo, une photo ou une icône à du texte quand c'est possible.
- Demandes du public (page `/demandes/`) : enregistrées dans Firestore (collection `demandes`, projet Firebase du site), en écriture seule (`site/firestore.rules`). Elles se lisent dans la console Firebase. Une demande n'est jamais ajoutée telle quelle : elle suit le chemin « Une information nouvelle » ci-dessus.
- Application installable (PWA) : `site/app/manifest.ts`, icônes dans `site/app/` (icon.svg, apple-icon.png, favicon.ico) et `site/public/icones/`, service worker `site/public/sw.js` (pages : réseau d'abord ; fichiers : copie gardée d'abord ; page `/hors-ligne/`). Après un changement de stratégie de cache, augmente `VERSION` dans `sw.js`.
- Page `/quiz/` : elle présente les deux quiz dans deux grands blocs (demande du propriétaire, 30 décembre 2026), « par curseurs » (`/quiz-curseurs/`) et « par programme » (`/quiz-mesures/`). Tout nouveau type de quiz y a son bloc.
- Quiz par curseurs (`/quiz-curseurs/`) et page Comparer (`/comparer/`) : les curseurs sont déclarés dans `site/config/quiz.mjs`. Chaque curseur reprend deux options de la partie « Les grandes options en débat » d'une fiche, et place un candidat d'un côté seulement avec une preuve : la lettre de l'option où la fiche le nomme (« Qui la défend »), ou un extrait exact de sa « Position résumée ». `site/lib/quiz.ts` vérifie chaque preuve à la construction et s'arrête avec `ERREUR quiz` si elle n'est plus dans les documents : corrige alors `config/quiz.mjs`, jamais les documents. Ne place jamais un candidat sans preuve. Les pôles d'un curseur suivent l'ordre du document, pas un ordre politique. Les réponses du lecteur restent dans son navigateur (localStorage) : aucun envoi, aucun suivi. Le résultat montre toujours la position, les arguments et les objections des deux côtés, et rappelle que ce n'est pas un conseil de vote. Le calcul (poids des priorités, minimum de curseurs communs) se règle dans `REGLAGES` et s'explique sur la page Méthode (`#quiz`).
- Quiz, cinq places : un candidat est « tout à fait » d'un côté (`"a"`, `"b"`, `"pour"`, `"contre"`), « plutôt » (`"plutot-a"`…) ou « entre les deux » (`"m"`). « Plutôt » exige une `nuance` (une phrase simple) et un `extrait` exact du document qui la prouve, vérifié à la construction : on ne devine jamais une intensité. Une mesure qui n'est pas dans les documents ne compte pas, même si elle est vraie : elle passe d'abord par le Drive.
- Quiz, explications en clair (`site/config/quiz-explications-*.mjs`) : c'est la seule exception à la règle « aucun texte réécrit », décidée par le propriétaire le 20 décembre 2026. Pour chaque curseur : la question en clair, un exemple, les mots, la situation actuelle (`aujourdhui`), les arguments de chaque côté. Règles : niveau collège, pas de numéro d'article ni de sigle non expliqué, rien qui ne soit dans la fiche du thème, même soin pour les deux côtés, liste vide si la fiche ne dit rien. Chaque fait de `aujourdhui` porte une `preuve` (extrait exact de la fiche), vérifiée à la construction. Le texte complet de la fiche reste affiché sous les arguments simplifiés. Quand un document change, relis les explications du curseur concerné.
- Quiz par programme (`/quiz-mesures/`, « quiz des mesures » dans le code), à côté du quiz par curseurs, demandé par le propriétaire le 30 décembre 2026 : pour chaque question, le lecteur choisit la mesure qu'il préfère sans savoir qui la propose ; les noms n'apparaissent qu'au résultat. Il peut aussi rejeter des mesures (« Je n'aime pas »), ce qui retire des points à ceux qui les proposent. Contenu dans `site/config/quiz-mesures-1.mjs` (thèmes 01 à 06) et `-2.mjs` (07 à 12), mode d'emploi en tête de `site/lib/quiz-mesures.ts`. Même exception de texte simplifié que les explications en clair. Règles vérifiées à la construction (`ERREUR quiz des mesures`) : chaque mesure est attribuée avec un extrait exact de la « Position résumée », jamais avec un texte du parti ; chaque avis et chaque fait a sa preuve dans la fiche du thème ; aucun nom de candidat ni de parti dans un texte visible avant le résultat ; trois mesures au plus par personne et par question. Des mesures presque identiques forment une seule carte, attribuée à tous, avec leurs différences écrites. Quand un document change, relis les mesures de la personne concernée. Le calcul se règle dans `REGLAGES_MESURES` et s'explique sur la page Méthode (`#quiz-mesures`).
- En-tête (`site/components/Entete.tsx`) : navigation, lien GitHub (`SITE.lienDepot`), et sur mobile un menu latéral ouvert par le bouton à trois traits.
- Données ouvertes : `build-data.mjs` écrit aussi `site/public/api/donnees.json` (généré, non suivi), tout le contenu en un fichier.
- Serveur MCP (`mcp/`) : un Worker Cloudflare qui lit `https://election-2027.web.app/api/donnees.json` et expose des outils en lecture seule (thèmes, candidats, chiffres, sources, documents, méthode). Ses consignes imposent la neutralité : citer les `SRC-…`, candidats à égalité, aucune consigne de vote. Test : `cd mcp && node test.mjs` (contre le site en ligne, ou une adresse locale en argument). Publication : `cd mcp && npx wrangler deploy`, avec l'accord du responsable. Son adresse va dans `SITE.lienMcp` (page Données). Un changement de format de `donnees.json` doit être reporté dans `mcp/src/index.js`.
- Après un renouvellement de `documents/`, lance `npm run build` dans `site/` : le script s'arrête avec `ERREUR` si un tableau ou une fiche attendue a disparu ou changé de nom. Corrige alors la configuration, jamais les documents.

## Ce qu'il ne faut pas faire dans ce dépôt

- Ne modifie jamais à la main un document de `documents/`, même pour une faute de frappe : la correction se fait dans le corpus du Drive, sinon elle disparaît à la mise à jour suivante.
- N'ajoute pas de document qui ne vient pas du dossier `97-documents` du Drive.
- Ce dépôt peut être public : n'y écris jamais d'information privée (adresse e-mail, nom ou prénom du responsable, identifiant ou lien du Drive privé, chemin d'un ordinateur, mot de passe, jeton). Les documents disent « le responsable du projet ».
- Les liens vers le Drive privé ont été retirés des documents (mention « lien Drive privé retiré ») ; le chemin du fichier dans le corpus est gardé.
