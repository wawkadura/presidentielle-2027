// Graphes de chaque thème. Règles (voir la page Méthode) :
// - indicateurs officiels, repris tels quels de la fiche citée (src) ;
// - série entière disponible, axe à partir de zéro par défaut ;
// - une phrase « pourquoi ce graphe » factuelle, sans jugement.
// Une entrée = un tableau d'une fiche : on le trouve par le document (doc),
// la fiche (src), un titre de section (section, facultatif) et une colonne
// qu'il contient (colonne). On trace les colonnes listées dans series.
export const GRAPHES = {
  "01": [
    {
      id: "dette",
      titre: "Dette publique",
      unite: "% du PIB",
      doc: "NB-31", src: "SRC-0102",
      colonne: "Dette Maastricht (% du PIB)",
      series: ["Dette Maastricht (% du PIB)"],
      pourquoi: "Indicateur officiel de la dette de toutes les administrations publiques (Insee), celui des règles européennes.",
    },
    {
      id: "solde",
      titre: "Solde public (déficit si négatif)",
      unite: "% du PIB",
      doc: "NB-31", src: "SRC-0103",
      section: "Tableau annuel",
      colonne: "Solde public (% du PIB)",
      series: ["Solde public (% du PIB)", "Solde primaire (% du PIB, déduit)"],
      pourquoi: "Écart annuel entre recettes et dépenses publiques (Insee) ; le solde primaire retire la charge d'intérêts.",
    },
    {
      id: "depenses-recettes",
      titre: "Dépenses, recettes et prélèvements obligatoires",
      unite: "% du PIB",
      doc: "NB-31", src: "SRC-0104",
      colonne: "Dépenses publiques (% du PIB)",
      series: ["Dépenses publiques (% du PIB)", "Recettes publiques (% du PIB)", "Prélèvements obligatoires (% du PIB)"],
      pourquoi: "Les trois grandeurs dont dépend le solde, dans la définition de l'Insee.",
    },
    {
      id: "interets",
      titre: "Charge d'intérêts de la dette",
      unite: "% du PIB",
      doc: "NB-31", src: "SRC-0105",
      colonne: "Intérêts (% du PIB)",
      series: ["Intérêts (% du PIB)"],
      pourquoi: "Ce que coûte chaque année la dette déjà contractée (Insee).",
    },
    {
      id: "taux",
      titre: "Taux d'emprunt à 10 ans",
      unite: "%",
      doc: "NB-31", src: "SRC-0105",
      colonne: "Taux à 10 ans France (%)",
      series: ["Taux à 10 ans France (%)", "Taux à 10 ans Allemagne (%)"],
      pourquoi: "Le prix auquel l'État emprunte, comparé à l'Allemagne (référence habituelle en zone euro).",
    },
    {
      id: "europe-dette",
      titre: "Dette publique en Europe",
      unite: "% du PIB",
      doc: "NB-31", src: "SRC-0131",
      section: "1. Dette publique",
      colonne: "France",
      series: ["France", "Allemagne", "Italie", "Espagne", "Pays-Bas", "Zone euro `EA20`", "UE à 27"],
      pourquoi: "Même indicateur, même source (Eurostat) pour la France et ses voisins.",
    },
    {
      id: "europe-solde",
      titre: "Solde public en Europe",
      unite: "% du PIB",
      doc: "NB-31", src: "SRC-0131",
      section: "2. Solde public",
      colonne: "France",
      series: ["France", "Allemagne", "Italie", "Espagne", "Pays-Bas", "Zone euro `EA20`", "UE à 27"],
      pourquoi: "Même indicateur, même source (Eurostat) pour la France et ses voisins.",
    },
  ],
};
