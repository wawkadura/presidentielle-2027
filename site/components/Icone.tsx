// Petits pictogrammes d'interface (traits, couleur héritée).
const I: Record<string, React.ReactNode> = {
  stat: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  loi: <><path d="M12 3v18M5 7h14M5 7l-3 7c0 1.7 1.3 3 3 3s3-1.3 3-3zM19 7l-3 7c0 1.7 1.3 3 3 3s3-1.3 3-3z" /></>,
  institution: <><path d="M3 9.5L12 4l9 5.5M4 20h16M6 10.5v7M10 10.5v7M14 10.5v7M18 10.5v7" /></>,
  sondage: <><path d="M4 19V5M4 19h16" /><rect x="7" y="11" width="3" height="5" /><rect x="12" y="7" width="3" height="9" /><rect x="17" y="13" width="3" height="3" /></>,
  etude: <><path d="M3 8l9-4 9 4-9 4zM7 10v5c2.7 2 7.3 2 10 0v-5M21 8v6" /></>,
  presse: <><rect x="3" y="4" width="15" height="16" rx="2" /><path d="M18 8h3v10a2 2 0 0 1-2 2M7 8h7M7 12h7M7 16h4" /></>,
  chiffrage: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 11h2M14 11h2M8 15h2M14 15h2" /></>,
  programme: <><path d="M5 21V4M5 4h11l-2 4 2 4H5" /></>,
  fiche: <><path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h5" /></>,
  collecte: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l5 5" /></>,
  tri: <><path d="M4 6h16M7 12h10M10 18h4" /></>,
  grille: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M3 15h18M9 3v18M15 3v18" /></>,
  verif: <><path d="M12 3l7.5 3v5.5c0 4.5-3.2 7.6-7.5 9-4.3-1.4-7.5-4.5-7.5-9V6z" /><path d="M9 12l2.2 2.2L15.5 10" /></>,
  maj: <><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" /></>,
  des: <><rect x="4" y="4" width="16" height="16" rx="3" /><circle cx="9" cy="9" r="1.2" fill="currentColor" /><circle cx="15" cy="15" r="1.2" fill="currentColor" /><circle cx="15" cy="9" r="1.2" fill="currentColor" /><circle cx="9" cy="15" r="1.2" fill="currentColor" /></>,
  zero: <><path d="M4 20h16M4 20V4" /><path d="M7 15l4-3 3 2 5-5" /></>,
  palette: <><circle cx="12" cy="12" r="9" /><circle cx="8" cy="10" r="1.3" fill="currentColor" /><circle cx="12" cy="7.5" r="1.3" fill="currentColor" /><circle cx="16" cy="10" r="1.3" fill="currentColor" /></>,
  balance: <><path d="M12 4v16M8 20h8M4 8h16M6 8l-3 6c0 1.5 1.3 2.5 3 2.5s3-1 3-2.5zM18 8l-3 6c0 1.5 1.3 2.5 3 2.5s3-1 3-2.5z" /></>,
  trou: <><circle cx="12" cy="12" r="9" strokeDasharray="3 3" /><path d="M12 8v5M12 16v.5" /></>,
  podium: <><path d="M3 20h18M5 20v-6h4v6M10 20V9h4v11M15 20v-4h4v4" /><path d="M4 4l16 14" /></>,
  lien: <><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>,
  dossier: <><path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></>,
  telecharger: <><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></>,
  personne: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1.2-4 4.4-6 8-6s6.8 2 8 6" /></>,
  sujet: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><path d="M17.5 14v7M14 17.5h7" /></>,
  crayon: <><path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3" /></>,
  ajout: <><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></>,
  calendrier: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  urne: <><path d="M4 11h16v9H4zM8 11V5h8v6M10 8h4" /></>,
  europe: <><circle cx="12" cy="12" r="9" />{[0,1,2,3,4,5,6,7,8,9,10,11].map((k) => { const a = (k * Math.PI) / 6; return <circle key={k} cx={12 + 5.4 * Math.cos(a)} cy={12 + 5.4 * Math.sin(a)} r="0.7" fill="currentColor" stroke="none" />; })}</>,
  maison: <><path d="M4 11l8-6.5 8 6.5M6 9.5V20h12V9.5M10 20v-5h4v5" /></>,
  groupe: <><circle cx="8" cy="9" r="3" /><circle cx="16.5" cy="9" r="2.5" /><path d="M2.5 19c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5M14 15c2.6-.4 5 .8 6.5 4" /></>,
  euro: <><circle cx="12" cy="12" r="9" /><path d="M15 8.6a4.2 4.2 0 1 0 0 6.8M7.5 10.8h5.5M7.5 13.2h5.5" /></>,
  outils: <><path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.5-.5-.5-2.5z" /></>,
  question: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17v.5" /></>,
  bulle: <><path d="M4 5h16v11H9l-5 4z" /></>,
  pour: <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
  contre: <><circle cx="12" cy="12" r="9" /><path d="M9 9l6 6M15 9l-6 6" /></>,
  inconnu: <><circle cx="12" cy="12" r="9" strokeDasharray="2.5 2.5" /><path d="M12 8v5M12 16v.5" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.5" /></>,
  oeil: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
};

export default function Icone({ nom, taille = 20 }: { nom: string; taille?: number }) {
  return (
    <svg className="icone" width={taille} height={taille} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{I[nom]}</svg>
  );
}
