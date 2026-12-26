/* ====== Une case en moins ====== une phrase à trous, sept cartes en main : chacun la complète, on lit à voix haute, puis toute la table vote.
   Le contenu est dans jeux/mots-trous.js. À cinq phrases ou moins, Minuit pose aussi une carte, tirée au hasard.
   g.mains : les cartes de chacun ; g.joue : ce qu'il a posé, une carte par trou ; g.lots : les phrases à lire, par paquets de sept au plus. */
const TROU=(()=>{
  const voyelle=x=>/^([aeiouàâéèêëîïôùûœ]|yeux|h(?!aricot|am|a[iî]|éris|éros|omard|onte|ér[oi]s|ibou|ors|uit))/i.test(x),
    nu=x=>x.replace(/^(des |du |de la |de l’)/i,''),sansArt=x=>x.replace(/^(une? |des |du |de la |de l’|le |la |les |l’)/i,'');
  /* le mot juste avant le trou se contracte avec l'article de la carte : « de » + « le poney » donne « du poney » */
  function coller(avant,x){
    const m=avant.match(/(^|[\s’«])(de|à|que|sans|en) $/i);if(!m)return[avant,x];
    const mot=m[2],k=mot.toLowerCase(),tete=avant.slice(0,-mot.length-1),maj=t=>mot[0]===mot[0].toUpperCase()?maj1(t):t;
    if(k==='de'){if(/^le /i.test(x))return[tete,maj('du ')+x.slice(3)];if(/^les /i.test(x))return[tete,maj('des ')+x.slice(4)];x=nu(x);return voyelle(x)?[tete+mot[0]+'’',x]:[avant,x]}
    if(k==='à'){if(/^le /i.test(x))return[tete,maj('au ')+x.slice(3)];if(/^les /i.test(x))return[tete,maj('aux ')+x.slice(4)];return[avant,x]}
    if(k==='que')return voyelle(x)?[tete+mot.slice(0,-1)+'’',x]:[avant,x];
    return[avant,k==='en'?sansArt(x):nu(x)]}
  /* la phrase en morceaux [texte, carte ou rien], le prénom déjà en place */
  function morceaux(q,nom,C=[]){const T=q.split('_'),R=[];
    T.forEach((t,i)=>{t=t.replace(/\b(de|que) \{j\}/g,(_,a)=>(voyelle(nom)?a.slice(0,-1)+'’':a+' ')+nom).replace(/\{j\}/g,nom);
      if(i===T.length-1)return R.push([t,null]);
      let x=C[i]||'';if(x){[t,x]=coller(t,x);const av=R.map(r=>r[0]+(r[1]||'')).join('')+t;if(/(^|[.!?] )$/.test(av))x=maj1(x)}R.push([t,x])});return R}
  const texte=(q,nom,C)=>morceaux(q,nom,C).map(r=>r[0]+(r[1]||'')).join('');
  const html=(q,nom,C)=>{const M=morceaux(q,nom,C);return M.map(([t,x],i)=>{
    /* la ponctuation reste accrochée à la carte, jamais seule à la ligne */
    const suite=i<M.length-1?(M[i+1][0].match(/^( ?[.,;:!?»]+)+/)||[''])[0]:'',deb=i?(t.match(/^( ?[.,;:!?»]+)+/)||[''])[0]:'';
    t=t.slice(deb.length);return esc(insec(t))+(x==null?'':`<span class="tenu">${x?`<mark>${esc(insec(x))}</mark>`:'<i class="trou"></i>'}${esc(insec(suite))}</span>`)}).join('')};
  /* ce qu'un joueur écrit sur sa carte blanche : l'article en minuscule, pas de point final */
  const propre=x=>String(x||'').replace(/[_{}<>\u0000-\u001f]/g,' ').trim().replace(/\s+/g,' ').replace(/'/g,'’').replace(/\.+$/,'').slice(0,60).replace(/^((Une?|Des|Du|De|Les?|La|Mon|Ma|Mes|Ton|Ta|Tes|Son|Sa|Ses) |L’)/,m=>m.toLowerCase());
  return{coller,morceaux,texte,html,propre,nb:q=>q.split('_').length-1}
})();
JEUX.trous={n:'Une case en moins',qui:'Dès 3 joueurs · 15 min',min:3,tous:['ecrire','vote'],brut:true,MAIN:7,LOT:7,
  d:'Une phrase, un trou, et tes pires idées.',
  regles:'Une phrase à trous s’affiche. Bouche le trou avec la carte la plus drôle de ta main, en secret. On lit tout à voix haute, puis chacun vote pour sa phrase préférée. 100 points par vote, 100 de plus si tout le monde vote pour toi. La carte blanche, tu l’écris toi-même.',
  opts:{n:8,ton:'tous',blanches:1,temps:60},
  champs:(o,h)=>champ('n','Phrases',o.n,[[5,'5'],[8,'8'],[12,'12'],[20,'20']],h)+champ('ton','Humour',o.ton,[['tous','Tout public'],['adulte','Entre adultes']],h)+champ('blanches','Cartes blanches par joueur',o.blanches,[[0,'Aucune'],[1,'1'],[3,'3'],[99,'Sans limite']],h)+champ('temps','Temps pour choisir',o.temps,[[40,'40 secondes'],[60,'1 min'],[90,'1 min 30']],h),
  start(h,o){const A=o.ton==='adulte',T=(k,x)=>VUS.trier(k,x.split('\n')),
      /* entre adultes : une ligne corsée toutes les « pas », sans jamais en manquer */
      mele=(L,M,pas)=>{const R=[];while(L.length||M.length){R.push(...L.splice(0,pas));if(M.length)R.push(M.shift())}return R},
      Q=T('trous-q',Q_TROUS);
    h.g={Q:(A?mele(Q,T('trous-q',Q_TROUS_A),1):Q).slice(0,o.n),P:A?mele(T('trous-c',Q_CASES),T('trous-c',Q_CASES_A),2):T('trous-c',Q_CASES),
      n:o.n,i:0,temps:o.temps,mains:{},blanches:o.blanches,reste:{},donnes:{},noms:[],top:null};this.tour(h)},
  /* une phrase brute et ma main : chaque appareil retient ce qu'il a eu sous les yeux */
  vu:g=>g.q?[['trous-q',g.q],...(g.main&&g.main.length?[['trous-c',...g.main]]:[])]:[],
  /* complète la main d'un joueur ; un retardataire reçoit la sienne au premier affichage */
  donner(g,id){const M=g.mains[id]=g.mains[id]||[];while(M.length<this.MAIN&&g.P.length)M.push(g.P.shift());if(g.reste[id]==null){g.reste[id]=g.blanches;g.donnes[id]=2}return M},
  tour(h){const g=h.g,J=joueurs(h);if(g.i>=g.n||g.i>=g.Q.length||J.length<2)return phase('fin');
    g.q=g.Q[g.i++];g.dbl=g.i===g.n&&g.n>1;
    if(!g.noms.length)g.noms=shuffle(J.map(p=>p.name));g.j=g.noms.shift();
    J.forEach(p=>this.donner(g,p.id));g.joue={};g.lots=null;g.rep={};g.gain={};g.ok2=null;phase('ecrire',(g.temps+(TROU.nb(g.q)>1?20:0))*1000)},
  next(h){const g=h.g;
    if(g.ph==='ecrire'){const L=Object.keys(g.joue).filter(id=>hj(id)).map(p=>({p,x:g.joue[p].map(c=>c.x)}));if(!L.length)return this.tour(h);
      /* les cartes jouées repartent sous la pile, et la main se complète */
      L.forEach(({p})=>{const M=g.mains[p];g.joue[p].forEach(c=>{if(c.i==='*')return g.reste[p]--;M.splice(M.indexOf(c.x),1);g.P.push(c.x)})});
      if(L.length<6)L.push({p:'minuit',x:Array.from({length:TROU.nb(g.q)},()=>{const c=g.P.shift();g.P.push(c);return c})});
      const F=shuffle(L),k=Math.ceil(F.length/this.LOT);g.lots=Array.from({length:k},(_,i)=>F.filter((_,j)=>j%k===i));g.z=0;return this.lire(h,0)}
    if(g.ph==='lecture')return g.lu<g.lots[g.z].length-1?this.lire(h,g.lu+1):(g.rep={},phase('vote',(20+4*g.lots[g.z].length)*1000));
    if(g.ph==='vote')return this.compter(h);
    if(g.ph==='reveal'){if(++g.z<g.lots.length)return this.lire(h,0);this.tour(h)}},
  /* une phrase à la fois. Un joueur présent la lit à voix haute et passe à la suivante ; sinon elle avance toute seule. */
  lire(h,k){const g=h.g;g.lu=k;g.gain={};if(!k||!online(g.voix)){const H1=joueurs(h).filter(p=>!isBot(p.id)).map(p=>p.id);g.tourV=(g.tourV||0)+1;g.voix=H1[g.tourV%H1.length]||null}
    phase('lecture',7000+TROU.texte(g.q,g.j,g.lots[g.z][k].x).length*90)},
  compter(h){const g=h.g,L=g.lots[g.z],V=Object.entries(g.rep).filter(([id])=>hj(id)),k=g.dbl?2:1;g.gain={};
    L.forEach((c,i)=>{c.v=V.filter(([,x])=>x===i).map(([id])=>id);const autres=V.filter(([id])=>id!==c.p).length;c.plein=autres>1&&c.v.length===autres;
      if(c.p!=='minuit')AMB.plus(g,c.p,(100*c.v.length+(c.plein?100:0))*k);
      if(c.v.length&&c.p!=='minuit'&&(!g.top||c.v.length/autres>g.top.r))g.top={q:g.q,j:g.j,x:c.x,p:c.p,v:c.v.length,r:c.v.length/autres}});
    phase('reveal',16000)},
  pret(h,id){const g=h.g;return g.ph==='ecrire'?!!g.joue[id]:g.ph==='vote'?g.rep[id]!=null:true},
  act(h,p,a){const g=h.g;
    if(g.ph==='ecrire'){const M=this.donner(g,p.id);
      if(a.t==='poser'){const V=a.v,n=TROU.nb(g.q);if(!Array.isArray(V)||V.length!==n||new Set(V).size!==n)return false;
        const C=V.map(i=>i==='*'?{i,x:g.reste[p.id]>0?TROU.propre(a.x):''}:{i:+i,x:M[+i]});if(C.some(c=>!c.x))return false;g.joue[p.id]=C;return}
      if(a.t==='reprendre'&&g.joue[p.id]){delete g.joue[p.id];return}
      if(a.t==='redonne'&&g.donnes[p.id]>0&&!g.joue[p.id]){g.donnes[p.id]--;g.P.push(...M.splice(0));this.donner(g,p.id);return}}
    if(a.t==='suivante'&&g.ph==='lecture'&&p.id===g.voix&&+a.v===g.lu)return this.next(h);
    if(a.t==='rep'&&g.ph==='vote'){const c=g.lots[g.z][+a.v];if(!c||c.p===p.id)return false;g.rep[p.id]=+a.v;return}
    return false},
  bot(h,b){const g=h.g;if(g.ph==='ecrire')return{t:'poser',v:shuffle(this.donner(g,b.id).map((_,i)=>i)).slice(0,TROU.nb(g.q))};
    if(g.ph==='vote')return{t:'rep',v:rnd(g.lots[g.z].map((_,i)=>i).filter(i=>g.lots[g.z][i].p!==b.id))};return null},
  /* le même joueur, revenu sur un autre appareil */
  remplace(h,a,b){const g=h.g;for(const k of['mains','reste','donnes','joue','rep'])if(g[k]&&g[k][a]!=null){g[k][b]=g[k][a];delete g[k][a]}(g.lots||[]).flat().forEach(c=>{if(c.p===a)c.p=b;if(c.v)c.v=c.v.map(x=>x===a?b:x)});if(g.voix===a)g.voix=b;if(g.top&&g.top.p===a)g.top.p=b},
  view(h,pid){const g=h.g,o={i:g.i,n:g.n};if(g.ph==='fin'){o.top=g.top;return AMB.fin(h,o)}
    Object.assign(o,{q:g.q,j:g.j,dbl:g.dbl});
    if(g.ph==='ecrire'){o.ok=Object.keys(g.joue);if(hj(pid)){const M=this.donner(g,pid);Object.assign(o,{main:M.slice(),ma:g.joue[pid]||null,reste:g.reste[pid],donnes:g.donnes[pid]})}return o}
    /* pendant la lecture et le vote, l'auteur ne part vers aucun écran */
    const L=g.lots[g.z];Object.assign(o,{z:g.z+1,m:g.lots.length,encore:g.z<g.lots.length-1});
    if(g.ph==='lecture')return Object.assign(o,{s:'lu'+g.lu,lu:g.lu,nb:L.length,voix:g.voix,x:L[g.lu].x});
    o.ma=g.rep[pid]??null;o.L=L.map(c=>Object.assign({x:c.x,moi:c.p===pid},g.ph==='reveal'?{p:c.p,v:c.v,plein:c.plein}:{}));o.s='v'+g.z;
    if(g.ph==='vote')o.ok=Object.keys(g.rep);else o.gain=g.gain;return o},
  dit(v,g){if(g.ph==='ecrire')return g.dbl?'finale':g.i%3===1?'trouschoix':'';if(g.ph==='vote')return'trousvote';if(g.ph!=='reveal')return'';
    const m=Math.max(0,...g.L.map(c=>c.v.length)),W=g.L.filter(c=>c.v.length===m);return!m?'personne':W.length===1&&W[0].p==='minuit'?'trousminuit':W[0].plein?'trousplein':'trousbravo'},
  bravo(v,n){const c=v.g.L.find(c=>c.moi);return!c?(v.g.m>1?'Ta phrase est dans une autre série.':'Tu n’as rien posé.'):c.plein?'Tout le monde a voté pour toi !':c.v.length>2?'Tu as fait rire la table !':n?'Quelqu’un a ri !':'Personne n’a compris ton génie.'},

  /* ---------- les écrans ---------- */
  phrase:(g,C,cl='')=>`<div class="tph ${cl} ${g.q.length+(C||[]).join('').length>95?'long':''}"><p>${TROU.html(g.q,g.j,C)}</p></div>`,
  /* les cartes choisies, dans l'ordre des trous : un numéro de ma main, ou « * » pour la carte blanche */
  choix(){return U.sel=U.sel||[]},
  textes(g){const x=TROU.propre(U.blanche||'');return this.choix().map(i=>i==='*'?x||'…':g.main[i])},
  /* une carte touchée ne redessine que ce qui change : la page ne saute pas sous le doigt */
  maj(v){const g=v.g;if(g.ph==='vote'){if(U.vma!==g.ma||!$('.tvote'))return false;const p=$('#pup');if(p)p.outerHTML=pupitres(v,{ok:g.ok});return true}
    if(g.ph!=='ecrire'||!$('#tmain')||g.ma||U.tcle!==this.cle(g))return false;const p=$('#pup');if(p)p.outerHTML=pupitres(v,{ok:g.ok});return true},
  cle:g=>[g.main,g.reste,g.donnes,!!g.ma].join('|'),
  apres(v){const g=v.g;U.vma=g.ma;if(g.ph==='ecrire'){U.tcle=this.cle(g);if($('#tmain')&&!g.ma)this.toucher()}},
  toucher(){const g=S.view.g,s=this.choix(),n=TROU.nb(g.q),b=s.includes('*');
    document.querySelectorAll('#tmain [data-v]').forEach(x=>{const k=s.indexOf(x.dataset.v==='*'?'*':+x.dataset.v);x.classList.toggle('on',k>=0);x.setAttribute('aria-pressed',k>=0);x.querySelector('i').textContent=k<0?'':n>1?k+1:'✓'});
    const f=$('#tblanche');if(f)f.hidden=!b;const t=$('#tphr');if(t)t.innerHTML=this.phrase(g,this.textes(g));
    const ok=$('#tposer');if(ok){ok.disabled=s.length<n||b&&!TROU.propre(U.blanche||'');ok.textContent=n>1?'Jouer ces cartes':'Jouer cette carte'}},
  main(v,T){const g=v.g;if(g.ph==='lecture'&&g.voix!==v.moi)return T.attente(v,'Écoute bien',g.voix?`${esc(jp(g.voix).name)} lit les phrases à voix haute.`:'Les phrases s’affichent sur la télé.');
    if(g.ph==='vote'&&g.ma!=null)return T.envoye(v,TROU.texte(g.q,g.j,g.L[g.ma].x),-1,'Tu as voté pour')},
  render(v){const g=v.g,rv=g.ph==='reveal';
    if(g.ph==='fin'){const t=g.top;return finPartie(v,t?`<section class="pan tmeil"><h3>La phrase de la partie</h3>${this.phrase(t,t.x)}<p class="tsig">${pav(jp(t.p),44)}<span><b>${esc(jp(t.p).name)}</b> ${pl(t.v,'vote')}</span></p></section>`:'')}
    const titre=`Phrase ${g.i}`+(g.m>1?`, ${g.z===1?'première':g.z===2?'deuxième':'troisième'} série`:''),o={ok:g.ok,gain:g.gain,cl:g.dbl?'double':''};
    if(g.ph==='ecrire'){const n=TROU.nb(g.q);
      if(v.ecran)return plateau(titre,`${this.phrase(g,[],'geante')}<p class="consigne">${n>1?'Deux trous, deux cartes. Choisissez en secret.':'Choisissez votre carte en secret.'}</p>`,o);
      if(g.ma)return plateau(titre,`${this.phrase(g,g.ma.map(c=>c.x))}<p class="verdict">C’est joué ! On attend les autres.</p><div class="row"><button class="btn b2" data-a="reprendre">Changer d’avis</button></div>`,o);
      return plateau(titre,`<div id="tphr" class="tcolle" aria-live="polite">${this.phrase(g,[])}</div>
        <form id="tblanche" class="saisie" hidden><input id="tblin" maxlength="60" autocomplete="off" placeholder="un poney, ma voisine…" aria-label="Ta carte blanche" enterkeyhint="done"></form>
        <div id="tmain" class="tmain" role="group" aria-label="Tes cartes">${g.main.map((x,i)=>`<button data-a="tcarte" data-v="${i}" aria-pressed="false"><span>${esc(insec(maj1(x)))}</span><i></i></button>`).join('')}${g.reste>0?`<button class="blanche" data-a="tcarte" data-v="*" aria-pressed="false"><span>Carte blanche<small>${g.reste>50?'écris la tienne':`écris la tienne (encore ${g.reste})`}</small></span><i></i></button>`:''}</div>
        <div class="row tpose"><button class="btn grand" id="tposer" data-a="poser" disabled>Jouer cette carte</button>${g.donnes>0?`<button class="lienb" data-a="redonne">Changer toutes mes cartes (encore ${g.donnes})</button>`:''}</div>`,o)}
    if(g.ph==='lecture'){const moi=g.voix===v.moi;
      return plateau(titre,`<p class="tnum">${g.lu+1}<small>/${g.nb}</small></p>${this.phrase(g,g.x,'geante lue')}<div class="sellette tvoix">${g.voix?pav(jp(g.voix),64):''}<p>${moi?'À toi de la lire à voix haute, avec le ton.':g.voix?`${esc(jp(g.voix).name)} lit à voix haute.`:''}</p></div>${moi?`<div class="row tsuite"><button class="btn grand" data-a="suivante" data-v="${g.lu}">${g.lu+1<g.nb?'Phrase suivante':'Passer au vote'}</button></div>`:''}`,o)}
    const m=rv?Math.max(1,...g.L.map(c=>c.v.length)):0,W=rv?g.L.filter(c=>c.v.length===m):[],nom=c=>c.p==='minuit'?'Minuit':c.p===v.moi&&!v.ecran?'toi':esc(jp(c.p).name);
    return plateau(titre,`<h1 class="q tq">${rv?(!W.length?'Personne n’a voté':W.length>1?'Égalité !':W[0].p===v.moi?'Ta phrase l’emporte !':W[0].p==='minuit'?'Minuit vous bat, au hasard':`${nom(W[0])} l’emporte !`):v.ecran?'Votez pour la meilleure':'Ta préférée ?'}</h1>
      <div class="defs tvote ${rv?'fini':''} n${g.L.length}">${g.L.map((c,i)=>`<button data-a="rep" data-v="${i}" ${rv||c.moi?'disabled':''} class="${rv&&c.v.length===m?'bon':''} ${g.ma===i?'on':''} ${c.moi&&!rv?'mien':''}" ${rv?'':`aria-pressed="${g.ma===i}"`}><span>${TROU.html(g.q,g.j,c.x)}</span>${rv?`<small class="tsig">${c.p==='minuit'?`<i class="lunev">${visage('N')}</i>`:pav(jp(c.p),30)} <span>${maj1(nom(c))}${c.plein?' · carton plein !':''}</span></small><span class="qui">${c.v.map(id=>pav(jp(id),30)).join('')}</span>`:c.moi?'<small>la tienne</small>':''}</button>`).join('')}</div>
      ${rv?verdict(v.ecran?(W.length===1?`${maj1(nom(W[0]))} récolte ${pl(m,'vote')}.`:W.length?`${pl(m,'vote')} chacun.`:'On passe à la suite.'):this.bravo(v,g.gain[v.moi]),g.gain[v.moi],hote('next',g.encore?'Série suivante':g.i<g.n?'Phrase suivante':'Voir les résultats')):`<p class="aide">${g.ma!=null?'C’est noté. Tu peux encore changer.':'Impossible de voter pour la tienne.'}</p>`}`,o)}
};
Object.assign(ACTIONS,{
  tcarte(v){const J=JEUX.trous,g=S.view.g,s=J.choix(),i=v==='*'?'*':+v,k=s.indexOf(i),n=TROU.nb(g.q);SFX.jouer('elimine');
    /* une deuxième touche repose la carte ; quand tous les trous sont pris, la nouvelle remplace la dernière */
    if(k>=0)s.splice(k,1);else{if(s.length>=n)s.pop();s.push(i)}J.toucher();if(i==='*'&&k<0)$('#tblin').focus()},
  poser(){const s=JEUX.trous.choix();SFX.jouer('valide');envoyer({t:'poser',v:s.slice(),x:U.blanche||''})},
  reprendre(){U.sel=[];U.blanche='';envoyer({t:'reprendre'})},
  redonne(){U.sel=[];U.blanche='';SFX.jouer('valide');envoyer({t:'redonne'})},
  suivante(v){SFX.jouer('valide');envoyer({t:'suivante',v})}});
document.addEventListener('input',e=>{if(e.target.id==='tblin'){U.blanche=e.target.value;JEUX.trous.toucher()}});
document.addEventListener('submit',e=>{if(e.target.id==='tblanche'){const b=$('#tposer');if(b&&!b.disabled)ACTIONS.poser()}});
