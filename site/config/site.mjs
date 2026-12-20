// Réglages du site. Les liens vides ne s'affichent pas.
export const SITE = {
  titre: "Présidentielle 2027",
  // Lien public, en lecture seule, vers le Google Drive du projet. À remplir
  // seulement quand le responsable a décidé de le partager.
  lienDrive: "https://drive.google.com/drive/folders/1jpY4F8-s29voRQpr2Sh5QwWBPzZXx9TI?usp=sharing",
  // Dépôt GitHub du projet (code du site et documents).
  lienDepot: "https://github.com/wawkadura/presidentielle-2027",
  // Adresse du serveur MCP (dossier ../mcp, Cloudflare Workers). Vide : la section ne s'affiche pas.
  lienMcp: "https://election-2027-mcp.election-2027-mcp.workers.dev/mcp",
  miseAJour: "14 décembre 2026",
};

// Les présidences, affichées de la même façon sur tous les graphes.
export const PRESIDENCES = [
  { nom: "Mitterrand", debut: 1981.38, fin: 1995.37 },
  { nom: "Chirac", debut: 1995.37, fin: 2007.37 },
  { nom: "Sarkozy", debut: 2007.37, fin: 2012.37 },
  { nom: "Hollande", debut: 2012.37, fin: 2017.37 },
  { nom: "Macron", debut: 2017.37, fin: 2027.0 },
];

// Envoi des demandes (page Demandes) : base Firestore du projet Firebase.
// La clé web Firebase est publique par conception ; ce sont les règles
// (firestore.rules) qui n'autorisent que l'ajout d'une demande bien formée.
export const DEMANDES = {
  projet: "edub-websites",
  cleWeb: "AIzaSyCd9vQ8WfMr4yRSV6GatvtEaPPuo7fKmoA",
};
