// Logo d'un organisme (icône de son site), ou ses initiales s'il n'y en a pas.
export type Organisme = { nom: string; domaine: string; logo?: boolean };

const initiales = (nom: string) =>
  nom.replace(/\(.*\)/, "").split(/[\s'-]+/).filter((m) => m.length > 2 || /^[A-Z]/.test(m)).slice(0, 2).map((m) => m[0]).join("").toUpperCase();

export default function Logo({ o, taille = 22 }: { o: Organisme; taille?: number }) {
  return o.logo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="logo" src={`/logos/${o.domaine}.png`} alt="" width={taille} height={taille} loading="lazy" />
  ) : (
    <span className="logo logo-texte" style={{ width: taille, height: taille, fontSize: taille * 0.42 }} aria-hidden="true">{initiales(o.nom)}</span>
  );
}

export function Organismes({ liste, max = 6 }: { liste: Organisme[]; max?: number }) {
  const vus = liste.slice(0, max);
  return (
    <span className="organismes">
      {vus.map((o) => (
        <span key={o.nom} className="organisme" title={o.nom}><Logo o={o} /><span>{o.nom}</span></span>
      ))}
      {liste.length > max && <span className="organisme-plus">+{liste.length - max}</span>}
    </span>
  );
}
