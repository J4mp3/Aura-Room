// Service worker de la app de sellos (generado por el editor de tarjetas).
// Permite instalarla y abrirla sin internet. Siempre busca primero la versión más nueva.
// Solo toca SUS cachés: en usuario.github.io todas las apps, webs y tarjetas comparten el mismo espacio.
const CACHE_NAME = 'sellos-tf-auraroom-99g3-v2026-12-17.4';
const FAMILIA = 'sellos-tf-auraroom-99g3-', VIEJA = 'sellos-aura-room-';
function esPropio(k){ return k.indexOf(FAMILIA) === 0 || (k.indexOf(VIEJA) === 0 && /^\d/.test(k.slice(VIEJA.length))); }
const APP_SHELL = ["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./logo.png","./logo-pagina.png","./logo-tarjeta.png"];
self.addEventListener('install', function(e){ e.waitUntil(caches.open(CACHE_NAME).then(function(c){ return c.addAll(APP_SHELL).catch(function(){}); })); self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k !== CACHE_NAME && esPropio(k); }).map(function(k){ return caches.delete(k); })); })); self.clients.claim(); });
self.addEventListener('fetch', function(e){
  if(e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then(function(r){ if(r && r.status === 200){ var cp = r.clone(); caches.open(CACHE_NAME).then(function(c){ c.put(e.request, cp); }); } return r; })
    .catch(function(){ return caches.open(CACHE_NAME).then(function(c){ return c.match(e.request, { ignoreSearch: true }).then(function(m){ return m || c.match('./index.html'); }); }); }));
});
