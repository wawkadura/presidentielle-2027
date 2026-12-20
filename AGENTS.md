# Instructions pour toutes les IA

Ce fichier est lu par les assistants de code et les agents IA : Codex, Cursor, GitHub Copilot, Gemini, Claude et les autres. Il donne à chacun **le même contexte et la même mémoire** que Claude dans ce dépôt.

## À lire avant tout travail, dans cet ordre

1. [`.claude/CLAUDE.md`](.claude/CLAUDE.md) : le but du dépôt, la règle « le fond d'abord », où chercher chaque sujet, les règles de réponse, la méthodologie et la procédure de mise à jour. **Ces règles s'appliquent à toi exactement comme à Claude**, même si le fichier dit « Claude ».
2. [`.claude/MEMOIRE.md`](.claude/MEMOIRE.md) : la mémoire partagée du projet, c'est-à-dire les leçons déjà apprises.
3. [`notebook/NB-00_Guide-du-notebook.md`](notebook/NB-00_Guide-du-notebook.md) : le plan de la base.

Si ton outil ne suit pas les liens tout seul, ouvre ces trois fichiers toi-même avant de répondre ou de modifier quoi que ce soit.

## La mémoire

- Ta mémoire propre (celle de ton outil) n'est pas partagée avec les autres IA. **Toute leçon durable va dans `.claude/MEMOIRE.md`**, en suivant les règles écrites en haut de ce fichier.
- Le dépôt peut être public : n'écris jamais d'information privée, ni dans la mémoire ni ailleurs.

## L'accès au Google Drive (MCP)

Les documents de `notebook/` sont copiés depuis le Google Drive du projet, qui contient aussi la méthodologie complète. Pour le lire, branche le serveur MCP Google Drive :

- adresse : `https://drivemcp.googleapis.com/mcp/v1` (serveur HTTP) ;
- connexion avec ton propre compte Google : tu ne vois que ce que le responsable t'a partagé ;
- **lecture seule** depuis ce dépôt : ne crée, ne déplace, ne renomme et ne supprime rien sur le Drive.

Où le déclarer selon l'outil :

| Outil | Fichier |
|---|---|
| Claude Code | `.mcp.json` (déjà présent) |
| Gemini CLI | `.gemini/settings.json` (déjà présent) |
| Cursor | `.cursor/mcp.json`, même contenu que `.mcp.json` |
| Codex | `~/.codex/config.toml` : section `[mcp_servers.google-drive]` avec `url = "https://drivemcp.googleapis.com/mcp/v1"` |
| Autres | la configuration MCP de l'outil, avec l'adresse ci-dessus |

Sans accès au Drive, tu peux quand même répondre aux questions à partir de `notebook/`. En revanche, tu ne peux pas renouveler les documents.

## Rappels essentiels

- **Le fond d'abord** : réponds sur les faits, chiffres, positions et bilans. Les annexes `NB-A1` à `NB-A4` (méthode) ne servent que pour une question de méthode.
- **Neutralité** : aucun candidat recommandé, même traitement pour tous, ordre alphabétique pour les comparaisons, sources et dates citées.
- **Jamais de modification à la main dans `notebook/`** : les corrections et les informations nouvelles passent par le corpus du Drive et sa méthodologie.
- **Pas de commit ni de push sans l'accord explicite du responsable.**
