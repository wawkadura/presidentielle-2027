import "./globals.css";
import { Schibsted_Grotesk, Newsreader } from "next/font/google";
import { SITE } from "@/config/site.mjs";
import Entete from "@/components/Entete";
import ApplicationWeb from "@/components/ApplicationWeb";

const titres = Schibsted_Grotesk({ subsets: ["latin"], weight: ["500", "700", "900"], variable: "--f-titre" });
const texte = Newsreader({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--f-texte" });

export const metadata = {
  title: { default: SITE.titre, template: `%s | Présidentielle 2027` },
  description: "Les chiffres et les programmes de l'élection présidentielle 2027, thème par thème : les mêmes questions pour chaque candidat, chaque fait avec sa source.",
  applicationName: "Présidentielle 2027",
  appleWebApp: { capable: true, title: "Élection 2027", statusBarStyle: "default" as const },
};

export const viewport = { themeColor: "#ffffff" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${titres.variable} ${texte.variable}`}>
      <body>
        <a className="evitement" href="#contenu">Aller au contenu</a>
        <ApplicationWeb />
        <Entete depot={SITE.lienDepot} />
        <main id="contenu">{children}</main>
        <footer className="pied">
          <div>
            <p className="pied-titre">Présidentielle 2027</p>
            <p>Une base de faits non partisane. Elle ne soutient aucun candidat et ne donne aucune consigne de vote. Chaque fait est donné avec sa source et sa date.</p>
            <p>Pas de compte, pas de publicité, pas de traceur. Ce que vous faites sur le site (quiz, curseurs, comparaisons) reste sur votre appareil. Seule exception : le formulaire <a href="/demandes/">Faire une demande</a>, que vous choisissez d&apos;envoyer.</p>
          </div>
          <p className="pied-maj">Données mises à jour le {SITE.miseAJour}.</p>
        </footer>
      </body>
    </html>
  );
}
