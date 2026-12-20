import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import Graphe from "@/components/Graphe";
import Candidats from "@/components/Candidats";
import Picto from "@/components/Picto";
import Icone from "@/components/Icone";
import { QuiDecide, ChiffresBase, Frise, Contraintes, Options, Questions, IdeesRecues } from "@/components/Schemas";
import { themes, nomTheme, type Section } from "@/lib/data";
import { infosCandidats } from "@/lib/infos";

export function generateStaticParams() {
  return themes.map((t) => ({ id: t.num }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = themes.find((x) => x.num === id);
  return { title: t ? nomTheme(t) : "Thème" };
}

// Toutes les pages de thème ont la même structure, dans le même ordre.
const num = (s: Section) => (s.titre.match(/^(\d+)\./) || [])[1];
const sansNum = (s: Section) => s.titre.replace(/^\d+\.\s*/, "");
const ICONE_SOMMAIRE: Record<string, string> = { etat: "info", chiffres: "stat", options: "balance", candidats: "urne", comparer: "question", sources: "fiche" };
const REPLIEE = (s: Section) => num(s) === "10" || /^Lacunes/.test(s.titre);

export default async function PageTheme({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const i = themes.findIndex((x) => x.num === id);
  const t = themes[i];
  if (!t) notFound();
  const sections = t.fiche.sections;
  const S = (n: string) => sections.find((s) => num(s) === n);
  const SCHEMA: Record<string, (p: { md: string }) => React.ReactNode> = { "2": QuiDecide, "3": ChiffresBase, "4": Frise, "5": Contraintes, "8": Questions, "9": IdeesRecues };
  const ICONES: Record<string, string> = { "1": "info", "2": "institution", "3": "stat", "4": "calendrier", "5": "outils", "8": "question", "9": "bulle" };
  const bloc = (s?: Section) => {
    if (!s) return null;
    const C = SCHEMA[num(s) ?? ""];
    return (
      <div key={s.titre} className="sous-partie">
        <h3><span className="h-icone"><Icone nom={ICONES[num(s) ?? ""] ?? "info"} taille={20} /></span>{sansNum(s)}</h3>
        {C ? <C md={s.md} /> : <Markdown md={s.md} />}
      </div>
    );
  };
  const etat = ["1", "3", "2", "4", "5"].map(S).filter(Boolean) as Section[];
  const options = sections.filter((s) => num(s) === "6");
  const positions = sections.find((s) => num(s) === "7");
  const comparer = sections.filter((s) => ["8", "9"].includes(num(s) ?? ""));
  const autres = sections.filter((s) => !num(s) && !REPLIEE(s));
  const repliees = sections.filter(REPLIEE);
  const precedent = themes[i - 1], suivant = themes[i + 1];

  const sommaire = [
    ["etat", "État des lieux"],
    ...(t.graphes.length ? [["chiffres", "Les chiffres"]] : []),
    ...(options.length ? [["options", "Les options en débat"]] : []),
    ["candidats", "Les candidats"],
    ...(comparer.length ? [["comparer", "Pour comparer"]] : []),
    ["sources", "Sources et limites"],
  ];

  return (
    <article className="theme">
      <header className="theme-tete">
        <div className="theme-tete-in">
          <a className="retour" href="/themes/">Tous les thèmes</a>
          <div className="theme-titre">
            <span className="theme-picto"><Picto num={t.num} taille={44} /></span>
            <h1>{nomTheme(t)}</h1>
          </div>
          {t.graphes.length > 0 && (
            <ul className="theme-cles">
              {t.graphes.slice(0, 4).map((g) => {
                const p = g.series[0].points.at(-1)!;
                return (
                  <li key={g.id}>
                    <a href={`#graphe-${g.id}`}>
                      <strong>{p[1].toLocaleString("fr-FR", { maximumFractionDigits: 1 })}{g.unite.length <= 12 && <small> {g.unite}</small>}</strong>
                      <span>{g.titre}{g.series.length > 1 ? ` : ${g.series[0].nom}` : ""}{g.unite.length > 12 ? ` (${g.unite})` : ""}, {p[0]}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
          <p className="theme-resume">
            {t.candidats.length} candidats comparés avec la même grille
            {t.graphes.length ? `, ${t.graphes.length} graphes de données officielles` : ""}.
          </p>
        </div>
      </header>

      <div className="theme-corps">
        <nav className="sommaire" aria-label="Dans ce thème">
          <p>Dans ce thème</p>
          <ol>{sommaire.map(([ancre, nom]) => <li key={ancre}><a href={`#${ancre}`}><Icone nom={ICONE_SOMMAIRE[ancre]} taille={16} />{nom}</a></li>)}</ol>
        </nav>

        <div className="theme-contenu">
          <section id="etat" className="partie">
            <h2><span className="h2-icone"><Icone nom="info" taille={26} /></span>État des lieux</h2>
            {[...etat, ...autres].map(bloc)}
          </section>

          {t.graphes.length > 0 && (
            <section id="chiffres" className="partie partie-large">
              <h2><span className="h2-icone"><Icone nom="stat" taille={26} /></span>Les chiffres</h2>
              <p className="aide">Des indicateurs officiels, sur toute la période disponible. Changez les années, masquez une courbe, survolez pour lire une valeur.</p>
              {t.graphes.map((g) => <Graphe key={g.id} g={g} />)}
            </section>
          )}

          {options.length > 0 && (
            <section id="options" className="partie options partie-large">
              <h2><span className="h2-icone"><Icone nom="balance" taille={26} /></span>Les options en débat</h2>
              {options.map((s) => <Options key={s.titre} md={s.md} />)}
            </section>
          )}

          <section id="candidats" className="partie partie-large">
            <h2><span className="h2-icone"><Icone nom="urne" taille={26} /></span>Ce que propose chaque candidat</h2>
            <p className="aide">Même bulletin pour chacun. « Non documenté dans les sources » veut dire qu&apos;aucune source ne donne l&apos;information : ce n&apos;est pas un jugement.</p>
            <Candidats liste={t.candidats} infos={infosCandidats} />
            {positions && <details><summary>Notes sur ces positions</summary><Markdown md={positions.md} /></details>}
          </section>

          {comparer.length > 0 && (
            <section id="comparer" className="partie">
              <h2><span className="h2-icone"><Icone nom="question" taille={26} /></span>Pour comparer par vous-même</h2>
              {comparer.map(bloc)}
            </section>
          )}

          <section id="sources" className="partie">
            <h2><span className="h2-icone"><Icone nom="fiche" taille={26} /></span>Sources et limites</h2>
            <p className="aide">Fiche de référence : <a className="src" href={`/sources/#${t.fiche.id}`}>{t.fiche.id}</a>. Ce qui manque ou reste à vérifier est dit ici.</p>
            {repliees.map((s) => <details key={s.titre}><summary>{sansNum(s)}</summary><Markdown md={s.md} /></details>)}
            {t.complements.map((c) => <details key={c.id + c.titre}><summary>Document complémentaire : {c.titre}</summary><Markdown md={c.md} /></details>)}
          </section>

          <nav className="suite" aria-label="Autres thèmes">
            {precedent ? <a href={`/themes/${precedent.num}/`}><span>Thème précédent</span>{nomTheme(precedent)}</a> : <span />}
            {suivant ? <a href={`/themes/${suivant.num}/`} className="suite-droite"><span>Thème suivant</span>{nomTheme(suivant)}</a> : <span />}
          </nav>
        </div>
      </div>
    </article>
  );
}
