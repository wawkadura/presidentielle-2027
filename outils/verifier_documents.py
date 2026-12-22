#!/usr/bin/env python3
"""Contrôle du dossier documents/ avant tout commit.

Usage : python3 -I outils/verifier_documents.py [dossier]   (défaut : documents)

Vérifie :
  1. chaque document listé dans le guide 00 existe, et chaque fichier du
     dossier est listé dans le guide 00 (sauf le guide lui-même) ;
  2. chaque document commence par un titre « # » ;
  3. chaque fiche ouverte par « <<<<< DÉBUT FICHE … » est fermée par
     « <<<<< FIN FICHE … » avec le même identifiant et le même fichier du
     corpus, dans le même document ;
  4. aucune adresse e-mail ;
  5. aucun lien vers le Google Drive privé ni nom listé dans
     outils/noms-prives.txt (fichier local, exclu du dépôt) : si ce
     contrôle échoue, lancer d'abord outils/nettoyer_pour_public.py ;
  6. aucun nom de dossier de travail (`wk-…`) ni chemin d'ordinateur.
Sortie : une ligne de bilan ; code de retour 1 s'il y a la moindre erreur.
"""
import pathlib
import re
import sys

dossier = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "documents")
erreurs = []

fichiers = sorted(p.name for p in dossier.glob("*.md"))
guides = [f for f in fichiers if f.startswith("00_")]
if len(guides) != 1:
    erreurs.append(f"il faut exactement un guide 00, trouvé : {guides}")
else:
    guide = (dossier / guides[0]).read_text(encoding="utf-8")
    listes = set(re.findall(r"^\| `([0-9A][0-9]_[^`]+\.md)`", guide, re.M))
    for f in sorted(listes - set(fichiers)):
        erreurs.append(f"listé dans le guide 00 mais absent : {f}")
    for f in sorted(set(fichiers) - listes - set(guides)):
        erreurs.append(f"présent mais pas listé dans le guide 00 : {f}")

debut = re.compile(r"^<<<<< DÉBUT FICHE (.+?) · fichier du corpus : (\S+)", re.M)
fin = re.compile(r"^<<<<< FIN FICHE (.+?) · (\S+)", re.M)
liste = pathlib.Path(__file__).with_name("noms-prives.txt")
noms = [l.strip() for l in liste.read_text(encoding="utf-8").splitlines() if l.strip()] if liste.exists() else []
if not noms:
    print("ATTENTION : outils/noms-prives.txt absent ou vide, les noms ne sont pas contrôlés")
courriel = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[a-z]{2,}")
nb_fiches = 0

for f in fichiers:
    texte = (dossier / f).read_text(encoding="utf-8")
    if not texte.startswith("# "):
        erreurs.append(f"{f} : ne commence pas par un titre « # »")
    d, n = debut.findall(texte), fin.findall(texte)
    nb_fiches += len(d)
    if d != n:
        erreurs.append(f"{f} : marqueurs DÉBUT/FIN non appariés ({len(d)} début, {len(n)} fin)")
    if re.search(r"https://(?:drive|docs)\.google\.com/", texte):
        erreurs.append(f"{f} : lien Google Drive privé (lancer outils/nettoyer_pour_public.py)")
    for nom in noms:
        if re.search(r"\b" + re.escape(nom) + r"\b", texte):
            erreurs.append(f"{f} : nom privé trouvé (lancer outils/nettoyer_pour_public.py)")
    m = re.search(r"\bwk-[a-z]\S*|/Users/[A-Za-z]\S*|(?<![\w.])/home/[a-z]\S*", texte)
    if m:
        erreurs.append(f"{f} : dossier de travail ou chemin d'ordinateur ({m.group(0)[:60]})")
    m = courriel.search(texte)
    if m:
        erreurs.append(f"{f} : adresse e-mail trouvée ({m.group(0)})")

for e in erreurs:
    print("ERREUR", e)
print(f"{len(fichiers)} documents ; {nb_fiches} fiches ; erreurs : {len(erreurs)}")
sys.exit(1 if erreurs else 0)
