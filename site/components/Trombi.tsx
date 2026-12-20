"use client";

import { useEffect, useState } from "react";

type Carte = { slug: string; prenomNom: string; parti: string; couleur: string };

function melanger<T>(t: T[]) {
  const r = [...t];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

// Les candidats sur des bulletins, tous visibles, dans un ordre tiré au sort
// à chaque visite. Les cartes sont « distribuées » une fois à l'arrivée.
export default function Trombi({ cartes, petit = false }: { cartes: Carte[]; petit?: boolean }) {
  const [ordre, setOrdre] = useState<Carte[] | null>(null);
  useEffect(() => { setOrdre(melanger(cartes)); }, [cartes]);
  const liste = ordre ?? cartes;
  return (
    <ul className={`trombi${petit ? " trombi-petit" : ""}${ordre ? " distribue" : ""}`} aria-label="Les candidats, dans un ordre tiré au sort">
      {liste.map((c, i) => (
        <li key={c.slug} style={{ "--c": c.couleur, "--i": i, "--r": `${((i * 7) % 5 - 2) * 1.2}deg` } as React.CSSProperties}>
          <a href={`/candidats/${c.slug}/`} className="carte">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/candidats/${c.slug}.jpg`} alt="" width={96} height={96} />
            <span className="carte-nom">{c.prenomNom}</span>
            <span className="carte-parti">{c.parti}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
