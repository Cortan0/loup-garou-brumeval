/* ====== Faites vos stands ====== chacun monte sa fête foraine et fait payer les visiteurs. Ici, les règles et les robots ;
   les écrans sont dans foire-vues.js, le plateau en 3D dans foire-3d.js.
   Le plateau est un huit : la grande place au milieu (case 0), la boucle du soleil (1 à 13), la boucle de la lune (14 à 26).
   La foire vit au rythme de Midi et Minuit : le jour, les stands du soleil rapportent double, la nuit ceux de la lune. */
const FOIRE=(()=>{
  const DEPART=1000,RECETTE=150,TARIF=[.25,.6,1.1,1.8],PAR_PERIODE=2;
  /* les familles : nom, encre, texte par-dessus */
  const FAM=[['Les gourmandises','#f2b49c','#1c1b22'],['Les stands d’adresse','#1f7a5c','#f2e6cd'],['Les manèges','#f3b32a','#1c1b22'],['Les mystères','#b5d6dc','#1c1b22'],['La piste','#e4472b','#f2e6cd'],['Les vertiges','#1d4e89','#f2e6cd']];
  const st=(n,f,p,m,un='le ')=>({t:'stand',n,f,p,m,un});
  /* m : le modèle en 3D et le dessin ; un : l'article devant le nom */
  const CASES=[{t:'place',n:'La grande place'},
    st('Barbe à papa',0,60,'barbapapa','la '),st('Pommes d’amour',0,80,'pommes','les '),{t:'midi',n:'Midi s’en mêle'},st('Gaufres',0,100,'gaufres','les '),
    st('Pêche aux canards',1,140,'canards','la '),{t:'quiz',n:'La roulotte aux questions'},st('Chamboule-tout',1,160,'chamboule'),st('Tir aux ballons',1,180,'ballons'),{t:'midi',n:'Midi s’en mêle'},
    st('Carrousel',2,220,'carrousel'),{t:'controle',n:'Le contrôleur'},st('Autos tamponneuses',2,240,'autos','les '),st('Chaises volantes',2,260,'chaises','les '),
    st('Voyante',3,80,'voyante','la '),st('Palais des glaces',3,100,'glaces'),{t:'minuit',n:'Minuit s’en mêle'},st('Train fantôme',3,120,'fantome'),
    st('Jongleurs',4,160,'jongleurs','les '),{t:'quiz',n:'La roulotte aux questions'},st('Trapèze',4,180,'trapeze'),st('Grand chapiteau',4,200,'chapiteau'),{t:'minuit',n:'Minuit s’en mêle'},
    st('Grande roue',5,260,'roue','la '),{t:'panne',n:'Le disjoncteur'},st('Grand huit',5,280,'huit'),st('Feu d’artifice',5,320,'feu')];
  const STANDS=CASES.map((c,i)=>c.t==='stand'?i:0).filter(Boolean),cote=c=>c>13?1:0;
  /* « du Carrousel », « de la Voyante », « des Gaufres » */
  const du=c=>({'le ':'du ','la ':'de la ','les ':'des '})[CASES[c].un]+CASES[c].n,le=c=>CASES[c].un+CASES[c].n;

  /* les cartes : texte|effet|valeur. {s} : le joueur, {x} : un autre joueur désigné par la carte, {c} : un stand */
  const CARTES={
  midi:`Un car de touristes se gare devant chez toi. Tout le monde descend !|or|120
Midi a goûté à tout, et il insiste pour payer.|or|80
On fête ton anniversaire. Midi s’est trompé de jour, mais chacun te donne 40.|chacun|40
Tournée générale de limonade ! Tu offres 20 à chaque joueur.|chacun|-20
Midi t’offre une ampoule toute neuve.|lampe|60
La fanfare s’arrête devant chacun de tes stands : 30 par stand.|parstand|30
Les glaces ont fondu avant la première boule.|or|-60
Midi a bon cœur : 150 pour le joueur le plus pauvre.|pauvre|150
Tu gagnes un poisson rouge. Il s’appelle Dimanche et il vaut 10.|or|10
Tu remportes le concours du plus gros rire de la foire.|or|100
Un coup de vent emporte tes tickets. Des enfants t’en rapportent la moitié.|or|-40
Ton stand passe à la télévision régionale. Ta grand-mère a prévenu tout le monde.|or|90`,
  minuit:`Quelqu’un a marché dans une pomme d’amour. Tu paies le nettoyage.|or|-50
Minuit éteint ton plus beau stand. Il avait sommeil.|sieste|0
Un pickpocket rend visite au joueur le plus riche : il lui prend 10 %.|riche|10
Un chat noir te suit. Tu te perds, et tu te retrouves sur la grande place.|perdu|0
La facture d’électricité est arrivée : 30 par ampoule allumée.|ampoules|-30
Minuit avait parié contre toi. Il paie, la tête haute.|or|150
On a livré un vrai fantôme par erreur. Il fait un triomphe.|or|100
Chacun te donne 30 pour que tu arrêtes de siffler.|chacun|30
C’est l’inventaire de nuit : 15 par stand.|parstand|-15
Tu retrouves un billet dans ton manteau d’hiver.|or|60
La caisse de la foire est trop légère : tout le monde verse 5 %.|tous|5
Un hibou s’installe sur ton enseigne. Les gens font la queue pour le voir.|or|80`};

  const nom=(h,id)=>(hj(id)||{name:'?'}).name;
  const niveau=(g,c)=>{const s=g.S[c];return s?Math.min(s.l,famille(g,s.p,CASES[c].f)):0};
  const famille=(g,p,f)=>STANDS.filter(c=>CASES[c].f===f&&g.S[c]&&g.S[c].p===p).length;
  const double=(g,c)=>g.i>=g.n||cote(c)===(g.nuit?1:0);
  const loyerNu=(g,c,l)=>Math.round(CASES[c].p*TARIF[l]/5)*5*(double(g,c)?2:1);
  const loyer=(g,c)=>g.S[c]&&g.S[c].off?0:loyerNu(g,c,niveau(g,c));
  const prixLampe=c=>CASES[c].p/2;
  const investi=(g,c)=>CASES[c].p+g.S[c].l*prixLampe(c);
  const revente=(g,c)=>Math.round(investi(g,c)/20)*10;
  const mesStands=(g,p)=>STANDS.filter(c=>g.S[c]&&g.S[c].p===p);
  const fortune=(g,p)=>g.or[p]+mesStands(g,p).reduce((s,c)=>s+investi(g,c),0);
  const lampesOk=(g,p)=>g.lampe?[]:mesStands(g,p).filter(c=>g.S[c].l<Math.min(3,famille(g,p,CASES[c].f))&&g.or[p]>=prixLampe(c));
  const presents=(h,g)=>g.J.filter(id=>hj(id)&&online(id));

  /* ---------- le déroulement ---------- */
  function debut(h,o){
    const J=shuffle(joueurs(h).map(p=>p.id)),z=v=>Object.fromEntries(J.map(id=>[id,v]));
    h.g={J,i:1,n:o.tours,k:-1,s:null,vit:o.temps,quiz:o.quiz!=='non',nuit:false,pos:z(0),/* un petit avantage à ceux qui jouent après */or:Object.fromEntries(J.map((id,i)=>[id,DEPART+20*i])),S:{},pile:{midi:VUS.trier('foiremidi',CARTES.midi.split('\n')),minuit:VUS.trier('foireminuit',CARTES.minuit.split('\n'))},Q:shuffle(VUS.trier('eclair',QZ_ECLAIR.split('\n'),x=>x.split('|')[0]).slice(0,40)),info:null,u:0};
    phase('periode',5200)}
  const T=(g,s)=>s*1000*g.vit;
  function tour(h){const g=h.g;g.de=g.bouge=g.offre=g.dette=null;g.lampe=false;g.offres=0;g.u++;
    /* un joueur parti rend ses stands à la foire */
    for(const c of STANDS)if(g.S[c]&&!hj(g.S[c].p))delete g.S[c];
    if(!presents(h,g).length){g.k=-1;return phase('lancer',60000)}
    for(;;){
      if(++g.k>=g.J.length){g.k=-1;if(g.i>=g.n)return fin(h);g.i++;
        for(const c of STANDS)if(g.S[c]&&g.S[c].off&&g.i>g.S[c].off)delete g.S[c].off;
        const nuit=Math.floor((g.i-1)/PAR_PERIODE)%2===1;if(nuit!==g.nuit||g.i===g.n){g.nuit=nuit;g.s=null;return phase('periode',4600)}
        continue}
      const id=g.J[g.k];if(hj(id)&&online(id)){g.s=id;return phase('lancer',T(g,20))}}}
  function fin(h){const g=h.g;g.s=null;g.bilan=Object.fromEntries(g.J.filter(id=>hj(id)).map(id=>[id,{or:g.or[id],st:fortune(g,id)-g.or[id],n:mesStands(g,id).length}]));
    for(const id in g.bilan)points(hj(id),Math.round(fortune(g,id)/20)*10);finJeu(h)}
  function lancer(h){const g=h.g;g.de=[1+ri(6),1+ri(6)];const n=g.de[0]+g.de[1],p=g.pos[g.s];
    if(!p){g.reste=n;return avance(h,[],true)}
    const avant=13-(p-1)%13,C=[];for(let k=1;k<=Math.min(n,avant);k++)C.push(k===avant?0:p+k);
    g.reste=n-C.length;avance(h,C,true)}
  /* des : les dés roulent d'abord */
  function avance(h,C,des){const g=h.g;g.bouge={de:g.pos[g.s],C,des:!!des,n:(g.bouge?g.bouge.n:0)+1};if(C.length)g.pos[g.s]=C[C.length-1];phase('bouge',(des?2100:250)+C.length*300+(C.length?450:0))}
  function arrive(h){const g=h.g,s=g.s,c=g.pos[s],K=CASES[c];
    if(g.reste>0&&c===0)return phase('choix',T(g,20));
    if(c===0){gagne(g,s,RECETTE);return info(h,{k:'gain',t:`{s} s’arrête pile sur la grande place et touche une deuxième recette.`,n:RECETTE})}
    if(K.t==='stand'){const S=g.S[c];
      if(!S)return g.or[s]>=K.p?phase('achat',T(g,25)):enchere(h);
      if(S.off)return info(h,{k:'calme',t:S.p===s?`{s} trouve ${le(c)} dans le noir.`:`Plus de courant ! {s} visite ${le(c)} sans payer.`});
      if(S.p===s){const n=Math.round(loyer(g,c)/10)*5;gagne(g,s,n);return info(h,{k:'gain',t:`{s} passe derrière le comptoir ${du(c)} : le public se presse.`,n})}
      return payer(h,S.p,loyer(g,c),`{s} s’offre un tour chez {x} : ${CASES[c].n}.`,S.p)}
    if(K.t==='midi'||K.t==='minuit'){const P=g.pile[K.t],x=P.shift();P.push(x);const[t,e,n]=x.split('|');g.carte={q:K.t,t,e,n:+n};return phase('carte',T(g,Math.max(5,3+t.length/18)))}
    if(K.t==='quiz'){if(!g.quiz){gagne(g,s,50);return info(h,{k:'gain',t:'{s} trouve la roulotte fermée, et 50 pièces sur le perron.',n:50})}
      const l=g.Q.shift().split('|');g.Q.push(l.join('|'));g.q={q:l[0],bon:l[1]==='v'?0:1,e:l[2]};g.rep={};return phase('quiz',14000)}
    if(K.t==='controle'){const n=Math.round(g.or[s]*.01)*10;return payer(h,null,n,'Le contrôleur inspecte la caisse de {s} et garde 10 %.')}
    if(K.t==='panne'){if(STANDS.some(x=>g.S[x]&&g.S[x].p!==s&&!g.S[x].off))return phase('panne',T(g,25));gagne(g,s,50);return info(h,{k:'gain',t:'{s} n’a personne à plonger dans le noir. Le disjoncteur rend la monnaie.',n:50})}}
  const gagne=(g,p,n)=>{g.or[p]=Math.max(0,g.or[p]+n)};
  /* ce qui vient de se passer, montré à tout le monde avant de continuer. n : ce que gagne ou perd le joueur dont c'est le tour */
  function info(h,x,ms=3600){h.g.info=Object.assign({s:h.g.s},x);phase('info',ms)}
  /* payer quelqu'un (vers) ou la foire (null). S'il manque de l'argent, il faut vendre. */
  function payer(h,vers,n,t,x){const g=h.g,s=g.s,d={vers,n,t,x};
    if(g.or[s]>=n)return regler(h,d);
    if(mesStands(g,s).length){g.dette=d;return phase('dette',T(g,40))}
    d.court=true;regler(h,d)}
  function regler(h,d){const g=h.g,s=g.s,n=Math.min(d.n,g.or[s]);gagne(g,s,-n);if(d.vers&&g.or[d.vers]!=null)gagne(g,d.vers,n);g.dette=null;let t=d.t;
    if(d.court){gagne(g,s,100);t+=' La caisse est vide ! Midi fait passer un chapeau : 100 pièces pour repartir.'}
    info(h,{k:'paie',t,x:d.x,n:-n,m:n},d.court?6000:3800)}
  function vendre(h,c){const g=h.g,s=g.s;gagne(g,s,revente(g,c));delete g.S[c];
    if(g.or[s]>=g.dette.n)return regler(h,g.dette);if(!mesStands(g,s).length){g.dette.court=true;return regler(h,g.dette)}g.end=Date.now()+T(g,30)}
  function enchere(h){const g=h.g;g.mises={};if(!presents(h,g).some(id=>g.or[id]>=10))return info(h,{k:'calme',t:`Personne n’a de quoi s’offrir ${le(g.pos[g.s])}.`});phase('enchere',T(g,20))}
  function adjuger(h){const g=h.g,c=g.pos[g.s],L=Object.entries(g.mises).filter(([id,m])=>m.v>0&&hj(id)&&g.or[id]>=m.v).sort((a,b)=>b[1].v-a[1].v||a[1].o-b[1].o);
    g.adj={c,M:Object.fromEntries(Object.entries(g.mises).map(([id,m])=>[id,m.v])),p:null};
    if(L.length){const[id,m]=L[0];gagne(g,id,-m.v);g.S[c]={p:id,l:0};Object.assign(g.adj,{p:id,n:m.v})}phase('adjuge',5000)}
  function tirer(h){const g=h.g,s=g.s,{t,e,n}=g.carte,A=g.J.filter(id=>id!==s&&hj(id)),tri=A.concat(s).sort((a,b)=>g.or[b]-g.or[a]);
    const fais=(m,x)=>{if(m>=0){gagne(g,s,m);info(h,{k:'gain',t:x,n:m},3000)}else payer(h,null,-m,x)};
    switch(e){
      case 'or':return fais(n,n>0?'{s} encaisse.':'{s} passe à la caisse.');
      case 'parstand':{const k=mesStands(g,s).length;return fais(k*n,k?`{s} compte ${k>1?`ses ${k} stands`:'son unique stand'}.`:'{s} n’a pas encore de stand.')}
      case 'ampoules':{const k=mesStands(g,s).reduce((a,c)=>a+g.S[c].l,0);return fais(k*n,k?`{s} compte ${k} ampoule${k>1?'s':''}.`:'{s} n’a aucune ampoule allumée. Bien joué.')}
      case 'chacun':{if(n<0)return payer(h,null,-n*A.length,'{s} régale tout le monde.'),A.forEach(id=>gagne(g,id,-n));
        let m=0;A.forEach(id=>{const k=Math.min(n,g.or[id]);gagne(g,id,-k);m+=k});return fais(m,'Tout le monde met la main à la poche pour {s}.')}
      case 'tous':{A.concat(s).forEach(id=>gagne(g,id,-Math.round(g.or[id]*n/1000)*10));return info(h,{k:'calme',t:'Chacun verse sa part, même Minuit. Enfin, c’est ce qu’il dit.'})}
      case 'pauvre':{const x=tri[tri.length-1];gagne(g,x,n);return info(h,{k:'gain',t:x===s?'Le plus pauvre, c’est {s}. Quelle chance !':'Le plus pauvre, c’est {x}. Quelle chance !',x,n:x===s?n:0})}
      case 'riche':{const x=tri[0],m=Math.round(g.or[x]*n/1000)*10;gagne(g,x,-m);return info(h,{k:'paie',t:x===s?`Le plus riche, c’est {s} : ${m} pièces envolées.`:`Le plus riche, c’est {x} : ${m} pièces envolées.`,x,n:x===s?-m:0})}
      case 'lampe':{const c=mesStands(g,s).filter(c=>g.S[c].l<Math.min(3,famille(g,s,CASES[c].f))).sort((a,b)=>CASES[b].p-CASES[a].p)[0];if(!c)return fais(n,'{s} ne sait pas où la mettre et la revend.');g.S[c].l++;return info(h,{k:'lampe',c,t:`{s} accroche l’ampoule au-dessus ${du(c)}.`})}
      case 'sieste':{const c=mesStands(g,s).filter(c=>!g.S[c].off).sort((a,b)=>loyer(g,b)-loyer(g,a))[0];if(!c)return info(h,{k:'calme',t:'{s} n’a rien à éteindre. Minuit bâille.'});g.S[c].off=g.i+1;return info(h,{k:'panne',c,t:`Plus de lumière ${({'le ':'au ','la ':'à la ','les ':'aux '})[CASES[c].un]}${CASES[c].n} jusqu’à la fin du prochain tour.`})}
      case 'perdu':g.pos[s]=0;return info(h,{k:'perdu',t:'{s} se retrouve sur la grande place, sans la recette.'})}}
  /* ce que le joueur peut encore faire avant de passer la main */
  const peutOffrir=(g,p)=>g.offres<2&&STANDS.some(c=>g.S[c]&&g.S[c].p!==p);
  function gestion(h){const g=h.g,s=g.s;g.offre=null;
    if(!hj(s)||!online(s))return tour(h);
    if(isBot(s)){if(!ROBOT.projet(h,s))return tour(h)}else if(!lampesOk(g,s).length&&!peutOffrir(g,s))return tour(h);
    phase('gestion',T(g,30))}
  function suivant(h){const g=h.g;
    switch(g.ph){
      case 'periode':g.bouge=null;return tour(h);
      case 'lancer':return g.s&&g.k>=0?lancer(h):tour(h);
      case 'bouge':{const b=g.bouge;/* la recette en passant par la grande place */if(b.C.length&&g.pos[g.s]===0&&!b.vu){b.vu=true;gagne(g,g.s,RECETTE);if(!g.reste)return arrive(h)}return arrive(h)}
      case 'choix':return choisir(h,ri(2));
      case 'achat':return enchere(h);
      case 'enchere':return adjuger(h);
      case 'adjuge':case 'info':return gestion(h);
      case 'carte':return tirer(h);
      case 'quiz':{g.gq={};for(const id of g.J)if(g.rep[id]===g.q.bon){const n=id===g.s?100:40;gagne(g,id,n);g.gq[id]=n}return phase('quizr',7500)}
      case 'quizr':return gestion(h);
      case 'panne':return info(h,{k:'calme',t:'{s} hésite trop longtemps. Le courant tient bon.'});
      case 'dette':{const c=mesStands(g,g.s).sort((a,b)=>revente(g,a)-revente(g,b))[0];return vendre(h,c)}
      case 'marche':return repondre(h,false);
      case 'gestion':return tour(h)}}
  function choisir(h,b){const g=h.g,n=g.reste;g.reste=0;avance(h,Array.from({length:n},(_,i)=>b*13+1+i))}
  function repondre(h,oui){const g=h.g,o=g.offre,s=g.s;
    if(oui&&bonne(g,s,o)){const x=o.x;g.S[o.veux].p=s;if(o.donne)g.S[o.donne].p=x;gagne(g,s,-o.or);gagne(g,x,o.or);g.offre=null;
      return info(h,{k:'marche',c:o.veux,x,t:`Marché conclu entre {s} et {x} : ${CASES[o.veux].n}${o.donne?` contre ${CASES[o.donne].n}`:''}${o.or?` ${o.donne?'et':'contre'} ${Math.abs(o.or)} pièces${o.or<0?' pour {s}':''}`:''}.`},4200)}
    info(h,{k:'refus',x:o.x,t:'{x} refuse le marché de {s}.'},2600)}
  const bonne=(g,s,o)=>o&&g.S[o.veux]&&g.S[o.veux].p===o.x&&(!o.donne||g.S[o.donne]&&g.S[o.donne].p===s)&&Number.isInteger(o.or)&&Math.abs(o.or)<=9990&&(o.or<0?g.or[o.x]>=-o.or:g.or[s]>=o.or)&&(o.donne||o.or>0);

  /* ---------- les actions ---------- */
  function agir(h,p,a){const g=h.g,id=p.id,moi=id===g.s,v=Math.floor(+a.v),ph=g.ph;
    if(ph==='enchere'&&a.t==='mise'){if(!g.J.includes(id)||g.mises[id]||!(v>=0)||v>g.or[id])return false;g.mises[id]={v:v<10?0:v,o:Object.keys(g.mises).length};return}
    if(ph==='quiz'&&a.t==='rep'){if(!g.J.includes(id)||g.rep[id]!=null||v!==0&&v!==1)return false;g.rep[id]=v;return}
    if(ph==='marche'&&(a.t==='oui'||a.t==='non')&&id===g.offre.x)return void repondre(h,a.t==='oui');
    if(!moi)return false;
    if(ph==='lancer'&&a.t==='des')return void lancer(h);
    if(ph==='choix'&&a.t==='cote'&&(v===0||v===1))return void choisir(h,v);
    if(ph==='achat'){const c=g.pos[id];if(a.t==='achete'){gagne(g,id,-CASES[c].p);g.S[c]={p:id,l:0};const n=famille(g,id,CASES[c].f);return void info(h,{k:'achat',c,t:n===3?`{s} a toute la famille : ${FAM[CASES[c].f][0]} !`:`{s} s’offre ${le(c)}.`,n:-CASES[c].p})}if(a.t==='laisse')return void enchere(h)}
    if(ph==='dette'&&a.t==='vends'&&g.S[v]&&g.S[v].p===id)return void vendre(h,v);
    if(ph==='panne'&&a.t==='coupe'&&g.S[v]&&g.S[v].p!==id&&!g.S[v].off){g.S[v].off=g.i+1;return void info(h,{k:'panne',c:v,x:g.S[v].p,t:`{s} plonge dans le noir ${le(v)} de {x}, jusqu’à la fin du prochain tour.`})}
    if(ph==='gestion'){
      if(a.t==='fini')return void tour(h);
      if(a.t==='lampe'&&lampesOk(g,id).includes(v)){gagne(g,id,-prixLampe(v));g.S[v].l++;g.lampe=true;return void info(h,{k:'lampe',c:v,t:`{s} accroche une ampoule au-dessus ${du(v)}. L’entrée passe à ${loyer(g,v)}.`,n:-prixLampe(v)},2800)}
      if(a.t==='offre'&&peutOffrir(g,id)){const o=a.v||{},c=Math.floor(+o.veux),x=g.S[c]&&g.S[c].p,O={x,veux:c,donne:Math.floor(+o.donne)||0,or:Math.round(+o.or)||0};
        if(!x||x===id||!hj(x)||!bonne(g,id,O))return false;g.offre=O;g.offres++;if(!online(x))return void repondre(h,false);return void phase('marche',T(g,25))}}
    return false}

  /* ---------- les robots ---------- */
  const ROBOT={
    /* ce que vaut un stand pour quelqu'un : plus il tient la famille, plus il y tient */
    vaut(g,c,p){const f=STANDS.filter(x=>CASES[x].f===CASES[c].f&&x!==c),m=f.filter(x=>g.S[x]&&g.S[x].p===p).length,rival=f.length===2&&f.every(x=>g.S[x]&&g.S[x].p===g.S[f[0]].p&&g.S[x].p!==p);
      return CASES[c].p*(1+.45*m+(rival?.4:0))+(g.S[c]?g.S[c].l*prixLampe(c):0)},
    projet(h,s){const g=h.g;
      const L=lampesOk(g,s).filter(c=>g.or[s]-prixLampe(c)>=120).sort((a,b)=>CASES[b].p-CASES[a].p);if(L.length)return{t:'lampe',v:L[0]};
      if(g.offres||!peutOffrir(g,s)||Math.random()<.35)return null;
      /* il ne lui manque qu'un stand pour avancer dans une famille : il propose un prix */
      const C=STANDS.filter(c=>g.S[c]&&g.S[c].p!==s&&hj(g.S[c].p)&&famille(g,s,CASES[c].f)>=1&&famille(g,g.S[c].p,CASES[c].f)<2).map(c=>({c,v:this.vaut(g,c,s)})).sort((a,b)=>b.v-a.v)[0];
      if(!C)return null;const x=g.S[C.c].p,max=Math.min(g.or[s]-100,C.v*1.05),or=Math.round(Math.min(max,this.vaut(g,C.c,x)*(1.1+Math.random()*.25))/10)*10;
      return or>=CASES[C.c].p*.9?{t:'offre',v:{veux:C.c,donne:0,or}}:null},
    accepte(g,p){const o=g.offre,g2={...g,S:{...g.S}};delete g2.S[o.veux];const perd=this.vaut(g2,o.veux,p)+(g.S[o.veux].l*prixLampe(o.veux)),recu=(o.donne?this.vaut(g,o.donne,p):0)+o.or;return recu>=perd*(1.08+Math.random()*.15)},
    joue(h,b){const g=h.g,id=b.id,c=g.pos[id];
      switch(g.ph){
        case 'lancer':return{t:'des'};
        case 'choix':{const note=c=>{const K=CASES[c],S=g.S[c];return K.t!=='stand'?({quiz:60,midi:40,minuit:20,controle:-g.or[id]*.1,panne:50})[K.t]:!S?(g.or[id]>=K.p?this.vaut(g,c,id)*.7:-20):S.p===id?loyer(g,c)/2:-loyer(g,c)};return{t:'cote',v:note(g.reste)>=note(13+g.reste)?0:1}}
        case 'achat':return{t:g.or[id]-CASES[c].p>=60||this.vaut(g,c,id)>CASES[c].p*1.3?'achete':'laisse'};
        case 'enchere':{const k=g.pos[g.s],m=Math.min(g.or[id]-50,this.vaut(g,k,id)*(.55+Math.random()*.5));return{t:'mise',v:m<20?0:Math.round(m/10)*10}}
        case 'quiz':return{t:'rep',v:Math.random()<.6?g.q.bon:1-g.q.bon};
        case 'panne':return{t:'coupe',v:STANDS.filter(x=>g.S[x]&&g.S[x].p!==id&&!g.S[x].off).sort((a,b)=>loyer(g,b)-loyer(g,a))[0]};
        case 'dette':return{t:'vends',v:mesStands(g,id).sort((a,b)=>famille(g,id,CASES[a].f)-famille(g,id,CASES[b].f)||CASES[a].p-CASES[b].p)[0]};
        case 'marche':return{t:this.accepte(g,id)?'oui':'non'};
        case 'gestion':return this.projet(h,id)||{t:'fini'}}}};
  const pret=(h,id)=>{const g=h.g;return g.ph==='enchere'?!g.J.includes(id)||!!g.mises[id]||g.or[id]<10:g.ph==='quiz'?!g.J.includes(id)||g.rep[id]!=null:g.ph==='marche'?g.offre.x!==id:['lancer','choix','achat','panne','dette','gestion'].includes(g.ph)?g.s!==id:true};

  /* ---------- ce que chacun reçoit ---------- tout est public, sauf les mises et les réponses en cours */
  function voir(h,pid){const g=h.g,o={i:g.i,n:g.n,s:g.s,J:g.J,nuit:g.nuit,pos:g.pos,or:g.or,S:g.S,u:g.u};
    if(g.ph==='fin'){o.scores=Object.fromEntries(g.J.filter(id=>hj(id)).map(id=>[id,fortune(g,id)]));for(const p of h.players)if(o.scores[p.id]==null)o.scores[p.id]=0;o.bilan=g.bilan;return o}
    if(g.de)o.de=g.de;if(g.bouge)o.bouge=g.bouge;
    if(g.ph==='choix')o.reste=g.reste;if(g.ph==='info')o.info=g.info;if(g.ph==='carte')o.carte=g.carte;if(g.ph==='dette')o.dette=g.dette;if(g.ph==='marche')o.offre=g.offre;if(g.ph==='adjuge')o.adj=g.adj;
    if(g.ph==='gestion'){o.lampes=lampesOk(g,g.s);o.offrir=peutOffrir(g,g.s)}
    if(g.ph==='enchere'){o.ma=g.mises[pid]?g.mises[pid].v:null;o.mis=Object.keys(g.mises)}
    if(g.ph==='quiz'||g.ph==='quizr'){o.q=g.q.q;o.ma=g.rep[pid]??null;o.mis=Object.keys(g.rep);if(g.ph==='quizr'){o.bon=g.q.bon;o.e=g.q.e;o.rep=g.rep;o.gq=g.gq}}
    return o}
  /* un joueur revient sur un autre appareil : son nouvel identifiant remplace l'ancien partout */
  const remplace=(h,a,b)=>{h.g=JSON.parse(JSON.stringify(h.g).split(JSON.stringify(a)).join(JSON.stringify(b)))};
  return{DEPART,RECETTE,FAM,CASES,STANDS,CARTES,cote,le,du,niveau,famille,double,loyer,loyerNu,prixLampe,investi,revente,mesStands,fortune,debut,suivant,agir,pret,voir,remplace,ROBOT}
})();
JEUX.foire={n:'Faites vos stands',qui:'De 2 à 8 joueurs · 20 min',min:2,max:8,solo:true,inconnus:true,inconnusMax:4,tous:['enchere','quiz'],muetSon:true,brut:true,
  d:'Monte ta fête foraine et fais payer les visiteurs.',
  regles:'Lance les dés, achète des stands, accroche des ampoules : chaque visiteur te paie l’entrée. Le jour, les stands du soleil rapportent double. La nuit, c’est au tour de ceux de la lune. À la fin, le plus riche emporte la foire.',
  opts:{tours:12,temps:1,quiz:'oui'},
  champs:(o,h)=>champ('tours','Durée',o.tours,[[8,'Courte, 8 tours'],[12,'Normale, 12 tours'],[16,'Longue, 16 tours']],h)+champ('temps','Rythme',o.temps,[[.7,'Rapide'],[1,'Normal'],[2,'Tranquille']],h)+champ('quiz','Questions vrai ou faux',o.quiz,[['oui','Oui'],['non','Non']],h),
  start(h,o){/* seul : trois robots tiennent les autres stands */
    if(joueurs(h).length<2)for(let i=0;i<3;i++){const u=h.players.map(q=>q.name);h.players.push({id:'bot-'+rid(4),name:rnd(BOTS.filter(b=>!u.includes(b))),av:randAv(),title:'robot',score:0,partie:0})}
    FOIRE.debut(h,o)},
  next:h=>FOIRE.suivant(h),act:(h,p,a)=>FOIRE.agir(h,p,a),pret:FOIRE.pret,bot:(h,b)=>FOIRE.ROBOT.joue(h,b),view:FOIRE.voir,remplace:FOIRE.remplace,
  vu:g=>[].concat(g.carte?[['foire'+g.carte.q,[g.carte.t,g.carte.e,g.carte.n].join('|')]]:[],g.q?[['eclair',g.q]]:[])};
