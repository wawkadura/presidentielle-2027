"use client";

import { useEffect, useState } from "react";

type Bulletin = { slug: string; prenomNom: string; parti: string; couleur: string };

function melanger<T>(t: T[]) {
  const r = [...t];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

// Les bulletins des candidats, mélangés : l'ordre est tiré au sort à chaque
// visite, puis rebattu de temps en temps (sauf si le système demande moins d'animations).
export default function Urne({ bulletins }: { bulletins: Bulletin[] }) {
  const [ordre, setOrdre] = useState(bulletins);
  useEffect(() => {
    setOrdre(melanger(bulletins));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setOrdre((o) => melanger(o)), 4200);
    return () => clearInterval(id);
  }, [bulletins]);

  const n = ordre.length;
  return (
    <div className="urne" aria-label="Bulletins des candidats, dans un ordre tiré au sort">
      {bulletins.map((b) => {
        const i = ordre.findIndex((o) => o.slug === b.slug);
        const angle = (i - (n - 1) / 2) * 3.2;
        return (
          <a key={b.slug} href={`/candidats/${b.slug}/`} className="bulletin-mini"
            style={{ "--c": b.couleur, "--i": i, "--a": `${angle}deg`, zIndex: n - i } as React.CSSProperties}>
            <span className="nom">{b.prenomNom}</span>
            <span className="parti">{b.parti}</span>
          </a>
        );
      })}
    </div>
  );
}
