/* Joue des milliers de parties entre robots pour régler les compositions conseillées (PAR_NOMBRE, jeux/brumeval.js).
   Usage : node outils/equilibre.mjs [parties] [nombre de joueurs] ["loup voyante …"] */
import {readFileSync as lire} from 'node:fs';import vm from 'node:vm';
const ICI=new URL('..',import.meta.url),[,,N='1500',QUI,CARTES]=process.argv;
const c=vm.createContext({console,Math,Date,Object,Array,JSON,rnd:a=>a[Math.floor(Math.random()*a.length)],shuffle:a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
  online:()=>true,isBot:()=>true,points(){},version:()=>[],H:null});
vm.runInContext(`const joueurs=h=>h.players,hj=id=>H.players.find(p=>p.id===id),phase=(p,ms)=>{H.g.ph=p;H.g.end=0};let ERR=0;
${lire(new URL('jeux/brumeval.js',ICI),'utf8')}
function partie(n,cartes,montrer){H={code:'TEST',players:Array.from({length:n},(_,i)=>({id:'b'+i,name:'N'+i}))};
  const co=cartes?LG.ecrire(cartes.split(' ').reduce((o,r)=>(o[r]=(o[r]||0)+1,o),{})):'';
  LG.debut(H,{c:co,intro:'non',temps:'auto',montre:'oui',cap:'non',secret:'non',calme:'auto',...montrer});let g=H.g,k=0;
  while(g.ph!=='fin'){if(++k>400)throw new Error('sans fin : '+g.ph);const ph=g.ph,nu=g.nuit;
    for(let tour=0;tour<4&&g.ph===ph&&g.nuit===nu;tour++)for(const p of shuffle(g.J.slice())){if(g.ph!==ph)break;const a=LG.ROBOT.joue(H,p);if(a)[].concat(a).forEach(x=>{if(LG.agir(H,p,x)===false&&x.t!=='doigt')ERR++})}
    if(g.ph===ph&&g.nuit===nu){g.end=0;LG.suivant(H)}
    for(const p of H.players)LG.voir(H,p.id);LG.voir(H,'ecran')}
  return{w:g.w,n:g.nuit}}`,c);
c.N=+N;c.QUI=QUI?[+QUI]:Array.from({length:15},(_,i)=>i+4);c.CARTES=CARTES;
vm.runInContext(`for(const n of QUI){const W={};let nuits=0;for(let i=0;i<N;i++){const r=partie(n,CARTES);W[r.w]=(W[r.w]||0)+1;nuits+=r.n}
  const p=k=>Math.round(100*(W[k]||0)/N);console.log(String(n).padStart(2),'village',p('village')+'%','loups',p('loups')+'%','blanc',p('loupblanc')+'%','amoureux',p('amoureux')+'%','personne',p('personne')+'%',' nuits',(nuits/N).toFixed(1))}
console.log('actions refusées',ERR)`,c);
