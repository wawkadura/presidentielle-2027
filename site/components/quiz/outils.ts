import type { DonneesQuiz, Question, Position } from "@/lib/quiz";

// Calculs du quiz. Tout se fait dans le navigateur : rien n'est envoyé.

export type Reponses = Record<string, number | null>; // identifiant du curseur → −2…+2, ou null = passé
export type Etat = { rangs: string[]; reponses: Reponses };

export const LIBELLES_DUEL = ["Tout à fait", "Plutôt", "Entre les deux", "Plutôt", "Tout à fait"];
export const LIBELLES_ACCORD = ["Pas du tout d'accord", "Plutôt pas d'accord", "Partagé", "Plutôt d'accord", "Tout à fait d'accord"];

// Ce que veut dire une valeur du curseur, en clair.
export function enClair(q: Question, v: number): string {
  if (q.type === "accord") return LIBELLES_ACCORD[v + 2];
  if (v === 0) return "Entre les deux";
  return `${LIBELLES_DUEL[v + 2]} : ${v < 0 ? q.gauche : q.droite}`;
}

// Poids d'un thème : 3 pour la première priorité, 1 pour la dernière et pour les thèmes non classés.
export function poids(theme: string, rangs: string[], max: number, total: number): number {
  const i = rangs.indexOf(theme);
  if (i < 0 || total < 2) return 1;
  return 1 + ((max - 1) * (total - 1 - i)) / (total - 1);
}

export type Commune = { q: Question; moi: number; p: Position; ecart: number };
export type Resultat = { cle: string; proximite: number | null; communes: Commune[] };

// Proximité avec chaque personne : moyenne des accords sur les curseurs où
// la personne est documentée ET où le lecteur a répondu. 100 = même place,
// 0 = bouts opposés. Les thèmes prioritaires pèsent plus lourd.
export function calculer(d: DonneesQuiz, etat: Etat): Resultat[] {
  return d.personnes.map((pers) => {
    let somme = 0, diviseur = 0;
    const communes: Commune[] = [];
    for (const q of d.questions) {
      const moi = etat.reponses[q.id];
      const p = q.positions.find((x) => x.cle === pers.cle);
      if (moi === null || moi === undefined || !p) continue;
      const w = poids(q.theme, etat.rangs, d.reglages.poidsMax, d.themes.length);
      const ecart = Math.abs(moi - p.v);
      somme += w * (1 - ecart / 4);
      diviseur += w;
      communes.push({ q, moi, p, ecart });
    }
    communes.sort((a, b) => b.ecart - a.ecart);
    return { cle: pers.cle, communes, proximite: communes.length >= d.reglages.minCommunes ? somme / diviseur : null };
  });
}

export const pourcent = (x: number) => Math.round(x * 100);

// Ordre des curseurs : les thèmes prioritaires d'abord, dans l'ordre choisi.
export function ordonner(questions: Question[], rangs: string[]): Question[] {
  const rang = (t: string) => { const i = rangs.indexOf(t); return i < 0 ? 100 + Number(t) : i; };
  return [...questions].sort((a, b) => rang(a.theme) - rang(b.theme));
}

export function melanger<T>(t: T[]): T[] {
  const r = [...t];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}
