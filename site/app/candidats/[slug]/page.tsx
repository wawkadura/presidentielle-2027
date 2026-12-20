import { notFound } from "next/navigation";
import Picto from "@/components/Picto";
import PHOTOS from "@/config/photos.json";
import { themes, nomTheme } from "@/lib/data";
import { personnes } from "@/lib/candidats";

export function generateStaticParams() {
  return personnes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = personnes.find((x) => x.slug === slug);
  return { title: p ? p.prenomNom : "Candidat" };
}

const RUBRIQUES = ["Position résumée", "Mesure phare", "Chiffrage annoncé", "Source primaire", "Date"];

export default async function PageCandidat({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = personnes.find((x) => x.slug === slug);
  if (!p) notFound();
  const credit = (PHOTOS as Record<string, { auteur: string; licence: string; page: string }>)[p.slug];

  return (
    <div className="page candidat" style={{ "--c": p.couleur } as React.CSSProperties}>
      <header className="candidat-tete">
        <a className="retour" href="/candidats/">Tous les candidats</a>
        <div className="candidat-identite">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="candidat-photo" src={`/candidats/${p.slug}.jpg`} alt={`Portrait de ${p.prenomNom}`} width={180} height={180} />
          <div>
            <h1>{p.prenomNom}</h1>
            <p className="candidat-parti">{p.parti}</p>
          </div>
        </div>
        <p className="aide">Les positions sur les 12 thèmes, avec les mêmes rubriques que pour tous les autres candidats. Pour comparer, ouvrez un thème : tous les candidats y sont côte à côte.</p>
        {credit && <p className="credit">Photo : {credit.auteur || "auteur non indiqué"}, <a href={credit.page} target="_blank" rel="noreferrer">{credit.licence}</a> (Wikimedia Commons).</p>}
        {p.fichier && <p className="aide">Dossier complet : <a href={`/documents/${p.fichier}`}>{p.fichier}</a></p>}
      </header>

      <ol className="positions">
        {themes.map((t) => {
          const c = t.candidats.find((x) => x["Personne (parti)"].startsWith(p.cle + " ("));
          return (
            <li key={t.num} className="position">
              <h2><Picto num={t.num} taille={24} /><a href={`/themes/${t.num}/#candidats`}>{nomTheme(t)}</a></h2>
              {c ? (
                <dl>
                  {RUBRIQUES.map((r) => {
                    const v = c[r] && c[r] !== "—" ? c[r] : "";
                    return <div key={r} className={v ? "" : "manque"}><dt>{r}</dt><dd>{v || "Non documenté dans les sources"}</dd></div>;
                  })}
                </dl>
              ) : <p className="manque">Aucune position relevée dans les sources sur ce thème.</p>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
