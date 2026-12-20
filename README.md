# Présidentielle 2027 : base de faits

Cette base de documents sert à comprendre l'élection présidentielle française du **18 avril 2027** (1er tour) et du **2 mai 2027** (2nd tour).

Elle est **neutre et pluraliste**. Elle ne soutient aucun candidat et ne donne aucune consigne de vote. Chaque fait est accompagné de sa source et de sa date.

## Ce qu'on y trouve

Le dossier [`notebook/`](notebook/) contient 61 documents au format Markdown.

| Documents | Sujet |
|---|---|
| `NB-00` | Guide : de quoi parle la base, et comment la lire |
| `NB-03` | Glossaire et calendrier électoral |
| `NB-10` à `NB-12` | Socle : Constitution, règles de l'élection, références académiques |
| `NB-20` à `NB-26` | Bilans des présidences : Chirac, Sarkozy, Hollande, Macron (1995-2026) |
| `NB-30` à `NB-39` | Séries de chiffres 1995-2026 : économie, finances publiques, emploi, santé, retraites, sécurité, immigration, climat, logement, éducation, défense |
| `NB-40` à `NB-53` | Préoccupations des Français et 12 grands thèmes |
| `NB-60` à `NB-73` | Candidats : recensement, éligibilité, matrice candidats × thèmes, une fiche par candidat |
| `NB-80` à `NB-84` | Chiffrages des programmes, sondages, médias, think tanks |
| `NB-92`, `NB-94` | Lectures et points de vue de tiers, classés par orientation |
| `NB-A1` à `NB-A4` | **Annexes sur la méthode** : comment la base a été construite |

**Le fond d'abord.** Les documents `NB-03` à `NB-94` portent sur le fond : faits, chiffres, positions, propositions. Les annexes `NB-A1` à `NB-A4` expliquent seulement la méthode. Elles ne servent que si on pose une question sur la méthode ou la fiabilité d'une source.

## Comment s'en servir

**Avec un notebook** (Gemini Notebook, NotebookLM) : importer les 61 fichiers du dossier `notebook/`. Les instructions à coller dans le notebook sont dans l'annexe `NB-A2` (« Instructions personnalisées »).

**Avec une IA dans le dépôt** (Claude Code, Codex, Cursor, Copilot, Gemini…) : ouvrir ce dossier. Claude lit automatiquement [`.claude/CLAUDE.md`](.claude/CLAUDE.md) ; les autres IA lisent [`AGENTS.md`](AGENTS.md) (ou `GEMINI.md`), qui les renvoie aux mêmes règles et à la mémoire partagée [`.claude/MEMOIRE.md`](.claude/MEMOIRE.md).

**Sur le site** : le dossier [`site/`](site/) contient un site (Next.js) qui présente la base thème par thème : état des lieux, graphes interactifs, options en débat, propositions de chaque candidat, sources. Pour le voir sur son ordinateur : `cd site && npm install && npm run dev`. Il est en ligne sur https://election-2027.web.app (Firebase Hosting) ; il se republie tout seul à chaque envoi sur `main` (GitHub Actions), ou à la main avec `cd site && npm run deployer`. Deux pages aident à s'y retrouver : « Comparer » (qui est de quel côté sur chaque débat, qui a publié quoi, deux candidats face à face) et « Quiz » (le lecteur classe ses priorités et place des curseurs ; ses réponses restent dans son navigateur, et le résultat montre les positions et les arguments de chaque côté, sans conseil de vote). Les demandes envoyées depuis la page « Demandes » arrivent dans la base Firestore du projet Firebase et ne sont jamais publiées. Le site s'installe comme une application sur téléphone et ordinateur (« Ajouter à l'écran d'accueil »), et les pages déjà vues restent lisibles hors ligne.

**Données ouvertes** : toute la base en un seul fichier JSON, https://election-2027.web.app/api/donnees.json (thèmes, positions des candidats, séries chiffrées, sources), régénéré à chaque publication.

**Interroger la base avec une IA (MCP)** : le dossier [`mcp/`](mcp/) contient un serveur MCP (Cloudflare Workers, sans dépendance) qui lit ces données. Une IA (Claude, ChatGPT…) peut alors lister les thèmes, lire une fiche, comparer les candidats sur un thème, obtenir les séries chiffrées ou chercher dans les sources, toujours avec les identifiants `SRC-…`. Voir [`mcp/README.md`](mcp/README.md).

**À la main** : commencer par [`NB-00_Guide-du-notebook.md`](notebook/NB-00_Guide-du-notebook.md).

## D'où viennent ces documents

Ils sont produits à partir d'un corpus plus large, tenu dans un Google Drive privé : environ 330 fiches de sources, chacune vérifiée et datée. Les liens vers ce Drive ont été retirés des documents ; le contenu utile y est déjà recopié, et les sources publiques (sites officiels, articles, études) gardent leur lien.

## Mises à jour

La base est mise à jour environ une fois par mois jusqu'à l'élection. Chaque mise à jour remplace tous les documents du dossier `notebook/` par ceux du Drive.

- **Rien ne s'ajoute directement ici.** Une information nouvelle est d'abord vérifiée selon la méthodologie du projet, puis ajoutée au corpus du Drive. Les documents sont ensuite régénérés, contrôlés, et seulement alors recopiés ici.
- **La méthodologie s'applique toujours, en entier.** Elle est résumée dans les annexes `NB-A1` et `NB-A2`. La procédure détaillée est dans [`.claude/CLAUDE.md`](.claude/CLAUDE.md).
- Tu as repéré une erreur ou une information nouvelle ? Signale-la au propriétaire du dépôt avec la source et la date. Ne modifie pas les documents toi-même.
- Après chaque copie depuis le Drive : `python3 -I outils/nettoyer_pour_public.py` retire les informations privées, puis `python3 -I outils/verifier_notebook.py` doit afficher `erreurs : 0`.

Le fichier `.mcp.json` branche le serveur MCP Google Drive, pour que Claude puisse lire le Drive (méthodologie et nouveaux documents). Chacun se connecte avec son propre compte Google et ne voit que ce qui lui est partagé.

Dernière mise à jour : 14 décembre 2026.
