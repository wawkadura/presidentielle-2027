import Urne from "@/components/Urne";
import CompteARebours from "@/components/CompteARebours";
import Picto from "@/components/Picto";
import { themes, nomTheme } from "@/lib/data";
import { personnes } from "@/lib/candidats";

const fmt = (v: number) => v.toLocaleString("fr-FR", { maximumFractionDigits: 1 });

export default function Accueil() {
  return (
    <>
      <section className="hero">
        <div className="hero-texte">
          <h1>Présidentielle<br />2027</h1>
          <p className="hero-chapo">Les chiffres et les programmes, thème par thème. Les mêmes questions pour chaque candidat, et chaque fait avec sa source.</p>
          <p className="hero-dates">Premier tour le 18 avril, second tour le 2 mai 2027.</p>
          <CompteARebours />
          <div className="hero-actions">
            <a className="bouton" href="/themes/">Choisir un thème</a>
            <a className="bouton bouton-clair" href="/candidats/">Voir les candidats</a>
          </div>
        </div>
        <figure className="hero-urne">
          <Urne bulletins={personnes} />
          <figcaption>Comme sur les bulletins de vote, chaque candidat a le même format. Ici, leur ordre est tiré au sort à chaque visite.</figcaption>
        </figure>
      </section>

      <section className="bloc">
        <div className="bloc-tete">
          <h2>Choisir un sujet</h2>
          <p>Pour chaque sujet : l&apos;état de la France en chiffres, les options en débat, puis ce que propose chaque candidat.</p>
        </div>
        <ul className="tuiles">
          {themes.map((t) => {
            const g = t.graphes[0];
            const dernier = g?.series[0]?.points.at(-1);
            return (
              <li key={t.num}>
                <a href={`/themes/${t.num}/`} className="tuile">
                  <Picto num={t.num} taille={34} />
                  <span className="tuile-nom">{nomTheme(t)}</span>
                  {dernier ? (
                    <span className="tuile-chiffre">{g.titre} en {dernier[0]} : <strong>{fmt(dernier[1])} {g.unite}</strong></span>
                  ) : (
                    <span className="tuile-chiffre">{t.candidats.length} candidats comparés</span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bloc bloc-gris">
        <div className="bloc-tete">
          <h2>Comment on reste neutre</h2>
          <p>Personne n&apos;est parfaitement neutre. On s&apos;impose donc des règles visibles, les mêmes pour tous.</p>
        </div>
        <div className="regles-accueil">
          <div><h3>Même grille pour tous</h3><p>Chaque candidat est présenté avec les mêmes rubriques, au même format. Une information absente est signalée, jamais passée sous silence.</p></div>
          <div><h3>Des chiffres officiels</h3><p>Insee, Eurostat, Banque de France : les séries complètes depuis 1992, que vous pouvez filtrer et télécharger.</p></div>
          <div><h3>Tous les points de vue</h3><p>Chaque option en débat vient avec ses arguments et ses critiques, et on dit qui les avance.</p></div>
          <div><h3>Aucun classement</h3><p>Pas de note, pas de score, pas de recommandation. Vous comparez, vous décidez.</p></div>
        </div>
        <p><a className="lien-fort" href="/methodologie/">Lire la méthode complète</a></p>
      </section>
    </>
  );
}
