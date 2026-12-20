import themesJson from "@/data/themes.json";
import sourcesJson from "@/data/sources.json";
import documentsJson from "@/data/documents.json";
import titresJson from "@/data/titres.json";
import methodeJson from "@/data/methode.json";

export type Serie = { nom: string; points: [number, number][] };
export type Graphe = {
  id: string; titre: string; unite: string; pourquoi: string; note?: string; src: string;
  source: string; date: string; url: string; series: Serie[];
  organismes?: { nom: string; domaine: string; logo?: boolean }[];
};
export type Candidat = Record<string, string>;
export type Section = { titre: string; md: string };
export type Theme = {
  num: string; nom: string; fichier: string;
  fiche: { id: string; titre: string; meta: Record<string, string>; sections: Section[] };
  complements: { id: string; titre: string; md: string }[];
  candidats: Candidat[];
  graphes: Graphe[];
};
export type Source = Record<string, string> & { organismes: { nom: string; domaine: string; logo?: boolean }[] };

export const themes = themesJson as unknown as Theme[];
export const sources = sourcesJson as unknown as Source[];
export const documents = documentsJson as { fichier: string; titre: string }[];
export const titres = titresJson as Record<string, string>;
export const methode = methodeJson as { titre: string; md: string };

export const nomTheme = (t: Theme) => t.nom.charAt(0).toUpperCase() + t.nom.slice(1);
