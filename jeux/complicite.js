/* ====== Tu me connais ? ====== chacun passe sur la sellette, les autres devinent sa réponse */
(()=>{
const lire=l=>{const[q,...r]=l.split('|');return{q,r}};
const dire=(q,n)=>q.replace(/\{de\}/g,de(n)).replace(/\{n\}/g,n);
JEUX.connais={n:'Tu me connais ?',qui:'Dès 2 joueurs · 10 min',min:2,teinte:'#c97a8c',tous:'question',
  d:'Une question sur l’un de vous. L’intéressé répond en secret, les autres devinent. À la fin, le duo le plus complice est dévoilé.',
  regles:'Chacun passe à son tour sur la sellette et répond en secret à une question sur lui. Les autres devinent sa réponse : 100 points s’ils tombent juste, et 50 pour lui à chaque ami qui le connaît bien.',
  opts:{tours:2,temps:45},
  champs:(o,h)=>champ('tours','Passages par joueur',o.tours,[[1,'1'],[2,'2'],[3,'3'],[5,'5']],h)+champ('temps','Temps par question',o.temps,[[20,'20 secondes'],[45,'45 secondes'],[90,'1 min 30']],h),
  start(h,o){const J=actifs().map(p=>p.id),file=[];for(let i=0;i<o.tours;i++)file.push(...shuffle(J.slice()));
    // jamais deux fois de suite la même personne
    for(let i=1;i<file.length;i++)if(file[i]===file[i-1]&&i+1<file.length)[file[i],file[i+1]]=[file[i+1],file[i]];
    const dit=new Set(h.vuC||[]);let Q=Q_CONNAIS.split('\n').map((_,i)=>i).filter(i=>!dit.has(i));if(Q.length<file.length){Q=Q_CONNAIS.split('\n').map((_,i)=>i);h.vuC=[]}
    shuffle(Q);h.g={file,Q,i:-1,duo:{},temps:o.temps};this.tour(h)},
  tour(h){const g=h.g;do g.i++;while(g.i<g.file.length&&!(hj(g.file[g.i])&&online(g.file[g.i])));
    if(g.i>=g.file.length)return phase('fin');
    g.q=g.Q[g.i%g.Q.length];(h.vuC=h.vuC||[]).push(g.q);g.rep={};phase('question',g.temps*1000)},
  next(h){const g=h.g;if(g.ph==='question'){const s=g.file[g.i],vrai=g.rep[s];g.gain={};
      if(vrai!=null&&hj(s))for(const p of h.players)if(p.id!==s&&g.rep[p.id]!=null){const k=[p.id,s].sort().join('+'),d=g.duo[k]=g.duo[k]||[0,0];d[1]++;
        if(g.rep[p.id]===vrai){d[0]++;points(p,100);points(hj(s),50);g.gain[p.id]=100;g.gain[s]=(g.gain[s]||0)+50}}
      phase('reveal',12000)}
    else if(g.ph==='reveal')this.tour(h)},
  pret:(h,id)=>h.g.ph!=='question'||h.g.rep[id]!=null,
  act(h,p,a){const g=h.g,v=+a.v;if(a.t!=='rep'||g.ph!=='question'||!(v>=0&&v<4))return false;g.rep[p.id]=v},
  bot:()=>({t:'rep',v:ri(4)}),
  view(h,pid){const g=h.g,o={i:g.i+1,n:g.file.length};
    if(g.ph==='fin'){o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0]));o.duos=Object.entries(g.duo).map(([k,[a,b]])=>({k:k.split('+'),a,b})).filter(d=>d.k.every(x=>hj(x))).sort((x,y)=>y.a/y.b-x.a/x.b||y.a-x.a);return o}
    Object.assign(o,{s:g.file[g.i],q:g.q,ma:g.rep[pid]??null,ok:Object.keys(g.rep)});if(g.ph==='reveal'){o.rep=g.rep;o.gain=g.gain}return o},
  render(v){const g=v.g;
    if(g.ph==='fin'){const b=g.duos[0];return finPartie(v,b&&b.a?`<section class="card center duo"><h3>${g.duos.length>1?'Le duo le plus complice':'Votre complicité'}</h3><div class="deux">${pav(jp(b.k[0]),92)}${pav(jp(b.k[1]),92)}</div><p class="gros">${esc(jp(b.k[0]).name)} et ${esc(jp(b.k[1]).name)}</p><p class="mut">${b.a} bonne${b.a>1?'s':''} réponse${b.a>1?'s':''} sur ${b.b}</p></section>`:'')}
    const c=lire(Q_CONNAIS.split('\n')[g.q]),s=jp(g.s),toi=g.s===v.moi,rv=g.ph==='reveal',vrai=rv?g.rep[g.s]:null;
    return manche(`Question ${g.i} sur ${g.n}`,`<div class="sellette">${pav(s,84)}<p>${toi?'C’est ton tour : réponds sincèrement, les autres vont deviner.':`${esc(s.name)} est sur la sellette. Devine sa réponse.`}</p></div>
     <h2 class="question">${esc(dire(c.q,s.name))}</h2>${barre()}
     <div class="reps">${c.r.map((r,i)=>{const qui=rv?v.players.filter(p=>p.id!==g.s&&g.rep[p.id]===i):[];return `<button ${rv?'disabled':''} data-a="rep" data-v="${i}" class="${rv?(vrai===i?'bon':''):g.ma===i?'on':''}" aria-pressed="${g.ma===i}"><span>${esc(r)}</span>${rv?`<span class="qui">${qui.map(p=>pav(p,30)).join('')}</span>`:''}</button>`}).join('')}</div>
     ${rv?`<p class="verdict">${vrai==null?`${esc(s.name)} n’a pas répondu à temps, la question ne compte pas.`:toi?(g.gain[v.moi]?`On te connaît bien : +${g.gain[v.moi]}`:'Personne n’a trouvé. Quel mystère !'):g.gain[v.moi]?'Bien vu : +100':'Raté !'}</p>${hote('next','Suivant')}`
      :g.ma!=null?'<p class="mut">Réponse enregistrée. Tu peux encore changer.</p>':'<p class="mut">&nbsp;</p>'}${rv?'':attente(g.ok)}`)}
};

/* ====== Qui de nous ? ====== tout le monde désigne quelqu'un, la majorité marque */
JEUX.quidenous={n:'Qui de nous ?',qui:'Dès 3 joueurs · 10 min',min:3,teinte:'#8fae7c',tous:'question',
  d:'« Qui de nous arriverait en retard à son propre mariage ? » Tout le monde vote en même temps, et il faut assumer.',
  regles:'Une question, et chacun désigne en secret un joueur (toi compris). Ceux qui ont voté comme la majorité gagnent 100 points. À la fin, chacun repart avec ses titres de gloire.',
  opts:{n:10,qui:'oui'},
  champs:(o,h)=>champ('n','Questions',o.n,[[6,'6'],[10,'10'],[15,'15'],[20,'20']],h)+champ('qui','Montrer qui a voté pour qui',o.qui,[['oui','Oui'],['non','Non, garder le secret']],h),
  start(h,o){const T=Q_QUI.split('\n').map((_,i)=>i);let Q=T.filter(i=>!(h.vuQ||[]).includes(i));if(Q.length<o.n){Q=T;h.vuQ=[]}
    h.g={Q:shuffle(Q).slice(0,o.n),i:-1,montre:o.qui==='oui',titres:{}};this.tour(h)},
  tour(h){const g=h.g;if(++g.i>=g.Q.length)return phase('fin');(h.vuQ=h.vuQ||[]).push(g.Q[g.i]);g.rep={};phase('question',40000)},
  next(h){const g=h.g;if(g.ph==='question'){const c={};Object.values(g.rep).forEach(x=>c[x]=(c[x]||0)+1);const m=Math.max(0,...Object.values(c));
      g.c=c;g.elus=m>=2?Object.keys(c).filter(k=>c[k]===m):[];g.gain=Object.keys(g.rep).filter(p=>g.elus.includes(g.rep[p]));g.gain.forEach(p=>points(hj(p),100));
      if(g.elus.length===1)(g.titres[g.elus[0]]=g.titres[g.elus[0]]||[]).push(g.Q[g.i]);phase('reveal',12000)}
    else if(g.ph==='reveal')this.tour(h)},
  pret:(h,id)=>h.g.ph!=='question'||!!h.g.rep[id],
  act(h,p,a){const g=h.g;if(a.t!=='rep'||g.ph!=='question'||!hj(a.v))return false;g.rep[p.id]=a.v},
  bot:h=>({t:'rep',v:rnd(h.players).id}),
  view(h,pid){const g=h.g,o={i:g.i+1,n:g.Q.length};
    if(g.ph==='fin'){o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0]));o.titres=g.titres;return o}
    Object.assign(o,{q:g.Q[g.i],ma:g.rep[pid]||null,ok:Object.keys(g.rep)});if(g.ph==='reveal'){o.c=g.c;o.elus=g.elus;o.gagne=g.gain.includes(pid);if(g.montre)o.rep=g.rep}return o},
  render(v){const g=v.g,Q=Q_QUI.split('\n'),rv=g.ph==='reveal';
    if(g.ph==='fin'){const T=Object.entries(g.titres).filter(([k])=>v.players.some(p=>p.id===k));return finPartie(v,T.length?`<section class="card"><h3>Titres de gloire</h3><ul class="clean titres">${T.map(([k,q])=>`<li>${pav(jp(k),40)}<span><b>${esc(jp(k).name)}</b>${q.map(i=>`<small>${esc(Q[i].replace(/ \?$/,''))}</small>`).join('')}</span></li>`).join('')}</ul></section>`:'')}
    const E=rv?g.elus:[];
    return manche(`Question ${g.i} sur ${g.n}`,`<h2 class="question"><small>Qui de nous</small> ${esc(Q[g.q])}</h2>${barre()}
     <div class="gens">${v.players.map(p=>{const n=rv?g.c[p.id]||0:0,par=rv&&g.rep?v.players.filter(q=>g.rep[q.id]===p.id):[];return `<button ${rv?'disabled':''} data-a="rep" data-v="${esc(p.id)}" class="${rv?(E.includes(p.id)?'bon':''):g.ma===p.id?'on':''}" aria-pressed="${g.ma===p.id}">${pav(p,64)}<b>${esc(p.name)}</b>${rv?`<span class="nv">${n?n+' voix':'·'}</span><span class="qui">${par.map(q=>pav(q,24)).join('')}</span>`:''}</button>`}).join('')}</div>
     ${rv?`<p class="verdict">${E.length===1?(E[0]===v.moi?'C’est toi, à la majorité !':`C’est ${esc(jp(E[0]).name)}, à la majorité.`):E.length?'Égalité : le débat est ouvert.':'Aucune majorité, chacun son avis.'}${g.gagne?' +100':''}</p>${hote('next','Suivant')}`:(g.ma?'<p class="mut">Vote enregistré. Tu peux encore changer.</p>':'<p class="mut">&nbsp;</p>')+attente(g.ok)}`)}
};
})();
