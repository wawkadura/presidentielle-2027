// Prépare les données du site à partir des documents de ../documents.
// Rien n'est réécrit : les textes et les chiffres sont repris tels quels des
// fiches ; ce script ne fait que les découper et les ranger en JSON.
// Usage : node scripts/build-data.mjs   (lancé tout seul avant dev et build)
import fs from "node:fs";
import path from "node:path";
import { GRAPHES } from "../config/graphes.mjs";
import { ORGANISMES } from "../config/organismes.mjs";

// Logos disponibles (téléchargés par `npm run logos`).
const LOGOS = new Set(fs.existsSync(new URL("../public/logos/", import.meta.url)) ? fs.readdirSync(new URL("../public/logos/", import.meta.url)).map((f) => f.replace(/\.png$/, "")) : []);
const RACINE = path.resolve(import.meta.dirname, "..");
const DOCS = path.resolve(RACINE, "../documents");
const SORTIE = path.join(RACINE, "data");
fs.mkdirSync(SORTIE, { recursive: true });

const fichiers = fs.readdirSync(DOCS).filter((f) => f.endsWith(".md"));
const lire = (f) => fs.readFileSync(path.join(DOCS, f), "utf8");
const doc = (prefixe) => {
  const f = fichiers.find((x) => x.startsWith(prefixe + "_"));
  if (!f) throw new Error(`document ${prefixe} introuvable dans documents/`);
  return f;
};
const erreurs = [];

// --- Fiches : le texte entre les marqueurs DÉBUT FICHE et FIN FICHE --------
function fiches(texte) {
  const res = [];
  let cur = null;
  for (const ligne of texte.split("\n")) {
    const d = ligne.match(/^<<<<< DÉBUT FICHE (.+?) · fichier du corpus : (\S+)/);
    if (d) { cur = { id: d[1], chemin: d[2], lignes: [] }; continue; }
    if (ligne.startsWith("<<<<< FIN FICHE")) {
      if (cur) res.push(separerEntete(cur));
      cur = null; continue;
    }
    if (cur) cur.lignes.push(ligne);
  }
  return res;
}

// En-tête YAML simple (clé: valeur) en haut de la fiche.
function separerEntete({ id, chemin, lignes }) {
  const meta = {};
  let corps = lignes.join("\n").trim();
  if (corps.startsWith("---\n")) {
    const fin = corps.indexOf("\n---", 4);
    if (fin > 0) {
      for (const l of corps.slice(4, fin).split("\n")) {
        const m = l.match(/^([\w_]+):\s*(.*)$/);
        if (m) meta[m[1]] = m[2].replace(/^["']|["']$/g, "");
      }
      corps = corps.slice(fin + 4).trim();
    }
  }
  const titre = (corps.match(/^# (.+)$/m) || [])[1] || meta.titre || id;
  return { id, chemin, meta, titre, corps };
}

// --- Tableaux Markdown ----------------------------------------------------
const cellules = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
function tableaux(md) {
  const res = [];
  const lignes = md.split("\n");
  let h2 = "", h3 = "";
  for (let i = 0; i < lignes.length; i++) {
    const l = lignes[i];
    if (/^## /.test(l)) { h2 = l.slice(3).trim(); h3 = ""; }
    else if (/^### /.test(l)) h3 = l.slice(4).trim();
    if (l.startsWith("|") && lignes[i + 1]?.match(/^\|[\s:|-]+\|$/)) {
      const entete = cellules(l);
      const rangs = [];
      i += 2;
      while (i < lignes.length && lignes[i].startsWith("|")) rangs.push(cellules(lignes[i++]));
      res.push({ h2, h3, entete, rangs });
    }
  }
  return res;
}

const nombre = (s) => {
  if (s == null) return null;
  const t = s.replace(/\*|\[[^\]]*\]|\(.*?\)/g, "").replace(/[\s\u00a0\u202f]/g, "")
    .replace(/−|–/g, "-").replace(",", ".");
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  return Number(t);
};

// --- Sources (registre, annexe A4) --------------------------------------
const registre = tableaux(lire(doc("A4"))).find((t) => t.entete[0] === "id" && t.entete.includes("institution"));
if (!registre) erreurs.push("registre des sources introuvable dans l'annexe A4");
const GARDER = ["id", "institution", "url_origine", "strate", "type", "orientation", "theme", "candidat", "date_donnees", "date_collecte", "fiabilite", "statut", "remarque"];
const sources = (registre?.rangs || []).map((r) => {
  const o = {};
  registre.entete.forEach((k, j) => { if (GARDER.includes(k)) o[k] = r[j] ?? ""; });
  return o;
});

// Titre de chaque fiche, tous documents confondus (pour les liens SRC-…).
const titres = {};
const documents = [];
for (const f of fichiers.sort()) {
  const texte = lire(f);
  documents.push({ fichier: f, titre: (texte.match(/^# (.+)$/m) || [])[1] || f });
  for (const fi of fiches(texte)) if (/^SRC-/.test(fi.id) && !titres[fi.id]) titres[fi.id] = fi.titre;
}
for (const s of sources) {
  s.titre = titres[s.id] || "";
  s.organismes = organismes(`${s.institution} ${s.url_origine}`);
}

// Organismes cités dans un texte (institution, adresse) → [{ nom, domaine }],
// sans doublon, dans l'ordre de la liste ORGANISMES.
function organismes(texte) {
  const vus = new Set();
  return ORGANISMES.filter((o) => o.motif.test(texte) || texte.includes(o.domaine))
    .filter((o) => !vus.has(o.nom) && vus.add(o.nom))
    .map((o) => ({ nom: o.nom, domaine: o.domaine, logo: LOGOS.has(o.domaine) }));
}

// --- Matrice candidats × thèmes (document 61) ----------------------------------
const matrice = {};
const nb61 = fiches(lire(doc("61"))).find((f) => /Matrice des positions/.test(f.titre));
for (const t of tableaux(nb61?.corps || "")) {
  const m = t.h2.match(/^Thème (\d\d)/);
  if (!m || t.entete[0] !== "Personne (parti)") continue;
  matrice[m[1]] = t.rangs.map((r) => Object.fromEntries(t.entete.map((k, j) => [k, r[j] ?? ""])));
}

// --- Thèmes (documents 41 à 52) ----------------------------------------------
const themes = [];
for (let n = 41; n <= 52; n++) {
  const f = doc(`${n}`);
  const texte = lire(f);
  const num = (texte.match(/^# Thème (\d\d)/m) || [])[1];
  const nom = (texte.match(/^# Thème \d\d : (.+)$/m) || [])[1];
  const toutes = fiches(texte);
  const fiche = toutes.find((x) => /Fiche-thematique/i.test(x.chemin)) || toutes[0];
  if (!num || !fiche) { erreurs.push(`${f} : thème ou fiche thématique introuvable`); continue; }
  // Sections « ## » de la fiche, pour les placer dans la page.
  const sections = [];
  for (const bloc of fiche.corps.split(/^(?=## )/m)) {
    const t = (bloc.match(/^## (.+)$/m) || [])[1];
    if (t) sections.push({ titre: t, md: bloc.replace(/^## .+\n/, "").trim() });
  }
  const graphes = (GRAPHES[num] || []).map((g) => graphe(g)).filter(Boolean);
  themes.push({
    num, nom, fichier: f,
    fiche: { id: fiche.id, titre: fiche.titre, meta: fiche.meta, sections },
    complements: toutes.filter((x) => x !== fiche).map((x) => ({ id: x.id, titre: x.titre, md: x.corps })),
    candidats: matrice[num] || [],
    graphes,
  });
  if (!matrice[num]) erreurs.push(`thème ${num} : pas de ligne dans la matrice (document 61)`);
}

function graphe(g) {
  const fi = fiches(lire(doc(g.doc))).find((x) => x.id === g.src);
  if (!fi) { erreurs.push(`graphe ${g.id} : fiche ${g.src} absente de ${g.doc}`); return null; }
  const t = tableaux(fi.corps).find((t) =>
    t.entete.includes(g.colonne) && (!g.section || t.h2 === g.section || t.h3 === g.section));
  if (!t) { erreurs.push(`graphe ${g.id} : tableau avec la colonne « ${g.colonne} » introuvable`); return null; }
  const iAnnee = t.entete.findIndex((c) => /^ann[ée]e$/i.test(c));
  const series = g.series.map((nom) => {
    const j = t.entete.indexOf(nom);
    if (j < 0) erreurs.push(`graphe ${g.id} : colonne « ${nom} » absente`);
    return {
      nom: nom.replace(/`/g, ""),
      points: t.rangs.map((r) => [nombre(r[iAnnee]), nombre(r[j])]).filter(([a, v]) => a != null && v != null),
    };
  });
  const sourceFiche = sources.find((s) => s.id === g.src);
  return {
    id: g.id, titre: g.titre, unite: g.unite, pourquoi: g.pourquoi, note: g.note || "", src: g.src,
    source: fi.meta.auteur_ou_institution || sourceFiche?.institution || "",
    date: fi.meta.date_donnees || sourceFiche?.date_donnees || "",
    url: sourceFiche?.url_origine || "",
    organismes: organismes(`${fi.meta.auteur_ou_institution || ""} ${sourceFiche?.institution || ""}`),
    series,
  };
}

// --- Méthode (annexe A1) -----------------------------------------------
const methode = fiches(lire(doc("A1")))[0];

const ecrire = (nom, obj) => fs.writeFileSync(path.join(SORTIE, nom), JSON.stringify(obj));
ecrire("themes.json", themes);
ecrire("sources.json", sources);
ecrire("documents.json", documents);
ecrire("titres.json", titres);
ecrire("methode.json", { titre: methode?.titre || "", md: methode?.corps || "" });

// Les 61 documents, téléchargeables depuis le site (page Accès).
const PUBLIC = path.join(RACINE, "public", "documents");
fs.rmSync(PUBLIC, { recursive: true, force: true });
fs.mkdirSync(PUBLIC, { recursive: true });
for (const f of fichiers) fs.copyFileSync(path.join(DOCS, f), path.join(PUBLIC, f));

// --- Données ouvertes (/api/) : lues par le serveur MCP et par qui veut -----
// Un seul fichier, pour qu'une IA ou un script ait tout d'un coup.
const sansAccent = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const partis = new Map();
for (const t of themes) for (const c of t.candidats) {
  const m = (c["Personne (parti)"] || "").match(/^(.+?)\s*\((.+)\)\s*$/);
  if (m) partis.set(m[1], m[2]);
}
const candidats = [...partis.entries()].sort(([a], [b]) => a.localeCompare(b, "fr")).map(([nom, parti]) => {
  const d = documents.find((x) => /^(6[2-9]|7\d)_/.test(x.fichier) && sansAccent(x.titre).includes(sansAccent(nom)));
  return { nom, prenomNom: d ? d.titre.replace(/^Candidat\s*:\s*/, "") : nom, parti, fiche: d?.fichier || "" };
});
const API = path.join(RACINE, "public", "api");
fs.mkdirSync(API, { recursive: true });
fs.writeFileSync(path.join(API, "donnees.json"), JSON.stringify({
  site: "https://election-2027.web.app",
  genere: new Date().toISOString().slice(0, 10),
  licence: "Faits sourcés : chaque information renvoie à une source SRC-xxxx (voir sources).",
  candidats,
  themes: themes.map((t) => ({
    num: t.num, nom: t.nom, fichier: t.fichier,
    sections: (t.fiche?.sections || []).map((x) => ({ titre: x.titre, md: x.md })),
    complements: (t.complements || []).map((c) => ({ id: c.id, titre: c.titre, md: c.md })),
    candidats: t.candidats,
    graphes: t.graphes.map(({ organismes: _o, ...g }) => g),
  })),
  sources: sources.map(({ organismes: _o, ...x }) => x),
  documents,
  methode: { titre: methode?.titre || "", md: methode?.corps || "" },
}));

for (const e of erreurs) console.error("ERREUR", e);
console.log(`données : ${themes.length} thèmes ; ${themes.reduce((n, t) => n + t.graphes.length, 0)} graphes ; ${sources.length} sources ; ${documents.length} documents ; erreurs : ${erreurs.length}`);
if (erreurs.length) process.exit(1);
