import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import Graphe from "@/components/Graphe";
import Candidats from "@/components/Candidats";
import Picto from "@/components/Picto";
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
const REPLIEE = (s: Section) => num(s) === "10" || /^Lacunes/.test(s.titre);

export default async function PageTheme({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const i = themes.findIndex((x) => x.num === id);
  const t = themes[i];
  if (!t) notFound();
  const sections = t.fiche.sections;
  const etat = sections.filter((s) => ["1", "2", "3", "4", "5"].includes(num(s) ?? ""));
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
          <p className="theme-resume">
            {t.candidats.length} candidats comparés avec la même grille
            {t.graphes.length ? `, ${t.graphes.length} graphes de données officielles` : ""}.
          </p>
        </div>
      </header>

      <div className="theme-corps">
        <nav className="sommaire" aria-label="Dans ce thème">
          <p>Dans ce thème</p>
          <ol>{sommaire.map(([ancre, nom]) => <li key={ancre}><a href={`#${ancre}`}>{nom}</a></li>)}</ol>
        </nav>

        <div className="theme-contenu">
          <section id="etat" className="partie">
            <h2>État des lieux</h2>
            {[...etat, ...autres].map((s) => (
              <div key={s.titre} className="sous-partie"><h3>{sansNum(s)}</h3><Markdown md={s.md} /></div>
            ))}
          </section>

          {t.graphes.length > 0 && (
            <section id="chiffres" className="partie partie-large">
              <h2>Les chiffres</h2>
              <p className="aide">Des indicateurs officiels, sur toute la période disponible. Changez les années, masquez une courbe, survolez pour lire une valeur.</p>
              {t.graphes.map((g) => <Graphe key={g.id} g={g} />)}
            </section>
          )}

          {options.length > 0 && (
            <section id="options" className="partie options">
              <h2>Les options en débat</h2>
              <p className="aide">Chaque option avec ses arguments et ses critiques, dans le même format.</p>
              {options.map((s) => <Markdown key={s.titre} md={s.md} />)}
            </section>
          )}

          <section id="candidats" className="partie partie-large">
            <h2>Ce que propose chaque candidat</h2>
            <p className="aide">Même bulletin pour chacun. « Non documenté dans les sources » veut dire qu&apos;aucune source ne donne l&apos;information : ce n&apos;est pas un jugement.</p>
            <Candidats liste={t.candidats} infos={infosCandidats} />
            {positions && <details><summary>Notes sur ces positions</summary><Markdown md={positions.md} /></details>}
          </section>

          {comparer.length > 0 && (
            <section id="comparer" className="partie">
              <h2>Pour comparer par vous-même</h2>
              {comparer.map((s) => <div key={s.titre} className="sous-partie"><h3>{sansNum(s)}</h3><Markdown md={s.md} /></div>)}
            </section>
          )}

          <section id="sources" className="partie">
            <h2>Sources et limites</h2>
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
