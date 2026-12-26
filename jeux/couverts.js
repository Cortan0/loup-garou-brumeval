/* ====== À mots couverts ====== deux équipes, vingt mots. Dans chaque équipe, le souffleur voit la couleur des mots et n'a droit qu'à un indice
   pour en faire trouver plusieurs. Les mots sont dans jeux/mots-couverts.js, la base des équipes dans equipes.js.
   g.K : la clé, un code par mot (0 Soleils, 1 Lunes, 2 à personne, 3 l'éclipse). **Elle ne part que vers les écrans des souffleurs**, jamais vers la télé. */
JEUX.couverts=(()=>{
  const NB=20,AUX=['aux Soleils','aux Lunes'],LES=['les Soleils','les Lunes'],nu=x=>BT.norm(x).replace(/ /g,'');
  const mot=x=>x[0].toUpperCase()+x.slice(1);
  /* pourquoi un indice est refusé, ou rien s'il est bon. O : les mots encore découverts */
  const refus=(x,O)=>{const m=nu(x),r=y=>y.replace(/(es|e|s|x)$/,'');if(!m)return'Écris ton indice.';if(/\s/.test(x.trim()))return'Un seul mot !';
    const w=O.find(w=>{const y=nu(w);return r(y)===r(m)||y.length>3&&m.includes(y)||m.length>4&&y.includes(m)});return w?`Trop proche de « ${mot(w)} ».`:''};
  /* ceux qui cherchent : l'équipe du moment, sans les personnes qui ont vu la clé */
  const chercheurs=h=>EQ.la(h,h.g.t).filter(id=>!h.g.su.includes(id));
  const reste=g=>[0,1].map(t=>g.K.filter((k,i)=>k===t&&g.vu[i]==null).length);
  const voix=(h,x)=>chercheurs(h).filter(id=>h.g.pt[id]===x).length,assez=(h,x)=>voix(h,x)*2>chercheurs(h).length;
  const astre=t=>`<i class="cva k${t}" aria-hidden="true">${t===2?'':t===3?'<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" stroke-width="4"/></svg>':t?'<svg viewBox="0 0 40 40"><path fill="currentColor" d="M25 4A16 16 0 1 0 36 27 14 14 0 0 1 25 4Z"/></svg>':'<svg viewBox="0 0 40 40"><path fill="currentColor" d="M20 1l4 7 8-3-1 8 8 3-6 5 5 7-8 1 0 8-7-4-6 6-3-8-8 0 3-7-7-5 7-4-2-8 8 1z"/></svg>'}</i>`;

  return{n:'À mots couverts',qui:'Dès 4 joueurs, en équipes · 20 min',min:4,robots:false,brut:true,
  d:'Un seul indice pour faire trouver plusieurs mots.',
  regles:'Les Soleils contre les Lunes. Dans chaque équipe, le souffleur voit à qui appartient chaque mot. Il donne un indice et un nombre, par exemple « Plage, 3 », et ses équipiers cherchent les trois mots. La première équipe qui trouve tous les siens gagne la manche, et un indice entièrement trouvé compte double. Mais si vous touchez l’éclipse, c’est perdu !',
  opts:{manches:2,temps:90},
  champs:(o,h)=>champ('manches','Manches',o.manches,[[1,'1'],[2,'2'],[3,'3'],[4,'4']],h)+champ('temps','Temps par tour',o.temps,[[60,'1 min'],[90,'1 min 30'],[150,'2 min 30'],[300,'5 min']],h),
  start(h,o){h.g={M:VUS.trier('couverts',Q_COUVERTS.replace(/\n/g,'').split(',')),n:o.manches,i:0,temps:o.temps*1000,tot:[0,0],fois:{},d:ri(2)};EQ.former(h);phase('equipes',90000)},
  vu:g=>g.W?[['couverts',...g.W]]:[],
  /* deux joueurs au moins dans chaque équipe, sinon on les refait */
  manche(h){const g=h.g,ok=()=>[0,1].every(t=>EQ.la(h,t).length>1);EQ.rejoindre(h,g.tot);if(!ok())EQ.former(h);if(g.i>=g.n||!ok())return phase('fin');
    const t=(g.d+g.i++)%2;g.W=g.M.splice(0,NB);if(g.M.length<NB)g.M=VUS.trier('couverts',Q_COUVERTS.replace(/\n/g,'').split(','));
    g.K=shuffle([...Array(7).fill(t),...Array(6).fill(1-t),...Array(6).fill(2),3]);g.vu=Array(NB).fill(null);g.log=[];g.gain={};g.w=null;g.tour=0;
    /* chacun souffle à son tour : la personne qui l'a le moins fait */
    g.sf=[0,1].map(t=>shuffle(EQ.la(h,t)).sort((a,b)=>(g.fois[a]||0)-(g.fois[b]||0))[0]);g.sf.forEach(id=>g.fois[id]=(g.fois[id]||0)+1);g.su=[...g.sf];
    this.souffle(h,t)},
  souffle(h,t,suite){const g=h.g;EQ.rejoindre(h,g.tot);g.t=t;g.tour++;g.ind=null;g.pt={};g.f=0;g.suite=suite||'';phase('souffle',g.temps)},
  next(h){const g=h.g;
    if(g.ph==='equipes'||g.ph==='reveal')this.manche(h);
    else if(g.ph==='souffle')this.souffle(h,1-g.t,'temps');
    else if(g.ph==='devine')this.souffle(h,1-g.t);
    else if(g.ph==='tourne'){const k=g.K[g.der],R=reste(g);
      if(k===3)this.bilan(h,1-g.t,'eclipse');else if(!R[g.t])this.bilan(h,g.t,'tout');else if(!R[1-g.t])this.bilan(h,1-g.t,'cadeau');
      else if(k===g.t&&g.f<=g.ind.n){g.pt={};phase('devine',Math.max(20000,g.reste))}else this.souffle(h,1-g.t,k===g.t?'':'rate')}},
  bilan(h,w,why){const g=h.g;g.w=w;g.why=why;this.compte(h,w,200);phase('reveal',30000)},
  compte(h,t,n){h.g.tot[t]+=n;EQ.points(h,t,n)},
  retourner(h,i){const g=h.g,k=g.K[i];g.reste=g.end-Date.now();g.der=i;g.vu[i]=g.t;g.bonus=0;const l=g.log[g.log.length-1];l.m.push([g.W[i],k]);
    if(k===g.t){g.f++;this.compte(h,g.t,50);if(g.f===g.ind.n&&g.f>1){g.bonus=50*g.f;this.compte(h,g.t,g.bonus)}}phase('tourne',3200)},
  act(h,p,a){const g=h.g;
    if(g.ph==='equipes'){const r=EQ.act(h,p,a);if(r==='go')return this.manche(h);return r}
    if(g.ph==='souffle'&&a.t==='souffle'&&p.id===g.sf[g.t]){const x=String(a.v||'').trim().slice(0,24),n=Math.round(+a.n);
      if(refus(x,g.W.filter((_,i)=>g.vu[i]==null))||!(n>=1&&n<=reste(g)[g.t]))return false;
      g.ind={x:mot(x),n};g.log.push({t:g.t,x:mot(x),n,m:[]});phase('devine',g.temps);return}
    if(g.ph!=='devine'||!chercheurs(h).includes(p.id))return false;
    if(a.t==='pointe'){const i=a.v==='stop'?'stop':+a.v;if(i!=='stop'&&(!g.W[i]||g.vu[i]!=null))return false;if(g.pt[p.id]===i)delete g.pt[p.id];else g.pt[p.id]=i;
      if(assez(h,'stop'))return this.next(h);return}
    if(a.t==='retourne'){const i=+a.v;if(g.pt[p.id]!==i||!assez(h,i))return false;return this.retourner(h,i)}
    return false},
  /* un souffleur parti plus de dix secondes est remplacé, s'il reste ensuite quelqu'un pour chercher */
  tick(h){const g=h.g;if(!g.sf||!['souffle','devine'].includes(g.ph))return;[0,1].forEach(t=>{if(online(g.sf[t]))return delete (g.abs=g.abs||{})[t];g.abs=g.abs||{};g.abs[t]=g.abs[t]||Date.now();
    if(Date.now()-g.abs[t]<10000)return;const L=EQ.la(h,t).filter(id=>!g.su.includes(id));if(L.length<2)return;delete g.abs[t];g.sf[t]=rnd(L);g.su.push(g.sf[t]);delete g.pt[g.sf[t]];push()})},
  remplace:(h,de,a)=>EQ.remplace(h,de,a),
  view(h,pid){const g=h.g,o=Object.assign({i:g.i,n:g.n},EQ.vue(h,pid,g.tot));if(g.ph==='fin')return Object.assign(AMB.fin(h,o),EQ.fin(g.tot));if(g.ph==='equipes')return o;
    const rv=g.ph==='reveal',cle=rv||g.su.includes(pid);
    Object.assign(o,{t:g.t,W:g.W,K:g.K.map((k,i)=>cle||g.vu[i]!=null?k:null),vu:g.vu.map(x=>x!=null),R:reste(g),sf:g.sf,su:g.su,ind:g.ind,f:g.f,log:g.log,tour:g.tour,suite:g.suite});
    if(g.ph==='devine'){const C=chercheurs(h);o.C=C;o.pt=Object.fromEntries(C.filter(id=>g.pt[id]!=null).map(id=>[id,g.pt[id]]))}
    if(g.ph==='tourne')Object.assign(o,{der:g.der,bonus:g.bonus});if(rv)Object.assign(o,{gain:g.gain,w:g.w,why:g.why});return o},

  /* ---------- les écrans ---------- */
  dit:(v,g)=>g.ph==='equipes'?'couvertsequipes':g.ph==='souffle'?g.suite==='rate'?'couvertsrate':g.suite==='temps'?'couvertstemps':'couvertstour'+g.t:g.ph==='devine'?g.ind.n>2&&!g.f?'couvertsose':'':g.ph==='reveal'?g.why==='eclipse'?'couvertseclipse':'couvertsgagne':'',
  bravo:(v,n)=>v.g.w===v.g.moi?'Manche gagnée !':v.g.why==='eclipse'?'Aïe, l’éclipse !':'Ils ont été plus rapides.',
  main:(v,T)=>v.g.ph==='equipes'?EQ.attente(v,T):'',
  /* le mot qu'on retourne : le roulement, puis la couleur */
  bruit:(v,g)=>g.ph==='tourne'?'elimine':g.ph==='devine'&&g.f?'':null,
  apres(v){const g=v.g;if(g.ph!=='tourne'||U.son)return;U.son=1;const k=g.K[g.der],n=g.der;setTimeout(()=>{const x=S.view&&S.view.g;if(x&&x.ph==='tourne'&&x.der===n)SFX.jouer(k===g.t?'bon':k===2?'neutre':'rate')},1000)},
  role:(v)=>{const g=v.g;return{souf:g.sf&&g.sf[g.moi]===v.moi,sait:!!g.su&&g.su.includes(v.moi),mon:g.t===g.moi}},
  carte(v,i,r){const g=v.g,k=g.K[i],vu=g.vu[i],P=g.pt?g.C.filter(id=>g.pt[id]===i):[],peut=g.ph==='devine'&&r.mon&&!r.sait&&!vu,der=g.ph==='tourne'&&g.der===i;
    return{cl:`cv ${k!=null?'k'+k:''} ${vu?'vu':k!=null?'cle':''} ${der?'der':''} ${P.length?'vise':''} ${g.pt&&g.pt[v.moi]===i?'on':''}`,off:!peut,
      h:`<b>${esc(mot(g.W[i]))}</b>${k!=null?astre(k):''}<span class="qui">${P.map(id=>pav(jp(id),26)).join('')}</span>`}},
  /* la colonne des équipes : ce qu'il reste à trouver, et qui souffle */
  cote(v){const g=v.g,seul=g.ph==='souffle'||g.ph==='devine'||g.ph==='tourne';return `<div class="cvc" id="cvc">${EQUIPES.map(([n,q],t)=>`<section data-camp="${t}" class="${seul&&g.t!==t?'':'joue'}"><i class="astre">${visage(q)}</i><div class="cvn"><b>${n}</b><span>${pl(g.tot[t],'point')}</span></div><div class="cvr"><b>${g.R[t]}</b><small>à trouver</small></div>
    <ul>${g.eq[t].map(id=>{const p=jp(id);return `<li class="${p.on?'':'off'} ${id===v.moi?'toi':''} ${g.sf[t]===id?'souf':''}">${pav(p,44)}<b>${esc(p.name)}</b>${g.sf[t]===id?'<small>souffle</small>':''}</li>`}).join('')}</ul></section>`).join('')}</div>`},
  /* le bas de l'écran : ce que chacun a à faire */
  bas(v){const g=v.g,r=this.role(v),s=esc(jp(g.sf[g.t]).name);
    if(g.ph==='souffle'){if(!v.ecran&&r.mon&&r.souf)return `<form class="cvf" id="cvf"><input id="cvi" maxlength="24" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ton indice, un seul mot" aria-label="Ton indice, un seul mot"><div class="cvnb" role="group" aria-label="Pour combien de mots ?"><span>pour</span>${Array.from({length:Math.min(6,g.R[g.t])},(_,i)=>`<button type="button" data-a="cvnb" data-v="${i+1}" class="${U.nb===i+1?'on':''}" aria-pressed="${U.nb===i+1}">${i+1}</button>`).join('')}</div><button class="btn">Souffler</button></form><p class="aide" id="cverr" role="status"></p>`;
      return `<p class="aide">${r.sait&&!v.ecran?r.souf?'Prépare déjà ton prochain indice.':'Tu as vu les couleurs, alors garde le secret.':r.mon&&!v.ecran?'Relis les mots en attendant : ton souffleur cherche ce qui les relie.':'Relisez les mots en attendant.'}</p>`}
    if(g.ph==='devine'){const n=g.C.length,m=g.pt[v.moi],peut=r.mon&&!r.sait&&!v.ecran,nb=x=>g.C.filter(id=>g.pt[id]===x).length,ok=m!=null&&m!=='stop'&&nb(m)*2>n,manque=Math.floor(n/2)+1-nb(m),st=nb('stop');
      const fait=`<strong>${Math.min(g.f,g.ind.n)}/${g.ind.n}</strong> ${g.f>1?'trouvés':'trouvé'}${g.f===g.ind.n?', et un mot en plus si vous osez':''}`;
      if(!peut)return `<p class="aide cvfait">${fait}${r.mon&&r.sait&&!v.ecran?'. Pas un mot, pas une grimace !':''}</p>`;
      return `<div class="cvgo"><button class="btn grand b2" data-a="retourne" data-v="${m}" ${ok?'':'disabled'}>${m==null||m==='stop'?'Touche un mot':ok?`Retourner « ${esc(mot(g.W[m]))} »`:`Encore ${manque} voix pour « ${esc(mot(g.W[m]))} »`}</button><button class="btn ${m==='stop'?'on':''}" data-a="pointe" data-v="stop">On s’arrête là${n>1&&st?` (${st}/${Math.floor(n/2)+1})`:''}</button></div><p class="aide cvfait">${fait}</p>`}
    return `<p class="aide cvfait">${esc(g.ind.x)}, ${g.ind.n} : ${pl(g.f,'mot')} ${g.f>1?'trouvés':'trouvé'}</p>`},
  titre(v){const g=v.g,r=this.role(v),s=esc(jp(g.sf[g.t]).name),toi=r.mon&&r.souf&&!v.ecran;
    if(g.ph==='souffle')return toi?'À toi de souffler un indice':`${s} cherche un indice pour ${LES[g.t]}`;
    if(g.ph==='devine')return `<span class="cvind"><b>${esc(g.ind.x)}</b><i>${g.ind.n}</i></span>`;
    const k=g.K[g.der],w=esc(mot(g.W[g.der]));
    return `<span class="cvtomb">${k===3?`${w}, c’est l’éclipse !`:k===2?`${w} n’est à personne`:k===g.t?`${w}, bien trouvé !${g.bonus?` <b>Indice parfait, +${g.bonus}</b>`:''}`:`${w} était ${AUX[k]}`}</span>`},
  /* un équipier pointe un mot : on ne touche qu'aux cartes concernées, sans redessiner l'écran sous les doigts des autres */
  maj(v){const g=v.g,L=document.querySelectorAll('#cvg>button');if(!['souffle','devine'].includes(g.ph)||L.length!==NB)return false;const r=this.role(v);
    if(U.role!==[r.souf,r.sait,r.mon,...g.sf].join())return false;
    L.forEach((b,i)=>{const c=this.carte(v,i,r),k=c.cl+c.off+c.h;if(U.c[i]===k)return;U.c[i]=k;b.className=c.cl;b.disabled=c.off;b.innerHTML=c.h});
    const c=this.cote(v);if(c!==U.cote){U.cote=c;$('#cvc').outerHTML=c}
    const z=this.bas(v);if(z!==U.bas&&!$('#cvf')){U.bas=z;$('#cvb').innerHTML=z}return true},
  render(v){const g=v.g;if(g.ph==='fin')return finPartie(v);if(g.ph==='equipes')return EQ.ecran(v);
    const r=this.role(v),rv=g.ph==='reveal';U.role=[r.souf,r.sait,r.mon,...g.sf].join();U.c=[];U.cote=this.cote(v);U.bas=rv?'':this.bas(v);
    const grille=`<div class="cvg ${rv?'cvfin':''} ${r.sait&&!rv?'sait':''}" id="cvg">${g.W.map((_,i)=>{const c=this.carte(v,i,r);U.c[i]=c.cl+c.off+c.h;return `<button data-a="pointe" data-v="${i}" class="${c.cl}" style="--l:${Math.max(6,g.W[i].length)};--k:${i}" ${c.off?'disabled':''}>${c.h}</button>`}).join('')}</div>`;
    const indices=g.log.filter(l=>rv||l!==g.log[g.log.length-1]||g.ph==='souffle').slice(rv?0:-4).map(l=>`<li data-camp="${l.t}"><b>${esc(l.x)} ${l.n}</b>${l.m.map(([x,k])=>`<span class="k${k}">${esc(mot(x))}</span>`).join('')}</li>`).join('');
    const corps=rv?`<h1 class="q">${g.w===g.moi&&!v.ecran?'Ton équipe gagne la manche':`${EQUIPES[g.w][0]} gagnent la manche`}</h1>${verdict(g.why==='eclipse'?`${EQUIPES[1-g.w][0]} ont touché l’éclipse.`:g.why==='cadeau'?`${EQUIPES[1-g.w][0]} ont retourné leur dernier mot à leur place !`:'Tous les mots de l’équipe sont trouvés.',g.gain[v.moi],hote('next',g.i<g.n?'Manche suivante':'Voir les résultats'))}`
      :`<h1 class="q ${g.ph==='devine'?'cvq':''}">${this.titre(v)}</h1>`;
    return `<div class="plateau cvp" data-camp="${rv?g.w:g.t}"><div class="cote"><div class="fixe">${U.cote}</div></div><div class="avance">${chrono(v)}<b>${g.n>1?`Manche ${g.i}/${g.n} · `:''}${rv?'Toutes les couleurs':`Au tour des ${LES[g.t].slice(4)}`}</b></div><div class="jeuz">${corps}${grille}<div class="cvb" id="cvb">${U.bas}</div>${indices?`<ul class="cvl">${indices}</ul>`:''}</div></div>`},
  refus,mot}
})();
Object.assign(ACTIONS,{
  pointe:v=>{SFX.jouer('valide');envoyer({t:'pointe',v})},retourne:v=>envoyer({t:'retourne',v}),
  cvnb:v=>{U.nb=+v;document.querySelectorAll('.cvnb button').forEach(b=>{const x=+b.dataset.v===U.nb;b.classList.toggle('on',x);b.setAttribute('aria-pressed',x)});$('#cverr').textContent=''}});
document.addEventListener('submit',e=>{if(e.target.id!=='cvf')return;const g=S.view.g,x=$('#cvi').value,m=JEUX.couverts.refus(x,g.W.filter((_,i)=>!g.vu[i]))||(U.nb?'':'Choisis pour combien de mots.');
  $('#cverr').textContent=m;if(m)return SFX.jouer('rate');SFX.jouer('valide');envoyer({t:'souffle',v:x.trim(),n:U.nb})});
