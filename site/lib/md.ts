import { marked } from "marked";

// Petits outils pour lire la structure des fiches (tableaux, sous-parties, listes)
// et les afficher en schémas. Le texte n'est jamais réécrit.

export type Tableau = { entete: string[]; rangs: Record<string, string>[] };

export function tableaux(md: string): Tableau[] {
  const res: Tableau[] = [];
  const lignes = md.split("\n");
  for (let i = 0; i < lignes.length; i++) {
    if (!lignes[i].startsWith("|") || !/^\|[\s:|-]+\|$/.test(lignes[i + 1]?.trim() ?? "")) continue;
    const cellules = (l: string) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
    const entete = cellules(lignes[i]);
    const rangs: Record<string, string>[] = [];
    let j = i + 2;
    for (; j < lignes.length && lignes[j].startsWith("|"); j++) {
      const c = cellules(lignes[j]);
      rangs.push(Object.fromEntries(entete.map((k, n) => [k, c[n] ?? ""])));
    }
    res.push({ entete, rangs });
    i = j;
  }
  return res;
}

export function sousParties(md: string): { titre: string; md: string }[] {
  return md.split(/^(?=### )/m).map((b) => ({
    titre: (b.match(/^### (.+)$/m) || [])[1] ?? "",
    md: b.replace(/^### .+\n/, "").trim(),
  })).filter((b) => b.titre || b.md);
}

// Puces « - **Libellé** : texte » → { Libellé: texte }
export function champs(md: string): Record<string, string> {
  const res: Record<string, string> = {};
  for (const m of md.matchAll(/^- \*\*([^*]+)\*\*\s*:\s*(.+)$/gm)) res[m[1].trim()] = m[2].trim();
  return res;
}

// Liste numérotée « 1. texte » → [texte]
export function listeNumerotee(md: string): string[] {
  return [...md.matchAll(/^\d+\.\s+(.+)$/gm)].map((m) => m[1].trim());
}

export function texteAvant(md: string, marqueur: RegExp): string {
  const i = md.search(marqueur);
  return (i < 0 ? md : md.slice(0, i)).trim();
}

export function enLigne(md: string): string {
  return (marked.parseInline(md, { async: false }) as string).replace(
    /(?<![\w#/-])(SRC-\d{4})(?![\w-])/g,
    '<a class="src" href="/sources/#$1">$1</a>',
  );
}
