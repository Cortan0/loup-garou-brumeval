/* ====== Croquis ====== l'un dessine, les autres devinent. Les traits voyagent à part, sans redessiner la page. */
const CROQ=(()=>{
  const W=800,H0=560,HMAX=1400,PAPIER='#fffdf6',COL=['#1c1730','#ff5a3c','#2f7cf6','#18a56b','#ffc21a','#a24bd6','#a4673c',PAPIER],TAI=[5,14,34];
  let cv=null,cx=null,H=H0,obs=null,T=[],id='',col=COL[0],tai=TAI[0],trace=null,file=[],env=0;
  const toile=()=>{if(!cv){cv=document.createElement('canvas');cv.width=W;cv.className='toile';cx=cv.getContext('2d');cadrer();cv.addEventListener('pointerdown',bas)}return cv};
  /* la feuille fait toujours 800 de large ; sa hauteur suit le téléphone de celui qui dessine */
  const cadrer=()=>{cv.height=H;cv.style.setProperty('--fh',H);cx.lineCap=cx.lineJoin='round'};
  const PLEIN=matchMedia('(max-width:820px),(max-height:520px)');
  const format=n=>{n=+n||H0;if(n===H)return;H=n;if(cv){cadrer();tout()}};
  /* tant que la feuille est blanche, elle prend toute la place libre */
  const mesurer=()=>{const z=$('#toile');if(!z||!peut()||!PLEIN.matches||T.length||trace)return;const l=z.clientWidth,h=z.clientHeight;if(l<50||h<50)return;
    const n=Math.round(Math.max(.4,Math.min(HMAX/W,h/l))*W);if(Math.abs(n-H)<8)return;format(n);envoyer({t:'feuille',h:n})};
  const seg=t=>{const p=t.p;cx.strokeStyle=t.c;cx.fillStyle=t.c;cx.lineWidth=t.w;if(p.length===2){cx.beginPath();cx.arc(p[0],p[1],t.w/2,0,7);cx.fill();return}cx.beginPath();cx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)cx.lineTo(p[i],p[i+1]);cx.stroke()};
  const tout=()=>{toile();cx.fillStyle=PAPIER;cx.fillRect(0,0,W,H);T.forEach(seg)};
  const peut=()=>{const v=S.view;return v&&v.jeu==='croquis'&&v.g&&v.g.ph==='dessin'&&v.g.s===v.moi};
  const pos=e=>{const r=cv.getBoundingClientRect();return[Math.round((e.clientX-r.left)/r.width*W),Math.round((e.clientY-r.top)/r.height*H)].map((x,i)=>Math.max(0,Math.min(i?H:W,x)))};
  function bas(e){if(!peut()||e.button>0)return;e.preventDefault();const p=pos(e);trace={n:rid(4),pid:e.pointerId,d:p};pousser(p)}
  function pousser(p){file.push(...p);const l=T[T.length-1];seg({c:col,w:tai,p:l&&trace.vu?[...trace.d,...p]:p});trace.vu=true;trace.d=p;if(!l||l.n!==trace.n||l.fini)T.push({n:trace.n,c:col,w:tai,p:[...p]});else l.p.push(...p);if(!env)env=setTimeout(vider,110)}
  function vider(){env=0;if(!file.length||!trace&&!T.length)return;const n=(trace||T[T.length-1]).n;envoyer({t:'trait',n,c:col,w:tai,p:file});file=[]}
  document.addEventListener('pointermove',e=>{if(!trace||e.pointerId!==trace.pid)return;if(!peut()){trace=null;return}(e.getCoalescedEvents?e.getCoalescedEvents():[e]).concat(e).forEach(q=>{const p=pos(q);if(Math.hypot(p[0]-trace.d[0],p[1]-trace.d[1])>3)pousser(p)})});
  const haut=e=>{if(trace&&e.pointerId===trace.pid){clearTimeout(env);vider();trace=null}};document.addEventListener('pointerup',haut);document.addEventListener('pointercancel',haut);
  const ajoute=(L,t)=>{const l=L.find(x=>x.n===t.n);if(l)l.p.push(...t.p);else L.push({n:t.n,c:t.c,w:t.w,p:t.p.slice()})};
  return{W,H0,HMAX,COL,TAI,ajoute,format,
    recu(m){if(!S.view||S.view.jeu!=='croquis'||peut()&&!m.force)return;
      if(m.tout){T=m.tout;tout();return}if(m.k!==T.reduce((s,t)=>s+t.p.length,0)){envoyer({t:'tout'});return}
      const l=T.find(x=>x.n===m.d.n);seg({c:m.d.c,w:m.d.w,p:l?[...l.p.slice(-2),...m.d.p]:m.d.p});ajoute(T,m.d)},
    poser(v){const z=$('#toile');if(!z)return;const k=v.code+v.g.i+v.g.s;if(k!==id){id=k;T=[];H=v.g.h||H0;toile();cadrer();tout();if(v.g.ph!=='dessin'||v.g.k)envoyer({t:'tout'})}else if(!cv)tout();z.appendChild(toile());format(v.g.h);cv.classList.toggle('actif',peut());
      if(obs)obs.disconnect();if(peut()&&window.ResizeObserver){obs=new ResizeObserver(mesurer);obs.observe(z)}},
    couleur(c){col=c;this.outils()},taille(t){tai=+t;this.outils()},outils(){document.querySelectorAll('[data-a=ccol]').forEach(b=>b.classList.toggle('on',b.dataset.v===col));document.querySelectorAll('[data-a=ctai]').forEach(b=>b.classList.toggle('on',+b.dataset.v===tai))},
    palette:()=>`<div class="outils"><div>${COL.map((c,i)=>`<button data-a="ccol" data-v="${c}" style="--c:${c}" class="${c===col?'on':''}" aria-label="${['Noir','Rouge','Bleu','Vert','Jaune','Violet','Marron','Gomme'][i]}">${i===7?'<svg viewBox="0 0 24 24"><path d="M8 20h12M5 15l9-10 6 5-9 10H8z" fill="none" stroke="#1c1730" stroke-width="2" stroke-linejoin="round"/></svg>':''}</button>`).join('')}</div><div>${TAI.map((t,i)=>`<button data-a="ctai" data-v="${t}" class="tai ${t===tai?'on':''}" aria-label="${['Fin','Moyen','Épais'][i]}"><i style="width:${6+i*7}px;height:${6+i*7}px"></i></button>`).join('')}<button class="mot" data-a="cop" data-v="annule">Annuler</button><button class="mot" data-a="cop" data-v="efface">Tout effacer</button></div></div>`};
})();
JEUX.croquis={n:'Croquis',qui:'Dès 2 joueurs · 10 min',min:2,robots:false,tous:null,
  d:'L’un dessine, les autres devinent.',
  regles:'Chacun dessine à son tour un mot secret, au doigt ou à la souris. Plus tu devines vite, plus tu marques, et le dessinateur gagne 50 points par ami qui trouve.',
  opts:{tours:1,temps:80},
  champs:(o,h)=>champ('tours','Dessins par joueur',o.tours,[[1,'1'],[2,'2'],[3,'3']],h)+champ('temps','Temps de dessin',o.temps,[[60,'1 min'],[80,'1 min 20'],[120,'2 min']],h),
  start(h,o){const J=joueurs(h).map(p=>p.id),L=[];for(let i=0;i<o.tours;i++)L.push(...J);h.g={L,M:VUS.trier('croquis',Q_CROQUIS).slice(0,L.length*3),i:0,temps:o.temps};this.tour(h)},
  tour(h){const g=h.g;while(g.i<g.L.length&&!(hj(g.L[g.i])&&online(g.L[g.i])))g.i++;if(g.i>=g.L.length)return phase('fin');g.s=g.L[g.i++];g.c=g.M.splice(0,3);g.mot=null;g.T=[];g.h=CROQ.H0;g.k=0;g.fil=[];g.rep={};g.gain={};phase('choix',15000)},
  vu:g=>g.ph==='choix'?[['croquis',...(g.c||[])]]:g.mot?[['croquis',g.mot]]:[],
  next(h){const g=h.g;if(g.ph==='choix')this.va(h,rnd(g.c));else if(g.ph==='dessin')phase('reveal',8000);else if(g.ph==='reveal')this.tour(h)},
  va(h,m){h.g.mot=m;VUS.noter('croquis',...h.g.c);phase('dessin',h.g.temps*1000)},
  pret:()=>false,
  relais(h,m,sauf){for(const id in conns)if(id!==sauf)conns[id].send(m);if(sauf!==h.hostId)CROQ.recu(m)},
  act(h,p,a){const g=h.g;
    if(a.t==='tout'){const m={t:'dessin',tout:g.T||[],force:true};if(p.id===h.hostId)CROQ.recu({t:'dessin',tout:JSON.parse(JSON.stringify(m.tout)),force:true});else if(conns[p.id])conns[p.id].send(m);return false}
    if(a.t==='mot'&&g.ph==='choix'&&p.id===g.s&&g.c.includes(a.v)){this.va(h,a.v);return}
    if(a.t==='feuille'&&g.ph==='dessin'&&p.id===g.s&&!g.T.length){g.h=Math.max(320,Math.min(CROQ.HMAX,Math.round(+a.h)||CROQ.H0));return}
    if(a.t==='trait'&&g.ph==='dessin'&&p.id===g.s){if(!Array.isArray(a.p)||a.p.length>600||!CROQ.COL.includes(a.c)||!CROQ.TAI.includes(a.w)||g.k>40000)return false;
      const d={n:String(a.n).slice(0,6),c:a.c,w:a.w,p:a.p.map((x,i)=>Math.max(0,Math.min(i%2?CROQ.HMAX:CROQ.W,Math.round(+x)||0)))};this.relais(h,{t:'dessin',k:g.k,d},p.id);CROQ.ajoute(g.T,d);g.k+=d.p.length;return false}
    if(a.t==='cop'&&g.ph==='dessin'&&p.id===g.s){if(a.v==='efface')g.T=[];else g.T.pop();g.k=g.T.reduce((s,t)=>s+t.p.length,0);this.relais(h,{t:'dessin',tout:JSON.parse(JSON.stringify(g.T)),force:true});return false}
    if(a.t==='rep'&&g.ph==='dessin'&&p.id!==g.s&&!g.rep[p.id]){const x=String(a.v||'').trim().slice(0,40);if(!x)return false;
      if(BT.norm(x)===BT.norm(g.mot)||BT.pareil(x,g.mot)&&BT.norm(x).length>=BT.norm(g.mot).length-1){const n=50+Math.round(Math.max(0,g.end-Date.now())/g.dur*10)*10;g.rep[p.id]=n;points(p,n);points(hj(g.s),50);g.gain[p.id]=n;g.gain[g.s]=(g.gain[g.s]||0)+50;g.fil.push({p:p.id,ok:1});
        if(joueurs(h).every(q=>q.id===g.s||g.rep[q.id]))phase('reveal',8000)}
      else g.fil.push({p:p.id,x});g.fil=g.fil.slice(-30);return}
    return false},
  view(h,pid){const g=h.g,o={i:g.i,n:g.L.length,s:g.s};if(g.ph==='fin'){o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0]));return o}
    if(g.ph==='choix'){if(pid===g.s)o.c=g.c;return o}
    o.k=g.k;o.h=g.h;o.fil=g.fil;o.ok=Object.keys(g.rep);o.trouve=!!g.rep[pid];if(pid===g.s||g.ph==='reveal'||o.trouve)o.mot=g.mot;
    const L=g.mot.split('');o.trous=L.map((c,i)=>/[ '’-]/.test(c)?c:i===0&&Date.now()>g.end-g.dur/2?c:'_').join('');if(g.ph==='reveal')o.gain=g.gain;return o},
  tete(g,moi){return g.ph==='reveal'?`<h1 class="q">C’était « ${esc(g.mot)} »</h1>`:g.s===moi?`<h1 class="q">Dessine « ${esc(g.mot)} »</h1>`:g.trouve?`<h1 class="q">Trouvé : ${esc(g.mot)} !</h1>`:`<h1 class="q trous" style="--l:${g.trous.length}" aria-label="${g.trous.length} lettres">${[...g.trous].map(c=>c===' '?'<s></s>':`<i class="${/[’'-]/.test(c)?'fixe':''}">${c==='_'?'':esc(c)}</i>`).join('')}</h1>`},
  fil:g=>g.fil.slice().reverse().map(m=>`<p class="${m.ok?'ok':''}">${pav(jp(m.p),26)}<span><b>${esc(jp(m.p).name)}</b> ${m.ok?'a trouvé !':esc(m.x)}</span></p>`).join('')||'<p class="vide">Les propositions s’affichent ici.</p>',
  maj(v){const g=v.g;if(g.ph!=='dessin'||!$('#fil')||v.tele&&!v.ecran&&g.trouve)return false;CROQ.format(g.h);$('#ctete').innerHTML=this.tete(g,v.moi);$('#fil').innerHTML=this.fil(g);const f=$('.saisie');if(f)f.hidden=!!g.trouve;const p=$('#pup');if(p)RACCORD.tout(p,pupitres(v,{ok:g.ok,actif:g.s}));return true},
  render(v){const g=v.g;if(g.ph==='fin')return finPartie(v);const s=jp(g.s),toi=g.s===v.moi,rv=g.ph==='reveal';
    if(g.ph==='choix')return plateau(`Dessin ${g.i}`,toi?`<h1 class="q">Que veux-tu dessiner ?</h1><div class="mots3">${g.c.map(m=>`<button data-a="mot3" data-v="${esc(m)}">${esc(m)}</button>`).join('')}</div>`:`<div class="sellette">${pav(s,120)}</div><h1 class="q">${esc(s.name)} choisit son mot…</h1>`,{actif:g.s});
    return plateau(`Dessin ${g.i}`,`<div id="ctete">${this.tete(g,v.moi)}</div><div class="atelierd"><div><div id="toile"></div>${toi&&!rv?CROQ.palette():''}${!toi&&!rv?saisie('croqin','Ta proposition',40,'Proposer').replace('class="saisie"',`class="saisie" ${g.trouve?'hidden':''}`):''}</div><div class="fil" id="fil" aria-live="polite">${this.fil(g)}</div></div>
      ${rv?verdict(toi?(g.gain[v.moi]?'Quel coup de crayon !':'Personne n’a trouvé. L’art moderne est incompris.'):g.gain[v.moi]?'Bien vu !':'Pas cette fois.',g.gain[v.moi],hote('next',g.i<g.n?'Dessin suivant':'Voir les résultats')):''}`,{ok:g.ok,gain:g.gain,actif:g.s,cl:'large'})},
  apres(v){if(v.g.ph==='dessin'||v.g.ph==='reveal')CROQ.poser(v)}
};
Object.assign(ACTIONS,{ccol:c=>CROQ.couleur(c),ctai:t=>CROQ.taille(t),cop:v=>envoyer({t:'cop',v}),mot3:v=>envoyer({t:'mot',v})});
