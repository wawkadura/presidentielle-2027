import { personnes } from "@/lib/candidats";

export const metadata = { title: "Les candidats" };

export default function PageCandidats() {
  return (
    <div className="page">
      <header className="page-tete">
        <h1>Les candidats</h1>
        <p>Les {personnes.length} personnes suivies par la base, déclarées ou pressenties. Chacune a la même page : sa position sur les 12 thèmes, avec les mêmes rubriques et ses sources.</p>
      </header>
      <ul className="liste-candidats">
        {personnes.map((p) => (
          <li key={p.slug}>
            <a href={`/candidats/${p.slug}/`} className="bulletin-lien" style={{ "--c": p.couleur } as React.CSSProperties}>
              <span className="nom">{p.prenomNom}</span>
              <span className="parti">{p.parti}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="aide">Liste dans l&apos;ordre alphabétique. La liste officielle des candidats sera publiée par le Conseil constitutionnel après le dépôt des parrainages.</p>
    </div>
  );
}
