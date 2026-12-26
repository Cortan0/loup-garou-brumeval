/* ====== Tête d'affiche ====== 24 têtes au mur, chacun se cache derrière l'une d'elles. Une question par tour, les têtes tombent, on se démasque.
   Une question vaut pour tous ceux qui sont encore cachés, sauf pour celui qui la pose. Les réponses sont calculées par l'appli.
   Le mur, le nom, les règles et les textes sont à nous : ne rien reprendre d'un jeu du commerce. */
const TETE=(()=>{
  const FOND=['#8fbcd3','#f3b32a','#f2a58c','#fffaf0'],
    /* les choix du tirage, en numéros de tetes.js : rien d'ambigu une fois imprimé en petit */
    NOIR=[0],BRUN=[2],BLOND=[5],ROUX=[6],GRIS=[7,8],LONGS=[16,17,18,22,25],COURTS=[3,4,5,7,8,10,12],HABITS=[0,1,2,3,7,8,15],CHAPEAUX=[1,2,3,5,6,7,11,13],
    BARBES=[2,3,4,6,7],LUN=[1,2,3,4,5,6],TISSUS=[0,1,2,3,5];
  /* [groupe, sur le bouton, la question entière, le test sur une tête] */
  const Q=[
    ['La tête','Chapeau','Un chapeau ou une couronne ?',o=>o.x>0],
    ['La tête','Lunettes','Des lunettes ?',o=>o.l>0],
    ['La tête','Barbe ou moustache','Une barbe ou une moustache ?',o=>o.f>0],
    ['La tête','Boucle d’oreille','Une boucle d’oreille ?',o=>o.j>0],
    ['La tête','Cheveux longs','Les cheveux longs ?',o=>LONGS.includes(o.h)],
    ['La tête','Rire aux éclats','La bouche grande ouverte ?',o=>o.b===3],
    ...[['Noirs',NOIR],['Bruns',BRUN],['Blonds',BLOND],['Roux',ROUX],['Gris',GRIS]].map(([n,L])=>['Les cheveux',n,`Les cheveux ${n.toLowerCase()} ?`,o=>L.includes(o.C)]),
    ...['Rouge','Jaune','Vert','Bleu','Noir'].map((n,i)=>['L’habit',n,`Un habit ${n.toLowerCase()} ?`,o=>o.K===TISSUS[i]]),
    ...['Bleue','Jaune','Rose','Blanche'].map((n,i)=>['L’affiche',n,`Une affiche ${n.toLowerCase()} ?`,(o,f)=>f===i])];
  const NOMS='Confetti Pistache Cannelle Grelot Mistral Pompon Biscotte Cactus Fanfare Réglisse Zigzag Praline Orage Vanille Boulon Caramel Domino Pépite Saxo Rustine Tambour Java Olive Fusée Paprika Bobine Tuba Safran Virgule Cobalt Tempo Nougat Castor Mimosa Banjo Comète Radis Velours Écho Pixel Bolide Chicorée Turbo Gravier Cerise Flipper'.split(' ');
  const cycle=(L,n)=>{const r=[];while(r.length<n)r.push(...shuffle(L.slice()));return r.slice(0,n)},part=(n,L)=>[...cycle(L,n),...Array(24-n).fill(0)],
    rep=(...N)=>N.flatMap(([n,L])=>cycle(L,n));
  const code=(o,f)=>Q.reduce((m,q,i)=>m|(q[3](o,f)?1<<i:0),0),bits=n=>{let k=0;for(;n;n&=n-1)k++;return k};
  /* un mur équilibré : chaque question coupe le mur, et deux têtes ne se ressemblent jamais au point de se confondre */
  function mur(){
    const C={x:part(9,CHAPEAUX),l:part(9,LUN),f:part(8,BARBES),j:part(9,[1,2,3,4]),h:rep([10,LONGS],[14,COURTS]),b:rep([8,[3]],[16,[0,1,2]]),
      C:rep([6,NOIR],[5,BRUN],[5,BLOND],[4,ROUX],[4,GRIS]),P:cycle([0,1,2,3,4,5,6,7],24),K:rep([5,[0]],[5,[1]],[5,[2]],[5,[3]],[4,[5]]),F:rep([6,[0]],[6,[1]],[6,[2]],[6,[3]])},cles=Object.keys(C);
    cles.forEach(k=>shuffle(C[k]));
    const cout=()=>{let n=0;const M=Array.from({length:24},(_,i)=>{const o={};cles.forEach(k=>o[k]=C[k][i]);
        /* un rire caché par une grande barbe, un habit ou des cheveux de la couleur du fond ou de la peau */
        n+=5*((o.b===3&&o.f===7)+(o.F===1&&(o.K===1||o.C===5))+(o.F===3&&o.C===8)+(o.F===2&&o.C===6)+(ecart(CHEV[o.C],PEAU[o.P])<90));return code(o,o.F)});
      for(let i=0;i<24;i++)for(let j=0;j<i;j++){const d=bits(M[i]^M[j]);if(d<4)n+=4-d}return n};
    let c=cout();for(let t=0;c&&t<3000;t++){const k=cles[ri(cles.length)],a=ri(24),b=ri(24);if(C[k][a]===C[k][b])continue;
      const echange=()=>{const x=C[k][a];C[k][a]=C[k][b];C[k][b]=x};echange();const d=cout();if(d<=c)c=d;else echange()}
    const N=shuffle(NOMS.slice());
    return N.slice(0,24).map((nom,i)=>{const h=C.C[i],pris=[C.K[i],[3,1,10,8][C.F[i]]],o={v:ri(MENTON.length),z:ri(NEZ.length),e:[0,1,2,4,5][ri(5)],i:1+ri(5),b:C.b[i],r:Math.random()<.3?[1,2,3][ri(3)]:0,h:C.h[i],f:C.f[i],x:C.x[i],l:C.l[i],j:C.j[i],g:ri(3),o:HABITS[ri(HABITS.length)],
      P:C.P[i],C:h,K:C.K[i],D:8,X:C.x[i]===6?6:C.x[i]===11?(C.F[i]===1?0:1):rnd([0,2,3,5,12].filter(x=>!pris.includes(x)&&!(h===0&&x===5))),L:h===5||h>6?0:h===6?8:1};
      return{nom,f:C.F[i],n:ecrirePerso(o)}});
  }
  const oui=(t,q)=>!!Q[q][3](lire(t.n),t.f),tous=()=>Array.from({length:24},(_,i)=>i);
  const image=t=>`<svg viewBox="-52 -72 330 376" aria-hidden="true">${perso(lire(t.n))}</svg>`;
  /* une tête sur le mur. o : bas (écartée), tombe (elle vient de l'être), on (choisie), mq (répond oui à la question regardée) */
  const tuile=(t,i,o={})=>`<${o.clic?'button':'div'} class="tetet ${o.bas?'ecarte':''} ${o.tombe?'tombe':''} ${o.on?'on':''} ${o.mq?'mq':''}" style="--f:${FOND[t.f]};--k:${i%8+(i>>3)}" ${o.clic?`data-a="tetet" data-v="${i}" aria-pressed="${!!o.on}" ${o.bas?'disabled':''}`:''}>${image(t)}<b>${t.nom}</b></${o.clic?'button':'div'}>`;
  const affiches=(W,f)=>`<div class="tetem">${W.map((t,i)=>tuile(t,i,f(i))).join('')}</div>`;
  return{Q,mur,oui,tous,tuile,affiches};
})();

JEUX.tete={n:'Tête d’affiche',qui:'Dès 2 joueurs · 10 min',min:2,tous:['cache','soupcon'],brut:true,
  d:'Chacun se cache derrière une tête. Démasquez-vous.',
  regles:'Choisis une tête du mur et cache-toi derrière. À chaque tour, l’un de vous pose une question à tous les autres, et les têtes impossibles tombent. Tu crois savoir qui se cache où ? Dénonce : 100 points si c’est juste, 50 de plus s’il restait au moins trois têtes, 50 de moins si c’est faux. Une seule fois, tu peux changer de tête. Rester caché jusqu’au bout rapporte 100 points.',
  opts:{n:12},champs:(o,h)=>champ('n','Questions',o.n,[[8,'8'],[12,'12'],[18,'18']],h),
  start(h,o){h.g={W:TETE.mur(),i:0,n:o.n,L:shuffle(joueurs(h).map(p=>p.id)),k:0,qui:{},sus:{},vu:{},grime:{},choix:{},gain:{},s:null};this.accueillir(h);phase('cache',30000)},
  /* chacun a une tête, même celui qui arrive en cours de partie */
  accueillir(h){const g=h.g;joueurs(h).forEach(p=>{if(g.qui[p.id]==null){g.qui[p.id]=ri(24);g.sus[p.id]=TETE.tous();if(!g.L.includes(p.id))g.L.push(p.id)}})},
  caches:h=>joueurs(h).map(p=>p.id).filter(id=>h.g.qui[id]!=null&&!h.g.vu[id]),
  tour(h){const g=h.g;this.accueillir(h);g.choix={};g.gain={};g.E=[];
    if(joueurs(h).length<2){if(g.ph==='pause')return this.finir(h);g.s=null;return phase('pause',30000)}
    if(g.i>=g.n||this.caches(h).length<2)return this.finir(h);
    /* chacun son tour, en sautant les absents */
    for(let t=0;t<g.L.length;t++){const id=g.L[g.k++%g.L.length];if(hj(id)&&online(id)){g.s=id;break}}
    g.i++;g.q=null;phase('demande',40000)},
  finir(h){const g=h.g;g.s=null;g.tenu=this.caches(h);g.tenu.forEach(id=>points(hj(id),100));phase('fin')},
  /* quelqu'un revient pendant la pause : on reprend aussitôt */
  tick(h){if(h.g.ph==='pause'&&joueurs(h).length>1){h.g.ph='';this.tour(h);push()}},
  poser(h,q){const g=h.g;g.q=q;g.R={};g.T={};
    this.caches(h).filter(id=>id!==g.s).forEach(id=>{const r=g.R[id]=TETE.oui(g.W[g.qui[id]],q);g.T[id]=g.sus[id].filter(i=>TETE.oui(g.W[i],q)!==r);g.sus[id]=g.sus[id].filter(i=>!g.T[id].includes(i))});
    phase('soupcon',40000)},
  next(h){const g=h.g;if(g.ph==='cache'||g.ph==='reveal'||g.ph==='pause')return this.tour(h);
    if(g.ph==='demande')return this.poser(h,this.meilleure(h,g.s));if(g.ph!=='soupcon')return;
    /* tout le monde a parlé en même temps : d'abord les dénonciations, ensuite les changements de tête */
    const E=[],C=this.caches(h);
    for(const id in g.choix){const c=g.choix[id];if(!c.p||!hj(id)||!C.includes(c.p))continue;const juste=g.qui[c.p]===c.t,flair=juste&&g.sus[c.p].length>2;
      AMB.plus(g,id,juste?flair?150:100:-50);
      const e=juste&&E.find(e=>e.t==='oui'&&e.p===c.p);if(e)e.d.push(id);else E.push({t:juste?'oui':'non',d:[id],p:c.p,x:c.t,flair})}
    E.forEach(e=>{if(e.t==='oui')g.vu[e.p]=e.d;else g.sus[e.p]=g.sus[e.p].filter(i=>i!==e.x)});
    for(const id in g.choix)if(g.choix[id].g&&!g.vu[id]&&hj(id)){let x;do x=ri(24);while(x===g.qui[id]);g.qui[id]=x;g.sus[id]=TETE.tous();g.grime[id]=1;E.push({t:'grime',p:id})}
    if(!E.length)return this.tour(h);g.E=E.sort((a,b)=>'oui non grime'.indexOf(a.t)-'oui non grime'.indexOf(b.t));phase('reveal',6500+2200*Math.min(E.length,5))},
  pret(h,id){const g=h.g;return g.ph==='demande'?id!==g.s:g.ph==='cache'||g.ph==='soupcon'?!!g.choix[id]:true},
  act(h,p,a){const g=h.g,entre=(x,n)=>Number.isInteger(x)&&x>=0&&x<n;if(g.qui[p.id]==null)return false;
    if(g.ph==='cache'&&a.t==='tcache'&&entre(+a.v,24)){g.qui[p.id]=+a.v;g.choix[p.id]={};return}
    if(g.ph==='demande'&&a.t==='tpose'&&p.id===g.s&&entre(+a.v,TETE.Q.length))return this.poser(h,+a.v);
    if(g.ph!=='soupcon'||g.choix[p.id])return false;
    if(a.t==='tattend'){g.choix[p.id]={};return}
    if(a.t==='tgrime'&&!g.grime[p.id]&&!g.vu[p.id]){g.choix[p.id]={g:1};return}
    if(a.t==='tdenonce'&&Array.isArray(a.v)){const[id,x]=a.v;if(id===p.id||!this.caches(h).includes(id)||!g.sus[id].includes(x))return false;g.choix[p.id]={p:id,t:x};return}
    return false},
  /* la question qui coupe le mieux ce qu'il reste chez les autres */
  meilleure(h,moi,flou=0){const g=h.g,C=this.caches(h).filter(id=>id!==moi);
    return TETE.Q.map((_,q)=>[C.reduce((s,id)=>{const n=g.sus[id].length,y=g.sus[id].filter(i=>TETE.oui(g.W[i],q)).length;return s+(y*y+(n-y)*(n-y))/n},0)*(1+Math.random()*(flou||.001)),q]).sort((a,b)=>a[0]-b[0])[0][1]},
  /* un robot ne regarde que ce que tout le monde voit, et sa propre tête */
  bot(h,b){const g=h.g;if(g.ph==='cache')return{t:'tcache',v:ri(24)};if(g.ph==='demande')return{t:'tpose',v:this.meilleure(h,b.id,.5)};
    const n=g.sus[b.id].length;if(!g.vu[b.id]&&!g.grime[b.id]&&Math.random()<(n<3?.6:n<5?.2:0))return{t:'tgrime'};
    const c=shuffle(this.caches(h).filter(id=>id!==b.id)).sort((x,y)=>g.sus[x].length-g.sus[y].length)[0];
    if(c&&Math.random()<([0,1,.45,.25,.08][g.sus[c].length]||0))return{t:'tdenonce',v:[c,rnd(g.sus[c])]};return{t:'tattend'}},
  /* un joueur revient sur un autre appareil : sa place change d'identifiant */
  remplace(h,avant,apres){h.g=JSON.parse(JSON.stringify(h.g).split(JSON.stringify(avant)).join(JSON.stringify(apres)))},
  /* sa propre tête ne part que vers soi. Les têtes possibles se déduisent des réponses : tout le monde les reçoit. */
  view(h,pid){const g=h.g,fin=g.ph==='fin',o={i:g.i,n:g.n,W:g.W,s:g.s,mienne:g.qui[pid]??null,sus:g.sus,vu:Object.fromEntries(Object.keys(g.vu).map(id=>[id,{x:g.qui[id],par:g.vu[id]}])),grime:Object.keys(g.grime)};
    if(fin)return AMB.fin(h,Object.assign(o,{qui:g.qui,tenu:g.tenu}));
    if(g.ph==='cache'||g.ph==='soupcon')Object.assign(o,{ok:Object.keys(g.choix),ma:g.choix[pid]||null});
    if(g.ph==='soupcon')Object.assign(o,{q:g.q,R:g.R,T:g.T});if(g.ph==='reveal')Object.assign(o,{E:g.E,gain:g.gain});return o},

  dit:(v,g)=>g.ph==='cache'?'tetecache':g.ph==='demande'?g.i%3===1?'tetedemande':'':g.ph==='reveal'?g.E.some(e=>e.t==='oui')?'tetetrouve':g.E.some(e=>e.t==='grime')?'tetegrime':'teterate':'',
  bravo(v,n){const E=v.g.E;return E.some(e=>e.t==='oui'&&e.p===v.moi)?'On t’a démasqué !':n>100?'Quel flair !':n>0?'Bien vu !':n<0?'Fausse piste !':E.some(e=>e.t==='grime'&&e.p===v.moi)?'Nouvelle tête !':'Rien pour toi cette fois.'},
  main(v,T){const g=v.g,t=g.mienne!=null&&g.W[g.mienne];if(g.ph==='pause')return T.attente(v,'On attend du monde','La partie reprend dès que quelqu’un revient.');
    if(g.ph==='cache'&&g.ma)return T.attente(v,`Tu es ${t.nom}`,'Garde ton sérieux, les autres se cachent encore.');
    if(g.ph==='soupcon'&&g.ma)return T.attente(v,'C’est noté',g.ma.p?`Tu dénonces ${esc(jp(g.ma.p).name)}.`:g.ma.g?'Tu changes de tête à la fin du tour.':'Tu attends ton heure.')},

  /* le choix en cours ne vit que sur cet écran : joueur regardé, tête et question choisies */
  sel(v){const g=v.g,k=g.ph+g.i;if(!S.tete||S.tete.k!==k)S.tete={k,c:S.tete&&S.tete.c,t:null,q:null};
    const C=this.autres(v);if(!C.includes(S.tete.c))S.tete.c=C.slice().sort((a,b)=>g.sus[a].length-g.sus[b].length)[0]||null;return S.tete},
  autres:v=>v.players.filter(p=>p.id!==v.moi&&v.g.sus[p.id]&&!v.g.vu[p.id]&&p.on).map(p=>p.id),
  /* quand un autre se décide, on ne redessine que les joueurs : le bouton sous le doigt reste en place */
  cle:v=>JSON.stringify([S.tete,v.g.ma,v.g.mienne,v.players.map(p=>[p.id,p.on,p.name,p.ph,p.av])]),
  maj(v){const g=v.g,p=$('#pup');if(!['cache','demande','soupcon'].includes(g.ph)||!p||U.tete!==this.cle(v))return false;p.outerHTML=pupitres(v,{ok:g.ok,actif:g.s});return true},
  apres(v){U.tete=this.cle(v)},

  render(v){const g=v.g,ecran=v.ecran,W=g.W;
    if(g.ph==='fin')return finPartie(v,`<section class="pan tetef"><h3>Qui se cachait où</h3><ul>${v.players.filter(p=>g.qui[p.id]!=null).map(p=>`<li>${TETE.tuile(W[g.qui[p.id]],0)}<div><b>${esc(p.name)}</b><span>${g.tenu.includes(p.id)?'Toujours caché : +100':g.vu[p.id]?`Démasqué par ${AMB.noms(g.vu[p.id].par)}`:'A quitté la scène'}</span></div></li>`).join('')}</ul></section>`);
    if(g.ph==='pause')return plateau('Pause','<h1 class="q">On attend du monde</h1><p class="consigne">La partie reprend dès que quelqu’un revient.</p>');
    const x=this.sel(v),opt={ok:g.ok,gain:g.gain,actif:g.s,cl:'large tetep'},moi=g.mienne!=null&&W[g.mienne],titre=g.i?`Question ${g.i}`:'En coulisses',
      carteMoi=moi&&!ecran?`<div class="tetemoi">${TETE.tuile(moi,0)}<p>${g.vu[v.moi]?'Démasqué':'Toi'}<b>${moi.nom}</b></p></div>`:'';
    if(g.ph==='cache'){const c=g.ma?g.mienne:x.t;
      return plateau(titre,`<div class="tetet1"><h1 class="q">${ecran?'Choisissez une tête, en secret':g.ma?`Tu te caches derrière ${moi.nom}`:'Derrière quelle tête te caches-tu ?'}</h1></div>${TETE.affiches(W,i=>({clic:!ecran&&!g.ma,on:!ecran&&c===i}))}
        ${ecran?'':`<div class="tetea"><button class="btn" data-a="teteok" ${g.ma||x.t==null?'disabled':''}>${g.ma?'On attend les autres':x.t==null?'Touche une tête':`Me cacher derrière ${W[x.t].nom}`}</button></div>`}`,opt)}
    if(g.ph==='reveal'){const n=g.gain[v.moi];
      return plateau(titre,`<h1 class="q">${g.E.some(e=>e.t==='oui')?'Démasqué !':g.E.some(e=>e.t==='non')?'Fausse piste !':'Changement de tête !'}</h1>
        <ul class="teteev">${g.E.slice(0,ecran?4:18).map((e,i)=>`<li class="${e.t}" style="--i:${i}">${e.t==='grime'?`<i class="tetex">?</i><p><b>${e.p===v.moi?'Tu as':esc(jp(e.p).name)+' a'} changé de tête.</b> Tout le mur est de nouveau possible.</p>`
          :`${TETE.tuile(W[e.x],0)}<p>${insec(e.t==='oui'?`<b>${e.p===v.moi?'Tu te cachais':esc(jp(e.p).name)+' se cachait'}</b> derrière ${W[e.x].nom}. Trouvé par ${AMB.noms(e.d)}${e.flair?', sur un coup de flair':''} !`:`<b>${e.d[0]===v.moi?'Tu croyais':esc(jp(e.d[0]).name)+(e.p===v.moi?' te croyait':' croyait')}</b> ${e.p===v.moi?'':esc(jp(e.p).name)+' '}derrière ${W[e.x].nom}. Raté !`)}</p>`}</li>`).join('')}</ul>
        ${verdict(ecran?g.E.some(e=>e.t==='oui')?'Bien vu !':'Le mur garde ses secrets.':this.bravo(v,n||0),n,hote('next','Continuer'))}`,opt)}
    const C=this.autres(v),regarde=x.c,sus=regarde?g.sus[regarde]:TETE.tous(),D=g.ph==='demande';
    /* la télé montre à tous les réponses, et les têtes encore possibles pour quelqu'un */
    if(ecran){const encore=new Set(C.flatMap(id=>g.sus[id])),avant=new Set(C.flatMap(id=>[...g.sus[id],...(g.T&&g.T[id]||[])]));
      return plateau(titre,`<h1 class="q">${D?`${esc(jp(g.s).name)} choisit une question`:TETE.Q[g.q][2]}</h1><div class="teter">${C.map(id=>`<div>${pav(jp(id),46)}<b>${esc(jp(id).name)}</b>${!D&&g.R[id]!=null?`<strong class="${g.R[id]?'o':'n'}">${g.R[id]?'Oui':'Non'}</strong>`:''}<span>${pl(g.sus[id].length,'tête')}</span></div>`).join('')}</div>
        ${TETE.affiches(W,i=>({bas:!encore.has(i),tombe:!D&&!encore.has(i)&&avant.has(i)}))}`,opt)}
    const mienTour=D&&g.s===v.moi,fini=!!g.ma,peut=!D&&!fini,
      cibles=`<div class="tetec" role="group" aria-label="Joueur à observer">${C.map(id=>`<button data-a="tetec" data-v="${esc(id)}" class="${id===regarde?'on':''}" aria-pressed="${id===regarde}">${pav(jp(id),44)}<span><b>${esc(jp(id).name)}</b><small>${pl(g.sus[id].length,'tête')}</small></span>${!D&&g.R[id]!=null?`<strong class="${g.R[id]?'o':'n'}">${g.R[id]?'Oui':'Non'}</strong>`:''}</button>`).join('')}</div>`,
      murs=TETE.affiches(W,i=>({clic:peut,bas:!sus.includes(i),tombe:!D&&regarde&&g.T[regarde]&&g.T[regarde].includes(i),on:peut&&x.t===i,mq:mienTour&&x.q!=null&&sus.includes(i)&&TETE.oui(W[i],x.q)}));
    if(D){const G=[...new Set(TETE.Q.map(q=>q[0]))];
      return plateau(titre,`<div class="tetet1"><h1 class="q">${mienTour?'Pose ta question':`${esc(jp(g.s).name)} choisit une question`}</h1>${carteMoi}</div>${cibles}${murs}
        ${mienTour?`<div class="teteq">${G.map(n=>`<section><h3>${n}</h3><div>${TETE.Q.map((q,i)=>q[0]===n?`<button data-a="teteq" data-v="${i}" class="${x.q===i?'on':''}" aria-pressed="${x.q===i}">${q[1]}</button>`:'').join('')}</div></section>`).join('')}</div>
        <div class="tetea"><button class="btn" data-a="teteok" ${x.q==null?'disabled':''}>${x.q==null?'Choisis une question':`Demander : ${insec(TETE.Q[x.q][2])}`}</button></div>`:`<p class="aide">En attendant, regarde qui peut encore se cacher où.</p>`}`,opt)}
    const change=!g.vu[v.moi]&&!g.grime.includes(v.moi)&&!!moi;
    return plateau(titre,`<div class="tetet1"><h1 class="q">${insec(TETE.Q[g.q][2])}</h1>${carteMoi}</div>${cibles}${murs}
      <div class="tetea">${fini?`<p>${g.ma.p?`Tu dénonces ${esc(jp(g.ma.p).name)}.`:g.ma.g?'Tu changes de tête à la fin du tour.':'Tu attends ton heure.'} Les autres se décident encore.</p>`
        :`<button class="btn" data-a="teteok" ${x.t==null?'disabled':''}>${x.t==null?'Touche une tête pour dénoncer':`${esc(jp(regarde).name)} est ${W[x.t].nom} !`}</button><button class="btn b2" data-a="teteattend">Attendre</button>${change?'<button class="lienb" data-a="tetegrime">Changer de tête (une seule fois)</button>':''}`}</div>`,opt)}
};
Object.assign(ACTIONS,(()=>{const choisir=f=>v=>{if(!S.tete)return;f(S.tete,v);SFX.jouer('valide');render()},dire=(t,v)=>{SFX.jouer('valide');envoyer({t,v})};
  return{tetec:choisir((x,v)=>{if(x.c!==v){x.c=v;x.t=null}}),tetet:choisir((x,v)=>x.t=x.t===+v?null:+v),teteq:choisir((x,v)=>x.q=+v),
    teteok(){const x=S.tete,g=S.view&&S.view.g;if(!x||!g)return;if(g.ph==='cache'&&x.t!=null)dire('tcache',x.t);else if(g.ph==='demande'&&x.q!=null)dire('tpose',x.q);else if(g.ph==='soupcon'&&x.t!=null)dire('tdenonce',[x.c,x.t])},
    teteattend:()=>dire('tattend'),tetegrime:()=>dire('tgrime')}})());
