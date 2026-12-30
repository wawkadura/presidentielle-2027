import QuizMesures from "@/components/quiz/QuizMesures";
import { donneesMesures } from "@/lib/quiz-mesures";

export const metadata = {
  title: "Le quiz par programme",
  description: "Choisissez les mesures que vous préférez, sans savoir qui les propose. Les noms n'apparaissent qu'à la fin. Tout reste sur votre appareil.",
};

export default function PageQuizMesures() {
  return (
    <div className="page page-quiz">
      <QuizMesures d={donneesMesures} />
    </div>
  );
}
