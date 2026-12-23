/* ====== Accueil : tous les jeux, le personnage, rejoindre ou ouvrir un salon ====== */
JEUX.loupgarou={n:'Loup-garou',qui:'Dès 4 joueurs · 30 min',min:4,lien:true,teinte:'#d46048',opts:{},
  d:'La nuit de Brumeval : des rôles secrets, un conteur, et des loups parmi vous. L’appli tient le rôle du meneur.',
  regles:'Tout le salon part pour Brumeval avec le même code. Les rôles et les règles se choisissent là-bas, on peut y ajouter des robots, et l’hôte ramène tout le monde au salon ensuite.'};
/* emblèmes gravés, dans l'esprit des cartes de rôle (viewBox 64) */
const EMJ={
loupgarou:'<path fill-rule="evenodd" d="M13 5L24 19Q32 16 40 19L51 5L53 23Q59 29 57 37L51 39L53 45L43 49L36 59Q32 62 28 59L21 49L11 45L13 39L7 37Q5 29 11 23Z M17 11L23 20L19 22Z M47 11L41 20L45 22Z M19 31L28 34L26 37Z M45 31L36 34L38 37Z M32 22L30 28L32 31L34 28Z M28.5 47Q32 45 35.5 47L32 53Z"/>',
blindtest:'<path fill-rule="evenodd" d="M10 6Q4 12 8 24Q13 37 23 39Q28 39 29 35Q36 32 42 35Q46 38 44 44H49Q51 34 44 30Q37 26 29 27Q28 16 21 9Q15 3 10 6Z M12.5 9.500Q16 8 20 14Q25 22 25.500 30Q25.500 35 22.500 35Q15 33 11.500 22Q9 12 12.500 9.500Z"/><path d="M14 14Q19 17 23 32Q14 26 14 14Z" opacity=".55"/><path d="M12 45.500H54V48.500H12Z"/><path fill-rule="evenodd" d="M14 50.500H52L54 57H58V61H8V57H12Z M21 53.500L20 57H46L45 53.500Z"/>',
connais:'<g transform="translate(-3 0)"><path d="M27 8Q12 5 8 18Q6 26 9 32L6 57H26L25 48Q31 49 30 43L29.5 39L31.5 37L29.5 35L30.5 32.5L28 28Q28.500 23 27 20Z"/></g><g transform="translate(3 0)"><path d="M37 8Q52 5 56 18Q58 26 55 32L58 57H38L39 48Q33 49 34 43L34.500 39L32.500 37L34.500 35L33.500 32.500L36 28Q35.500 23 37 20Z"/></g>',
quidenous:'<path d="M20 19L23 6L29 13L32 3L35 13L41 6L44 19Z"/><path fill-rule="evenodd" d="M32 21.500A9.500 9.500 0 0 1 38.500 38Q48 41 49 59H15Q16 41 25.500 38A9.500 9.500 0 0 1 32 21.500Z"/><path d="M11.500 30A6.500 6.500 0 0 1 16 41Q11 47 11.500 57H2Q2 45 8 41.500A6.500 6.500 0 0 1 11.500 30Z M52.500 30A6.500 6.500 0 0 0 48 41Q53 47 52.500 57H62Q62 45 56 41.500A6.500 6.500 0 0 0 52.500 30Z" opacity=".6"/>',
mot:'<path fill-rule="evenodd" d="M4 13Q19 8 31 15V56Q19 49 4 53Z M10 21V24Q18 22 26 25V22Q18 19 10 21Z M10 29V32Q18 30 26 33V30Q18 27 10 29Z M10 37V40Q18 38 26 41V38Q18 35 10 37Z"/><path fill-rule="evenodd" d="M60 13Q45 8 33 15V56Q45 49 60 53Z M46.500 18Q52 18 52 23Q52 26.500 48.500 28.500V32H44.500V26.500Q48 25 48 23Q48 21.500 46.500 21.500Q44.500 21.500 44.500 24H40.500Q40.800 18 46.500 18Z M46.500 34.500A2.400 2.400 0 1 0 46.600 34.500Z"/>'};
const embleme=(k,cl='')=>`<svg class="emb ${cl}" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">${EMJ[k]}</svg>`;

function copier(t,ok){const f=()=>{S.copie=ok;render();setTimeout(()=>{S.copie=false;render()},2200)};
  if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({text:t}).catch(()=>{});
  else if(navigator.clipboard)navigator.clipboard.writeText(t).then(f,()=>{S.err='La copie a échoué.';render()});}
const inviteLien=()=>new URL(lien('./',{rejoindre:S.view.code}),location.href).href;

function barreHaut(){const v=S.view;
  return `<div class="bar">${S.role||S.page!=='accueil'?`<button class="pill" data-a="${S.role?'quitter':'accueil'}">‹ ${S.role?'Quitter':'Tous les jeux'}</button>`:''}${v&&v.code?`<span class="pill">Salon <b>${esc(v.code)}</b></span>`:''}${v&&v.host&&v.phase==='jeu'?'<button class="pill" data-a="lobby">Arrêter ce jeu</button>':''}<span class="grow"></span><button class="pill" data-a="music" aria-pressed="${MUSIC.on}" aria-label="Musique d’ambiance">${ICO.music}<span class="lb">${MUSIC.on?'Musique':'Musique coupée'}</span></button>${S.inst&&!S.role?'<button class="pill" data-a="install">Installer</button>':''}</div>`}
function carte(k,o={}){const j=JEUX[k];return `<article class="jeu ${o.cl||''}" style="--t:${o.t||j.teinte}"><div class="vig">${embleme(o.e||k)}</div><div class="txt"><p class="qui">${o.qui||j.qui}</p><h3>${o.n||j.n}</h3><p>${o.d||j.d}</p><div class="row">${o.b||`<button class="btn" data-a="ouvrir" data-v="${k}">Jouer entre amis</button>`}</div></div></article>`}
function vAccueil(){
  const join=ld('sl-join'),sauve=ld('sl-host'),e=MOT.etat();
  return `<div class="top hero"><div class="scenebox">${scene(false,false)}</div><div class="ttl"><p class="kick">Des jeux entre amis</p><h1>Les veillées de Brumeval</h1><div class="orn"></div><p>Ouvre un salon, donne le code à tes amis, et enchaînez les jeux, chacun sur son écran.</p></div></div>
  <div class="wrap accueil">
  <section class="entree card">
    <div class="qui-es-tu"><button class="portrait" data-a="perso" aria-label="Modifier mon personnage">${meFace(84)}</button><div><label for="nm">Ton prénom</label><input id="nm" maxlength="18" value="${esc(ME.name)}" placeholder="Prénom" autocomplete="off"><button class="lienb" data-a="perso" aria-expanded="${S.atelier}">${S.atelier?'Fermer l’atelier':'Changer de tête'}</button></div></div>
    <form id="joinf"><label for="code">Rejoindre un salon</label><div class="row"><input id="code" maxlength="4" placeholder="CODE" autocomplete="off" value="${esc(S.invite||(join&&join.code)||'')}"><button class="btn" type="submit">Rejoindre</button></div></form>
    <div class="ouvre"><span class="lab">Ouvrir le tien</span><button data-a="ouvrir" data-v="blindtest">Ouvrir un salon</button>${sauve&&sauve.code?`<button class="lienb" data-a="reprendre">Reprendre le salon ${esc(sauve.code)}</button>`:''}</div>
    ${S.err?`<p class="err" role="alert">${esc(S.err)}</p>`:''}
  </section>
  ${S.atelier?`<div class="atbox">${atelier()}</div>`:''}
  <h2 class="titre">À plusieurs</h2>
  <div class="jeux">
    ${carte('loupgarou',{cl:'grand',b:`<a class="btn" href="${lien('loup-garou.html')}">Entrer dans Brumeval</a>`})}
    ${carte('blindtest')}${carte('connais')}${carte('quidenous')}
  </div>
  <h2 class="titre">En solo</h2>
  <div class="jeux solo">
    ${carte('blindtest',{e:'mot',t:'#7fa3b8',n:'Le mot du soir',qui:'Seul · 3 min',d:'Un mot secret par jour, le même pour tout le monde. Six essais, et un résultat à comparer avec tes amis.',b:`<button class="btn" data-a="mot">${e==='fini'?'Revoir mon résultat':e==='encours'?'Continuer':'Trouver le mot du jour'}</button>`})}
    ${carte('blindtest',{n:'Blind test en solo',qui:'Seul · 5 min',d:'Les mêmes extraits, contre la montre ou contre des robots. Ton meilleur score est gardé.',b:'<button class="btn" data-a="solo">Jouer seul</button>'})}
  </div>
  <p class="note center" style="margin-top:34px">Sur téléphone, ajoute l’appli à ton écran d’accueil. Android : « Installer l’appli ». iPhone : Partager, puis « Sur l’écran d’accueil ».</p>
  ${CREDIT}</div>`;
}

function render(){
  mistLayer();const v=S.view;let h;
  if(S.role&&!v)h=tete('Un instant…','Le salon')+`<div class="wrap col"><div class="card center"><p role="status">${esc(S.status)}</p><p><button class="ghost" data-a="quitter">Annuler</button></p></div></div>`;
  else if(v)h=v.phase==='jeu'?JEUX[v.jeu].render(v):vSalon();
  else h=S.page==='mot'?MOT.vue():vAccueil();
  JEUX.blindtest.son(v);
  h=(v&&S.status?`<div class="banner" role="status">${esc(S.status)}</div>`:'')+barreHaut()+h;
  if(S.sur&&v)h+='<div class="ov"><div class="card" role="dialog" aria-modal="true" aria-label="Fermer le salon"><h2>Fermer le salon ?</h2><p>Le salon se ferme pour tout le monde et les scores de la soirée sont perdus.</p><div class="stack"><button class="btn" data-a="quitter" data-v="oui">Fermer le salon</button><button data-a="rester">Rester</button></div></div></div>';
  if(S.toasts.length)h+=`<div class="toasts" role="status">${S.toasts.map(n=>`<div class="toast ${n.out?'out':''} ${Date.now()-n.ts<400?'new':''}">${esc(n.t)}</div>`).join('')}</div>`;
  /* un nouvel écran repart du haut ; sinon on garde la saisie, le curseur et la position */
  const k=[S.role,S.page,v&&v.phase,v&&v.g&&v.g.ph,v&&v.g&&v.g.i].join('|'),neuf=k!==uKey;uKey=k;
  const a=document.activeElement,id=a&&a.id,champs={};let sel=null;
  if(!neuf)document.querySelectorAll('#app input:not([type=checkbox]):not([type=file])').forEach(x=>{if(x.id)champs[x.id]=x.value});
  try{if(id&&a.selectionStart!=null)sel=[a.selectionStart,a.selectionEnd]}catch(e){}
  const bt=a&&a.dataset&&a.dataset.a?`[data-a="${a.dataset.a}"]${a.dataset.v!=null?`[data-v="${CSS.escape(a.dataset.v)}"]`:''}`:'';
  $('#app').innerHTML=h;
  for(const c in champs){const x=document.getElementById(c);if(x&&c!=='nm'&&c!=='ttl')x.value=champs[c]}
  if(id&&$('#'+id)){const x=$('#'+id);x.focus({preventScroll:true});try{if(sel)x.setSelectionRange(...sel)}catch(e){}}
  else if(bt&&!neuf&&$(bt))$(bt).focus({preventScroll:true});
  if(neuf){scrollTo(0,0);const f=$('#btin');if(f&&matchMedia('(pointer:fine)').matches)f.focus();document.body.classList.add('fresh');clearTimeout(S.fT);S.fT=setTimeout(()=>document.body.classList.remove('fresh'),600)}
  drawCrop();veille();
}
function veille(){if(S.wl||!navigator.wakeLock||!S.view)return;S.wl=1;navigator.wakeLock.request('screen').then(l=>{S.wl=l;l.addEventListener('release',()=>{S.wl=null})}).catch(()=>{S.wl=null})}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')veille()});

const nomOK=()=>{if(saveName())return true;S.err='Indique ton prénom d’abord.';render();$('#nm')?.focus();return false};
const UI={...ATUI,
  perso:()=>{saveName();S.atelier=!S.atelier;render()},
  ouvrir:v=>{if(nomOK())ouvrirSalon(v)},
  solo:()=>{if(!saveName()){ME.name='Moi';sv('bv-me',ME)}ouvrirSalon('blindtest',true)},
  reprendre:()=>{if(nomOK())reprendreSalon()},
  mot:()=>{history.replaceState(null,'','#mot');MOT.aller()},
  accueil:()=>{history.replaceState(null,'',lien('./'));S.page='accueil';render()},
  motk:v=>MOT.touche(v),motlibre:()=>MOT.libre(),motpart:()=>MOT.partage(),
  inviter:()=>copier(inviteLien(),'Lien copié'),
  quitter:()=>{if(S.role==='host'&&H&&!H.seul){if(!S.sur&&H.players.some(p=>p.id!==ME.id&&!isBot(p.id))){S.sur=true;return render()}
      for(const id in conns)conns[id].send({t:'ferme'});sv('sl-host',null)}
    if(S.role==='client')sv('sl-join',null);S.role=null;setTimeout(()=>location.replace(lien('./')),300)},
  rester:()=>{S.sur=false;render()},
  music:()=>{MUSIC.toggle();render()},son:()=>SON.debloquer(),
  install:()=>{const e=S.inst;S.inst=null;if(e)e.prompt();render()},
};
['start','again','lobby','next','bot','zero','loup'].forEach(a=>UI[a]=()=>envoyer({t:a}));
['jeu','kick','rep'].forEach(a=>UI[a]=v=>envoyer({t:a,v}));
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled&&UI[b.dataset.a])UI[b.dataset.a](b.dataset.v);
  // le loup-garou reprend le prénom saisi ici
  else if(e.target.closest('a[href^="loup-garou"]'))saveName()});
document.addEventListener('submit',e=>{e.preventDefault();
  if(e.target.id==='joinf'){const c=$('#code').value.trim().toUpperCase();if(!nomOK())return;if(!okC(c)){S.err='Le code fait 4 caractères.';return render()}rejoindre(c)}
  if(e.target.id==='btf'){const x=$('#btin'),t=x.value.trim();x.value='';if(t)envoyer({t:'rep',v:t});x.focus()}});
document.addEventListener('change',e=>{const o=e.target.dataset.opt;if(o)envoyer({t:'opt',k:o,v:e.target.value})});
document.addEventListener('input',e=>{if(e.target.id==='btvol')SON.vol(+e.target.value)});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();S.inst=e;render()});
addEventListener('beforeunload',e=>{if(S.role==='host'&&H&&!H.seul&&H.phase==='jeu'&&H.g.ph!=='fin'){e.preventDefault();e.returnValue=''}});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
if(LOCAL)window.__sl={get H(){return H},S,act,DZ,BT,MOT};

(()=>{
  const o=(QS.get('ouvrir')||'').toUpperCase(),r=(QS.get('rejoindre')||'').toUpperCase(),s=ld('sl-host'),j=ld('sl-join');
  if(o||r)history.replaceState(null,'',lien('./'));
  if(okC(o)&&s&&s.code===o&&ME.name)return reprendreSalon();
  if(okC(r)){S.invite=r;if(ME.name){S.patience=Date.now()+(QS.get('retour')?90000:12000);return rejoindre(r)}S.err='Indique ton prénom, puis appuie sur Rejoindre.';return render()}
  if(j&&j.code&&ME.name)return rejoindre(j.code);
  if(location.hash==='#mot')return MOT.aller();
  render();
})();
