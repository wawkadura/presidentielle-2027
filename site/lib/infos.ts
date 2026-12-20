import { themes } from "@/lib/data";
import { personneDe } from "@/lib/candidats";

// Libellé « Nom (parti) » de la matrice → nom complet, parti, couleur, page.
export const infosCandidats = Object.fromEntries(
  themes.flatMap((t) => t.candidats.map((c) => c["Personne (parti)"]))
    .map((l) => [l, personneDe(l)])
    .filter(([, p]) => p),
) as Record<string, { slug: string; prenomNom: string; parti: string; couleur: string }>;
