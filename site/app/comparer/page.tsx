import Comparer from "@/components/quiz/Comparer";
import { donneesQuiz } from "@/lib/quiz";

export const metadata = {
  title: "Comparer",
  description: "Qui est de quel côté sur chaque débat, qui a publié quoi, et deux candidats face à face. Sans note ni classement.",
};

export default function PageComparer() {
  return (
    <div className="page page-comparer">
      <header className="page-tete">
        <h1>Comparer</h1>
        <p>Trois façons de voir ce que disent les candidats, d&apos;un coup d&apos;œil. Aucune note, aucun classement : seulement ce que les documents permettent d&apos;affirmer, et ce qu&apos;ils ne disent pas.</p>
        <p className="aide">Vos choix sur cette page ne sont ni gardés ni envoyés : tout se passe sur votre appareil.</p>
        <p className="page-tete-lien"><a className="bouton" href="/quiz/">Et vous ? Faire le quiz</a> <a className="bouton bouton-clair" href="/quiz-mesures/">Choisir des mesures, sans les noms</a></p>
      </header>
      <Comparer d={donneesQuiz} />
    </div>
  );
}
