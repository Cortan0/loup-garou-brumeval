/* Contrôle les enquêtes du « Fin mot de l'affaire » (jeux/affaires.js). Pour chaque niveau, fabrique des affaires, relit leurs indices
   tels qu'ils sont écrits à l'écran, et cherche toutes les solutions avec un second calcul, indépendant du premier.
   À lancer après tout changement d'une phrase ou d'une règle : node outils/affaires.mjs [nombre par niveau] */
import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';import {fileURLToPath} from 'node:url';
const R=path.dirname(path.dirname(fileURLToPath(import.meta.url))),lire=f=>fs.readFileSync(path.join(R,f),'utf8'),K=+process.argv[2]||40;
vm.runInThisContext(`var window=globalThis,document={addEventListener(){},documentElement:{dataset:{}}},JEUX={},ACTIONS={},ATUI={},S={},ME={av:{n:1}},AVN={};
const sv=()=>{},ld=()=>null,ri=n=>Math.floor(Math.random()*n),rnd=a=>a[ri(a.length)],cleanAv=a=>a||{},shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]]}return a},de=n=>/^[aeiouyhéèêîôûœ]/i.test(n)?'d’'+n:'de '+n;
${['tetes.js','jeux/tete-affiche.js','jeux/affaires.js'].map(lire).join('\n')}\n;globalThis.A=AFFAIRE`);
const NB={une:1,deux:2,trois:3,quatre:4,cinq:5,six:6};
/* une phrase devient un test sur la soirée : V[heure][suspect] = pièce, v = heure du vol */
function comprendre(a,x){
  const t=x.t[0].toLowerCase()+x.t.slice(1),q=x.q,noms=a.gens.map(g=>g.court),G=noms.map((n,i)=>[x.t.search(new RegExp('(^|[^\\p{L}])'+n+'([^\\p{L}]|$)','u')),i]).filter(z=>z[0]>=0).sort((u,v)=>u[0]-v[0]).map(z=>z[1]);
  const L=a.piece.map((p,i)=>[p[1],i]).sort((u,v)=>v[0].length-u[0].length);let r=t;const P=[];for(const[n,i]of L)for(let k;(k=r.indexOf(n))>=0;r=r.slice(0,k)+'#'.repeat(n.length)+r.slice(k+n.length))P.push([k,i]);
  const H=[];a.heure.forEach((h,i)=>{for(const m of t.matchAll(new RegExp(h,'g')))H.push([m.index,i])});[P,H].forEach(Z=>Z.sort((u,v)=>u[0]-v[0]));
  const[p,p2]=P.map(z=>z[1]),[h,h2]=H.map(z=>z[1]),o=G[0],nb=(V,h,p)=>V[h].filter(z=>z===p).length;
  const tr=t.match(/avec (un chapeau|des lunettes|une barbe ou une moustache|un habit \S+?)(?=[ .])/),mot=tr&&tr[1].replace(/^(un|des) /,'').replace(/^une barbe.*/,'barbe'),E=tr?a.gens.map((g,i)=>g.tr.includes(mot)?i:-1).filter(i=>i>=0):[];
  if(q>=0){
    if(/je n’ai pas quitté/.test(t))return V=>V[h][q]===p&&V[h2][q]===p;
    if(/puis|on m’a vu/.test(t))return V=>V[h][q]===p&&V[h2][q]===p2;
    if(/demandez donc|croisé/i.test(t))return V=>V[h][q]===p&&V[h][o]===p;
    if(/seule?\b/.test(t))return V=>V[h][q]===p&&nb(V,h,p)===1;
    if(/Où \?|même pièce/.test(t))return V=>V[h][q]===V[h][o];
    if(/nous étions/.test(t)){const n=NB[t.match(/étions (\S+)/)[1]];return V=>V[h][q]===p&&nb(V,h,p)===n}
    if(/n’y était pas|attendu|pas l’ombre|était ailleurs/.test(t))return V=>V[h][q]===p&&V[h][o]!==p}
  else{
    if(/encore à sa place/.test(t))return(V,v)=>v>h;if(/déjà vide/.test(t))return(V,v)=>v<h;
    if(/ronde|éteint/.test(t))return V=>nb(V,h,p)===0;if(/[Uu]ne seule/.test(t))return V=>nb(V,h,p)===1;
    if(/verres|compté/.test(t)){const n=NB[t.match(/(deux|trois|quatre|cinq|six) personnes/)[1]];return V=>nb(V,h,p)===n}
    if(/photo/.test(t))return V=>E.some(s=>V[h][s]===p);if(/formel/.test(t))return V=>!E.some(s=>V[h][s]===p);
    if(/aucune trace/.test(t))return V=>V.every(v=>v[o]!==p);if(/ticket/.test(t))return V=>V[h][o]===p}
  throw new Error('Phrase incomprise : '+t)}
/* les heures sont indépendantes : on énumère chaque heure à part, en gardant les autres à la vérité */
function solutions(a,F){const S=a.gens.length,P=a.piece.length,N=P**S,out=[],W=Array.from({length:N},(_,i)=>Array.from({length:S},(_,s)=>Math.floor(i/P**s)%P));
  const touche=a.I.map(x=>a.heure.map((h,t)=>/Aucune trace/.test(x.t)||x.t.includes(h)));
  for(let c=0;c<S;c++){const ok=a.heure.map((_,t)=>W.filter(w=>a.I.every((x,k)=>{if(x.q===c||!touche[k][t]||/encore à sa place|déjà vide/.test(x.t))return true;
      /* une phrase sur deux heures se vérifie morceau par morceau : on suppose l'autre heure bonne */
      return x.q>=0&&touche[k].filter(Boolean).length>1?W2(a,x,t,w):F[k](a.V.map((v,u)=>u===t?w:/Aucune trace/.test(x.t)?v.map(()=>-1):v))})));
    if(ok.some(l=>!l.length))continue;
    for(let h=0;h<3;h++){if(!a.I.every((x,k)=>!/encore à sa place|déjà vide/.test(x.t)||F[k](null,h)))continue;
      if(!ok[h].some(w=>w[c]===0&&w.filter(z=>!z).length===1))continue;for(let l=1;l<P;l++)if(ok[h+1].some(w=>w[c]===l))out.push([c,h,l])}}
  return out}
const W2=(a,x,t,w)=>{const L=a.piece.map((p,i)=>[x.t.indexOf(p[1]),i,x.t.lastIndexOf(p[1])]).filter(z=>z[0]>=0).sort((u,v)=>u[0]-v[0]),H=a.heure.map((h,i)=>[x.t.indexOf(h),i]).filter(z=>z[0]>=0).sort((u,v)=>u[0]-v[0]),k=H.findIndex(z=>z[1]===t);return w[x.q]===(L[k]||L[0])[1]};
let rate=0;
for(let n=0;n<3;n++){let ms=0,max=0;const I=[],D=[[],[],[]],vus={};
  for(let i=0;i<K;i++){const t=performance.now(),a=A.creer(n),d=performance.now()-t;ms+=d;max=Math.max(max,d);I.push(a.I.length);a.dur.forEach((x,j)=>D[j].push(x));
    const F=a.I.map(x=>comprendre(a,x)),dire=m=>{rate++;if(rate<4)console.log('ERREUR',m,JSON.stringify({c:a.c,h:a.h,l:a.l,V:a.V,noms:a.gens.map(g=>g.court),I:a.I.map(x=>x.t)}))};
    a.I.forEach((x,k)=>{if(F[k](a.V,a.h)!==(x.q!==a.c))dire('vérité ou mensonge : '+x.t)});
    if(a.V[a.h].filter(z=>!z).length!==1||a.V[a.h][a.c]!==0||a.V[a.h+1][a.c]!==a.l)dire('règles du monde');
    const s=solutions(a,F);if(s.length!==1||s[0].join()!==[a.c,a.h,a.l].join())dire('solutions '+JSON.stringify(s));vus[a.titre]=1}
  const moy=L=>(L.reduce((x,y)=>x+y,0)/L.length).toFixed(1);
  console.log(`Niveau ${n} : ${K} affaires, ${moy(I)} indices (${Math.min(...I)} à ${Math.max(...I)}), preuves heure ${moy(D[0])} · innocents ${moy(D[1])} · cachette ${moy(D[2])} (au plus ${D.map(d=>Math.max(...d))}), ${Math.round(ms/K)} ms en moyenne, ${Math.round(max)} au plus`)}
console.log(rate?rate+' erreurs':'Aucune erreur : une seule solution à chaque affaire.');process.exit(rate?1:0);
