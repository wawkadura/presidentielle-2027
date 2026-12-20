import TableSources from "@/components/TableSources";
import { sources } from "@/lib/data";
import Icone from "@/components/Icone";

export const metadata = { title: "Sources" };

export default function Sources() {
  return (
    <div className="page">
      <header className="page-tete">
      <h1>Les sources</h1>
      <p>Toutes les sources du corpus ({sources.length}), avec leur origine, leur date, leur orientation et leur fiabilité. Chaque identifiant <code>SRC-…</code> cité sur le site renvoie ici. Le logo montre qui a produit l&apos;information.</p>
      </header>
      <div className="legende-visuelle">
        <div>
          <h2><Icone nom="tri" taille={22} /> La strate : quel poids comme preuve</h2>
          <ul>
            <li><span className="strate strate-A">A</span><span><strong>Faits et droit</strong> : statistique publique, lois, décisions officielles.</span></li>
            <li><span className="strate strate-B">B</span><span><strong>Engagements déclarés</strong> : programmes, déclarations datées, bilans.</span></li>
            <li><span className="strate strate-C">C</span><span><strong>Modélisations, chiffrages</strong> : études d&apos;experts, travaux universitaires.</span></li>
            <li><span className="strate strate-D">D</span><span><strong>Perspectives</strong> : presse, sondages. Jamais une preuve à elle seule.</span></li>
          </ul>
        </div>
        <div>
          <h2><Icone nom="verif" taille={22} /> La fiabilité : une note sur 5 critères</h2>
          <p>Source primaire, méthode publiée, indépendance, correction des erreurs, chiffres vérifiables ailleurs.</p>
          <ul className="fiab-legende">
            {[["A", 5, "9 ou 10 sur 10"], ["B", 4, ""], ["C", 3, ""], ["D", 2, ""], ["E", 1, "exclue du corpus"]].map(([l, n, d]) => (
              <li key={l as string}><span className="fiab">{[1, 2, 3, 4, 5].map((k) => <i key={k} className={k <= (n as number) ? "plein" : ""} />)}</span> {l as string} {d ? <span className="aide">({d as string})</span> : null}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2><Icone nom="balance" taille={22} /> L&apos;orientation : déclarée, jamais devinée</h2>
          <p><strong>NA</strong> pour les institutions, la statistique publique et la recherche. Pour un parti, on reprend la grille officielle du ministère de l&apos;Intérieur (EG, G, CG, C, CD, D, ED), avec sa référence, et on signale si le parti la conteste.</p>
        </div>
      </div>
      <TableSources sources={sources} />
    </div>
  );
}
