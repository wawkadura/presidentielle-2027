import { themes, nomTheme } from "@/lib/data";
import { personnes } from "@/lib/candidats";
import { MESURES_1 } from "@/config/quiz-mesures-1.mjs";
import { MESURES_2 } from "@/config/quiz-mesures-2.mjs";
import { EXPLICATIONS_1 } from "@/config/quiz-explications-1.mjs";
import { EXPLICATIONS_2 } from "@/config/quiz-explications-2.mjs";
import { SITE } from "@/config/site.mjs";

// Le quiz des mesures : pour chaque question, le lecteur choisit la mesure qu'il
// préfère sans savoir qui la propose. Les noms n'apparaissent qu'au résultat.
//
// Une question, dans config/quiz-mesures-*.mjs :
//   base       curseurs du premier quiz dont on reprend « Aujourd'hui en France » et les mots
//   aujourdhui, mots   ce qui s'ajoute à la base, ou la remplace si elle est vide
//   sansMots   mots de la base à ne pas reprendre
//   args       avis réutilisables : clé → [texte en clair, extrait exact de la fiche du thème]
//   mesures    t = titre, x = explication, p = avis pour, c = avis contre (clés de args),
//              q = qui la propose : [personne, extrait exact de sa position, thème si différent]
//
// Tout est vérifié à la construction du site : extrait introuvable, texte du parti
// attribué à une personne, ou nom visible avant le résultat, et la construction s'arrête.

export type Porteur = { cle: string; extrait: string; theme: string; statut: string; docs: string[] };
export type Mesure = { id: string; titre: string; texte: string; pour: string[]; contre: string[]; porteurs: Porteur[] };
export type QuestionMesures = {
  id: string; theme: string; titre: string; clair: string;
  explication: { mots: [string, string][]; aujourdhui: { texte: string; partie: string }[] };
  mesures: Mesure[];
};
export type DonneesMesures = {
  questions: QuestionMesures[];
  themes: { num: string; nom: string }[];
  personnes: { cle: string; prenomNom: string; parti: string; slug: string; couleur: string }[];
  reglages: typeof REGLAGES_MESURES;
  hasard: [number, number]; // pourcentage le plus bas et le plus haut, selon la personne, pour un lecteur qui choisirait au hasard
  miseAJour: string;
};

export const REGLAGES_MESURES = {
  minMesures: 4,        // mesures au moins par question
  maxParPersonne: 3,    // une personne ne peut pas porter plus de mesures que cela dans une même question
  minReponses: 8,       // réponses avant de pouvoir voir le résultat
  minCommunes: 6,       // questions en commun avant d'afficher un pourcentage
  poidsAussi: 0.5,      // une mesure « qui me va aussi » compte la moitié de la préférée
  poidsRejet: 0.5,      // une mesure « je n'aime pas » retire autant, une seule fois par personne et par question
};

const net = (s: string) => s.replace(/[\u00a0\u202f]/g, " ").replace(/\*/g, "").replace(/\s+/g, " ");
// Espaces insécables : un nombre ou un signe ne se retrouve pas seul en début de ligne.
const typo = (s: string) => s.replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0").replace(/ (?=[?!:;»%€])/g, "\u00a0").replace(/« /g, "«\u00a0");
const EXPLICATIONS: Record<string, any> = { ...EXPLICATIONS_1, ...EXPLICATIONS_2 };
const erreurs: string[] = [];
const erreur = (ou: string, message: string) => { erreurs.push(`(${ou}) ${message}`); };

// Noms de personnes et de partis à ne jamais montrer avant le résultat.
const echapper = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const INTERDITS = [...new Set([
  ...personnes.flatMap((p) => [p.cle, p.prenomNom.split(" ")[0] + " " + p.cle, p.parti]),
  "Bardella", "Knafo", "RN", "LR", "LFI", "PCF", "PS", "UPR", "DLF", "Renaissance", "Horizons", "Reconquête", "Rassemblement national", "Les Républicains", "La France insoumise", "Lutte ouvrière", "Debout la France", "Nouvelle Énergie", "Parti communiste", "Parti socialiste", "Place publique",
])].map((n) => [n, new RegExp(`(?<![\\wÀ-ÿ-])${echapper(n)}(?![\\wÀ-ÿ-])`)] as const);

function construire(): DonneesMesures {
  const questions: QuestionMesures[] = ([...MESURES_1, ...MESURES_2] as any[]).map((q) => {
    const t = themes.find((x) => x.num === q.theme)!;
    const parties = [...t.fiche.sections, ...t.complements].map((x) => ({ titre: x.titre, md: net(x.md) }));
    const partieDe = (preuve: string) => parties.find((x) => x.md.includes(net(preuve)))?.titre.replace(/^\d+\.\s*/, "");

    // La situation actuelle et les mots.
    const bases = q.base.map((id: string) => EXPLICATIONS[id] ?? erreur(q.id, `curseur de base inconnu « ${id} »`)).filter(Boolean);
    const faits = [...bases.flatMap((b: any) => b.aujourdhui), ...(q.aujourdhui ?? []).map(([texte, preuve]: string[]) => ({ texte, preuve }))];
    const aujourdhui = faits.map(({ texte, preuve }) => {
      const partie = partieDe(preuve);
      if (!partie) erreur(q.id, `extrait « ${preuve} » (situation actuelle) introuvable dans la fiche du thème ${q.theme}`);
      return { texte: typo(texte), partie: partie ?? "" };
    });
    if (!aujourdhui.length) erreur(q.id, "aucun fait sur la situation actuelle");
    const mots = new Map<string, string>();
    for (const [mot, sens] of [...(q.mots ?? []), ...bases.flatMap((b: any) => b.mots)]) {
      if (!mots.has(mot) && !(q.sansMots ?? []).includes(mot)) mots.set(mot, sens);
    }

    // Les avis, chacun avec sa preuve dans la fiche.
    const servis = new Set<string>();
    const avis = (m: string, liste: (string | [string, string])[]) => liste.map((a) => {
      const paire = typeof a === "string" ? q.args?.[a] : a;
      if (typeof a === "string") servis.add(a);
      if (!paire) { erreur(`${q.id}/${m}`, `avis inconnu « ${a} »`); return ""; }
      if (!partieDe(paire[1])) erreur(`${q.id}/${m}`, `extrait « ${paire[1]} » introuvable dans la fiche du thème ${q.theme}`);
      return typo(paire[0]);
    });

    const compte = new Map<string, number>();
    const mesures: Mesure[] = q.mesures.map((m: any) => {
      const ou = `${q.id}/${m.id}`;
      if (!m.q.length) erreur(ou, "personne ne propose cette mesure");
      const porteurs: Porteur[] = m.q.map(([cle, extrait, autre]: [string, string, string?]) => {
        const num = autre ?? q.theme;
        compte.set(cle, (compte.get(cle) ?? 0) + 1);
        if (!personnes.some((p) => p.cle === cle)) erreur(ou, `personne inconnue « ${cle} »`);
        const l = themes.find((x) => x.num === num)?.candidats.find((c) => c["Personne (parti)"].startsWith(cle + " ("));
        const position = net(l?.["Position résumée"] ?? "");
        const place = position.toLowerCase().indexOf(net(extrait).toLowerCase());
        if (!l || /aucune position|texte du parti/i.test(l["Statut"])) erreur(ou, `${cle} n'a pas de position personnelle relevée sur le thème ${num}`);
        else if (place < 0) erreur(ou, `extrait « ${extrait} » introuvable dans la position de ${cle} (thème ${num})`);
        // Ce que propose le parti seul n'est jamais attribué à la personne (choix D-22 et D-23).
        const parti = position.search(/le parti (qu'(il|elle) préside )?propose|le plan du parti/);
        if (parti >= 0 && place > parti) erreur(ou, `l'extrait de ${cle} vient d'un texte de son parti`);
        return { cle, extrait: typo(extrait), theme: num, statut: l?.["Statut"] ?? "", docs: (l?.["Doc."] ?? "").split(/[ ;,]+/).filter((s) => /^SRC-\d+$/.test(s)) };
      });
      return { id: m.id, titre: typo(m.t), texte: typo(m.x), pour: avis(m.id, m.p), contre: avis(m.id, m.c), porteurs };
    });
    for (const k of Object.keys(q.args ?? {})) if (!servis.has(k)) erreur(q.id, `avis « ${k} » jamais utilisé`);
    if (mesures.length < REGLAGES_MESURES.minMesures) erreur(q.id, `seulement ${mesures.length} mesures`);
    if (new Set(mesures.map((m) => m.id)).size !== mesures.length) erreur(q.id, "deux mesures ont le même identifiant");
    for (const [cle, n] of compte) if (n > REGLAGES_MESURES.maxParPersonne) erreur(q.id, `${cle} porte ${n} mesures`);

    const visible = [q.titre, q.clair, ...[...mots].flat(), ...aujourdhui.map((a) => a.texte), ...mesures.flatMap((m) => [m.titre, m.texte, ...m.pour, ...m.contre])];
    for (const texte of visible) for (const [nom, motif] of INTERDITS) if (motif.test(texte)) erreur(q.id, `« ${nom} » serait visible avant le résultat : « ${texte} »`);

    return { id: q.id, theme: q.theme, titre: typo(q.titre), clair: typo(q.clair), explication: { mots: [...mots], aujourdhui }, mesures };
  });

  if (new Set(questions.map((q) => q.id)).size !== questions.length) erreur("quiz", "deux questions ont le même identifiant");
  if (erreurs.length) throw new Error(`ERREUR quiz des mesures :\n- ${erreurs.join("\n- ")}\nRelis le document du thème, puis corrige site/config/quiz-mesures-*.mjs.`);

  const hasard = personnes.map((p) => {
    const parts = questions.map((q) => q.mesures.filter((m) => m.porteurs.some((x) => x.cle === p.cle)).length / q.mesures.length).filter(Boolean);
    return parts.length ? Math.round((100 * parts.reduce((a, b) => a + b, 0)) / parts.length) : 0;
  }).filter(Boolean);

  return {
    questions,
    hasard: [Math.min(...hasard), Math.max(...hasard)],
    themes: themes.filter((t) => questions.some((q) => q.theme === t.num)).map((t) => ({ num: t.num, nom: nomTheme(t) })),
    personnes: personnes.map(({ cle, prenomNom, parti, slug, couleur }) => ({ cle, prenomNom, parti, slug, couleur })),
    reglages: REGLAGES_MESURES,
    miseAJour: SITE.miseAJour,
  };
}

export const donneesMesures = construire();
