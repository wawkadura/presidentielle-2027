"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Picto from "@/components/Picto";
import Icone from "@/components/Icone";
import type { DonneesQuiz, Question, PersonneQuiz } from "@/lib/quiz";
import { Axe, FichePosition, Courbe, Aujourdhui, Mots, ArgumentsSimples, Comprendre, placeEnClair } from "./Morceaux";
import { calculer, enClair, ordonner, pourcent, LIBELLES_ACCORD, type Etat, type Resultat } from "./outils";

// Le quiz. Tout est gardé dans le navigateur (localStorage) : aucune réponse
// n'est envoyée, ni au site ni ailleurs.
const CLE = "presidentielle-2027-quiz-v1";
type Etape = "accueil" | "priorites" | "questions" | "resultat";

export default function Quiz({ d }: { d: DonneesQuiz }) {
  const [etape, setEtape] = useState<Etape>("accueil");
  const [etat, setEtat] = useState<Etat>({ rangs: [], reponses: {} });
  const [numero, setNumero] = useState(0);
  const [charge, setCharge] = useState(false);
  const haut = useRef<HTMLDivElement>(null);
  const premier = useRef(true);

  useEffect(() => {
    let deja = false;
    try {
      const brut = JSON.parse(localStorage.getItem(CLE) ?? "null");
      deja = Boolean(brut?.rangs?.length || Object.keys(brut?.reponses ?? {}).length);
      if (brut && Array.isArray(brut.rangs) && brut.reponses) {
        const connus = new Set(d.questions.map((q) => q.id));
        setEtat({
          rangs: brut.rangs.filter((t: string) => d.themes.some((x) => x.num === t)),
          reponses: Object.fromEntries(Object.entries(brut.reponses).filter(([k]) => connus.has(k))) as Etat["reponses"],
        });
      }
    } catch { /* stockage indisponible : le quiz marche quand même */ }
    // Venu de la page /quiz/, qui a déjà tout expliqué : on ouvre la première étape.
    if (!deja && location.hash === "#commencer") setEtape("priorites");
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

  const questions = useMemo(() => ordonner(d.questions, etat.rangs), [d.questions, etat.rangs]);
  const nbReponses = Object.values(etat.reponses).filter((v) => v !== null && v !== undefined).length;
  const dejaCommence = etat.rangs.length > 0 || Object.keys(etat.reponses).length > 0;
  const assez = nbReponses >= d.reglages.minReponses;

  const effacer = () => { setEtat({ rangs: [], reponses: {} }); setNumero(0); setEtape("priorites"); };
  const reprendre = () => {
    if (etat.rangs.length < 3) return setEtape("priorites");
    const suivant = questions.findIndex((q) => !(q.id in etat.reponses));
    if (suivant < 0) return setEtape("resultat");
    setNumero(suivant); setEtape("questions");
  };

  return (
    <div className="quiz" ref={haut}>
      {etape !== "accueil" && (
        <p className="quiz-local"><Icone nom="verif" taille={18} /><span><strong>Tout reste sur cet appareil.</strong> Vos réponses ne sont envoyées ni au site, ni à personne.</span></p>
      )}
      {etape === "accueil" && (
        <header className="quiz-accueil">
          <p className="quiz-sur"><a href="/quiz/">Les deux quiz</a> · Quiz par curseurs</p>
          <h1>Et vous, où êtes-vous ?</h1>
          <p className="quiz-chapo">Classez vos priorités, placez {d.questions.length} curseurs, puis regardez où vous êtes par rapport aux {d.personnes.length} candidats suivis.</p>
          <ul className="quiz-promesses">
            <li><Icone nom="verif" taille={26} /><strong>Rien ne sort de votre appareil</strong><span>Vos réponses restent dans votre navigateur. Le site ne les reçoit pas.</span></li>
            <li><Icone nom="balance" taille={26} /><strong>Les arguments des deux côtés</strong><span>Chaque curseur vient d&apos;un débat réel, avec ses arguments et ses objections.</span></li>
            <li><Icone nom="fiche" taille={26} /><strong>Des places sourcées</strong><span>Un candidat n&apos;est placé que si un document dit de quel côté il est.</span></li>
          </ul>
          <div className="quiz-actions">
            {charge && dejaCommence ? (
              <>
                <button type="button" className="bouton" onClick={reprendre}>{assez && questions.every((q) => q.id in etat.reponses) ? "Revoir mon résultat" : "Reprendre où j'en étais"}</button>
                <button type="button" className="bouton bouton-clair" onClick={effacer}>Recommencer à zéro</button>
              </>
            ) : (
              <button type="button" className="bouton" onClick={() => setEtape("priorites")}>Commencer</button>
            )}
          </div>
          <p className="aide">Environ 8 minutes, 15 si vous lisez les explications. Chaque question est expliquée en mots simples, avec la situation actuelle en France. Ce quiz n&apos;est pas un conseil de vote : il compare vos réponses à ce que disent les documents, sur ces questions seulement. <a href="/methodologie/#quiz">Comment il est fait</a></p>
          <p className="aide">Vous préférez choisir entre des mesures, sans savoir qui les propose ? <a href="/quiz-mesures/">Faire le quiz par programme</a></p>
        </header>
      )}

      {etape === "priorites" && (
        <Priorites d={d} rangs={etat.rangs}
          changer={(f) => setEtat((e) => ({ ...e, rangs: f(e.rangs) }))}
          suite={() => { setNumero(0); setEtape("questions"); }} retour={() => setEtape("accueil")} />
      )}

      {etape === "questions" && questions[numero] && (
        <UneQuestion key={questions[numero].id} d={d} q={questions[numero]} numero={numero} total={questions.length}
          valeur={etat.reponses[questions[numero].id]}
          repondre={(v) => {
            setEtat((e) => ({ ...e, reponses: { ...e.reponses, [questions[numero].id]: v } }));
            if (numero + 1 < questions.length) setNumero(numero + 1); else setEtape("resultat");
          }}
          retour={() => (numero > 0 ? setNumero(numero - 1) : setEtape("priorites"))}
          finir={assez ? () => setEtape("resultat") : undefined} />
      )}

      {etape === "resultat" && (
        <LeResultat d={d} etat={etat} questions={questions}
          modifier={() => { setNumero(0); setEtape("questions"); }}
          priorites={() => setEtape("priorites")} effacer={effacer} />
      )}
    </div>
  );
}

// --- Étape 1 : classer ses priorités ----------------------------------------
function Priorites({ d, rangs, changer, suite, retour }: { d: DonneesQuiz; rangs: string[]; changer: (f: (r: string[]) => string[]) => void; suite: () => void; retour: () => void }) {
  const toucher = (num: string) => changer((r) => (r.includes(num) ? r.filter((x) => x !== num) : [...r, num]));
  return (
    <section className="quiz-etape">
      <p className="quiz-sur">Étape 1 sur 2</p>
      <h1>Qu&apos;est-ce qui compte le plus pour vous ?</h1>
      <p className="quiz-chapo">Touchez les sujets dans l&apos;ordre, du plus important au moins important. Trois au minimum, tous si vous voulez.</p>
      <ul className="priorites">
        {d.themes.map((t) => {
          const rang = rangs.indexOf(t.num);
          return (
            <li key={t.num}>
              <button type="button" className="priorite" aria-pressed={rang >= 0} onClick={() => toucher(t.num)}>
                <span className="priorite-rang">{rang >= 0 ? rang + 1 : ""}</span>
                <Picto num={t.num} taille={26} />
                <span className="priorite-nom">{t.nom}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="aide" aria-live="polite">
        {rangs.length === 0 ? "Aucun sujet classé pour l'instant." : `${rangs.length} sujet${rangs.length > 1 ? "s" : ""} classé${rangs.length > 1 ? "s" : ""}. Touchez un sujet classé pour l'enlever.`}
        {" "}Un sujet classé pèse plus lourd dans le résultat : jusqu&apos;à {d.reglages.poidsMax} fois plus pour le premier.
      </p>
      <div className="quiz-actions">
        <button type="button" className="bouton bouton-clair" onClick={retour}>Retour</button>
        {rangs.length > 0 && <button type="button" className="bouton bouton-clair" onClick={() => changer(() => [])}>Tout enlever</button>}
        <button type="button" className="bouton" disabled={rangs.length < 3} onClick={suite}>Passer aux curseurs</button>
      </div>
    </section>
  );
}

// --- Étape 2 : un curseur à la fois ------------------------------------------
function UneQuestion({ d, q, numero, total, valeur, repondre, retour, finir }: {
  d: DonneesQuiz; q: Question; numero: number; total: number; valeur: number | null | undefined;
  repondre: (v: number | null) => void; retour: () => void; finir?: () => void;
}) {
  const [v, setV] = useState<number | null>(valeur ?? null);
  const theme = d.themes.find((t) => t.num === q.theme)!;
  const duel = q.type === "duel";
  return (
    <section className="quiz-etape quiz-question">
      <div className="quiz-progres" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={numero} aria-label="Avancement du quiz">
        <span style={{ width: `${(numero / total) * 100}%` }} />
      </div>
      <p className="quiz-sur"><Picto num={q.theme} taille={18} /> {theme.nom} · curseur {numero + 1} sur {total}</p>
      <h1>{q.titre}</h1>
      {q.enonce && <p className="quiz-chapo">{q.enonce}</p>}
      <p className="quiz-enclair"><strong>En clair.</strong> {q.explication.question}</p>
      <p className="exemple"><strong>Un exemple.</strong> {q.explication.exemple}</p>
      <Aujourdhui q={q} date={d.miseAJour} />

      <div className={`curseur${v === null ? " vierge" : ""}`}>
        {duel && (
          <div className="curseur-poles">
            <button type="button" className={`pole pole-g${v !== null && v < 0 ? " actif" : ""}`} onClick={() => setV(-2)}>{q.gauche}</button>
            <button type="button" className={`pole pole-d${v !== null && v > 0 ? " actif" : ""}`} onClick={() => setV(2)}>{q.droite}</button>
          </div>
        )}
        <input type="range" min={-2} max={2} step={1} value={v ?? 0}
          aria-label={q.titre} aria-valuetext={v === null ? "Pas encore de réponse" : enClair(q, v)}
          onChange={(e) => setV(Number(e.target.value))} onPointerDown={() => v === null && setV(0)} onKeyDown={() => v === null && setV(0)} />
        <div className="curseur-crans">
          {[-2, -1, 0, 1, 2].map((x) => (
            <button key={x} type="button" aria-pressed={v === x} onClick={() => setV(x)}>
              {duel ? (x === 0 ? "Entre les deux" : Math.abs(x) === 2 ? "Tout à fait" : "Plutôt") : LIBELLES_ACCORD[x + 2]}
            </button>
          ))}
        </div>
        <p className="curseur-lecture" aria-live="polite">{v === null ? "Déplacez le curseur, ou touchez une case." : enClair(q, v)}</p>
      </div>

      <details className="quiz-comprendre">
        <summary>Les mots de la question ({q.explication.mots.length})</summary>
        <Mots q={q} />
      </details>
      <details className="quiz-comprendre" open>
        <summary>Les arguments, des deux côtés</summary>
        <ArgumentsSimples q={q} sansQui />
      </details>

      <div className="quiz-actions quiz-actions-fixes">
        <button type="button" className="bouton bouton-clair" onClick={retour}>Retour</button>
        <button type="button" className="bouton bouton-clair" onClick={() => repondre(null)}>Sans avis, passer</button>
        <button type="button" className="bouton" disabled={v === null} onClick={() => repondre(v)}>{numero + 1 < total ? "Suivant" : "Voir mon résultat"}</button>
      </div>
      {finir && numero + 1 < total && <p className="quiz-finir"><button type="button" className="lien" onClick={finir}>Arrêter là et voir mon résultat</button></p>}
    </section>
  );
}

// --- Résultat ----------------------------------------------------------------
function LeResultat({ d, etat, questions, modifier, priorites, effacer }: {
  d: DonneesQuiz; etat: Etat; questions: Question[]; modifier: () => void; priorites: () => void; effacer: () => void;
}) {
  const resultats = useMemo(() => calculer(d, etat), [d, etat]);
  const [ouvert, setOuvert] = useState<string | null>(null);
  const panneau = useRef<HTMLDivElement>(null);
  const pers = (cle: string) => d.personnes.find((p) => p.cle === cle)!;

  const classes = resultats.filter((r) => r.proximite !== null).sort((a, b) => b.proximite! - a.proximite!);
  const peu = resultats.filter((r) => r.proximite === null).sort((a, b) => b.communes.length - a.communes.length);
  const memeScore = (r: Resultat, ref: Resultat) => pourcent(r.proximite!) === pourcent(ref.proximite!);
  const proches = classes.length ? classes.filter((r) => memeScore(r, classes[0])) : [];
  const dernier = classes.at(-1);
  const eloignes = classes.length > 1 && dernier && !memeScore(dernier, classes[0]) ? classes.filter((r) => memeScore(r, dernier)) : [];
  const nbReponses = questions.filter((q) => etat.reponses[q.id] !== null && etat.reponses[q.id] !== undefined).length;

  const voir = (cle: string) => {
    setOuvert((o) => (o === cle ? null : cle));
    requestAnimationFrame(() => panneau.current?.scrollIntoView({ block: "start", behavior: "smooth" }));
  };
  const mesThemes = etat.rangs.slice(0, 3).map((num) => d.themes.find((t) => t.num === num)!).filter(Boolean);
  const themesOrdre = [...new Set(questions.map((q) => q.theme))];

  return (
    <div className="resultat">
      <header className="quiz-etape">
        <p className="quiz-sur">Votre résultat</p>
        <h1>Où vous êtes, d&apos;après vos {nbReponses} réponses</h1>
        <p className="quiz-chapo">Calculé sur votre appareil. Ce n&apos;est pas un conseil de vote : le calcul ne connaît que ces {d.questions.length} curseurs, pas le reste des programmes, ni le bilan, ni la personne.</p>
      </header>

      {mesThemes.length > 0 && (
        <section className="resultat-bloc">
          <h2>Vos priorités, en chiffres</h2>
          <p className="aide">Les indicateurs officiels des sujets que vous avez mis en tête. Ils décrivent la situation, pas une solution.</p>
          <ol className="mes-priorites">
            {mesThemes.map((t, i) => (
              <li key={t.num}>
                <a className="ma-priorite" href={`/themes/${t.num}/`}>
                  <span className="ma-priorite-tete"><span className="priorite-rang">{i + 1}</span><Picto num={t.num} taille={24} /><strong>{t.nom}</strong></span>
                  {t.chiffres.length > 0 ? (
                    <>
                      <span className="ma-priorite-chiffres">
                        {t.chiffres.map((c) => (
                          <span key={c.libelle}><strong>{c.valeur}{c.unite.length <= 12 ? ` ${c.unite}` : ""}</strong><small>{c.libelle}{c.unite.length > 12 && !c.libelle.includes(c.unite) ? ` (${c.unite})` : ""}, {c.annee}</small></span>
                        ))}
                      </span>
                      <Courbe points={t.courbe} />
                      <small className="ma-priorite-courbe">{t.courbeTitre}, de {t.courbe[0][0]} à {t.courbe.at(-1)![0]}</small>
                    </>
                  ) : <span className="ma-priorite-chiffres"><small>Pas de série chiffrée pour ce thème : les règles et les débats sont dans la fiche.</small></span>}
                  <span className="ma-priorite-lien">Ouvrir le thème : chiffres, options, candidats</span>
                </a>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="resultat-bloc">
        <h2>Qui est proche de vos réponses, qui en est loin</h2>
        {classes.length === 0 ? (
          <p className="manque">Pas assez de réponses pour comparer : il faut au moins {d.reglages.minCommunes} curseurs en commun avec une personne. <button type="button" className="lien" onClick={modifier}>Répondre à d&apos;autres curseurs</button></p>
        ) : (
          <>
            <div className="duo">
              <div className="duo-cote">
                <h3>Le plus proche de vos réponses</h3>
                {proches.map((r) => <Carte key={r.cle} p={pers(r.cle)} r={r} ouvert={ouvert === r.cle} voir={() => voir(r.cle)} />)}
              </div>
              <div className="duo-cote duo-loin">
                <h3>Le plus éloigné de vos réponses</h3>
                {eloignes.length ? eloignes.map((r) => <Carte key={r.cle} p={pers(r.cle)} r={r} ouvert={ouvert === r.cle} voir={() => voir(r.cle)} />)
                  : <p className="aide">Tous les candidats comparables ont le même résultat.</p>}
              </div>
            </div>
            <p className="aide">Ouvrez « Voir sa perspective », surtout pour la personne la plus éloignée : vous y lirez ce qu&apos;elle propose, ses arguments et les objections qu&apos;on lui fait.</p>
          </>
        )}
        <div ref={panneau} className="panneau-ancre">
          {ouvert && <Perspective d={d} p={pers(ouvert)} r={resultats.find((x) => x.cle === ouvert)!} nbReponses={nbReponses} fermer={() => setOuvert(null)} />}
        </div>
      </section>

      <section className="resultat-bloc">
        <h2>Les {d.personnes.length} candidats, un par un</h2>
        <p className="aide">Du plus proche au plus éloigné de vos réponses. Le nombre de curseurs en commun change d&apos;une personne à l&apos;autre : il dépend de ce que les sources documentent.</p>
        <ol className="tous">
          {classes.map((r) => {
            const p = pers(r.cle);
            return (
              <li key={r.cle} style={{ "--c": p.couleur } as React.CSSProperties}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/candidats/${p.slug}.jpg`} alt="" width={44} height={44} />
                <span className="tous-nom"><strong>{p.prenomNom}</strong><small>{p.parti}</small></span>
                <span className="tous-barre"><i style={{ width: `${pourcent(r.proximite!)}%` }} /></span>
                <span className="tous-score"><strong>{pourcent(r.proximite!)} %</strong><small>sur {r.communes.length} curseurs</small></span>
                <button type="button" className="lien" aria-expanded={ouvert === r.cle} onClick={() => voir(r.cle)}>Sa perspective</button>
              </li>
            );
          })}
        </ol>
        {peu.length > 0 && (
          <>
            <h3>Trop peu de positions documentées pour comparer</h3>
            <p className="aide">Moins de {d.reglages.minCommunes} curseurs en commun avec vos réponses. Ce n&apos;est pas un jugement : les sources lues ne disent pas où ces personnes se placent sur ces questions.</p>
            <ul className="tous tous-peu">
              {peu.map((r) => {
                const p = pers(r.cle);
                return (
                  <li key={r.cle} style={{ "--c": p.couleur } as React.CSSProperties}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/candidats/${p.slug}.jpg`} alt="" width={44} height={44} />
                    <span className="tous-nom"><strong>{p.prenomNom}</strong><small>{p.parti}</small></span>
                    <span className="tous-score"><small>{r.communes.length} curseur{r.communes.length > 1 ? "s" : ""} en commun</small></span>
                    {r.communes.length > 0
                      ? <button type="button" className="lien" aria-expanded={ouvert === r.cle} onClick={() => voir(r.cle)}>Sa perspective</button>
                      : <a className="lien" href={`/candidats/${p.slug}/`}>Sa page</a>}
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </section>

      <section className="resultat-bloc">
        <h2>Vos réponses, curseur par curseur</h2>
        <p className="aide">Votre place, et celle des candidats que les documents permettent de placer.</p>
        {themesOrdre.map((num, i) => {
          const t = d.themes.find((x) => x.num === num)!;
          return (
            <details key={num} open={i === 0} className="par-theme">
              <summary><span><Picto num={num} taille={20} /> {t.nom}</span></summary>
              {questions.filter((q) => q.theme === num).map((q) => (
                <article key={q.id} className="curseur-vu">
                  <h3>{q.titre}</h3>
                  {q.enonce && <p className="aide">{q.enonce}</p>}
                  <Axe q={q} d={d} moi={etat.reponses[q.id]} />
                  {(etat.reponses[q.id] === null || etat.reponses[q.id] === undefined) && <p className="aide">Vous n&apos;avez pas répondu à ce curseur.</p>}
                  <details><summary>Comprendre ce débat : la situation actuelle, les mots, les arguments</summary><Comprendre q={q} date={d.miseAJour} /></details>
                </article>
              ))}
            </details>
          );
        })}
      </section>

      <section className="resultat-bloc">
        <details>
          <summary>Comment ce résultat est calculé</summary>
          <div className="md">
            <p>Pour chaque curseur, on mesure l&apos;écart entre votre place et celle de la personne : même place = 100 % d&apos;accord, bouts opposés = 0 %. Le résultat est la moyenne de ces accords.</p>
            <p>Seuls comptent les curseurs où vous avez répondu <strong>et</strong> où un document dit de quel côté est la personne. Un curseur passé, ou une position non documentée, ne compte ni pour ni contre.</p>
            <p>Vos sujets prioritaires pèsent plus : {d.reglages.poidsMax} fois plus pour le premier, puis de moins en moins, jusqu&apos;à 1 pour les sujets non classés.</p>
            <p>En dessous de {d.reglages.minCommunes} curseurs en commun, aucun pourcentage n&apos;est affiché. Le nombre de curseurs en commun est écrit à côté de chaque pourcentage.</p>
            <p>Le quiz ne garde que les questions qui départagent : au moins {d.reglages.minPlaces} des {d.personnes.length} personnes y sont placées, et pas toutes du même côté. Les autres débats restent visibles sur la page <a href="/comparer/#curseurs">Comparer</a>, sans compter ici.</p>
            <p>Limites : {d.questions.length} curseurs ne résument pas un programme. Les candidats qui ont publié un programme détaillé sont placés sur plus de curseurs que les autres. <a href="/methodologie/#quiz">La méthode complète</a></p>
          </div>
        </details>
        <div className="quiz-actions">
          <button type="button" className="bouton" onClick={modifier}>Revoir mes réponses</button>
          <button type="button" className="bouton bouton-clair" onClick={priorites}>Changer mes priorités</button>
          <button type="button" className="bouton bouton-clair" onClick={effacer}>Tout effacer et recommencer</button>
          <a className="bouton bouton-clair" href="/comparer/">Comparer les candidats entre eux</a>
        </div>
      </section>
    </div>
  );
}

function Carte({ p, r, ouvert, voir }: { p: PersonneQuiz; r: Resultat; ouvert: boolean; voir: () => void }) {
  return (
    <article className="carte-resultat" style={{ "--c": p.couleur } as React.CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/candidats/${p.slug}.jpg`} alt="" width={96} height={96} />
      <div>
        <h4>{p.prenomNom}</h4>
        <p className="carte-resultat-parti">{p.parti}</p>
        <p className="carte-resultat-score"><strong>{pourcent(r.proximite!)} %</strong> d&apos;accord, sur {r.communes.length} curseurs en commun</p>
        <div className="carte-resultat-actions">
          <button type="button" className="bouton" aria-expanded={ouvert} onClick={voir}>{ouvert ? "Fermer sa perspective" : "Voir sa perspective"}</button>
          <a className="lien" href={`/candidats/${p.slug}/`}>Sa page complète</a>
        </div>
      </div>
    </article>
  );
}

// Ce que dit une personne, curseur par curseur, face aux réponses du lecteur.
function Perspective({ d, p, r, nbReponses, fermer }: { d: DonneesQuiz; p: PersonneQuiz; r: Resultat; nbReponses: number; fermer: () => void }) {
  const groupes: [string, string, typeof r.communes][] = [
    ["Vos désaccords", "Vous êtes de l'autre côté du curseur.", r.communes.filter((c) => c.ecart >= 3)],
    ["Vos écarts", "Vous n'êtes pas à la même place, sans être à l'opposé.", r.communes.filter((c) => c.ecart === 2)],
    ["Vos accords", "Vous êtes du même côté.", r.communes.filter((c) => c.ecart <= 1)],
  ];
  return (
    <section className="perspective" style={{ "--c": p.couleur } as React.CSSProperties} aria-label={`La perspective de ${p.prenomNom}`}>
      <header>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/candidats/${p.slug}.jpg`} alt="" width={64} height={64} />
        <div>
          <h3>La perspective de {p.prenomNom}</h3>
          <p>{r.communes.length} curseurs en commun sur vos {nbReponses} réponses. Sur les autres, aucune position relevée dans les sources.</p>
        </div>
        <button type="button" className="bouton bouton-clair" onClick={fermer}>Fermer</button>
      </header>
      {groupes.filter(([, , liste]) => liste.length).map(([titre, aide, liste], g) => (
        <div key={titre} className="perspective-groupe">
          <h4>{titre} <span>({liste.length})</span></h4>
          <p className="aide">{aide}</p>
          {liste.map(({ q, moi, p: pos }) => {
            const theme = d.themes.find((t) => t.num === q.theme)!;
            const ligne = d.lignes[q.theme]?.[p.cle];
            return (
              <article key={q.id} className="persp">
                <p className="persp-theme"><Picto num={q.theme} taille={16} /> {theme.nom}</p>
                <h5>{q.titre}</h5>
                {q.enonce && <p className="aide">{q.enonce}</p>}
                <div className="persp-deux">
                  <div className="persp-moi"><span>Vous</span><p>{enClair(q, moi)}</p></div>
                  <div className="persp-lui"><span>{p.cle}</span><p>{placeEnClair(q, pos.v)}</p></div>
                </div>
                {pos.cite && <p className="qui-dit-cite"><span dangerouslySetInnerHTML={{ __html: pos.cite }} /></p>}
                <p className="persp-preuve">
                  <Icone nom="fiche" taille={15} />{" "}
                  {pos.fiche ? <>Placé d&apos;après sa position publiée : « {pos.fiche} ».</> : <>Placé d&apos;après la fiche du thème, option {pos.opt}, rubrique « Qui la défend ».</>}
                  {pos.nuance && <> {pos.nuance}</>}
                  {pos.reserve && <> {pos.reserve}</>}
                </p>
                {g === 0 ? (
                  <div className="persp-fiche"><h6>Ce que propose {p.prenomNom} sur ce thème</h6><FichePosition l={ligne} /></div>
                ) : (
                  <details><summary>Ce que propose {p.prenomNom} sur ce thème</summary><FichePosition l={ligne} /></details>
                )}
                <details><summary>Comprendre ce débat : la situation actuelle, les mots, les arguments</summary><Comprendre q={q} date={d.miseAJour} /></details>
              </article>
            );
          })}
        </div>
      ))}
      <p className="aide"><a href={`/candidats/${p.slug}/`}>Toutes les positions de {p.prenomNom}, sur les 12 thèmes</a></p>
    </section>
  );
}
