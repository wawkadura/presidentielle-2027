import { documents } from "@/lib/data";
import { SITE } from "@/config/site.mjs";

export const metadata = { title: "Accès aux données" };

export default function Acces() {
  return (
    <div className="page">
      <header className="page-tete">
      <h1>Accès aux données</h1>
        <p>Tout ce qui sert à construire ce site est téléchargeable, pour vérifier ou réutiliser.</p>
      </header>

      <h2>Le Google Drive du projet</h2>
      {SITE.lienDrive ? (
        <p>Tout le corpus (fiches, sources d&apos;origine, méthode) est consultable en lecture seule : <a href={SITE.lienDrive} target="_blank" rel="noreferrer">ouvrir le Google Drive</a>.</p>
      ) : (
        <p>Le Google Drive complet du projet n&apos;est pas encore ouvert au public. Les documents ci-dessous en contiennent déjà tout le contenu utile.</p>
      )}

      <h2>Les documents de la base</h2>
      <p>Les {documents.length} documents à partir desquels ce site est construit, au format texte (Markdown). Ils peuvent être importés tels quels dans un notebook (Gemini Notebook, NotebookLM) ou donnés à une IA.</p>
      <ul className="documents">
        {documents.map((d) => (
          <li key={d.fichier}><a href={`/documents/${d.fichier}`} download>{d.fichier}</a> <span>{d.titre}</span></li>
        ))}
      </ul>
      {SITE.lienDepot && <p>Le dépôt complet, avec son historique : <a href={SITE.lienDepot}>{SITE.lienDepot}</a>.</p>}
    </div>
  );
}
