"use client";

import { useEffect, useState } from "react";
import type { Candidat } from "@/lib/data";

// Même bulletin, mêmes rubriques, même place pour chaque candidat.
// Ordre tiré au sort à chaque visite ; l'ordre alphabétique reste disponible.
const RUBRIQUES = ["Position résumée", "Mesure phare", "Chiffrage annoncé", "Source primaire", "Date"];
type Info = { slug: string; prenomNom: string; parti: string; couleur: string };

function melanger<T>(t: T[]) {
  const r = [...t];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export default function Candidats({ liste, infos }: { liste: Candidat[]; infos: Record<string, Info> }) {
  const alpha = [...liste].sort((a, b) => a["Personne (parti)"].localeCompare(b["Personne (parti)"], "fr"));
  const [ordre, setOrdre] = useState<"hasard" | "alpha">("hasard");
  const [affiches, setAffiches] = useState(alpha);
  const [tire, setTire] = useState(0);
  useEffect(() => { setAffiches(ordre === "alpha" ? alpha : melanger(alpha)); }, [ordre, liste, tire]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!liste.length) return <p className="vide">Aucune position relevée dans les sources pour ce thème.</p>;
  return (
    <div>
      <div className="commandes" role="group" aria-label="Ordre des candidats">
        <button type="button" aria-pressed={ordre === "hasard"} onClick={() => { setOrdre("hasard"); setTire((n) => n + 1); }}>
          {ordre === "hasard" ? "Retirer au sort" : "Ordre tiré au sort"}
        </button>
        <button type="button" aria-pressed={ordre === "alpha"} onClick={() => setOrdre("alpha")}>Ordre alphabétique</button>
      </div>
      <div className="bulletins" key={ordre + tire}>
        {affiches.map((c, i) => {
          const info = infos[c["Personne (parti)"]];
          return (
            <article key={c["Personne (parti)"]} className="bulletin" style={{ "--c": info?.couleur ?? "#777", "--i": i } as React.CSSProperties}>
              <header>
                {info && <img className="bulletin-photo" src={`/candidats/${info.slug}.jpg`} alt="" width={72} height={72} />}
                <h3><a href={info ? `/candidats/${info.slug}/` : undefined}>{info?.prenomNom ?? c["Personne (parti)"]}</a></h3>
                <p className="bulletin-parti">{info?.parti}</p>
              </header>
              <dl>
                {RUBRIQUES.map((r) => {
                  const v = c[r] && c[r] !== "—" ? c[r] : "";
                  return (
                    <div key={r} className={v ? "" : "manque"}>
                      <dt>{r}</dt>
                      <dd>{v || "Non documenté dans les sources"}</dd>
                    </div>
                  );
                })}
              </dl>
              <footer>
                <span className="statut">{c["Statut"]}</span>
                {c["Doc."].split(/[ ;,]+/).filter((s) => /^SRC-/.test(s)).map((s) => (
                  <a key={s} className="src" href={`/sources/#${s}`}>{s}</a>))}
              </footer>
            </article>
          );
        })}
      </div>
    </div>
  );
}
