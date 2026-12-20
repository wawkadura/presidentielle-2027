import { themes, documents } from "@/lib/data";

// Une couleur par candidat, attribuée dans l'ordre alphabétique des noms,
// dans une palette choisie pour n'évoquer aucun parti (pas de rouge vif ni de
// bleu marine, pas de rose socialiste, pas de noir).
const PALETTE = [
  "#0E8A8C", "#7B4FD0", "#6E8B1F", "#8A6A4F", "#1E9A5F", "#C0307A",
  "#2A86C4", "#E07B12", "#9575CD", "#0597A7", "#B88A00", "#B0566E",
];

export type Personne = {
  cle: string; nom: string; prenomNom: string; parti: string;
  slug: string; couleur: string; fichier?: string;
};

const sansAccent = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
export const slugifier = (s: string) => sansAccent(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const cles = new Map<string, string>();
for (const t of themes) for (const c of t.candidats) {
  const m = c["Personne (parti)"].match(/^(.+?)\s*\((.+)\)\s*$/);
  if (m) cles.set(m[1], m[2]);
}

export const personnes: Personne[] = [...cles.entries()]
  .sort(([a], [b]) => a.localeCompare(b, "fr"))
  .map(([cle, parti], i) => {
    const doc = documents.find((d) => /^NB-(6[2-9]|7\d)_/.test(d.fichier) && sansAccent(d.titre).includes(sansAccent(cle)));
    const prenomNom = doc ? doc.titre.replace(/^Candidat\s*:\s*/, "") : cle;
    return { cle, nom: cle, prenomNom, parti, slug: slugifier(prenomNom), couleur: PALETTE[i % PALETTE.length], fichier: doc?.fichier };
  });

export const personneDe = (libelle: string) => {
  const cle = libelle.replace(/\s*\(.*$/, "");
  return personnes.find((p) => p.cle === cle);
};
