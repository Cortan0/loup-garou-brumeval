/* ====== L'intrus ====== tout le monde a le même mot, sauf un */
JEUX.intrus={n:'L’intrus',qui:'Dès 3 joueurs · 10 min',min:3,seuil:true,robots:false,tous:'vote',
  d:'Un mot secret, un joueur qui n’a pas le même.',
  regles:'Tout le monde reçoit le même mot, sauf l’intrus, qui en a un voisin et ne le sait pas. Donnez chacun des indices d’un mot, puis votez. L’intrus démasqué peut encore se sauver en devinant votre mot.',
  opts:{manches:3,tours:2},
  champs:(o,h)=>champ('manches','Manches',o.manches,[[2,'2'],[3,'3'],[5,'5']],h)+champ('tours','Indices par joueur',o.tours,[[1,'1'],[2,'2'],[3,'3']],h),
  start(h,o){h.g={P:VUS.trier('intrus',Q_INTRUS.split('\n')).slice(0,o.manches),i:0,tours:o.tours};this.tour(h)},
  /* l'ordre des deux mots de la liste est perdu en route : on note les deux sens */
  vu:g=>g.ph==='reveal'?[['intrus',g.vrai+'|'+g.faux,g.faux+'|'+g.vrai]]:[],
  tour(h){const g=h.g;if(g.i>=g.P.length||joueurs(h).length<3)return phase('fin');const x=g.P[g.i++];VUS.noter('intrus',x);const m=shuffle(x.split('|')),J=shuffle(joueurs(h).map(p=>p.id));
    Object.assign(g,{mot:m[0],faux:m[1],J,x:rnd(J),ind:[],rep:{},gain:{},elu:null,sauve:null});g.file=Array.from({length:g.tours},()=>J).flat();g.z=-1;this.pas(h)},
  pas(h){const g=h.g;do g.z++;while(g.z<g.file.length&&!online(g.file[g.z]));if(g.z>=g.file.length){g.rep={};phase('vote',60000)}else phase('indice',40000)},
  next(h){const g=h.g;if(g.ph==='indice'){g.ind.push({p:g.file[g.z],x:'…'});this.pas(h)}
    else if(g.ph==='vote'){const c={};Object.values(g.rep).forEach(v=>c[v]=(c[v]||0)+1);const m=Math.max(0,...Object.values(c)),E=Object.keys(c).filter(k=>c[k]===m);g.elu=m&&E.length===1?E[0]:null;
      if(g.elu===g.x&&online(g.x))phase('sauve',25000);else this.bilan(h)}
    else if(g.ph==='sauve')this.bilan(h);else if(g.ph==='reveal')this.tour(h)},
  bilan(h){const g=h.g,plus=(id,n)=>{points(hj(id),n);g.gain[id]=(g.gain[id]||0)+n};if(g.elu===g.x)g.J.forEach(id=>{if(id!==g.x&&g.rep[id]===g.x)plus(id,100)});else plus(g.x,200);if(g.sauve&&g.sauve.ok)plus(g.x,100);phase('reveal',16000)},
  pret:(h,id)=>!h.g.J.includes(id)||!!h.g.rep[id],
  act(h,p,a){const g=h.g,x=String(a.v||'').trim();if(a.t!=='rep')return false;
    if(g.ph==='indice'){const m=x.split(/\s+/)[0].slice(0,24);if(p.id!==g.file[g.z]||!m)return false;g.ind.push({p:p.id,x:BT.pareil(m,p.id===g.x?g.faux:g.mot)?'(mot interdit)':m});this.pas(h);return}
    if(g.ph==='vote'){if(!g.J.includes(p.id)||!g.J.includes(x)||x===p.id)return false;g.rep[p.id]=x;return}
    if(g.ph==='sauve'&&p.id===g.x&&x){g.sauve={x:x.slice(0,40),ok:BT.pareil(x,g.mot)};this.bilan(h);return}return false},
  view(h,pid){const g=h.g,o={i:g.i,n:g.P.length};if(g.ph==='fin'){o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0]));return o}
    Object.assign(o,{J:g.J,ind:g.ind,mot:!g.J.includes(pid)?null:pid===g.x?g.faux:g.mot,s:g.ph==='indice'?g.file[g.z]:null,ma:g.rep[pid]||null,ok:g.ph==='vote'?Object.keys(g.rep):[]});
    if(g.ph==='sauve'||g.ph==='reveal')o.x=g.x;if(g.ph==='reveal')Object.assign(o,{vrai:g.mot,faux:g.faux,elu:g.elu,sauve:g.sauve,rep:g.rep,gain:g.gain});return o},
  render(v){const g=v.g;if(g.ph==='fin')return finPartie(v);const vote=g.ph==='vote',rv=g.ph==='reveal',toi=g.s===v.moi;
    const cartes=`<div class="gens indices ${rv?'fini':''}">${g.J.map(id=>{const p=jp(id),I=g.ind.filter(x=>x.p===id);const dans=`${pav(p,58)}<b>${esc(p.name)}</b><span class="ind">${I.map(x=>`<q>${esc(x.x)}</q>`).join('')||'<q class="vide">…</q>'}</span>${rv?`<span class="qui">${g.J.filter(q=>g.rep[q]===id).map(q=>pav(jp(q),24)).join('')}</span>`:''}`,cl=`${g.s===id?'parle':''} ${g.ma===id?'on':''} ${g.x===id?'bon':''}`;return vote&&id!==v.moi&&g.J.includes(v.moi)?`<button data-a="rep" data-v="${esc(id)}" class="${cl}" aria-pressed="${g.ma===id}">${dans}</button>`:`<div class="${cl}">${dans}</div>`}).join('')}</div>`;
    const carte=g.mot&&!rv?`<p class="secret">Ton mot secret <strong>${esc(g.mot)}</strong></p>`:'';let t,bas='';
    if(g.ph==='indice'){t=toi?'À toi : un indice, un seul mot':`${esc(jp(g.s).name)} cherche un indice…`;if(toi)bas=saisie('indin','Ton indice',24,'Dire')}
    else if(vote){t='Qui est l’intrus ?';bas=`<p class="aide">${g.ma?'C’est noté. Tu peux encore changer.':'Touche la personne qui n’a pas le même mot que toi.'}</p>`}
    else if(g.ph==='sauve'){const m=g.x===v.moi;t=m?'Démasqué ! Quel était leur mot ?':`Démasqué ! ${esc(jp(g.x).name)} tente de deviner votre mot…`;if(m)bas=saisie('sauvin','Le mot des autres',40)}
    else{t=`L’intrus, c’était ${g.x===v.moi?'toi':esc(jp(g.x).name)} !`;bas=`<p class="secret">Le mot : <strong>${esc(g.vrai)}</strong> L’intrus avait : <strong>${esc(g.faux)}</strong></p>`+verdict(g.sauve?(g.sauve.ok?'L’intrus a deviné le mot et se rattrape.':`« ${esc(g.sauve.x)} » ? Bien tenté.`):g.elu===g.x?'Le compte est bon.':g.elu?`Vous avez accusé ${esc(jp(g.elu).name)} à tort.`:'Les votes se sont éparpillés.',g.gain[v.moi],hote('next',g.i<g.n?'Manche suivante':'Voir les résultats'))}
    return plateau(`Manche ${g.i}`,`<h1 class="q">${t}</h1>${carte}${cartes}${bas}`,{ok:g.ok,gain:g.gain,actif:g.s})}
};
/* ====== Le dico des menteurs ====== de vrais mots rares, de fausses définitions */
JEUX.menteurs={n:'Le dico des menteurs',qui:'Dès 3 joueurs · 15 min',min:3,
  d:'Invente la définition la plus crédible.',
  regles:'Un mot rare mais bien réel s’affiche. Chacun invente une définition, puis tout le monde cherche la vraie. 100 points si tu la trouves, 75 par joueur qui tombe dans ton piège.',
  opts:{n:5},champs:(o,h)=>champ('n','Mots',o.n,[[3,'3'],[5,'5'],[8,'8']],h),
  start(h,o){h.g={L:VUS.trier('dico',Q_DICO.split('\n').map((_,i)=>i),i=>this.D(i)[0]).slice(0,o.n),i:0};this.tour(h)},
  tour(h){const g=h.g;if(g.i>=g.L.length)return phase('fin');g.q=g.L[g.i++];g.def={};g.rep={};g.gain={};g.C=null;phase('ecrire',90000)},
  vu:g=>[['dico',g.mot]],
  D:i=>Q_DICO.split('\n')[i].split('|'),
  next(h){const g=h.g,vrai=this.D(g.q)[1];
    if(g.ph==='ecrire'){const C=[{d:vrai,v:1}];for(const id in g.def){const n=BT.norm(g.def[id]),m=C.find(c=>BT.norm(c.d)===n);if(m){if(!m.v)m.p.push(id)}else C.push({d:g.def[id],p:[id]})}
      const F=shuffle(Q_DICO.split('\n').map((_,i)=>i).filter(i=>i!==g.q));while(C.length<4)C.push({d:this.D(F.pop())[1],p:[]});g.C=shuffle(C);phase('vote',50000)}
    else if(g.ph==='vote'){const plus=(id,n)=>{points(hj(id),n);g.gain[id]=(g.gain[id]||0)+n};for(const id in g.rep){const c=g.C[g.rep[id]];if(c.v)plus(id,100);else c.p.forEach(a=>a!==id&&plus(a,75))}phase('reveal',16000)}
    else if(g.ph==='reveal')this.tour(h)},
  avance(h){const g=h.g,o=g.ph==='ecrire'?g.def:g.ph==='vote'?g.rep:null;if(o&&joueurs(h).every(p=>o[p.id]!=null)){this.next(h)}},
  pret:(h,id)=>{const g=h.g;return g.ph==='ecrire'?g.def[id]!=null:g.ph==='vote'?g.rep[id]!=null:true},
  act(h,p,a){const g=h.g;if(a.t!=='rep')return false;
    if(g.ph==='ecrire'){let x=String(a.v||'').trim().replace(/\s+/g,' ').replace(/\.$/,'').slice(0,110);if(!x)return false;g.def[p.id]=x[0].toUpperCase()+x.slice(1)}
    else if(g.ph==='vote'){const c=g.C[+a.v];if(!c||!c.v&&c.p.includes(p.id)||g.rep[p.id]!=null)return false;g.rep[p.id]=+a.v}else return false;this.avance(h)},
  bot(h,b){const g=h.g;if(g.ph==='ecrire'){let i;do i=ri(Q_DICO.split('\n').length);while(i===g.q);return{t:'rep',v:this.D(i)[1]}}if(g.ph==='vote'){const L=g.C.map((c,i)=>i).filter(i=>g.C[i].v||!g.C[i].p.includes(b.id));return{t:'rep',v:rnd(L)}}return null},
  view(h,pid){const g=h.g,o={i:g.i,n:g.L.length};if(g.ph==='fin'){o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0]));return o}
    o.mot=this.D(g.q)[0];if(g.ph==='ecrire'){o.ma=g.def[pid]||null;o.ok=Object.keys(g.def);return o}
    o.C=g.C.map(c=>Object.assign({d:c.d,moi:!c.v&&c.p.includes(pid)},g.ph==='reveal'?{v:!!c.v,p:c.p||[]}:{}));o.ma=g.rep[pid]??null;o.ok=g.ph==='vote'?Object.keys(g.rep):[];if(g.ph==='reveal'){o.rep=g.rep;o.gain=g.gain}return o},
  render(v){const g=v.g;if(g.ph==='fin')return finPartie(v);const rv=g.ph==='reveal',mot=`<h1 class="q motrare">${esc(g.mot)}</h1>`;
    if(g.ph==='ecrire')return plateau(`Mot ${g.i}`,`${mot}${g.ma?`<p class="secret">Ta définition <strong>${esc(g.ma)}</strong></p><p class="aide">Les autres écrivent encore…</p>`:v.ecran?'<p class="consigne">Que veut dire ce mot ? Inventez une définition crédible.</p>':`<p class="aide">Que veut dire ce mot ? Invente une définition crédible.</p>`+saisie('defin','Ta fausse définition',110)}`,{ok:g.ok});
    return plateau(`Mot ${g.i}`,`${mot}<div class="defs ${rv?'fini':''}">${g.C.map((c,i)=>`<button data-a="rep" data-v="${i}" ${rv||g.ma!=null||c.moi?'disabled':''} class="${rv&&c.v?'bon':''} ${g.ma===i?'on':''} ${c.moi?'mien':''}"><span>${esc(c.d)}</span>${c.moi&&!rv?'<small>la tienne</small>':''}${rv?`<small>${c.v?'La vraie définition':c.p.length?'Inventée par '+c.p.map(p=>esc(jp(p).name)).join(' et '):'Un piège du dico'}</small><span class="qui">${v.players.filter(p=>g.rep[p.id]===i).map(p=>pav(p,30)).join('')}</span>`:''}</button>`).join('')}</div>
      ${rv?verdict(g.gain[v.moi]>=100?'On ne te la fait pas.':g.gain[v.moi]?'Beau mensonge !':'Tu t’es fait avoir.',g.gain[v.moi],hote('next',g.i<g.n?'Mot suivant':'Voir les résultats')):`<p class="aide">${g.ma!=null?'C’est noté. On attend les autres.':'Laquelle est la vraie ?'}</p>`}`,{ok:g.ok,gain:g.gain})}
};
