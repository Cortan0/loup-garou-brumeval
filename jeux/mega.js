/* ====== Le méga quiz ====== plusieurs jeux en un, manche après manche, et une finale seul contre tous.
   Les manches « quiz » et « blind » sont les vrais jeux du même nom : JEUX.quiz et JEUX.blindtest tiennent alors h.g, et l'écran
   affiché est le leur (vue() de salon.js envoie leur nom). À leur fin, finJeu() rend la main ici. Les autres manches sont dans ce fichier.
   H.M garde ce qui dure toute la partie : L les manches, k la manche en cours, sous le jeu qui a la main, bilan les points par manche. */
const MANCHES={
  quiz:{n:'Le grand quiz',d:'Quatre réponses, vrai ou faux, au plus près. Les rapides marquent plus.'},
  genre:{n:'Choisis ton thème',d:'À tour de rôle, l’un de vous choisit le thème. Tout le monde répond, et ses points à lui comptent double.'},
  blind:{n:'Blind test',d:'Vous votez pour un genre de musique, puis il faut reconnaître les morceaux.'},
  rapide:{n:'Le plus rapide',d:'200 points au premier qui trouve, 120 au deuxième, 60 aux autres. Une erreur coûte 50 points.'},
  mise:{n:'La mise',d:'Tu vois le thème, tu mises tes points. Bonne réponse : tu les gagnes. Sinon, tu les perds.'},
  seul:{n:'Seul contre tous',d:''}
};
const THEMES_QZ={geo:'Géographie',monde:'Pays et traditions',histoire:'Histoire',espace:'Espace',arts:'Arts',musique:'Musique',livres:'Livres',animaux:'Animaux',sciences:'Sciences',corps:'Corps humain',cuisine:'Cuisine',cinema:'Cinéma et séries',dessins:'BD et dessins animés',sport:'Sport',jeux:'Jeux',langue:'Langue française',mythes:'Mythes et légendes',quotidien:'Vie quotidienne',inventions:'Inventions',nature:'Nature'};
/* les questions éclair de la manche de rapidité, fabriquées à la volée : jamais deux fois les mêmes */
const ECLAIRS=(()=>{
  const INTRUS=Object.entries({
    'un fruit':'pomme poire cerise fraise banane ananas mangue abricot framboise melon','un légume':'carotte poireau navet épinard brocoli radis endive artichaut betterave chou-fleur',
    'un oiseau':'moineau aigle pélican mésange corbeau cigogne hibou perroquet autruche pingouin','un poisson':'saumon thon truite sardine hareng cabillaud brochet anchois maquereau turbot',
    'un instrument de musique':'violon trompette piano clarinette harpe accordéon guitare hautbois tambour flûte','un métier':'boulanger plombier infirmier notaire facteur menuisier dentiste pompier libraire coiffeur',
    'un pays':'Portugal Kenya Pérou Norvège Vietnam Canada Maroc Pologne Chili Japon','une capitale':'Paris Lisbonne Oslo Varsovie Tokyo Ottawa Nairobi Berlin Madrid Athènes',
    'un sport':'judo tennis escrime natation rugby handball aviron volley cyclisme escalade','un arbre':'chêne hêtre sapin bouleau platane érable frêne peuplier saule cèdre',
    'un outil':'marteau tournevis scie tenaille perceuse rabot burin clé pince ponceuse','un vêtement':'chemise pantalon manteau jupe pull écharpe chaussette gilet robe blouson',
    'un insecte':'fourmi abeille coccinelle libellule moustique cigale criquet guêpe scarabée papillon','un meuble':'armoire commode canapé étagère fauteuil buffet tabouret lit bureau table'
  }).map(([n,l])=>[n,l.split(' ')]);
  const MOTS='maison jardin soleil fenêtre bouteille chaussure montagne voiture valise fromage chapeau lumière cuisine papier rivière tortue girafe crayon miroir plafond balcon tapis moteur village piscine casserole dentelle orange poubelle cravate'.split(' ');
  const maj=s=>s[0].toUpperCase()+s.slice(1),q=(t,bon,faux)=>{const r=shuffle([bon,...faux].map(String));return{q:t,r,bon:r.indexOf(String(bon)),gen:1}};
  /* trois mauvais nombres proches, tous différents */
  const pres=(n,E)=>shuffle([...new Set(E.map(d=>n+d))].filter(x=>x!==n&&x>0)).slice(0,3);
  const F=[
    ()=>{const a=3+ri(7),b=4+ri(9);return q(`Combien font ${a} × ${b} ?`,a*b,pres(a*b,[a,-a,b,-b,2,-2,10]))},
    ()=>{const a=17+ri(60),b=15+ri(60);return q(`Combien font ${a} + ${b} ?`,a+b,pres(a+b,[10,-10,1,-1,2,-2]))},
    ()=>{const b=13+ri(35),a=b+12+ri(45);return q(`Combien font ${a} − ${b} ?`,a-b,pres(a-b,[10,-10,1,-1,2,-2]))},
    ()=>{const L=shuffle(INTRUS.slice());const[n,A]=L[0],x=rnd(L[1][1]);return q(`Lequel n’est pas ${n} ?`,maj(x),shuffle(A.slice()).slice(0,3).map(maj))},
    ()=>{const d=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,4),S=new Set();while(S.size<4)S.add(+shuffle(d.slice()).join(''));const N=[...S],g=ri(2),x=Math[g?'max':'min'](...N);return q(`Quel est le plus ${g?'grand':'petit'} nombre ?`,x,N.filter(y=>y!==x))},
    ()=>{const p=2+ri(8),d=1+ri(20),n=d+4*p;return ri(2)?q(`${[0,1,2,3].map(i=>d+i*p).join(', ')}… et après ?`,n,pres(n,[1,-1,p,2,-2])):(s=>q(`${[1,2,4,8].map(k=>s*k).join(', ')}… et après ?`,s*16,[s*12,s*10,s*18]))(2+ri(5))},
    ()=>{const L=shuffle(MOTS.slice()).slice(0,4);return q(`Lis à l’envers : ${[...L[0]].reverse().join('').toUpperCase()}`,maj(L[0]),L.slice(1).map(maj))}
  ];
  return n=>{const T=shuffle(F.slice());return Array.from({length:n},(_,i)=>T[i%T.length]())}
})();
const MISES=[50,100,200,300];
JEUX.mega={n:'Le méga quiz',qui:'Dès 2 joueurs · 15 à 30 min',min:2,tous:['question','choix','vote','mise'],
  d:'Quiz, blind test, rapidité, mises : tout s’enchaîne. Et le meilleur finit seul contre tous.',
  regles:'Plusieurs manches à la suite : grand quiz, thèmes au choix, blind test, rapidité et mises. Les points s’additionnent, et en finale, celui qui en a le plus affronte tous les autres.',
  opts:{format:'complet',musique:'oui',son:'tous'},
  champs:(o,h)=>champ('format','Durée',o.format,[['court','Court, 5 manches, 15 min'],['complet','Complet, 6 manches, 25 min']],h)+champ('musique','Blind test',o.musique,[['oui','Avec'],['non','Sans musique']],h)+(o.musique==='non'||S.view.tele?'':champ('son','Le son sort',o.son,[['tous','Sur tous les écrans'],['hote','Seulement chez l’hôte']],h)),
  start(h,o){const c=o.format==='court';
    h.M={L:['quiz','genre','blind','rapide',...c?[]:['mise'],'seul'].filter(t=>t!=='blind'||o.musique!=='non'),k:-1,sous:null,court:c,son:o.son,bilan:[],choisi:{}};this.manche(h)},
  /* le jeu qui a la main en ce moment, s'il y en a un, et ce que chaque écran doit savoir de la manche */
  sous:h=>h.M&&h.M.sous&&JEUX[h.M.sous],
  vue(h){const M=h.M;return{jeu:M.sous||'mega',encore:M.k<M.L.length-1,mega:{k:M.k+1,n:M.L.length,t:M.L[M.k],th:M.sous==='blindtest'?TITRES[M.theme].n:M.sous?'':h.g.th||''}}},
  /* ferme une manche et annonce la suivante */
  manche(h){const M=h.M,g=h.g,etat=()=>Object.fromEntries(h.players.map(p=>[p.id,p.partie||0]));
    if(M.k>=0){const m={t:M.L[M.k],avant:M.avant,muet:M.sous==='blindtest'&&!!g.erreur};if(!m.muet)M.bilan.push({t:m.t,G:Object.fromEntries(h.players.map(p=>[p.id,(p.partie||0)-(M.avant[p.id]||0)]))});M.prec=m}
    M.sous=null;M.avant=etat();M.k++;if(M.L[M.k]==='seul'&&joueurs(h).length<2)M.k++;
    h.g={t:M.L[M.k],i:0};if(M.k>=M.L.length){M.k=M.L.length-1;return phase('fin')}
    if(h.g.t==='seul')this.champion(h);
    if(M.k)phase('etape',9000);else phase('annonce',8000)},
  /* le meilleur du moment ; plus il a d'avance, plus une erreur lui coûte */
  champion(h){const g=h.g,L=joueurs(h).sort((a,b)=>(b.partie||0)-(a.partie||0));if(!L.length)return;g.champ=L[0].id;
    g.enjeu=Math.max(200,Math.min(600,Math.round(((L[0].partie||0)-(L[1]&&L[1].partie||0))/125)*50))},
  ouvre(h){const M=h.M,g=h.g,c=M.court;
    if(g.t==='quiz'){M.sous='quiz';return JEUX.quiz.start(h,{n:c?4:7,niveau:'mix',manche:1})}
    if(g.t==='blind'){g.C=VUS.trier('mega-genres',Object.keys(TITRES)).slice(0,4);g.rep={};return phase('vote',15000)}
    g.n={genre:c?3:Math.max(4,Math.min(6,joueurs(h).length)),rapide:c?4:6,mise:3,seul:c?4:5}[g.t];
    if(g.t==='rapide')g.E=ECLAIRS(g.n);
    this.tour(h)},
  /* une question à quatre réponses, dans un thème ou n'importe où, d'abord parmi les jamais vues */
  tirer(th,max=999){const T=th||rnd(Object.keys(THEMES_QZ)),l=VUS.trier('choix',QZ_THEMES[T].split('\n').map(x=>x.split('|')).filter(x=>x[0].length<max),x=>x[0])[0],r=shuffle(l.slice(1,5));return{q:l[0],r,bon:r.indexOf(l[1]),e:l[5],th:T}},
  tour(h){const g=h.g,M=h.M;if(g.i>=g.n)return this.manche(h);g.i++;g.rep={};g.gain={};g.th='';
    if(g.t==='genre'){
      /* chacun son tour, en commençant par le dernier au classement */
      const c=M.choisi,L=joueurs(h).sort((a,b)=>(c[a.id]||0)-(c[b.id]||0)||(a.partie||0)-(b.partie||0));g.ch=L[0]&&L[0].id;c[g.ch]=(c[g.ch]||0)+1;
      g.pris=g.pris||[];g.C=shuffle(Object.keys(THEMES_QZ).filter(k=>!g.pris.includes(k))).slice(0,4);g.pris.push(...g.C);return phase('choix',15000)}
    g.q=g.t==='rapide'?(g.i%2?g.E[g.i-1]:this.tirer('',62)):this.tirer();
    if(g.t==='rapide')return phase('marques',3000);
    g.th=THEMES_QZ[g.q.th];
    if(g.t==='mise'){g.mises={};return phase('mise',14000)}
    if(!hj(g.champ)||!online(g.champ))this.champion(h);
    this.poser(h)},
  poser(h){const g=h.g;g.rep={};phase('question',g.t==='rapide'?(g.q.gen?12000:15000):22000)},
  next(h){const d=this.sous(h);if(d)return d.next(h);const g=h.g;
    if(g.ph==='etape')phase('annonce',g.t==='seul'?10000:7500);
    else if(g.ph==='annonce')this.ouvre(h);
    else if(g.ph==='choix'){const r=g.rep[g.ch];g.q=this.tirer(g.C[r?r.v:ri(4)]);g.th=THEMES_QZ[g.q.th];this.poser(h)}
    else if(g.ph==='vote'){const n=[0,0,0,0];Object.values(g.rep).forEach(r=>n[r.v]++);const m=Math.max(...n),M=h.M;M.theme=g.C[rnd([0,1,2,3].filter(i=>n[i]===m))];M.sous='blindtest';JEUX.blindtest.start(h,{theme:M.theme,n:M.court?4:6,mode:'choix',son:M.son})}
    else if(g.ph==='mise'){joueurs(h).forEach(p=>g.mises[p.id]=MISES[g.rep[p.id]?g.rep[p.id].v:0]);this.poser(h)}
    else if(g.ph==='marques')this.poser(h);
    else if(g.ph==='question')this.corrige(h);
    else if(g.ph==='reveal')this.tour(h)},
  corrige(h){const g=h.g,R=Object.entries(g.rep),bon=R.filter(([,r])=>r.v===g.q.bon).sort((a,b)=>a[1].ms-b[1].ms),J=joueurs(h).map(p=>p.id),
      /* on ne descend jamais sous zéro ; rend ce qui a vraiment été donné ou pris */
      donner=(id,n)=>{const p=hj(id);if(!p)return 0;n=Math.max(n,-(p.partie||0));if(n){points(p,n);g.gain[id]=n}return n},vite=r=>Math.max(0,Math.round((1-r.ms/g.dur)*10)*10);
    g.ordre=bon.map(([id,r])=>[id,r.ms]);
    if(g.t==='genre')bon.forEach(([id,r])=>donner(id,(100+vite(r))*(id===g.ch?2:1)));
    else if(g.t==='rapide'){bon.forEach(([id],i)=>donner(id,[200,120][i]||60));R.forEach(([id,r])=>{if(r.v!==g.q.bon)donner(id,-50)})}
    else if(g.t==='mise')J.forEach(id=>donner(id,(g.rep[id]&&g.rep[id].v===g.q.bon?1:-1)*(g.mises[id]||0)));
    else{const c=g.champ,B=bon.map(x=>x[0]),A=B.filter(id=>id!==c);
      if(B.includes(c)){donner(c,100);A.forEach(id=>donner(id,50))}
      else if(A.length){const pris=-donner(c,-g.enjeu);A.forEach(id=>donner(id,Math.max(50,Math.ceil(pris/A.length/10)*10)))}}
    phase('reveal',g.q.gen?8000:14000)},
  pret(h,id){const d=this.sous(h);if(d)return d.pret(h,id);const g=h.g;return !this.tous.includes(g.ph)||g.ph==='choix'&&id!==g.ch||!!g.rep[id]},
  act(h,p,a){const d=this.sous(h);if(d)return d.act(h,p,a);const g=h.g,v=Number(a.v);
    if(a.t!=='rep'||this.pret(h,p.id)||![0,1,2,3].includes(v))return false;
    /* le temps mesuré sur l'écran du joueur, pour que l'hôte ne soit pas avantagé par le réseau, dans une limite raisonnable */
    const e=g.dur-(g.end-Date.now()),m=Number(a.ms);
    g.rep[p.id]={v,ms:Math.round(isBot(p.id)?g.dur*(.25+Math.random()*.55):Math.max(150,Number.isFinite(m)?Math.max(e-1500,Math.min(e,m)):e))}},
  bot(h,b){const d=this.sous(h);if(d)return d.bot(h,b);const g=h.g;return{t:'rep',v:g.ph==='question'&&Math.random()<.45?g.q.bon:ri(4)}},
  vu:g=>g.ph==='vote'?[['mega-genres',...g.C]]:g.q&&!g.gen?[['choix',g.q]]:[],
  view(h,pid){const d=this.sous(h);if(d)return d.view(h,pid);const g=h.g,M=h.M,o={i:g.i,n:g.n,t:g.t,th:g.th};
    if(g.ph==='fin'){o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0]));
      /* le meilleur de chaque manche */
      o.rois=M.bilan.map(b=>{const m=Math.max(0,...Object.values(b.G));return{t:b.t,n:m,ids:Object.keys(b.G).filter(id=>m&&b.G[id]===m&&hj(id))}}).filter(r=>r.ids.length);return o}
    if(g.t==='seul'){o.champ=g.champ;o.enjeu=g.enjeu}
    if(g.ph==='etape')return Object.assign(o,{prec:M.prec.t,muet:M.prec.muet,avant:M.prec.avant});
    if(g.ph==='annonce'||g.ph==='marques')return o;
    const r=g.rep[pid];Object.assign(o,{ma:r?r.v:null,ok:Object.keys(g.rep)});if(g.t==='genre')o.ch=g.ch;
    if(g.ph==='choix'||g.ph==='vote'){o.C=g.C;return o}
    if(g.ph==='mise')return o;
    if(g.t==='mise')o.mise=g.mises[pid]||0;
    Object.assign(o,{q:g.q.q,r:g.q.r,gen:g.q.gen});
    if(g.ph==='reveal')Object.assign(o,{ok:[],bon:g.q.bon,e:g.q.e,gain:g.gain,ordre:g.ordre.slice(0,3),rep:Object.fromEntries(Object.entries(g.rep).map(([k,x])=>[k,x.v]))});
    return o},
  /* sur la télé, en finale, le verdict raconte le duel au lieu de nommer ceux qui marquent */
  get brut(){const g=S.view&&S.view.g;return !!g&&g.t==='seul'},
  titreAnnonce:g=>MANCHES[g.t].n,
  regleAnnonce:g=>{if(g.t!=='seul')return MANCHES[g.t].d;const c=esc(jp(g.champ).name);
    return `${c} mène la partie et affronte tous les autres. À chaque erreur, ${g.enjeu} de ses points sont en jeu, partagés entre ceux qui ont trouvé.`},
  main(v,T){const g=v.g,moi=v.moi;
    if(g.ph==='etape'){const p=jp(moi),r=1+v.players.filter(q=>q.partie>p.partie).length;return T.attente(v,`Tu es ${r===1?'1<sup>er</sup>':r+'<sup>e</sup>'}`,`${p.partie} points. Prochaine manche : ${MANCHES[g.t].n}.`,hote('next','Continuer'))}
    if(g.ph==='marques')return T.attente(v,'À vos marques','La question arrive ici dans un instant.');
    if(g.ph==='choix'&&(g.ch!==moi||g.ma!=null))return T.attente(v,`${g.ch===moi?'Bon choix':'Regarde la télé'}`,g.ch===moi?'La question arrive.':`${esc(jp(g.ch).name)} choisit le thème.`);
    if(g.ma==null)return '';
    if(g.ph==='vote')return T.envoye(v,TITRES[g.C[g.ma]].n,g.ma,'Ton vote');
    if(g.ph==='mise')return T.envoye(v,MISES[g.ma]+' points',g.ma,'Ta mise');
    return g.ph==='question'?T.envoye(v,g.r[g.ma],g.ma):''},
  bravo(v,n){const g=v.g,c=g.champ===v.moi;
    if(g.t==='seul')return c?(n>0?'Tu tiens bon !':n<0?'On te vole des points !':'Personne n’en profite.'):n>0?(g.gain[g.champ]<0?'Tu fais tomber la tête !':'Bien répondu !'):'Pas cette fois.';
    if(g.t==='rapide')return n>=200?'Le plus rapide !':n>0?'Bien vu !':n<0?'Trop vite !':g.ma==null?'Trop tard !':'Eh non…';
    if(g.t==='mise')return n>0?'Mise gagnée !':n<0?'Mise perdue.':'Rien à perdre !';
    return n>0?(g.ch===v.moi?'Ton thème, tes points !':'Bonne réponse !'):g.ma==null?'Trop tard !':'Pas cette fois.'},
  lit:(v,g)=>g.ph==='question'&&!g.gen&&g.t!=='rapide'?g.q:'',
  dit(v,g){if(g.ph!=='reveal')return{etape:g.t==='seul'?'metapefin':'metape',choix:'mtheme',vote:'mmusique',mise:'mmiser'}[g.ph]||'';
    const b=Object.values(g.gain).filter(n=>n>0).length,n=v.players.filter(p=>p.on).length;
    if(g.t==='seul')return g.gain[g.champ]<0?'mtombe':g.gain[g.champ]>0?'mtient':'personne';
    return !b?'personne':g.t==='rapide'?'mvite':b===n?'tous':b===1?'un':'partage'},
  render(v){const g=v.g,rv=g.ph==='reveal',P=jp(g.t==='genre'?g.ch:g.champ);
    if(g.ph==='fin')return finPartie(v,g.rois.length?`<section class="pan rois"><h3>Manche par manche</h3><ol class="suite">${g.rois.map(r=>`<li>${pav(jp(r.ids[0]),32)}<span><b>${MANCHES[r.t].n}</b> ${r.ids.length>3?`${r.ids.length} joueurs à égalité`:AMB.noms(r.ids)}</span><strong>+${r.n}</strong></li>`).join('')}</ol></section>`:'');
    if(g.ph==='etape')return this.etape(v);
    if(g.ph==='annonce'){const der=g.t==='seul';
      return `<div class="annonce mega ${der?'der':''}"><div><p>${der?'La finale':`Manche ${v.mega.k} sur ${v.mega.n}`}</p><h1>${this.titreAnnonce(g)}</h1>${der?`<div class="duel">${buste(P,`<b>${esc(P.name)}</b>`)}<strong>contre</strong><div>${v.players.filter(p=>p.on&&p.id!==P.id).slice(0,8).map(p=>pav(p,64)).join('')}</div></div>`:''}<p class="regle1">${this.regleAnnonce(g)}</p>${hote('next','On y va')}</div>${der?'':duo('large')}</div>`}
    const o={ok:g.ok||[],gain:g.gain,actif:g.t==='genre'?g.ch:g.champ,cl:'mg-'+g.t},nom=MANCHES[g.t].n;
    if(g.ph==='marques')return plateau(nom,`<h1 class="q">À vos marques…</h1><span class="chrono geant">${chronoTexte()}</span>`,o);
    if(g.ph==='choix'){const moi=g.ch===v.moi;return plateau(nom,`<h1 class="q">${moi?'Choisis le thème':`${esc(P.name)} choisit le thème`}</h1>${reponses(g.C.map(k=>({t:THEMES_QZ[k]})),{ma:g.ma,fige:!moi||g.ma!=null})}<p class="aide">${moi?'Tes points comptent double sur cette question.':'Tout le monde répondra.'}</p>`,o)}
    if(g.ph==='vote')return plateau(nom,`<h1 class="q">Quel genre de musique ?</h1>${reponses(g.C.map(k=>({t:TITRES[k].n})),{ma:g.ma,fige:g.ma!=null})}<p class="aide">${g.ma!=null?'C’est voté. On attend les autres.':'Le genre qui a le plus de voix l’emporte.'}</p>`,o);
    if(g.ph==='mise')return plateau(nom,`<h1 class="q"><small>Prochain thème</small>${esc(g.th)}</h1>${v.ecran?`<p class="phrase">Combien de points misez-vous ?</p>${duo('mg')}`:`${reponses(MISES.map(n=>({t:String(n),s:'points'})),{ma:g.ma,fige:g.ma!=null})}<p class="aide">${g.ma!=null?'Mise posée. On attend les autres.':`Tu as ${jp(v.moi).partie} points. On ne descend jamais sous zéro.`}</p>`}`,o);
    /* la question, puis la réponse */
    const n=rv&&g.gain[v.moi]||0,seul=g.t==='seul',c=esc(P.name),info=seul?(g.champ===v.moi?`Tu joues seul contre tous. ${g.enjeu} points en jeu.`:`${c} joue seul contre tous. ${g.enjeu} points en jeu.`):g.t==='mise'&&!v.ecran?`Tu as misé ${g.mise} points.`:g.t==='genre'?(g.ch===v.moi?'Ton thème : tes points comptent double.':`Thème choisi par ${c}.`):'';
    let h=`<h1 class="q ${g.q.length>70?'long':''}">${esc(insec(g.q))}</h1>`;
    if(info&&!rv)h+=`<p class="enjeu">${info}</p>`;
    h+=reponses(g.r.map((t,i)=>({t,qui:rv?v.players.filter(p=>g.rep[p.id]===i):null})),{ma:g.ma,bon:rv?g.bon:null,fige:g.ma!=null});
    if(!rv)return plateau(nom,h+`<p class="aide">${g.ma!=null?'Réponse verrouillée. On attend les autres.':'&nbsp;'}</p>`,o);
    if(g.t==='rapide'&&g.ordre.length)h+=`<ol class="arrivee">${g.ordre.map(([id,ms],i)=>`<li><i>${i+1}</i>${pav(jp(id),40)}<b>${esc(jp(id).name)}</b><span>${(ms/1000).toFixed(2).replace('.',',')} s</span></li>`).join('')}</ol>`;
    if(g.e)h+=`<p class="explique"><b>${esc(insec((g.r[g.bon]+'.').replace(/([.!?])\.$/,'$1')))}</b> ${esc(insec(g.e))}</p>`;
    const d=g.gain[g.champ]||0,duelT=d<0?`${c} perd ${-d} points, et les autres se les partagent !`:d>0?`${c} tient bon !`:'Personne n’a trouvé, rien ne bouge.';
    return plateau(nom,h+verdict(seul&&(v.ecran||g.champ!==v.moi)?duelT:this.bravo(v,n),n,hote('next',suivantT(g,'Question suivante'))),o)},
  /* le classement entre deux manches : les barres repartent des points d'avant */
  etape(v){const g=v.g,L=v.players.filter(p=>p.on||p.partie).sort((a,b)=>b.partie-a.partie),av=p=>g.avant[p.id]||0,m=Math.max(1,...L.map(p=>p.partie)),rg=(p,f)=>1+L.filter(q=>f(q)>f(p)).length;
    return plateau('Le classement',`<h1 class="q">${g.muet?'Pas de musique ce soir':g.t==='seul'?'Avant la finale':`Après ${v.mega.k-1>1?`${v.mega.k-1} manches`:'une manche'}`}</h1>${g.muet?'<p class="aide">Les extraits ne répondent pas, on passe à la suite.</p>':''}
      <ol class="rangs etape ${L.length>6?'serre':''}">${L.map(p=>{const r=rg(p,q=>q.partie),d=v.mega.k>2?rg(p,av)-r:0,gn=p.partie-av(p);return `<li style="--c:${encre(p).p};--l:${p.partie/m};--i:${r}"><strong>${r}</strong>${pav(p,58)}<div><b>${esc(p.name)}${d?` <em class="${d>0?'monte':'baisse'}">${d>0?'▲':'▼'} ${Math.abs(d)}</em>`:''}</b><i></i></div><span ${gn?`data-de="${av(p)}"`:''}>${p.partie}</span></li>`}).join('')}</ol>
      <div class="bilan"><p class="verdict">Prochaine manche : ${MANCHES[g.t].n}</p>${hote('next','Continuer')}</div>`,{cl:'mg-etape'})}
};
