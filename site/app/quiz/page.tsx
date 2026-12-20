import Quiz from "@/components/quiz/Quiz";
import { donneesQuiz } from "@/lib/quiz";

export const metadata = {
  title: "Le quiz",
  description: "Classez vos priorités, placez les curseurs, et comparez vos réponses aux positions documentées des candidats. Tout reste sur votre appareil.",
};

export default function PageQuiz() {
  return (
    <div className="page page-quiz">
      <Quiz d={donneesQuiz} />
    </div>
  );
}
