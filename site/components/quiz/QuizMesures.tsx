"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Picto from "@/components/Picto";
import Icone from "@/components/Icone";
import type { DonneesMesures, Mesure, QuestionMesures } from "@/lib/quiz-mesures";
import { Aujourdhui, Mots, Visage } from "./Morceaux";
import { melanger, pourcent } from "./outils";

// Le quiz par programme (« quiz des mesures » dans le code). Les noms ne sont affichés qu'à l'étape « résultat ».
// Tout est gardé dans le navigateur (localStorage) : aucune réponse n'est envoyée.
const CLE = "presidentielle-2027-quiz-mesures-v1";
type Etape = "accueil" | "themes" | "questions" | "resultat";
type Choix = { prefere: string | null; aussi: string[]; rejette: string[] } | null; // null = question passée
type Etat = { themes: string[]; choix: Record<string, Choix>; ordre: Record<string, string[]> };
type Personne = DonneesMesures["personnes"][number];
type Commune = { q: QuestionMesures; gain: number; rejet: boolean };
type Score = { p: Personne; communes: Commune[]; preferees: number; aussi: number; rejets: number; part: number };

const VIDE: Etat = { themes: [], choix: {}, ordre: {} };
const s = (n: number) => (n > 1 ? "s" : "");

// Pour chaque personne : les questions répondues où elle propose au moins une mesure,
// et ce que le lecteur a pris parmi ces mesures (1 = sa préférée, 0,5 = « me va aussi »),
// moins 0,5 s'il en a rejeté une. Le total peut donc être négatif.
function calculer(d: DonneesMesures, questions: QuestionMesures[], choix: Etat["choix"]): Score[] {
  return d.personnes.map((p) => {
    const communes: Commune[] = [];
    for (const q of questions) {
      const c = choix[q.id];
      const siennes = q.mesures.filter((m) => m.porteurs.some((x) => x.cle === p.cle)).map((m) => m.id);
      if (!c || !siennes.length) continue;
      communes.push({
        q,
        gain: c.prefere && siennes.includes(c.prefere) ? 1 : siennes.some((id) => c.aussi.includes(id)) ? d.reglages.poidsAussi : 0,
        rejet: siennes.some((id) => c.rejette.includes(id)),
      });
    }
    return {
      p, communes,
      preferees: communes.filter((c) => c.gain === 1).length,
      aussi: communes.filter((c) => c.gain > 0 && c.gain < 1).length,
      rejets: communes.filter((c) => c.rejet).length,
      part: communes.length ? communes.reduce((a, c) => a + c.gain - (c.rejet ? d.reglages.poidsRejet : 0), 0) / communes.length : 0,
    };
  });
}

export default function QuizMesures({ d }: { d: DonneesMesures }) {
  const [etape, setEtape] = useState<Etape>("accueil");
  const [etat, setEtat] = useState<Etat>(VIDE);
  const [numero, setNumero] = useState(0);
  const [charge, setCharge] = useState(false);
  const haut = useRef<HTMLDivElement>(null);
  const premier = useRef(true);

  useEffect(() => {
    // Une question ou une mesure retirée depuis la dernière visite est oubliée.
    const neuf: Etat = { themes: d.themes.map((t) => t.num), choix: {}, ordre: {} };
    try {
      const brut = JSON.parse(localStorage.getItem(CLE) ?? "null");
      if (brut && Array.isArray(brut.themes) && brut.choix) {
        neuf.themes = brut.themes.filter((t: string) => d.themes.some((x) => x.num === t));
        for (const q of d.questions) {
          const ids = q.mesures.map((m) => m.id);
          const c = brut.choix[q.id];
          if (c === null) neuf.choix[q.id] = null;
          else if (c) {
            const prefere = ids.includes(c.prefere) ? c.prefere : null;
            const aussi = (Array.isArray(c.aussi) ? c.aussi : []).filter((x: string) => ids.includes(x) && x !== prefere);
            const rejette = (Array.isArray(c.rejette) ? c.rejette : []).filter((x: string) => ids.includes(x) && x !== prefere && !aussi.includes(x));
            if (prefere || aussi.length || rejette.length) neuf.choix[q.id] = { prefere, aussi, rejette };
          }
          const o = brut.ordre?.[q.id];
          if (Array.isArray(o) && o.length === ids.length && ids.every((x) => o.includes(x))) neuf.ordre[q.id] = o;
        }
      }
    } catch { /* stockage indisponible : le quiz marche quand même */ }
    // L'ordre des mesures est tiré au hasard, puis gardé pour s'y retrouver en revenant en arrière.
    for (const q of d.questions) neuf.ordre[q.id] ??= melanger(q.mesures.map((m) => m.id));
    setEtat(neuf);
    // Venu de la page /quiz/, qui a déjà tout expliqué : on ouvre la première étape.
    if (!Object.keys(neuf.choix).length && location.hash === "#commencer") setEtape("themes");
    setCharge(true);
  }, [d]);
  useEffect(() => {
    if (!charge) return;
    try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch { /* idem */ }
  }, [etat, charge]);
  useEffect(() => {
    if (premier.current) { premier.current = false; return; }
    haut.current?.scrollIntoView({ block: "start" });
  }, [etape, numero]);

  const questions = useMemo(() => d.questions.filter((q) => etat.themes.includes(q.theme)), [d.questions, etat.themes]);
  const reponses = questions.filter((q) => etat.choix[q.id]).length;
  const assez = reponses >= d.reglages.minReponses;
  const commence = Object.keys(etat.choix).length > 0;
  const nbMesures = d.questions.reduce((a, q) => a + q.mesures.length, 0);

  const effacer = () => {
    setEtat({ themes: d.themes.map((t) => t.num), choix: {}, ordre: Object.fromEntries(d.questions.map((q) => [q.id, melanger(q.mesures.map((m) => m.id))])) });
    setNumero(0); setEtape("themes");
  };
  const reprendre = () => {
    const suivante = questions.findIndex((q) => !(q.id in etat.choix));
    if (suivante >= 0) { setNumero(suivante); setEtape("questions"); } else setEtape(questions.length ? "resultat" : "themes");
  };
  const repondre = (c: Choix) => {
    setEtat((e) => ({ ...e, choix: { ...e.choix, [questions[numero].id]: c } }));
    if (numero + 1 < questions.length) setNumero(numero + 1); else setEtape("resultat");
  };

  return (
    <div className="quiz" ref={haut}>
      {etape !== "accueil" && (
        <p className="quiz-local"><Icone nom="verif" taille={18} /><span><strong>Tout reste sur cet appareil.</strong> Vos réponses ne sont envoyées ni au site, ni à personne.</span></p>
      )}

      {etape === "accueil" && (
        <header className="quiz-accueil">
          <p className="quiz-sur"><a href="/quiz/">Les deux quiz</a> · Quiz par programme</p>
          <h1>Choisissez des mesures, pas des noms</h1>
          <p className="quiz-chapo">{d.questions.length} questions, {nbMesures} mesures proposées par les candidats. Dites celles que vous aimez et celles que vous n&apos;aimez pas : vous saurez à la fin qui les propose.</p>
          <ul className="quiz-promesses">
            <li><Icone nom="inconnu" taille={26} /><strong>Les noms sont cachés</strong><span>Aucun nom ni parti avant le résultat. L&apos;ordre des mesures est tiré au hasard.</span></li>
            <li><Icone nom="balance" taille={26} /><strong>De quoi se faire un avis</strong><span>La situation actuelle, ce que change chaque mesure, et les avis pour et contre relevés.</span></li>
            <li><Icone nom="verif" taille={26} /><strong>Rien ne sort de votre appareil</strong><span>Vos choix restent dans votre navigateur. Le site ne les reçoit pas.</span></li>
          </ul>
          <div className="quiz-actions">
            {charge && commence ? (
              <>
                <button type="button" className="bouton" onClick={reprendre}>{assez && questions.every((q) => q.id in etat.choix) ? "Revoir mon résultat" : "Reprendre où j'en étais"}</button>
                <button type="button" className="bouton bouton-clair" onClick={effacer}>Recommencer à zéro</button>
              </>
            ) : <button type="button" className="bouton" disabled={!charge} onClick={() => setEtape("themes")}>Commencer</button>}
          </div>
          <p className="aide">Vous pouvez ne garder que les sujets qui vous intéressent, et vous arrêter dès {d.reglages.minReponses} réponses. Ce quiz n&apos;est pas un conseil de vote. <a href="/methodologie/#quiz-mesures">Comment il est fait</a></p>
          <p className="aide">Vous préférez donner votre avis sur les grands débats ? <a href="/quiz-curseurs/">Faire le quiz par curseurs</a></p>
        </header>
      )}

      {etape === "themes" && (
        <section className="quiz-etape">
          <p className="quiz-sur">Avant de commencer</p>
          <h1>Quels sujets voulez-vous garder ?</h1>
          <p className="quiz-chapo">Tous sont choisis. Touchez un sujet pour l&apos;enlever ou le remettre.</p>
          <ul className="priorites">
            {d.themes.map((t) => {
              const garde = etat.themes.includes(t.num);
              return (
                <li key={t.num}>
                  <button type="button" className="priorite" aria-pressed={garde} onClick={() => setEtat((e) => ({ ...e, themes: garde ? e.themes.filter((x) => x !== t.num) : [...e.themes, t.num] }))}>
                    <span className="priorite-rang">{garde ? "✓" : ""}</span>
                    <Picto num={t.num} taille={26} />
                    <span className="priorite-nom">{t.nom}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="aide" aria-live="polite">{questions.length} question{s(questions.length)} avec ces sujets.{questions.length < d.reglages.minReponses ? ` Il en faut au moins ${d.reglages.minReponses} pour un résultat.` : ""}</p>
          <div className="quiz-actions">
            <button type="button" className="bouton bouton-clair" onClick={() => setEtape("accueil")}>Retour</button>
            <button type="button" className="bouton bouton-clair" onClick={() => setEtat((e) => ({ ...e, themes: e.themes.length ? [] : d.themes.map((t) => t.num) }))}>{etat.themes.length ? "Tout enlever" : "Tout remettre"}</button>
            <button type="button" className="bouton" disabled={questions.length < d.reglages.minReponses} onClick={() => { setNumero(0); setEtape("questions"); }}>Voir les mesures</button>
          </div>
        </section>
      )}

      {etape === "questions" && questions[numero] && (
        <UneQuestion key={questions[numero].id} d={d} q={questions[numero]} numero={numero} total={questions.length}
          ordre={etat.ordre[questions[numero].id]} choix={etat.choix[questions[numero].id]} repondre={repondre}
          retour={() => (numero > 0 ? setNumero(numero - 1) : setEtape("themes"))}
          finir={assez ? () => setEtape("resultat") : undefined} />
      )}

      {etape === "resultat" && (
        <LeResultat d={d} etat={etat} questions={questions} effacer={effacer}
          revoir={(id) => { setNumero(id ? Math.max(0, questions.findIndex((q) => q.id === id)) : 0); setEtape("questions"); }}
          sujets={() => setEtape("themes")} />
      )}
    </div>
  );
}

// --- Une question : ses mesures, sans aucun nom --------------------------------
function UneQuestion({ d, q, numero, total, ordre, choix, repondre, retour, finir }: {
  d: DonneesMesures; q: QuestionMesures; numero: number; total: number; ordre: string[]; choix: Choix | undefined;
  repondre: (c: Choix) => void; retour: () => void; finir?: () => void;
}) {
  const [prefere, setPrefere] = useState<string | null>(choix?.prefere ?? null);
  const [aussi, setAussi] = useState<string[]>(choix?.aussi ?? []);
  const [rejette, setRejette] = useState<string[]>(choix?.rejette ?? []);
  const [avis, setAvis] = useState<string[]>([]);
  const mesures = ordre.map((id) => q.mesures.find((m) => m.id === id)!);
  const tousOuverts = avis.length === mesures.length;
  const basculer = (liste: string[], id: string) => (liste.includes(id) ? liste.filter((x) => x !== id) : [...liste, id]);
  // Une mesure n'a qu'un seul avis à la fois : toucher un bouton remplace le précédent, le toucher encore l'enlève.
  const noter = (id: string, note: "prefere" | "aussi" | "rejette") => {
    setPrefere((p) => (note === "prefere" ? (p === id ? null : id) : p === id ? null : p));
    setAussi((a) => (note === "aussi" ? basculer(a, id) : a.filter((x) => x !== id)));
    setRejette((r) => (note === "rejette" ? basculer(r, id) : r.filter((x) => x !== id)));
  };
  const repondu = prefere !== null || aussi.length > 0 || rejette.length > 0;

  return (
    <section className="quiz-etape quiz-question">
      <div className="quiz-progres" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={numero} aria-label="Avancement du quiz">
        <span style={{ width: `${(numero / total) * 100}%` }} />
      </div>
      <p className="quiz-sur"><Picto num={q.theme} taille={18} /> {d.themes.find((t) => t.num === q.theme)!.nom} · question {numero + 1} sur {total}</p>
      <h1>{q.titre}</h1>
      <p className="quiz-enclair"><strong>En clair.</strong> {q.clair}</p>
      <Aujourdhui q={q} date={d.miseAJour} />
      <details className="quiz-comprendre">
        <summary>Les mots de la question ({q.explication.mots.length})</summary>
        <Mots q={q} />
      </details>

      <div className="mesures-tete">
        <h2>{mesures.length} mesures proposées</h2>
        <button type="button" className="lien" onClick={() => setAvis(tousOuverts ? [] : mesures.map((m) => m.id))}>{tousOuverts ? "Fermer tous les avis" : "Ouvrir tous les avis"}</button>
      </div>
      <p className="aide">Choisissez votre préférée. Pour les autres, dites si vous le voulez celles qui vous vont aussi, et celles que vous n&apos;aimez pas : elles retirent des points à ceux qui les proposent.</p>
      <ul className="mesures">
        {mesures.map((m) => {
          const pref = prefere === m.id, va = aussi.includes(m.id), non = rejette.includes(m.id), ouvert = avis.includes(m.id);
          return (
            <li key={m.id} className={`mesure${pref ? " preferee" : va ? " aussi" : non ? " rejetee" : ""}`}>
              <h3 id={`m-${m.id}`}>{m.titre}</h3>
              <p>{m.texte}</p>
              {m.pour.length + m.contre.length > 0 ? (
                <button type="button" className="mesure-avis" aria-expanded={ouvert} onClick={() => setAvis((a) => basculer(a, m.id))}>
                  <Icone nom="balance" taille={18} /> Les avis : {m.pour.length} pour, {m.contre.length} contre
                </button>
              ) : <p className="mesure-sans-avis">Aucun avis relevé dans la fiche du thème.</p>}
              {ouvert && m.pour.length + m.contre.length > 0 && <LesAvis m={m} />}
              <div className="mesure-choix" role="group" aria-labelledby={`m-${m.id}`}>
                <button type="button" aria-pressed={pref} onClick={() => noter(m.id, "prefere")}>{pref ? "✓ Ma préférée" : "Ma préférée"}</button>
                <button type="button" aria-pressed={va} onClick={() => noter(m.id, "aussi")}>{va ? "✓ Me va aussi" : "Me va aussi"}</button>
                <button type="button" className="non" aria-pressed={non} onClick={() => noter(m.id, "rejette")}>{non ? "✕ Je n'aime pas" : "Je n'aime pas"}</button>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="quiz-actions quiz-actions-fixes">
        <button type="button" className="bouton bouton-clair" onClick={retour}>Retour</button>
        <button type="button" className="bouton bouton-clair" onClick={() => repondre(null)}>Sans avis, passer</button>
        <button type="button" className="bouton" disabled={!repondu} onClick={() => repondre({ prefere, aussi, rejette })}>{numero + 1 < total ? "Suivant" : "Voir mon résultat"}</button>
      </div>
      {finir && numero + 1 < total && <p className="quiz-finir"><button type="button" className="lien" onClick={finir}>Arrêter là et voir mon résultat</button></p>}
    </section>
  );
}

function LesAvis({ m }: { m: Mesure }) {
  const liste = (x: string[]) => (x.length ? x.map((a) => <li key={a}>{a}</li>) : <li className="manque">Rien de relevé dans la fiche du thème.</li>);
  return (
    <div className="args mesure-args">
      <div className="args-pour"><h5><Icone nom="pour" taille={16} /> En faveur</h5><ul>{liste(m.pour)}</ul></div>
      <div className="args-contre"><h5><Icone nom="contre" taille={16} /> Limites et objections</h5><ul>{liste(m.contre)}</ul></div>
    </div>
  );
}

// --- Résultat : les noms apparaissent -------------------------------------------
function LeResultat({ d, etat, questions, revoir, sujets, effacer }: {
  d: DonneesMesures; etat: Etat; questions: QuestionMesures[]; revoir: (id?: string) => void; sujets: () => void; effacer: () => void;
}) {
  const scores = useMemo(() => calculer(d, questions, etat.choix), [d, questions, etat.choix]);
  const classes = scores.filter((x) => x.communes.length >= d.reglages.minCommunes).sort((a, b) => b.part - a.part || b.communes.length - a.communes.length);
  const peu = scores.filter((x) => x.communes.length < d.reglages.minCommunes);
  const repondues = questions.filter((q) => etat.choix[q.id]);
  const maxi = Math.max(...classes.map((x) => x.part), 0.01);
  const mini = Math.min(...classes.map((x) => x.part), 0); // sous zéro dès qu'une personne a plus de rejets que de choix
  const zero = (-mini / (maxi - mini)) * 100;
  const themes = d.themes.filter((t) => repondues.some((q) => q.theme === t.num));

  if (repondues.length < d.reglages.minReponses) {
    return (
      <section className="quiz-etape">
        <p className="quiz-sur">Votre résultat</p>
        <h1>Encore quelques réponses</h1>
        <p className="quiz-chapo">Vous avez donné votre avis dans {repondues.length} question{s(repondues.length)}. Il en faut au moins {d.reglages.minReponses}.</p>
        <div className="quiz-actions">
          <button type="button" className="bouton" onClick={() => revoir(questions.find((q) => !etat.choix[q.id])?.id)}>Revoir les questions passées</button>
          <button type="button" className="bouton bouton-clair" onClick={sujets}>Ajouter des sujets</button>
        </div>
      </section>
    );
  }

  return (
    <div className="resultat">
      <header className="quiz-etape">
        <p className="quiz-sur">Votre résultat</p>
        <h1>Qui propose ce que vous aimez, et ce que vous n&apos;aimez pas</h1>
        <p className="quiz-chapo">D&apos;après vos {repondues.length} réponses, calculé sur votre appareil. Ce n&apos;est pas un conseil de vote : ces questions ne résument ni un programme, ni un bilan, ni une personne.</p>
      </header>

      <section className="resultat-bloc">
        <h2>Du plus proche au plus éloigné de vos choix</h2>
        <p className="aide">Avec {Math.round(questions.reduce((a, q) => a + q.mesures.length, 0) / questions.length)} mesures par question en moyenne, personne n&apos;approche 100&nbsp;%. En choisissant une préférée au hasard, sans rien rejeter, on obtiendrait environ {d.hasard[0]} à {d.hasard[1]}&nbsp;% selon la personne. Regardez aussi sur combien de questions porte chaque résultat.{mini < 0 ? " En dessous de 0, vous avez rejeté plus de mesures de cette personne que vous n'en avez choisi." : ""}</p>
        <ol className="tous tous-mesures">
          {classes.map((x) => (
            <li key={x.p.cle} style={{ "--c": x.p.couleur } as React.CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/candidats/${x.p.slug}.jpg`} alt="" width={44} height={44} />
              <span className="tous-nom"><strong>{x.p.prenomNom}</strong><small>{x.p.parti}</small></span>
              <span className={`tous-barre${mini < 0 ? " avec-zero" : ""}`} style={{ "--zero": `${zero}%` } as React.CSSProperties}>
                <i className={x.part < 0 ? "moins" : undefined} style={{ marginLeft: `${x.part < 0 ? zero - (-x.part / (maxi - mini)) * 100 : zero}%`, width: `${(Math.abs(x.part) / (maxi - mini)) * 100}%` }} />
              </span>
              <span className="tous-score"><strong>{String(pourcent(x.part)).replace("-", "−")}&nbsp;%</strong><small>{[`${x.preferees} préférée${s(x.preferees)}`, x.aussi && `${x.aussi} « me va aussi »`, x.rejets && `${x.rejets} « je n'aime pas »`].filter(Boolean).map((t) => String(t).replace(/ /g, "\u00a0")).join(", ")}<br />sur {x.communes.length} questions</small></span>
              <a className="lien" href={`/candidats/${x.p.slug}/`}>Sa page</a>
            </li>
          ))}
        </ol>
        {peu.length > 0 && (
          <>
            <h3>Trop peu de mesures pour comparer</h3>
            <p className="aide">Ces personnes ont une mesure dans moins de {d.reglages.minCommunes} des questions auxquelles vous avez répondu : {peu.map((x) => `${x.p.prenomNom} (${x.communes.length})`).join(", ")}. Ce n&apos;est pas un jugement : les sources lues n&apos;en donnent pas plus.</p>
          </>
        )}
      </section>

      <section className="resultat-bloc">
        <h2>Question par question</h2>
        <p className="aide">Votre choix, qui le propose, et ce que disent les documents. Puis les autres mesures et leurs auteurs.</p>
        {themes.map((t, i) => (
          <details key={t.num} open={i === 0} className="par-theme">
            <summary><span><Picto num={t.num} taille={20} /> {t.nom}</span></summary>
            {repondues.filter((q) => q.theme === t.num).map((q) => {
              const c = etat.choix[q.id]!;
              const autres = q.mesures.filter((m) => m.id !== c.prefere && !c.aussi.includes(m.id) && !c.rejette.includes(m.id));
              return (
                <article key={q.id} className="mesure-vue">
                  <h3>{q.titre}</h3>
                  {c.prefere && <Revelee d={d} m={q.mesures.find((m) => m.id === c.prefere)!} role="Votre préférée" />}
                  {c.aussi.map((id) => <Revelee key={id} d={d} m={q.mesures.find((m) => m.id === id)!} role="Vous va aussi" />)}
                  {c.rejette.map((id) => <Revelee key={id} d={d} m={q.mesures.find((m) => m.id === id)!} role="Vous n'aimez pas" rejet />)}
                  {autres.length > 0 && <details><summary>{autres.length > 1 ? `Les ${autres.length} autres mesures` : "L'autre mesure"}, et qui les propose</summary>{autres.map((m) => <Revelee key={m.id} d={d} m={m} />)}</details>}
                  <button type="button" className="lien" onClick={() => revoir(q.id)}>Changer ma réponse</button>
                </article>
              );
            })}
          </details>
        ))}
      </section>

      <section className="resultat-bloc">
        <details>
          <summary>Comment ce résultat est calculé</summary>
          <div className="md">
            <p>Pour chaque personne, on regarde les questions où vous avez donné votre avis <strong>et</strong> où un document montre qu&apos;elle en propose au moins une. Votre préférée compte 1, une mesure qui vous va aussi compte {String(d.reglages.poidsAussi).replace(".", ",")}, les autres 0. Le pourcentage est la moyenne.</p>
            <p>Une mesure que vous n&apos;aimez pas retire {String(d.reglages.poidsRejet).replace(".", ",")} à ceux qui la proposent, une seule fois par question. Le résultat peut donc passer sous 0.</p>
            <p>Quand plusieurs personnes proposent presque la même mesure, elle n&apos;apparaît qu&apos;une fois et compte pour toutes. Les différences sont écrites dans son explication.</p>
            <p>Une question passée ne compte ni pour ni contre. En dessous de {d.reglages.minCommunes} questions en commun, aucun pourcentage n&apos;est affiché.</p>
            <p>Limite : une personne qui propose plusieurs des mesures d&apos;une question a plus de chances d&apos;être choisie. Ceux qui ont publié un programme détaillé apparaissent dans plus de questions. <a href="/methodologie/#quiz-mesures">La méthode complète</a></p>
          </div>
        </details>
        <div className="quiz-actions">
          <button type="button" className="bouton" onClick={() => revoir()}>Revoir mes réponses</button>
          <button type="button" className="bouton bouton-clair" onClick={sujets}>Changer les sujets</button>
          <button type="button" className="bouton bouton-clair" onClick={effacer}>Tout effacer et recommencer</button>
          <a className="bouton bouton-clair" href="/quiz-curseurs/">Faire le quiz par curseurs</a>
        </div>
      </section>
    </div>
  );
}

// Une mesure avec ses auteurs et la phrase des documents qui le montre.
function Revelee({ d, m, role, rejet = false }: { d: DonneesMesures; m: Mesure; role?: string; rejet?: boolean }) {
  return (
    <div className={`revelee${rejet ? " rejetee" : role ? " choisie" : ""}`}>
      {role && <p className="revelee-role">{role}</p>}
      <h4>{m.titre}</h4>
      <p>{m.texte}</p>
      <ul>
        {m.porteurs.map((x) => {
          const p = d.personnes.find((y) => y.cle === x.cle)!;
          return (
            <li key={x.cle}>
              <Visage p={p} taille={44} />
              <p><strong>{p.prenomNom}</strong> : «&nbsp;{x.extrait}&nbsp;» <span className="revelee-source"><span className="statut">{x.statut}</span> {x.docs.map((n) => <a key={n} className="src" href={`/sources/#${n}`}>{n}</a>)} <a href={`/themes/${x.theme}/`}>Sa position complète</a></span></p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
