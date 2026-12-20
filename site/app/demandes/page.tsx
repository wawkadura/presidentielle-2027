import FormulaireDemande from "@/components/FormulaireDemande";
import Icone from "@/components/Icone";

export const metadata = { title: "Demandes" };

export default function Demandes() {
  return (
    <div className="page">
      <header className="page-tete">
        <h1>Faire une demande</h1>
        <p>Une source à ajouter, un candidat ou un sujet qui manque, une erreur à corriger : dites-le ici. Chaque demande est signée d&apos;un nom ou d&apos;un prénom.</p>
        <p className="aide">C&apos;est le seul endroit du site où vous envoyez quelque chose. Le quiz et les comparaisons restent sur votre appareil.</p>
      </header>
      <ol className="parcours parcours-court">
        <li><span className="parcours-icone"><Icone nom="crayon" taille={26} /></span><strong>Vous envoyez</strong><span>votre demande, avec un lien si possible.</span></li>
        <li><span className="parcours-icone"><Icone nom="verif" taille={26} /></span><strong>On vérifie</strong><span>avec la même méthode que pour tout le reste.</span></li>
        <li><span className="parcours-icone"><Icone nom="maj" taille={26} /></span><strong>On ajoute ou on explique</strong><span>à la mise à jour suivante, avec une trace de la correction.</span></li>
      </ol>
      <FormulaireDemande />
    </div>
  );
}
