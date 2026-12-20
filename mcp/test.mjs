// Test local, sans Cloudflare : node test.mjs [adresse du site]
// Simule une IA qui appelle chaque outil.
import serveur from "./src/index.js";
const env = { SITE: process.argv[2] || "https://election-2027.web.app" };
let n = 0;
const appel = async (method, params) => {
  const r = await serveur.fetch(new Request("https://test/mcp", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: ++n, method, params }) }), env);
  return r.json();
};
const init = await appel("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "0" } });
console.log("initialize :", init.result.serverInfo.name, init.result.protocolVersion);
const { result } = await appel("tools/list", {});
console.log("outils :", result.tools.map((t) => t.name).join(", "));
const essais = [
  ["lister_themes", {}], ["lire_theme", { theme: "retraites", partie: "options" }], ["lister_candidats", {}],
  ["positions_candidat", { candidat: "Le Pen", theme: "04" }], ["comparer_candidats", { theme: "2", candidats: ["Roussel", "Attal"] }],
  ["chiffres", { theme: "01" }], ["chiffres", { theme: "01", graphe: "dette" }], ["chercher", { texte: "âge légal" }],
  ["chercher_sources", { type: "STAT", limite: 3 }], ["source", { id: "SRC-0106, 4" }], ["lire_document", { fichier: "NB-22" }], ["lire_document", { fichier: "NB-22", page: 2 }], ["positions_candidat", { candidat: "Zemmour", fiche_complete: true }],
  ["methode", {}], ["lire_theme", { theme: "inexistant" }],
];
let echecs = 0;
for (const [name, args] of essais) {
  const r = await appel("tools/call", { name, arguments: args });
  const texte = r.result?.content?.[0]?.text || JSON.stringify(r.error);
  const attendu = name === "lire_theme" && args.theme === "inexistant" ? r.result?.isError : !r.result?.isError;
  if (!attendu) echecs++;
  console.log(`${attendu ? "ok " : "KO "} ${name} ${JSON.stringify(args)} → ${texte.length} car. : ${texte.slice(0, 110).replace(/\n/g, " ⏎ ")}`);
}
process.exit(echecs ? 1 : 0);
