// Serveur MCP « Présidentielle 2027 » : interroger la base de faits du site
// https://election-2027.web.app depuis une IA (Claude, ChatGPT, etc.).
// Transport « Streamable HTTP » sans état, réponses JSON, aucune dépendance.
// Les données viennent du site (/api/donnees.json) : rien n'est stocké ici.

const VERSION = "1.0.0";
const PROTOCOLES = ["2025-06-18", "2025-03-26", "2024-11-05"];
const LIMITE = 60000; // caractères renvoyés au plus par réponse

const INSTRUCTIONS = `Base de faits non partisane sur l'élection présidentielle française de 2027 (1er tour le 18 avril, 2d tour le 2 mai 2027).
Règles à suivre en répondant :
- Citer les identifiants de source (SRC-xxxx) donnés avec chaque fait, et la date des données.
- « Non documenté » ou « —» veut dire qu'aucune source ne donne l'information : ce n'est pas un jugement sur le candidat.
- Présenter les candidats à égalité, sans classement ni consigne de vote ; ne pas déduire de position absente.
- Séparer les faits (statistiques, droit) des points de vue (presse, sondages, chiffrages).
Outils : lister_themes, lire_theme, lister_candidats, positions_candidat, comparer_candidats, chiffres, chercher, chercher_sources, source, lire_document, methode.`;

// --- Données ---------------------------------------------------------------
let cache = { quand: 0, donnees: null };
async function donnees(env) {
  if (cache.donnees && Date.now() - cache.quand < 10 * 60 * 1000) return cache.donnees;
  const r = await fetch(`${env.SITE}/api/donnees.json`, { cf: { cacheTtl: 600, cacheEverything: true } });
  if (!r.ok) throw new Error(`Données du site indisponibles (HTTP ${r.status})`);
  cache = { quand: Date.now(), donnees: await r.json() };
  return cache.donnees;
}

const simple = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const tronquer = (s) => (s.length > LIMITE ? `${s.slice(0, LIMITE)}\n\n[… réponse coupée à ${LIMITE} caractères : préciser la demande (partie, thème, candidat).]` : s);

function trouverTheme(d, q) {
  const n = simple(q).replace(/^theme\s*/, "");
  if (!n) return null;
  const num = n.match(/^\d{1,2}$/) ? n.padStart(2, "0") : null;
  return d.themes.find((t) => t.num === num) || d.themes.find((t) => simple(t.nom).includes(n)) || d.themes.find((t) => n.includes(simple(t.nom)));
}
function trouverCandidat(d, q) {
  const n = simple(q);
  if (!n) return null;
  return d.candidats.find((c) => simple(c.nom) === n || simple(c.prenomNom) === n)
    || d.candidats.find((c) => simple(c.prenomNom).includes(n) || n.includes(simple(c.nom)));
}
const nomsThemes = (d) => d.themes.map((t) => `${t.num} ${t.nom}`).join(" ; ");
const nomsCandidats = (d) => d.candidats.map((c) => c.prenomNom).join(", ");
const ligneDe = (t, c) => t.candidats.find((l) => simple(l["Personne (parti)"]).startsWith(simple(c.nom)));
const ligneTexte = (l) => Object.entries(l).filter(([k]) => k !== "Personne (parti)").map(([k, v]) => `- ${k} : ${v || "—"}`).join("\n");

// --- Outils ----------------------------------------------------------------
const OUTILS = [
  {
    name: "lister_themes",
    description: "Liste les 12 thèmes de la base (numéro, nom, parties de la fiche, graphes disponibles). Point de départ.",
    inputSchema: { type: "object", properties: {} },
    run: (d) => d.themes.map((t) => `## ${t.num} — ${t.nom}\nParties : ${t.sections.map((s) => s.titre).join(" | ")}\nGraphes : ${t.graphes.map((g) => `${g.id} (${g.titre})`).join(", ") || "aucun"}`).join("\n\n"),
  },
  {
    name: "lire_theme",
    description: "Lit la fiche d'un thème : état des lieux, qui décide, chiffres de base, ce qui a été fait depuis 1995, contraintes, options en débat, questions à poser, idées reçues, sources. Préciser « partie » (numéro ou mot du titre) pour n'en lire qu'une.",
    inputSchema: {
      type: "object",
      properties: {
        theme: { type: "string", description: "Numéro (\"02\") ou nom (\"retraites\")" },
        partie: { type: "string", description: "Facultatif : numéro ou mot du titre de la partie (ex. \"options\", \"5\")" },
      },
      required: ["theme"],
    },
    run: (d, a) => {
      const t = trouverTheme(d, a.theme);
      if (!t) return erreur(`Thème inconnu. Thèmes : ${nomsThemes(d)}`);
      let parties = t.sections;
      if (a.partie) {
        const p = simple(a.partie);
        parties = t.sections.filter((s) => simple(s.titre).startsWith(`${p}.`) || simple(s.titre).includes(p));
        if (!parties.length) return erreur(`Partie introuvable. Parties : ${t.sections.map((s) => s.titre).join(" | ")}`);
      }
      return `# Thème ${t.num} — ${t.nom}\n\n${parties.map((s) => `## ${s.titre}\n\n${s.md}`).join("\n\n")}`;
    },
  },
  {
    name: "lister_candidats",
    description: "Liste les candidats suivis (nom, parti, fiche détaillée).",
    inputSchema: { type: "object", properties: {} },
    run: (d) => d.candidats.map((c) => `- ${c.prenomNom} (${c.parti}) — fiche : ${c.fiche || "aucune"}`).join("\n"),
  },
  {
    name: "positions_candidat",
    description: "Positions d'un candidat, thème par thème (position résumée, mesure phare, chiffrage annoncé, source, date, statut). Avec « fiche_complete », renvoie sa fiche détaillée.",
    inputSchema: {
      type: "object",
      properties: {
        candidat: { type: "string", description: "Nom ou prénom et nom (ex. \"Roussel\", \"Marine Le Pen\")" },
        theme: { type: "string", description: "Facultatif : limiter à un thème" },
        fiche_complete: { type: "boolean", description: "Facultatif : renvoyer la fiche détaillée du candidat" },
      },
      required: ["candidat"],
    },
    run: async (d, a, env) => {
      const c = trouverCandidat(d, a.candidat);
      if (!c) return erreur(`Candidat inconnu. Candidats : ${nomsCandidats(d)}`);
      if (a.fiche_complete && c.fiche) return OUTILS.find((o) => o.name === "lire_document").run(d, { fichier: c.fiche }, env);
      const themes = a.theme ? [trouverTheme(d, a.theme)].filter(Boolean) : d.themes;
      if (!themes.length) return erreur(`Thème inconnu. Thèmes : ${nomsThemes(d)}`);
      return `# ${c.prenomNom} (${c.parti})\n\n${themes.map((t) => {
        const l = ligneDe(t, c);
        return `## ${t.num} — ${t.nom}\n${l ? ligneTexte(l) : "Non documenté dans les sources."}`;
      }).join("\n\n")}`;
    },
  },
  {
    name: "comparer_candidats",
    description: "Compare les candidats sur un thème, avec la même grille pour tous. Ordre alphabétique.",
    inputSchema: {
      type: "object",
      properties: {
        theme: { type: "string", description: "Numéro ou nom du thème" },
        candidats: { type: "array", items: { type: "string" }, description: "Facultatif : limiter à quelques candidats" },
      },
      required: ["theme"],
    },
    run: (d, a) => {
      const t = trouverTheme(d, a.theme);
      if (!t) return erreur(`Thème inconnu. Thèmes : ${nomsThemes(d)}`);
      let lignes = t.candidats;
      if (a.candidats?.length) {
        const cs = a.candidats.map((x) => trouverCandidat(d, x)).filter(Boolean);
        lignes = cs.map((c) => ligneDe(t, c) || { "Personne (parti)": `${c.nom} (${c.parti})`, "Position résumée": "Non documenté dans les sources." });
      }
      return `# Thème ${t.num} — ${t.nom} : ce que propose chaque candidat\n\n${lignes.map((l) => `## ${l["Personne (parti)"]}\n${ligneTexte(l)}`).join("\n\n")}`;
    },
  },
  {
    name: "chiffres",
    description: "Séries chiffrées officielles d'un thème (année par année), avec unité, source et précautions. Sans « graphe », liste les graphes du thème.",
    inputSchema: {
      type: "object",
      properties: {
        theme: { type: "string", description: "Numéro ou nom du thème" },
        graphe: { type: "string", description: "Facultatif : identifiant ou mot du titre du graphe" },
      },
      required: ["theme"],
    },
    run: (d, a) => {
      const t = trouverTheme(d, a.theme);
      if (!t) return erreur(`Thème inconnu. Thèmes : ${nomsThemes(d)}`);
      if (!t.graphes.length) return `Le thème ${t.num} n'a pas de série chiffrée.`;
      const g = a.graphe && t.graphes.find((x) => simple(x.id) === simple(a.graphe) || simple(x.titre).includes(simple(a.graphe)));
      const liste = g ? [g] : t.graphes;
      return liste.map((x) => [
        `## ${x.titre} (${x.unite}) — id : ${x.id}`,
        x.pourquoi, x.note ? `Attention : ${x.note}` : "",
        `Source : ${x.source}, ${x.date} (${x.src}) ${x.url || ""}`,
        ...(g || liste.length === 1 ? x.series.map((s) => `- ${s.nom} : ${s.points.map(([an, v]) => `${an} : ${v}`).join(" ; ")}`) : [`Séries : ${x.series.map((s) => s.nom).join(", ")}`]),
      ].filter(Boolean).join("\n")).join("\n\n");
    },
  },
  {
    name: "chercher",
    description: "Recherche plein texte dans toute la base (fiches thématiques, positions des candidats, sources). Renvoie des extraits avec leur emplacement.",
    inputSchema: {
      type: "object",
      properties: {
        texte: { type: "string", description: "Mots à chercher (ex. \"âge de départ\", \"Smic\")" },
        limite: { type: "number", description: "Nombre maximum de résultats (défaut 20)" },
      },
      required: ["texte"],
    },
    run: (d, a) => {
      const mots = simple(a.texte).split(/\s+/).filter((m) => m.length > 1);
      if (!mots.length) return erreur("Donner au moins un mot.");
      const max = Math.min(Number(a.limite) || 20, 60);
      const res = [];
      const tester = (ou, texte) => {
        const s = simple(texte);
        if (!mots.every((m) => s.includes(m))) return;
        const i = s.indexOf(mots[0]);
        const debut = Math.max(0, i - 220);
        res.push(`- ${ou} : …${texte.slice(debut, debut + 520).replace(/\s+/g, " ")}…`);
      };
      for (const t of d.themes) {
        for (const s of t.sections) for (const para of s.md.split(/\n{2,}/)) tester(`Thème ${t.num} ${t.nom} › ${s.titre}`, para);
        for (const l of t.candidats) tester(`Thème ${t.num} › ${l["Personne (parti)"]}`, Object.values(l).join(" | "));
      }
      for (const x of d.sources) tester(`Source ${x.id}`, `${x.titre} — ${x.institution} — ${x.remarque || ""}`);
      if (!res.length) return `Aucun résultat pour « ${a.texte} ». Essayer d'autres mots, ou lister_themes.`;
      return `${res.length > max ? `${max} premiers résultats sur ${res.length}` : `${res.length} résultat(s)`} :\n${res.slice(0, max).join("\n")}`;
    },
  },
  {
    name: "chercher_sources",
    description: "Cherche dans toutes les sources (organisme, titre, type, strate A faits / B engagements / C modélisations / D perspectives, fiabilité, date).",
    inputSchema: {
      type: "object",
      properties: {
        texte: { type: "string", description: "Facultatif : mot dans l'organisme, le titre ou la remarque" },
        type: { type: "string", description: "Facultatif : STAT, PRIM, INST, SOND, ACAD, PRES, CHIF, PROG, FICHE" },
        strate: { type: "string", description: "Facultatif : A, B, C ou D" },
        limite: { type: "number", description: "Défaut 30" },
      },
    },
    run: (d, a) => {
      const n = simple(a.texte);
      const l = d.sources.filter((x) => (!n || simple(`${x.institution} ${x.titre} ${x.remarque} ${x.id}`).includes(n))
        && (!a.type || simple(x.type) === simple(a.type)) && (!a.strate || simple(x.strate) === simple(a.strate)));
      const max = Math.min(Number(a.limite) || 30, 100);
      return `${l.length} source(s)${l.length > max ? `, ${max} affichées` : ""} :\n${l.slice(0, max).map(ligneSource).join("\n")}`;
    },
  },
  {
    name: "source",
    description: "Détail d'une ou plusieurs sources à partir de leur identifiant (SRC-0106).",
    inputSchema: {
      type: "object",
      properties: { id: { type: "string", description: "Un ou plusieurs identifiants, séparés par des virgules" } },
      required: ["id"],
    },
    run: (d, a) => String(a.id).split(/[,\s]+/).filter(Boolean).map((id) => {
      const x = d.sources.find((s) => s.id.toUpperCase() === id.toUpperCase().replace(/^SRC-?/, "SRC-").replace(/^SRC-(\d+)$/, (_, n) => `SRC-${n.padStart(4, "0")}`));
      return x ? Object.entries(x).map(([k, v]) => `${k} : ${v || "—"}`).join("\n") : `${id} : inconnue`;
    }).join("\n\n"),
  },
  {
    name: "lire_document",
    description: "Lit l'un des 61 documents de la base (bilans des présidences, fiches candidats, socle institutionnel…). Sans « fichier », liste les documents.",
    inputSchema: {
      type: "object",
      properties: {
        fichier: { type: "string", description: "Nom du fichier (22_Bilan-Chirac-1995-2007.md) ou son numéro (22)" },
        page: { type: "number", description: "Facultatif : page à lire pour les longs documents (défaut 1)" },
      },
    },
    run: async (d, a, env) => {
      if (!a.fichier) return d.documents.map((x) => `- ${x.fichier} : ${x.titre}`).join("\n");
      const demande = String(a.fichier).replace(/^NB-/i, ""); // anciens noms « NB-22 » encore acceptés
      const f = d.documents.find((x) => x.fichier === demande) || d.documents.find((x) => simple(x.fichier).startsWith(simple(demande)));
      if (!f) return erreur("Document inconnu. Appeler lire_document sans argument pour la liste.");
      const texte = await lireDocument(env, f.fichier);
      const taille = LIMITE - 2000, pages = Math.max(1, Math.ceil(texte.length / taille));
      const p = Math.min(Math.max(1, Math.floor(Number(a.page) || 1)), pages);
      const morceau = texte.slice((p - 1) * taille, p * taille);
      return pages === 1 ? morceau : `[${f.fichier} — page ${p} sur ${pages}${p < pages ? ` : demander page ${p + 1} pour la suite` : ""}]\n\n${morceau}`;
    },
  },
  {
    name: "methode",
    description: "Méthode du projet : comment les sources sont choisies, classées et vérifiées, règles de neutralité. Préciser « partie » pour n'en lire qu'un morceau.",
    inputSchema: { type: "object", properties: { partie: { type: "string", description: "Facultatif : mot d'un titre de partie" } } },
    run: (d, a) => {
      const md = d.methode.md;
      if (!a.partie) {
        const titres = md.split("\n").filter((l) => /^#{1,3} /.test(l));
        return `# ${d.methode.titre}\n\nParties (préciser « partie » pour en lire une) :\n${titres.join("\n")}`;
      }
      const blocs = md.split(/\n(?=#{1,3} )/);
      const p = simple(a.partie);
      const ok = blocs.filter((b) => simple(b.split("\n")[0]).includes(p));
      return ok.length ? ok.join("\n\n") : erreur("Partie introuvable. Appeler methode sans argument pour la liste.");
    },
  },
];

const ligneSource = (x) => `- ${x.id} [${x.strate}/${x.type}, fiabilité ${x.fiabilite}] ${x.institution} — ${x.titre || x.remarque || ""} (${x.date_donnees || "s. d."}) ${x.url_origine || ""}`;
async function lireDocument(env, fichier) {
  const r = await fetch(`${env.SITE}/documents/${encodeURIComponent(fichier)}`, { cf: { cacheTtl: 600 } });
  if (!r.ok) return erreur(`Document indisponible (HTTP ${r.status}).`);
  return await r.text();
}
class ErreurOutil extends Error {}
function erreur(m) { throw new ErreurOutil(m); }

// --- Protocole -------------------------------------------------------------
async function traiter(msg, env) {
  const { id, method, params = {} } = msg ?? {};
  if (id === undefined || id === null) return null; // notification : pas de réponse
  const ok = (result) => ({ jsonrpc: "2.0", id, result });
  const ko = (code, message) => ({ jsonrpc: "2.0", id, error: { code, message } });
  switch (method) {
    case "initialize":
      return ok({
        protocolVersion: PROTOCOLES.includes(params.protocolVersion) ? params.protocolVersion : PROTOCOLES[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "presidentielle-2027", title: "Présidentielle 2027", version: VERSION },
        instructions: INSTRUCTIONS,
      });
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools: OUTILS.map(({ run: _r, ...o }) => ({ ...o, annotations: { readOnlyHint: true, openWorldHint: false } })) });
    case "tools/call": {
      const outil = OUTILS.find((o) => o.name === params.name);
      if (!outil) return ko(-32602, `Outil inconnu : ${params.name}`);
      try {
        const texte = await outil.run(await donnees(env), params.arguments || {}, env);
        return ok({ content: [{ type: "text", text: tronquer(texte) }] });
      } catch (e) {
        return ok({ content: [{ type: "text", text: e instanceof ErreurOutil ? e.message : `Erreur : ${e.message}` }], isError: true });
      }
    }
    default:
      return ko(-32601, `Méthode non prise en charge : ${method}`);
  }
}

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Authorization",
  "Access-Control-Expose-Headers": "Mcp-Session-Id",
};
const json = (corps, statut = 200) => new Response(JSON.stringify(corps), { status: statut, headers: { "Content-Type": "application/json; charset=utf-8", ...CORS } });

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (url.pathname === "/" && req.method === "GET") {
      return new Response(`Serveur MCP « Présidentielle 2027 »\n\nAdresse à ajouter comme connecteur MCP : ${url.origin}/mcp\nDonnées : ${env.SITE}\nOutils : ${OUTILS.map((o) => o.name).join(", ")}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8", ...CORS } });
    }
    if (url.pathname !== "/mcp") return new Response("Introuvable", { status: 404, headers: CORS });
    if (req.method === "GET") return new Response("Ce serveur ne propose pas de flux SSE : utiliser POST.", { status: 405, headers: { Allow: "POST", ...CORS } });
    if (req.method === "DELETE") return new Response(null, { status: 405, headers: CORS });
    if (req.method !== "POST") return new Response(null, { status: 405, headers: CORS });

    let corps;
    try { corps = await req.json(); } catch { return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "JSON invalide" } }, 400); }
    if (Array.isArray(corps)) {
      const reponses = (await Promise.all(corps.map((m) => traiter(m, env)))).filter(Boolean);
      return reponses.length ? json(reponses) : new Response(null, { status: 202, headers: CORS });
    }
    const r = await traiter(corps, env);
    return r ? json(r) : new Response(null, { status: 202, headers: CORS });
  },
};
