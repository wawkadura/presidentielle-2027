import Picto from "@/components/Picto";
import { themes, nomTheme } from "@/lib/data";

export const metadata = { title: "Les 12 thèmes" };

export default function Themes() {
  return (
    <div className="page">
      <header className="page-tete">
        <h1>Les 12 thèmes</h1>
        <p>Chaque thème suit le même plan : état des lieux, chiffres, options en débat, propositions des candidats. L&apos;ordre des thèmes n&apos;est pas un ordre d&apos;importance.</p>
      </header>
      <ul className="tuiles">
        {themes.map((t) => (
          <li key={t.num}>
            <a href={`/themes/${t.num}/`} className="tuile">
              <Picto num={t.num} taille={34} />
              <span className="tuile-nom">{nomTheme(t)}</span>
              <span className="tuile-chiffre">{t.candidats.length} candidats{t.graphes.length ? `, ${t.graphes.length} graphes` : ""}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
