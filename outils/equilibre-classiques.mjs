/* Fait jouer l'ordinateur contre lui-même aux grands classiques, un niveau contre l'autre, et montre qui gagne et en combien de coups.
   Usage : node outils/equilibre-classiques.mjs [parties] [ms par coup au niveau difficile] [jeu] */
import {readFileSync} from 'node:fs';
const R=new Function(readFileSync(new URL('../jeux/classiques-regles.js',import.meta.url),'utf8')+';return REGLES')();
const [n=10,ms=60,seul]=process.argv.slice(2);
for(const j of ['echecs','dames','reversi','quatre','moulin','navale'].filter(x=>!seul||x===seul))for(const [a,b] of [[0,1],[1,2]]){
  const G=R[j],V=[0,0,0],raisons={};let coups=0,max=0;
  for(let p=0;p<n;p++){let E=G.debut(),k=0;if(j==='navale')E.f=[G.hasard(),G.hasard()];const niv=p%2?[b,a]:[a,b];
    while(E.g==null&&k<600){const t=Date.now(),c=R.penser(j,E,niv[E.t],+ms);max=Math.max(max,Date.now()-t);
      if(!G.coups(E).some(x=>G.cle(x)===G.cle(c)))throw new Error(j+' : coup interdit '+G.cle(c));E=G.jouer(E,c);k++}
    coups+=k;raisons[E.r||'long']=(raisons[E.r||'long']||0)+1;V[E.g==null||E.g<0?2:niv[E.g]===a?0:1]++}
  console.log(`${j.padEnd(8)} niveau ${a} : ${V[0]}, niveau ${b} : ${V[1]}, nulles : ${V[2]} · ${Math.round(coups/n)} coups · ${max} ms au plus ·`,JSON.stringify(raisons))}
