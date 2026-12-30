import type { ReactNode } from "react";
import Icone from "@/components/Icone";
import BoutonQuiz from "@/components/quiz/BoutonQuiz";
import { donneesQuiz } from "@/lib/quiz";
import { donneesMesures } from "@/lib/quiz-mesures";

export const metadata = {
  title: "Les deux quiz",
  description: "Par curseurs : donnez votre avis sur les grands débats. Par programme : choisissez des mesures sans savoir qui les propose. Tout reste sur votre appareil.",
};

const nbCurseurs = donneesQuiz.questions.filter((q) => q.quiz).length;
const nbMesures = donneesMesures.questions.reduce((a, q) => a + q.mesures.length, 0);

function Bloc({ id, nom, titre, texte, dessin, etapes, pour, faits, bouton, methode }: {
  id: string; nom: string; titre: string; texte: string; dessin: ReactNode; etapes: string[]; pour: string; faits: string; bouton: ReactNode; methode: string;
}) {
  return (
    <section className={`choix-quiz choix-${id}`} aria-labelledby={`choix-${id}`}>
      <h2 id={`choix-${id}`}>{nom}</h2>
      <p className="choix-titre">{titre}</p>
      <div className="choix-dessin" aria-hidden="true">{dessin}</div>
      <p className="choix-texte">{texte}</p>
      <h3>Comment ça se passe</h3>
      <ol>{etapes.map((e) => <li key={e}>{e}</li>)}</ol>
      <p className="choix-pour"><strong>Pour vous si</strong> {pour}</p>
      <div className="choix-pied">
        {bouton}
        <p>{faits}<br /><a href={methode}>Comment il est fait</a></p>
      </div>
    </section>
  );
}

export default function PageQuiz() {
  return (
    <div className="page page-choix">
      <header>
        <h1>Deux quiz, deux façons de vous situer</h1>
        <p className="quiz-chapo">Les deux comparent vos réponses à ce que proposent les candidats. Faites l&apos;un, l&apos;autre, ou les deux.</p>
      </header>
      <div className="choix-blocs">
        <Bloc id="curseurs" nom="Quiz par curseurs" titre="Donnez votre avis sur les grands débats"
          texte="Une question à la fois. Vous déplacez un curseur pour dire de quel côté vous êtes, et à quel point."
          dessin={<><div className="porte-jauge"><i /></div><div className="choix-crans"><span>Tout à fait</span><span>Plutôt</span><span>Entre les deux</span><span>Plutôt</span><span>Tout à fait</span></div></>}
          etapes={["Vous classez les sujets qui comptent le plus pour vous.", `Vous placez ${nbCurseurs} curseurs.`, "Vous voyez de quels candidats vous êtes proche, et desquels vous êtes loin."]}
          pour="vous voulez savoir où vous êtes sur les grandes questions."
          faits={`${nbCurseurs} curseurs, environ 8 minutes.`} methode="/methodologie/#quiz"
          bouton={<BoutonQuiz href="/quiz-curseurs/" cle="presidentielle-2027-quiz-v1" champ="reponses" texte="Placer mes curseurs" />} />
        <Bloc id="programme" nom="Quiz par programme" titre="Choisissez des mesures, sans les noms"
          texte="Une question à la fois. Vous lisez les mesures que les candidats proposent, sans savoir qui propose quoi."
          dessin={<div className="choix-cartes"><span><b>Mesure</b><i>Ma préférée</i></span><span><b>Mesure</b><i>Me va aussi</i></span><span><b>Mesure</b><i>Je n&apos;aime pas</i></span></div>}
          etapes={["Vous gardez les sujets qui vous intéressent.", "Pour chaque question, vous dites quelles mesures vous aimez et lesquelles vous n'aimez pas.", "Vous découvrez qui les propose, et de qui vous êtes proche."]}
          pour="vous voulez juger des propositions concrètes, sans être influencé par un nom."
          faits={`${donneesMesures.questions.length} questions, ${nbMesures} mesures. Résultat possible dès ${donneesMesures.reglages.minReponses} réponses.`} methode="/methodologie/#quiz-mesures"
          bouton={<BoutonQuiz href="/quiz-mesures/" cle="presidentielle-2027-quiz-mesures-v1" champ="choix" texte="Choisir mes mesures" />} />
      </div>
      <p className="quiz-local"><Icone nom="verif" taille={18} /><span><strong>Tout reste sur cet appareil.</strong> Vos réponses ne sont envoyées ni au site, ni à personne. Ces quiz ne sont pas un conseil de vote.</span></p>
    </div>
  );
}
