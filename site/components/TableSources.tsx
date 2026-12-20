"use client";

import { useMemo, useState } from "react";
import type { Source } from "@/lib/data";

const lien = (u: string) => (u || "").split(/[ ;]+/).find((x) => /^https?:\/\//.test(x));

export default function TableSources({ sources }: { sources: Source[] }) {
  const [q, setQ] = useState("");
  const [strate, setStrate] = useState("");
  const [fiab, setFiab] = useState("");
  const valeurs = (k: string) => [...new Set(sources.map((s) => s[k]).filter(Boolean))].sort();
  const liste = useMemo(() => {
    const t = q.toLowerCase();
    return sources.filter((s) =>
      (!strate || s.strate === strate) && (!fiab || s.fiabilite === fiab) &&
      (!t || [s.id, s.titre, s.institution, s.theme, s.candidat].join(" ").toLowerCase().includes(t)));
  }, [q, strate, fiab, sources]);

  return (
    <>
      <div className="reglages">
        <input type="search" placeholder="Chercher (titre, institution, thème…)" value={q} onChange={(e) => setQ(e.target.value)} />
        <label>Strate <select value={strate} onChange={(e) => setStrate(e.target.value)}><option value="">toutes</option>{valeurs("strate").map((v) => <option key={v}>{v}</option>)}</select></label>
        <label>Fiabilité <select value={fiab} onChange={(e) => setFiab(e.target.value)}><option value="">toutes</option>{valeurs("fiabilite").map((v) => <option key={v}>{v}</option>)}</select></label>
        <span>{liste.length} sources</span>
      </div>
      <div className="defile">
        <table className="sources">
          <thead><tr><th>Id</th><th>Titre</th><th>Institution ou auteur</th><th>Données du</th><th>Strate</th><th>Orientation</th><th>Fiabilité</th><th>Lien</th></tr></thead>
          <tbody>{liste.map((s) => (
            <tr key={s.id + s.date_collecte} id={s.id}>
              <td><code>{s.id}</code></td><td>{s.titre}</td><td>{s.institution}</td><td>{s.date_donnees}</td>
              <td>{s.strate}</td><td>{s.orientation}</td><td>{s.fiabilite}</td>
              <td>{lien(s.url_origine) ? <a href={lien(s.url_origine)} target="_blank" rel="noreferrer">ouvrir</a> : "—"}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </>
  );
}
