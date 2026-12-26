/* Joue des centaines de parties de « Haut en couleur » entre robots, pour régler leur durée.
   Usage : node outils/couleur.mjs [parties] */
import {readFileSync as lire} from 'node:fs';import vm from 'node:vm';
const ICI=new URL('..',import.meta.url),N=+process.argv[2]||300,t=f=>lire(new URL(f,ICI),'utf8');
const c=vm.createContext({console,Math,ri:n=>Math.floor(Math.random()*n),rnd:a=>a[Math.floor(Math.random()*a.length)],shuffle:a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},online:()=>true,isBot:()=>true,N});
vm.runInContext(`const JEUX={},ACTIONS={};let H;const VUS={trier:(k,L)=>[rnd(L)]},banque=()=>({choix:FAMILLES.map(f=>[f.l[0],['q','a','b','c','d','e']])}),joueurs=h=>h.players,hj=id=>H.players.find(p=>p.id===id),points=(p,n)=>{p.partie+=n},phase=p=>{H.g.ph=p},finJeu=()=>phase('fin');
${t('jeux/couleur.js')}
const J=JEUX.couleur;
for(const encres of [3,4,6])for(const n of [1,2,3,4,6,8]){let T=0,Q=0,S=0,L=[],F=0,E=0;for(let x=0;x<N;x++){H={players:Array.from({length:n},(_,i)=>({id:'b'+i,partie:0}))};J.start(H,{encres,niveau:1});const g=H.g;let k=0,s=0;
    while(g.ph!=='fin'){if(++k>20000)throw new Error('sans fin '+JSON.stringify(g));
      /* durées réalistes, en secondes, avec des gens qui réfléchissent */
      s+={lancer:3,des:2.7,chemin:6,marche:(g.ch||[]).length*.38+.7,theme:6,cadran:5,tram:5,trajet:2.6,presse:5.2,question:13,reveal:8,affiche:9}[g.ph];
      const ph=g.ph;if(ph==='presse')F++;for(const p of H.players)if(!J.pret(H,p.id)){if(J.act(H,p,J.bot(H,p))===false)E++;if(g.ph!==ph)break}if(g.ph===ph)J.next(H)}
    const m=[...H.players].sort((a,b)=>b.partie-a.partie)[0];if(m.id!==g.w)throw new Error('le gagnant n’est pas premier');T+=g.i;Q+=g.n;S+=s;L.push(s/60)}
  L.sort((a,b)=>a-b);console.log(encres,'encres,',n,'joueurs :',(T/N/n).toFixed(1),'tours chacun,',(Q/N).toFixed(0),'questions,',(S/N/60).toFixed(0),'min (de',L[N*.1|0].toFixed(0),'à',L[N*.9|0].toFixed(0)+'),',(F/N).toFixed(1),'passages à la presse, actions refusées',E)}`,c);
