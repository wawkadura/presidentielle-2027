import { documents } from "@/lib/data";
import { SITE } from "@/config/site.mjs";
import Icone from "@/components/Icone";

export const metadata = { title: "Accès aux données" };

export default function Acces() {
  return (
    <div className="page">
      <header className="page-tete">
      <h1>Accès aux données</h1>
        <p>Tout ce qui sert à construire ce site est téléchargeable, pour vérifier ou réutiliser.</p>
      </header>

      {SITE.lienDrive && (
        <a className="carte-drive" href={SITE.lienDrive} target="_blank" rel="noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logos/drive.google.com.png" alt="" width={56} height={56} />
          <span>
            <strong>Le Google Drive du projet</strong>
            <span>Tout le corpus en lecture seule : fiches, sources d&apos;origine, méthode, archives.</span>
          </span>
          <span className="bouton"><Icone nom="dossier" taille={18} />Ouvrir</span>
        </a>
      )}

      <h2>Les documents de la base</h2>
      <p>Les {documents.length} documents à partir desquels ce site est construit, au format texte (Markdown). Ils peuvent être importés tels quels dans un notebook (Gemini Notebook, NotebookLM) ou donnés à une IA.</p>
      <ul className="documents">
        {documents.map((d) => (
          <li key={d.fichier}><a href={`/documents/${d.fichier}`} download><Icone nom="telecharger" taille={16} />{d.titre}</a> <span>{d.fichier}</span></li>
        ))}
      </ul>
      {SITE.lienDepot && <p>Le dépôt complet, avec son historique : <a href={SITE.lienDepot}>{SITE.lienDepot}</a>.</p>}
    </div>
  );
}
