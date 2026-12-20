# Serveur MCP « Présidentielle 2027 »

Permet à une IA (Claude, ChatGPT, Mistral, Cursor…) d'interroger la base de faits du site https://election-2027.web.app : fiches thématiques, positions des candidats, séries chiffrées, sources, documents, méthode.

- **Lecture seule**, sans compte ni clé, sans donnée personnelle.
- **Aucune copie des données** : le serveur lit `https://election-2027.web.app/api/donnees.json`, régénéré à chaque publication du site. Il est donc à jour dès que le site l'est.
- **Neutre par construction** : ses consignes demandent à l'IA de citer les identifiants `SRC-…`, de présenter les candidats à égalité et de ne donner aucune consigne de vote.

## Outils

| Outil | Ce qu'il renvoie |
|---|---|
| `lister_themes` | Les 12 thèmes, leurs parties et leurs graphes |
| `lire_theme` | La fiche d'un thème, entière ou une partie (`partie: "options"`) |
| `lister_candidats` | Les candidats suivis et leur parti |
| `positions_candidat` | Les positions d'un candidat, thème par thème, ou sa fiche complète |
| `comparer_candidats` | Tous les candidats (ou quelques-uns) sur un thème, même grille |
| `chiffres` | Les séries officielles d'un thème, année par année, avec source et précautions |
| `chercher` | Recherche plein texte dans toute la base |
| `chercher_sources` / `source` | Les 244 sources, par mot, type, strate ; le détail d'une source |
| `lire_document` | L'un des 61 documents de la base (par pages s'il est long) |
| `methode` | La méthode du projet |

## Se connecter

Adresse : `https://election-2027-mcp.election-2027-mcp.workers.dev/mcp`.

- **Claude** : Paramètres › Connecteurs › Ajouter un connecteur personnalisé.
- **ChatGPT** : Paramètres › Applications et connecteurs › mode développeur › Créer.
- **Claude Code** : `claude mcp add --transport http presidentielle-2027 <adresse>`.

## Développer

```bash
node test.mjs                         # appelle chaque outil contre le site en ligne
node test.mjs http://localhost:4327   # ou contre le site construit en local (site/out)
npx wrangler dev                      # serveur local sur http://localhost:8787/mcp
npx wrangler deploy                   # publication (compte Cloudflare du projet)
```

Le transport est « Streamable HTTP » sans état (réponses JSON, pas de flux SSE), écrit à la main en un seul fichier, `src/index.js`, sans dépendance. L'offre gratuite de Cloudflare Workers suffit (100 000 requêtes par jour).
