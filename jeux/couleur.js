/* ====== Haut en couleur ====== un jeu de plateau à questions. Dans le quartier des imprimeurs, chacun fabrique son affiche :
   six ateliers, six encres à gagner en répondant juste, puis la grande presse, place du Midi, pour l'imprimer.
   Tout le monde répond à toutes les questions, même quand ce n'est pas son tour : les bonnes réponses rapportent des gouttes, et un pot plein
   de gouttes devient une encre. Ce fichier contient les règles, les robots et les écrans ; le quartier en 3D est dans jeux/couleur-3d.js. */

/* les six familles de thèmes (voir THEMES_QZ, jeux/mega.js), leur encre et ce qui s'imprime dessus */
const FAMILLES=[
  {n:'Ailleurs',d:'Pays, villes et voyages',c:'#e4472b',t:'#f2e6cd',l:'geo monde transports bati drapeaux farwest meteo'},
  {n:'Autrefois',d:'Histoire, légendes et inventions',c:'#1f7a5c',t:'#f2e6cd',l:'histoire mythes inventions pirates metiers tresors nostalgie crimes justice'},
  {n:'À l’écran',d:'Films, séries, BD et jeux vidéo',c:'#1d4e89',t:'#f2e6cd',l:'cinema dessins heros tele imaginaires frissons mangas internet celebrites'},
  {n:'Sur scène',d:'Musique, livres, arts et mots',c:'#f2b49c',t:'#1c1b22',l:'arts musique livres langue danse scene magie mode codes'},
  {n:'Terre et ciel',d:'Animaux, corps, sciences et espace',c:'#f3b32a',t:'#1c1b22',l:'animaux nature corps sciences espace dinos robots psycho nombres'},
  {n:'Bon vivant',d:'Cuisine, sport, jeux et fêtes',c:'#8fc3d1',t:'#1c1b22',l:'cuisine sport jeux quotidien fetes marques superstitions'}
].map(f=>Object.assign(f,{l:f.l.split(' ')}));
/* un signe par famille, pour ne jamais compter sur la seule couleur (dans un carré de 100) */
const PICTOS=[
  '<path d="M50 8A32 32 0 0 1 82 40Q82 62 50 94 18 62 18 40A32 32 0 0 1 50 8ZM50 27A13 13 0 1 0 50 53 13 13 0 1 0 50 27Z" fill-rule="evenodd"/>',
  '<path d="M10 34L50 8 90 34V42H10ZM18 48H32V78H18ZM43 48H57V78H43ZM68 48H82V78H68ZM10 82H90V94H10Z"/>',
  '<path d="M8 20H92V80H8ZM42 34V66L68 50Z" fill-rule="evenodd"/>',
  '<path d="M36 12L84 4V68A15 13 0 1 1 73 56V28L47 33V80A15 13 0 1 1 36 68Z"/>',
  '<path d="M50 94V60Q14 62 10 26 44 22 50 50 54 10 92 8 94 50 60 58V94Z"/>',
  '<path d="M22 8H30V34H36V8H44V34Q44 46 38 48V92H28V48Q22 46 22 34ZM62 92V58H54V24Q56 10 72 8V92Z"/>'
];

/* ---------- le plateau : des rues sur une grille de 9 colonnes et 7 rangées. Chaque case est « colonne,rangée ».
   0 à 5 : une case de thème ; A0 à A5 : un atelier ; ? thème au choix ; M Midi ou Minuit ; T le tramway ; P la presse */
const PLAN=(()=>{
  const C={},poser=(c,r,k)=>C[c+','+r]={c,r,k};
  ['A0','3','4','M','2','A1','5','0','T'].forEach((k,c)=>poser(c,0,k));
  ['1','4','5','?','P','2','M','4','1'].forEach((k,c)=>poser(c,3,k));
  ['T','2','M','5','1','?','3','4','0'].forEach((k,c)=>poser(c,6,k));
  poser(0,1,'5');poser(0,2,'2');poser(0,4,'A5');poser(0,5,'3');
  poser(8,1,'A2');poser(8,2,'3');poser(8,4,'5');poser(8,5,'A4');
  poser(3,1,'0');poser(3,2,'1');poser(5,4,'0');poser(5,5,'A3');
  const L=Object.keys(C);for(const k of L){const{c,r}=C[k];C[k].v=[[1,0],[0,1],[-1,0],[0,-1]].map(([a,b])=>(c+a)+','+(r+b)).filter(x=>C[x])}
  return{C,L,presse:L.find(k=>C[k].k==='P'),atelier:i=>L.find(k=>C[k].k==='A'+i),
    /* toutes les cases à n pas exactement, sans demi-tour, avec un chemin pour chacune. Avec toutes ses encres, on s'arrête à la presse en passant devant. */
    portee(de,N,fini){const R={},m=Math.max(...N);let F=[[de]];for(let i=1;i<=m;i++){const S=[];for(const ch of F){const x=ch[ch.length-1],p=ch[ch.length-2];for(const y of C[x].v)if(y!==p)S.push([...ch,y])}
        for(const ch of S){const y=ch[ch.length-1];if((N.includes(i)||fini&&C[y].k==='P')&&y!==de&&!R[y])R[y]=ch.slice(1)}
        const vu={};F=S.filter(ch=>{const k=ch[ch.length-1]+'|'+ch[ch.length-2];return vu[k]?0:vu[k]=1})}return R},
    /* le plus court chemin entre deux cases, sans celle de départ */
    route(a,b){const D={[a]:null},F=[a];while(F.length){const x=F.shift();if(x===b){const R=[];for(let y=b;y!==a;y=D[y])R.unshift(y);return R}for(const y of C[x].v)if(!(y in D)){D[y]=x;F.push(y)}}return[]},
    loin(a,b){return this.route(a,b).length}}
})();
/* ce que rapporte une réponse : gouttes à celui qui joue, aux autres, et taille du pot */
const POT=5,GAIN={case:2,autre:1,midi:2,minuit:4,perte:2};

JEUX.couleur={n:'Haut en couleur',qui:'Dès 1 joueur, idéal de 2 à 6 · 10 à 25 min',min:2,solo:true,tous:['question'],brut:true,
  d:'Un plateau en 3D, six encres à gagner, et ton affiche à imprimer.',
  regles:'Lance les deux dés, choisis ta rue, et réponds juste dans les ateliers pour gagner leurs encres. Tout le monde répond à chaque question : cinq gouttes remplissent un pot et donnent une encre. Quand tu as toutes tes encres, file à la presse. Le premier qui imprime son affiche gagne.',
  opts:{encres:4,niveau:1},
  champs:(o,h)=>champ('encres','Encres à réunir',o.encres,[[3,'3, partie courte'],[4,'4, partie normale'],[6,'6, grande partie']],h)+champ('niveau','Questions',o.niveau,[[0,'Faciles'],[1,'Normales'],[2,'Corsées']],h),

  start(h,o){h.g={P:{},L:shuffle(joueurs(h).map(p=>p.id)),n:0,i:0,k:-1,s:null,but:o.encres,niv:o.niveau};joueurs(h).forEach(p=>this.fiche(h,p.id));this.tour(h)},
  /* la fiche d'un joueur ; celui qui arrive en cours de partie en reçoit une aussi */
  fiche(h,id){const g=h.g;if(!g.L.includes(id))g.L.push(id);return g.P[id]=g.P[id]||{c:PLAN.presse,e:[0,0,0,0,0,0],g:0}},
  remplace(h,a,b){const g=h.g;if(!g||!g.P)return;if(g.P[a]){g.P[b]=g.P[a];delete g.P[a]}g.L=g.L.map(x=>x===a?b:x);for(const k of ['s','w'])if(g[k]===a)g[k]=b;for(const k of ['rep','gain'])if(g[k]&&a in g[k]){g[k][b]=g[k][a];delete g[k][a]}},
  nb:f=>f.e.filter(x=>x).length,complet(g,f){return this.nb(f)>=g.but},
  vu:g=>g.q?[['choix',g.q]]:[],

  /* au suivant : le prochain joueur encore là */
  tour(h){const g=h.g;joueurs(h).forEach(p=>this.fiche(h,p.id));g.i++;for(let x=0;x<g.L.length;x++){g.k=(g.k+1)%g.L.length;const id=g.L[g.k];if(hj(id)&&online(id))break}
    g.s=g.L[g.k];Object.assign(g,{d:null,R:null,ch:null,q:null,f:null,rep:{},gain:{},bilan:{},mode:'',fin:null});
    /* déjà devant la presse avec toutes ses encres : pas besoin de lancer */
    const f=g.P[g.s];if(f.c===PLAN.presse&&this.complet(g,f))return this.finale(h);phase('lancer',20000)},
  lance(h){const g=h.g,f=g.P[g.s];g.d=[1+ri(6),1+ri(6)];g.R=PLAN.portee(f.c,g.d,this.complet(g,f));phase('des',2700)},
  va(h,c){const g=h.g;g.ch=g.R[c];g.de=g.P[g.s].c;g.P[g.s].c=c;phase('marche',g.ch.length*380+700)},
  arrive(h){const g=h.g,f=g.P[g.s],k=PLAN.C[f.c].k;
    if(k==='P')return this.complet(g,f)?this.finale(h):phase('theme',20000);
    if(k==='?')return phase('theme',20000);if(k==='M')return phase('cadran',20000);if(k==='T')return phase('tram',20000);
    g.f=+k.slice(-1);this.poser(h)},
  finale(h){const g=h.g;g.mode='finale';g.fin={k:0,ok:0,F:shuffle([0,1,2,3,4,5])};phase('presse',5200)},
  /* une question de la famille, d'abord parmi les jamais vues */
  tirer(h,niv){const g=h.g,L=FAMILLES[g.f].l,l=VUS.trier('choix',banque(niv).choix.filter(x=>L.includes(x[0])),x=>x[1][0])[0],r=shuffle(l[1].slice(1,5));return{q:l[1][0],r,bon:r.indexOf(l[1][1]),e:l[1][5],th:l[0]}},
  poser(h){const g=h.g,x=this.tirer(h,g.mode==='midi'?0:g.mode==='minuit'?2:g.niv);Object.assign(g,{q:x.q,r:x.r,bon:x.bon,e:x.e,th:x.th,rep:{},gain:{},bilan:{}});g.n++;phase('question',22000)},

  next(h){const g=h.g,f=g.P[g.s];
    if(g.ph==='lancer')this.lance(h);
    else if(g.ph==='des')phase('chemin',25000);
    else if(g.ph==='chemin')this.va(h,this.idee(h));
    else if(g.ph==='marche'||g.ph==='trajet')this.arrive(h);
    else if(g.ph==='theme'){g.f=this.manque(g,f)[0]??ri(6);this.poser(h)}
    else if(g.ph==='cadran'){g.mode='midi';g.f=ri(6);this.poser(h)}
    else if(g.ph==='tram')this.tramway(h,this.manque(g,f)[0]??ri(6));
    else if(g.ph==='presse'){g.f=g.fin.F[g.fin.k];this.poser(h)}
    else if(g.ph==='question')this.corrige(h);
    else if(g.ph==='reveal'){if(g.mode==='finale'){const x=g.fin;if(x.ok>=2){g.w=g.s;return phase('affiche',9000)}if(x.k-x.ok<2){g.f=x.F[x.k];return this.poser(h)}}this.tour(h)}
    else if(g.ph==='affiche')finJeu(h)},
  /* celui qui joue s'est déconnecté : on n'attend pas la fin de son temps */
  tick(h){const g=h.g;if(['lancer','chemin','theme','cadran','tram'].includes(g.ph)&&!online(g.s)&&g.end-Date.now()>5000){g.end=Date.now()+5000;push()}},
  manque:(g,f)=>shuffle([0,1,2,3,4,5].filter(i=>!f.e[i])),
  tramway(h,i){const g=h.g,f=g.P[g.s];g.de=f.c;f.c=PLAN.atelier(i);g.ch=null;phase('trajet',2600)},

  /* une encre de plus. plein : le pot de gouttes a débordé */
  encre(h,id,i,plein){const g=h.g,f=g.P[id],b=g.bilan[id]=g.bilan[id]||{g:0,e:[]};if(this.complet(g,f)||f.e[i])return;f.e[i]=1;b.e.push(i);if(plein)b.pot=1;const p=hj(id);if(p){points(p,100);g.gain[id]=(g.gain[id]||0)+100}},
  goutte(h,id,n){const g=h.g,f=g.P[id],b=g.bilan[id]=g.bilan[id]||{g:0,e:[]};if(this.complet(g,f)&&n>0)return;const a=f.g;f.g=Math.max(0,f.g+n);b.g+=f.g-a;if(f.g>=POT){f.g-=POT;this.encre(h,id,this.manque(g,f)[0],1);if(this.complet(g,f))f.g=0}},
  corrige(h){const g=h.g,s=g.s,atelier=PLAN.C[g.P[s].c].k[0]==='A'&&!g.mode;
    if(g.fin)g.fin.k++;
    for(const p of joueurs(h)){const id=p.id,ok=g.rep[id]&&g.rep[id].v===g.bon;this.fiche(h,id);g.bilan[id]=g.bilan[id]||{g:0,e:[]};
      if(ok){points(p,10);g.gain[id]=(g.gain[id]||0)+10}
      if(id!==s){if(ok)this.goutte(h,id,GAIN.autre);continue}
      if(g.mode==='finale'){if(ok)g.fin.ok++;continue}
      if(!ok){if(g.mode==='minuit')this.goutte(h,id,-GAIN.perte);continue}
      if(atelier&&!g.P[id].e[g.f]&&!this.complet(g,g.P[id]))this.encre(h,id,g.f);
      else this.goutte(h,id,g.mode?GAIN[g.mode]:GAIN.case)}
    /* le gagnant finit toujours devant */
    if(g.fin&&g.fin.ok>=2){const m=Math.max(0,...h.players.filter(p=>p.id!==s).map(p=>p.partie||0)),p=hj(s),n=Math.max(300,m-(p.partie||0)+100);points(p,n);g.gain[s]=(g.gain[s]||0)+n}
    phase('reveal',12000)},

  pret:(h,id)=>{const g=h.g;return g.ph==='question'?!!(g.rep[id]):!(['lancer','chemin','theme','cadran','tram'].includes(g.ph)&&id===g.s)},
  act(h,p,a){const g=h.g,moi=p.id===g.s,v=Number(a.v);
    if(g.ph==='question'){if(a.t!=='rep'||g.rep[p.id]||![0,1,2,3].includes(v))return false;g.rep[p.id]={v};return}
    if(!moi)return false;
    if(a.t==='des'&&g.ph==='lancer')return this.lance(h);
    if(a.t==='case'&&g.ph==='chemin'&&g.R[a.v])return this.va(h,a.v);
    if(a.t==='fam'&&FAMILLES[v]&&(g.ph==='theme'||g.ph==='tram')){if(g.ph==='tram')return this.tramway(h,v);g.f=v;return this.poser(h)}
    if(a.t==='heure'&&g.ph==='cadran'&&['midi','minuit'].includes(a.v)){g.mode=a.v;g.f=ri(6);return this.poser(h)}
    return false},

  /* la case qu'un robot choisit, et celle qu'on prend quand le temps est écoulé */
  idee(h){const g=h.g,f=g.P[g.s],C=this.complet(g,f),but=C?[PLAN.presse]:[0,1,2,3,4,5].filter(i=>!f.e[i]).map(PLAN.atelier),
      note=c=>{const k=PLAN.C[c].k;if(C)return k==='P'?100:-PLAN.loin(c,PLAN.presse);return(k[0]==='A'&&!f.e[k[1]]?50:k==='T'?40:k==='M'?6:k==='?'||k==='P'?4:0)-Math.min(...but.map(b=>PLAN.loin(c,b)))};
    return shuffle(Object.keys(g.R)).sort((a,b)=>note(b)-note(a))[0]},
  bot(h,b){const g=h.g,f=g.P[b.id]||this.fiche(h,b.id);
    if(g.ph==='question')return{t:'rep',v:Math.random()<[.72,.58,.42][g.mode==='midi'?0:g.mode==='minuit'?2:g.niv]?g.bon:ri(4)};
    if(g.ph==='lancer')return{t:'des'};if(g.ph==='chemin')return{t:'case',v:this.idee(h)};
    if(g.ph==='theme'||g.ph==='tram')return{t:'fam',v:this.manque(g,f)[0]??ri(6)};
    if(g.ph==='cadran')return{t:'heure',v:Math.random()<.5?'midi':'minuit'}},

  view(h,pid){const g=h.g,o={i:g.i,encore:true,nq:g.n,s:g.s,P:g.P,but:g.but,mode:g.mode,fin:g.fin&&{k:g.fin.k,ok:g.fin.ok}};
    if(g.ph==='fin'){o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0]));o.w=g.w;return o}
    if(['des','chemin'].includes(g.ph))o.d=g.d;if(g.ph==='chemin')o.R=Object.keys(g.R);
    if(g.ph==='marche'||g.ph==='trajet')Object.assign(o,{de:g.de,ch:g.ch});
    if(g.ph==='affiche')o.w=g.w;
    if(g.ph==='question'||g.ph==='reveal'){const m=g.rep[pid];Object.assign(o,{f:g.f,th:g.th,q:g.q,r:g.r,ma:m?m.v:null,ok:Object.keys(g.rep)})}
    if(g.ph==='reveal')Object.assign(o,{ok:[],bon:g.bon,e:g.e,gain:g.gain,bilan:g.bilan,rep:Object.fromEntries(Object.entries(g.rep).map(([k,r])=>[k,r.v]))});
    return o},

  /* ====== Les écrans ====== */
  /* la 3D se charge pendant le générique, puis suit la partie après chaque affichage */
  avant:()=>{if(P3D.dispo&&(!S.view.tele||S.view.ecran))P3D.charger().catch(()=>{})},
  apres:v=>QUARTIER.suivre(v),
  lit:(v,g)=>g.ph==='question'?g.q:'',
  dit(v,g){if(g.ph==='chemin')return g.i%3===1?'hc_chemin':'';if(g.ph==='cadran')return 'hc_cadran';if(g.ph==='trajet')return 'hc_tram';if(g.ph==='presse')return 'hc_presse';if(g.ph==='affiche')return 'hc_affiche';if(g.ph==='lancer')return g.i===1?'hc_lancer':'';
    if(g.ph!=='reveal')return '';const B=g.bilan,s=B[g.s]||{e:[]},n=Object.keys(g.gain).length;
    if(g.mode==='finale')return g.fin.ok>=2?'':g.rep[g.s]===g.bon?'hc_finaleoui':'hc_finalenon';
    return s.e.length?'hc_encre':Object.values(B).some(b=>b.pot)?'hc_pot':!n?'personne':n===v.players.filter(p=>p.on).length&&n>1?'tous':n===1?'un':'partage'},
  bravo(v,n){const b=v.g.bilan[v.moi]||{g:0,e:[]};return b.pot?`Pot plein : encre ${FAMILLES[b.e[b.e.length-1]].n} !`:b.e.length?`Encre ${FAMILLES[b.e[0]].n} gagnée !`:b.g>0?`${pl(b.g,'goutte')} de plus !`:b.g<0?`${pl(-b.g,'goutte')} de moins.`:n>0?'Bonne réponse !':v.g.ma==null?'Trop tard !':'Pas cette fois.'},

  picto:(i,cl='')=>`<svg class="pic ${cl}" viewBox="0 0 100 100" style="--c:${FAMILLES[i].c};--t:${FAMILLES[i].t}" aria-hidden="true"><rect width="100" height="100" fill="var(--c)"/><g fill="var(--t)" transform="translate(16 16) scale(.68)">${PICTOS[i]}</g></svg>`,
  /* les joueurs : leurs encres, et leur pot de gouttes */
  gens(v,o={}){const g=v.g,L=v.players.filter(p=>g.P[p.id]&&(p.on||p.partie));
    return `<ul class="hcg ${L.length>5?'serre':''}" id="pup" data-bord="auto">${L.map(p=>{const f=g.P[p.id],n=this.nb(f),b=g.ph==='reveal'&&g.bilan[p.id];
      return `<li class="${p.id===g.s?'la':''} ${p.on?'':'off'} ${o.ok&&o.ok.includes(p.id)?'ok':''}">${pav(p,46)}<div><b>${esc(p.name)}</b><span class="encres" role="img" aria-label="${n} encre${n>1?'s':''} sur ${g.but}, ${pl(f.g,'goutte')}">${FAMILLES.map((x,i)=>`<i class="${f.e[i]?'a':''} ${b&&b.e.includes(i)?'neuve':''}" style="--c:${x.c}"></i>`).join('')}</span></div>${n>=g.but?'<em>À la presse !</em>':`<span class="pot" aria-hidden="true">${Array.from({length:POT},(_,i)=>`<i class="${i<f.g?'a':''}"></i>`).join('')}</span>`}</li>`}).join('')}</ul>`},
  /* une réponse arrive : on ne touche qu'aux joueurs, la 3D et la question ne bougent pas */
  sig:v=>[v.g.ma,v.host,v.chef,SFX.on,SFX.voix,MUSIC.on,P3D.dispo].join('|'),
  maj(v){if(v.g.ph==='fin'||U.hc!==this.sig(v))return false;const p=$('#pup');if(p)p.outerHTML=this.gens(v,{ok:v.g.ok});QUARTIER.suivre(v);return true},

  /* le quartier vu de haut, pour choisir sa case sur la manette, et partout quand la 3D n'est pas possible */
  plan(v,actif){const g=v.g,k=c=>{const x=PLAN.C[c],t=x.k,f=t[0]==='A'?+t[1]:/\d/.test(t)?+t:null,R=g.R&&g.R.includes(c),n=t[0]==='A'||t==='P'?46:38,X=x.c*50+25,Y=x.r*50+25;
      return `<g ${R&&actif?`data-a="hccase" data-v="${c}" class="va"`:R?'class="va"':''} transform="translate(${X} ${Y})">${R?'<rect x="-27" y="-27" width="54" height="54" fill="#1c1b22"/>':''}<rect x="${-n/2}" y="${-n/2}" width="${n}" height="${n}" fill="${f!=null?FAMILLES[f].c:{'?':'#fffaf0',M:'#f3b32a',T:'#5c93c4',P:'#1c1b22'}[t]}" ${t[0]==='A'?'stroke="#fffaf0" stroke-width="4"':''}/>${f!=null?`<g transform="translate(-12 -12) scale(.24)" fill="${FAMILLES[f].t}">${PICTOS[f]}</g>`:`<text y="8" text-anchor="middle" font-weight="800" font-size="22" fill="${t==='P'?'#f3b32a':'#1c1b22'}">${{'?':'★',M:'☾',T:'T',P:'P'}[t]}</text>`}</g>`};
    const C={};for(const p of v.players)if(g.P[p.id]&&(p.on||p.partie))(C[g.P[p.id].c]=C[g.P[p.id].c]||[]).push(p);
    return `<svg class="plan" viewBox="-4 -4 458 358" role="img" aria-label="Plan du quartier"><g fill="none" stroke="#cdbd9b" stroke-width="44"><path d="M25 25H425V325H25ZM25 175H425M175 25V175M275 175V325"/></g>${PLAN.L.map(k).join('')}${Object.entries(C).map(([c,L])=>L.map((p,i)=>`<g pointer-events="none" transform="translate(${PLAN.C[c].c*50+25+(i-(L.length-1)/2)*13} ${PLAN.C[c].r*50+6})"><circle r="15" fill="${encre(p).p}" stroke="#fffaf0" stroke-width="3"/><svg x="-13" y="-13" width="26" height="26" viewBox="-22 -58 290 290">${dessin(p,1)}</svg></g>`).join('')).join('')}</svg>`},
  scene(v){return v.tele&&!v.ecran?'':`<div class="p3d">${P3D.dispo?'':this.plan(v,v.g.ph==='chemin'&&v.g.s===v.moi)}</div>`},

  /* ce que l'on peut faire, selon le moment */
  noms:{'?':'Thème au choix',M:'Midi ou Minuit',T:'Le tramway',P:'La presse'},
  action(v){const g=v.g,moi=g.s===v.moi,P=jp(g.s),qui=esc(P.name),f=g.P[g.s],fini=this.complet(g,f);
    if(g.ph==='lancer')return moi?`<h1>À toi de jouer</h1><p>${fini?'Tu as toutes tes encres. File à la presse !':g.i<=v.players.length?'Lance les deux dés, puis choisis celui que tu utilises.':`Il te manque ${pl(g.but-this.nb(f),'encre')}.`}</p><button class="btn grand" data-a="hclance">Lancer les dés</button>`:`<h1>Au tour ${de(qui)}</h1><p>${fini?'Toutes ses encres sont prêtes : attention à la presse !':v.ecran?'Tout le monde répondra à la question.':'Prépare-toi, tu répondras aussi à la question.'}</p>`;
    if(g.ph==='des')return `<h1>Les dés roulent…</h1>`;
    if(g.ph==='chemin'){const R=g.R.map(c=>{const t=PLAN.C[c].k,a=t[0]==='A',i=a?+t[1]:/\d/.test(t)?+t:null;return{c,a,i,o:a&&!f.e[i]?0:t==='P'&&fini?-1:t==='T'?1:a?3:i==null?2:4}}).sort((a,b)=>a.o-b.o);
      return `<h1>${moi?`${g.d[0]===g.d[1]?`Avance de ${g.d[0]}`:`Avance de ${g.d[0]} ou de ${g.d[1]}`}`:`${qui} choisit sa rue`}</h1>${moi?`<p>${P3D.dispo&&!v.tele?'Touche une case du plateau, ou choisis ici.':'Choisis où aller.'}</p><div class="hcr">${R.map(x=>`<button data-a="hccase" data-v="${x.c}" class="${x.o<1?'mieux':''}">${x.i!=null?this.picto(x.i):`<span class="pic s">${{'?':'★',M:'☾',T:'T',P:'P'}[PLAN.C[x.c].k]}</span>`}<span>${x.a?`Atelier ${FAMILLES[x.i].n}`:x.i!=null?FAMILLES[x.i].n:this.noms[PLAN.C[x.c].k]}</span></button>`).join('')}</div>`:`<p>${g.d[0]===g.d[1]?`Les deux dés donnent ${g.d[0]}.`:`Avance de ${g.d[0]} ou de ${g.d[1]}.`}</p>`}`}
    if(g.ph==='theme'||g.ph==='tram'){const T=g.ph==='tram';return `<h1>${moi?(T?'Où te dépose le tramway ?':'Choisis ton thème'):T?`${qui} monte dans le tramway`:`${qui} choisit le thème`}</h1>${moi?`<div class="hcr fam">${FAMILLES.map((x,i)=>`<button data-a="hcfam" data-v="${i}" class="${T&&!f.e[i]?'mieux':''}">${this.picto(i)}<span>${x.n}<small>${x.d}</small></span></button>`).join('')}</div>`:`<p>${T?'Direct jusqu’à l’atelier de son choix.':'Tout le monde répondra.'}</p>`}`}
    if(g.ph==='cadran')return `<h1>Midi ou Minuit ?</h1>${moi?`<div class="hcd"><button data-a="hcheure" data-v="midi">${visage('M')}<span><b>Midi</b>Question facile, 2 gouttes</span></button><button data-a="hcheure" data-v="minuit">${visage('N')}<span><b>Minuit</b>Question corsée, 4 gouttes. Une erreur en coûte 2.</span></button></div>`:`<p>${qui} choisit : facile en plein jour, ou corsé en pleine nuit.</p>`}`;
    if(g.ph==='trajet')return `<h1>En voiture !</h1>`;
    if(g.ph==='presse')return `<h1>${moi?'Tu passes sous presse':`${qui} passe sous presse`}</h1><p>Deux bonnes réponses sur trois, et l’affiche s’imprime.</p>${hote('next','C’est parti')}`;
    if(g.ph==='affiche')return `<h1>${moi?'Ton affiche est imprimée !':`L’affiche ${de(qui)} est imprimée !`}</h1>${hote('next','Voir les résultats')}`;
    return ''},

  render(v){const g=v.g;U.hc=this.sig(v);
    if(g.ph==='fin')return finPartie(v,`<section class="pan hcx"><h3>${v.players.length>1?'Les affiches de la soirée':'Ton affiche'}</h3><div>${v.players.filter(p=>g.P[p.id]).sort((a,b)=>g.scores[b.id]-g.scores[a.id]).map(p=>affichette(p,g.P[p.id].e)).join('')}</div></section>`);
    const tour=`<b>Tour ${g.i}</b>`;
    if(g.ph!=='question'&&g.ph!=='reveal'){const c=this.action(v),man=v.tele&&!v.ecran;
      return `<div class="hc ${v.g.s===v.moi?'moi':''} ${P3D.dispo?'':'plat'}">${this.scene(v)}<div class="hct">${['lancer','chemin','theme','tram','cadran'].includes(g.ph)?chrono(v):''}${man?'':tour}</div>${man?(g.ph==='chemin'?this.plan(v,true):''):this.gens(v)}${c&&(g.ph!=='marche')?`<div class="hcc ph-${g.ph}" data-bord="b">${c}</div>`:''}</div>`}
    /* la question, puis la réponse */
    const F=FAMILLES[g.f],rv=g.ph==='reveal',moi=g.s===v.moi,qui=esc(jp(g.s).name),t=PLAN.C[g.P[g.s].c].k,at=t[0]==='A'&&!g.mode,B=rv&&g.bilan[v.moi],
      enjeu=g.mode==='finale'?`Presse, question ${rv?g.fin.k:g.fin.k+1} : ${g.fin.ok?'encore une bonne réponse, et l’affiche s’imprime':'il faut deux bonnes réponses sur trois'}.`:g.mode==='minuit'?`Minuit : 4 gouttes pour ${moi?'toi':qui}, ou 2 de perdues.`:g.mode==='midi'?`Midi : 2 gouttes pour ${moi?'toi':qui}.`:at&&(rv?(g.bilan[g.s]||{e:[]}).e.includes(g.f):!g.P[g.s].e[g.f])?`Atelier : l’encre ${F.n} est en jeu pour ${moi?'toi':qui}.`:`2 gouttes pour ${moi?'toi':qui}.`;
    let c=`<p class="hcf" style="--c:${F.c};--t:${F.t}">${this.picto(g.f)}<span><b>${F.n}</b>${THEMES_QZ[g.th]}</span></p><h1 class="q ${g.q.length>62?'long':''}">${esc(insec(g.q))}</h1>`;
    if(!rv)c+=`<p class="aide">${v.ecran?enjeu:g.ma!=null?'Réponse verrouillée. On attend les autres.':moi?enjeu:`${enjeu} Une goutte pour toi si tu trouves.`}</p>`;
    c+=reponses(g.r.map((x,i)=>({t:x,qui:rv?v.players.filter(p=>g.rep[p.id]===i):null})),{ma:g.ma,bon:rv?g.bon:null,fige:g.ma!=null});
    if(rv){const s=g.bilan[g.s]||{g:0,e:[]},ok=g.rep[g.s]===g.bon,N=v.players.filter(p=>g.bilan[p.id]&&(g.bilan[p.id].g||g.bilan[p.id].e.length)),
        /* ce qui arrive à celui qui joue, dit à tout le monde */
        fait=g.mode==='finale'?(g.fin.ok>=2?`Deux bonnes réponses : ${moi?'ton affiche':`l’affiche ${de(qui)}`} s’imprime !`:g.fin.k-g.fin.ok>=2?`La presse se bloque. ${moi?'Tu retenteras':`${qui} retentera`} au prochain tour.`:ok?'Une de bonne !':'Raté, mais rien n’est perdu.'):s.e.length?`${moi?'Tu gagnes':`${qui} gagne`} l’encre ${FAMILLES[s.e[0]].n} !`:!ok?`${moi?(g.ma==null?'Trop tard':'Raté'):`${qui} n’a pas trouvé`}.`:`${moi?'Bien joué':`Bien joué, ${qui}`} !`;
      c+=`${g.e?`<p class="explique"><b>${esc(insec((g.r[g.bon]+'.').replace(/([.!?])\.$/,'$1')))}</b> ${esc(insec(g.e))}</p>`:''}${N.length?`<ul class="hcb">${N.map(p=>{const b=g.bilan[p.id];return `<li>${pav(p,34)}${b.e.map(i=>this.picto(i)).join('')}<span>${b.pot?'pot plein !':b.e.length?'une encre':`${b.g>0?'+':'−'}${pl(Math.abs(b.g),'goutte')}`}</span></li>`}).join('')}</ul>`:''}<div class="bilan"><p class="verdict">${fait}${!moi&&!v.ecran&&B&&B.pot?` Et ton pot plein te donne l’encre ${FAMILLES[B.e[0]].n} !`:''}</p>${hote('next','Continuer')}</div>`}
    return `<div class="plateau hcq ${rv?'rv':''}"><div class="cote"><div class="fixe">${this.scene(v)}${eclipse(g)}${this.gens(v,{ok:g.ok})}</div></div><div class="avance">${chrono(v)}${tour}</div><div class="jeuz">${c}${v.ecran?TV.compte(v):''}</div></div>`},

  /* la manette */
  main(v,T){const g=v.g,moi=g.s===v.moi;
    if(g.ph==='question')return g.ma!=null?T.envoye(v,g.r[g.ma],g.ma):'';
    if(moi&&['lancer','chemin','theme','tram','cadran'].includes(g.ph))return '';
    const X={lancer:['Prépare-toi',`Au tour ${de(esc(jp(g.s).name))}. Tu répondras aussi.`],des:['Les dés roulent','Regarde la télé.'],affiche:[g.w===v.moi?'Ton affiche est imprimée !':'L’affiche est imprimée !','Regarde la télé.'],presse:[moi?'Tu passes sous presse':'La presse tourne','Il faut deux bonnes réponses sur trois.']}[g.ph]||['Regarde la télé',moi?'Ton pion est en route.':`${esc(jp(g.s).name)} joue.`];
    return T.attente(v,X[0],X[1],g.ph==='presse'?hote('next','C’est parti'):g.ph==='affiche'?hote('next','Voir les résultats'):'')}
};
Object.assign(ACTIONS,{hclance:()=>{SFX.jouer('valide');envoyer({t:'des'})},hccase:v=>{SFX.jouer('valide');envoyer({t:'case',v})},hcfam:v=>{SFX.jouer('valide');envoyer({t:'fam',v})},hcheure:v=>{SFX.jouer('valide');envoyer({t:'heure',v})}});

/* l'affiche d'un joueur : chaque encre gagnée imprime une couche de plus. nue : sans le nom, pour l'image que la 3D complète elle-même */
function affichette(p,e,nue){
  const c=i=>FAMILLES[i].c,vide='fill="none" stroke="#cdbd9b" stroke-width="2.5" stroke-dasharray="3 7"',L=(i,d)=>d(e[i]?`fill="${c(i)}"`:vide),n=e.filter(x=>x).length,
    rayons=Array.from({length:16},(_,i)=>`<path d="M138-2L150-38 162-2Z" transform="rotate(${i*22.5} 150 146)"/>`).join('');
  return `<svg class="affichette" viewBox="0 0 300 400" ${nue?'':`role="img" aria-label="L’affiche de ${esc(p.name)}"`}><rect width="300" height="400" fill="#fffaf0"/>
  ${L(2,f=>`<rect ${e[2]?'':'x="3" y="3"'} width="${e[2]?300:294}" height="${e[2]?400:394}" ${f}/>`)}${L(4,f=>`<g ${f}>${rayons}</g>`)}${L(0,f=>`<circle cx="150" cy="146" r="122" ${f}/>`)}${L(5,f=>`<circle cx="236" cy="70" r="50" ${f}/>`)}
  ${L(1,f=>`<path d="M-4 404V262Q52 214 112 262T226 246T304 238V404Z" ${f}/>`)}${L(3,f=>`<path d="M0 0H34Q22 26 34 52T34 104 34 156 34 208 34 260 34 312H0ZM300 0H266Q278 26 266 52T266 104 266 156 266 208 266 260 266 312H300Z" ${f}/>`)}
  <svg x="26" y="62" width="244" height="330" viewBox="-24 -62 296 400" preserveAspectRatio="xMidYMin slice" ${n?'':'style="filter:grayscale(1);opacity:.35"'}>${dessin(p,1)}</svg>
  <rect y="326" width="300" height="74" fill="#1c1b22"/>${nue?'':`<text x="150" y="376" text-anchor="middle" font-family="Anybody,Arial Black,sans-serif" font-weight="900" font-size="${Math.min(44,Math.round(420/Math.max(6,p.name.length)))}" fill="#f2e6cd">${esc(p.name)}</text>`}</svg>`}
