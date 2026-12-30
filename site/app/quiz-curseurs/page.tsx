import Quiz from "@/components/quiz/Quiz";
import { donneesQuiz } from "@/lib/quiz";

export const metadata = {
  title: "Le quiz par curseurs",
  description: "Classez vos priorités, placez les curseurs, et comparez vos réponses aux positions documentées des candidats. Tout reste sur votre appareil.",
};

// Le quiz ne garde que les questions qui départagent (règle dans lib/quiz.ts) ;
// les autres restent sur la page « Comparer ».
const questions = donneesQuiz.questions.filter((q) => q.quiz);
const donnees = { ...donneesQuiz, questions, themes: donneesQuiz.themes.filter((t) => questions.some((q) => q.theme === t.num)) };

export default function PageQuiz() {
  return (
    <div className="page page-quiz">
      <Quiz d={donnees} />
    </div>
  );
}
