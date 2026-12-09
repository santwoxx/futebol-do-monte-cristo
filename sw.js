/* Futebol Monte Cristo — service worker
   Deixa o app abrir mesmo sem internet (no campo) quando ele está hospedado.
   Ao publicar uma versão nova, troque o número em CACHE. */
const CACHE = "futebol-mc-v3";
const ASSETS = [
  "./",
  "./index.html",
  "./logo.svg",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png",
  "./manifest.webmanifest"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Página: tenta a rede primeiro (versão mais nova); se demorar ou estiver sem sinal, usa a cópia salva. */
function pageNetworkFirst(req) {
  return new Promise(resolve => {
    let settled = false;
    const finish = res => { if (!settled && res) { settled = true; resolve(res); } };
    const fromCache = () => caches.match("./index.html").then(r => r || caches.match("./"));
    const timer = setTimeout(() => fromCache().then(finish), 3500);
    fetch(req)
      .then(res => {
        clearTimeout(timer);
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put("./index.html", copy));
        }
        finish(res);
      })
      .catch(() => {
        clearTimeout(timer);
        fromCache().then(r => finish(r || Response.error()));
      });
  });
}

/* Arquivos (logo, ícones): usa o cache na hora e atualiza em segundo plano. */
function assetStaleWhileRevalidate(req) {
  return caches.match(req).then(hit => {
    const net = fetch(req)
      .then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => hit);
    return hit || net;
  });
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(req.mode === "navigate" ? pageNetworkFirst(req) : assetStaleWhileRevalidate(req));
});
