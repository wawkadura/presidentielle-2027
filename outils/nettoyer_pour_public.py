#!/usr/bin/env python3
"""Retire les informations privées des documents copiés depuis le Drive.

Usage : python3 -I outils/nettoyer_pour_public.py [dossier]   (défaut : documents)

À lancer juste après avoir copié les documents du Drive, avant le contrôle.
Le script modifie les fichiers sur place, toujours de la même façon :
  1. les liens vers le Google Drive privé du projet (drive.google.com,
     docs.google.com) sont retirés ; le texte du lien et le chemin du fichier
     dans le corpus sont gardés ;
  2. les noms listés dans outils/noms-prives.txt (un par ligne ; fichier
     local, exclu du dépôt) sont remplacés par « le responsable du projet »,
     y compris en minuscules dans un nom de fichier (« le-responsable ») ;
  3. les noms de dossiers de travail (`wk-…`), qui n'existent que sur
     l'ordinateur du projet, deviennent « un dossier de travail non publié ».
Il ne touche à rien d'autre : faits, chiffres, sources publiques et dates
restent identiques. Sortie : le nombre de remplacements par catégorie.
"""
import pathlib
import re
import sys

dossier = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "documents")

URL = r"https://(?:drive|docs)\.google\.com/[^\s)\]>|;,]*"
lien_md = re.compile(r"\[([^\]]*)\]\(" + URL + r"\)")   # [texte](lien) -> texte
sep_url = re.compile(r"\s*·\s*" + URL)                 # « · lien » dans les marqueurs
url_seule = re.compile(r"<?" + URL + r">?")            # lien nu

travail = re.compile(r"`[^`\n]*\bwk-[a-z][^`\n]*`")     # `wk-xxx/…` entre accents graves

LISTE = pathlib.Path(__file__).with_name("noms-prives.txt")
NOMS = [l.strip() for l in LISTE.read_text(encoding="utf-8").splitlines() if l.strip()] if LISTE.exists() else []
if not NOMS:
    print("ATTENTION : outils/noms-prives.txt absent ou vide, les noms ne sont pas retirés")


def sans_prenom(texte):
    n = 0
    for nom in NOMS:
        texte, k = un_nom(texte, nom)
        n += k
    return texte, n


def un_nom(texte, PRENOM):
    PRENOM = re.escape(PRENOM)
    debut_phrase = re.compile(r"(^|[.!?]\s+|\*\*|^\s*[-*|]\s*|\|\s*)" + PRENOM, re.M)
    n = len(re.findall(r"\b" + PRENOM + r"\b", texte))
    texte = re.sub(r"\bde " + PRENOM + r"\b", "du responsable du projet", texte)
    texte = re.sub(r"\bà " + PRENOM + r"\b", "au responsable du projet", texte)
    texte = re.sub(r"\bpar " + PRENOM + r"\b", "par le responsable du projet", texte)
    texte = debut_phrase.sub(lambda m: m.group(1) + "Le responsable du projet", texte)
    texte = re.sub(r"\b" + PRENOM + r"\b", "le responsable du projet", texte)
    # le nom écrit en minuscules dans un nom de fichier (« a-recuperer-par-xxx.md »)
    texte, k = re.subn(r"(?<=[-_])" + PRENOM.lower() + r"(?![a-z])", "le-responsable", texte)
    return texte, n + k


total = {"liens Drive": 0, "prénom": 0, "dossiers de travail": 0}
for p in sorted(dossier.glob("*.md")):
    texte = p.read_text(encoding="utf-8")
    avant = texte
    texte, a = lien_md.subn(r"\1", texte)
    texte, b = sep_url.subn("", texte)
    texte, c = url_seule.subn("(lien Drive privé retiré)", texte)
    texte, d = sans_prenom(texte)
    texte, w = travail.subn("un dossier de travail non publié", texte)
    texte = texte.replace("le dossier de travail local un dossier de travail", "un dossier de travail")
    texte = re.sub(r"(copie (?:de lecture )?locale) un dossier de travail", r"\1 dans un dossier de travail", texte)
    total["liens Drive"] += a + b + c
    total["prénom"] += d
    total["dossiers de travail"] += w
    if texte != avant:
        p.write_text(texte, encoding="utf-8")

print(" ; ".join(f"{k} : {v}" for k, v in total.items()))
