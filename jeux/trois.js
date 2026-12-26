/* ====== Tout, un mot, rien ====== deux équipes, les Soleils et les Lunes, et les mêmes cartes pendant trois manches : on les fait
   deviner en disant tout, puis un seul mot, puis plus rien. Le principe vient d'un vieux jeu de salon ; les cartes sont dans jeux/mots-trois.js.
   Les équipes sont dans equipes.js. g.T : toutes les cartes ; g.R : celles qui restent dans la manche ; g.m : la manche, de 1 à 3. */
const MANCHES3=[['Tout','Dis tout ce que tu veux, sauf le nom écrit sur la carte.','Parle, sans dire le nom'],['Un mot','Les mêmes cartes, mais un seul mot par carte. Choisis-le bien.','Un seul mot'],['Rien','Toujours les mêmes cartes, et plus un mot : mime.','Mime, sans un mot']];
JEUX.trois={n:'Tout, un mot, rien',qui:'Dès 4 joueurs · 20 min',min:4,seuil:true,robots:false,tous:'ecrire',brut:true,
  d:'Deux équipes, trois manches, les mêmes cartes.',
  regles:'Dans la même pièce, les Soleils contre les Lunes. Fais deviner un maximum de cartes à ton équipe avant la fin du chrono. D’abord en disant tout, puis en un seul mot, puis en mimant. Ce sont toujours les mêmes cartes : retenez-les ! 100 points par carte trouvée.',
  opts:{n:24,temps:40,quoi:'mix'},
  champs:(o,h)=>champ('n','Cartes',o.n,[[16,'16'],[24,'24'],[32,'32'],[40,'40']],h)+champ('temps','Temps par passage',o.temps,[[30,'30 secondes'],[40,'40 secondes'],[60,'1 min']],h)+champ('quoi','Quelles cartes',o.quoi,[['mix','Les nôtres'],['deux','Moitié écrites par vous'],['perso','Toutes écrites par vous']],h),
  start(h,o){h.g={P:VUS.trier('trois',Q_TROIS.split('\n'),x=>x.split('|')[0]),nb:o.n,temps:o.temps,quoi:o.quoi,m:0,tr:0,rang:[0,0],pts:[[0,0],[0,0],[0,0]],best:{},i:0,n:3,mots:{}};EQ.former(h);phase('equipes',60000)},
  /* chaque écran retient les cartes de la partie */
  vu:g=>g.T3?[['trois',...g.T3]]:[],
  combien:(h,n)=>Math.min(6,Math.ceil(n/Math.max(1,joueurs(h).length))),
  next(h){const g=h.g;
    if(g.ph==='equipes'){if(g.quoi==='mix')return this.melange(h);g.aecrire=this.combien(h,g.quoi==='deux'?g.nb/2:g.nb);return phase('ecrire',120000)}
    if(g.ph==='ecrire')return this.melange(h);
    if(g.ph==='annonce')return this.passage(h);
    if(g.ph==='avant'){g.k++;return phase('parle',g.temps*1000)}
    if(g.ph==='parle')return this.bilan(h);
    if(g.ph==='reveal')return g.R.length?this.passage(h):this.manche(h)},
  melange(h){const g=h.g,cle=x=>BT.norm(x.split('|')[0]),T=[],vus=new Set();
    for(const x of shuffle(Object.values(g.mots).flat()).slice(0,g.quoi==='deux'?g.nb/2:g.nb))if(x&&!vus.has(cle(x))){vus.add(cle(x));T.push(x)}
    for(const x of g.P){if(T.length>=g.nb)break;if(!vus.has(cle(x))){vus.add(cle(x));T.push(x)}}
    g.T=T;g.k=0;this.manche(h)},
  manche(h){const g=h.g;if(g.m>=3)return this.finir(h);g.m++;g.i=g.m;g.R=shuffle(g.T.map((_,i)=>i));phase('annonce',9000)},
  /* une équipe après l'autre, et dans chaque équipe chacun son tour. Quelqu'un arrivé en route rejoint l'équipe la moins nombreuse. */
  passage(h){const g=h.g;EQ.rejoindre(h,[this.total(g,0),this.total(g,1)]);
    if(EQ.la(h,0).length<1||EQ.la(h,1).length<1)return this.finir(h);
    const t=g.t=g.tr++%2,L=EQ.la(h,t),A=EQ.la(h,1-t);g.s=L[g.rang[t]++%L.length];g.a=A[g.rang[1-t]%A.length];g.log=[];g.gain={};g.fautes=0;phase('avant',45000)},
  total:(g,t)=>g.pts.reduce((s,x)=>s+x[t],0)*100,
  bilan(h){const g=h.g,n=g.log.filter(x=>x.ok).length;g.pts[g.m-1][g.t]+=n;if(n)EQ.points(h,g.t,100*n);
    const b=g.best[g.s]||0;if(n>b)g.best[g.s]=n;g.vide=!g.R.length;phase('reveal',g.vide?14000:10000)},
  finir:()=>phase('fin'),
  pret:(h,id)=>h.g.ph!=='ecrire'||!!h.g.mots[id],
  act(h,p,a){const g=h.g;
    if(g.ph==='equipes'){const x=EQ.act(h,p,a);return x==='go'?this.next(h):x}
    if(a.t==='mots'&&g.ph==='ecrire'&&!g.mots[p.id]){if(!Array.isArray(a.v))return false;g.mots[p.id]=a.v.slice(0,g.aecrire).map(x=>AMB.propre(String(x||'').replace(/[|\u0000-\u001f]/g,' '),34)).filter(Boolean);return}
    if(a.t==='go'&&g.ph==='avant'&&p.id===g.s)return this.next(h);
    if(g.ph!=='parle'||+a.v!==g.k||!g.R.length)return false;
    const c=g.R[0],x=g.T[c].split('|')[0];
    if(a.t==='trouve'&&p.id===g.s){g.R.shift();g.log.push({x,ok:1});g.k++;if(!g.R.length)this.next(h);return}
    if(a.t==='passe'&&p.id===g.s&&g.R.length>1||a.t==='faute'&&p.id===g.a){g.R.push(g.R.shift());g.log.push({x,f:a.t==='faute'?1:0});g.k++;return}
    return false},
  remplace:EQ.remplace,
  view(h,pid){const g=h.g,o={i:g.m||0,n:3,m:g.m,...EQ.vue(h,pid,[this.total(g,0),this.total(g,1)])};
    if(g.T)o.nT=g.T.length;
    if(g.ph==='fin'){const m=Object.entries(g.best).filter(([id])=>hj(id)).sort((a,b)=>b[1]-a[1])[0];Object.assign(o,EQ.fin(o.tot));o.pts=g.pts;if(m)o.best={id:m[0],n:m[1]};if(g.T)o.T3=g.T.map(x=>x.split('|')[0]);return AMB.fin(h,o)}
    if(g.ph==='ecrire')return Object.assign(o,{nm:g.aecrire,ma:g.mots[pid]?1:null,ok:joueurs(h).map(p=>p.id).filter(id=>this.pret(h,id))});
    if(g.ph==='equipes')return o;
    if(g.ph==='annonce')return Object.assign(o,{t:'trois'+g.m,reste:g.R.length});
    Object.assign(o,{t:g.t,s:g.s,a:g.a,reste:g.R.length});if(g.ph==='avant')return o;
    o.k=g.k;
    /* la carte ne part que chez la personne qui fait deviner et chez son arbitre */
    if(g.ph==='parle'){o.log=g.log.map(x=>x.ok||pid===g.s||pid===g.a?x:{f:x.f});if((pid===g.s||pid===g.a)&&g.R.length)o.c=g.T[g.R[0]].split('|')}
    else Object.assign(o,{log:g.log.map(x=>x.ok?x:{f:x.f}),gain:g.gain,vide:g.vide,encore:!g.vide||g.m<3});return o},
  titreAnnonce:g=>`Manche ${g.m} : ${MANCHES3[g.m-1][0].toLowerCase()}`,regleAnnonce:g=>MANCHES3[g.m-1][1],
  dit:(v,g)=>g.ph==='equipes'?'troisequipes':g.ph==='avant'?'troisavant'+g.t:g.ph==='reveal'?g.log.filter(x=>x.ok).length>=5?'troisfort':g.log.some(x=>x.ok)?'partage':'personne':'',
  bravo:(v,n)=>v.g.s===v.moi?(n?'Quelle prestation !':'Ils n’ont rien compris…'):n?'Bien joué, l’équipe !':v.g.moi===v.g.t?'Rien trouvé cette fois.':'C’était leur tour.',
  main(v,T){const g=v.g;if(g.ph==='equipes')return EQ.attente(v,T);
    if(g.ph==='ecrire'&&g.ma)return T.attente(v,'C’est envoyé','Les autres écrivent encore.');
    if(['avant','parle'].includes(g.ph)&&g.s!==v.moi&&(g.a!==v.moi||g.ph==='avant')){const mien=g.moi===g.t;return T.attente(v,mien?(g.ph==='avant'?'Prépare-toi':'Crie ta réponse !'):g.a===v.moi?'Tu vas arbitrer':'Écoute et retiens',mien?`${esc(jp(g.s).name)} fait deviner. ${MANCHES3[g.m-1][2]}.`:'Ce sont les autres qui jouent, mais les cartes vont revenir.')}},
  apres(v){const g=v.g,n=(g.log||[]).length;if(g.ph==='parle'&&U.nl!=null&&n>U.nl){const d=g.log[n-1];SFX.jouer(d.ok?'bon':d.f?'rate':'neutre')}U.nl=n},
  envoie:()=>envoyer({t:'mots',v:[...document.querySelectorAll('[data-nom3]')].map(x=>x.value)}),

  render(v){const g=v.g,m=g.m?MANCHES3[g.m-1]:null,toi=g.s===v.moi,arb=g.a===v.moi,s=g.s&&esc(jp(g.s).name),opt={actif:g.s,ok:g.ok,gain:g.gain,cl:'trois'},t=m?`Manche ${g.m} · ${m[0]}`:'';
    if(g.ph==='fin')return finPartie(v,`<section class="pan p3"><h3>Manche par manche</h3><table><tr><th></th>${EQUIPES.map(e=>`<th>${e[0]}</th>`).join('')}</tr>${g.pts.map((p,i)=>`<tr><th>${MANCHES3[i][0]}</th><td>${p[0]}</td><td>${p[1]}</td></tr>`).join('')}</table></section>${g.best?`<section class="pan prix drole"><h3>Le passage record</h3>${pav(jp(g.best.id),92)}<p class="gros">${esc(jp(g.best.id).name)}</p><p>${pl(g.best.n,'carte')} d’un coup</p></section>`:''}`);
    if(g.ph==='annonce')return `<div class="annonce m3"><div><p>Manche ${g.m} sur 3</p><h1>${m[0]}</h1><p class="regle1">${m[1]}</p>${hote('next','On y va')}</div>${duo('large')}</div>`;
    if(g.ph==='equipes')return EQ.ecran(v,'trois');
    if(g.ph==='ecrire')return plateau('Vos cartes',v.ecran?'<h1 class="q">Écrivez les cartes de la partie</h1><p class="consigne">Des gens connus de tous : célébrités, héros, amis, voisins de palier…</p>':g.ma?'<h1 class="q">C’est envoyé</h1><p class="aide">Les autres écrivent encore.</p>':
      `<h1 class="q">Écris ${g.nm>1?g.nm+' noms':'un nom'} que tout le monde connaît</h1><p class="aide">Célébrités, héros, amis… Toute la table va devoir les faire deviner.</p><form id="nom3f" class="bacf">${Array.from({length:g.nm},(_,i)=>`<label for="nom3${i}">Carte ${i+1}<input id="nom3${i}" data-nom3 maxlength="34" autocomplete="off" enterkeyhint="${i<g.nm-1?'next':'done'}"></label>`).join('')}<button class="btn grand">Envoyer</button></form>`,opt);
    const n=g.log?g.log.filter(x=>x.ok).length:0,reste=`<p class="reste3"><b>${g.reste}</b> ${g.reste>1?'cartes':'carte'} dans la pile</p>`;
    if(g.ph==='avant')return plateau(t,`<div class="sellette">${pav(jp(g.s),110)}</div><h1 class="q">${toi?'À toi de faire deviner':`${s} fait deviner`}</h1><p class="consigne">${toi?m[1]:arb?'Tu es l’arbitre : tu verras les cartes. Signale chaque faute.':g.moi===g.t?'C’est ton équipe ! Crie tes réponses.':v.ecran?`Aux ${EQUIPES[g.t][0].slice(4)} de trouver. ${m[2]}.`:'Écoute et retiens : les cartes vont revenir.'}</p>${toi?'<div class="row"><button class="btn grand" data-a="go">C’est parti</button></div>':''}${reste}${v.ecran?EQ.camps(v):''}`,opt);
    const log=`<ul class="cartes">${g.log.filter(x=>x.ok).slice(g.ph==='parle'?-6:0).map(x=>`<li class="ok"><b>${esc(x.x)}</b></li>`).join('')}</ul>`;
    if(g.ph==='reveal'){const f=g.log.filter(x=>x.f).length;return plateau(t,`<h1 class="q">${g.vide?`La pile est vide, fin de la manche ${g.m} !`:n?`${pl(n,'carte')} pour ${EQUIPES[g.t][0].replace('Les','les')}`:'Rien de trouvé'}</h1>${log}${f?`<p class="aide">${pl(f,'faute')} signalée${f>1?'s':''}.</p>`:''}${EQ.camps(v)}${verdict(v.ecran?(g.vide?'Les mêmes cartes reviennent à la manche suivante.'.replace(/.*/,x=>g.m<3?x:'Place aux résultats.'):`Encore ${pl(g.reste,'carte')} dans la pile.`):this.bravo(v,g.gain[v.moi]),g.gain[v.moi],hote('next',!g.vide?'Au tour des autres':g.m<3?'Manche suivante':'Voir les résultats'))}`,opt)}
    if(!g.c)return plateau(t,`<h1 class="q">${s} fait deviner</h1><p class="consigne">${v.ecran?m[2]+'.':g.moi===g.t?`C’est ton équipe, crie tes réponses ! ${m[2]}.`:'Écoute et retiens : les cartes vont revenir.'}</p><p class="gros compteur"><b>${n}</b> ${n>1?'trouvées':'trouvée'}</p>${log}${v.ecran?EQ.camps(v):''}`,opt);
    const carte=`<div class="carte c3"><span>${m[2]}</span><strong class="${g.c[0].length>16?'long':''}">${insec(esc(g.c[0]))}</strong>${g.c[1]?`<em>${insec(esc(g.c[1]))}</em>`:''}</div>`;
    return plateau(t,arb?`${carte}<button class="buzz" data-a="faute" data-v="${g.k}">Faute !</button><p class="aide">${['Le nom, ou un mot de la même famille, a été dit.','Plus d’un mot, ou un geste.','Un mot ou un bruit.'][g.m-1]}</p>`:`${carte}<button class="trouve3" data-a="trouve" data-v="${g.k}">Trouvé !</button><div class="row bas3"><button class="btn b2" data-a="passe" data-v="${g.k}" ${g.reste<2?'disabled':''}>Passer</button><p class="reste3"><b>${n}</b> ${n>1?'trouvées':'trouvée'}, <b>${g.reste}</b> dans la pile</p></div>`,opt)}
};
['trouve','faute'].forEach(t=>ACTIONS[t]=v=>envoyer({t,v}));
document.addEventListener('submit',e=>{if(e.target.id==='nom3f'){SFX.jouer('valide');JEUX.trois.envoie()}});
document.addEventListener('keydown',e=>{const x=e.target;if(!x.dataset||x.dataset.nom3==null||e.key!=='Enter')return;const n=$('#nom3'+(+x.id.slice(4)+1));if(n){e.preventDefault();n.focus()}});
