export const metadata = { title: "Hors ligne" };

export default function HorsLigne() {
  return (
    <div className="page">
      <h1>Pas de connexion</h1>
      <p>Cette page n'a pas encore été ouverte sur cet appareil, et il n'y a pas de réseau. Les pages déjà visitées restent lisibles hors ligne.</p>
      <p><a className="bouton" href="/">Revenir à l'accueil</a></p>
    </div>
  );
}
