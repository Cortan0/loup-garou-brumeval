/* ====== Le fin mot de l'affaire ====== une enquête à résoudre ensemble. Chacun reçoit ses propres indices, le tableau est commun.
   L'affaire vient de jeux/affaires.js : une nouvelle à chaque fois, avec une seule solution. Un indice ne part que vers la personne
   qui le tient, tant qu'il n'est pas épinglé au mur ; la solution ne part vers personne avant la révélation. */
const ENQ=(()=>{
  /* les dessins : pièces des lieux et pièces à conviction, dans un carré de 48 */
  const D={etoile:'M24 4L30 18 45 19 33 29 37 44 24 35 11 44 15 29 3 19 18 18Z',verre:'M6 8H42L27 27V38H35V43H13V38H21V27Z',rideau:'M4 5H44V12H4ZM6 14H21Q20 32 6 42ZM42 14H27Q28 32 42 42Z',balustre:'M3 10H45V17H3ZM3 37H45V43H3ZM8 19H14V35H8ZM21 19H27V35H21ZM34 19H40V35H34Z',cintre:'M21 13A5 5 0 1 1 27 17V20L46 34V40H2V34L21 20ZM24 25L12 34H36Z',ciseaux:'M10 4L25 22 38 4 42 8 29 27 34 32A8 8 0 1 1 30 36L25 31 20 36A8 8 0 1 1 16 32L21 27 6 8Z',
    malle:'M6 14H17V7H31V14H42V41H6ZM21 14H27V11H21ZM13 14V41H16V14ZM32 14V41H35V14Z',fauteuil:'M12 7H36V22H12ZM4 20H10V28H38V20H44V38H40V43H34V38H14V43H8V38H4Z',roue:'M20 3H28L29 9 34 11 39 7 44 13 40 18 42 22H46V29L40 30 37 35 40 41 33 45 29 40H22L17 45 9 41 12 35 9 30 2 29V22L8 21 10 16 6 10 12 5 17 10ZM24 17A8 8 0 1 0 24.100 17Z',lune:'M30 4A21 21 0 1 0 44 34 18 18 0 0 1 30 4Z',couverts:'M7 4H11V16H13V4H17V16H19V4H23V20L18 25V44H12V25L7 20ZM30 4Q42 8 40 27H36V44H30Z',lanterne:'M18 3H30V8H35L38 13H10L13 8H18ZM12 16H36V37H12ZM19 19V34H29V19ZM10 40H38V45H10Z',
    ancre:'M24 3A6 6 0 0 1 27 14V18H35V23H27V38Q36 36 38 29L34 30 41 21 46 31 42 30Q38 45 24 45T6 30L2 31 7 21 14 30 10 29Q12 36 21 38V23H13V18H21V14A6 6 0 0 1 24 3Z',bouee:'M24 3A21 21 0 1 0 24.100 3ZM24 15A9 9 0 1 1 23.900 15ZM8 10L17 18 13 22 5 16ZM40 10L31 18 35 22 43 16ZM8 38L17 30 21 34 14 42ZM40 38L31 30 27 34 34 42Z',note:'M17 6L42 3V34A7 6 0 1 1 37 29V13L22 15V38A7 6 0 1 1 17 33Z',toque:'M12 26A10 10 0 0 1 14 8 11 11 0 0 1 34 8 10 10 0 0 1 36 26V33H12ZM12 36H36V43H12Z',vague:'M3 13Q10 4 17 13T31 13T45 13V22Q38 13 31 22T17 22T3 22ZM3 30Q10 21 17 30T31 30T45 30V39Q38 30 31 39T17 39T3 39Z',flamme:'M25 2Q42 17 39 30A15 15 0 0 1 9 30Q8 20 17 14 18 21 22 21 17 12 25 2ZM24 27Q32 34 24 41 16 34 24 27Z',
    cadre:'M3 5H45V43H3ZM10 12V36H38V12ZM13 33L21 20 27 28 30 24 35 33Z',feuille:'M43 4Q46 40 18 39L11 45 6 41 14 33Q4 10 43 4ZM17 30L33 15 31 13 16 27Z',caisse:'M4 8H44V41H4ZM10 14V18L34 35H38V31L14 14ZM22 14H38V25ZM10 24V35H26Z',sac:'M8 15H15Q15 3 24 3T33 15H40L43 45H5ZM19 15H29Q29 8 24 8T19 15Z',colonne:'M7 4H41V11H7ZM11 13H17V36H11ZM21 13H27V36H21ZM31 13H37V36H31ZM5 38H43V45H5Z',girouette:'M22 2H26V9H38L45 14 38 19H26V26H35V22L44 28 35 34V30H26V45H22V30H6V26H22V19H9V9H22Z',
    coffre:'M4 5H44V39H40V44H34V39H14V44H8V39H4ZM24 13A9 9 0 1 0 24.100 13ZM22 16H26V20H30V24H26V28H22V24H18V20H22Z',tonneau:'M12 4H36Q44 24 36 44H12Q4 24 12 4ZM9 15H39L40 19H8ZM8 29H40L39 33H9Z',livre:'M23 11Q14 5 3 8V39Q14 36 23 42ZM25 11Q34 5 45 8V39Q34 36 25 42Z',telescope:'M3 21L33 5 39 16 9 32ZM35 4L41 1 47 13 41 16ZM21 28L27 25 37 45H31L25 33 17 45H11Z',fiole:'M17 3H31V8H29V18L43 40Q43 45 38 45H10Q5 45 5 40L19 18V8H17ZM18 28H30L25 20H23Z',
    empreinte:'M16 3Q26 3 25 16 24 26 17 26T7 16Q7 3 16 3ZM10 29H24Q24 38 17 38T10 29ZM36 14Q43 14 43 25 43 33 37 33T29 25Q29 14 36 14ZM30 36H42Q42 45 36 45T30 36Z',photo:'M4 12H14L18 6H30L34 12H44V41H4ZM24 17A9 9 0 1 0 24.100 17ZM24 21A5 5 0 1 1 23.900 21Z',carnet:'M9 3H41V45H9V38H5V33H9V26H5V21H9V14H5V9H9ZM16 12V16H34V12ZM16 21V25H34V21ZM16 30V34H27V30Z',loupe:'M20 3A17 17 0 0 1 34 30L46 41 41 46 30 34A17 17 0 1 1 20 3ZM20 9A11 11 0 1 0 20.100 9Z',ticket:'M3 11H45V20A4 4 0 0 0 45 28V37H3V28A4 4 0 0 0 3 20ZM29 14V18H32V14ZM29 22V26H32V22ZM29 30V34H32V30Z',montre:'M24 3A21 21 0 1 0 24.100 3ZM22 10H26V23L36 30 33 34 22 26Z',epingle:'M14 3H34V8H31V20L38 27V31H27L24 46 21 31H10V27L17 20V8H14Z'};
  const dessin=k=>`<svg class="pic" viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${D[k]||D.loupe}"/></svg>`;
  const maj=t=>t[0].toUpperCase()+t.slice(1),gens=(A,s)=>({id:'s'+s,av:{n:A.gens[s].n}});
  return{dessin,maj,gens}
})();

JEUX.enquete={n:'Le fin mot de l’affaire',qui:'Seul ou à plusieurs · 15 min',min:1,solo:true,robots:false,tous:['dossier','enquete','suite','accuse'],
  d:'Un vol, des suspects, et chacun ses indices.',
  regles:'Un vol, une poignée de suspects, et un coupable qui ment. Chacun reçoit ses propres indices : parlez, recoupez, remplissez le tableau ensemble. À la fin, chacun accuse en secret. Trouvez qui a volé, à quelle heure, et où se cache le butin. L’affaire est nouvelle à chaque partie.',
  opts:{niv:1,temps:10,mur:2,n:1},
  champs:(o,h)=>champ('niv','Difficulté',o.niv,[[0,'Facile, 4 suspects'],[1,'Corsée, 5 suspects'],[2,'Diabolique, 6 suspects']],h)+champ('temps','Temps d’enquête',o.temps,[[6,'6 min'],[10,'10 min'],[15,'15 min'],[0,'Sans chrono']],h)+champ('mur','Indices à épingler, chacun',o.mur,[[0,'Aucun, tout se dit'],[1,'1'],[2,'2'],[99,'Tous']],h)+champ('n','Affaires',o.n,[[1,'1'],[2,'2'],[3,'3']],h),
  start(h,o){const L=VUS.trier('affaires',LIEUX.flatMap(l=>l.b.map((b,i)=>[l.k,i,b[0]])),x=>x[2]),R=[];
    /* deux affaires d'une même partie ne se passent pas au même endroit */
    while(R.length<o.n)R.push(L.splice(Math.max(0,L.findIndex(x=>!R.some(y=>y[0]===x[0]))),1)[0]);
    h.g={R,n:o.n,i:0,niv:o.niv,temps:o.temps,max:o.mur,bon:0};this.ouvrir(h)},
  vu:g=>g.butin?[['affaires',g.butin]]:[],
  ouvrir(h){const g=h.g,[lieu,butin]=g.R[g.i++],J=joueurs(h).map(p=>p.id);
    g.A=AFFAIRE.creer(g.niv,{lieu,butin,evite:h.players.map(p=>p.name)});
    Object.assign(g,{D:{},tard:{},neuf:{},mur:[],nb:{},T:{},X:{},prets:{},vote:{},gain:{},parti:{}});
    /* les cartes sont distribuées une à une ; à plus de joueurs que de cartes, certaines existent en double */
    const C=shuffle(g.A.I.map((_,i)=>i));J.forEach(id=>{g.D[id]=[];g.tard[id]=[]});
    for(let k=0;k<Math.max(C.length,J.length);k++)g.D[J[k%J.length]].push(C[k%C.length]);
    /* un tiers de chaque main n'arrive qu'à la seconde moitié */
    J.forEach(id=>{const n=g.D[id].length;g.tard[id]=g.D[id].splice(n-Math.floor((n+1)/3))});
    phase('dossier',90000)},
  duree:(g,k)=>g.temps?g.temps*60000*k:0,
  next(h){const g=h.g;g.prets={};
    if(g.ph==='dossier')return phase('enquete',this.duree(g,.6));
    if(g.ph==='enquete'&&Object.values(g.tard).some(L=>L.length)){g.neuf={};for(const id in g.tard){g.neuf[id]=g.tard[id];g.D[id].push(...g.tard[id]);g.tard[id]=[]}return phase('suite',this.duree(g,.4))}
    if(g.ph==='enquete'||g.ph==='suite')return phase('accuse',120000);
    if(g.ph==='accuse')return this.juger(h);
    if(g.ph==='reveal')return g.i<g.n?this.ouvrir(h):phase('fin')},
  juger(h){const g=h.g,A=g.A,J=joueurs(h).map(p=>p.id),V=J.filter(id=>g.vote[id]),bons=V.filter(id=>g.vote[id][0]===A.c);g.gain={};
    for(const id in g.vote){const[c,t,l]=g.vote[id];AMB.plus(g,id,(c===A.c?200:0)+(t===A.h?100:0)+(l===A.l?100:0))}
    /* tout le monde d'accord sur le bon nom : l'équipe entière y gagne */
    g.unis=J.length>1&&bons.length===J.length;if(g.unis)J.forEach(id=>AMB.plus(g,id,100));
    g.ok=bons.length*2>J.length;if(g.ok)g.bon++;phase('reveal',180000)},
  pret(h,id){const g=h.g;return g.ph==='accuse'?!!g.vote[id]:!!g.prets[id]},
  /* quelqu'un arrive : on lui confie deux indices en double. Quelqu'un s'en va plus de 20 secondes : ses indices passent au mur. */
  tick(h){const g=h.g;if(!['enquete','suite'].includes(g.ph))return;let x=false;
    joueurs(h).forEach(p=>{if(!g.D[p.id]){g.D[p.id]=shuffle(g.A.I.map((_,i)=>i).filter(i=>!g.mur.some(m=>m.i===i)&&!Object.values(g.tard).some(L=>L.includes(i)))).slice(0,2);g.tard[p.id]=[];x=true}});
    for(const id in g.D){if(hj(id)&&online(id)){delete g.parti[id];continue}
      if(!g.parti[id])g.parti[id]=Date.now();else if(g.parti[id]>1&&Date.now()-g.parti[id]>20000){g.parti[id]=1;[...g.D[id],...g.tard[id]].forEach(i=>{if(!g.mur.some(m=>m.i===i))g.mur.push({i,p:id,s:1})});g.tard[id]=[];x=true}}
    if(x)push()},
  act(h,p,a){const g=h.g,A=g.A,S=A.gens.length,P=A.piece.length,entre=(x,n)=>Number.isInteger(x)&&x>=0&&x<n,travail=g.ph==='enquete'||g.ph==='suite';
    if(a.t==='epret'&&(g.ph==='dossier'||travail)){if(g.prets[p.id])delete g.prets[p.id];else g.prets[p.id]=1;return}
    if(a.t==='emur'&&travail){const i=+a.v;if(!(g.D[p.id]||[]).includes(i)||g.mur.some(m=>m.i===i)||(g.nb[p.id]||0)>=g.max)return false;g.nb[p.id]=(g.nb[p.id]||0)+1;g.mur.push({i,p:p.id});return}
    if(a.t==='ecase'&&travail&&Array.isArray(a.v)){const[s,t,l]=a.v;if(!entre(s,S)||!entre(t,AFFAIRE.T)||!entre(l,P)&&l!==-1)return false;if(l<0)delete g.T[s+'.'+t];else g.T[s+'.'+t]=l;return}
    if(a.t==='ebarre'&&travail){const v=String(a.v),n=+v.slice(1);if(!(v[0]==='s'&&entre(n,S)||v[0]==='h'&&entre(n,AFFAIRE.T-1)))return false;if(g.X[v])delete g.X[v];else g.X[v]=1;return}
    if(a.t==='eaccuse'&&g.ph==='accuse'&&!g.vote[p.id]&&Array.isArray(a.v)){const[c,t,l]=a.v;if(!entre(c,S)||!entre(t,AFFAIRE.T-1)||!entre(l,P)||l<1)return false;g.vote[p.id]=[c,t,l];return}
    return false},
  view(h,pid){const g=h.g,A=g.A;if(g.ph==='fin')return AMB.fin(h,{i:g.i,n:g.n,titre:g.n>1?`${g.bon} ${g.bon>1?'affaires classées':'affaire classée'} sur ${g.n}`:g.bon?'Affaire classée !':'Le coupable court toujours'});
    const carte=i=>Object.assign({i},A.I[i]),rv=g.ph==='reveal',
      o={i:g.i,n:g.n,niv:g.niv,solo:joueurs(h).length<2,lieu:A.lieu,titre1:A.titre,butin:A.butin,A:{gens:A.gens,piece:A.piece,heure:A.heure},T:g.T,X:g.X,prets:Object.keys(g.prets),max:g.max};
    if(g.ph==='dossier')return o;
    /* sa main, et ce qui est épinglé */
    const mur=new Set(g.mur.map(m=>m.i));
    o.main=(g.D[pid]||[]).map(i=>Object.assign(carte(i),{mur:mur.has(i),neuf:g.ph==='suite'&&(g.neuf[pid]||[]).includes(i)}));
    o.mur=g.mur.map(m=>Object.assign(carte(m.i),{p:m.p,parti:m.s||0}));o.reste=Math.max(0,g.max-(g.nb[pid]||0));o.tard=Object.values(g.tard).some(L=>L.length);
    if(g.ph==='accuse')Object.assign(o,{ok:Object.keys(g.vote),ma:g.vote[pid]||null});
    if(rv)Object.assign(o,{sol:{c:A.c,h:A.h,l:A.l,V:A.V,aveu:A.aveu,pH:A.pH,pS:A.pS,pL:A.pL},I:A.I,vote:g.vote,ma:g.vote[pid]||null,gain:g.gain,gagne1:g.ok,unis:g.unis});
    return o},

  dit:(v,g)=>g.ph==='dossier'?'enqdossier':g.ph==='suite'?'enqsuite':g.ph==='accuse'?'enqaccuse':g.ph==='reveal'?g.gagne1?'enqtrouve':'enqrate':'',
  bruit:(v,g)=>g.ph==='enquete'?'valide':g.ph==='suite'?'annonce':g.ph==='reveal'?g.gagne1?'bon':'rate':null,
  bravo:(v,n)=>n>=400?'Quel flair !':v.g.ma&&v.g.ma[0]===v.g.sol.c?'Tu tiens le coupable !':n?'Tu brûlais !':v.g.ma?'Fausse piste…':'Tu n’as accusé personne.',brut:true,
  main(v,T){const g=v.g;
    if(g.ph==='dossier')return g.prets.includes(v.moi)?T.attente(v,'Ouvre l’œil','Tes indices arrivent dès que tout le monde est prêt.'):T.attente(v,insec(`${esc(g.titre1)} a disparu !`),'Les suspects défilent sur la télé.','<button class="btn" data-a="epret">On y va</button>');
    if(g.ph==='accuse'&&g.ma)return T.attente(v,'C’est noté',`Tu accuses ${esc(g.A.gens[g.ma[0]].nom)}.`)},

  /* ---------- les écrans ---------- le choix en cours (case du tableau, accusation) ne vit que sur cet écran */
  sel(v){const g=v.g,k=v.code+g.i+g.butin;if(!S.enq||S.enq.k!==k)S.enq={k,c:null,a:[null,null,null]};return S.enq},
  piece:(A,l,long)=>`<span class="elieu p${l}">${ENQ.dessin(A.piece[l][3])}<b>${long?ENQ.maj(A.piece[l][0]):A.piece[l][2]}</b></span>`,
  /* le tableau commun : une ligne par suspect, une colonne par heure. V : la vraie soirée, à la fin */
  tableau(v,V){const g=v.g,A=g.A,x=this.sel(v),fixe=v.ecran||g.ph==='accuse'||!!V,sol=g.sol,bt=(a,val,cl,html,aria,off)=>fixe||off?`<div class="${cl}">${html}</div>`:`<button data-a="${a}" data-v="${val}" class="${cl}" aria-label="${aria}">${html}</button>`;
    return `<div class="etab" style="--t:${A.heure.length}"><i></i>${A.heure.map((t,k)=>bt('ebarre','h'+k,`eh ${!V&&g.X['h'+k]?'barre':''} ${V&&k===sol.h?'vol':''}`,`<b>${t}</b>`,g.X['h'+k]?`Remettre ${t}`:`Écarter ${t} comme heure du vol`,k===A.heure.length-1)).join('')}
      ${A.gens.map((p,s)=>bt('ebarre','s'+s,`es ${!V&&g.X['s'+s]?'barre':''} ${V&&s===sol.c?'vol':''}`,`${pav(ENQ.gens(A,s),54)}<span><b>${p.court}</b><small>${p.tr.join(', ')||'rien de spécial'}</small></span>`,g.X['s'+s]?`Soupçonner de nouveau ${p.court}`:`Innocenter ${p.court}`)
        +A.heure.map((t,k)=>{const l=V?V[k][s]:g.T[s+'.'+k],on=!fixe&&x.c===s+'.'+k,cle=V&&s===sol.c&&(k===sol.h||k===sol.h+1);return bt('ecase',s+'.'+k,`ec ${on?'on':''} ${l==null?'vide':''} ${cle?'cle':''}`,l==null?'<em>?</em>':this.piece(A,l),`${p.court}, ${t} : ${l==null?'à trouver':A.piece[l][0]}`)}).join('')).join('')}</div>`},
  /* les pièces : une case choisie, puis une pièce */
  palette(v){const g=v.g,A=g.A,x=this.sel(v);if(v.ecran)return `<div class="epal"><span>Le vol a eu lieu ici :</span><div>${this.piece(A,0,true)}</div></div>`;
    const[s,t]=x.c?x.c.split('.').map(Number):[];return `<div class="epz ${x.c?'choix':''}"><p class="epq">${x.c?`Où était <b>${A.gens[s].court}</b> à <b>${A.heure[t]}</b> ?`:'Touche une case pour noter où était quelqu’un. Touche un visage ou une heure pour l’écarter.'}</p><div class="epal">${A.piece.map((_,l)=>`<button data-a="epiece" data-v="${l}" ${x.c?'':'disabled'} class="${x.c&&g.T[x.c]===l?'on':''}">${this.piece(A,l,true)}${l?'':'<small>lieu du vol</small>'}</button>`).join('')}${x.c&&g.T[x.c]!=null?'<button data-a="epiece" data-v="-1" class="egomme">Effacer</button>':''}${x.c?`<button data-a="ecase" data-v="${x.c}" class="egomme efermer">Fermer</button>`:''}</div></div>`},
  indice(v,x,o={}){const A=v.g.A;return `<li class="eind ${x.q>=0?'dit':'preuve'} ${x.neuf?'neuve':''}"><div class="equi">${x.q>=0?pav(ENQ.gens(A,x.q),62):ENQ.dessin(x.im)}</div><div><b>${x.q>=0?`${A.gens[x.q].court} déclare`:'Pièce à conviction'}${x.neuf?'<em>nouveau</em>':''}</b><p>${insec(x.q>=0?`« ${esc(x.t)} »`:esc(x.t))}</p>${x.s?`<small>${insec(`« ${esc(x.s)} »`)}</small>`:''}${o.pied||''}</div></li>`},
  cartes(v){const g=v.g,j=['enquete','suite'].includes(g.ph);if(v.ecran||!g.main)return '';if(!g.main.length)return '<p class="aide">Tu es arrivé en cours d’enquête. Écoute les autres, et aide-les au tableau.</p>';
    return `<h2>${g.solo?'Les indices':'Tes indices'} ${g.solo?'':'<small>toi seul les vois : raconte-les</small>'}</h2><ul class="einds">${g.main.slice().sort((a,b)=>(b.neuf?1:0)-(a.neuf?1:0)).map(x=>this.indice(v,x,{pied:g.solo||!j?'':x.mur?'<span class="emis">Au mur</span>':g.reste?`<button class="lienb" data-a="emur" data-v="${x.i}">Épingler au mur</button>`:''})).join('')}</ul>${!g.solo&&j&&g.max&&g.max<99?`<p class="aide">${g.reste?`Tu peux encore en épingler ${g.reste===1?'un':g.reste}. Le reste se dit à voix haute.`:'Tu as épinglé tout ce que tu pouvais. Le reste se dit à voix haute.'}</p>`:''}`},
  mur(v){const g=v.g;if(g.solo&&!v.ecran)return '';if(!g.mur.length)return v.ecran?`<p class="consigne">${g.max?'Racontez vos indices, ou épinglez-en ici depuis vos téléphones.':'Racontez-vous vos indices, et remplissez le tableau.'}</p>`:'';
    return `<h2>Au mur ${v.ecran?'':'<small>tout le monde les voit</small>'}</h2><ul class="einds">${g.mur.slice().reverse().map(x=>this.indice(v,x,{pied:`<span class="emis">${x.parti?`laissé par ${esc(jp(x.p).name)}`:`par ${x.p===v.moi?'toi':esc(jp(x.p).name)}`}</span>`})).join('')}</ul>`},
  bas(v){const g=v.g,n=g.prets.length,t=v.players.filter(p=>p.on).length;
    if(v.ecran)return `<p class="compte"><strong>${n}/${t}</strong> ${g.ph==='dossier'?'prêts à enquêter':g.tard?'attendent le courrier':'prêts à accuser'}</p>`;
    const moi=g.prets.includes(v.moi);return `<button class="btn ${moi?'b2':''}" data-a="epret" aria-pressed="${moi}">${moi?`On attend les autres (${n}/${t})`:g.ph==='dossier'?'On enquête !':g.tard?(g.solo?'Ouvrir le courrier du soir':'On a tout dit, courrier !'):(g.solo?'J’accuse…':'On passe aux accusations')}</button>${v.host&&moi&&n<t?hote('next','Ne pas attendre','lienb'):''}`},
  /* les règles de déduction, toujours sous la main */
  rappel:v=>`<ul class="eregles"><li><b>Un seul ment.</b> Les innocents disent tous la vérité. Le coupable ment sur l’heure du vol.</li><li><b>Il était seul.</b> À l’heure du vol, le coupable était seul ${v.g.A.piece[0][1]}.</li><li><b>Une heure après,</b> il a caché le butin dans la pièce où il se trouvait, une autre.</li></ul>`,
  blocs(v){const g=v.g,ac=g.ph==='accuse';return{etabz:this.tableau(v)+(ac?'':this.palette(v)),emain:this.cartes(v),emur:this.mur(v),ebas:ac?this.accuse(v):this.bas(v)}},
  accuse(v){const g=v.g,A=g.A,a=this.sel(v).a;if(v.ecran)return '';if(g.ma)return `<p><b>Tu accuses ${A.gens[g.ma[0]].nom}.</b> On attend les autres.</p>`;
    const L=(n,k,opts)=>`<section><h3>${n}</h3><div>${opts.map(([val,html,cl])=>`<button data-a="echoix" data-v="${k}.${val}" class="${cl||''} ${a[k]===val?'on':''}" aria-pressed="${a[k]===val}">${html}</button>`).join('')}</div></section>`;
    return L('Qui a volé ?',0,A.gens.map((p,i)=>[i,`${pav(ENQ.gens(A,i),72)}<b>${p.court}</b>`,`evis ${g.X['s'+i]?'barre':''}`]))+L('À quelle heure ?',1,A.heure.slice(0,-1).map((t,i)=>[i,`<b>${t}</b>`,g.X['h'+i]?'barre':'']))+L('Où est caché le butin ?',2,A.piece.map((_,i)=>[i,this.piece(A,i,true)]).slice(1))
      +`<button class="btn grand" data-a="eaccuse" ${a.includes(null)?'disabled':''}>${a.includes(null)?'Il faut les trois réponses':`J’accuse ${A.gens[a[0]].court} !`}</button>`},
  /* un autre joueur note, épingle ou se dit prêt : on ne redessine que ce qui a changé */
  maj(v){const g=v.g;if(!['dossier','enquete','suite','accuse'].includes(g.ph)||!$('#ebas')||!U.enq)return false;
    const B=g.ph==='dossier'?{ebas:this.bas(v)}:this.blocs(v);
    /* la télé doit remettre l'écran à l'échelle quand le mur se remplit */
    if(v.ecran&&B.emur!==U.enq.emur)return false;
    const f=document.activeElement,d=f&&f.dataset&&f.dataset.a;
    const pup=pupitres(v,{ok:g.ok||g.prets}),j=JSON.stringify([v.players.map(p=>[p.id,p.on,p.name,p.ph,p.av]),g.ok||g.prets]);if(U.enqj!==j){U.enqj=j;const p=$('#pup');if(p)RACCORD.tout(p,pup)}
    for(const k in B)if(B[k]!==U.enq[k]&&$('#'+k)){$('#'+k).innerHTML=U.enq[k]=B[k]}
    if(d&&!f.isConnected){const z=document.querySelector(`[data-a="${d}"][data-v="${f.dataset.v}"]`)||document.querySelector(`[data-a="${d}"]`);if(z)z.focus({preventScroll:true})}
    return true},
  apres(v){const g=v.g;U.enq=g.ph==='dossier'?{ebas:this.bas(v)}:['enquete','suite','accuse'].includes(g.ph)?this.blocs(v):null},

  render(v){const g=v.g,A=g.A;if(g.ph==='fin')return finPartie(v);
    const lieu=LIEUX.find(l=>l.k===g.lieu)||LIEUX[0],opt={ok:g.ok||g.prets,gain:g.gain,cl:'large eqp'};
    if(g.ph==='dossier')return plateau('L’affaire',`<div class="edos"><p class="eou">${lieu.n}</p><h1 class="q">${insec(`${esc(g.titre1)} a disparu !`)}</h1><p class="phrase">${lieu.d} ${ENQ.maj(A.piece[0][1])}, il manque quelque chose.</p></div>
      <div class="eligne" style="--n:${A.gens.length}">${A.gens.map((p,s)=>`<figure style="--k:${s}">${buste(ENQ.gens(A,s),`<b>${s+1}</b>`)}<figcaption><b>${p.nom}</b><span>${p.m}</span></figcaption></figure>`).join('')}</div>${v.ecran?'':this.rappel(v)}<div class="ebas" id="ebas">${this.bas(v)}</div>`,opt);
    if(g.ph==='reveal')return this.verite(v,opt);
    const B=this.blocs(v),t={enquete:'Premiers indices',suite:'Le courrier du soir',accuse:'L’heure d’accuser'}[g.ph],q={enquete:`Qui a volé ${esc(g.butin)} ?`,suite:v.ecran||g.solo?'De nouveaux indices !':'De nouveaux indices sont arrivés',accuse:v.ecran?'Accusez en secret':'Alors, qui, quand, où ?'}[g.ph];
    return plateau(t,`<h1 class="q">${insec(q)}</h1>${g.ph==='accuse'?`<div class="eacc" id="ebas">${B.ebas}</div>`:''}<div class="ecols"><div id="etabz">${B.etabz}</div><div class="ecot"><div id="emain">${B.emain}</div><div id="emur">${B.emur}</div>${v.ecran?'':`<details class="erap"><summary>Les règles de l’enquête</summary>${this.rappel(v)}</details>`}</div></div>${g.ph==='accuse'?'':`<div class="ebas" id="ebas">${B.ebas}</div>`}`,opt)},
  /* le fin mot : le coupable, son aveu, la vraie soirée, et les indices qui le prouvaient */
  verite(v,opt){const g=v.g,A=g.A,s=g.sol,p=A.gens[s.c],n=g.gain[v.moi]||0,f=p.s==='f',ref=L=>[...new Set(L)].map(i=>this.indice(v,g.I[i])).join(''),
      pour=v.players.filter(q=>g.vote[q.id]),par=k=>pour.filter(q=>g.vote[q.id][0]===k);
    /* les suspects que les mêmes indices mettent hors de cause vont ensemble */
    const groupes=Object.values(A.gens.reduce((o,_,k)=>{if(k!==s.c)(o[s.pS[k]]=o[s.pS[k]]||[]).push(k);return o},{}));
    const votes=`<ul class="evotes">${A.gens.map((x,k)=>par(k).length?`<li class="${k===s.c?'bon':''}">${pav(ENQ.gens(A,k),54)}<div><b>${x.court}</b><span>${par(k).map(q=>`${pav(q,30)}${esc(q.name)}`).join(' ')}</span></div></li>`:'').join('')}</ul>`;
    return plateau('Le fin mot',`<div class="efin"><div class="eport">${buste(ENQ.gens(A,s.c))}<strong class="etamp">Coupable</strong></div><div><h1 class="q">C’était ${p.nom} !</h1><p class="phrase">${ENQ.maj(p.m)} a agi à <b>${A.heure[s.h]}</b>, ${A.piece[0][1]}. ${ENQ.maj(g.butin)} attendait <b>${A.piece[s.l][1]}</b>.</p><blockquote>${insec(`« ${esc(A.aveu||s.aveu)} »`)}</blockquote></div></div>
      ${verdict(v.ecran?(g.unis?'Affaire classée, à l’unanimité !':g.gagne1?'Affaire classée !':'Le coupable a failli s’en tirer.'):`${this.bravo(v,n)}${g.unis?' Et vous étiez tous d’accord.':''}`,n,hote('next',g.i<g.n?'Affaire suivante':'Voir les résultats'))}
      ${g.solo||!pour.length?'':votes}<div class="${v.ecran?'ecols':'evrai'}"><div><h2>La vraie soirée</h2>${this.tableau(v,s.V)}</div>${v.ecran?`<div><h2>Ce qui le prouvait</h2><ul class="einds">${ref(s.pS.flatMap(L=>L||[]))}</ul></div>`:''}</div>
      ${v.ecran?'':`<details class="epreuves" open><summary>Comment on pouvait le savoir</summary><h3>L’heure du vol : ${A.heure[s.h]}</h3><ul class="einds">${ref(s.pH)}</ul>${groupes.map(G=>`<h3>${AMB.et(G.map(k=>A.gens[k].court))} : hors de cause</h3><p class="aide">${G.length>1?'Si c’était l’un des leurs':`Si c’était ${A.gens[G[0]].s==='f'?'elle':'lui'}`}, à ${A.heure[s.h]}, ${s.pS[G[0]].length>1?'ces indices ne tiendraient pas debout ensemble':'cet indice serait faux'} :</p><ul class="einds">${ref(s.pS[G[0]])}</ul>`).join('')}<h3>La cachette : ${A.piece[s.l][0]}</h3><ul class="einds">${ref(s.pL)}</ul></details>`}`,Object.assign(opt,{ok:null,cl:'large eqp eqr'}))}
};
Object.assign(ACTIONS,(()=>{const X=f=>v=>{if(!S.enq||!S.view||!S.view.g)return;f(S.enq,v,S.view.g);render()},dire=(t,v)=>{SFX.jouer('valide');envoyer({t,v})};
  return{epret:()=>dire('epret'),emur:v=>dire('emur',+v),ebarre:v=>dire('ebarre',v),
    ecase:X((x,v)=>{x.c=x.c===v?null:v;SFX.jouer('tic')}),epiece:X((x,v,g)=>{if(!x.c)return;const[s,t]=x.c.split('.').map(Number);x.c=null;dire('ecase',[s,t,g.T[s+'.'+t]===+v?-1:+v])}),
    echoix:X((x,v)=>{const[k,n]=v.split('.').map(Number);x.a[k]=n;SFX.jouer('valide')}),eaccuse(){const x=S.enq;if(x&&!x.a.includes(null))dire('eaccuse',x.a)}}})());
