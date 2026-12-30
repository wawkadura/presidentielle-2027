"use client";

import { useEffect, useState } from "react";

// Le bouton d'un bloc de la page /quiz/. Il dit « Reprendre » si des réponses sont déjà
// gardées dans ce navigateur ; sinon il ouvre le quiz directement à sa première étape.
export default function BoutonQuiz({ href, cle, champ, texte }: { href: string; cle: string; champ: string; texte: string }) {
  const [commence, setCommence] = useState(false);
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(cle) ?? "null");
      setCommence(Object.keys(v?.[champ] ?? {}).length > 0);
    } catch { /* stockage indisponible : le bouton reste « Commencer » */ }
  }, [cle, champ]);
  return <a className="bouton" href={commence ? href : `${href}#commencer`}>{commence ? "Reprendre ce quiz" : texte}</a>;
}
