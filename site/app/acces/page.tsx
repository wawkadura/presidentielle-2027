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

      <section className="ia-acces">
        <h2><span className="h2-icone"><Icone nom="bulle" /></span>Poser vos questions à une IA</h2>
        <p>Toute la base peut être interrogée par une IA (Claude, ChatGPT, Mistral…) grâce à un serveur MCP : elle y lit les fiches, les positions des candidats, les chiffres et les sources, et cite les identifiants SRC-xxxx.</p>
        {SITE.lienMcp ? (
          <>
            <p className="ia-adresse"><code>{SITE.lienMcp}</code></p>
            <ol className="ia-etapes">
              <li><strong>Claude</strong> : Paramètres, Connecteurs, « Ajouter un connecteur personnalisé », puis coller l&apos;adresse.</li>
              <li><strong>ChatGPT</strong> : Paramètres, Applications et connecteurs, mode développeur, « Créer », puis coller l&apos;adresse.</li>
              <li><strong>Autre outil</strong> : ajouter un serveur MCP « HTTP » avec cette adresse. Aucun compte ni clé n&apos;est demandé.</li>
            </ol>
          </>
        ) : <p>Le serveur sera bientôt en ligne.</p>}
        <p>Exemples de questions : « Que proposent les candidats sur l&apos;âge de départ à la retraite ? », « Montre l&apos;évolution de la dette depuis 1995, avec la source ».</p>
        <p className="ia-donnees">Pour les développeurs : toutes les données en un seul fichier JSON, librement réutilisable : <a href="/api/donnees.json">/api/donnees.json</a>.</p>
      </section>

      <h2>Les documents de la base</h2>
      <p>Les {documents.length} documents à partir desquels ce site est construit, au format texte (Markdown). Ils peuvent être importés tels quels dans un notebook (Gemini Notebook, NotebookLM) ou donnés à une IA.</p>
      <ul className="documents">
        {documents.map((d) => (
          <li key={d.fichier}><a href={`/documents/${d.fichier}`} download><Icone nom="telecharger" taille={16} />{d.titre}</a> <span>{d.fichier}</span></li>
        ))}
      </ul>
      {SITE.lienDepot && (
        <a className="carte-drive carte-depot" href={SITE.lienDepot} target="_blank" rel="noreferrer">
          <svg viewBox="0 0 24 24" width="48" height="48" aria-hidden="true" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" /></svg>
          <span>
            <strong>Le code sur GitHub</strong>
            <span>Le site, les documents et tout leur historique : chaque modification est visible.</span>
          </span>
          <span className="bouton"><Icone nom="lien" taille={18} />Ouvrir</span>
        </a>
      )}
    </div>
  );
}
