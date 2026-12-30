import Trombi from "@/components/Trombi";
import CompteARebours from "@/components/CompteARebours";
import Picto from "@/components/Picto";
import Icone from "@/components/Icone";
import { themes, nomTheme, sources } from "@/lib/data";
import { personnes } from "@/lib/candidats";
import { SITE } from "@/config/site.mjs";

const fmt = (v: number) => v.toLocaleString("fr-FR", { maximumFractionDigits: 1 });
const nbGraphes = themes.reduce((n, t) => n + t.graphes.length, 0);

const PARCOURS = [
  ["info", "L'état des lieux", "Qui décide, les chiffres clés, ce qui a été fait depuis 1995."],
  ["stat", "Les chiffres", "Des courbes officielles, à filtrer vous-même."],
  ["balance", "Les options en débat", "Chaque piste avec ses arguments pour et contre."],
  ["urne", "Les candidats", "Ce que chacun propose, sur la même fiche."],
  ["question", "Pour comparer", "Les bonnes questions et les idées reçues vérifiées."],
];

export default function Accueil() {
  return (
    <>
      <section className="hero">
        <div className="hero-texte">
          <h1>Présidentielle<br />2027</h1>
          <p className="hero-chapo">Les chiffres et les programmes, thème par thème. Les mêmes questions pour chaque candidat, et chaque fait avec sa source.</p>
          <CompteARebours />
          <div className="hero-actions">
            <a className="bouton" href="/themes/"><Icone nom="sujet" taille={20} />Choisir un thème</a>
            <a className="bouton bouton-clair" href="/methodologie/"><Icone nom="verif" taille={20} />Comment c&apos;est fait</a>
          </div>
        </div>
        <div className="hero-candidats">
          <Trombi cartes={personnes} />
          <p className="hero-note"><Icone nom="des" taille={16} /> Ordre tiré au sort à chaque visite.</p>
        </div>
      </section>

      <section className="calendrier" aria-label="Calendrier de l'élection">
        <ol>
          <li className="cal-aujourdhui"><Icone nom="oeil" taille={22} /><strong>Aujourd&apos;hui</strong><span>Données à jour du {SITE.miseAJour}</span></li>
          <li><Icone nom="urne" taille={22} /><strong>18 avril 2027</strong><span>Premier tour</span></li>
          <li><Icone nom="urne" taille={22} /><strong>2 mai 2027</strong><span>Second tour</span></li>
        </ol>
      </section>

      <section className="bloc">
        <div className="bloc-tete">
          <h2>Choisir un sujet</h2>
          <p>Douze sujets, présentés dans le même ordre. Cet ordre n&apos;est pas un classement d&apos;importance.</p>
        </div>
        <ul className="tuiles">
          {themes.map((t) => {
            const g = t.graphes[0];
            const dernier = g?.series[0]?.points.at(-1);
            return (
              <li key={t.num}>
                <a href={`/themes/${t.num}/`} className="tuile">
                  <span className="tuile-picto"><Picto num={t.num} taille={30} /></span>
                  <span className="tuile-nom">{nomTheme(t)}</span>
                  {dernier ? (
                    <span className="tuile-chiffre"><strong>{fmt(dernier[1])} {g.unite}</strong><span>{g.series.length > 1 ? g.series[0].nom : g.titre}, {dernier[0]}</span></span>
                  ) : (
                    <span className="tuile-chiffre"><span>{t.candidats.length} candidats comparés</span></span>
                  )}
                  <span className="tuile-pied"><Icone nom="stat" taille={14} /> {t.graphes.length} graphes <Icone nom="urne" taille={14} /> {t.candidats.length} candidats</span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bloc">
        <div className="bloc-tete">
          <h2>Voir d&apos;un coup d&apos;œil, et vous situer</h2>
          <p>Trois outils pour aller plus vite que la lecture des douze fiches.</p>
        </div>
        <div className="portes">
          <a className="porte porte-quiz" href="/quiz-curseurs/">
            <span className="porte-jauge" aria-hidden="true"><i /></span>
            <strong>Quiz par curseurs</strong>
            <span>Donnez votre avis sur les grands débats : classez vos priorités, placez les curseurs. Vous voyez qui est proche de vos réponses, qui en est loin, et ce que chacun répond. Rien ne quitte votre appareil.</span>
            <em>Faire le quiz par curseurs</em>
          </a>
          <a className="porte porte-mesures" href="/quiz-mesures/">
            <span className="porte-cartes" aria-hidden="true"><i /><i /><i /></span>
            <strong>Quiz par programme</strong>
            <span>Pour chaque question, choisissez les mesures que vous préférez, sans les noms. Vous découvrez à la fin quels candidats les proposent.</span>
            <em>Faire le quiz par programme</em>
          </a>
          <a className="porte porte-comparer" href="/comparer/">
            <span className="porte-grille" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} className={["p", "p", "d", "p", "v", "p", "s", "p"][(i * 5) % 8]} />)}</span>
            <strong>Comparer les candidats</strong>
            <span>Qui est de quel côté sur chaque débat, qui a publié quoi, et deux candidats face à face.</span>
            <em>Ouvrir la comparaison</em>
          </a>
        </div>
      </section>

      <section className="bloc">
        <div className="bloc-tete">
          <h2>Ce que vous trouvez dans chaque thème</h2>
          <p>Toujours les mêmes étapes, dans le même ordre, pour tous les sujets.</p>
        </div>
        <ol className="parcours">
          {PARCOURS.map(([ic, titre, texte]) => (
            <li key={titre}><span className="parcours-icone"><Icone nom={ic} taille={28} /></span><strong>{titre}</strong><span>{texte}</span></li>
          ))}
        </ol>
      </section>

      <section className="bloc bloc-gris">
        <div className="bloc-tete">
          <h2>Comment on reste neutre</h2>
          <p>Personne n&apos;est parfaitement neutre. On s&apos;impose donc des règles visibles, les mêmes pour tous.</p>
        </div>
        <div className="regles-accueil">
          <div><Icone nom="grille" taille={30} /><h3>Même grille pour tous</h3><p>Mêmes rubriques, même format pour chaque candidat. Une information absente est signalée, jamais cachée.</p></div>
          <div><Icone nom="stat" taille={30} /><h3>Des chiffres officiels</h3><p>{sources.length} sources (Insee, Eurostat, Banque de France…) et {nbGraphes} graphes que vous pouvez filtrer et télécharger.</p></div>
          <div><Icone nom="balance" taille={30} /><h3>Tous les points de vue</h3><p>Chaque option en débat vient avec ses arguments et ses critiques, et on dit qui les avance.</p></div>
          <div><Icone nom="podium" taille={30} /><h3>Aucun classement du site</h3><p>Pas de note, pas de « meilleur candidat », pas de recommandation. Seuls les deux quiz calculent une proximité : à partir de vos réponses, sur votre appareil.</p></div>
        </div>
        <div className="bloc-liens">
          <a className="bouton" href="/methodologie/">Voir la méthode, étape par étape</a>
          <a className="bouton bouton-clair" href="/demandes/"><Icone nom="crayon" taille={18} />Proposer une correction</a>
        </div>
      </section>
    </>
  );
}
