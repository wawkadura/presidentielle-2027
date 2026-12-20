import Icone from "@/components/Icone";
import type { Question, PersonneQuiz, Ligne, Position } from "@/lib/quiz";

// Morceaux d'affichage communs au quiz et à la page « Comparer ».

const H = ({ html }: { html: string }) => <span dangerouslySetInnerHTML={{ __html: html }} />;

export function Visage({ p, taille = 40, lien = true, marque }: { p: PersonneQuiz; taille?: number; lien?: boolean; marque?: string }) {
  const dedans = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/candidats/${p.slug}.jpg`} alt="" width={taille} height={taille} loading="lazy" />
      <span>{p.cle}{marque}</span>
    </>
  );
  const style = { "--c": p.couleur, "--t": `${taille}px` } as React.CSSProperties;
  return lien
    ? <a className="visage" href={`/candidats/${p.slug}/`} title={`${p.prenomNom} (${p.parti})`} style={style}>{dedans}</a>
    : <span className="visage" title={`${p.prenomNom} (${p.parti})`} style={style}>{dedans}</span>;
}

// Un curseur : les deux directions, et les visages placés du côté que disent les documents.
export function Axe({ q, personnes, moi, vedette }: { q: Question; personnes: PersonneQuiz[]; moi?: number | null; vedette?: string }) {
  const de = (v: number) => q.positions.filter((x) => x.v === v);
  const absents = personnes.filter((p) => !q.positions.some((x) => x.cle === p.cle));
  const groupe = (liste: Position[]) => liste.length
    ? (
      <ul className="axe-visages">
        {liste.map((x) => {
          const p = personnes.find((y) => y.cle === x.cle)!;
          return <li key={x.cle} className={vedette === x.cle ? "vedette" : vedette ? "discret" : undefined}><Visage p={p} marque={x.reserve ? " *" : undefined} /></li>;
        })}
      </ul>
    )
    : <p className="axe-vide">Personne, dans les documents lus</p>;
  const milieu = de(0);
  const reserves = q.positions.filter((x) => x.reserve);
  return (
    <div className={`axe axe-${q.type}`}>
      <div className={`axe-cotes${milieu.length ? " avec-milieu" : ""}`}>
        <div className="axe-cote axe-g"><p className="axe-texte">{q.gauche}</p>{groupe(de(-2))}</div>
        {milieu.length > 0 && <div className="axe-cote axe-m"><p className="axe-texte">Entre les deux</p>{groupe(milieu)}</div>}
        <div className="axe-cote axe-d"><p className="axe-texte">{q.droite}</p>{groupe(de(2))}</div>
      </div>
      <div className="axe-piste" aria-hidden="true">
        <i /><i /><i /><i /><i />
        {moi !== null && moi !== undefined && <span className="axe-moi" style={{ "--x": `${(moi + 2) * 25}%` } as React.CSSProperties}>Vous</span>}
      </div>
      {moi !== null && moi !== undefined && <p className="sr-only">Votre réponse : {moi < 0 ? "du côté gauche" : moi > 0 ? "du côté droit" : "entre les deux"}.</p>}
      {absents.length > 0 && (
        <div className="axe-absents">
          <span>Pas de position relevée sur ce point :</span>
          <ul>{absents.map((p) => <li key={p.cle}><Visage p={p} taille={26} /></li>)}</ul>
        </div>
      )}
      {reserves.map((x) => <p key={x.cle} className="axe-reserve">* {x.cle} : {x.reserve}</p>)}
    </div>
  );
}

const ICONES: Record<string, [string, string]> = {
  "Ce que c'est": ["info", ""], "Qui la défend": ["groupe", ""], "Arguments pour": ["pour", "pour"],
  "Objections": ["contre", "contre"], "Évaluations publiées": ["stat", ""], "Ce qu'on ne sait pas": ["inconnu", "inconnu"],
};

// Les rubriques d'une option, reprises du document : toujours les arguments ET les objections.
export function Arguments({ q, sansQui = false }: { q: Question; sansQui?: boolean }) {
  return (
    <div className="arguments">
      {q.options.map((o) => (
        <section key={o.lettre}>
          <h4><span className="option-lettre">{o.lettre}</span>{o.titre}</h4>
          <dl className="option-champs">
            {o.rubriques.filter(([k]) => !(sansQui && k === "Qui la défend")).map(([k, html]) => (
              <div key={k} className={ICONES[k]?.[1]}>
                <dt><Icone nom={ICONES[k]?.[0] ?? "info"} taille={18} /> {k}</dt>
                <dd><H html={html} /></dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <p className="arguments-source">Texte repris de la fiche du thème, partie « Les options en débat ». <a href={`/themes/${q.theme}/#options`}>Voir toutes les options</a></p>
    </div>
  );
}

const CHAMPS: [keyof Ligne, string][] = [["position", "Position résumée"], ["phare", "Mesure phare"], ["chiffrage", "Chiffrage annoncé"], ["source", "Source primaire"], ["date", "Date"]];

// La ligne d'une personne sur un thème : la même grille pour tous.
export function FichePosition({ l, court = false }: { l?: Ligne; court?: boolean }) {
  if (!l || !l.position || /aucune position/i.test(l.statut)) return <p className="manque">Aucune position relevée dans les sources sur ce thème.</p>;
  return (
    <div className="fiche-position">
      <dl>
        {CHAMPS.slice(0, court ? 3 : 5).map(([k, nom]) => (
          <div key={k} className={l[k] ? "" : "manque"}>
            <dt>{nom}</dt>
            <dd>{(l[k] as string) || "Non documenté dans les sources"}</dd>
          </div>
        ))}
      </dl>
      <p className="fiche-pied">
        <span className="statut">{l.statut}</span>
        {l.docs.map((s) => <a key={s} className="src" href={`/sources/#${s}`}>{s}</a>)}
      </p>
    </div>
  );
}

// Petite courbe sans axe, pour rappeler la tendance d'un indicateur.
export function Courbe({ points }: { points: [number, number][] }) {
  if (points.length < 2) return null;
  const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(0, ...ys), y1 = Math.max(...ys);
  const X = (x: number) => ((x - x0) / (x1 - x0 || 1)) * 196 + 2;
  const Y = (y: number) => 54 - ((y - y0) / (y1 - y0 || 1)) * 50;
  const d = points.map((p, i) => `${i ? "L" : "M"}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join(" ");
  const dernier = points.at(-1)!;
  return (
    <svg className="courbe" viewBox="0 0 200 58" role="img" aria-label={`Évolution de ${x0} à ${x1}`}>
      <path d={`${d} L${X(x1)} 56 L${X(x0)} 56 Z`} className="courbe-fond" />
      <path d={d} className="courbe-trait" />
      <circle cx={X(dernier[0])} cy={Y(dernier[1])} r="3" className="courbe-point" />
    </svg>
  );
}
