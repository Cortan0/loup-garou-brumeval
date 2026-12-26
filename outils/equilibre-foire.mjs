/* Joue des centaines de parties de « La foire d'empoigne » entre robots, pour régler les prix (jeux/foire.js).
   Usage : node outils/equilibre-foire.mjs [parties] */
import {readFileSync as lire} from 'node:fs';import vm from 'node:vm';
const ICI=new URL('..',import.meta.url),N=+process.argv[2]||400;
const c=vm.createContext({console,Math,Date,Object,Array,JSON,Number,String,JEUX:{},H:null,N});
vm.runInContext(`const ri=n=>Math.floor(Math.random()*n),rnd=a=>a[ri(a.length)],shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const joueurs=h=>h.players,hj=id=>H.players.find(p=>p.id===id),online=()=>true,isBot=()=>true,points=(p,n)=>{p.partie=n},VUS={trier:(k,L)=>shuffle(L.slice())};
let MS=0;const phase=(p,ms)=>{H.g.ph=p;H.g.end=0;H.g.dur=ms||0},finJeu=()=>phase('fin'),QZ_ECLAIR='A|v|x\\nB|f|x';
${lire(new URL('jeux/foire.js',ICI),'utf8')}
for(const tours of[8,12,16])for(const n of[2,3,4,6,8]){const F=[],E=[],R=[0,0,0],V=Array(n).fill(0);let refus=0,dettes=0,vides=0,lampes=0,marches=0,offres=0,fam=0,libres=0,ms=0,tete=0;
  for(let q=0;q<N;q++){H={players:Array.from({length:n},(_,i)=>({id:'b'+i,name:'N'+i}))};FOIRE.debut(H,{tours,temps:1,quiz:'oui'});let k=0,mi=null;const g=()=>H.g;
    while(g().ph!=='fin'){if(++k>6000)throw new Error('sans fin '+g().ph);const ph=g().ph;for(const id in g().or)if(!(g().or[id]>=0)||!Number.isInteger(g().or[id]))throw new Error('caisse '+g().or[id]+' '+ph);
      if(ph==='dette')dettes++;if(ph==='marche')offres++;if(ph==='info'){const x=g().info;if(x.k==='lampe')lampes++;if(x.k==='marche')marches++;if(/chapeau/.test(x.t))vides++}
      if(g().i>tours/2&&!mi)mi=g().J.slice().sort((a,b)=>FOIRE.fortune(g(),b)-FOIRE.fortune(g(),a))[0];
      const A=H.players.filter(p=>!FOIRE.pret(H,p.id));ms+=['periode','bouge','info','carte','adjuge','quizr'].includes(ph)?g().dur:900;
      if(A.length)for(const p of A){if(g().ph!==ph||FOIRE.pret(H,p.id))continue;const a=FOIRE.ROBOT.joue(H,p);if(FOIRE.agir(H,p,a)===false){refus++;FOIRE.suivant(H)}}
      if(g().ph===ph&&(!A.length||['enchere','quiz'].includes(ph)))FOIRE.suivant(H);
      for(const p of H.players)JSON.stringify(FOIRE.voir(H,p.id))}
    const L=g().J.map(id=>FOIRE.fortune(g(),id)).sort((a,b)=>b-a),w=g().J.findIndex(id=>FOIRE.fortune(g(),id)===L[0]);V[w]++;F.push(L[0]);E.push(L[L.length-1]);if(g().J[w]===mi)tete++;
    libres+=FOIRE.STANDS.filter(c=>!g().S[c]).length;for(let f=0;f<6;f++)if(H.players.some(p=>FOIRE.famille(g(),p.id,f)===3))fam++}
  const m=a=>Math.round(a.reduce((x,y)=>x+y,0)/a.length),x=a=>(a/N).toFixed(1);
  console.log(tours+' tours',n+' j.','1er',m(F),'dernier',m(E),'| dettes',x(dettes),'à sec',x(vides),'ampoules',x(lampes),'marchés',x(marches)+'/'+x(offres),'familles',x(fam),'libres',x(libres),'| en tête à la moitié et gagne',Math.round(100*tete/N)+'%','ordre',V.map(v=>Math.round(100*v/N)).join('/'),'robots',(ms/N/60000).toFixed(1)+' min',refus?'REFUS '+refus:'')}`,c);
