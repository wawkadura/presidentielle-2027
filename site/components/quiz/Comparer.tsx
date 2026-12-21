"use client";

import { useEffect, useMemo, useState } from "react";
import Picto from "@/components/Picto";
import Icone from "@/components/Icone";
import type { DonneesQuiz, PersonneQuiz, Question } from "@/lib/quiz";
import { Axe, Comprendre, FichePosition, placeEnClair } from "./Morceaux";
import { melanger } from "./outils";

// Trois façons de voir ce que disent les candidats, sans note ni classement :
// les curseurs, la carte des positions, le face-à-face.

// --- 1. Les curseurs ---------------------------------------------------------
export function Curseurs({ d }: { d: DonneesQuiz }) {
  const [theme, setTheme] = useState<string>("");
  const liste = d.questions.filter((q) => !theme || q.theme === theme);
  const themes = d.themes.filter((t) => d.questions.some((q) => q.theme === t.num));
  return (
    <div>
      <div className="filtre-themes" role="group" aria-label="Choisir un thème">
        <button type="button" aria-pressed={theme === ""} onClick={() => setTheme("")}>Tous ({d.questions.length})</button>
        {themes.map((t) => (
          <button key={t.num} type="button" aria-pressed={theme === t.num} onClick={() => setTheme(t.num)} title={t.nom}>
            <Picto num={t.num} taille={18} /><span>{t.nom}</span>
          </button>
        ))}
      </div>
      <div className="curseurs-liste">
        {liste.map((q) => {
          const t = d.themes.find((x) => x.num === q.theme)!;
          return (
            <article key={q.id} className="curseur-vu curseur-carte">
              <p className="persp-theme"><Picto num={q.theme} taille={16} /> <a href={`/themes/${q.theme}/`}>{t.nom}</a></p>
              <h3>{q.titre}</h3>
              {q.enonce && <p className="aide">{q.enonce}</p>}
              {!q.quiz && <p className="hors-quiz">Pas dans le quiz : {q.horsQuiz}.</p>}
              <Axe q={q} d={d} />
              <details><summary>Comprendre ce débat : la situation actuelle, les mots, les arguments</summary><Comprendre q={q} date={d.miseAJour} /></details>
            </article>
          );
        })}
      </div>
    </div>
  );
}

// --- 2. La carte des positions -----------------------------------------------
const STATUTS: [RegExp, string, string][] = [
  [/programme/i, "prog", "Programme publié"],
  [/déclaration/i, "decl", "Déclaration publique"],
  [/presse/i, "presse", "Connu par la presse seulement"],
  [/texte du parti/i, "parti", "Texte du parti seulement, pas du candidat"],
  [/./, "rien", "Aucune position relevée"],
];
const statutDe = (s: string) => STATUTS.find(([r]) => r.test(/aucune position/i.test(s) ? "" : s)) ?? STATUTS[STATUTS.length - 1];

export function CartePositions({ d }: { d: DonneesQuiz }) {
  const [ordre, setOrdre] = useState<PersonneQuiz[]>(d.personnes);
  const [alpha, setAlpha] = useState(false);
  const [choix, setChoix] = useState<{ cle: string; theme: string } | null>(null);
  useEffect(() => { setOrdre(alpha ? d.personnes : melanger(d.personnes)); }, [alpha, d.personnes]);
  const p = choix && d.personnes.find((x) => x.cle === choix.cle);
  const t = choix && d.themes.find((x) => x.num === choix.theme);
  return (
    <div>
      <div className="commandes" role="group" aria-label="Ordre des candidats">
        <button type="button" aria-pressed={!alpha} onClick={() => { setAlpha(false); setOrdre(melanger(d.personnes)); }}>{alpha ? "Ordre tiré au sort" : "Retirer au sort"}</button>
        <button type="button" aria-pressed={alpha} onClick={() => setAlpha(true)}>Ordre alphabétique</button>
      </div>
      <div className="carte-defile">
        <table className="carte-positions">
          <thead>
            <tr>
              <td />
              {d.themes.map((x) => <th key={x.num} scope="col"><a href={`/themes/${x.num}/`} title={x.nom}><Picto num={x.num} taille={20} /><span className="sr-only">{x.nom}</span></a></th>)}
            </tr>
          </thead>
          <tbody>
            {ordre.map((pers) => (
              <tr key={pers.cle} style={{ "--c": pers.couleur } as React.CSSProperties}>
                <th scope="row">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/candidats/${pers.slug}.jpg`} alt="" width={30} height={30} loading="lazy" />
                  <a href={`/candidats/${pers.slug}/`}>{pers.cle}</a>
                </th>
                {d.themes.map((x) => {
                  const l = d.lignes[x.num]?.[pers.cle];
                  const [, classe, nom] = statutDe(l?.statut ?? "");
                  const actif = choix?.cle === pers.cle && choix.theme === x.num;
                  return (
                    <td key={x.num}>
                      <button type="button" className={`case case-${classe}${actif ? " actif" : ""}`} aria-pressed={actif}
                        aria-label={`${pers.prenomNom}, ${x.nom} : ${nom}${l?.chiffrage ? ", avec un chiffrage" : ""}`}
                        onClick={() => setChoix(actif ? null : { cle: pers.cle, theme: x.num })}>
                        {l?.chiffrage ? <b>€</b> : null}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="carte-legende">
        {STATUTS.map(([, classe, nom]) => <li key={classe}><span className={`case case-${classe}`} /> {nom}</li>)}
        <li><span className="case case-prog"><b>€</b></span> Un montant est annoncé</li>
      </ul>
      <div className="carte-detail" aria-live="polite">
        {p && t ? (
          <article className="detail" style={{ "--c": p.couleur } as React.CSSProperties}>
            <header>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/candidats/${p.slug}.jpg`} alt="" width={56} height={56} />
              <div><h3>{p.prenomNom}</h3><p><Picto num={t.num} taille={16} /> {t.nom}</p></div>
            </header>
            <FichePosition l={d.lignes[t.num]?.[p.cle]} />
            <p className="aide"><a href={`/themes/${t.num}/#candidats`}>Les 12 candidats sur ce thème</a> · <a href={`/candidats/${p.slug}/`}>Les 12 thèmes de {p.prenomNom}</a></p>
          </article>
        ) : <p className="aide">Touchez une case pour lire la position.</p>}
      </div>
    </div>
  );
}

// --- 3. Le face-à-face ---------------------------------------------------------
// Deux places sur un curseur : du même côté, en face, ou l'une des deux entre les deux.
const rapport = (va: number, vb: number) => (va * vb > 0 || va === vb ? "meme" : va * vb < 0 ? "face" : "nuance");

export function FaceAFace({ d }: { d: DonneesQuiz }) {
  const [a, setA] = useState(d.personnes[0].cle);
  const [b, setB] = useState(d.personnes[1].cle);
  useEffect(() => { const [x, y] = melanger(d.personnes); setA(x.cle); setB(y.cle); }, [d.personnes]);
  const pa = d.personnes.find((p) => p.cle === a)!, pb = d.personnes.find((p) => p.cle === b)!;

  const bilan = useMemo(() => {
    const paires = d.questions.map((q) => ({ q, va: q.positions.find((x) => x.cle === a)?.v, vb: q.positions.find((x) => x.cle === b)?.v }));
    const deux = paires.filter((x) => x.va !== undefined && x.vb !== undefined);
    return {
      paires,
      meme: deux.filter((x) => rapport(x.va!, x.vb!) === "meme").length,
      face: deux.filter((x) => rapport(x.va!, x.vb!) === "face").length,
      nuance: deux.filter((x) => rapport(x.va!, x.vb!) === "nuance").length,
      unSeul: paires.filter((x) => (x.va === undefined) !== (x.vb === undefined)).length,
    };
  }, [d.questions, a, b]);

  const choisir = (valeur: string, set: (s: string) => void, autre: string, nom: string) => (
    <label className="face-choix">
      <span>{nom}</span>
      <select value={valeur} onChange={(e) => set(e.target.value)}>
        {d.personnes.map((p) => <option key={p.cle} value={p.cle} disabled={p.cle === autre}>{p.prenomNom}</option>)}
      </select>
    </label>
  );
  const tete = (p: PersonneQuiz) => (
    <div className="face-tete" style={{ "--c": p.couleur } as React.CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/candidats/${p.slug}.jpg`} alt="" width={84} height={84} />
      <strong>{p.prenomNom}</strong><span>{p.parti}</span>
    </div>
  );

  return (
    <div className="face">
      <div className="face-choisir">
        {choisir(a, setA, b, "Première personne")}
        <button type="button" className="bouton bouton-clair" onClick={() => { const [x, y] = melanger(d.personnes); setA(x.cle); setB(y.cle); }}><Icone nom="des" taille={18} />Au hasard</button>
        {choisir(b, setB, a, "Deuxième personne")}
      </div>
      <div className="face-entete">{tete(pa)}<span className="face-vs">face à</span>{tete(pb)}</div>
      <ul className="face-bilan">
        <li><strong>{bilan.meme}</strong><span>curseur{bilan.meme > 1 ? "s" : ""} du même côté</span></li>
        <li><strong>{bilan.face}</strong><span>curseur{bilan.face > 1 ? "s" : ""} en face l&apos;un de l&apos;autre</span></li>
        {bilan.nuance > 0 && <li><strong>{bilan.nuance}</strong><span>où l&apos;un des deux est entre les deux</span></li>}
        <li className="face-bilan-gris"><strong>{bilan.unSeul}</strong><span>où une seule position est documentée</span></li>
      </ul>
      <p className="aide">Ce décompte ne porte que sur les {d.questions.length} curseurs, et seulement là où les documents placent les deux personnes. Ce n&apos;est pas une mesure de leur proximité politique.</p>

      {d.themes.map((t) => {
        const curseurs = bilan.paires.filter((x) => x.q.theme === t.num && (x.va !== undefined || x.vb !== undefined));
        return (
          <section key={t.num} className="face-theme">
            <h3><Picto num={t.num} taille={22} /><a href={`/themes/${t.num}/`}>{t.nom}</a></h3>
            <div className="face-deux">
              <div style={{ "--c": pa.couleur } as React.CSSProperties}><h4>{pa.cle}</h4><FichePosition l={d.lignes[t.num]?.[pa.cle]} court /></div>
              <div style={{ "--c": pb.couleur } as React.CSSProperties}><h4>{pb.cle}</h4><FichePosition l={d.lignes[t.num]?.[pb.cle]} court /></div>
            </div>
            {curseurs.length > 0 && (
              <ul className="face-curseurs">
                {curseurs.map(({ q, va, vb }) => {
                  const etat = va === undefined || vb === undefined ? "seul" : rapport(va, vb);
                  return (
                    <li key={q.id} className={`face-${etat}`}>
                      <span className="face-etat">{{ seul: "Une seule position", meme: "Même côté", face: "En face", nuance: "Entre les deux" }[etat]}</span>
                      <strong>{q.titre}</strong>
                      <span><b>{pa.cle}</b> : {va === undefined ? "pas de position relevée" : placeEnClair(q, va)}</span>
                      <span><b>{pb.cle}</b> : {vb === undefined ? "pas de position relevée" : placeEnClair(q, vb)}</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}

// --- La page entière (un seul composant : les données ne voyagent qu'une fois) ---
export default function Comparer({ d }: { d: DonneesQuiz }) {
  return (
    <>
      <nav className="comparer-nav" aria-label="Dans cette page">
        <a href="#curseurs"><Icone nom="tri" taille={22} /><strong>Les curseurs</strong><span>Qui est de quel côté, débat par débat</span></a>
        <a href="#carte"><Icone nom="grille" taille={22} /><strong>La carte des positions</strong><span>Qui a publié quoi, sur quel sujet</span></a>
        <a href="#face"><Icone nom="groupe" taille={22} /><strong>Le face-à-face</strong><span>Deux candidats, thème par thème</span></a>
      </nav>

      <section id="curseurs" className="comparer-bloc">
        <h2>Les curseurs</h2>
        <p className="aide">{d.questions.length} débats tirés des fiches. Pour chacun, deux directions, et les candidats placés du côté que disent les documents. Une personne absente d&apos;un côté n&apos;y est pas « contre » : sa position n&apos;est pas documentée. Le <a href="/quiz/">quiz</a> ne reprend que les {d.questions.filter((q) => q.quiz).length} débats où au moins {d.reglages.minPlaces} personnes sont placées, et pas toutes du même côté.</p>
        <Curseurs d={d} />
      </section>

      <section id="carte" className="comparer-bloc">
        <h2>La carte des positions</h2>
        <p className="aide">Une case par candidat et par thème. Elle ne dit pas si la position est bonne : elle dit d&apos;où on la connaît. Un programme publié engage plus qu&apos;une phrase rapportée par la presse.</p>
        <CartePositions d={d} />
      </section>

      <section id="face" className="comparer-bloc">
        <h2>Le face-à-face</h2>
        <p className="aide">Choisissez deux personnes. Vous voyez où elles sont du même côté, où elles sont en face, et leurs positions côte à côte sur les 12 thèmes.</p>
        <FaceAFace d={d} />
      </section>
    </>
  );
}
