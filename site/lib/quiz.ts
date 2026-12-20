import { themes, nomTheme } from "@/lib/data";
import { personnes } from "@/lib/candidats";
import { sousParties, champs, enLigne } from "@/lib/md";
import { QUESTIONS, REGLAGES } from "@/config/quiz.mjs";

// Prépare, à la construction du site, tout ce dont le quiz et la page
// « Comparer » ont besoin. Aucun texte n'est réécrit : les rubriques des
// options et les positions viennent telles quelles des documents.

export type Cote = "a" | "b" | "m" | "pour" | "contre";
export type Position = { cle: string; cote: Cote; v: number; opt?: string; fiche?: string; reserve?: string };
export type OptionTexte = { lettre: string; titre: string; rubriques: [string, string][] };
export type Question = {
  id: string; theme: string; type: "duel" | "accord"; titre: string;
  gauche: string; droite: string; enonce?: string;
  optGauche?: string; optDroite?: string;
  options: OptionTexte[]; positions: Position[];
};
export type Ligne = { position: string; phare: string; chiffrage: string; source: string; date: string; statut: string; docs: string[] };
export type Chiffre = { valeur: string; unite: string; libelle: string; annee: number };
export type ThemeQuiz = { num: string; nom: string; chiffres: Chiffre[]; courbe: [number, number][]; courbeTitre: string; fiche: string };
export type PersonneQuiz = { cle: string; prenomNom: string; parti: string; slug: string; couleur: string };
export type DonneesQuiz = {
  questions: Question[]; themes: ThemeQuiz[]; personnes: PersonneQuiz[];
  lignes: Record<string, Record<string, Ligne>>; // thème → clé de la personne → sa ligne
  reglages: typeof REGLAGES;
};

const RUBRIQUES = ["Ce que c'est", "Qui la défend", "Arguments pour", "Objections", "Évaluations publiées", "Ce qu'on ne sait pas"];
const VALEUR: Record<Cote, number> = { a: -2, contre: -2, m: 0, b: 2, pour: 2 };
const espaces = (s: string) => s.replace(/[\u00a0\u202f]/g, " ");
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
    const positions: Position[] = q.positions.map(([cle, cote, preuve, reserve]: [string, Cote, string | { fiche: string }, string?]) => {
      const p = personnes.find((x) => x.cle === cle);
      if (!p) erreur(q.id, `personne inconnue « ${cle} »`);
      if (vus.has(cle)) erreur(q.id, `« ${cle} » est placé deux fois`);
      vus.add(cle);
      if ((q.type === "duel") !== ["a", "b", "m"].includes(cote)) erreur(q.id, `côté « ${cote} » impossible pour ${cle}`);
      if (typeof preuve === "string") {
        const qui = opts[preuve]?.brut["Qui la défend"] ?? "";
        const nomme = qui.includes(p.prenomNom) || new RegExp(`(?<![\\wÀ-ÿ-])${cle}(?![\\wÀ-ÿ-])`).test(qui);
        if (!nomme) erreur(q.id, `${cle} n'est plus nommé dans « Qui la défend » de l'option ${preuve}`);
        return { cle, cote, v: VALEUR[cote], opt: preuve, reserve };
      }
      const l = ligneDe(q.theme, cle);
      if (!l || /aucune position/i.test(l["Statut"])) erreur(q.id, `${cle} n'a pas de position relevée sur le thème ${q.theme}`);
      if (!espaces(l["Position résumée"]).includes(espaces(preuve.fiche))) erreur(q.id, `l'extrait « ${preuve.fiche} » n'est plus dans la position de ${cle}`);
      return { cle, cote, v: VALEUR[cote], fiche: preuve.fiche, reserve };
    });

    return {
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
      positions,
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
  };
}

export const donneesQuiz = construire();
