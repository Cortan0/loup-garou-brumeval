/* ====== La nuit de Brumeval : les règles du loup-garou ======
   L'hôte tient toute la partie dans h.g et view() ne donne à chacun que ce qu'il a le droit de savoir. L'écran est dans brumeval-vues.js,
   les phrases du conteur dans conteur.js, les images dans brumeval/ (outils/brumeval3d.py).
   Étapes : conte, role, puis nuit, sorciere, aube, (capitaine), debat, vote, verdict, et au besoin chasseur, tir, succession. À la fin : fin. */
const LG_ROLES={
  loup:{n:'Loup-garou',le:'un Loup-garou',camp:'loups',d:'Chaque nuit, la meute choisit une victime. Le jour, fais-toi passer pour un villageois.'},
  loupnoir:{n:'Loup noir',le:'le Loup noir',camp:'loups',d:'Une fois dans la partie, tu peux infecter la victime au lieu de la dévorer : elle survit et rejoint la meute en secret.'},
  loupblanc:{n:'Loup blanc',le:'le Loup blanc',camp:'seul',d:'Tu chasses avec la meute, mais tu veux régner seul. Une nuit sur deux, tu peux dévorer un autre loup.'},
  voyante:{n:'Voyante',le:'la Voyante',camp:'village',d:'Chaque nuit, tu découvres la carte d’un joueur. À toi de le faire savoir sans te faire dévorer.'},
  sorciere:{n:'Sorcière',le:'la Sorcière',camp:'village',d:'Tu sais qui les loups attaquent. Une potion sauve, l’autre tue. Une seule fois chacune.'},
  garde:{n:'Garde',le:'le Garde',camp:'village',d:'Chaque nuit, tu protèges un joueur des loups, toi compris. Jamais le même deux nuits de suite.'},
  chasseur:{n:'Chasseur',le:'le Chasseur',camp:'village',d:'Si tu meurs, tu emportes aussitôt quelqu’un avec toi.'},
  cupidon:{n:'Cupidon',le:'Cupidon',camp:'village',d:'La première nuit, tu unis deux joueurs. Si l’un meurt, l’autre meurt de chagrin. S’ils restent les deux derniers, ils gagnent ensemble.'},
  renard:{n:'Renard',le:'le Renard',camp:'village',d:'La nuit, tu flaires un joueur et ses deux voisins. S’il y a un loup, tu le sens. Sinon, tu perds ton flair pour toujours.'},
  petitefille:{n:'Petite fille',le:'la Petite fille',camp:'village',d:'La nuit, tu peux espionner la meute : ses messages et ses cibles, sans les noms. Une fois sur quatre, les loups te surprennent.'},
  corbeau:{n:'Corbeau',le:'le Corbeau',camp:'village',d:'La nuit, tu peux déposer une lettre anonyme : son destinataire commence le vote avec deux voix contre lui.'},
  ours:{n:'Montreur d’ours',le:'le Montreur d’ours',camp:'village',d:'Au matin, ton ours grogne si l’un de tes deux voisins est un loup. Tout le village l’entend.'},
  ancien:{n:'Ancien',le:'l’Ancien',camp:'village',d:'Tu survis à la première attaque des loups. La seconde te sera fatale.'},
  idiot:{n:'Idiot du village',le:'l’Idiot du village',camp:'village',d:'Si le village te condamne, il découvre ta carte et te gracie. Tu restes en vie, mais tu ne votes plus.'},
  villageois:{n:'Villageois',le:'un simple Villageois',camp:'village',d:'Aucun pouvoir, sauf ta voix. Observe, accuse, et ne te trompe pas.'},
};
const LG=(()=>{
  const SPECIAUX=Object.keys(LG_ROLES).filter(r=>r!=='villageois');
  /* la composition conseillée, réglée avec outils/equilibre.mjs pour que chaque camp ait sa chance */
  const PAR_NOMBRE={4:'loup voyante garde',5:'loup voyante chasseur',6:'loup voyante sorciere',7:'loup loup voyante sorciere chasseur',8:'loup loup voyante sorciere garde chasseur',9:'loup loup voyante sorciere garde chasseur cupidon',
    10:'loup loup voyante sorciere chasseur corbeau cupidon ancien',11:'loup loupnoir voyante sorciere garde chasseur cupidon renard petitefille',12:'loup loup loupnoir voyante sorciere garde chasseur cupidon renard ours',
    13:'loup loup loupnoir voyante sorciere garde chasseur cupidon renard ours idiot',14:'loup loup loupnoir loupblanc voyante sorciere garde chasseur cupidon renard corbeau ancien',15:'loup loup loupnoir loupblanc voyante sorciere garde chasseur cupidon renard corbeau ours ancien',
    16:'loup loup loup loupnoir loupblanc voyante sorciere garde chasseur cupidon renard corbeau ours ancien',17:'loup loup loup loupnoir loupblanc voyante sorciere garde chasseur cupidon renard corbeau ours ancien idiot petitefille',18:'loup loup loup loupnoir loupblanc voyante sorciere garde chasseur cupidon renard corbeau ours ancien idiot petitefille'};
  const compter=L=>L.reduce((o,r)=>(o[r]=(o[r]||0)+1,o),{});
  const conseil=n=>compter(PAR_NOMBRE[Math.max(4,Math.min(18,n))].split(' '));
  const ecrire=c=>SPECIAUX.filter(r=>c[r]).map(r=>r+':'+c[r]).join(','),lire=t=>{const c={};String(t||'').split(',').forEach(x=>{const [r,n]=x.split(':');if(SPECIAUX.includes(r)&&+n>0)c[r]=Math.min(r==='loup'?6:1,Math.floor(+n))});return c};
  const nbLoups=c=>(c.loup||0)+(c.loupnoir||0)+(c.loupblanc||0),total=c=>SPECIAUX.reduce((s,r)=>s+(c[r]||0),0);
  const faute=(n,c)=>!(c.loup||c.loupnoir)?'Il faut au moins un Loup-garou.':nbLoups(c)*2>=n?'Trop de loups pour ce nombre de joueurs.':total(c)>n?'Plus de cartes que de joueurs.':'';
  const composition=(o,n)=>{const c=lire(o.c);return o.c&&!faute(n,c)?c:conseil(n)};

  const G=(g,id)=>g.J.find(p=>p.id===id),vivants=g=>g.J.filter(p=>p.v),loup=p=>!!p&&LG_ROLES[p.r].camp!=='village';
  /* « de Isidore » devient « d’Isidore » */
  const elide=t=>t.replace(/\b([dq]u?)e (?=[aeiouyâàéèêëîïôöûü])/gi,'$1’');
  const nom=(h,id)=>(h.players.find(p=>p.id===id)||{name:'?'}).name;
  const present=(h,p)=>online(p.id),votants=g=>vivants(g).filter(p=>p.id!==g.idiot);
  const note=(g,...L)=>g.recit[g.recit.length-1].L.push(L);
  const finir=(g,ms)=>{if(!g.end||g.end>Date.now()+ms)g.end=Date.now()+ms};
  /* les deux voisins encore en vie, autour du feu */
  const voisins=(g,id)=>{const L=g.J.filter(p=>p.v||p.id===id).map(p=>p.id),i=L.indexOf(id);return[...new Set([L[(i+L.length-1)%L.length],L[(i+1)%L.length]])].filter(x=>x!==id)};
  /* le temps qu'il faut au conteur pour dire ces phrases */
  const duree=L=>L.reduce((s,x)=>s+700+x[1].length*72,0);
  const tirer=c=>{const ks=Object.keys(c),m=Math.max(...ks.map(k=>c[k]));return ks.length?ks.filter(k=>c[k]===m):[]};

  function debut(h,o){
    const J=shuffle(joueurs(h).map(p=>p.id)),n=J.length,c=composition(o,n),paquet=SPECIAUX.flatMap(r=>Array(c[r]||0).fill(r));
    while(paquet.length<n)paquet.push('villageois');shuffle(paquet);
    h.g={J:J.map((id,i)=>({id,r:paquet[i],v:true})),c,o:{...o,calme:o.calme==='auto'?n<6:o.calme==='oui'},nuit:0,pret:{},pot:{vie:true,mort:true},ex:null,chats:{loups:[],amour:[],morts:[]},vus:[],flair:[],soup:[],recit:[],morts:[],chasse:[],cap:null,capFait:false,couple:null,ancien:false,idiot:null,infecte:null,b:{},dits:{},doigts:{}};
    ROBOT.debut(h);
    if(o.intro==='non')return cartes();phase('conte',Math.max(9000,duree(version('debut',{code:h.code,g:h.g}))+3500));
  }
  const cartes=()=>phase('role',60000);
  function nuit(h){const g=h.g;g.nuit++;g.recit.push({t:'nuit',n:g.nuit,L:[]});g.chats.loups=[];
    g.a={votes:{},fait:{},garde:null,corbeau:null,vic:null,vie:false,mort:null,infecte:false,blanc:null,espion:null,pris:false,cupidon:null};phase('nuit',g.nuit===1?90000:75000);ROBOT.etape(h)}
  function finNuit(h){const g=h.g,a=g.a,c={};for(const [p,t] of Object.entries(a.votes))if(G(g,p).v&&G(g,t).v)c[t]=(c[t]||0)+1;
    a.vic=rnd(tirer(c))||null;
    const s=vivants(g).find(p=>p.r==='sorciere');if(s&&(g.pot.vie&&a.vic||g.pot.mort)){phase('sorciere',35000);ROBOT.etape(h)}else aube(h)}
  /* qui meurt, avec qui, et pourquoi */
  function tuer(h,L){const g=h.g,M=[];
    const un=(id,k)=>{const p=G(g,id);if(!p||!p.v)return;p.v=false;M.push({id,k});if(p.r==='chasseur')g.chasse.push(id);if(g.cap===id)g.capMort=id;
      if(g.couple&&g.couple.includes(id)){const x=g.couple.find(y=>y!==id);if(G(g,x).v){note(g,'cupidon',`${nom(h,x)} meurt de chagrin.`);un(x,'chagrin')}}};
    L.forEach(x=>un(...x));return M}
  function aube(h){
    const g=h.g,a=g.a,v=a.vic,D=[],N=x=>nom(h,x);
    if(a.cupidon){g.couple=a.cupidon;note(g,'cupidon',`Cupidon unit ${N(a.cupidon[0])} et ${N(a.cupidon[1])}.`)}
    if(a.vu)note(g,'voyante',elide(`La Voyante découvre la carte de ${N(a.vu)}`)+` : ${LG_ROLES[G(g,a.vu).r].n}.`);
    if(a.flair)note(g,'renard',`Le Renard flaire ${a.flair.ids.map(N).join(', ')} : ${a.flair.oui?'il sent un loup':'rien, il perd son flair'}.`);
    if(a.espion)note(g,'petitefille',`La Petite fille espionne la meute${a.pris?', et se fait surprendre':''}.`);
    if(v){let meurt=true;note(g,'loup',`Les loups choisissent ${N(v)}.`);
      if(a.garde===v){note(g,'garde',`Le Garde veillait devant sa porte.`);meurt=false}
      if(a.vie){note(g,'sorciere',`La Sorcière verse sa potion de vie.`);meurt=false}
      if(meurt&&a.infecte&&!g.infecte){const p=G(g,v);p.ex=p.r;p.r='loup';g.infecte=v;g.infNuit=g.nuit;meurt=false;note(g,'loupnoir',`Le Loup noir l’infecte : ${N(v)} rejoint la meute.`)}
      if(meurt&&G(g,v).r==='ancien'&&!g.ancien){g.ancien=true;meurt=false;note(g,'ancien',`L’Ancien en a vu d’autres : il survit.`)}
      if(meurt)D.push([v,'loups'])}
    else note(g,'loup',g.o.calme&&g.nuit===1?'Les loups font connaissance.':'Les loups n’attaquent personne.');
    if(a.vie)g.pot.vie=false;
    if(a.mort){g.pot.mort=false;note(g,'sorciere',`La Sorcière empoisonne ${N(a.mort)}.`);D.push([a.mort,'poison'])}
    if(a.blanc){note(g,'loupblanc',`Le Loup blanc dévore ${N(a.blanc)}.`);D.push([a.blanc,'blanc'])}
    g.ex=a.garde;g.morts=tuer(h,D);
    const o=vivants(g).find(p=>p.r==='ours');g.ours=o?voisins(g,o.id).some(x=>loup(G(g,x))):null;if(g.ours)note(g,'ours','L’ours grogne.');
    g.lettre=a.corbeau&&G(g,a.corbeau).v?a.corbeau:null;if(g.lettre)note(g,'corbeau',`Le Corbeau accuse ${N(g.lettre)}.`);
    g.voix={};g.doigts={};g.dits={};phase('aube',9000+g.morts.length*4500+(g.ours?3000:0)+(g.lettre?3500:0));ROBOT.morts(h,g.morts);
  }
  function gagnant(g){
    const V=vivants(g),L=V.filter(loup),meute=L.filter(p=>p.r!=='loupblanc').length;
    if(!V.length)return 'personne';
    if(V.length===2&&g.couple&&V.every(p=>g.couple.includes(p.id)))return 'amoureux';
    if(!L.length)return 'village';
    if(L.length*2>=V.length)return meute?'loups':'loupblanc';
    return null}
  /* après des morts : d'abord le chasseur, puis la fin éventuelle, puis le capitaine */
  function apres(h,vers){const g=h.g;if(vers)g.vers=vers;
    if(g.chasse.length){phase('chasseur',30000);return ROBOT.etape(h)}
    const w=gagnant(g);if(w)return fin(h,w);
    if(g.capMort){phase('succession',25000);return ROBOT.etape(h)}
    if(g.vers==='jour'){if(g.o.cap==='oui'&&!g.capFait){g.voix={};phase('capitaine',45000);return ROBOT.etape(h)}return debat(h)}
    nuit(h)}
  function debat(h){const g=h.g,n=vivants(g).length;g.recit.push({t:'jour',n:g.nuit,L:[]});g.duel=null;g.pret={};g.dits={};g.doigts={};
    phase('debat',(g.o.temps==='auto'?Math.max(75,Math.min(300,n*30)):+g.o.temps)*1000);ROBOT.etape(h)}
  function vote(h,duel){const g=h.g;g.voix={};g.duel=duel||null;g.dits={};phase('vote',duel?45000:60000);ROBOT.etape(h)}
  const compte=g=>{const c={};for(const [p,t] of Object.entries(g.voix))if(t)c[t]=(c[t]||0)+(p===g.cap?2:1);if(g.lettre&&G(g,g.lettre).v&&(!g.duel||g.duel.includes(g.lettre)))c[g.lettre]=(c[g.lettre]||0)+2;return c};
  function verdict(h){const g=h.g,c=compte(g),T=tirer(c);
    g.compte=c;g.histoire=(g.histoire||[]).concat({n:g.nuit,v:{...g.voix}});g.out=T.length===1?T[0]:null;g.morts=[];g.gracie=null;g.egal=T.length>1?T:null;
    const N=x=>nom(h,x);
    if(g.out&&G(g,g.out).r==='idiot'&&g.idiot!==g.out){g.idiot=g.gracie=g.out;note(g,'idiot',`Le village condamne ${N(g.out)}, l’Idiot du village, puis le gracie.`)}
    else if(g.out){note(g,'vote',`Le village condamne ${N(g.out)} : ${LG_ROLES[G(g,g.out).r].n}.`);g.morts=tuer(h,[[g.out,'vote']])}
    else note(g,'vote',T.length>1?`Égalité entre ${T.map(N).join(' et ')}.`:'Personne n’a voté.');
    phase('verdict',5000+Object.keys(g.voix).length*420+(g.out?9500:5500));ROBOT.verdict(h)}
  function finCapitaine(h){const g=h.g,c={};Object.values(g.voix).forEach(t=>c[t]=(c[t]||0)+1);g.cap=rnd(tirer(c))||rnd(vivants(g)).id;g.capFait=true;g.nouveau=g.cap;note(g,'capitaine',`${nom(h,g.cap)} devient capitaine.`);debat(h)}
  function fin(h,w){
    const g=h.g;g.w=w;
    const gagne=p=>w==='village'?!loup(p)&&!(g.couple&&g.couple.includes(p.id)&&g.couple.some(x=>loup(G(g,x)))):w==='loups'?loup(p)&&p.r!=='loupblanc':w==='loupblanc'?p.r==='loupblanc':w==='amoureux'?g.couple.includes(p.id):false;
    const P={},plus=(id,n)=>{P[id]=(P[id]||0)+n};
    g.J.forEach(p=>{p.g=gagne(p);if(p.g)plus(p.id,300)});
    /* le flair : soupçons de la nuit et votes du jour contre de vrais loups */
    const flair={},contre={};g.soup.forEach(s=>{if(loup(G(g,s.t)))flair[s.p]=(flair[s.p]||0)+1});
    (g.histoire||[]).forEach(x=>Object.entries(x.v).forEach(([p,t])=>{if(!t)return;contre[t]=(contre[t]||0)+1;if(!loup(G(g,p))&&loup(G(g,t)))flair[p]=(flair[p]||0)+1}));
    for(const id in flair)plus(id,flair[id]*25);for(const id in P)points(hj(id),P[id]);
    const haut=(o,min,f=()=>1)=>{const L=Object.keys(o).filter(k=>o[k]>=min&&f(G(g,k))).sort((a,b)=>o[b]-o[a]);return L.length&&(L.length<2||o[L[0]]>o[L[1]])?L[0]:null};
    const T=[],k1=haut(flair,2,p=>!loup(p)),k2=haut(contre,3),k3=haut(g.parole||{},3),disc=g.J.filter(p=>loup(p)&&p.v&&!contre[p.id]);
    if(k1)T.push({id:k1,t:'Le meilleur flair',d:`${flair[k1]} fois sur la piste d’un loup`});
    if(disc.length===1&&g.histoire&&g.histoire.length>1)T.push({id:disc[0].id,t:'Le parfait innocent',d:'un loup que personne n’a accusé au vote'});
    if(k2)T.push({id:k2,t:'Le bouc émissaire',d:`${contre[k2]} voix reçues dans la partie`});
    if(k3)T.push({id:k3,t:'La grande voix',d:'personne n’a autant parlé'});
    g.titres=T.filter((t,i)=>T.findIndex(x=>x.id===t.id)===i).slice(0,3);phase('fin')}

  /* ---------- ce que font les joueurs ---------- */
  function agir(h,p0,a){
    const g=h.g,p=G(g,p0.id),t=a.v!=null&&G(g,String(a.v))||null,cible=t&&t.v?t:null;
    if(!p)return false;
    if(a.t==='chat'){const x=String(a.x||'').trim().slice(0,200),c=g.chats[a.c];if(!x||!c)return false;
      if(a.c==='loups'?!(p.v&&loup(p)&&['nuit','sorciere'].includes(g.ph)):a.c==='amour'?!(p.v&&g.couple&&g.couple.includes(p.id)):p.v)return false;
      c.push({f:p.id,x});if(c.length>60)c.shift();return}
    if(g.ph==='role'&&a.t==='vu'){if(g.pret[p.id])return false;g.pret[p.id]=1;if(g.J.every(q=>g.pret[q.id]||!present(h,q)))finir(g,700);return}
    if(g.ph==='chasseur'&&a.t==='tir'){if(g.chasse[0]!==p.id||!cible)return false;note(g,'chasseur',`${nom(h,p.id)}, le Chasseur, emporte ${nom(h,cible.id)}.`);g.tir={h:p.id,t:cible.id};g.morts=tuer(h,[[cible.id,'tir']]);ROBOT.morts(h,g.morts);return phase('tir',9500+g.morts.length*1500)}
    if(g.ph==='succession'&&a.t==='succ'){if(g.capMort!==p.id||!cible)return false;return succession(h,cible.id)}
    if(!p.v)return false;
    if(g.ph==='nuit')return agirNuit(h,g,p,cible,a);
    if(g.ph==='sorciere'&&a.t==='potions'&&p.r==='sorciere'){g.a.vie=!!a.vie&&g.pot.vie&&!!g.a.vic;g.a.mort=g.pot.mort&&cible&&cible!==p?cible.id:null;return aube(h)}
    if(g.ph==='debat'){
      if(a.t==='doigt'){if(a.v&&(!cible||cible===p))return false;const x=cible&&g.doigts[p.id]!==cible.id?cible.id:null;if(x)g.doigts[p.id]=x;else delete g.doigts[p.id];if(x)ROBOT.accuse(h,p.id,x);return}
      if(a.t==='dire'){const x=String(a.x||'').trim().slice(0,140);if(!x)return false;g.dits[p.id]={x,k:(g.nd=(g.nd||0)+1)};g.parole=g.parole||{};g.parole[p.id]=(g.parole[p.id]||0)+1;return}
      if(a.t==='pret'){g.pret[p.id]=g.pret[p.id]?0:1;const L=vivants(g).filter(q=>present(h,q));if(L.filter(q=>g.pret[q.id]).length*3>=L.length*2)finir(g,1500);return}}
    if(g.ph==='vote'&&a.t==='voix'){if(p.id===g.idiot||a.v&&(!cible||cible===p||g.duel&&!g.duel.includes(cible.id)))return false;g.voix[p.id]=cible?cible.id:null;if(votants(g).every(q=>q.id in g.voix||!present(h,q)))finir(g,1300);return}
    if(g.ph==='capitaine'&&a.t==='voix'){if(!cible)return false;g.voix[p.id]=cible.id;if(vivants(g).every(q=>q.id in g.voix||!present(h,q)))finir(g,1300);return}
    return false}
  function agirNuit(h,g,p,c,a){
    const A=g.a,r=p.r,calme=g.o.calme&&g.nuit===1;
    if(a.t==='espion'){if(r!=='petitefille'||A.espion||A.fait[p.id])return false;A.espion=p.id;A.pris=Math.random()<.25;return}
    if(a.t!=='nuit')return false;
    /* la meute peut changer d'avis tant que la nuit dure */
    if(loup(p)){if(!calme){if(!c||loup(c))return false;A.votes[p.id]=c.id}
      if(r==='loupblanc'&&g.nuit%2===0){const x=a.w&&G(g,String(a.w));A.blanc=x&&x.v&&x!==p&&loup(x)?x.id:null}
      if(r==='loupnoir'&&!g.infecte&&!calme)A.infecte=!!a.inf}
    else{if(A.fait[p.id])return false;
      if(r==='petitefille'&&A.espion===p.id);
      else if(r==='cupidon'&&g.nuit===1){const x=a.w&&G(g,String(a.w));if(!c||!x||x===c)return false;A.cupidon=[c.id,x.id]}
      else if(r==='corbeau'){if(c)A.corbeau=c.id}
      else if(!c)return false;
      else if(r==='voyante'){if(c===p)return false;A.vu=c.id;g.vus.push({p:p.id,n:g.nuit,id:c.id,r:c.r})}
      else if(r==='garde'){if(c.id===g.ex)return false;A.garde=c.id}
      else if(r==='renard'&&!g.sansFlair){const ids=[c.id,...voisins(g,c.id)],oui=ids.some(x=>loup(G(g,x)));A.flair={ids,oui};g.flair.push({p:p.id,n:g.nuit,ids,oui});if(!oui)g.sansFlair=true}
      else g.soup.push({p:p.id,n:g.nuit,t:c.id})}
    A.fait[p.id]=1;if(vivants(g).every(q=>A.fait[q.id]||!present(h,q)))finir(g,p.r==='voyante'||p.r==='renard'?4500:2500)}
  function succession(h,id){const g=h.g;g.cap=id;g.capMort=null;g.nouveau=id;note(g,'capitaine',`${nom(h,id)} devient capitaine.`);apres(h)}
  /* l'heure est passée, ou l'hôte a appuyé sur « Continuer » */
  function suivant(h){const g=h.g,force=g.end>Date.now();
    if(force&&['nuit','sorciere','vote','capitaine','chasseur','succession','role'].includes(g.ph))return;
    switch(g.ph){
      case 'conte':return cartes();case 'role':return nuit(h);case 'nuit':return finNuit(h);case 'sorciere':return aube(h);
      case 'aube':return apres(h,'jour');case 'capitaine':return finCapitaine(h);case 'debat':return vote(h);
      case 'vote':{const T=tirer(compte(g));if(T.length>1&&T.length<4&&!g.duel){g.premier={...g.voix};return vote(h,T)}return verdict(h)}
      case 'verdict':return apres(h,'nuit');
      case 'chasseur':note(g,'chasseur',`${nom(h,g.chasse[0])}, le Chasseur, ne tire pas.`);g.chasse.shift();return apres(h);
      case 'tir':g.chasse.shift();return apres(h);
      case 'succession':return succession(h,rnd(vivants(g)).id)}}

  /* ---------- ce que chacun voit ---------- */
  function voir(h,pid){
    /* « doit » : un mort qui a encore un choix à faire (chasseur, capitaine) n'apprend rien avant de l'avoir fait */
    const g=h.g,moi=G(g,pid),ph=g.ph,finie=ph==='fin',mort=!!moi&&!moi.v,doit=mort&&(g.chasse.includes(pid)||g.capMort===pid),tout=finie||mort&&!doit,L=!!moi&&loup(moi),nuitee=ph==='nuit'||ph==='sorciere';
    const vus=moi?g.vus.filter(x=>x.p===pid):[];
    const o={nuit:g.nuit,c:g.c,o:g.o,cap:g.cap,idiot:g.idiot,moi:moi?{r:moi.r,v:moi.v,ex:moi.ex||null}:null,mort,tout,
      J:g.J.map(p=>{const s=vus.find(x=>x.id===p.id),montre=tout||p.id===pid||!p.v&&(g.o.montre==='oui')||p.id===g.idiot||L&&loup(p);return{id:p.id,v:p.v,r:montre?p.r:s?s.r:null,ex:tout&&p.ex||null,su:!!(s&&!montre)}})};
    if(moi){if(g.couple&&g.couple.includes(pid)){o.am=g.couple.find(x=>x!==pid);if(moi.v)o.amour=g.chats.amour}if(moi.r==='cupidon'||tout)o.couple=g.couple;
      if(g.infecte===pid)o.infecte=g.infNuit===g.nuit?2:1;if(mort&&!doit)o.tombes=g.chats.morts;if(moi.r==='renard'){o.flair=g.flair.filter(x=>x.p===pid);o.sansFlair=!!g.sansFlair}o.vus=vus.map(x=>({n:x.n,id:x.id,r:x.r}))}
    if(ph==='role'){o.ok=Object.keys(g.pret);o.pret=!!g.pret[pid]}
    if(nuitee&&moi){const A=g.a;o.calme=g.o.calme&&g.nuit===1;
      if(ph==='nuit'){o.fait=!!A.fait[pid];o.reste=vivants(g).filter(q=>!A.fait[q.id]).length}
      if(L&&moi.v||tout){o.meute=A.votes;o.loups=g.chats.loups;if(A.pris&&A.espion)o.pris=A.espion}
      if(moi.v){if(moi.r==='garde')o.ex=g.ex;if(moi.r==='loupnoir')o.peutInf=!g.infecte&&!o.calme;if(moi.r==='loupblanc')o.peutBlanc=g.nuit%2===0;
        if(A.espion===pid){o.espion=true;o.loups=g.chats.loups.map(m=>({x:m.x}));o.vises=[...new Set(Object.values(A.votes))]}
        if(ph==='sorciere'&&moi.r==='sorciere'){o.vic=A.vic;o.pot=g.pot}}
      if(tout)o.coulisses={vic:A.vic,garde:A.garde,vu:A.vu||null,corbeau:A.corbeau,espion:A.espion}}
    if(['aube','verdict','tir'].includes(ph))o.morts=g.morts;
    if(ph==='aube'){o.ours=g.ours;o.lettre=g.lettre}
    if(ph==='debat'){o.doigts=g.doigts;o.dits=g.dits;o.pret=!!g.pret[pid];o.nPret=vivants(g).filter(q=>g.pret[q.id]).length;o.lettre=g.lettre;if(g.nouveau&&g.recit.some(r=>r.n===g.nuit&&r.L.some(x=>x[0]==='capitaine')))o.nouveau=g.nouveau}
    if(ph==='vote'||ph==='capitaine'){o.ok=Object.keys(g.voix);o.ma=pid in g.voix?g.voix[pid]||'blanc':null;o.duel=g.duel;o.lettre=g.lettre;o.n=votants(g).length}
    if(ph==='verdict'){o.out=g.out;o.compte=g.compte;o.gracie=g.gracie;o.egal=g.egal;o.lettre=g.lettre;if(g.o.secret!=='oui')o.voix=g.voix}
    if(ph==='chasseur')o.ch=g.chasse[0];if(ph==='tir')o.tir=g.tir;if(ph==='succession')o.ch=g.capMort;
    if(finie){o.w=g.w;o.recit=g.recit;o.titres=g.titres;o.couple=g.couple;o.gagne=g.J.filter(p=>p.g).map(p=>p.id);o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0]))}
    return o}

  /* ====== Les robots ====== chacun se fait son idée des autres (sus : de 0, confiance, à 1, loup) et la révise à chaque événement */
  const ROBOT=(()=>{
    const est=(g,id)=>!!g.b[id],borne=x=>Math.max(.02,Math.min(.98,x));
    const change=(g,b,id,d)=>{const s=g.b[b].s;if(id!==b&&s[id]!=null&&!g.b[b].sait[id])s[id]=borne(s[id]+d)};
    const autres=(g,b)=>vivants(g).filter(p=>p.id!==b);
    const pire=(g,b,L)=>L.slice().sort((x,y)=>g.b[b].s[y.id]-g.b[b].s[x.id])[0];
    const PH={accuse:['{X}, tu m’as l’air bien tranquille.','Je sens mal {X}, ce matin.','{X}, où étais-tu cette nuit ?','Mon petit doigt me dit : {X}.','Personne ne parle de {X}. C’est louche.','Moi, je surveille {X}.','{X} évite mon regard depuis tout à l’heure.','J’ai un doute sur {X}, et il grandit.'],
      vote:['{X} a voté contre une victime innocente. Je m’en souviens.','Hier, le vote de {X} n’a pas aidé le village.','Regardez qui {X} a fait tomber hier.'],
      suivre:['Je suis d’accord : {X} me paraît louche.','{X} ? Oui, j’y pensais aussi.','Tiens, {X}. Je me posais la même question.'],
      defense:['Moi ? Vous faites fausse route !','Si vous m’éliminez, les loups vous diront merci.','Je dors la nuit, moi !','Accuse-moi encore, {X}, et on parlera de toi.','C’est exactement ce que dirait un loup, {X}.'],
      voyante:['Je suis la Voyante. J’ai vu la carte de {X} : c’est un loup !','Écoutez-moi bien : je suis la Voyante, et {X} est un loup.'],
      faux:['Croyez-moi, {X} n’est pas net.','Je mettrais ma main au feu que {X} ment.','Votons {X}, on en aura le cœur net.'],
      calme:['Réfléchissons avant de voter.','Quelqu’un a une vraie piste ?','On a déjà perdu trop de monde.','Et si on écoutait ceux qui ne disent rien ?','Je n’ai rien entendu cette nuit.','La Voyante a peut-être quelque chose à dire ?']};
    const dit=(h,k,x)=>{const g=h.g,L=PH[k].filter(t=>!(g.phr||[]).includes(t)),t=rnd(L.length?L:PH[k]);g.phr=(g.phr||[]).concat(t).slice(-14);return elide(t.replace('{X}',x?nom(h,x):''))};
    return{
      debut(h){const g=h.g;g.J.forEach(p=>{if(!isBot(p.id))return;const s={};g.J.forEach(q=>{if(q!==p)s[q.id]=.3+Math.random()*.2});g.b[p.id]={s,sait:{},dit:0}});},
      /* à chaque étape, chaque robot prend son temps avant de jouer */
      etape(h){const g=h.g,t=Date.now();Object.values(g.b).forEach((b,i)=>{b.dit=0;b.t=t+(g.ph==='nuit'?3500+Math.random()*9000:g.ph==='debat'?5000+i*2600+Math.random()*7000:2200+Math.random()*6500)})},
      /* X montre Y du doigt : on le croit plus ou moins, selon ce qu'on pense de X */
      accuse(h,x,y){const g=h.g,cle=x+y+g.nuit;g.deja=g.deja||{};if(g.deja[cle])return;g.deja[cle]=1;for(const b in g.b){if(b===x)continue;if(b===y){change(g,b,x,.1);continue}const conf=1-g.b[b].s[x];change(g,b,y,.15*conf);if(g.b[b].s[y]<.2)change(g,b,x,.06)}},
      morts(h,M){const g=h.g;if(g.o.montre!=='oui')return;M.forEach(({id})=>{const l=loup(G(g,id));for(const b in g.b)(g.histoire||[]).forEach(x=>Object.entries(x.v).forEach(([p,t])=>{if(t===id)change(g,b,p,l?-.14:.05)}))})},
      verdict(h){const g=h.g;if(!g.out||g.o.montre!=='oui'||g.o.secret==='oui')return;const l=loup(G(g,g.out));for(const b in g.b)for(const [p,t] of Object.entries(g.voix))change(g,b,p,t===g.out?(l?-.16:.09):(l?.09:-.04))},
      /* l'action d'un robot, ou rien s'il a fini */
      joue(h,p){
        const g=h.g,B=g.b[p.id],r=p.r,A=g.a,V=vivants(g),O=autres(g,p.id),l=loup(p),proies=O.filter(q=>!loup(q));
        if(g.ph==='role')return g.pret[p.id]?null:{t:'vu'};
        if(g.ph==='chasseur')return g.chasse[0]===p.id?{t:'tir',v:pire(g,p.id,V).id}:null;
        if(g.ph==='succession')return g.capMort===p.id?{t:'succ',v:V.slice().sort((x,y)=>B.s[x.id]-B.s[y.id])[0].id}:null;
        if(!p.v)return null;
        if(g.ph==='nuit'){if(A.fait[p.id])return null;
          if(l){const calme=g.o.calme&&g.nuit===1;if(calme)return{t:'nuit'};
            /* la meute suit le premier qui propose, et vise ceux qui l'inquiètent */
            const deja=Object.values(A.votes),v=deja.length&&Math.random()<.85?deja[0]:proies.slice().sort((x,y)=>(g.menace&&g.menace[y.id]||0)+Math.random()*.6-(g.menace&&g.menace[x.id]||0)-Math.random()*.6)[0].id;
            const W=O.filter(loup);return{t:'nuit',v,w:r==='loupblanc'&&g.nuit%2===0&&W.length&&Math.random()<.5?rnd(W).id:null,inf:r==='loupnoir'&&!g.infecte&&(g.nuit>1||V.length>9)&&Math.random()<.6}}
          if(r==='cupidon'&&g.nuit===1){const x=shuffle(V.slice());return{t:'nuit',v:x[0].id,w:x[1].id}}
          if(r==='voyante'){const L=O.filter(q=>!B.sait[q.id]);const c=pire(g,p.id,L.length?L:O);B.sait[c.id]=c.r;B.s[c.id]=loup(c)?1:0;return{t:'nuit',v:c.id}}
          if(r==='garde'){const L=V.filter(q=>q.id!==g.ex),c=L.find(q=>g.revele===q.id)||(Math.random()<.35&&L.includes(p)?p:L.slice().sort((x,y)=>(B.s[x.id]||0)+Math.random()*.3-(B.s[y.id]||0)-Math.random()*.3)[0]);return{t:'nuit',v:c.id}}
          if(r==='renard'&&!g.sansFlair){const c=pire(g,p.id,O),ids=[c.id,...voisins(g,c.id)],oui=ids.some(x=>loup(G(g,x)));ids.forEach(x=>{if(x!==p.id){if(oui)change(g,p.id,x,.2);else{B.s[x]=.03}}});return{t:'nuit',v:c.id}}
          if(r==='corbeau')return{t:'nuit',v:pire(g,p.id,O).id};
          if(r==='petitefille'&&!A.espion&&Math.random()<.3)return{t:'espion'};
          return{t:'nuit',v:pire(g,p.id,O).id}}
        if(g.ph==='sorciere'){if(r!=='sorciere')return null;const c=pire(g,p.id,O);return{t:'potions',vie:!!A.vic&&g.pot.vie&&(A.vic===p.id||g.revele===A.vic||Math.random()<.65),v:g.pot.mort&&B.s[c.id]>.72&&A.vic!==c.id?c.id:null}}
        if(g.ph==='capitaine')return p.id in g.voix?null:{t:'voix',v:V.slice().sort((x,y)=>(B.s[x.id]??.1)+Math.random()*.3-(B.s[y.id]??.1)-Math.random()*.3)[0].id};
        if(g.ph==='debat'){
          if(B.dit>1)return g.pret[p.id]?null:{t:'pret'};
          const contre=Object.keys(g.doigts).filter(x=>g.doigts[x]===p.id),sur=c=>Object.values(g.doigts).filter(x=>x===c).length;B.dit++;
          const loupVu=Object.keys(B.sait).find(x=>G(g,x).v&&loup(G(g,x)));
          if(r==='voyante'&&loupVu&&g.revele!==p.id+loupVu){g.revele=p.id;for(const b in g.b)if(b!==p.id&&!loup(G(g,b)))change(g,b,loupVu,b===loupVu?0:.5*(1-g.b[b].s[p.id])+.12);g.menace=Object.assign(g.menace||{},{[p.id]:3});B.dit=2;return[{t:'doigt',v:loupVu},{t:'dire',x:dit(h,'voyante',loupVu)}]}
          if(contre.length&&Math.random()<.7){if(!g.doigts[p.id]&&Math.random()<.5)change(g,p.id,contre[0],.08);return{t:'dire',x:dit(h,'defense',rnd(contre))}}
          let c=l?proies.slice().sort((x,y)=>sur(y.id)+Math.random()*1.5-sur(x.id)-Math.random()*1.5)[0]:pire(g,p.id,O);
          if(!c||!l&&B.s[c.id]<.38&&Math.random()<.6)return{t:'dire',x:dit(h,'calme')};
          if(g.doigts[p.id]===c.id)return Math.random()<.4?{t:'dire',x:dit(h,'calme')}:{t:'pret'};
          if(l)g.menace=g.menace||{};else if(loup(c))g.menace=Object.assign(g.menace||{},{[p.id]:(g.menace&&g.menace[p.id]||0)+.5});
          const h0=(g.histoire||[]).slice(-1)[0],fautif=h0&&h0.v[c.id]&&!G(g,h0.v[c.id]).v&&!loup(G(g,h0.v[c.id]))&&g.o.secret!=='oui'&&g.o.montre==='oui';
          return[{t:'doigt',v:c.id},{t:'dire',x:dit(h,sur(c.id)>1?'suivre':fautif?'vote':l&&Math.random()<.5?'faux':'accuse',c.id)}]}
        if(g.ph==='vote'){if(p.id in g.voix||p.id===g.idiot)return null;const L=(g.duel?O.filter(q=>g.duel.includes(q.id)):O);if(!L.length)return{t:'voix',v:null};
          const sur=c=>Object.values(g.doigts).filter(x=>x===c).length;
          if(l){const N=L.filter(q=>!loup(q)),M=L.slice().sort((x,y)=>sur(y.id)-sur(x.id))[0];if(M&&loup(M)&&sur(M.id)>=V.length*.4&&Math.random()<.4)return{t:'voix',v:M.id};return{t:'voix',v:N.length?N.slice().sort((x,y)=>sur(y.id)+Math.random()-sur(x.id)-Math.random())[0].id:null}}
          return{t:'voix',v:L.slice().sort((x,y)=>B.s[y.id]+sur(y.id)*.04+Math.random()*.08-B.s[x.id]-sur(x.id)*.04-Math.random()*.08)[0].id}}
        return null},
      tic(h){const g=h.g;if(!g||!g.b)return;const t=Date.now();
        for(const id in g.b){const b=g.b[id];if(!b.t&&g.ph==='role')b.t=t+3000+Math.random()*7000;if(!b.t||b.t>t)continue;const p=G(g,id);if(!p)continue;
          const a=this.joue(h,p);b.t=a?t+(g.ph==='debat'?11000+Math.random()*12000:4000+Math.random()*3000):0;
          if(a)return[].concat(a).forEach(x=>act(id,x))}}};
  })();
  return{elide,SPECIAUX,conseil,ecrire,lire,faute,nbLoups,total,composition,debut,suivant,agir,voir,ROBOT,G,loup,vivants,voisins,duree,gagnant};
})();
