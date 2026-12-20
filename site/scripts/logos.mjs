// Télécharge une fois l'icône de site (logo) de chaque organisme reconnu,
// dans public/logos/<domaine>.png. À relancer seulement quand on ajoute
// un organisme dans config/organismes.mjs : `npm run logos`.
import fs from "node:fs";
import { ORGANISMES } from "../config/organismes.mjs";

const DOSSIER = new URL("../public/logos/", import.meta.url);
fs.mkdirSync(DOSSIER, { recursive: true });
const domaines = [...new Set(ORGANISMES.map((o) => o.domaine))];
let ok = 0;
for (const d of domaines) {
  const dest = new URL(`${d}.png`, DOSSIER);
  if (fs.existsSync(dest)) { ok++; continue; }
  const r = await fetch(`https://www.google.com/s2/favicons?domain=${d}&sz=128`);
  // Un refus renvoie parfois une page web au lieu d'une image : ne garder que les images.
  if (!r.ok || !(r.headers.get("content-type") || "").startsWith("image/")) { console.error("pas de logo :", d); continue; }
  fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
  ok++;
}
console.log(`logos : ${ok}/${domaines.length}`);
