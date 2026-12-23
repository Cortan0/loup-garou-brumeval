/* ====== Accueil : tous les jeux, le personnage, rejoindre ou ouvrir un salon ====== */
JEUX.loupgarou={n:'Loup-garou',qui:'Dès 4 joueurs · 30 min',min:4,lien:true,opts:{},
  d:'Des rôles secrets, et des loups parmi vous.',
  regles:'Tout le salon part pour le village de Brumeval avec le même code. L’appli mène le jeu, on peut ajouter des robots, et l’hôte ramène tout le monde au salon ensuite.'};

function copier(t,ok){const f=()=>{S.copie=ok;render();setTimeout(()=>{S.copie=false;render()},2200)};
  if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({text:t}).catch(()=>{});
  else if(navigator.clipboard)navigator.clipboard.writeText(t).then(f,()=>{S.err='La copie a échoué.';render()});}
const inviteLien=()=>new URL(lien('./',{rejoindre:S.view.code}),location.href).href;

function barreHaut(){const v=S.view,dedans=S.role||S.page!=='accueil';
  return `<header class="haut">${dedans?`<button class="pastille" data-a="${v&&v.host&&v.phase==='jeu'&&!v.seul?'lobby':S.role?'quitter':'accueil'}">‹ ${v&&v.host&&v.phase==='jeu'&&!v.seul?'Arrêter ce jeu':S.role?'Quitter':'Tous les jeux'}</button>`:`<button class="pastille profil" data-a="perso">${maCreature(34)}<span>${esc(ME.name||'Ta créature')}</span></button>`}<span class="vide"></span>${v&&v.code?`<span class="pastille codeh">${esc(v.code)}</span>`:''}${S.inst&&!S.role?'<button class="pastille" data-a="install">Installer</button>':''}<button class="pastille ico ${SFX.on?'':'coupe'}" data-a="sfx" aria-pressed="${SFX.on}" aria-label="Bruitages" title="Bruitages">${ICO.voice}</button><button class="pastille ico ${MUSIC.on?'':'coupe'}" data-a="music" aria-pressed="${MUSIC.on}" aria-label="Musique d’ambiance" title="Musique d’ambiance">${ICO.music}</button></header>`}
const insec=t=>t.replace(/ ([?!:;])/g,'\u00a0$1');
function carte(k,o={}){const j=JEUX[k]||{},n=insec(o.n||j.n),dans=`<span class="cad">${affiche(o.af||k,o.large)}<b>${n}</b></span><span class="sous"><strong>${o.qui||j.qui}</strong> ${o.d||j.d}</span>`;
  return o.href?`<a class="jeu ${o.cl||''}" href="${o.href}">${dans}</a>`:`<button class="jeu ${o.cl||''}" data-a="${o.a||'ouvrir'}" data-v="${k}">${dans}</button>`}
function vAccueil(){
  const join=ld('sl-join'),sauve=ld('sl-host'),e=MOT.etat(),r=ld('frise-best');
  return `<main class="accueil"><section class="entree"><div><h1 class="logo" aria-label="La grande soirée"><span>La grande</span><span>soirée</span></h1>
    <div class="portes"><form id="joinf"><label for="code">On t’a donné un code ?</label><div><input id="code" maxlength="4" placeholder="CODE" autocomplete="off" value="${esc(S.invite||(join&&join.code)||'')}"><button class="btn b2" type="submit">Rejoindre</button></div></form>
    <div class="ouvre"><p>C’est toi qui reçois ?</p><button class="btn grand" data-a="ouvrir" data-v="quiz">Ouvrir un salon</button>${sauve&&sauve.code?`<button class="lienb" data-a="reprendre">Reprendre le salon ${esc(sauve.code)}</button>`:''}</div>
    ${S.err?`<p class="err" role="alert">${esc(S.err)}</p>`:''}</div></div></section>
  <h2>À plusieurs, chacun son écran</h2>
  <div class="jeux">${carte('quiz',{cl:'large',large:true})}${['croquis','blindtest','intrus','menteurs'].map(k=>carte(k)).join('')}${carte('loupgarou',{cl:'large',large:true})}${['connais','quidenous'].map(k=>carte(k)).join('')}</div>
  <h2>Seul ce soir</h2>
  <div class="jeux solo">${carte('mot',{a:'mot',n:'Le mot du soir',qui:e==='fini'?'Joué aujourd’hui':'3 min',d:e==='fini'?'Revois ton résultat, ou continue en jeu libre.':e==='encours'?'Ta partie du jour t’attend.':'Un mot secret par jour, six essais.'})}${carte('frise',{a:'frise',n:'La frise',qui:r?`Ton record : ${r}`:'5 min',d:'Replace les événements dans l’histoire.'})}${carte('quiz',{a:'solo',n:'Quiz en solo',qui:'5 min',d:'Le grand quiz, face à toi-même.'})}${carte('blindtest',{a:'solo',n:'Blind test en solo',qui:'5 min',d:'Les mêmes extraits, contre la montre.'})}</div>
  <footer><p>Sur téléphone, ajoute l’appli à ton écran d’accueil. Android : « Installer l’appli ». iPhone : Partager, puis « Sur l’écran d’accueil ».</p>${CREDIT}</footer></main>`;
}
const fenetre=(t,c)=>`<div class="voile"><div class="fen" role="dialog" aria-modal="true" aria-label="${t}">${c}</div></div>`;

function render(){
  const v=S.view,g=v&&v.g;
  /* messages posés par-dessus la page, sans la redessiner */
  let et=$('#etat');if(!et){et=document.createElement('div');et.id='etat';et.setAttribute('role','status');document.body.appendChild(et)}
  et.innerHTML=(v&&S.status?`<p class="alerte">${esc(S.status)}</p>`:'')+S.toasts.map(n=>`<p class="${n.out?'out':''} ${Date.now()-n.ts<400?'new':''}">${esc(n.t)}</p>`).join('');
  /* la régie : la place de Croc dans le décor, et ses sous-titres */
  if(!$('#regie')){const z=document.createElement('aside');z.id='regie';z.innerHTML='<div id="croc"></div><canvas id="crocv" width="196" height="196" aria-hidden="true"></canvas><p class="st"><span id="dit" aria-live="polite"></span></p>';document.body.appendChild(z)}
  JEUX.blindtest.son(v);
  const k=[S.role,!!v,S.page,v&&v.phase,g&&g.ph,g&&g.i,g&&g.s].join('|'),neuf=k!==uKey,dessus=S.sur||S.atelier||S.nom;
  if(!neuf&&!dessus&&!S.dessus&&g&&JEUX[v.jeu].maj&&JEUX[v.jeu].maj(v))return;
  S.dessus=dessus;uKey=k;if(neuf)U={};
  let h,monde='plateau0';
  if(S.role&&!v)h=`<div class="plateau"><div class="jeuz"><h1 class="q">Un instant…</h1><p role="status">${esc(S.status)}</p></div></div>`;
  else if(v){monde=v.jeu;h=!g?vSalon():g.ph==='intro'?generique(v):JEUX[v.jeu].render(v)}
  else if(S.page==='mot'){monde='mot';h=MOT.vue()}
  else if(S.page==='frise'){monde='frise';h=FRISE.vue()}
  else h=vAccueil();
  h=barreHaut()+h;
  if(S.sur&&v)h+=fenetre('Fermer le salon','<h2>Fermer le salon ?</h2><p>Il se ferme pour tout le monde, et les scores de la soirée sont perdus.</p><div class="row"><button class="btn" data-a="quitter">Fermer le salon</button><button class="btn b2" data-a="rester">Rester</button></div>');
  else if(S.nom)h+=fenetre('Ton prénom',`<h2>Comment tu t’appelles ?</h2><form id="nomf"><input id="nm" maxlength="18" value="${esc(ME.name)}" placeholder="Ton prénom" autocomplete="given-name" aria-label="Ton prénom"><button class="btn">En piste</button></form><button class="lienb" data-a="nomnon">Annuler</button>`);
  else if(S.atelier)h+=`<div class="voile"><div class="fen at" role="dialog" aria-modal="true" aria-label="Ton personnage">${S.portrait?atelier():vCreature()}<button class="btn" data-a="${S.portrait?'portrait':'perso'}">${S.portrait?'Revenir à ma créature':'C’est moi !'}</button></div></div>`;
  const rac=document.documentElement;rac.dataset.monde=monde;rac.dataset.scene=v?(g?(g.ph==='intro'?'intro':g.ph==='fin'?'fin':'jeu'):'salon'):S.page==='accueil'&&!S.role?'accueil':S.page==='accueil'?'attente':'solo';if(window.DECOR)DECOR.monde(monde);
  /* un nouvel écran repart du haut ; sinon on garde la saisie, le curseur et la position */
  const a=document.activeElement,id=a&&a.id,champs={},f0=$('.fen'),ft=f0&&f0.scrollTop;let sel=null;
  if(!neuf)document.querySelectorAll('#app input:not([type=checkbox]):not([type=file])').forEach(x=>{if(x.id)champs[x.id]=x.value});
  try{if(id&&a.selectionStart!=null)sel=[a.selectionStart,a.selectionEnd]}catch(e){}
  const bt=a&&a.dataset&&a.dataset.a?`[data-a="${a.dataset.a}"]${a.dataset.v!=null?`[data-v="${CSS.escape(a.dataset.v)}"]`:''}`:'';
  $('#app').innerHTML=h;
  for(const c in champs){const x=document.getElementById(c);if(x&&c!=='ttl'&&(c!=='nm'||S.nom))x.value=champs[c]}
  if(id&&$('#'+id)){const x=$('#'+id);x.focus({preventScroll:true});try{if(sel)x.setSelectionRange(...sel)}catch(e){}}
  else if(bt&&!neuf&&$(bt))$(bt).focus({preventScroll:true});
  if($('.fen')&&f0)$('.fen').scrollTop=ft;
  estAff();if(g&&g.ph!=='intro'&&JEUX[v.jeu].apres)JEUX[v.jeu].apres(v);
  if(neuf){scrollTo(0,0);const f=$('.saisie:not([hidden]) input');if(f&&matchMedia('(pointer:fine)').matches)f.focus();
    document.body.classList.remove('neuf');void document.body.offsetWidth;document.body.classList.add('neuf');clearTimeout(S.fT);S.fT=setTimeout(()=>document.body.classList.remove('neuf'),1400);
    if(g)SFX.jouer(g.ph==='intro'?'intro':g.ph==='fin'?'fin':g.ph==='reveal'?(g.gain&&g.gain[v.moi]?'bon':g.ma!=null||v.jeu==='blindtest'?'rate':'neutre'):v.jeu==='blindtest'?(g.ph==='pret'?'question':''):'question')}
  drawCrop();veille();CROC.suivre(v,S.role?'attente':S.page,neuf);
}
function veille(){if(S.wl||!navigator.wakeLock||!S.view)return;S.wl=1;navigator.wakeLock.request('screen').then(l=>{S.wl=l;l.addEventListener('release',()=>{S.wl=null})}).catch(()=>{S.wl=null})}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')veille()});

/* sans prénom, on le demande puis on reprend l'action */
const avecNom=f=>{if(ME.name)return f();S.nom=f;render();$('#nm')?.focus()};
const UI={...ATUI,...ACTIONS,
  perso:()=>{if(S.atelier)saveName();S.atelier=!S.atelier;S.portrait=false;render()},
  ouvrir:v=>avecNom(()=>ouvrirSalon(v)),
  solo:v=>avecNom(()=>ouvrirSalon(v,true)),
  nomnon:()=>{S.nom=null;render()},frise:()=>{history.replaceState(null,'','#frise');FRISE.aller()},sfx:()=>{SFX.basculer();render()},
  reprendre:()=>avecNom(reprendreSalon),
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
['jeu','kick','rep'].forEach(a=>UI[a]=v=>{if(a==='rep')SFX.jouer('valide');envoyer({t:a,v})});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled&&UI[b.dataset.a])UI[b.dataset.a](b.dataset.v)});
document.addEventListener('submit',e=>{e.preventDefault();
  if(e.target.id==='joinf'){const c=$('#code').value.trim().toUpperCase();if(!okC(c)){S.err='Le code fait 4 caractères.';return render()}avecNom(()=>rejoindre(c))}
  if(e.target.id==='nomf'){const f=S.nom;if(saveName()&&f){S.nom=null;f()}}
  if(e.target.dataset.f==='rep'){const x=e.target.querySelector('input'),t=x.value.trim();x.value='';if(t)envoyer({t:'rep',v:t});x.focus()}});
document.addEventListener('change',e=>{const o=e.target.dataset.opt;if(o)envoyer({t:'opt',k:o,v:e.target.value})});
document.addEventListener('input',e=>{if(e.target.id==='btvol')SON.vol(+e.target.value)});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();S.inst=e;render()});
addEventListener('beforeunload',e=>{if(S.role==='host'&&H&&!H.seul&&H.phase==='jeu'&&H.g.ph!=='fin'){e.preventDefault();e.returnValue=''}});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
if(LOCAL)window.__sl={get H(){return H},S,act,DZ,BT,MOT,FRISE};

addEventListener('decor',()=>DECOR.monde(document.documentElement.dataset.monde));
(()=>{
  const o=(QS.get('ouvrir')||'').toUpperCase(),r=(QS.get('rejoindre')||'').toUpperCase(),s=ld('sl-host'),j=ld('sl-join');
  if(o||r)history.replaceState(null,'',lien('./'));
  if(okC(o)&&s&&s.code===o&&ME.name)return reprendreSalon();
  if(okC(r)){S.invite=r;if(ME.name){S.patience=Date.now()+(QS.get('retour')?90000:12000);return rejoindre(r)}return avecNom(()=>rejoindre(r))}
  if(j&&j.code&&ME.name)return rejoindre(j.code);
  if(location.hash==='#mot')return MOT.aller();if(location.hash==='#frise')return FRISE.aller();
  render();
})();
