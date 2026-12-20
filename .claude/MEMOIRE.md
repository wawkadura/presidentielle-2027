# Mémoire partagée du projet

Cette mémoire est commune à **toutes les IA** qui travaillent dans ce dépôt : Claude, Codex, Gemini, Cursor, Copilot, etc. Elle remplace la mémoire propre à chaque outil, qui reste sur l'ordinateur de chacun et que les autres ne voient pas.

## Comment l'utiliser

- **Lis-la en entier** avant de travailler dans le dépôt.
- **Écris-y chaque leçon durable** : une correction du responsable, une erreur à ne pas refaire, une décision qui change la façon de travailler. Ne la garde pas seulement dans la mémoire de ton outil.
- Une ligne par leçon, datée, en commençant par la règle, puis la raison en quelques mots.
- Avant d'ajouter une ligne, cherche si une ligne proche existe déjà : complète-la plutôt que d'en créer une deuxième.
- Le dépôt peut être public : **jamais d'information privée** ici (adresse e-mail, nom, lien ou identifiant du Drive privé, mot de passe, jeton).
- Une modification de cette mémoire se commite comme le reste : avec l'accord du responsable.

## Leçons

- 2026-12-14 — **Le fond d'abord, la méthode seulement sur demande** (choix D-18). Réponses, résumés et productions portent sur les faits, chiffres, positions et bilans, pas sur la façon dont la base a été construite. Raison : au premier essai dans un notebook (outil abandonné depuis), les réponses parlaient surtout de la méthode.
- 2026-12-14 — **Ne jamais modifier à la main un document de `documents/`.** Ils sont générés depuis le Drive et remplacés à chaque mise à jour ; une correction se fait dans le corpus du Drive.
- 2026-12-14 — **Le dépôt peut devenir public.** Après chaque copie depuis le Drive, lancer `outils/nettoyer_pour_public.py` puis `outils/verifier_documents.py` (0 erreur) : ils retirent et contrôlent les liens vers le Drive privé et les noms privés.
- 2026-12-14 — **La méthodologie s'applique toujours, en entier.** Toute information nouvelle est vérifiée selon la méthodologie et entre d'abord dans le corpus du Drive ; jamais directement dans le dépôt. En cas de doute, demander au responsable.
- 2026-12-21 — **Plus de notebook : des documents complets.** Le propriétaire a abandonné NotebookLM. Le dossier `notebook/` devient `documents/`, les fichiers perdent le préfixe `NB-` (`72_Candidat-…`, `A1_Annexe-…`), le contrôle s'appelle `outils/verifier_documents.py`. Sur le Drive : dossier `97-documents`, script `assembler_documents.py`. Règle nouvelle : ne plus résumer pour tenir dans un outil ; relever les programmes en entier, à la source. Raison : les résumés d'une à trois lignes par thème faisaient perdre des positions (exemple : Villepin sur le déficit).
