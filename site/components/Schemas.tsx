import Icone from "@/components/Icone";
import { tableaux, sousParties, champs, listeNumerotee, texteAvant, enLigne } from "@/lib/md";
import { personnes } from "@/lib/candidats";
import Markdown from "@/components/Markdown";

const H = ({ md }: { md: string }) => <span dangerouslySetInnerHTML={{ __html: enLigne(md) }} />;

// --- Qui décide : un acteur = une carte avec son pictogramme ---------------
function iconeActeur(a: string) {
  if (/président/i.test(a)) return "personne";
  if (/union|europ|ue\b/i.test(a)) return "europe";
  if (/collectivit|région|commune|départ/i.test(a)) return "maison";
  if (/partenaires|syndic|social/i.test(a)) return "groupe";
  if (/conseil constitutionnel|juge|justice|cour/i.test(a)) return "balance";
  if (/banque|bce|marché/i.test(a)) return "euro";
  if (/otan|international|onu/i.test(a)) return "europe";
  return "institution";
}

export function QuiDecide({ md }: { md: string }) {
  const t = tableaux(md).find((x) => x.entete.includes("Acteur"));
  if (!t) return <Markdown md={md} />;
  const reste = md.split(/\n(?=###? |\|)/).filter((b) => !b.startsWith("|") && !/^### Répartition/.test(b)).join("\n").trim();
  return (
    <>
      <ol className="acteurs">
        {t.rangs.map((r) => (
          <li key={r["Acteur"]} className="acteur">
            <span className="acteur-icone"><Icone nom={iconeActeur(r["Acteur"])} taille={26} /></span>
            <h4>{r["Acteur"]}</h4>
            <p><H md={r["Ce qu'il décide"] ?? ""} /></p>
            <div className="acteur-meta">
              {r["Outil"] && <span><Icone nom="loi" taille={15} /> <H md={r["Outil"]} /></span>}
              {r["Délai indicatif"] && <span><Icone nom="calendrier" taille={15} /> <H md={r["Délai indicatif"]} /></span>}
              {r["Renvoi"] && <span><H md={r["Renvoi"]} /></span>}
            </div>
          </li>
        ))}
      </ol>
      {reste && <Markdown md={reste} />}
    </>
  );
}

// --- Chiffres de base : une carte par indicateur, valeur en grand -----------
export function ChiffresBase({ md }: { md: string }) {
  const t = tableaux(md).find((x) => x.entete.includes("Indicateur"));
  if (!t) return <Markdown md={md} />;
  const autour = md.replace(/^\|.*$/gm, "").trim();
  return (
    <>
      <ul className="chiffres">
        {t.rangs.map((r) => {
          const v = r["Dernière valeur"] ?? "";
          const gros = v.split(/\s*[;(]\s*/)[0];
          const suite = v.slice(gros.length).replace(/^\s*;\s*/, "").trim();
          return (
            <li key={r["Indicateur"]} className="chiffre">
              <span className="chiffre-nom">{r["Indicateur"]}</span>
              <strong className="chiffre-valeur"><H md={gros} /></strong>
              {r["Date"] && <span className="chiffre-date"><Icone nom="calendrier" taille={14} /> {r["Date"]}</span>}
              {suite && <span className="chiffre-detail"><H md={suite} /></span>}
              <details>
                <summary>Évolution, Europe, source</summary>
                <dl>
                  {r["Tendance depuis 1995"] && <><dt>Depuis 1995</dt><dd><H md={r["Tendance depuis 1995"]} /></dd></>}
                  {r["Comparaison européenne"] && <><dt>En Europe</dt><dd><H md={r["Comparaison européenne"]} /></dd></>}
                  {r["Source"] && <><dt>Source</dt><dd><H md={r["Source"]} /></dd></>}
                </dl>
              </details>
            </li>
          );
        })}
      </ul>
      {autour && <Markdown md={autour} />}
    </>
  );
}

// --- Ce qui a été fait : frise par présidence --------------------------------
export function Frise({ md }: { md: string }) {
  const t = tableaux(md).find((x) => x.entete.includes("Présidence"));
  if (!t) return <Markdown md={md} />;
  const intro = texteAvant(md, /^\|/m);
  const groupes: { p: string; rangs: Record<string, string>[] }[] = [];
  for (const r of t.rangs) {
    const g = groupes.at(-1);
    if (g && g.p === r["Présidence"]) g.rangs.push(r); else groupes.push({ p: r["Présidence"], rangs: [r] });
  }
  return (
    <>
      {intro && <Markdown md={intro} />}
      <ol className="frise">
        {groupes.map((g, i) => (
          <li key={g.p + i} className="frise-mandat">
            <h4>{g.p}</h4>
            <ol>
              {g.rangs.map((r, j) => (
                <li key={j}>
                  <span className="frise-date">{r["Date"]}</span>
                  <span className="frise-objet"><H md={r["Objet"]} /></span>
                  <span className="frise-texte"><H md={r["Texte"]} /></span>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
      <Markdown md={md.slice(md.lastIndexOf("|") + 1).trim()} />
    </>
  );
}

// --- Contraintes : une carte par type --------------------------------------
const ICONE_CONTRAINTE: [RegExp, string][] = [[/budg|financ/i, "euro"], [/jurid|droit/i, "balance"], [/europ/i, "europe"], [/matéri|pratique|humain|technique/i, "outils"], [/temps|calendr|délai/i, "calendrier"]];
export function Contraintes({ md }: { md: string }) {
  const parties = sousParties(md).filter((p) => p.titre);
  if (!parties.length) return <Markdown md={md} />;
  return (
    <div className="contraintes">
      {parties.map((p) => (
        <section key={p.titre} className="contrainte">
          <h4><Icone nom={(ICONE_CONTRAINTE.find(([r]) => r.test(p.titre)) || [, "info"])[1]} taille={22} /> {p.titre}</h4>
          <Markdown md={p.md} />
        </section>
      ))}
    </div>
  );
}

// --- Options en débat : cartes, avec les visages de qui les défend ---------
const RUBRIQUES_OPTION: [string, string, string][] = [
  ["Ce que c'est", "info", ""],
  ["Arguments pour", "pour", "pour"],
  ["Objections", "contre", "contre"],
  ["Évaluations publiées", "stat", ""],
  ["Ce qu'on ne sait pas", "inconnu", "inconnu"],
];
export function Options({ md }: { md: string }) {
  const parties = sousParties(md);
  const intro = parties.find((p) => !p.titre)?.md;
  const options = parties.filter((p) => /^Option/.test(p.titre));
  if (!options.length) return <Markdown md={md} />;
  return (
    <>
      {intro && <p className="aide">{intro}</p>}
      <div className="options-liste">
        {options.map((o) => {
          const c = champs(o.md);
          const [lettre, ...reste] = o.titre.replace(/^Option\s*/, "").split(/\s+[—-]\s+/);
          const qui = c["Qui la défend"] ?? "";
          // Un texte de parti n'engage pas le candidat : on ne montre que les personnes nommées avant cette mention.
          const [quiPersonnes, quiPartis] = qui.split("Texte de parti, pas du candidat");
          const visages = personnes.filter((p) => quiPersonnes.includes(p.prenomNom) || new RegExp(`\\b${p.cle}\\b`).test(quiPersonnes));
          return (
            <article key={o.titre} className="option">
              <header>
                <span className="option-lettre">{lettre}</span>
                <h3>{reste.join(" — ")}</h3>
              </header>
              {visages.length > 0 && (
                <div className="option-qui">
                  <span className="option-qui-titre"><Icone nom="groupe" taille={18} /> Qui prend position</span>
                  <ul className="visages">
                    {visages.map((p) => (
                      <li key={p.slug}>
                        <a href={`/candidats/${p.slug}/`} title={p.prenomNom} style={{ "--c": p.couleur } as React.CSSProperties}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={`/candidats/${p.slug}.jpg`} alt={p.prenomNom} width={44} height={44} />
                          <span>{p.nom}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  {quiPartis && <p className="option-qui-partis">Des textes de parti sont cités à part, dans le détail : ils n&apos;engagent pas le candidat.</p>}
                  <details><summary>Détail des positions</summary><p><H md={qui} /></p></details>
                </div>
              )}
              {visages.length === 0 && qui && <p className="option-qui-texte"><Icone nom="groupe" taille={18} /> <H md={qui} /></p>}
              <dl className="option-champs">
                {RUBRIQUES_OPTION.filter(([k]) => c[k]).map(([k, ic, cl]) => (
                  <div key={k} className={cl}>
                    <dt><Icone nom={ic} taille={18} /> {k}</dt>
                    <dd><H md={c[k]} /></dd>
                  </div>
                ))}
              </dl>
            </article>
          );
        })}
      </div>
    </>
  );
}

// --- Questions pour comparer : cartes « question » ---------------------------
export function Questions({ md }: { md: string }) {
  const q = listeNumerotee(md);
  if (!q.length) return <Markdown md={md} />;
  return (
    <ul className="questions">
      {q.map((x) => <li key={x}><Icone nom="question" taille={22} /><span><H md={x} /></span></li>)}
    </ul>
  );
}

// --- Idées reçues : « on entend » / « ce que disent les sources » ------------
export function IdeesRecues({ md }: { md: string }) {
  const parties = sousParties(md);
  return (
    <div className="idees">
      {parties.map((p) => {
        const idees = [...p.md.matchAll(/^\d+\.\s+\*\*(.+?)\*\*\s*(.+)$/gm)];
        if (!idees.length) return <Markdown key={p.titre} md={(p.titre ? `### ${p.titre}\n\n` : "") + p.md} />;
        return (
          <section key={p.titre}>
            {p.titre && <h4>{p.titre}</h4>}
            <ul>
              {idees.map((m) => (
                <li key={m[1]} className="idee">
                  <p className="idee-dit"><Icone nom="bulle" taille={20} /> <H md={m[1]} /></p>
                  <p className="idee-sources"><Icone nom="stat" taille={20} /> <span><strong>Ce que disent les sources :</strong> <H md={m[2]} /></span></p>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
