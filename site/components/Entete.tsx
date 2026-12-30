"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const LIENS = [
  { href: "/themes/", texte: "Thèmes" },
  { href: "/candidats/", texte: "Candidats" },
  { href: "/comparer/", texte: "Comparer" },
  { href: "/quiz/", texte: "Quiz" },
  { href: "/methodologie/", texte: "Méthode" },
  { href: "/sources/", texte: "Sources" },
  { href: "/acces/", texte: "Données" },
];

function GitHub() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
    </svg>
  );
}

export default function Entete({ depot }: { depot: string }) {
  const [ouvert, setOuvert] = useState(false);
  const chemin = usePathname();

  useEffect(() => setOuvert(false), [chemin]);
  useEffect(() => {
    if (!ouvert) return;
    const echap = (e: KeyboardEvent) => e.key === "Escape" && setOuvert(false);
    document.addEventListener("keydown", echap);
    document.body.classList.add("menu-ouvert");
    return () => {
      document.removeEventListener("keydown", echap);
      document.body.classList.remove("menu-ouvert");
    };
  }, [ouvert]);

  const actif = (href: string) => (chemin?.startsWith(href) || (href === "/quiz/" && chemin?.startsWith("/quiz-")) ? "page" : undefined);

  return (
    <>
    <header className="entete">
      <a href="/" className="marque">
        <img src="/icon.svg" alt="" width="30" height="30" />
        Présidentielle 2027
      </a>
      <nav aria-label="Navigation principale" className="nav-large">
        {LIENS.map((l) => <a key={l.href} href={l.href} aria-current={actif(l.href)}>{l.texte}</a>)}
        <a href="/demandes/" className="nav-demande" aria-current={actif("/demandes/")}>Demandes</a>
      </nav>
      <div className="entete-outils">
        {depot && (
          <a href={depot} className="nav-github" title="Le code et les documents sur GitHub" aria-label="Le projet sur GitHub">
            <GitHub />
          </a>
        )}
        <button
          type="button"
          className="burger"
          aria-expanded={ouvert}
          aria-controls="menu-mobile"
          aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOuvert(!ouvert)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
      <div className={`voile${ouvert ? " visible" : ""}`} onClick={() => setOuvert(false)} aria-hidden="true" />
      <nav id="menu-mobile" aria-label="Menu" className={`tiroir${ouvert ? " ouvert" : ""}`} inert={!ouvert}>
        {LIENS.map((l, i) => (
          <a key={l.href} href={l.href} aria-current={actif(l.href)} style={{ "--i": i } as React.CSSProperties}>{l.texte}</a>
        ))}
        <a href="/demandes/" className="bouton tiroir-demande">Faire une demande</a>
        {depot && (
          <a href={depot} className="tiroir-github"><GitHub /> Le projet sur GitHub</a>
        )}
      </nav>
    </>
  );
}
