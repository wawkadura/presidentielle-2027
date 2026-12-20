import TableSources from "@/components/TableSources";
import { sources } from "@/lib/data";

export const metadata = { title: "Sources" };

export default function Sources() {
  return (
    <div className="page">
      <header className="page-tete">
      <h1>Les sources</h1>
      <p>Toutes les sources du corpus ({sources.length}), avec leur origine, leur date, leur orientation et leur fiabilité. Chaque identifiant <code>SRC-…</code> cité sur le site renvoie ici.</p>
      </header>
      <details className="legende-sources">
        <summary>Lire les colonnes</summary>
        <ul>
          <li><strong>Strate</strong> (poids comme preuve) : A = faits primaires et droit (textes officiels, statistique publique) ; B = engagements et bilans déclarés (programmes, déclarations datées) ; C = modélisations et chiffrages (experts, travaux universitaires) ; D = perspectives (presse, sondages), jamais une preuve à elle seule.</li>
          <li><strong>Orientation</strong> : NA = sans orientation politique (institutions, statistique publique, travaux universitaires) ; sinon EG, G, CG, C, CD, D, ED (de l&apos;extrême gauche à l&apos;extrême droite), toujours déclarée ou documentée, jamais devinée.</li>
          <li><strong>Fiabilité</strong> : note de A (9 ou 10 sur 10) à E sur cinq critères (source primaire, méthode publiée, indépendance, correction des erreurs, chiffres vérifiables ailleurs). Les sources notées E sont exclues.</li>
        </ul>
      </details>
      <TableSources sources={sources} />
    </div>
  );
}
