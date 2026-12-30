"use client";

import { useState } from "react";
import Icone from "@/components/Icone";
import type { DonneesQuiz, Question, PersonneQuiz, Ligne, Position } from "@/lib/quiz";
import { LIBELLES_ACCORD } from "./outils";

// Morceaux d'affichage communs au quiz et à la page « Comparer ».

const H = ({ html }: { html: string }) => <span dangerouslySetInnerHTML={{ __html: html }} />;

export function Visage({ p, taille = 40, lien = true, marque, action, ouvert }: {
  p: PersonneQuiz; taille?: number; lien?: boolean; marque?: string; action?: () => void; ouvert?: boolean;
}) {
  const dedans = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/candidats/${p.slug}.jpg`} alt="" width={taille} height={taille} loading="lazy" />
      <span>{p.cle}{marque}</span>
    </>
  );
  const style = { "--c": p.couleur, "--t": `${taille}px` } as React.CSSProperties;
  const titre = `${p.prenomNom} (${p.parti})`;
  if (action) return <button type="button" className="visage" title={`${titre} : voir ce que disent les documents`} aria-expanded={ouvert} onClick={action} style={style}>{dedans}</button>;
  return lien
    ? <a className="visage" href={`/candidats/${p.slug}/`} title={titre} style={style}>{dedans}</a>
    : <span className="visage" title={titre} style={style}>{dedans}</span>;
}

// Où le document place une personne, en clair : « Plutôt : … », « Tout à fait d'accord »…
export function placeEnClair(q: Question, v: number): string {
  if (q.type === "accord") return LIBELLES_ACCORD[v + 2];
  if (v === 0) return "Entre les deux";
  return `${Math.abs(v) === 2 ? "Tout à fait" : "Plutôt"} : ${v < 0 ? q.gauche : q.droite}`;
}

// Ce que les documents disent d'une personne sur un curseur : sa place, la preuve, puis sa position sur tout le thème.
function CeQuIlDit({ q, d, p, fermer }: { q: Question; d: DonneesQuiz; p: PersonneQuiz; fermer: () => void }) {
  const pos = q.positions.find((x) => x.cle === p.cle);
  const ligne = d.lignes[q.theme]?.[p.cle];
  const theme = d.themes.find((t) => t.num === q.theme)!;
  return (
    <section className="qui-dit" style={{ "--c": p.couleur } as React.CSSProperties} aria-label={`${p.prenomNom}, sur ce curseur`}>
      <header>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/candidats/${p.slug}.jpg`} alt="" width={52} height={52} />
        <div>
          <h4>{p.prenomNom}</h4>
          <p>{pos ? placeEnClair(q, pos.v) : "Pas de position relevée sur ce point"}</p>
        </div>
        <button type="button" className="bouton bouton-clair" onClick={fermer}>Fermer</button>
      </header>
      {pos ? (
        <>
          <div className="qui-dit-bloc">
            <h5>Ce que les documents relèvent, sur cette question</h5>
            {pos.cite ? <p className="qui-dit-cite"><H html={pos.cite} /></p> : <p className="qui-dit-cite">« {pos.fiche} »</p>}
            <p className="arguments-source">
              {pos.cite ? <>Fiche du thème, option {pos.opt}, rubrique « Qui la défend ».</> : <>Extrait de sa position publiée sur ce thème.</>}
              {" "}<a href={`/themes/${q.theme}/#options`}>Voir la fiche et ses sources</a>
            </p>
          </div>
          {pos.nuance && <p className="qui-dit-nuance"><strong>{pos.v === 0 ? "Pourquoi « entre les deux »" : Math.abs(pos.v) === 1 ? "Pourquoi « plutôt »" : "À savoir"}.</strong> {pos.nuance}</p>}
          {pos.reserve && <p className="qui-dit-nuance"><strong>Réserve.</strong> {pos.reserve}</p>}
        </>
      ) : (
        <p className="qui-dit-nuance">Les documents lus ne disent pas de quel côté {p.prenomNom} se place sur cette question. Ce n&apos;est ni un accord ni un désaccord.</p>
      )}
      <div className="qui-dit-bloc">
        <h5>Sa position sur tout le thème « {theme.nom} »</h5>
        <FichePosition l={ligne} />
      </div>
      <p className="arguments-source"><a href={`/candidats/${p.slug}/`}>Toutes les positions : {p.prenomNom}</a></p>
    </section>
  );
}

// Un curseur : les deux directions, et les visages placés là où les documents les mettent.
// Cinq places, comme pour le lecteur : tout à fait, plutôt, entre les deux, plutôt, tout à fait.
// Un visage se touche : on lit alors ce que la personne dit sur cette question.
const CRANS = ["Tout à fait", "Plutôt", "Entre les deux", "Plutôt", "Tout à fait"];

export function Axe({ q, d, moi, vedette }: { q: Question; d: DonneesQuiz; moi?: number | null; vedette?: string }) {
  const [qui, setQui] = useState<string | null>(null);
  const personnes = d.personnes;
  const de = (v: number) => q.positions.filter((x) => x.v === v);
  const absents = personnes.filter((p) => !q.positions.some((x) => x.cle === p.cle));
  const toucher = (cle: string) => setQui((x) => (x === cle ? null : cle));
  const visages = (liste: Position[]) => (
    <ul className="axe-visages">
      {liste.map((x) => {
        const p = personnes.find((y) => y.cle === x.cle)!;
        return <li key={x.cle} className={vedette === x.cle ? "vedette" : vedette ? "discret" : undefined}><Visage p={p} marque={x.reserve ? " *" : undefined} action={() => toucher(x.cle)} ouvert={qui === x.cle} /></li>;
      })}
    </ul>
  );
  const reserves = q.positions.filter((x) => x.reserve);
  const ouvert = qui ? personnes.find((p) => p.cle === qui) : undefined;
  const aMoi = moi !== null && moi !== undefined;
  // Une frise à cinq crans, à distance égale : les visages au-dessus du trait, « Vous » sur le trait.
  return (
    <div className={`axe axe-${q.type}`}>
      <div className="axe-poles">
        <p className="axe-pole axe-pole-g">{q.gauche}</p>
        <p className="axe-pole axe-pole-d">{q.droite}</p>
      </div>
      <div className="axe-frise">
        <div className="axe-cols">
          {CRANS.map((_, i) => {
            const v = i - 2;
            const liste = de(v);
            return (
              <div key={v} className={`axe-col axe-col-${v < 0 ? "g" : v > 0 ? "d" : "m"}`}>
                {liste.length > 0 && <><span className="sr-only">{placeEnClair(q, v)} :</span>{visages(liste)}</>}
              </div>
            );
          })}
        </div>
        <div className="axe-piste" aria-hidden="true">
          <i /><i /><i /><i /><i />
          {aMoi && <span className="axe-moi" style={{ "--x": `${10 + (moi + 2) * 20}%` } as React.CSSProperties}>Vous</span>}
        </div>
        <ol className="axe-crans" aria-hidden="true">
          {CRANS.map((c, i) => <li key={i} className={aMoi && moi + 2 === i ? "ici" : undefined}>{c}</li>)}
        </ol>
      </div>
      {moi !== null && moi !== undefined && <p className="sr-only">Votre réponse : {placeEnClair(q, moi)}.</p>}
      {absents.length > 0 && (
        <div className="axe-absents">
          <span>Pas de position relevée sur ce point :</span>
          <ul>{absents.map((p) => <li key={p.cle}><Visage p={p} taille={26} action={() => toucher(p.cle)} ouvert={qui === p.cle} /></li>)}</ul>
        </div>
      )}
      {reserves.map((x) => <p key={x.cle} className="axe-reserve">* {x.cle} : {x.reserve}</p>)}
      {ouvert ? <CeQuIlDit q={q} d={d} p={ouvert} fermer={() => setQui(null)} /> : <p className="axe-astuce"><Icone nom="oeil" taille={15} /> Touchez un visage pour lire ce que la personne dit sur cette question.</p>}
    </div>
  );
}

// La situation actuelle en France sur la question, en phrases simples, chaque fait retrouvé dans la fiche du thème.
export function Aujourdhui({ q, date }: { q: { theme: string; explication: Pick<Question["explication"], "aujourdhui"> }; date: string }) {
  const parties = [...new Set(q.explication.aujourdhui.map((a) => a.partie))];
  return (
    <section className="aujourdhui">
      <h3><Icone nom="loi" taille={20} /> Aujourd&apos;hui en France</h3>
      <ul>{q.explication.aujourdhui.map((a) => <li key={a.texte}>{a.texte}</li>)}</ul>
      <p className="arguments-source">Résumé simplifié de la fiche du thème ({parties.map((x) => `« ${x} »`).join(", ")}), à jour au {date}. <a href={`/themes/${q.theme}/`}>Lire la fiche et ses sources</a></p>
    </section>
  );
}

// Les mots de la question, expliqués en une phrase.
export function Mots({ q }: { q: { explication: Pick<Question["explication"], "mots"> } }) {
  return (
    <dl className="mots">
      {q.explication.mots.map(([mot, sens]) => <div key={mot}><dt>{mot}</dt><dd>{sens}</dd></div>)}
    </dl>
  );
}

// Les arguments en clair : pour chaque côté, ce que disent ses défenseurs, puis ce qu'on leur répond.
// Le texte complet de la fiche reste à un clic.
export function ArgumentsSimples({ q, sansQui = false }: { q: Question; sansQui?: boolean }) {
  const vide = <li className="manque">Rien de relevé dans la fiche du thème.</li>;
  return (
    <div className="args">
      <div className={`args-cotes${q.explication.cotes.length > 1 ? " deux" : ""}`}>
        {q.explication.cotes.map((c) => (
          <section key={c.titre}>
            <h4>{c.titre}</h4>
            <div className="args-pour"><h5><Icone nom="pour" taille={16} /> Ceux qui sont pour disent</h5><ul>{c.pour.length ? c.pour.map((x) => <li key={x}>{x}</li>) : vide}</ul></div>
            <div className="args-contre"><h5><Icone nom="contre" taille={16} /> Ce qu&apos;on leur répond</h5><ul>{c.contre.length ? c.contre.map((x) => <li key={x}>{x}</li>) : vide}</ul></div>
          </section>
        ))}
      </div>
      <details className="args-complet">
        <summary>Le texte complet de la fiche, avec les chiffres et les sources</summary>
        <Arguments q={q} sansQui={sansQui} />
      </details>
    </div>
  );
}

// Tout pour comprendre un curseur, hors du quiz : la question en clair, un exemple, la situation actuelle, les mots, les arguments.
export function Comprendre({ q, date }: { q: Question; date: string }) {
  return (
    <div className="comprendre">
      <p className="comprendre-question">{q.explication.question}</p>
      <p className="exemple"><strong>Un exemple.</strong> {q.explication.exemple}</p>
      <Aujourdhui q={q} date={date} />
      <h4 className="comprendre-titre">Les mots</h4>
      <Mots q={q} />
      <h4 className="comprendre-titre">Les arguments, des deux côtés</h4>
      <ArgumentsSimples q={q} />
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
