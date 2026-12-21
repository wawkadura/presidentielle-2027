import { themes, nomTheme } from "@/lib/data";
import { personnes } from "@/lib/candidats";
import { sousParties, champs, enLigne } from "@/lib/md";
import { QUESTIONS, REGLAGES } from "@/config/quiz.mjs";
import { EXPLICATIONS_1 } from "@/config/quiz-explications-1.mjs";
import { EXPLICATIONS_2 } from "@/config/quiz-explications-2.mjs";
import { SITE } from "@/config/site.mjs";

// Prépare, à la construction du site, tout ce dont le quiz et la page
// « Comparer » ont besoin. Les rubriques des options et les positions viennent
// telles quelles des documents. Seules les « explications en clair » du quiz
// sont un texte simplifié (config/quiz-explications-*.mjs) : chaque fait
// qu'elles donnent sur la situation actuelle est vérifié ici contre la fiche.

export type Cote = "a" | "plutot-a" | "m" | "plutot-b" | "b" | "contre" | "plutot-contre" | "plutot-pour" | "pour";
export type Position = {
  cle: string; cote: Cote; v: number; opt?: string; fiche?: string; reserve?: string;
  nuance?: string;   // pourquoi « plutôt » ou « entre les deux », en une phrase
  cite?: string;     // ce que la fiche du thème écrit sur la personne, pour ce débat (HTML)
};
export type OptionTexte = { lettre: string; titre: string; rubriques: [string, string][] };
export type Explication = {
  question: string; exemple: string; mots: [string, string][];
  aujourdhui: { texte: string; partie: string }[];
  cotes: { titre: string; pour: string[]; contre: string[] }[]; // deux côtés pour un duel, un seul pour un accord
};
export type Question = {
  id: string; theme: string; type: "duel" | "accord"; titre: string;
  gauche: string; droite: string; enonce?: string;
  optGauche?: string; optDroite?: string;
  options: OptionTexte[]; positions: Position[]; explication: Explication;
  quiz: boolean;      // la question compte dans le quiz (assez de personnes placées, et pas toutes du même côté)
  horsQuiz?: string;  // sinon, pourquoi, en une phrase
};
export type Ligne = { position: string; phare: string; chiffrage: string; source: string; date: string; statut: string; docs: string[] };
export type Chiffre = { valeur: string; unite: string; libelle: string; annee: number };
export type ThemeQuiz = { num: string; nom: string; chiffres: Chiffre[]; courbe: [number, number][]; courbeTitre: string; fiche: string };
export type PersonneQuiz = { cle: string; prenomNom: string; parti: string; slug: string; couleur: string };
export type DonneesQuiz = {
  questions: Question[]; themes: ThemeQuiz[]; personnes: PersonneQuiz[];
  lignes: Record<string, Record<string, Ligne>>; // thème → clé de la personne → sa ligne
  reglages: typeof REGLAGES;
  miseAJour: string;
};

const RUBRIQUES = ["Ce que c'est", "Qui la défend", "Arguments pour", "Objections", "Évaluations publiées", "Ce qu'on ne sait pas"];
const VALEUR: Record<Cote, number> = { a: -2, "plutot-a": -1, m: 0, "plutot-b": 1, b: 2, contre: -2, "plutot-contre": -1, "plutot-pour": 1, pour: 2 };
const DUEL: Cote[] = ["a", "plutot-a", "m", "plutot-b", "b"];
const espaces = (s: string) => s.replace(/[\u00a0\u202f]/g, " ");
const net = (s: string) => espaces(s).replace(/\*/g, "").replace(/\s+/g, " ");
const EXPLICATIONS: Record<string, any> = { ...EXPLICATIONS_1, ...EXPLICATIONS_2 };

// Découpe « Qui la défend » en morceaux, sans couper dans les parenthèses ni les guillemets.
function morceaux(texte: string): string[] {
  const res: string[] = [];
  let niveau = 0, debut = 0;
  for (let i = 0; i < texte.length; i++) {
    const c = texte[i];
    if (c === "(" || c === "«") niveau++;
    else if (c === ")" || c === "»") niveau = Math.max(0, niveau - 1);
    else if (niveau === 0 && (c === ";" || (c === "." && /^\s+[A-ZÀ-Ý]/.test(texte.slice(i + 1, i + 4))))) { res.push(texte.slice(debut, i)); debut = i + 1; }
  }
  res.push(texte.slice(debut));
  return res.map((x) => x.trim().replace(/\.$/, "")).filter(Boolean);
}
// Les renvois internes [H12] alourdissent la lecture : on les retire de l'affichage, la fiche du thème les garde.
const sansRenvois = (x: string) => x.replace(/,?\s*\[H\d+\]/g, "").replace(/\(\s*[,;]\s*/g, "(").replace(/\s*\(\s*\)/g, "");
const fmt = (v: number) => v.toLocaleString("fr-FR", { maximumFractionDigits: 1 }).replace(/\u202f/g, "\u00a0");

function erreur(q: string, message: string): never {
  throw new Error(`ERREUR quiz (${q}) : ${message}. Relis le document du thème, puis corrige site/config/quiz.mjs.`);
}

// Les options en débat d'un thème, par lettre, avec leurs rubriques brutes.
function optionsDe(num: string) {
  const t = themes.find((x) => x.num === num);
  const partie = t?.fiche.sections.find((s) => /^6\./.test(s.titre));
  const res: Record<string, { titre: string; brut: Record<string, string> }> = {};
  for (const p of sousParties(partie?.md ?? "")) {
    const m = p.titre.match(/^Option\s+(\S+)\s+[—-]\s+(.+)$/);
    if (m) res[m[1]] = { titre: m[2], brut: champs(p.md) };
  }
  return res;
}

function ligneDe(num: string, cle: string) {
  return themes.find((x) => x.num === num)?.candidats.find((c) => c["Personne (parti)"].startsWith(cle + " ("));
}

function construire(): DonneesQuiz {
  const questions: Question[] = (QUESTIONS as any[]).map((q) => {
    const opts = optionsDe(q.theme);
    const lettres: string[] = q.type === "duel" ? [...new Set([q.a.opt, q.b.opt])] : [q.opt];
    for (const l of lettres) if (!opts[l]) erreur(q.id, `l'option ${l} du thème ${q.theme} est introuvable`);

    const vus = new Set<string>();
    const t = themes.find((x) => x.num === q.theme)!;
    const texteTheme = t.fiche.sections.map((x) => x.md).join("\n");
    const positions: Position[] = q.positions.map(([cle, cote, preuve, precisions]: [string, Cote, string | { fiche: string }, (string | { nuance?: string; extrait?: string; reserve?: string })?]) => {
      const p = personnes.find((x) => x.cle === cle);
      if (!p) erreur(q.id, `personne inconnue « ${cle} »`);
      if (vus.has(cle)) erreur(q.id, `« ${cle} » est placé deux fois`);
      vus.add(cle);
      if (!(cote in VALEUR) || (q.type === "duel") !== DUEL.includes(cote)) erreur(q.id, `côté « ${cote} » impossible pour ${cle}`);
      const plus = typeof precisions === "string" ? { reserve: precisions } : precisions ?? {};
      const l = ligneDe(q.theme, cle);
      const nomme = (texte: string) => texte.includes(p.prenomNom) || new RegExp(`(?<![\\wÀ-ÿ-])${cle}(?![\\wÀ-ÿ-])`).test(texte);

      // « Plutôt » : il faut une nuance, et les mots du document qui la prouvent.
      if (cote.startsWith("plutot-") && !(plus.nuance && plus.extrait)) erreur(q.id, `${cle} est placé « plutôt » sans nuance ni extrait`);
      if (plus.extrait && !net(texteTheme + " " + (l?.["Position résumée"] ?? "")).includes(net(plus.extrait))) erreur(q.id, `l'extrait « ${plus.extrait} » (nuance de ${cle}) n'est plus dans les documents`);
      const commun = { cle, cote, v: VALEUR[cote], reserve: plus.reserve, nuance: plus.nuance };

      if (typeof preuve === "string") {
        const qui = opts[preuve]?.brut["Qui la défend"] ?? "";
        if (!nomme(qui)) erreur(q.id, `${cle} n'est plus nommé dans « Qui la défend » de l'option ${preuve}`);
        const cite = morceaux(qui).find(nomme);
        return { ...commun, opt: preuve, cite: cite ? enLigne(sansRenvois(cite)) : undefined };
      }
      // Un texte du parti seul ne place jamais la personne (choix D-22 et D-23).
      if (!l || /aucune position|texte du parti/i.test(l["Statut"])) erreur(q.id, `${cle} n'a pas de position relevée sur le thème ${q.theme}`);
      if (!espaces(l["Position résumée"]).includes(espaces(preuve.fiche))) erreur(q.id, `l'extrait « ${preuve.fiche} » n'est plus dans la position de ${cle}`);
      return { ...commun, fiche: preuve.fiche };
    });

    // Les explications en clair : chaque fait sur la situation actuelle doit se retrouver dans la fiche.
    const e = EXPLICATIONS[q.id];
    if (!e) erreur(q.id, "pas d'explication en clair dans config/quiz-explications-*.mjs");
    const parties = [...t.fiche.sections, ...t.complements.map((c) => ({ titre: c.titre, md: c.md }))];
    const explication: Explication = {
      question: e.question, exemple: e.exemple, mots: e.mots,
      aujourdhui: e.aujourdhui.map(({ texte, preuve }: { texte: string; preuve: string }) => {
        const partie = parties.find((x) => net(x.md).includes(net(preuve)));
        if (!partie) erreur(q.id, `l'extrait « ${preuve} » (situation actuelle) n'est plus dans la fiche du thème`);
        return { texte, partie: partie.titre.replace(/^\d+\.\s*/, "") };
      }),
      cotes: q.type === "duel"
        ? [{ titre: q.a.texte, ...e.a }, { titre: q.b.texte, ...e.b }]
        : [{ titre: q.enonce ?? q.titre, pour: e.pour, contre: e.contre }],
    };
    for (const c of explication.cotes) if (!Array.isArray(c.pour) || !Array.isArray(c.contre)) erreur(q.id, "explication en clair incomplète (arguments)");

    // Le quiz ne garde que les questions qui départagent : au moins REGLAGES.minPlaces
    // personnes placées, et pas toutes du même côté. La règle s'applique seule.
    const assez = positions.length >= REGLAGES.minPlaces;
    const deuxCotes = positions.some((p) => p.v < 0) && positions.some((p) => p.v > 0);
    const horsQuiz = !assez
      ? `${positions.length} personne${positions.length > 1 ? "s" : ""} sur ${personnes.length} y ${positions.length > 1 ? "sont placées" : "est placée"}, il en faut au moins ${REGLAGES.minPlaces}`
      : !deuxCotes ? "toutes les personnes placées sont du même côté" : undefined;

    return {
      quiz: !horsQuiz, horsQuiz,
      id: q.id, theme: q.theme, type: q.type, titre: q.titre,
      gauche: q.type === "duel" ? q.a.texte : "Pas d'accord",
      droite: q.type === "duel" ? q.b.texte : "D'accord",
      enonce: q.enonce,
      optGauche: q.type === "duel" ? q.a.opt : undefined,
      optDroite: q.type === "duel" ? q.b.opt : q.opt,
      options: lettres.map((l) => ({
        lettre: l, titre: opts[l].titre,
        rubriques: RUBRIQUES.filter((r) => opts[l].brut[r]).map((r) => [r, enLigne(opts[l].brut[r])] as [string, string]),
      })),
      positions, explication,
    };
  });

  const ids = questions.map((q) => q.id);
  if (new Set(ids).size !== ids.length) throw new Error("ERREUR quiz : deux curseurs ont le même identifiant.");

  const lignes: DonneesQuiz["lignes"] = {};
  for (const t of themes) {
    lignes[t.num] = {};
    for (const c of t.candidats) {
      const cle = c["Personne (parti)"].replace(/\s*\(.*$/, "");
      const net = (k: string) => (c[k] && c[k] !== "—" ? c[k] : "");
      lignes[t.num][cle] = {
        position: net("Position résumée"), phare: net("Mesure phare"), chiffrage: net("Chiffrage annoncé"),
        source: net("Source primaire"), date: net("Date"), statut: c["Statut"] ?? "",
        docs: (c["Doc."] ?? "").split(/[ ;,]+/).filter((s) => /^SRC-\d+$/.test(s)),
      };
    }
  }

  return {
    questions,
    themes: themes.map((t) => {
      const g = t.graphes[0];
      return {
        num: t.num, nom: nomTheme(t), fiche: t.fiche.id,
        chiffres: t.graphes.slice(0, 3).map((x) => {
          const p = x.series[0].points.at(-1)!;
          return { valeur: fmt(p[1]), unite: x.unite, libelle: x.series.length > 1 ? x.series[0].nom : x.titre, annee: p[0] };
        }),
        courbe: g ? g.series[0].points : [],
        courbeTitre: g ? (g.series.length > 1 ? g.series[0].nom : g.titre) : "",
      };
    }),
    personnes: personnes.map(({ cle, prenomNom, parti, slug, couleur }) => ({ cle, prenomNom, parti, slug, couleur })),
    lignes,
    reglages: REGLAGES,
    miseAJour: SITE.miseAJour,
  };
}

export const donneesQuiz = construire();
