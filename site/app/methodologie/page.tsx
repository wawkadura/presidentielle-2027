import Markdown from "@/components/Markdown";
import { methode } from "@/lib/data";

export const metadata = { title: "Méthode" };

export default function Methode() {
  return (
    <div className="page lecture">
      <header className="page-tete">
      <h1>Méthode</h1>
      <p>Une neutralité parfaite n&apos;existe pas : choisir un chiffre, un graphe ou un ordre, c&apos;est déjà faire un choix. Ce site ne prétend pas l&apos;éviter. Il s&apos;engage à faire <strong>les mêmes choix pour tout le monde</strong>, à les <strong>montrer</strong>, et à laisser le lecteur les <strong>modifier</strong>.</p>
      </header>

      <h2>Les règles d&apos;affichage du site</h2>
      <ol className="regles">
        <li><strong>Même structure pour chaque thème</strong> : état des lieux, chiffres, options en débat, propositions des candidats, questions pour comparer, sources et limites.</li>
        <li><strong>Même grille pour chaque candidat</strong> : mêmes rubriques, même place. Une information absente est écrite « non documenté dans les sources », jamais omise en silence.</li>
        <li><strong>Ordre des candidats tiré au sort</strong> à chaque visite ; l&apos;ordre alphabétique reste disponible.</li>
        <li><strong>Indicateurs officiels</strong> (Insee, Eurostat, Banque de France, ministères…), repris tels quels des fiches sources, sans indice ni note maison.</li>
        <li><strong>Toute la période disponible</strong> est affichée par défaut ; le lecteur peut la restreindre lui-même.</li>
        <li><strong>Axe à partir de zéro</strong> par défaut ; s&apos;il est zoomé, le graphe le signale.</li>
        <li><strong>Les présidences sont toutes affichées de la même façon</strong>, sans attribuer une courbe à une seule personne.</li>
        <li><strong>Une couleur par candidat, sans couleur de parti</strong> : les couleurs sont attribuées dans l&apos;ordre alphabétique, dans une palette choisie pour n&apos;évoquer aucun camp. Les courbes des graphes utilisent une palette lisible par les daltoniens.</li>
        <li><strong>Chaque graphe dit pourquoi il est là</strong>, d&apos;où viennent les chiffres et à quelle date, et permet de voir et télécharger les données brutes.</li>
        <li><strong>Chaque option en débat</strong> est présentée avec ses arguments et ses critiques, chacun attribué à qui l&apos;avance.</li>
        <li><strong>Aucun classement, aucun score, aucune recommandation.</strong></li>
      </ol>

      <h2>La méthode complète du corpus</h2>
      <p>Comment les sources ont été choisies, vérifiées, classées par strate, par orientation et par fiabilité. Texte repris tel quel de l&apos;annexe du projet.</p>
      <details>
        <summary>{methode.titre || "Méthodologie unifiée"}</summary>
        <Markdown md={methode.md} />
      </details>
    </div>
  );
}
