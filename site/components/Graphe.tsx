"use client";

import { useMemo, useState } from "react";
import type { Graphe as G } from "@/lib/data";
import { PRESIDENCES } from "@/config/site.mjs";
import { Organismes } from "@/components/Logo";

// Palette neutre (Okabe-Ito, lisible par les daltoniens) : aucune couleur de parti.
const COULEURS = ["#0072B2", "#E69F00", "#009E73", "#CC79A7", "#56B4E9", "#D55E00", "#666666", "#F0E442"];
const L = 760, H = 320, M = { h: 28, d: 16, b: 32, g: 52 };

const fmt = (v: number) => v.toLocaleString("fr-FR", { maximumFractionDigits: 2 });

function graduations(min: number, max: number) {
  const brut = (max - min) / 5 || 1;
  const p = 10 ** Math.floor(Math.log10(brut));
  const pas = [1, 2, 2.5, 5, 10].map((k) => k * p).find((k) => k >= brut) || brut;
  const res: number[] = [];
  for (let v = Math.ceil(min / pas) * pas; v <= max + 1e-9; v += pas) res.push(Number(v.toFixed(6)));
  return res;
}

export default function Graphe({ g }: { g: G }) {
  const annees = useMemo(() => {
    const s = new Set<number>();
    g.series.forEach((x) => x.points.forEach(([a]) => s.add(a)));
    return [...s].sort((a, b) => a - b);
  }, [g]);
  const [debut, setDebut] = useState(annees[0]);
  const [fin, setFin] = useState(annees[annees.length - 1]);
  const [actives, setActives] = useState<string[]>(g.series.map((s) => s.nom));
  const [zero, setZero] = useState(true);
  const [mandats, setMandats] = useState(true);
  const [tableau, setTableau] = useState(false);
  const [survol, setSurvol] = useState<number | null>(null);

  const visibles = g.series
    .map((s, i) => ({ ...s, couleur: COULEURS[i % COULEURS.length], points: s.points.filter(([a]) => a >= debut && a <= fin) }))
    .filter((s) => actives.includes(s.nom));
  const valeurs = visibles.flatMap((s) => s.points.map(([, v]) => v));
  let ymin = Math.min(...valeurs, zero ? 0 : Infinity);
  let ymax = Math.max(...valeurs, zero ? 0 : -Infinity);
  if (!valeurs.length) { ymin = 0; ymax = 1; }
  const marge = (ymax - ymin) * 0.05 || 1;
  if (!(zero && ymin === 0)) ymin -= marge;
  ymax += marge;
  const ticks = graduations(ymin, ymax);

  const x = (a: number) => M.g + ((a - debut) / Math.max(fin - debut, 1)) * (L - M.g - M.d);
  const y = (v: number) => M.h + (1 - (v - ymin) / (ymax - ymin)) * (H - M.h - M.b);
  const pasX = Math.max(1, Math.ceil((fin - debut) / 10));

  const basculer = (nom: string) =>
    setActives((a) => (a.includes(nom) ? a.filter((n) => n !== nom) : [...a, nom]));

  function survoler(e: React.MouseEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * L;
    const a = Math.round(debut + ((px - M.g) / (L - M.g - M.d)) * (fin - debut));
    setSurvol(a >= debut && a <= fin ? a : null);
  }

  function csv() {
    const lignes = [["Année", ...g.series.map((s) => s.nom)].join(";")];
    for (const a of annees) {
      lignes.push([a, ...g.series.map((s) => {
        const p = s.points.find(([b]) => b === a);
        return p ? String(p[1]).replace(".", ",") : "";
      })].join(";"));
    }
    const url = URL.createObjectURL(new Blob(["\ufeff" + lignes.join("\n")], { type: "text/csv" }));
    const lien = document.createElement("a");
    lien.href = url; lien.download = `${g.id}.csv`; lien.click();
    URL.revokeObjectURL(url);
  }

  return (
    <figure className="graphe" id={`graphe-${g.id}`}>
      <figcaption>
        <h3>{g.titre} <span className="unite">({g.unite})</span></h3>
        <p className="pourquoi"><strong>Pourquoi ce graphe :</strong> {g.pourquoi}</p>
      </figcaption>

      <div className="reglages">
        <label>De <select value={debut} onChange={(e) => setDebut(Math.min(+e.target.value, fin - 1))}>
          {annees.map((a) => <option key={a} value={a}>{a}</option>)}</select></label>
        <label>à <select value={fin} onChange={(e) => setFin(Math.max(+e.target.value, debut + 1))}>
          {annees.map((a) => <option key={a} value={a}>{a}</option>)}</select></label>
        <button type="button" onClick={() => { setDebut(annees[0]); setFin(annees[annees.length - 1]); }}>Toute la période</button>
        <label><input type="checkbox" checked={zero} onChange={(e) => setZero(e.target.checked)} /> Axe à partir de zéro</label>
        <label><input type="checkbox" checked={mandats} onChange={(e) => setMandats(e.target.checked)} /> Présidences</label>
      </div>
      {g.note && <p className="avertissement">{g.note}</p>}
      {!zero && <p className="avertissement">Axe zoomé : les écarts paraissent plus grands qu&apos;ils ne sont.</p>}

      <svg viewBox={`0 0 ${L} ${H}`} role="img" aria-label={`${g.titre}, ${debut}-${fin}`}
        onMouseMove={survoler} onMouseLeave={() => setSurvol(null)}>
        {mandats && PRESIDENCES.map((p, i) => {
          const a = Math.max(p.debut, debut), b = Math.min(p.fin, fin);
          if (b <= a) return null;
          return (
            <g key={p.nom}>
              <rect x={x(a)} y={M.h} width={x(b) - x(a)} height={H - M.h - M.b} fill={i % 2 ? "#eef1f6" : "#f7f8fb"} />
              <text x={(x(a) + x(b)) / 2} y={M.h - 8} textAnchor="middle" className="mandat">{p.nom}</text>
            </g>
          );
        })}
        {ticks.map((t) => (
          <g key={t}>
            <line x1={M.g} x2={L - M.d} y1={y(t)} y2={y(t)} stroke={t === 0 ? "#5b6476" : "#e3e7ee"} />
            <text x={M.g - 6} y={y(t) + 4} textAnchor="end" className="axe">{fmt(t)}</text>
          </g>
        ))}
        {annees.filter((a) => a >= debut && a <= fin && (a - debut) % pasX === 0).map((a) => (
          <text key={a} x={x(a)} y={H - M.b + 18} textAnchor="middle" className="axe">{a}</text>
        ))}
        {visibles.map((s) => (
          <polyline key={`${s.nom}-${debut}-${fin}`} className="trace" pathLength={1} fill="none" stroke={s.couleur} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round"
            points={s.points.map(([a, v]) => `${x(a)},${y(v)}`).join(" ")} />
        ))}
        {survol != null && <line x1={x(survol)} x2={x(survol)} y1={M.h} y2={H - M.b} stroke="#5b6476" strokeDasharray="3 3" />}
        {survol != null && visibles.map((s) => {
          const p = s.points.find(([a]) => a === survol);
          return p ? <circle key={s.nom} cx={x(p[0])} cy={y(p[1])} r={4.5} fill="#fff" stroke={s.couleur} strokeWidth={2.4} /> : null;
        })}
      </svg>

      <div className="legende">
        {g.series.map((s, i) => {
          const p = survol != null ? s.points.find(([a]) => a === survol) : null;
          return (
            <label key={s.nom}>
              <input type="checkbox" checked={actives.includes(s.nom)} onChange={() => basculer(s.nom)} />
              <span className="pastille" style={{ background: COULEURS[i % COULEURS.length] }} />
              {s.nom}{p ? ` : ${fmt(p[1])}` : ""}
            </label>
          );
        })}
        {survol != null && <span className="annee">{survol}</span>}
      </div>

      <p className="source">
        {g.organismes?.length ? <Organismes liste={g.organismes} max={4} /> : null}
        Source : {g.source}{g.date ? `, données du ${g.date}` : ""} ; fiche <a className="src" href={`/sources/#${g.src}`}>{g.src}</a>
        {g.url && /^https?:\/\//.test(g.url.split(" ")[0]) && <> ; <a href={g.url.split(" ")[0]} target="_blank" rel="noreferrer">source d&apos;origine</a></>}
      </p>
      <div className="actions">
        <button type="button" onClick={() => setTableau(!tableau)}>{tableau ? "Masquer" : "Voir"} les chiffres</button>
        <button type="button" onClick={csv}>Télécharger (CSV)</button>
      </div>
      {tableau && (
        <div className="defile">
          <table>
            <thead><tr><th>Année</th>{g.series.map((s) => <th key={s.nom}>{s.nom}</th>)}</tr></thead>
            <tbody>{annees.filter((a) => a >= debut && a <= fin).map((a) => (
              <tr key={a}><td>{a}</td>{g.series.map((s) => {
                const p = s.points.find(([b]) => b === a);
                return <td key={s.nom}>{p ? fmt(p[1]) : "—"}</td>;
              })}</tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </figure>
  );
}
