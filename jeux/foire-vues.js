/* ====== La foire d'empoigne : les écrans ====== la foire en 3D à gauche, les joueurs et la décision du moment à droite ;
   au téléphone, la foire en plein écran et la décision en bas. Les règles sont dans foire.js, le plateau dans foire-3d.js. */
(()=>{
  const F=FOIRE,G=JEUX.foire,CA=F.CASES,nf=n=>Math.abs(n).toLocaleString('fr-FR');
  const PIECE='<svg class="piece" viewBox="0 0 24 24" aria-label="pièces"><circle cx="12" cy="12" r="12" fill="#1c1b22"/><circle cx="12" cy="12" r="10" fill="#f3b32a"/><path d="M12 2a10 10 0 0 1 0 20Z" fill="#5c93c4"/></svg>';
  const or=n=>`<span class="or">${nf(n)}${PIECE}</span>`,nomJ=id=>`<b>${esc(jp(id).name)}</b>`;
  const dire=(t,g,x)=>esc(insec(t)).replace(/\{s\}/g,nomJ(g.s)).replace(/\{x\}/g,x?nomJ(x):'');
  const ampoules=(l,max=3)=>`<span class="amps" aria-label="${l} ampoule${l>1?'s':''}">${[0,1,2].map(i=>`<i class="${i<l?'on':i<max?'':'non'}"></i>`).join('')}</span>`;
  const b=(t,v,l,cl='btn',dis)=>`<button class="${cl}" data-a="f" data-v="${t}|${v??''}" ${dis?'disabled':''}>${l}</button>`;
  const local=(t,v,l,cl='btn b2',dis)=>`<button class="${cl}" data-a="fl" data-v="${t}|${v??''}" ${dis?'disabled':''}>${l}</button>`;
  const manette=v=>v.tele&&!v.ecran,joue=(v,id=v.g.s)=>!v.ecran&&v.moi===id;
  const DECIDE=['lancer','choix','achat','enchere','quiz','panne','dette','gestion','marche'];
  const fam=c=>F.FAM[CA[c].f],style=c=>CA[c].t==='stand'?`--fa:${fam(c)[1]};--ft:${fam(c)[2]}`:'';
  const DIT={place:`Chaque passage rapporte ${F.RECETTE} pièces, et tu choisis ton côté. Pile dessus : une deuxième recette.`,midi:'Une carte de Midi. Le plus souvent, il a bon cœur.',minuit:'Une carte de Minuit. Il n’a rien promis.',quiz:'Vrai ou faux, pour tout le monde : 100 pièces pour qui tombe ici, 40 pour les autres.',controle:'Le contrôleur garde 10 % de ta caisse.',panne:'Tu éteins le stand d’un rival jusqu’à la fin du tour suivant.'};

  /* la fiche d'un stand : ce qu'il coûte, ce qu'il rapporte */
  function fiche(v,c,court){const g=v.g,K=CA[c],S=g.S[c];if(K.t!=='stand')return `<div class="ffiche special"><h2>${insec(K.n)}</h2><p>${DIT[K.t]}</p></div>`;
    const n=S?F.famille(g,S.p,K.f):0,l=S?F.niveau(g,c):0,x2=F.double(g,c);
    return `<div class="ffiche ${S&&S.off?'eteint':''}" style="${style(c)}"><header><small>${insec(fam(c)[0])} · ${F.cote(c)?'côté lune':'côté soleil'}</small><h2>${insec(K.n)}</h2></header>
      ${S?`<p class="aqui">${pav(jp(S.p),30)} ${esc(jp(S.p).name)}${S.off?' · <strong>dans le noir</strong>':''}</p>`:''}
      ${court?'':`<ol>${[0,1,2,3].map(i=>`<li class="${S&&i===l?'la':''} ${S&&i>n?'non':''}">${ampoules(i)}${or(F.loyerNu(g,c,i))}</li>`).join('')}</ol><p class="petit">${x2?`<strong>Rapporte double ${g.i>=g.n?'pour le dernier tour':g.nuit?'cette nuit':'aujourd’hui'}.</strong> `:''}Ampoule : ${or(F.prixLampe(c))}. Il faut autant de stands de la famille que d’ampoules.</p>`}</div>`}
  /* un stand sur une ligne, dans une liste */
  const ligne=(v,c,suite='')=>{const S=v.g.S[c];return `<span class="fl" style="${style(c)}"><i></i><b>${insec(CA[c].n)}</b>${S&&S.off?'<em>éteint</em>':S?ampoules(F.niveau(v.g,c)):''}${suite}</span>`};

  /* ---------- les joueurs ---------- */
  function joueursF(v){const g=v.g;return `<ul class="fj ${g.J.length>5?'serre':''}" id="fj" style="--nb:${g.J.length}">${g.J.filter(id=>v.players.some(p=>p.id===id)).map(id=>{const p=jp(id),d=S.dOr&&S.dOr[id],n=F.mesStands(g,id);
    return `<li class="${g.s===id?'tour':''} ${p.on?'':'off'}" style="--c:${encre(p).p}"><button data-a="fl" data-v="qui|${esc(id)}" aria-label="Les stands de ${esc(p.name)}">${pav(p,44)}<span><b>${esc(p.name)}</b><small class="fams">${F.FAM.map((f,i)=>{const k=F.famille(g,id,i);return k?`<i style="--fa:${f[1]};--k:${k}"></i>`:''}).join('')||'aucun stand'}</small></span>${or(g.or[id])}</button>${d?`<em class="${d<0?'moins':''}">${signe(d)}</em>`:''}</li>`}).join('')}</ul>`}
  const horloge=v=>{const g=v.g,der=g.i>=g.n;return `<div class="fh ${g.nuit?'nuit':''}"><i>${visage(g.nuit?'N':'M')}</i><p><strong>Tour ${g.i} sur ${g.n}</strong><span>${der?'Dernier tour : tout rapporte double':g.nuit?'Nuit : le côté lune rapporte double':'Jour : le côté soleil rapporte double'}</span></p>${DECIDE.includes(g.ph)?chrono(v):''}</div>`};

  /* ---------- la décision du moment ---------- */
  const attend=(v,t)=>`<p class="fatt">${pav(jp(v.g.s),54)}<span>${t}</span></p>`;
  function vente(v,titre){const g=v.g,M=F.mesStands(g,v.moi);return `${titre}<div class="fliste">${M.map(c=>b('vends',c,ligne(v,c,`<strong>+${nf(F.revente(g,c))}</strong>`),'fsel')).join('')}</div>`}
  function marcheur(v){/* préparer un marché : ce que je veux, ce que je donne */const g=v.g,t=U.tr,moi=v.moi;
    if(!t.veux)return `<h2>Quel stand t’intéresse ?</h2><div class="fliste">${F.STANDS.filter(c=>g.S[c]&&g.S[c].p!==moi&&v.players.some(p=>p.id===g.S[c].p)).sort((a,z)=>F.famille(g,moi,CA[z].f)-F.famille(g,moi,CA[a].f)||a-z).map(c=>local('veux',c,ligne(v,c,pav(jp(g.S[c].p),30)),'fsel')).join('')}</div><div class="row">${local('trnon','','Retour','lienb')}</div>`;
    const x=g.S[t.veux].p,mien=F.mesStands(g,moi),ok=(t.donne||t.or>0)&&(t.or<0?g.or[x]>=-t.or:g.or[moi]>=t.or);
    return `<h2>Ton offre à ${esc(jp(x).name)}</h2><p class="fdeal">Pour ${ligne(v,t.veux)}</p>
      <div class="fpas">${local('or',-50,'−50','fpm')}${local('or',-10,'−10','fpm')}<strong>${t.or<0?`<small>tu demandes</small>${or(t.or)}`:`<small>tu donnes</small>${or(t.or)}`}</strong>${local('or',10,'+10','fpm')}${local('or',50,'+50','fpm')}</div>
      ${mien.length?`<label class="fdonne"><span>et un stand</span><select id="fdonne"><option value="0">Aucun</option>${mien.map(c=>`<option value="${c}" ${t.donne===c?'selected':''}>${insec(CA[c].n)}</option>`).join('')}</select></label>`:''}
      <div class="row"><button class="btn" data-a="fl" data-v="envoi|" ${ok?'':'disabled'}>Proposer</button>${local('trnon','','Annuler','lienb')}</div>`}
  function mise(v){const g=v.g,c=g.pos[g.s],K=CA[c],max=g.or[v.moi]||0;
    const tete=`${fiche(v,c,true)}`;
    if(v.ecran||!g.J.includes(v.moi))return `<h2>Enchères secrètes</h2>${tete}<p>Chacun mise une seule fois, en secret. Prix de départ : ${or(K.p)}.</p>`;
    if(g.ma!=null)return `<h2>${g.ma?`Tu mises ${or(g.ma)}`:'Tu passes'}</h2>${tete}<p>On attend les autres : ${g.mis.length} sur ${g.J.filter(id=>jp(id).on).length}.</p>`;
    if(max<10)return `<h2>Enchères secrètes</h2>${tete}<p>Ta caisse est vide, tu regardes les autres.</p>`;
    if(U.mise==null)U.mise=Math.min(max,Math.round(K.p*.05)*10);
    return `<h2>Enchères secrètes</h2>${tete}<div class="fpas">${local('mise',-50,'−50','fpm')}${local('mise',-10,'−10','fpm')}<strong><small>ta mise</small>${or(U.mise)}</strong>${local('mise',10,'+10','fpm')}${local('mise',50,'+50','fpm')}</div><div class="row">${b('mise',U.mise,'Miser')}${b('mise',0,'Passer','btn b2')}</div>`}
  function offre(v){const g=v.g,o=g.offre,c=o.veux;return `<p class="fdeal">${nomJ(g.s)} veut ${ligne(v,c)}</p><p class="fdeal">et propose ${o.donne?ligne(v,o.donne):''} ${o.or>0?`${o.donne?'plus ':''}${or(o.or)}`:o.or<0?`contre ${or(o.or)} en plus`:''}</p>`}
  function decision(v){const g=v.g,moi=joue(v),s=esc(jp(g.s).name),c=g.s?g.pos[g.s]:0,tel=v.ecran?' sur son téléphone':'';
    switch(g.ph){
      case 'periode':return `<div class="fgros">${g.i>=g.n&&g.i>1?'<h2>Dernier tour !</h2><p>Soleil ou lune, tous les stands rapportent double.</p>':g.i===1?`<h2>La foire ouvre</h2><p>Chacun part avec ${nf(F.DEPART)} pièces, et un peu plus pour ceux qui jouent après. ${esc(jp(g.J[0]).name)} commence.</p>`:g.nuit?'<h2>La nuit tombe</h2><p>Les stands du côté lune rapportent double.</p>':'<h2>Le jour se lève</h2><p>Les stands du côté soleil rapportent double.</p>'}</div>`;
      case 'lancer':return moi?`<h2>À toi de jouer</h2><div class="row">${b('des','','Lancer les dés','btn grand')}</div>`:g.s?attend(v,`${nomJ(g.s)} va lancer les dés${tel}.`):'<p>On attend le retour des joueurs.</p>';
      case 'bouge':return attend(v,g.bouge.des?`${nomJ(g.s)} lance les dés.`:`${nomJ(g.s)} se promène.`);
      case 'choix':{const L=[g.reste,13+g.reste];if(!moi)return attend(v,`${nomJ(g.s)} est au carrefour et choisit son côté${tel}.`);
        return `<h2>Quel côté ?</h2><p>Encore ${g.reste} case${g.reste>1?'s':''} à faire. Tu tomberais sur :</p><div class="fcotes">${L.map((x,i)=>{const S=g.S[x];return b('cote',i,`<small>${i?'Côté lune':'Côté soleil'}</small><b>${insec(CA[x].n)}</b><span>${CA[x].t!=='stand'?'':!S?`à vendre, ${or(CA[x].p)}`:S.p===v.moi?'chez toi':S.off?'éteint, entrée gratuite':`chez ${esc(jp(S.p).name)}, entrée ${or(F.loyer(g,x))}`}</span>`,i?'lune1':'soleil1')}).join('')}</div>`}
      case 'achat':return moi?`<h2>À vendre !</h2>${fiche(v,c)}<div class="row">${b('achete','',`Acheter ${or(CA[c].p)}`)}${b('laisse','','Aux enchères','btn b2')}</div>`:`${fiche(v,c)}${attend(v,`${nomJ(g.s)} peut l’acheter pour ${or(CA[c].p)}, ou laisser les enchères décider.`)}`;
      case 'enchere':return mise(v);
      case 'adjuge':{const a=g.adj,L=Object.entries(a.M).sort((x,y)=>y[1]-x[1]);return `<h2>${a.p?`Adjugé à ${esc(jp(a.p).name)} !`:'Personne n’en veut'}</h2>${fiche(v,a.c,true)}<ul class="fmises">${L.map(([id,n])=>`<li class="${id===a.p?'gagne':''}">${pav(jp(id),36)}<b>${esc(jp(id).name)}</b>${n?or(n):'<span>passe</span>'}</li>`).join('')}</ul>`}
      case 'info':{const x=g.info,n=x.m!=null?-x.m:x.n;return `<div class="finfo ${x.k}">${n?`<strong class="${n<0?'moins':''}">${n<0?'−':'+'}${nf(n)}</strong>`:''}<p>${dire(x.t,g,x.x)}</p></div>${x.c?fiche(v,x.c,true):''}`}
      case 'carte':{const k=g.carte;return `<div class="fcarte ${k.q}"><i>${visage(k.q==='midi'?'M':'N')}</i><small>${k.q==='midi'?'Midi':'Minuit'} s’en mêle</small><p>${esc(insec(k.t))}</p></div>`}
      case 'quiz':case 'quizr':{const rv=g.ph==='quizr',peut=g.J.includes(v.moi)&&!v.ecran;return `<p class="petit">La roulotte aux questions${rv?'':` : 100 pour ${s}, 40 pour les autres`}</p><h2 class="fq ${g.q.length>80?'long':''}">${esc(insec(g.q))}</h2>
        <div class="fvf ${rv?'fini':''}">${['Vrai','Faux'].map((t,i)=>`<button data-a="f" data-v="rep|${i}" ${rv||g.ma!=null||!peut?'disabled':''} class="${rv&&g.bon===i?'bon':''} ${g.ma===i?'on':''}">${t}${rv?`<span class="qui">${g.J.filter(id=>g.rep[id]===i).map(id=>pav(jp(id),28)).join('')}</span>`:''}</button>`).join('')}</div>
        ${rv?`<p class="fexp">${esc(insec(g.e))}</p>${g.gq[v.moi]?`<p class="fbravo">Bien vu : +${g.gq[v.moi]}</p>`:''}`:v.ecran?`<p>${g.mis.length?pl(g.mis.length,'réponse'):'Répondez sur vos téléphones'}</p>`:g.ma!=null?'<p>C’est noté.</p>':''}`}
      case 'panne':return moi?`<h2>Tu coupes le courant de qui ?</h2><div class="fliste">${F.STANDS.filter(x=>g.S[x]&&g.S[x].p!==v.moi&&!g.S[x].off).sort((x,y)=>F.loyer(g,y)-F.loyer(g,x)).map(x=>b('coupe',x,ligne(v,x,`${pav(jp(g.S[x].p),30)}${or(F.loyer(g,x))}`),'fsel')).join('')}</div>`:attend(v,`${nomJ(g.s)} a la main sur le disjoncteur, et regarde vos stands${tel}…`);
      case 'dette':return moi?vente(v,`<h2>Il faut vendre</h2><p>Tu dois ${or(g.dette.n)} et il te reste ${or(g.or[v.moi])}. La foire rachète tes stands à moitié prix.</p>`):attend(v,`${nomJ(g.s)} doit ${or(g.dette.n)} et cherche quoi vendre${tel}.`);
      case 'gestion':if(!moi)return attend(v,`${nomJ(g.s)} s’occupe de sa foire${tel}.`);if(U.tr)return marcheur(v);
        return `<h2>Ta foire</h2>${g.lampes.length?`<p>Accroche une ampoule :</p><div class="fliste">${g.lampes.map(x=>b('lampe',x,ligne(v,x,`<strong>−${nf(F.prixLampe(x))}</strong>`),'fsel')).join('')}</div>`:''}<div class="row">${b('fini','','Fin du tour')}${g.offrir?local('tr','','Proposer un marché'):''}</div>`;
      case 'marche':return joue(v,g.offre.x)?`<h2>${s} te propose un marché</h2>${offre(v)}<div class="row">${b('oui','','Marché conclu')}${b('non','','Non merci','btn b2')}</div>`:`<h2>${s} négocie avec ${esc(jp(g.offre.x).name)}</h2>${offre(v)}`}
    return ''}

  /* ---------- le plateau à plat, quand la 3D est impossible ---------- */
  function plan(v){const g=v.g,por=innerWidth<innerHeight,m=p=>por?[-p.z*20,p.x*20]:[p.x*20,p.z*20],q=(c,r,d)=>{const a=F3.angle(c)+d;return m({x:(c>13?F3.CX:-F3.CX)+r*Math.cos(a),z:r*Math.sin(a)}).map(n=>n.toFixed(1)).join(' ')},d=F3.PAS/2-.015;
    const F2={midi:['#f3b32a','#1c1b22','☀'],minuit:['#1c1b22','#f2e6cd','☾'],quiz:['#fffaf0','#e4472b','?'],controle:['#8b8a95','#fffaf0','%'],panne:['#1c1b22','#f3b32a','ϟ']};
    const cases=CA.map((K,c)=>{if(!c)return '';const f=K.t==='stand'?[fam(c)[1],fam(c)[2],K.p]:F2[K.t],[x,y]=m(F3.polaire(c,9.2)),S=g.S[c];
      return `<g data-a="fl" data-v="case|${c}"><path fill="${f[0]}" ${S&&S.off?'opacity=".4"':''} d="M${q(c,F3.RI,-d)}L${q(c,F3.RE,-d)}L${q(c,F3.RE,0)}L${q(c,F3.RE,d)}L${q(c,F3.RI,d)}L${q(c,F3.RI,0)}Z"/><text x="${x}" y="${y+8}" text-anchor="middle" fill="${f[1]}" font-size="24" font-weight="800">${f[2]}</text>${S?(([a,e])=>`<circle cx="${a}" cy="${e}" r="21" fill="${encre(jp(S.p)).p}"/><g transform="translate(${a-17} ${e-17})">${pav(jp(S.p),34)}</g>${[0,1,2].slice(0,F.niveau(g,c)).map(i=>`<circle cx="${a-13+i*13}" cy="${e+24}" r="6" fill="#ffd95a" stroke="#1c1b22" stroke-width="2"/>`).join('')}`)(m(F3.polaire(c,11.4))):''}</g>`}).join('');
    const N={},pions=g.J.filter(id=>v.players.some(p=>p.id===id)).map(id=>{const c=g.pos[id],i=N[c]=(N[c]??-1)+1,[x,y]=m(F3.pas(c));return `<g transform="translate(${x-20+i%3*16-16} ${y-24+Math.floor(i/3)*16})"><circle cx="22" cy="22" r="23" fill="${encre(jp(id)).p}" stroke="#fffaf0" stroke-width="3"/>${pav(jp(id),44)}</g>`}).join('');
    const [a,e]=m({x:-F3.CX,z:0}),[i,o]=m({x:F3.CX,z:0});
    return `<svg class="fplan" viewBox="${por?'-260 -480 520 960':'-480 -260 960 520'}"><circle cx="${a}" cy="${e}" r="110" fill="#f3b32a"/><circle cx="${i}" cy="${o}" r="110" fill="#8fbcd3"/><circle r="92" fill="#f2e6cd"/><circle r="80" fill="#e4472b"/><circle r="70" fill="#f2e6cd"/>${cases}${pions}${g.de?`<text x="${g.nuit?i:a}" y="${(g.nuit?o:e)+22}" text-anchor="middle" font-size="64" font-weight="900" fill="#1c1b22">${g.de.join(' + ')}</text>`:''}</svg>`}
  const F3=FOIRE3D;

  /* ---------- l'écran ---------- */
  function dessus(v){if(v.ecran||S.fvoir==null)return '';const g=v.g,x=S.fvoir;let h;
    if(typeof x==='number')h=fiche(v,x);
    else{const L=F.mesStands(g,x),p=jp(x);h=`<div class="fqui">${pav(p,72)}<div><h2>${esc(p.name)}</h2><p>${or(g.or[x])} en caisse, fortune ${or(F.fortune(g,x))}</p></div></div>${L.length?`<div class="fliste">${L.map(c=>local('case',c,ligne(v,c,or(F.loyer(g,c))),'fsel')).join('')}</div>`:'<p>Pas encore de stand.</p>'}`}
    return `<div class="voile fvoile" data-a="fl" data-v="ferme|"><div class="fen" role="dialog" aria-modal="true">${h}<button class="btn" data-a="fl" data-v="ferme|">Fermer</button></div></div>`}
  function render(v){const g=v.g;if(g.ph==='fin')return bilan(v);
    const cl=`foire ph-${g.ph} ${g.nuit?'nuit':''} ${joue(v)||g.ph==='marche'&&joue(v,g.offre.x)?'amoi':''}`;
    if(manette(v)){const n=F.mesStands(g,v.moi),dedans=g.J.includes(v.moi);return `<div class="${cl} fman">${horloge(v)}<div class="fpan">${decision(v)}</div>${dedans?`<div class="fmoi"><p>${pav(jp(v.moi),44)}<b>Ta caisse</b>${or(g.or[v.moi])}</p>${n.length?`<div class="fliste">${n.map(c=>local('case',c,ligne(v,c,or(F.loyer(g,c))),'fsel')).join('')}</div>`:''}</div>`:''}${dessus(v)}</div>`}
    return `<div class="${cl}"><div class="fvue">${P3D.dispo?'<div class="p3d"></div>':plan(v)}</div><div class="fcol">${horloge(v)}${joueursF(v)}<div class="fpan" id="fpan">${decision(v)}</div></div>${dessus(v)}</div>`}
  function bilan(v){const B=v.g.bilan||{},L=Object.keys(B).filter(id=>v.players.some(p=>p.id===id)).sort((x,y)=>B[y].or+B[y].st-B[x].or-B[x].st);
    return finPartie(v,L.length?`<section class="pan"><h3>Les fortunes</h3><ul class="fbil">${L.map(id=>`<li>${pav(jp(id),36)}<b>${esc(jp(id).name)}</b><span>${or(B[id].or)} en caisse, ${pl(B[id].n,'stand')} pour ${or(B[id].st)}</span></li>`).join('')}</ul><p class="petit">La moitié de la fortune s’ajoute aux scores de la soirée.</p></section>`:'')}

  /* ---------- la 3D suit la partie ---------- */
  let cle='',bruit='',orA=null,orU='';
  const DEF={boite:F3.BOITE,vue:{az:0,el:55,portrait:{az:0,el:55}},construire:F3.construire,image:F3.image,
    choisir(c){const v=S.view,g=v&&v.g;if(v.ecran||v.jeu!=='foire'||S.fvoir!=null)return;const moi=g.s===v.moi;
      if(g.ph==='choix'&&moi&&(c===g.reste||c===13+g.reste))return ACTIONS.f('cote|'+(c>13?1:0));
      if(g.ph==='panne'&&moi&&g.S[c]&&g.S[c].p!==v.moi&&!g.S[c].off)return ACTIONS.f('coupe|'+c);
      S.fvoir=c;render_()},actif:()=>true};
  /* une nuit de fête : plus claire qu'une vraie nuit */
  const NUIT=Object.assign({},P3D.AMBIANCES.nuit,{force:1.9,ambiante:2.1,haut:'#a3bdea',bas:'#4a4f86',sol:'#2c4f80'});
  const render_=()=>APP.render(),passe=v=>{const g=v.g;return g.left!=null&&g.dur?Math.max(0,g.dur-g.left):0};
  function suivre(M,v){const g=v.g,por=()=>Math.abs(M.v.az)>45,P=v.players.filter(p=>g.J.includes(p.id)).map(p=>Object.assign({},p,S.photos[p.id]?{photo:S.photos[p.id]}:null)),de=id=>P.find(p=>p.id===id);
    const large=v.ecran||!matchMedia('(max-width:900px) and (orientation:portrait)').matches,pan=$('#fpan'),jo=$('#fj');/* au téléphone, le huit reste toujours debout : il ne tourne pas quand le panneau change de hauteur */const vue=large?{az:0,el:55}:{az:90,el:58};vue.portrait=vue;if(M.def.vue.az!==vue.az){M.def.vue=vue;M.libre||M.ensemble(0)}
    M.marges(large?{h:v.ecran?60:innerHeight<520?20:150}:{h:jo?jo.offsetHeight+70:120,b:pan?Math.min(innerHeight*.45,pan.offsetHeight*.92):200});
    F3.montrer(v,de);F3.heure(g.nuit,g.i>=g.n);const amb=g.nuit?'nuit':'jour',lum=()=>M.fAmb==='nuit'?NUIT:'jour';if(M.fAmb!==amb){const d=M.fAmb;M.fAmb=amb;if(d)M.ambiance('soir',1500).then(()=>M.ambiance(lum(),1700));else M.ambiance(lum())}
    const pos=c=>{const p=F3.pas(c);return[p.x,.38,p.z]},k=g.u+'.'+g.ph+(g.bouge?g.bouge.n:''),neuf=cle!==k,mvt=g.ph==='bouge';
    if(neuf&&!mvt||!mvt)M.fGel=null;if(neuf&&mvt)M.fGel={id:g.s,c:g.bouge.de};
    M.pions(P.map(p=>{const c=M.fGel&&M.fGel.id===p.id?M.fGel.c:g.pos[p.id];return{p,k:c,pos:pos(c)}}),{taille:1.9});
    if(!neuf)return;cle=k;F3.cibler(g.ph==='choix'?[g.reste,13+g.reste]:[]);
    const zoom=(c,ms=900)=>{const p=c?F3.polaire(c,9.8):{x:0,z:0};return M.camera({cible:[p.x,1.2,p.z],dist:por()?30:27,el:42},ms)};
    if(mvt){const B=g.bouge,ici=k,av=passe(v),attend=B.des?2000:150,gel=M.fGel;
      const marche=a=>{if(cle!==ici)return;gel.id=null;if(B.C.length){zoom(B.C[B.C.length-1],B.C.length*300+200);M.deplacer(g.s,B.C.map(c=>({k:c,pos:pos(c)})),{pas:300,saut:1.1,avance:a,surCase:i=>{SFX.jouer(i===B.C.length-1?'valide':'tac');if(B.C[i]===0)SFX.jouer('bon')}})}};
      if(B.des){const x=B.de?(B.de>13?1:-1):(g.nuit?1:-1);if(av<300)M.ensemble(700);M.des(g.de,{pos:[x*F3.CX,.5,0],ms:1500,avance:Math.min(av,1500),taille:1.7,ecart:2.7,surRebond:n=>SFX.jouer(n===1?'elimine':'tic')})}
      setTimeout(()=>marche(Math.max(0,av-attend)),Math.max(0,attend-av))}
    else if(['achat','enchere','adjuge','info','carte','quiz','quizr'].includes(g.ph)&&g.s){M.sansDes();zoom(g.ph==='info'&&g.info.c?g.info.c:g.ph==='adjuge'?g.adj.c:g.pos[g.s])}
    else{if(g.ph!=='choix')M.sansDes();M.ensemble(g.ph==='periode'?1600:900)}}
  /* les sons, une fois par étape */
  function sons(v){const g=v.g,k=g.u+g.ph+(g.bouge?g.bouge.n:'');if(bruit===k)return;const debut=!bruit;bruit=k;
    const s={periode:'annonce',lancer:joue(v)?'question':'',choix:joue(v)?'question':'',achat:'neutre',enchere:'annonce',adjuge:g.adj&&g.adj.p?'bon':'neutre',carte:'rideau',quiz:'question',marche:'question',dette:'rate',fin:'fin',
      quizr:g.gq&&(v.ecran?Object.keys(g.gq).length:g.gq[v.moi])?'bon':'rate',info:g.info&&({gain:'bon',achat:'bon',marche:'bon',paie:'rate',lampe:'valide',panne:'elimine',refus:'neutre',perdu:'neutre',calme:'neutre'})[g.info.k],panne:'roulement'}[g.ph];
    if(s&&!(debut&&g.ph!=='periode'))SFX.jouer(s)}
  /* ce qui entre et sort des caisses s'affiche à côté du joueur, le temps de le lire */
  function caisses(v){const g=v.g;if(!g.or)return;const k=JSON.stringify(g.or);if(k===orU)return;const d={};if(orA)for(const id in g.or)if(orA[id]!=null&&orA[id]!==g.or[id])d[id]=g.or[id]-orA[id];orA=Object.assign({},g.or);orU=k;if(!Object.keys(d).length)return;S.dOr=d;clearTimeout(S.dT);S.dT=setTimeout(()=>{S.dOr=null;document.querySelectorAll('.fj em').forEach(e=>e.remove())},2600)}

  /* ---------- Midi et Minuit ---------- */
  function ecran(v,g){const une=(k,ms=500)=>{const L=REPLIQUES[k];if(L)DUO.plusTard(()=>DUO.dire(L[(g.u+g.i)%L.length]),ms)},i=g.info||{};
    if(g.ph==='fin'){const s=Object.values(g.scores),m=Math.max(...s);return une(s.filter(x=>x===m).length>1?'egalite':'victoire',2600)}
    if(g.ph==='periode')return une(g.i===1?'foiredebut':g.i>=g.n?'foirefinale':g.nuit?'foirenuit':'foirejour');
    if(g.ph==='carte')return DUO.plusTard(()=>DUO.dire([[g.carte.q==='midi'?'M':'N',g.carte.t]],true),350);
    if(g.ph==='quiz')return DUO.plusTard(()=>DUO.dire([[DUO.quiLit(g.q),g.q]],true),350);
    if(g.ph==='dette')return une('foiredette');if(g.ph==='panne')return une('foirepanne');
    if(g.ph==='enchere'&&g.u%3===1)return une('foireenchere');
    if(g.ph==='info'){if(/chapeau/.test(i.t))return une('foirechapeau');if(/toute la famille/.test(i.t))return une('foirefamille');if(i.k==='paie'&&i.m>=200)return une('foirecher');if(i.k==='marche')return une('foiremarche');if(i.k==='lampe'&&g.u%3===0)return une('foirelampe')}}

  Object.assign(ACTIONS,{
    f(x){const[t,v]=x.split('|');SFX.jouer('valide');envoyer({t,v})},
    fl(x){const[t,w]=x.split('|'),v=S.view,g=v.g,n=+w;
      if(t==='ferme')S.fvoir=null;else if(t==='case')S.fvoir=n;else if(t==='qui')S.fvoir=w;
      else if(t==='tr')U.tr={veux:0,donne:0,or:0};else if(t==='trnon')U.tr=null;else if(t==='veux')U.tr={veux:n,donne:0,or:Math.min(g.or[v.moi],CA[n].p)};
      else if(t==='or'){const x=g.S[U.tr.veux].p;U.tr.or=Math.max(-g.or[x],Math.min(g.or[v.moi],U.tr.or+n))}
      else if(t==='mise')U.mise=Math.max(10,Math.min(g.or[v.moi],U.mise+n));
      else if(t==='envoi'){SFX.jouer('valide');return envoyer({t:'offre',v:U.tr})}
      render_()}});
  document.addEventListener('change',e=>{if(e.target.id==='fdonne'&&U.tr){U.tr.donne=+e.target.value;render_()}});
  Object.assign(G,{render(v){caisses(v);return render(v)},ecran,
    apres(v){sons(v);if(v.g.ph==='fin'){S.fvoir=null;cle='';orA=null;orU='';bruit='';return}
      if(!manette(v)&&P3D.dispo)P3D.monter('foire',DEF).then(M=>{const w=S.view;if(M&&w&&w.jeu==='foire'&&w.g&&w.g.J&&w.g.ph!=='fin')suivre(M,w)})}})
})();
