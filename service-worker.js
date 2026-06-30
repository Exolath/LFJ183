const CACHE='lfj183-alpha-0-1-v2';
const ASSETS=['./','index.html','css/style.css','js/app.js','manifest.webmanifest','config/modules.json','config/verifs.json','assets/logo-app.png','assets/icon-192.png','assets/icon-512.png','assets/icon-verifications.png','assets/icon-documentation.png','assets/icon-contacts-utiles.png','assets/icon-outils.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>k!==CACHE?caches.delete(k):null))));self.clients.claim()});
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
