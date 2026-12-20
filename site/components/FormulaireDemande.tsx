"use client";

import { useState } from "react";
import Icone from "@/components/Icone";
import { DEMANDES } from "@/config/site.mjs";

const TYPES = [
  { id: "source", icone: "ajout", titre: "Ajouter une source", aide: "Une étude, une statistique, un texte officiel, un article…", lien: "Lien vers la source (obligatoire si possible)" },
  { id: "candidat", icone: "personne", titre: "Ajouter un candidat", aide: "Une personne déclarée ou pressentie qui n'est pas suivie.", lien: "Lien vers une déclaration de candidature" },
  { id: "sujet", icone: "sujet", titre: "Ajouter un sujet", aide: "Un thème ou une question qui manque.", lien: "Lien utile (facultatif)" },
  { id: "correction", icone: "crayon", titre: "Corriger une erreur", aide: "Un chiffre faux, une position mal résumée, un lien cassé…", lien: "Lien vers la source qui prouve l'erreur" },
  { id: "autre", icone: "bulle", titre: "Autre demande", aide: "Une idée, une remarque sur le site.", lien: "Lien utile (facultatif)" },
] as const;

type Etat = "saisie" | "envoi" | "envoyee" | "erreur";

export default function FormulaireDemande() {
  const [type, setType] = useState<(typeof TYPES)[number]["id"]>("source");
  const [etat, setEtat] = useState<Etat>("saisie");
  const [erreur, setErreur] = useState("");
  const t = TYPES.find((x) => x.id === type)!;

  async function envoyer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("site_web")) return; // champ piège pour les robots
    const champ = (k: string) => String(f.get(k) ?? "").trim();
    const doc = {
      type, nom: champ("nom"), contact: champ("contact"), sujet: champ("sujet"),
      message: champ("message"), lien: champ("lien"), page: champ("page"),
    };
    setEtat("envoi");
    const v = (x: string) => ({ stringValue: x });
    const corps = {
      writes: [{
        update: {
          name: `projects/${DEMANDES.projet}/databases/(default)/documents/demandes/${crypto.randomUUID()}`,
          fields: { ...Object.fromEntries(Object.entries(doc).map(([k, x]) => [k, v(x)])), statut: v("nouvelle") },
        },
        currentDocument: { exists: false },
        updateTransforms: [{ fieldPath: "date", setToServerValue: "REQUEST_TIME" }],
      }],
    };
    try {
      const r = await fetch(`https://firestore.googleapis.com/v1/projects/${DEMANDES.projet}/databases/(default)/documents:commit?key=${DEMANDES.cleWeb}`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corps),
      });
      if (!r.ok) throw new Error(String(r.status));
      setEtat("envoyee");
    } catch {
      setErreur("La demande n'est pas partie. Vérifiez votre connexion, puis réessayez.");
      setEtat("erreur");
    }
  }

  if (etat === "envoyee") {
    return (
      <div className="demande-ok">
        <Icone nom="pour" taille={40} />
        <h2>Demande envoyée</h2>
        <p>Merci. Elle sera vérifiée avec la même méthode que tout le reste avant d&apos;être ajoutée. Une demande peut être refusée si aucune source solide ne la confirme.</p>
        <button type="button" onClick={() => setEtat("saisie")}>Faire une autre demande</button>
      </div>
    );
  }

  return (
    <form className="demande" onSubmit={envoyer}>
      <fieldset>
        <legend>Votre demande concerne</legend>
        <div className="types-demande">
          {TYPES.map((x) => (
            <label key={x.id} className={type === x.id ? "actif" : ""}>
              <input type="radio" name="type" value={x.id} checked={type === x.id} onChange={() => setType(x.id)} />
              <Icone nom={x.icone} taille={28} />
              <strong>{x.titre}</strong>
              <span>{x.aide}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="champs-demande">
        <label>Votre nom ou prénom <span className="requis">obligatoire</span>
          <input name="nom" required minLength={2} maxLength={80} autoComplete="name" />
        </label>
        <label>Comment vous recontacter <span className="facultatif">facultatif : e-mail ou téléphone</span>
          <input name="contact" maxLength={120} autoComplete="email" />
        </label>
        <label>En une ligne
          <input name="sujet" maxLength={200} placeholder={t.id === "source" ? "Ex. : rapport du Conseil d'orientation des retraites 2026" : ""} />
        </label>
        <label>Page du site concernée <span className="facultatif">facultatif</span>
          <input name="page" maxLength={200} placeholder="Ex. : thème Retraites, fiche SRC-0102" />
        </label>
        <label className="large">{t.lien}
          <input name="lien" type="url" maxLength={500} placeholder="https://…" />
        </label>
        <label className="large">Votre demande <span className="requis">obligatoire</span>
          <textarea name="message" required minLength={10} maxLength={4000} rows={6} />
        </label>
        <label className="piege-robot" aria-hidden="true">Site web<input name="site_web" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <p className="aide"><Icone nom="info" taille={16} /> Votre nom est enregistré avec la demande et lu seulement par le responsable du site. Il n&apos;est jamais publié.</p>
      {etat === "erreur" && <p className="avertissement">{erreur}</p>}
      <button type="submit" className="bouton" disabled={etat === "envoi"}>
        <Icone nom="telecharger" taille={18} />{etat === "envoi" ? "Envoi…" : "Envoyer la demande"}
      </button>
    </form>
  );
}
