import Markdown from "@/components/Markdown";
import Icone from "@/components/Icone";
import Picto from "@/components/Picto";
import { methode, themes, sources, documents, nomTheme } from "@/lib/data";
import { personnes } from "@/lib/candidats";
import { donneesQuiz } from "@/lib/quiz";
import { donneesMesures } from "@/lib/quiz-mesures";

export const metadata = { title: "Méthode" };

const RUBRIQUES = ["Position résumée", "Mesure phare", "Chiffrage annoncé", "Source primaire", "Date"];
const rempli = (v?: string) => !!v && v !== "—" && !/^non (documenté|relevé|publié)/i.test(v);
const nbGraphes = themes.reduce((n, t) => n + t.graphes.length, 0);
const compte = (k: string, v: string) => sources.filter((s) => s[k] === v).length;

const ETAPES = [
  ["collecte", "Collecter", "On part des sources primaires : statistique publique (Insee, Eurostat…), textes de loi, programmes publiés. La presse et les think tanks ne servent qu'à repérer les angles morts, toujours par paires de sensibilités opposées."],
  ["tri", "Classer", "Chaque source reçoit trois étiquettes visibles : sa strate (quel poids comme preuve), sa fiabilité (note sur 5 critères) et son orientation (déclarée, jamais devinée)."],
  ["verif", "Vérifier", "Chaque affirmation est découpée, qualifiée, confrontée à la source primaire et à la meilleure critique, puis reçoit un verdict factuel, jamais politique."],
  ["grille", "Rédiger", "Les informations sont rangées dans des fiches au même gabarit : même plan pour les 12 thèmes, mêmes rubriques pour les 12 candidats."],
  ["oeil", "Contrôler", "Des contrôles automatiques vérifient la cohérence de toutes les fiches avant chaque mise à jour. La méthode prévoit aussi une relecture par plusieurs IA de familles différentes et par deux personnes."],
  ["maj", "Publier et corriger", "Le site est mis à jour à partir de la base. Toute correction laisse une trace : ancienne version, erreur, source, nouvelle version, date."],
];

const VERDICTS = [
  ["pour", "Confirmé"], ["pour", "Globalement confirmé, chiffre imprécis"], ["info", "Dépend fortement des hypothèses"],
  ["inconnu", "Causalité non établie"], ["contre", "Données contradictoires"], ["inconnu", "Non vérifiable à ce stade"],
];

export default function Methode() {
  const total = sources.length;
  return (
    <div className="methode">
      <header className="methode-hero">
        <div className="methode-hero-in">
          <h1>Comment ce site est fabriqué</h1>
          <p>Une neutralité parfaite n&apos;existe pas : choisir un chiffre, un graphe ou un ordre, c&apos;est déjà faire un choix. Ce site s&apos;engage à faire <strong>les mêmes choix pour tout le monde</strong>, à les <strong>montrer</strong>, et à vous laisser les <strong>modifier</strong>.</p>
          <ul className="compteurs">
            <li><strong>{total}</strong><span>sources</span></li>
            <li><strong>330</strong><span>fiches vérifiées</span></li>
            <li><strong>{documents.length}</strong><span>documents</span></li>
            <li><strong>{nbGraphes}</strong><span>graphes</span></li>
            <li><strong>{themes.length} × {personnes.length}</strong><span>thèmes × candidats</span></li>
          </ul>
        </div>
      </header>

      <div className="page">
        <section className="m-bloc">
          <h2>Le principe : trois couches qui ne se mélangent pas</h2>
          <div className="couches">
            <div className="couche couche-faits"><Icone nom="stat" taille={30} /><h3>Les faits</h3><p>Le droit, les statistiques publiques, les votes, les programmes tels que publiés. Les mêmes pour tout le monde.</p><span className="ou">Sur ce site</span></div>
            <div className="couche couche-persp"><Icone nom="bulle" taille={30} /><h3>Les points de vue</h3><p>Analyses, chiffrages, critiques. Toujours attribués à qui les avance, et confrontés à l&apos;avis opposé.</p><span className="ou">Sur ce site, étiquetés</span></div>
            <div className="couche couche-valeurs"><Icone nom="personne" taille={30} /><h3>Vos valeurs</h3><p>Ce qui compte le plus pour vous, vos lignes rouges. Personne ne peut les choisir à votre place.</p><span className="ou">Chez vous</span></div>
          </div>
        </section>

        <section className="m-bloc">
          <h2>Le chemin d&apos;une information, étape par étape</h2>
          <ol className="etapes">
            {ETAPES.map(([ic, titre, texte], i) => (
              <li key={titre}>
                <span className="etape-num">{i + 1}</span>
                <span className="etape-icone"><Icone nom={ic} taille={28} /></span>
                <h3>{titre}</h3>
                <p>{texte}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="m-bloc">
          <h2>Exemple : vérifier une promesse</h2>
          <div className="exemple">
            <p className="exemple-citation"><Icone nom="bulle" taille={24} /> « Notre réforme créera 500 000 emplois, augmentera les salaires et ne coûtera rien. »</p>
            <p className="aide">On ne juge pas la phrase en bloc : on la découpe en trois affirmations, et chacune est vérifiée séparément.</p>
            <ol className="exemple-morceaux">
              <li><strong>Créera 500 000 emplois</strong><span>C&apos;est une prévision : sur quelle étude repose-t-elle ? Qu&apos;en disent des sources indépendantes ?</span></li>
              <li><strong>Augmentera les salaires</strong><span>C&apos;est un lien de cause à effet : est-il établi ? Salaire brut, net, ou pouvoir d&apos;achat ?</span></li>
              <li><strong>Ne coûtera rien</strong><span>C&apos;est un chiffrage : par qui, avec quelles hypothèses ? Y a-t-il un chiffrage indépendant ?</span></li>
            </ol>
            <p className="aide">Chaque morceau reçoit un verdict factuel :</p>
            <ul className="verdicts">{VERDICTS.map(([ic, v]) => <li key={v}><Icone nom={ic} taille={18} /> {v}</li>)}</ul>
          </div>
        </section>

        <section className="m-bloc">
          <h2>D&apos;où viennent les {total} sources</h2>
          <p className="aide">La strate dit quel poids une source a comme preuve. La grande majorité sont des faits et du droit.</p>
          <div className="barre" role="img" aria-label="Répartition des sources par strate">
            {[["A", "Faits et droit"], ["B", "Engagements déclarés"], ["C", "Modélisations, chiffrages"], ["D", "Presse, sondages"]].map(([k, nom]) => {
              const n = compte("strate", k);
              return <span key={k} className={`barre-part strate-fond-${k}`} style={{ flexGrow: n }}><strong>{n}</strong> {nom}</span>;
            })}
          </div>
          <div className="barre barre-fiab" role="img" aria-label="Répartition des sources par fiabilité">
            {["A", "B", "C"].map((k) => {
              const n = compte("fiabilite", k);
              return <span key={k} className={`barre-part fiab-fond-${k}`} style={{ flexGrow: n }}><strong>{n}</strong> fiabilité {k}</span>;
            })}
          </div>
          <p className="aide">Aucune source notée D ou E n&apos;est utilisée. <a href="/sources/">Voir toutes les sources, avec leurs logos</a>.</p>
        </section>

        <section className="m-bloc">
          <h2>Ce qui a été rempli, candidat par candidat</h2>
          <p className="aide">Chaque case : combien des 5 rubriques (position, mesure phare, chiffrage, source, date) sont documentées pour ce candidat sur ce thème. Les cases claires sont des manques, montrés tels quels.</p>
          <div className="matrice-defile">
            <table className="matrice">
              <thead>
                <tr><th />{themes.map((t) => <th key={t.num} title={nomTheme(t)}><Picto num={t.num} taille={22} /></th>)}</tr>
              </thead>
              <tbody>
                {personnes.map((p) => (
                  <tr key={p.slug}>
                    <th>
                      <a href={`/candidats/${p.slug}/`} style={{ "--c": p.couleur } as React.CSSProperties}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/candidats/${p.slug}.jpg`} alt="" width={28} height={28} />{p.prenomNom}
                      </a>
                    </th>
                    {themes.map((t) => {
                      const c = t.candidats.find((x) => x["Personne (parti)"].startsWith(p.cle + " ("));
                      const n = c ? RUBRIQUES.filter((r) => rempli(c[r])).length : 0;
                      return <td key={t.num} className={`niveau-${n}`} title={`${p.prenomNom}, ${nomTheme(t)} : ${n} rubriques sur 5`}>{n}</td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="legende-matrice"><span className="niveau-0">0</span><span className="niveau-2">2</span><span className="niveau-4">4</span><span className="niveau-5">5</span> rubriques documentées sur 5</p>
        </section>

        <section className="m-bloc">
          <h2>Les pièges qu&apos;on évite</h2>
          <div className="pieges">
            <article className="piege">
              <div className="mini-graphes" aria-hidden="true">
                <svg viewBox="0 0 120 70"><path d="M8 62h108M8 8v54" stroke="#5b6476" fill="none" /><path d="M12 50 L40 30 L70 38 L112 12" stroke="#c0307a" strokeWidth="3" fill="none" /><text x="60" y="8" textAnchor="middle" fontSize="9" fill="#8a5a00">axe coupé</text></svg>
                <svg viewBox="0 0 120 70"><path d="M8 62h108M8 8v54" stroke="#5b6476" fill="none" /><path d="M12 40 L40 36 L70 38 L112 33" stroke="#2f3fc6" strokeWidth="3" fill="none" /><text x="60" y="8" textAnchor="middle" fontSize="9" fill="#1e9a5f">axe à zéro</text></svg>
              </div>
              <h3>Le graphe qui exagère</h3>
              <p>Un axe qui ne part pas de zéro grossit les écarts. Nos graphes partent de zéro ; si vous zoomez, un message le signale.</p>
            </article>
            <article className="piege">
              <div className="piege-icone"><Icone nom="calendrier" taille={40} /></div>
              <h3>La période choisie exprès</h3>
              <p>En choisissant bien les années, on fait dire n&apos;importe quoi à une courbe. Par défaut, toute la période disponible est affichée ; c&apos;est vous qui la réduisez.</p>
            </article>
            <article className="piege">
              <div className="piege-icone"><Icone nom="des" taille={40} /></div>
              <h3>Le premier de la liste</h3>
              <p>Être affiché en premier avantage. L&apos;ordre des candidats est tiré au sort à chaque visite ; l&apos;ordre alphabétique reste disponible.</p>
            </article>
            <article className="piege">
              <div className="piege-icone"><Icone nom="palette" taille={40} /></div>
              <h3>Les couleurs qui orientent</h3>
              <p>Aucune couleur de parti. Chaque candidat a une couleur donnée par ordre alphabétique ; les courbes sont lisibles par les personnes daltoniennes.</p>
            </article>
            <article className="piege">
              <div className="piege-icone"><Icone nom="trou" taille={40} /></div>
              <h3>Le silence</h3>
              <p>Une information absente n&apos;est jamais cachée : elle est écrite « non documenté dans les sources », en orange, pour tout le monde pareil.</p>
            </article>
            <article className="piege">
              <div className="piege-icone"><Icone nom="sondage" taille={40} /></div>
              <h3>Le sondage isolé</h3>
              <p>Un écart de 1 à 3 points n&apos;est jamais lu comme une avance : la marge d&apos;erreur est d&apos;environ ±3 points pour 1 000 personnes interrogées.</p>
            </article>
            <article className="piege">
              <div className="piege-icone"><Icone nom="podium" taille={40} /></div>
              <h3>Le classement</h3>
              <p>Pas de note, pas de « meilleur candidat ». Le site montre ; vous décidez selon vos priorités. Une seule exception, assumée : les deux quiz (<a href="#quiz">curseurs</a> et <a href="#quiz-mesures">mesures</a>), qui comparent vos propres réponses aux positions documentées.</p>
            </article>
            <article className="piege">
              <div className="piege-icone"><Icone nom="balance" taille={40} /></div>
              <h3>La fausse égalité</h3>
              <p>Mêmes questions pour tous, mais une affirmation mal étayée n&apos;est pas présentée comme aussi solide qu&apos;un fait vérifié par dix sources.</p>
            </article>
          </div>
        </section>

        <section className="m-bloc" id="quiz">
          <h2>Comment marche le quiz par curseurs</h2>
          <p>Le <a href="/quiz-curseurs/">quiz par curseurs</a> est, avec le <a href="#quiz-mesures">quiz par programme</a>, le seul endroit du site où un pourcentage apparaît à côté d&apos;un nom. Ce n&apos;est pas un classement du site : c&apos;est la comparaison entre vos réponses et ce que disent les documents. Voici ses règles.</p>
          <ul className="quiz-regles">
            <li><strong>Tout reste chez vous.</strong> Vos réponses sont gardées dans votre navigateur. Elles ne sont envoyées ni au site, ni à personne. Le calcul se fait sur votre appareil. Pour les effacer : le bouton « Tout effacer et recommencer », en bas du résultat.</li>
            <li><strong>Les curseurs viennent des fiches.</strong> Chaque curseur reprend deux options de la partie « Les grandes options en débat » d&apos;un thème, avec leurs arguments et leurs objections.</li>
            <li><strong>Des explications en clair.</strong> Pour chaque curseur, le quiz explique la question, donne un exemple, définit les mots, et résume la situation actuelle en France et les arguments de chaque côté. Ce texte est une version simplifiée des fiches : les deux quiz sont les seuls endroits du site où un texte est réécrit. Chaque fait donné sur la situation actuelle est contrôlé contre la fiche du thème à chaque mise à jour, et le texte complet de la fiche, avec ses sources, reste à un clic.</li>
            <li><strong>Une place = une preuve.</strong> Un candidat n&apos;est placé d&apos;un côté que si la fiche le nomme parmi ceux qui défendent cette option, ou si sa position publiée le dit. La preuve est affichée. Sans preuve, il n&apos;est pas placé : ce n&apos;est compté ni pour, ni contre.</li>
            <li><strong>« Tout à fait » ou « plutôt ».</strong> Un candidat est placé « tout à fait » du côté où la fiche le cite. Il est placé « plutôt » quand les documents disent aussi autre chose : une mesure qui va dans l&apos;autre sens, une version plus légère, ou seulement une partie de la proposition. Il est placé « entre les deux » quand la fiche le cite des deux côtés. La raison est écrite, avec les mots du document : touchez le visage d&apos;un candidat pour la lire, avec ce qu&apos;il propose sur le thème.</li>
            <li><strong>Le calcul.</strong> Pour chaque curseur commun, même place = 100 % d&apos;accord, bouts opposés = 0 %. Le résultat est la moyenne. Vos sujets prioritaires pèsent jusqu&apos;à {donneesQuiz.reglages.poidsMax} fois plus.</li>
            <li><strong>Des questions qui départagent.</strong> Une question n&apos;entre dans le quiz que si au moins {donneesQuiz.reglages.minPlaces} des {donneesQuiz.personnes.length} personnes suivies y sont placées, et pas toutes du même côté. Aujourd&apos;hui, {donneesQuiz.questions.filter((q) => q.quiz).length} débats sur {donneesQuiz.questions.length} remplissent cette condition. Les autres restent sur la page <a href="/comparer/#curseurs">Comparer</a>. La règle s&apos;applique toute seule à chaque mise à jour : personne ne choisit les questions à la main selon les candidats.</li>
            <li><strong>Pas de pourcentage sans matière.</strong> En dessous de {donneesQuiz.reglages.minCommunes} curseurs en commun, aucun pourcentage n&apos;est affiché pour la personne. Le nombre de curseurs en commun est toujours écrit à côté du pourcentage.</li>
            <li><strong>Toujours les deux côtés.</strong> Pour la personne la plus proche comme pour la plus éloignée, vous lisez sa position, ses arguments et les objections qu&apos;on lui fait.</li>
          </ul>
          <p><strong>Les limites.</strong> {donneesQuiz.questions.filter((q) => q.quiz).length} curseurs ne résument pas un programme. Ranger une personne d&apos;un côté, et choisir entre « tout à fait » et « plutôt », simplifie sa position : ce rangement est un choix d&apos;édition, vérifiable ligne par ligne. Une mesure absente des documents n&apos;est pas prise en compte : si vous en connaissez une, avec sa source, <a href="/demandes/">signalez-la</a>. Les candidats qui ont publié un programme détaillé sont placés sur plus de curseurs que les autres. Le quiz n&apos;est pas un conseil de vote.</p>
        </section>

        <section className="m-bloc" id="quiz-mesures">
          <h2>Comment marche le quiz par programme</h2>
          <p>Le <a href="/quiz-mesures/">quiz par programme</a> pose {donneesMesures.questions.length} questions et montre {donneesMesures.questions.reduce((a, q) => a + q.mesures.length, 0)} mesures. Vous dites celles que vous aimez et celles que vous n&apos;aimez pas, sans savoir qui les propose.</p>
          <ul className="quiz-regles">
            <li><strong>Les noms sont cachés.</strong> Aucun nom de candidat ni de parti n&apos;est affiché avant le résultat. Un contrôle automatique le vérifie à chaque mise à jour. L&apos;ordre des mesures est tiré au hasard sur votre appareil.</li>
            <li><strong>Une mesure = une preuve.</strong> Chaque mesure est attribuée à une personne avec un extrait exact de sa position, montré au résultat. Ce que propose seulement son parti ne lui est pas attribué.</li>
            <li><strong>Des mesures expliquées.</strong> Le texte est une version simplifiée des positions. Les avis pour et contre viennent de la fiche du thème. Quand la fiche n&apos;en contient pas, c&apos;est écrit.</li>
            <li><strong>Une seule carte pour des mesures très proches.</strong> Si plusieurs personnes proposent presque la même chose, la mesure n&apos;apparaît qu&apos;une fois et compte pour toutes. Ses différences sont écrites dans l&apos;explication.</li>
            <li><strong>Le calcul.</strong> Votre préférée compte 1. Une mesure qui vous va aussi compte {String(donneesMesures.reglages.poidsAussi).replace(".", ",")}. Une mesure que vous n&apos;aimez pas retire {String(donneesMesures.reglages.poidsRejet).replace(".", ",")}, une seule fois par personne et par question : un résultat peut donc passer sous 0. Pour chaque personne, le pourcentage est la moyenne sur les questions où vous avez répondu et où elle propose une mesure. Toutes les questions pèsent pareil.</li>
            <li><strong>Pas de pourcentage sans matière.</strong> Il faut au moins {donneesMesures.reglages.minReponses} réponses, et {donneesMesures.reglages.minCommunes} questions en commun avec une personne.</li>
            <li><strong>Tout reste chez vous.</strong> Vos choix sont gardés dans votre navigateur et ne sont envoyés à personne.</li>
          </ul>
          <p><strong>Les limites.</strong> Choisir les questions, résumer une mesure et réunir celles qui se ressemblent sont des choix d&apos;édition, vérifiables au résultat. Une personne peut proposer jusqu&apos;à {donneesMesures.reglages.maxParPersonne} mesures dans une question, ce qui augmente ses chances d&apos;être choisie. Un lecteur qui choisirait une préférée au hasard à chaque question, sans rien rejeter, obtiendrait en moyenne {donneesMesures.hasard[0]} à {donneesMesures.hasard[1]}&nbsp;% selon la personne : un petit écart dans cette zone ne veut rien dire. Certaines mesures très connues peuvent être reconnues malgré l&apos;absence de nom. Ce quiz n&apos;est pas un conseil de vote.</p>
        </section>

        <section className="m-bloc">
          <h2>Ce qui est écarté, sans exception</h2>
          <ul className="exclusions">
            <li><Icone nom="contre" taille={20} /> Les sondages sans notice déposée à la Commission des sondages, et les « consultations en ligne » non représentatives</li>
            <li><Icone nom="contre" taille={20} /> Les contenus sponsorisés, les tracts non sourcés, les blogs anonymes</li>
            <li><Icone nom="contre" taille={20} /> Les extraits vidéo courts coupés de leur contexte</li>
            <li><Icone nom="contre" taille={20} /> Les tribunes qui attaquent une personne plutôt qu&apos;une idée</li>
            <li><Icone nom="contre" taille={20} /> Les polémiques « à chaud » : rien n&apos;entre avant deux jours</li>
          </ul>
        </section>

        <section className="m-bloc">
          <h2>Plusieurs IA qui se contrôlent entre elles</h2>
          <p className="aide">Des IA aident à rassembler et rédiger. Pour limiter leurs biais, la méthode prévoit qu&apos;aucune ne relise son propre travail.</p>
          <ol className="ia">
            <li><Icone nom="fiche" taille={26} /><strong>Une IA rédige</strong><span>la synthèse, à partir des seules sources du corpus.</span></li>
            <li><Icone nom="collecte" taille={26} /><strong>Une autre cherche</strong><span>les oublis, les contre-arguments manquants, les biais.</span></li>
            <li><Icone nom="balance" taille={26} /><strong>Une troisième vérifie</strong><span>la neutralité des mots et le traitement égal des candidats.</span></li>
          </ol>
          <p className="aide">Règle prévue : chaque phrase est comparée à ses sources, et si moins de 95 % sont confirmées, la fiche est réécrite à la main. Les comparaisons entre deux candidats sont refaites en inversant l&apos;ordre, et parfois avec les noms masqués.</p>
        </section>

        <section className="m-bloc">
          <h2>Une erreur ? Une source manquante ?</h2>
          <p>Toute demande est vérifiée avec la même méthode avant d&apos;être ajoutée. <a className="bouton" href="/demandes/"><Icone nom="crayon" taille={18} />Faire une demande</a></p>
        </section>

        <section className="m-bloc">
          <h2>Le texte complet de la méthode</h2>
          <p className="aide">Pour aller au bout du détail : le document de référence, repris tel quel.</p>
          <details>
            <summary>{methode.titre || "Méthodologie unifiée"}</summary>
            <Markdown md={methode.md} />
          </details>
        </section>
      </div>
    </div>
  );
}
