// Garde une copie de l'appli pour qu'elle s'ouvre vite, et la met à jour dès qu'il y a du réseau.
const C='brumeval-v10';
const FILES=['./','index.html','un-ecran.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  // la musique est diffusée directement (requêtes partielles), sans passer par le cache
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/musique/')||e.request.headers.has('range'))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&r.status===200){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{})}return r}).catch(()=>caches.match(e.request)));
});
