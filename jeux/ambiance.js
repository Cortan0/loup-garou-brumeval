/* ====== Les jeux d'ambiance ====== écrire, parler, mimer, relever des défis. Le contenu est dans jeux/mots-ambiance.js.
   En plus de ce que décrit salon.js, un jeu peut fournir : main(v,T), l'écran de la manette (rien = render) ; bravo(v,n), le mot du
   résultat sur la manette ; dit(v,g), la réplique de Midi et Minuit ; lit(v,g), le texte qu'ils lisent ; brut, un verdict repris tel quel sur la télé. */
const AMB=(()=>{
  const plus=(g,id,n)=>{if(!n)return;points(hj(id),n);g.gain[id]=(g.gain[id]||0)+n};
  const propre=(x,n)=>{x=String(x||'').trim().replace(/\s+/g,' ').replace(/\.$/,'').slice(0,n);return x&&x[0].toUpperCase()+x.slice(1)};
  const fin=(h,o)=>Object.assign(o,{scores:Object.fromEntries(h.players.map(p=>[p.id,p.partie||0]))});
  /* chacun passe à son tour, dans un ordre tiré au sort, le même à chaque tour de table */
  const passages=(h,n)=>{const J=shuffle(joueurs(h).map(p=>p.id));return Array.from({length:n},()=>J).flat()};
  const suivant=g=>{while(g.i<g.L.length&&!(hj(g.L[g.i])&&online(g.L[g.i])))g.i++;return g.i<g.L.length?g.L[g.i++]:null};
  const tousEcrit=(h,o)=>joueurs(h).every(p=>o[p.id]!=null);
  const et=N=>N.length>1?N.slice(0,-1).join(', ')+' et '+N[N.length-1]:N[0]||'';
  const noms=L=>et(L.map(id=>id===S.view.moi?'toi':esc(jp(id).name)));
  return{plus,propre,fin,passages,suivant,tousEcrit,et,noms}
})();

/* ====== Petit bac ====== une lettre, cinq catégories */
JEUX.bac={n:'Petit bac',qui:'Dès 2 joueurs · 10 min',min:2,robots:false,tous:'controle',
  d:'Une lettre, cinq catégories, et vite.',
  regles:'Trouvez un mot par catégorie avec la lettre tirée au sort. Dès que quelqu’un a tout rempli, il reste 15 secondes aux autres. Ensuite, vous contestez les réponses douteuses. 100 points si tu es seul à avoir eu l’idée, 50 si vous êtes plusieurs.',
  opts:{n:3,temps:75},
  champs:(o,h)=>champ('n','Manches',o.n,[[2,'2'],[3,'3'],[5,'5']],h)+champ('temps','Temps par manche',o.temps,[[45,'45 secondes'],[75,'1 min 15'],[120,'2 min']],h),
  start(h,o){h.g={C:VUS.trier('bac',Q_BAC.split('\n')).slice(0,o.n*5),A:[...new Set(shuffle([...L_BAC]))],n:o.n,i:0,temps:o.temps};this.tour(h)},
  vu:g=>[['bac',...g.c]],
  tour(h){const g=h.g;if(g.i>=g.n)return phase('fin');g.l=g.A[g.i++];g.c=g.C.splice(0,5);g.mots={};g.fini=[];g.non={};g.dac=[];g.gain={};phase('ecrire',g.temps*1000)},
  next(h){const g=h.g;if(g.ph==='ecrire')phase('controle',75000);else if(g.ph==='reveal')this.tour(h);
    else if(g.ph==='controle'){this.table(h).forEach(L=>L.forEach(r=>AMB.plus(g,r.p,r.pts)));phase('reveal',15000)}},
  /* la première lettre, sans tenir compte de l'article */
  lettre:x=>(BT.norm(x).replace(/^(le|la|les|l|un|une|des|du|de la|de l) (?=\w)/,'')[0]||'').toUpperCase(),
  /* pour chaque catégorie, les réponses et ce qu'elles valent. Il faut plus de la moitié des autres joueurs pour en refuser une. */
  table(h){const g=h.g,nb=joueurs(h).length-1;return g.c.map((_,k)=>{
    const L=h.players.filter(p=>g.mots[p.id]&&g.mots[p.id][k]).map(p=>{const x=g.mots[p.id][k],N=g.non[k+'|'+p.id]||[],lettre=this.lettre(x)===g.l;return{p:p.id,x,n:N.length,N,lettre,ok:lettre&&!(N.length*2>nb)}});
    L.forEach(r=>r.pts=!r.ok?0:L.some(q=>q!==r&&q.ok&&BT.pareil(q.x,r.x))?50:100);return L})},
  pret:(h,id)=>h.g.ph!=='controle'||h.g.dac.includes(id),
  act(h,p,a){const g=h.g;
    if(a.t==='bac'&&g.ph==='ecrire'&&!g.fini.includes(p.id)){if(!Array.isArray(a.v))return false;g.mots[p.id]=g.c.map((_,k)=>AMB.propre(a.v[k],40));if(!a.fini)return false;
      g.fini.push(p.id);if(joueurs(h).every(q=>g.fini.includes(q.id)))return this.next(h);
      if(g.stop!==g.i&&g.mots[p.id].every(x=>x)){g.stop=g.i;g.end=Math.min(g.end,Date.now()+15000)}return}
    if(a.t==='non'&&g.ph==='controle'){const[k,id]=String(a.v).split('|');if(!g.c[+k]||id===p.id||!g.mots[id]||!g.mots[id][+k])return false;const c=+k+'|'+id,N=g.non[c]=g.non[c]||[];if(N.includes(p.id))N.splice(N.indexOf(p.id),1);else N.push(p.id);return}
    if(a.t==='dac'&&g.ph==='controle'&&!g.dac.includes(p.id)){g.dac.push(p.id);return}
    return false},
  view(h,pid){const g=h.g,o={i:g.i,n:g.n,l:g.l,c:g.c};if(g.ph==='fin')return AMB.fin(h,o);
    if(g.ph==='ecrire')return Object.assign(o,{ma:g.mots[pid]||null,fini:g.fini.includes(pid),stop:g.stop===g.i,ok:g.fini});
    o.R=this.table(h).map(L=>L.map(r=>({p:r.p,x:r.x,n:r.n,lettre:r.lettre,ok:r.ok,moi:r.N.includes(pid),pts:g.ph==='reveal'?r.pts:null})));
    if(g.ph==='controle')o.ok=g.dac;else o.gain=g.gain;return o},
  /* pendant qu'on écrit, on ne redessine que les joueurs */
  maj(v){const g=v.g;if(g.ph!=='ecrire'||!$('#bacf')||g.fini)return false;const p=$('#pup');if(p)RACCORD.tout(p,pupitres(v,{ok:g.ok}));const s=$('#bacs');if(s&&g.stop)s.textContent=this.vite;return true},
  vite:'Quelqu’un a tout rempli : plus que quelques secondes !',
  envoie:fini=>envoyer({t:'bac',fini,v:[...document.querySelectorAll('[data-bac]')].map(x=>x.value)}),
  main:(v,T)=>v.g.ph==='ecrire'&&v.g.fini?T.attente(v,'C’est rendu','Les autres écrivent encore.'):v.g.ph==='controle'&&v.g.ok.includes(v.moi)?T.attente(v,'C’est noté','On attend l’avis des autres.'):'',
  dit:(v,g)=>g.ph==='ecrire'?'baclettre':g.ph==='controle'?'baccontrole':g.ph==='reveal'?Object.keys(g.gain).length?'partage':'personne':'',
  bravo:(v,n)=>n>=400?'Quelle inspiration !':n?'De bonnes idées !':'La page blanche…',
  render(v){const g=v.g;if(g.ph==='fin')return finPartie(v);const L=`<strong class="lettre">${g.l}</strong>`;
    if(g.ph==='ecrire'){if(v.ecran)return plateau(`Manche ${g.i}`,`<div class="bact">${L}<h1 class="q">Un mot par catégorie</h1></div><ol class="bacl">${g.c.map(c=>`<li>${esc(insec(c))}</li>`).join('')}</ol>`,{ok:g.ok});
      return plateau(`Manche ${g.i}`,`<div class="bact">${L}<p id="bacs" role="status">${g.fini?'C’est rendu. Les autres écrivent encore…':g.stop?this.vite:'Chaque mot doit commencer par cette lettre.'}</p></div>
        <form id="bacf" class="bacf">${g.c.map((c,k)=>`<label for="bac${k}">${esc(insec(c))}<input id="bac${k}" data-bac="${k}" maxlength="40" autocomplete="off" spellcheck="false" enterkeyhint="${k<4?'next':'done'}" placeholder="${g.l}…" value="${esc(g.ma&&g.ma[k]||'')}" ${g.fini?'disabled':''}></label>`).join('')}<button class="btn grand" ${g.fini?'disabled':''}>J’ai fini</button></form>`,{ok:g.ok})}
    const rv=g.ph==='reveal';
    return plateau(`Manche ${g.i}`,`<div class="bact">${L}<h1 class="q">${rv?'Le compte est fait':v.ecran?'Une réponse douteuse ? Contestez-la':'Touche les réponses que tu refuses'}</h1></div>
      <div class="bacr ${rv?'rendu':''}">${g.R.map((R,k)=>`<section><h3>${esc(insec(g.c[k]))}</h3><div>${R.map(r=>`<button data-a="non" data-v="${k}|${esc(r.p)}" class="${r.ok?'':'refus'} ${r.moi?'conteste':''}" ${rv||v.ecran||r.p===v.moi||!r.lettre?'disabled':''} aria-pressed="${r.moi}">${pav(jp(r.p),36)}<span>${esc(r.x)}</span>${rv?`<b>${r.pts||0}</b>`:!r.lettre?'<small>mauvaise lettre</small>':r.n?`<small>${r.n} contre</small>`:''}</button>`).join('')||'<em>Personne n’a trouvé.</em>'}</div></section>`).join('')}</div>
      ${rv?verdict(g.gain[v.moi]?'De bonnes idées !':'Rien pour toi cette fois.',g.gain[v.moi],hote('next',g.i<g.n?'Manche suivante':'Voir les résultats')):v.ecran?'':`<div class="row"><button class="btn" data-a="dac" ${g.ok.includes(v.moi)?'disabled':''}>${g.ok.includes(v.moi)?'On attend les autres':'Le reste me va'}</button></div>`}`,{ok:g.ok,gain:g.gain,cl:'large'})}
};
let bacT=null;
document.addEventListener('input',e=>{if(e.target.dataset.bac==null)return;clearTimeout(bacT);bacT=setTimeout(()=>JEUX.bac.envoie(false),250)});
document.addEventListener('keydown',e=>{const k=e.target.dataset&&e.target.dataset.bac;if(k==null||e.key!=='Enter')return;const n=$('#bac'+(+k+1));if(n){e.preventDefault();n.focus()}});
document.addEventListener('submit',e=>{if(e.target.id==='bacf'){clearTimeout(bacT);SFX.jouer('valide');JEUX.bac.envoie(true)}});

/* ====== Le mot interdit et Mimes ====== une personne fait deviner à voix haute, ou sans un mot, autant de cartes que possible.
   L'appli tient les cartes, le chrono et le compte : les réponses se crient dans la pièce, ou au téléphone. */
const aDeviner=o=>Object.assign({robots:false,seuil:true,tous:null,brut:true,
  champs:(p,h)=>champ('tours','Passages par joueur',p.tours,[[1,'1'],[2,'2'],[3,'3']],h)+champ('temps','Temps par passage',p.temps,[[45,'45 secondes'],[60,'1 min'],[90,'1 min 30']],h),
  start(h,p){h.g={L:AMB.passages(h,p.tours),M:VUS.trier(o.cle,o.cartes(),x=>x.split('|')[0]),k:-1,i:0,temps:p.temps};this.tour(h)},
  vu:g=>{const M=(g.log||[]).map(x=>x.x);if(g.mot)M.push(g.mot);return M.length?[[o.cle,...M]]:[]},
  tour(h){const g=h.g;g.s=AMB.suivant(g);const J=joueurs(h).map(p=>p.id);if(!g.s||J.length<this.min)return phase('fin');
    g.a=o.arbitre?J[(J.indexOf(g.s)+1)%J.length]:null;g.log=[];g.gain={};phase('avant',45000)},
  next(h){const g=h.g;if(g.ph==='avant'){g.k++;phase('parle',g.temps*1000)}else if(g.ph==='parle')phase('reveal',14000);else if(g.ph==='reveal')this.tour(h)},
  pret:()=>true,
  act(h,p,a){const g=h.g;if(g.ph==='avant'&&a.t==='go'&&p.id===g.s)return this.next(h);if(g.ph!=='parle')return false;
    const[k,id]=String(a.v).split('|');if(+k!==g.k)return false;const x=g.M[g.k%g.M.length].split('|')[0];
    if(a.t==='oui'&&p.id===g.s&&hj(id)&&id!==g.s&&id!==g.a){AMB.plus(g,id,100);AMB.plus(g,g.s,50);g.log.push({x,p:id})}
    else if(a.t==='passe'&&p.id===g.s)g.log.push({x,r:'passe'});
    else if(a.t==='buzz'&&p.id===g.a)g.log.push({x,r:'interdit'});else return false;
    g.k++},
  view(h,pid){const g=h.g,v={i:g.i,n:g.L.length,s:g.s,a:g.a};if(g.ph==='fin')return AMB.fin(h,v);v.log=g.log;
    if(g.ph==='parle'){v.k=g.k;if(pid===g.s||pid===g.a){const c=g.M[g.k%g.M.length].split('|');v.mot=c[0];v.non=c.slice(1)}}if(g.ph==='reveal')v.gain=g.gain;return v},
  dit:(v,g)=>g.ph==='avant'?o.cle+'avant':g.ph==='reveal'?g.log.some(x=>x.p)?'bravoequipe':'personne':'',
  bravo:(v,n)=>v.g.s===v.moi?(n?'Bien joué, tout le monde a compris !':'Personne n’a compris…'):v.g.a===v.moi?'Merci pour l’arbitrage !':n?'Tu as trouvé !':'Les autres ont été plus vifs.',
  main(v,T){const g=v.g;if(g.s===v.moi||g.a===v.moi)return '';return T.attente(v,g.ph==='avant'?'Prépare-toi':o.devine,`${esc(jp(g.s).name)} ${o.verbe}. Le premier qui trouve marque 100 points.`)},
  apres(v){const n=(v.g.log||[]).length;if(v.g.ph==='parle'&&U.nl!=null&&n>U.nl){const d=v.g.log[n-1];SFX.jouer(d.p?'bon':d.r==='interdit'?'rate':'neutre')}U.nl=n},
  render(v){const g=v.g;if(g.ph==='fin')return finPartie(v);const s=esc(jp(g.s).name),toi=g.s===v.moi,arb=g.a===v.moi,n=g.log.filter(x=>x.p).length,opt={actif:g.s,gain:g.gain};
    const log=L=>`<ul class="cartes">${L.map(x=>`<li class="${x.p?'ok':x.r}"><b>${esc(x.x)}</b><span>${x.p?`${pav(jp(x.p),30)} ${esc(jp(x.p).name)}`:x.r==='passe'?'Passé':'Mot interdit dit'}</span></li>`).join('')}</ul>`;
    if(g.ph==='avant')return plateau(`Passage ${g.i}`,`<div class="sellette">${pav(jp(g.s),120)}</div><h1 class="q">${toi?o.toi:`${s} ${o.verbe}`}</h1>
      <p class="consigne">${toi?o.aide:arb?o.arbitre:o.autres}</p>${g.a&&!arb&&!toi?`<p class="aide">${esc(jp(g.a).name)} surveille les mots interdits.</p>`:''}${toi?'<div class="row"><button class="btn grand" data-a="go">C’est parti</button></div>':''}`,opt);
    if(g.ph==='reveal')return plateau(`Passage ${g.i}`,`<h1 class="q">${n?`${pl(n,o.unite)} ${n>1?'trouvés':'trouvé'}`:'Rien de trouvé'}</h1>${log(g.log)}${verdict(n?`${toi?'Tu as':s+' a'} fait deviner ${pl(n,o.unite)}.`:'Ce sera mieux au prochain passage.',g.gain[v.moi],hote('next',g.i<g.n?'Au suivant':'Voir les résultats'))}`,opt);
    if(!toi&&!arb)return plateau(`Passage ${g.i}`,`<h1 class="q">${s} ${o.verbe}</h1><p class="gros compteur"><b>${n}</b> ${n>1?'trouvés':'trouvé'}</p>${log(g.log.slice(-4).reverse())}`,opt);
    const carte=`<div class="carte"><strong class="${g.mot.length>16?'long':''}">${esc(g.mot)}</strong>${g.non.length?`<ul>${g.non.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}</div>`;
    return plateau(`Passage ${g.i}`,arb?`${carte}<button class="buzz" data-a="buzz" data-v="${g.k}">Mot interdit !</button>`:`${carte}<div class="trouveurs"><p>Qui a trouvé ?</p><div>${v.players.filter(p=>p.on&&p.id!==g.s&&p.id!==g.a).map(p=>`<button data-a="oui" data-v="${g.k}|${esc(p.id)}">${pav(p,46)}<b>${esc(p.name)}</b></button>`).join('')}</div><button class="btn b2" data-a="passe" data-v="${g.k}">Passer cette carte</button></div>`,opt)}
},o.jeu);
JEUX.interdit=aDeviner({cle:'interdit',cartes:()=>Q_INTERDIT.split('\n'),unite:'mot',verbe:'fait deviner',devine:'Écoute et crie !',toi:'À toi de faire deviner',
  aide:'Fais deviner le mot à voix haute, sans dire les quatre mots interdits ni un mot de la même famille.',arbitre:'Tu surveilles : appuie dès que tu entends un mot interdit.',autres:'Écoutez bien, et criez le mot dès que vous l’avez.',
  jeu:{n:'Le mot interdit',qui:'Dès 3 joueurs · 10 min',min:3,opts:{tours:1,temps:60},d:'Fais deviner sans dire ce qu’il ne faut pas.',
    regles:'À voix haute, dans la même pièce ou au téléphone. Une personne fait deviner un maximum de mots avant la fin du chrono, sans dire les quatre mots interdits, et une autre surveille. 100 points pour qui trouve, 50 pour qui fait deviner.'}});
JEUX.mimes=aDeviner({cle:'mimes',cartes:()=>Q_MIMES.split('\n'),unite:'mime',verbe:'mime',devine:'Regarde et crie !',toi:'À toi de mimer',
  aide:'Pose ton téléphone à portée de main. Pas un mot, pas un bruit.',autres:'Regardez bien, et criez dès que vous avez une idée.',
  jeu:{n:'Mimes',qui:'Dès 3 joueurs · 10 min',min:3,opts:{tours:1,temps:60},d:'Debout ! Tout avec le corps, rien avec la voix.',
    regles:'Ça se passe dans la pièce. Une personne mime ce que son écran lui montre, sans parler, et les autres crient leurs idées. Elle touche le nom de qui a trouvé, et la carte suivante arrive. 100 points pour qui trouve, 50 pour qui mime.'}});
['go','oui','passe','buzz','non','dac','fait'].forEach(t=>ACTIONS[t]=v=>{if(t!=='oui'&&t!=='buzz')SFX.jouer('valide');envoyer({t,v})});

/* ====== Qui a écrit ça ? ====== des réponses anonymes, un auteur à démasquer, et Minuit qui en glisse une */
JEUX.ecrit={n:'Qui a écrit ça ?',qui:'Dès 3 joueurs · 15 min',min:3,robots:false,tous:'vote',
  d:'Des réponses anonymes. À vous de trouver l’auteur.',
  regles:'Tout le monde complète la même phrase en secret, et Minuit glisse parfois la sienne. Les réponses s’affichent une par une : trouvez qui a écrit quoi. 100 points par auteur démasqué, 50 pour l’auteur à chaque ami trompé.',
  opts:{n:3},champs:(o,h)=>champ('n','Phrases',o.n,[[2,'2'],[3,'3'],[5,'5'],[8,'8']],h),
  start(h,o){h.g={Q:VUS.trier('ecrit',Q_ECRIT.split('\n'),x=>x.split('|')[0]).slice(0,o.n),i:0,lu:{}};this.tour(h)},
  vu:g=>[['ecrit',g.q]],
  tour(h){const g=h.g;if(g.i>=g.Q.length)return phase('fin');[g.q,g.piege]=g.Q[g.i++].split('|');g.tx={};g.A=null;g.gain={};phase('ecrire',90000)},
  next(h){const g=h.g;
    if(g.ph==='ecrire'){const E=shuffle(Object.keys(g.tx).filter(id=>hj(id)));if(!E.length)return this.tour(h);
      /* cinq réponses au plus, d'abord celles des joueurs les moins lus. Celle de Minuit se mêle aux autres, et l'une reste secrète :
         on ne peut donc pas finir par élimination. */
      E.sort((a,b)=>(g.lu[a]||0)-(g.lu[b]||0));const A=shuffle([...E.slice(0,5).map(p=>({p,x:g.tx[p]})),{p:'minuit',x:g.piege}]);if(A.length>3)A.pop();
      A.forEach(a=>g.lu[a.p]=(g.lu[a.p]||0)+1);g.A=A;g.z=0;this.montrer(h)}
    else if(g.ph==='vote'){const a=g.A[g.z];g.gain={};for(const id in g.rep)if(id!==a.p){if(g.rep[id]===a.p)AMB.plus(g,id,100);else if(a.p!=='minuit')AMB.plus(g,a.p,50)}phase('reveal',10000)}
    else if(g.ph==='reveal'){if(++g.z<g.A.length)this.montrer(h);else this.tour(h)}},
  montrer(h){h.g.rep={};phase('vote',30000)},
  pret:(h,id)=>h.g.ph!=='vote'||!!h.g.rep[id],
  act(h,p,a){const g=h.g;if(a.t!=='rep')return false;
    if(g.ph==='ecrire'){const x=AMB.propre(a.v,90);if(!x)return false;g.tx[p.id]=x;if(AMB.tousEcrit(h,g.tx))this.next(h);return}
    if(g.ph==='vote'){if(a.v===p.id||a.v!=='minuit'&&!hj(a.v))return false;g.rep[p.id]=a.v;return}return false},
  view(h,pid){const g=h.g,o={i:g.i,n:g.Q.length};if(g.ph==='fin')return AMB.fin(h,o);o.q=g.q;
    if(g.ph==='ecrire')return Object.assign(o,{ma:g.tx[pid]||null,ok:Object.keys(g.tx)});
    const a=g.A[g.z];Object.assign(o,{x:a.x,z:g.z+1,m:g.A.length,mien:a.p===pid,ma:g.rep[pid]||null,encore:g.z<g.A.length-1,ok:g.ph==='vote'?Object.keys(g.rep):[]});
    if(g.ph==='reveal')Object.assign(o,{p:a.p,rep:g.rep,gain:g.gain});return o},
  lit:(v,g)=>g.ph==='ecrire'?g.q:'',
  dit:(v,g)=>g.ph==='vote'&&g.z===1?'ecritvote':g.ph==='reveal'?g.p==='minuit'?'ecritminuit':Object.keys(g.gain).some(k=>k!==g.p)?'partage':'personne':'',
  bravo:(v,n)=>v.g.mien?(n?'Tu les as bien eus !':'On te reconnaît entre mille.'):n?'Démasqué !':'Ce n’était pas ça.',
  main:(v,T)=>v.g.ph==='ecrire'&&v.g.ma?T.envoye(v,v.g.ma,-1):'',
  render(v){const g=v.g,rv=g.ph==='reveal';if(g.ph==='fin')return finPartie(v);const q=`<p class="phrase">${esc(insec(g.q))}</p>`;
    if(g.ph==='ecrire')return plateau(`Phrase ${g.i}`,`<h1 class="q ${g.q.length>45?'long':''}">${esc(insec(g.q))}</h1>${g.ma?`<p class="secret">Ta réponse <strong>${esc(g.ma)}</strong></p><p class="aide">Tu peux la changer tant que les autres écrivent.</p>`:v.ecran?'<p class="consigne">Répondez en secret, à votre façon.</p>':'<p class="aide">Personne ne saura tout de suite que c’est toi.</p>'}${saisie('ecrin',g.ma?'Une autre réponse':'Ta réponse',90)}`,{ok:g.ok});
    const vote=(id,tete,nom)=>{const par=rv?v.players.filter(p=>g.rep[p.id]===id):[];return `<button data-a="rep" data-v="${esc(id)}" ${rv?'disabled':''} class="${rv&&g.p===id?'bon':''} ${g.ma===id?'on':''}" aria-pressed="${g.ma===id}">${tete}<b>${nom}</b>${rv?`<span class="qui">${par.map(p=>pav(p,26)).join('')}</span>`:''}</button>`};
    const auteur=g.p==='minuit'?'Minuit':g.p===v.moi?'toi':g.p&&esc(jp(g.p).name);
    return plateau(`Réponse ${g.z} sur ${g.m}`,`${q}<h1 class="q cite ${g.x.length>45?'long':''}">« ${esc(g.x)} »</h1>
      <div class="gens ecritg ${rv?'fini':''}">${v.players.filter(p=>p.id!==v.moi||rv).map(p=>vote(p.id,pav(p,72),esc(p.name))).join('')}${vote('minuit',`<i class="lunev">${visage('N')}</i>`,'Minuit')}</div>
      ${rv?verdict(`C’était ${auteur} !`,g.gain[v.moi],hote('next',g.encore?'Réponse suivante':g.i<g.n?'Phrase suivante':'Voir les résultats')):`<p class="aide">${g.mien?'C’est ta réponse ! Vote pour quelqu’un d’autre, pour brouiller les pistes.':g.ma?'C’est noté. Tu peux encore changer.':'Qui a écrit ça ?'}</p>`}`,{ok:g.ok,gain:g.gain})}
};

/* ====== Télépathie ====== écrire la même chose que les autres, sans se concerter */
JEUX.telepathie={n:'Télépathie',qui:'Dès 2 joueurs · 5 min',min:2,robots:false,tous:null,brut:true,
  d:'Écris exactement ce que les autres vont écrire.',
  regles:'Un thème s’affiche. Sans vous concerter, écrivez tous la même réponse ! Tu marques 50 points par joueur qui a pensé comme toi. L’originalité ne rapporte rien.',
  opts:{n:8,temps:30},champs:(o,h)=>champ('n','Thèmes',o.n,[[5,'5'],[8,'8'],[12,'12'],[20,'20']],h)+champ('temps','Temps par thème',o.temps,[[15,'15 secondes'],[30,'30 secondes'],[60,'1 min']],h),
  start(h,o){h.g={Q:VUS.trier('telepathie',Q_TELEPATHIE.split('\n')).slice(0,o.n),i:0,duo:{},temps:o.temps};this.tour(h)},
  vu:g=>[['telepathie',g.q]],
  tour(h){const g=h.g;if(g.i>=g.Q.length)return phase('fin');g.q=g.Q[g.i++];g.tx={};g.gain={};phase('ecrire',g.temps*1000)},
  next(h){const g=h.g;if(g.ph==='reveal')return this.tour(h);if(g.ph!=='ecrire')return;
    /* « Un chat » et « le chat » se valent, « 7 » et « 8 » non */
    const meme=(a,b)=>/\d/.test(a+b)||a.length<2?BT.norm(a)===BT.norm(b):BT.pareil(a,b),G=[],ids=Object.keys(g.tx).filter(id=>hj(id));
    for(const id of ids){const c=G.find(c=>meme(c.x,g.tx[id]));if(c)c.p.push(id);else G.push({x:g.tx[id],p:[id]})}
    for(const c of G)for(const id of c.p)AMB.plus(g,id,50*(c.p.length-1));
    ids.forEach((a,i)=>ids.slice(i+1).forEach(b=>{const d=g.duo[[a,b].sort().join('+')]=g.duo[[a,b].sort().join('+')]||[0,0];d[1]++;if(G.some(c=>c.p.includes(a)&&c.p.includes(b)))d[0]++}));
    g.G=G.sort((a,b)=>b.p.length-a.p.length);phase('reveal',12000)},
  pret:(h,id)=>h.g.tx[id]!=null,
  act(h,p,a){const g=h.g;if(a.t!=='rep'||g.ph!=='ecrire')return false;const x=AMB.propre(a.v,30);if(!x)return false;g.tx[p.id]=x;if(AMB.tousEcrit(h,g.tx))this.next(h)},
  view(h,pid){const g=h.g,o={i:g.i,n:g.Q.length};
    if(g.ph==='fin'){o.duos=Object.entries(g.duo).map(([k,[a,b]])=>({k:k.split('+'),a,b})).filter(d=>d.a&&d.k.every(x=>hj(x))).sort((x,y)=>y.a-x.a||x.b-y.b).slice(0,1);return AMB.fin(h,o)}
    o.q=g.q;if(g.ph==='ecrire')return Object.assign(o,{ma:g.tx[pid]||null,ok:Object.keys(g.tx)});return Object.assign(o,{ma:g.tx[pid]||null,G:g.G,gain:g.gain})},
  lit:(v,g)=>g.ph==='ecrire'?g.q:'',
  dit:(v,g)=>g.ph!=='reveal'?'':g.G.length===1&&g.G[0].p.length>1?'telepathes':Object.keys(g.gain).length?'partage':'chacunsoi',
  bravo:(v,n)=>n?'Les grands esprits se rencontrent !':'Trop original.',
  main:(v,T)=>v.g.ph==='ecrire'&&v.g.ma?T.envoye(v,v.g.ma,-1):'',
  render(v){const g=v.g;if(g.ph==='fin'){const b=g.duos[0];return finPartie(v,b?`<section class="pan duo"><h3>Les plus connectés</h3><div class="deux">${pav(jp(b.k[0]),92)}${pav(jp(b.k[1]),92)}</div><p class="gros">${esc(jp(b.k[0]).name)} et ${esc(jp(b.k[1]).name)}</p><p>${b.a} fois la même réponse sur ${b.b}</p></section>`:'')}
    const q=`<h1 class="q ${g.q.length>34?'long':''}">${esc(insec(g.q))}</h1>`;
    if(g.ph==='ecrire')return plateau(`Thème ${g.i}`,`${q}${g.ma?`<p class="secret">Ta réponse <strong>${esc(g.ma)}</strong></p>`:v.ecran?'<p class="consigne">Écrivez tous la même chose, sans vous concerter.</p>':''}${saisie('telin',g.ma?'Changer d’avis':'Ce que les autres vont écrire',30)}<p class="aide">${g.ma?'On attend les autres.':'&nbsp;'}</p>`,{ok:g.ok});
    const M=g.G[0];
    return plateau(`Thème ${g.i}`,`${q}<div class="clans">${g.G.map(c=>`<div class="${c.p.length>1?'uni':''}" style="--n:${c.p.length}"><b>${esc(c.x)}</b><span class="qui">${c.p.map(id=>pav(jp(id),34)).join('')}</span></div>`).join('')||'<p class="aide">Personne n’a répondu.</p>'}</div>
      ${verdict(!M?'Un silence complet.':M.p.length<2?'Chacun dans son monde.':g.G.length===1?'Tout le monde a pensé pareil !':v.ecran||!g.gain[v.moi]?`« ${esc(M.x)} » réunit ${pl(M.p.length,'joueur')}.`:'Les grands esprits se rencontrent !',g.gain[v.moi],hote('next',g.i<g.n?'Thème suivant':'Voir les résultats'))}`,{gain:g.gain})}
};

/* ====== Entre les deux ====== un repère caché sur une échelle, un seul indice pour y conduire les autres */
JEUX.entre={n:'Entre les deux',qui:'Dès 2 joueurs · 10 min',min:2,seuil:true,robots:false,tous:'question',
  d:'Un indice, une échelle, et un repère caché.',
  regles:'L’un de vous voit un repère caché, par exemple entre « froid » et « brûlant », et donne un seul indice. Les autres placent leur curseur au plus près : jusqu’à 150 points. Celui qui donne l’indice marque la moyenne des autres.',
  opts:{tours:1},champs:(o,h)=>champ('tours','Indices par joueur',o.tours,[[1,'1'],[2,'2'],[3,'3']],h),
  start(h,o){const L=AMB.passages(h,o.tours);h.g={L,Q:VUS.trier('entre',Q_ENTRE.split('\n')),i:0};this.tour(h)},
  vu:g=>[['entre',g.q.join('|')]],
  tour(h){const g=h.g;g.s=AMB.suivant(g);if(!g.s||joueurs(h).length<2)return phase('fin');g.q=g.Q[(g.i-1)%g.Q.length].split('|');g.c=4+ri(93);g.x='';g.rep={};g.gain={};phase('indice',75000)},
  next(h){const g=h.g;if(g.ph==='indice')return g.x?phase('question',40000):this.tour(h);if(g.ph==='reveal')return this.tour(h);
    const R=Object.entries(g.rep),pts=v=>{const d=Math.abs(v-g.c);return d<=4?150:d<=10?100:d<=18?50:0};
    R.forEach(([id,v])=>AMB.plus(g,id,pts(v)));if(R.length)AMB.plus(g,g.s,Math.round(R.reduce((s,[,v])=>s+pts(v),0)/R.length/10)*10);phase('reveal',12000)},
  pret:(h,id)=>h.g.ph!=='question'||id===h.g.s||h.g.rep[id]!=null,
  act(h,p,a){const g=h.g;if(a.t!=='rep')return false;
    if(g.ph==='indice'&&p.id===g.s){const x=AMB.propre(a.v,50);if(!x)return false;g.x=x;return this.next(h)}
    if(g.ph==='question'&&p.id!==g.s&&g.rep[p.id]==null&&Number.isFinite(+a.v)){g.rep[p.id]=Math.max(0,Math.min(100,Math.round(+a.v)));return}return false},
  view(h,pid){const g=h.g,o={i:g.i,n:g.L.length,s:g.s};if(g.ph==='fin')return AMB.fin(h,o);
    Object.assign(o,{q:g.q,x:g.x,min:0,max:100,u:'',ma:g.rep[pid]??null,ok:g.ph==='question'?[g.s,...Object.keys(g.rep)]:[]});if(pid===g.s||g.ph==='reveal')o.c=g.c;if(g.ph==='reveal'){o.ok=[];o.rep=g.rep;o.gain=g.gain}return o},
  dit:(v,g)=>g.ph==='indice'?'entreindice':g.ph==='reveal'?Object.keys(g.gain).length?'partage':'personne':'',
  bravo:(v,n)=>v.g.s===v.moi?(n?'Ton indice était bon !':'Ton indice les a perdus.'):n>=150?'En plein dans le mille !':n?'Tu brûlais !':'Complètement à côté.',
  main(v,T){const g=v.g;if(g.ph==='indice'&&g.s!==v.moi)return T.attente(v,'Un instant',`${esc(jp(g.s).name)} cherche un indice.`);
    if(g.ph==='question'&&g.s===v.moi)return T.attente(v,'Garde ton sérieux','Les autres placent leur curseur. Ne dis plus rien.');if(g.ph==='question'&&g.ma!=null)return T.attente(v,'C’est placé','Regarde la télé.')},
  render(v){const g=v.g,rv=g.ph==='reveal',toi=g.s===v.moi,s=esc(jp(g.s).name);if(g.ph==='fin')return finPartie(v);
    const bouts=`<div class="bouts"><b>${esc(insec(g.q[0]))}</b><b>${esc(insec(g.q[1]))}</b></div>`,
      jauge=(dans='')=>`<div class="jauge">${g.c!=null?`<i class="cible" style="left:${g.c}%"></i>`:''}${dans}</div>${bouts}`;
    if(g.ph==='indice')return plateau(`Indice ${g.i}`,toi?`<h1 class="q">Donne un indice pour y conduire les autres</h1>${jauge()}${saisie('entrin','Ton indice',50,'Donner')}<p class="aide">Une chose, une personne, une situation… mais pas de chiffre.</p>`:`<div class="sellette">${pav(jp(g.s),96)}<p>${s} voit le repère et cherche un indice.</p></div><h1 class="q long">${esc(insec(g.q[0]))} ou ${esc(insec(g.q[1].toLowerCase()))} ?</h1>${jauge()}`,{actif:g.s});
    const t=`<p class="phrase">${toi?'Ton indice':`L’indice ${esc(de(jp(g.s).name))}`}</p><h1 class="q ${g.x.length>26?'long':''}">« ${esc(g.x)} »</h1>`;
    if(rv)return plateau(`Indice ${g.i}`,`${t}${jauge(v.players.filter(p=>g.rep[p.id]!=null).map((p,i)=>`<span style="left:${g.rep[p.id]}%;--h:${i%3}">${pav(p,40)}</span>`).join(''))}${verdict(toi?(g.gain[v.moi]?'On te suit bien.':'Ton indice les a perdus.'):g.gain[v.moi]>=150?'En plein dans le mille !':g.gain[v.moi]?'Tu brûlais !':g.ma==null?'Trop tard !':'Complètement à côté.',g.gain[v.moi],hote('next',g.i<g.n?'Au suivant':'Voir les résultats'))}`,{gain:g.gain,actif:g.s});
    if(toi||v.ecran)return plateau(`Indice ${g.i}`,`${t}${jauge()}<p class="aide">Les autres placent leur curseur. Ne dis plus rien !</p>`,{ok:g.ok,actif:g.s});
    const x=g.ma??50,f=g.ma!=null;
    return plateau(`Indice ${g.i}`,`${t}<div class="regleur"><input type="range" class="curseur" id="estim" min="0" max="100" step="1" value="${x}" ${f?'disabled':''} aria-label="Ta position entre ${esc(g.q[0])} et ${esc(g.q[1])}">${bouts}</div><output id="esto" hidden></output>
      <div class="bornes"><button class="rond" data-a="estpm" data-v="-1" aria-label="Vers ${esc(g.q[0])}">‹</button><button class="btn" data-a="estok" ${f?'disabled':''}>${f?'C’est noté':'Je le place ici'}</button><button class="rond" data-a="estpm" data-v="1" aria-label="Vers ${esc(g.q[1])}">›</button></div>`,{ok:g.ok,actif:g.s})}
};

/* ====== Cap ou pas cap ====== des défis dans la vraie vie : seul, à deux ou tous ensemble. Les autres jugent. */
JEUX.defis={n:'Cap ou pas cap',qui:'Dès 3 joueurs · 15 min',min:3,seuil:true,robots:false,tous:'vote',brut:true,
  d:'De vrais défis à relever dans la pièce.',
  regles:'Posez vos téléphones, ça se passe dans la pièce. Un défi tombe, pour une personne, pour deux ou pour tout le monde. Le chrono tourne, puis les autres votent. 100 points par défi réussi, et on peut toujours passer.',
  opts:{n:9,qui:'mix'},
  champs:(o,h)=>champ('n','Défis',o.n,[[6,'6'],[9,'9'],[15,'15'],[21,'21']],h)+champ('qui','Quels défis',o.qui,[['mix','Tout mélangé'],['s','Chacun son tour'],['d','À deux'],['t','Tous ensemble']],h),
  start(h,o){const T=VUS.trier('defis',Q_DEFIS.split('\n')),P={s:[],d:[],t:[]};T.forEach(x=>P[x[0]].push(x));
    h.g={D:Array.from({length:o.n},(_,i)=>P[o.qui==='mix'?'sdtsd'[i%5]:o.qui].shift()),P,i:0,fois:{}};this.tour(h)},
  vu:g=>[['defis',[g.t,g.x,g.sec].join('|')]],
  tour(h){const g=h.g,J=joueurs(h).map(p=>p.id);if(g.i>=g.D.length||J.length<3)return phase('fin');g.d=g.D[g.i++].split('|');this.choisir(h)},
  /* d'abord ceux qui sont passés le moins souvent */
  choisir(h){const g=h.g,J=shuffle(joueurs(h).map(p=>p.id)).sort((a,b)=>(g.fois[a]||0)-(g.fois[b]||0)),n={s:1,d:2,t:J.length}[g.d[0]];g.qui=J.slice(0,n);if(g.d[0]!=='t')g.qui.forEach(id=>g.fois[id]=(g.fois[id]||0)+1);
    g.rep={};g.gain={};g.elus=[];g.passe=false;phase('avant',60000)},
  next(h){const g=h.g;if(g.ph==='avant')phase('action',+g.d[2]*1000);else if(g.ph==='action')phase('vote',30000);else if(g.ph==='reveal')this.tour(h);
    else if(g.ph==='vote'){const c={};Object.values(g.rep).forEach(x=>c[x]=(c[x]||0)+1);g.c=c;
      if(g.d[0]==='t'){const m=Math.max(0,...Object.values(c));g.elus=m?Object.keys(c).filter(k=>c[k]===m):[]}
      else if((c.oui||0)>=(c.non||0)&&c.oui)g.elus=g.qui.slice();
      g.elus.forEach(id=>AMB.plus(g,id,100));phase('reveal',10000)}},
  juge:(g,id)=>g.d[0]==='t'||!g.qui.includes(id),
  pret(h,id){const g=h.g;return g.ph!=='vote'||!this.juge(g,id)||!!g.rep[id]},
  act(h,p,a){const g=h.g,dedans=g.qui&&g.qui.includes(p.id);
    if(a.t==='go'&&g.ph==='avant'&&dedans)return this.next(h);
    if(a.t==='fait'&&g.ph==='action'&&(g.d[0]==='t'?p.id===chef():dedans))return this.next(h);
    if(a.t==='passe'&&g.ph==='avant'&&dedans&&g.d[0]!=='t'){g.passe=true;g.c={};return phase('reveal',6000)}
    if(a.t==='rep'&&g.ph==='vote'&&this.juge(g,p.id)){if(g.d[0]==='t'?a.v===p.id||!hj(a.v):!['oui','non'].includes(a.v))return false;g.rep[p.id]=a.v;return}
    return false},
  view(h,pid){const g=h.g,o={i:g.i,n:g.D.length};if(g.ph==='fin')return AMB.fin(h,o);
    Object.assign(o,{t:g.d[0],x:g.d[1],sec:+g.d[2],qui:g.qui,ma:g.rep[pid]||null});if(g.ph==='vote')o.ok=joueurs(h).map(p=>p.id).filter(id=>this.pret(h,id));
    if(g.ph==='reveal')Object.assign(o,{c:g.c,elus:g.elus,passe:g.passe,gain:g.gain});return o},
  dit:(v,g)=>g.ph==='avant'?{s:'defisolo',d:'defiduo',t:'defitous'}[g.t]:g.ph==='reveal'&&!g.passe?g.elus.length?'defireussi':'defirate':'',
  bravo:(v,n)=>v.g.passe?'Défi passé.':n?'Défi relevé !':v.g.t!=='t'&&!v.g.qui.includes(v.moi)?(v.g.elus.length?'Défi réussi !':'Défi raté !'):'Pas cette fois.',
  main(v,T){const g=v.g,d=g.qui.includes(v.moi);if(g.ph==='vote'&&g.t!=='t'&&d)return T.attente(v,'Les autres jugent','Prends un air sûr de toi.');
    if(['avant','action'].includes(g.ph)&&!d)return T.attente(v,g.ph==='avant'?'Regarde bien':'Observe, tu vas juger',`${AMB.noms(g.qui)} ${g.qui.length>1?'relèvent':'relève'} le défi.`)},
  render(v){const g=v.g;if(g.ph==='fin')return finPartie(v);const d=g.qui.includes(v.moi),un=g.t!=='t',rv=g.ph==='reveal',opt={ok:g.ok,gain:g.gain,actif:g.t==='s'?g.qui[0]:null},
      tetes=un?`<div class="sellette">${g.qui.map(id=>pav(jp(id),96)).join('')}<p>${g.t==='s'?(d?'À toi !':esc(jp(g.qui[0]).name)+', à toi !'):maj1(AMB.noms(g.qui))+', à vous deux !'}</p></div>`:`<p class="phrase">Tout le monde joue</p>`,
      x=`<h1 class="q ${g.x.length>60?'long':''}">${esc(insec(g.x))}</h1>`,duree=g.sec>=60?fmt(g.sec)+' min':g.sec+' secondes';
    if(g.ph==='avant')return plateau(`Défi ${g.i}`,`${tetes}${x}<p class="consigne">Chrono : ${duree}</p>${d?`<div class="row"><button class="btn grand" data-a="go">C’est parti</button>${un?'<button class="btn b2" data-a="passe">Passer mon tour</button>':''}</div>`:''}`,opt);
    if(g.ph==='action')return plateau(`Défi ${g.i}`,`<p class="chrono geant" aria-hidden="true">${chronoTexte()}</p>${x}${un&&d||!un&&v.host?`<div class="row"><button class="btn" data-a="fait">C’est fait</button></div>`:''}`,opt);
    if(!un)return plateau(`Défi ${g.i}`,`${rv?'':`<p class="phrase">${esc(insec(g.x))}</p>`}<h1 class="q">${rv?(g.elus.length?g.elus.length===1&&g.elus[0]===v.moi?'Tu l’emportes !':`${maj1(AMB.noms(g.elus))} ${g.elus.length>1?'l’emportent':'l’emporte'} !`:'Personne n’a voté'):'Qui a fait le mieux ?'}</h1>
      <div class="gens ${rv?'fini':''}">${v.players.filter(p=>p.on&&(rv||p.id!==v.moi)).map(p=>`<button data-a="rep" data-v="${esc(p.id)}" ${rv?'disabled':''} class="${rv&&g.elus.includes(p.id)?'bon':''} ${g.ma===p.id?'on':''}" aria-pressed="${g.ma===p.id}">${pav(p,72)}<b>${esc(p.name)}</b>${rv?`<span class="nv">${g.c[p.id]?pl(g.c[p.id],'vote'):'–'}</span>`:''}</button>`).join('')}</div>${rv?verdict(g.elus.length?'Bien joué !':'On passe à la suite.',g.gain[v.moi],hote('next',g.i<g.n?'Défi suivant':'Voir les résultats')):'<p class="aide">Vote pour quelqu’un d’autre que toi.</p>'}`,opt);
    if(rv)return plateau(`Défi ${g.i}`,`${tetes.replace(/<p>.*?<\/p>/,`<p>${esc(insec(g.x))}</p>`)}<h1 class="q">${g.passe?'Défi passé':g.elus.length?'Défi réussi !':'Défi raté !'}</h1>${verdict(g.passe?'Aucune honte à ça.':`${g.c.oui||0} pour, ${g.c.non||0} contre.`,g.gain[v.moi],hote('next',g.i<g.n?'Défi suivant':'Voir les résultats'))}`,opt);
    return plateau(`Défi ${g.i}`,`<p class="phrase">${esc(insec(g.x))}</p><h1 class="q">${d?'Les autres jugent…':v.ecran?'Alors, c’est réussi ?':'C’est réussi ?'}</h1>${d||v.ecran?'':`<div class="vf juge">${[['oui','Réussi'],['non','Raté']].map(([k,t])=>`<button data-a="rep" data-v="${k}" class="${g.ma===k?'on':''}" aria-pressed="${g.ma===k}">${t}</button>`).join('')}</div>`}`,opt)}
};
