/* Service worker del Manuale di Claude: rende il sito installabile e leggibile offline.
   Generato da strumenti/build.py: non modificare sw.js a mano. */
const VERSIONE = "manuale-v__VERSIONE__";
const CORE = __CORE__;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSIONE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSIONE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return; // recensioni e statistiche passano sempre dalla rete
  if (url.pathname.includes("/download/") || url.pathname.endsWith(".pdf") || url.pathname.endsWith(".pptx")
    || url.pathname.endsWith(".docx")) return; // i file scaricabili passano sempre dalla rete
  // pagine, dati e config.js: prima la rete, così le modifiche (per esempio le chiavi delle recensioni) arrivano subito
  const pagina = req.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith(".json")
    || url.pathname.endsWith("/config.js");
  if (pagina) {
    // prima la rete (contenuti aggiornati), poi la copia salvata
    e.respondWith(fetch(req, { cache: "no-cache" }).then((res) => { // no-cache: chiede sempre al server se la pagina è cambiata
      const copia = res.clone();
      caches.open(VERSIONE).then((c) => c.put(req, copia));
      return res;
    }).catch(() => caches.match(req).then((r) => r || caches.match("offline.html"))));
  } else {
    // stile, script e immagini: prima la copia salvata
    e.respondWith(caches.match(req).then((r) => r || fetch(req).then((res) => {
      const copia = res.clone();
      caches.open(VERSIONE).then((c) => c.put(req, copia));
      return res;
    })));
  }
});
