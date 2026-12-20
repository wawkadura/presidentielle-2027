// Service worker de l'application « Présidentielle 2027 ».
// Pages : le réseau d'abord (toujours à jour), la copie gardée si hors ligne.
// Fichiers du site (scripts, styles, images, logos) : la copie gardée d'abord.
const VERSION = "v1";
const PAGES = `pages-${VERSION}`;
const FICHIERS = `fichiers-${VERSION}`;
const ESSENTIEL = ["/", "/themes/", "/candidats/", "/hors-ligne/"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(PAGES).then((c) => c.addAll(ESSENTIEL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((c) => c !== PAGES && c !== FICHIERS).map((c) => caches.delete(c))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/documents/")) return;

  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((rep) => {
          const copie = rep.clone();
          caches.open(PAGES).then((c) => c.put(req, copie));
          return rep;
        })
        .catch(async () => (await caches.match(req)) || (await caches.match("/hors-ligne/"))),
    );
    return;
  }

  if (/^\/(_next\/static|candidats|logos|icones)\//.test(url.pathname) || /\.(png|jpg|svg|ico|woff2?)$/.test(url.pathname)) {
    e.respondWith(
      caches.match(req).then((garde) => garde || fetch(req).then((rep) => {
        if (rep.ok) {
          const copie = rep.clone();
          caches.open(FICHIERS).then((c) => c.put(req, copie));
        }
        return rep;
      })),
    );
  }
});
