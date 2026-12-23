// Garde une copie de l'appli pour qu'elle s'ouvre vite, et la met à jour dès qu'il y a du réseau.
const C='brumeval-v12',V='?v=12';
const FILES=['./','loup-garou.html','un-ecran.html','manifest.webmanifest','icon-192.png','icon-512.png',...['commun.css','jeux.css','commun.js','salon.js','accueil.js','jeux/titres.js','jeux/questions.js','jeux/blind-test.js','jeux/complicite.js','jeux/mot.js','jeux/mots.js'].map(f=>f+V)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  // la musique est diffusée directement (requêtes partielles), sans passer par le cache
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/musique/')||e.request.headers.has('range'))return;
  const nav=e.request.mode==='navigate'; // une page s'ouvre hors ligne même avec un code dans l'adresse
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&r.status===200&&!(nav&&u.search)){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{})}return r}).catch(()=>caches.match(e.request,{ignoreSearch:nav})));
});
