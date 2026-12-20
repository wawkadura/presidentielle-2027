"use client";

import { useMemo, useState } from "react";
import type { Source } from "@/lib/data";
import Logo from "@/components/Logo";
import Icone from "@/components/Icone";
import { TYPES } from "@/config/organismes.mjs";

const lien = (u: string) => (u || "").split(/[ ;]+/).find((x) => /^https?:\/\//.test(x));
const PROJET = /^(projet|synthèse du projet|fiche du projet)/i;
const STRATES: Record<string, string> = { A: "Faits et droit", B: "Engagements déclarés", C: "Modélisations, chiffrages", D: "Perspectives (presse, sondages)" };
const FIAB: Record<string, number> = { A: 5, B: 4, C: 3, D: 2, E: 1 };
const domaine = (u?: string) => { try { return u ? new URL(u).hostname.replace(/^www\./, "") : ""; } catch { return ""; } };

export default function TableSources({ sources }: { sources: Source[] }) {
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [strate, setStrate] = useState("");
  const liste = useMemo(() => {
    const t = q.toLowerCase();
    return sources.filter((s) =>
      (!type || s.type === type) && (!strate || s.strate === strate) &&
      (!t || [s.id, s.titre, s.institution, s.theme, s.candidat, ...s.organismes.map((o) => o.nom)].join(" ").toLowerCase().includes(t)));
  }, [q, type, strate, sources]);
  const compte = (k: string, v: string) => sources.filter((s) => s[k] === v).length;

  return (
    <>
      <div className="filtres">
        <input type="search" placeholder="Chercher : Insee, Le Monde, retraites, SRC-0102…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Chercher une source" />
        <div className="puces" role="group" aria-label="Type de source">
          <button type="button" aria-pressed={!type} onClick={() => setType("")}>Tous</button>
          {Object.entries(TYPES).filter(([k]) => compte("type", k)).map(([k, v]) => (
            <button key={k} type="button" aria-pressed={type === k} onClick={() => setType(type === k ? "" : k)}>
              <Icone nom={v.picto} taille={16} /> {v.libelle} <span className="nb">{compte("type", k)}</span>
            </button>
          ))}
        </div>
        <div className="puces" role="group" aria-label="Strate">
          {Object.entries(STRATES).map(([k, v]) => (
            <button key={k} type="button" aria-pressed={strate === k} onClick={() => setStrate(strate === k ? "" : k)}>
              <span className={`strate strate-${k}`}>{k}</span> {v} <span className="nb">{compte("strate", k)}</span>
            </button>
          ))}
        </div>
        <p className="aide">{liste.length} sources affichées sur {sources.length}.</p>
      </div>

      <ul className="sources-liste">
        {liste.map((s) => {
          const t = TYPES[s.type as keyof typeof TYPES];
          const url = lien(s.url_origine);
          const projet = PROJET.test(s.institution) || s.type === "FICHE";
          const orientation = (s.orientation || "").split(" ")[0];
          return (
            <li key={s.id + s.date_collecte} id={s.id} className="source-carte">
              <div className="source-logos">
                {projet && <span className="logo logo-projet" title="Synthèse rédigée par le projet"><span className="marque-carre" /></span>}
                {s.organismes.slice(0, 4).map((o) => <span key={o.nom} title={o.nom}><Logo o={o} taille={30} /></span>)}
                {!projet && !s.organismes.length && <span className="logo logo-texte" style={{ width: 30, height: 30 }}><Icone nom={t?.picto ?? "fiche"} taille={18} /></span>}
              </div>
              <div className="source-corps">
                <p className="source-qui">
                  {s.organismes.length ? s.organismes.map((o) => o.nom).join(", ") : projet ? "Synthèse du projet" : s.institution}
                </p>
                <h3>{s.titre && !/^SRC-\d+$/.test(s.titre) ? s.titre : (s.remarque || s.institution).split(/[.;:]\s/)[0]}</h3>
                <p className="source-meta">
                  {t && <span><Icone nom={t.picto} taille={15} /> {t.libelle}</span>}
                  {s.date_donnees && <span><Icone nom="calendrier" taille={15} /> {s.date_donnees}</span>}
                  <span title={STRATES[s.strate]}><span className={`strate strate-${s.strate}`}>{s.strate}</span> {STRATES[s.strate]}</span>
                  <span className="fiab" title={`Fiabilité ${s.fiabilite}`}>
                    {[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= (FIAB[s.fiabilite] ?? 0) ? "plein" : ""} />)} Fiabilité {s.fiabilite}
                  </span>
                  {orientation && orientation !== "NA" && <span className="orientation" title={s.orientation}>Orientation déclarée : {orientation}</span>}
                </p>
                {projet && s.organismes.length === 0 && <p className="source-detail">{s.institution}</p>}
              </div>
              <div className="source-actions">
                <code>{s.id}</code>
                {url && <a href={url} target="_blank" rel="noreferrer"><Icone nom="lien" taille={16} /> {domaine(url) || "ouvrir"}</a>}
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
