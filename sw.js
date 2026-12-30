// Garde une copie de l'appli pour qu'elle s'ouvre vite, et la met à jour dès qu'il y a du réseau.
const C='brumeval-v48',V='?v=48';
const FILES=['./','polices/bricolage.woff2','polices/anybody.woff2',...['facade','hall','quiz','genre','blind','rapide','mise','seul','portes'].flatMap(s=>['mega/'+s+'.webp','mega/'+s+'-h.webp']),'loup-garou.html','un-ecran.html','manifest.webmanifest','grain.png','icon-192.png','icon-512.png',...['polices/polices.css','jeux.css','tetes.css','commun.js','sons.js','affiches.js','tetes.js','conteur.js','repliques.js','presentateurs.js','salon.js','jeux/affaires.js','jeux/enquete.js','classiques.css','jeux/classiques-regles.js','jeux/classiques-dessins.js','jeux/classiques-vues.js','jeux/classiques.js','public.js','tele.js','accueil.js','jeux/titres.js','jeux/questions.js','jeux/quiz-questions.js','jeux/mots-jeux.js','jeux/blind-test.js','jeux/quiz.js','jeux/croquis.js','jeux/bluff.js','jeux/mots-ambiance.js','jeux/ambiance.js','jeux/mots-trous.js','jeux/trous.js','jeux/mots-couverts.js','jeux/couverts.js','jeux/tete-affiche.js','jeux/mega-questions.js','jeux/mega.js','foire.css','jeux/foire.js','jeux/foire-3d.js','jeux/foire-vues.js','plateau3d.js','lib/three.js','jeux/mots-rire.js','jeux/rire.js','equipes.js','jeux/mots-trois.js','jeux/trois.js','jeux/couleur.js','jeux/couleur-3d.js','jeux/carte-monde.js','jeux/oeuvres.js','jeux/musee.js','jeux/frise.js','jeux/complicite.js','jeux/mot.js','jeux/mots.js','brumeval.css','jeux/brumeval.js','jeux/brumeval-vues.js'].map(f=>f+V),...['lieu-jour','lieu-soir','lieu-nuit','loup','loupnoir','loupblanc','voyante','sorciere','garde','chasseur','cupidon','renard','petitefille','corbeau','ours','ancien','idiot','villageois','vie','mort','tombe'].map(n=>'brumeval/'+n+'.webp'+V)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  // la musique est diffusée directement (requêtes partielles), sans passer par le cache
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/musique/')||e.request.headers.has('range'))return;
  /* un fichier numéroté (?v=) ne change jamais sans changer de numéro : on sert la copie tout de suite, sans interroger le réseau.
     Sinon chaque ouverture attendait la réponse du serveur pour une cinquantaine de fichiers. */
  const fixe=u.search===V||u.pathname.includes('/polices/');
  const nav=e.request.mode==='navigate'; // une page s'ouvre hors ligne même avec un code dans l'adresse
  const reseau=()=>fetch(e.request).then(r=>{if(r.ok&&r.status===200&&!(nav&&u.search)){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{})}return r});
  e.respondWith(fixe?caches.open(C).then(c=>c.match(e.request)).then(r=>r||reseau()).catch(reseau):reseau().catch(()=>caches.match(e.request,{ignoreSearch:nav})));
});
