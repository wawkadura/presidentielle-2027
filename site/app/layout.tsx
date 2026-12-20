import "./globals.css";
import { Schibsted_Grotesk, Newsreader } from "next/font/google";
import { SITE } from "@/config/site.mjs";

const titres = Schibsted_Grotesk({ subsets: ["latin"], weight: ["500", "700", "900"], variable: "--f-titre" });
const texte = Newsreader({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--f-texte" });

export const metadata = {
  title: { default: SITE.titre, template: `%s | Présidentielle 2027` },
  description: "Les chiffres et les programmes de l'élection présidentielle 2027, thème par thème : les mêmes questions pour chaque candidat, chaque fait avec sa source.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${titres.variable} ${texte.variable}`}>
      <body>
        <a className="evitement" href="#contenu">Aller au contenu</a>
        <header className="entete">
          <a href="/" className="marque"><span className="marque-carre" aria-hidden="true" />Présidentielle 2027</a>
          <nav aria-label="Navigation principale">
            <a href="/themes/">Thèmes</a>
            <a href="/candidats/">Candidats</a>
            <a href="/methodologie/">Méthode</a>
            <a href="/sources/">Sources</a>
            <a href="/acces/">Données</a>
            <a href="/demandes/" className="nav-demande">Demandes</a>
          </nav>
        </header>
        <main id="contenu">{children}</main>
        <footer className="pied">
          <div>
            <p className="pied-titre">Présidentielle 2027</p>
            <p>Une base de faits non partisane. Elle ne soutient aucun candidat et ne donne aucune consigne de vote. Chaque fait est donné avec sa source et sa date.</p>
          </div>
          <p className="pied-maj">Données mises à jour le {SITE.miseAJour}.</p>
        </footer>
      </body>
    </html>
  );
}
