import Trombi from "@/components/Trombi";
import { personnes } from "@/lib/candidats";

export const metadata = { title: "Les candidats" };

export default function PageCandidats() {
  return (
    <div className="page">
      <header className="page-tete">
        <h1>Les candidats</h1>
        <p>Les {personnes.length} personnes suivies, déclarées ou pressenties. Chacune a la même page : ses positions sur les 12 thèmes, avec les mêmes rubriques et ses sources. La liste officielle sera publiée par le Conseil constitutionnel après le dépôt des parrainages.</p>
      </header>
      <Trombi cartes={personnes} />
      <p className="aide">Ordre tiré au sort à chaque visite. Photos : Wikimedia Commons, sous licence libre (auteurs et licences sur chaque page candidat).</p>
    </div>
  );
}
