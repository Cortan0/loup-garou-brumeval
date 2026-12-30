/* ====== Accueil : tous les jeux, le personnage, rejoindre ou ouvrir un salon ====== */
function copier(t,ok,mot){const f=()=>{S.copie=ok;render();setTimeout(()=>{S.copie=false;render()},2200)};
  if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share(mot?{text:mot,url:t}:{text:t}).catch(()=>{});
  else if(navigator.clipboard)navigator.clipboard.writeText(t).then(f,()=>{S.err='La copie a échoué.';render()});}
const inviteLien=()=>new URL(lien('./',{rejoindre:S.view.code}),location.href).href;

function barreHaut(){const v=S.view,dedans=S.role||S.page!=='accueil';
  return `<header class="haut">${dedans?`<button class="pastille" data-a="${v&&v.host&&v.phase==='jeu'&&!v.seul?'arret':S.role?'quitter':'accueil'}">‹ ${v&&v.host&&v.phase==='jeu'&&!v.seul?'Arrêter ce jeu':S.role?'Quitter':'Tous les jeux'}</button>`:`<button class="pastille profil" data-a="perso">${maTete(34)}<span>${esc(ME.name||'Ton personnage')}</span></button>`}<span class="vide"></span>${v&&v.code&&!v.pub?`<span class="pastille codeh">${esc(v.code)}</span>`:''}${S.inst&&!S.role?'<button class="pastille" data-a="install">Installer</button>':''}${v&&v.tele?'</header>':`<button class="pastille ico ${SFX.on?'':'coupe'}" data-a="sfx" aria-pressed="${SFX.on}" aria-label="Bruitages" title="Bruitages">${ICO.voice}</button><button class="pastille ico ${SFX.voix?'':'coupe'}" data-a="voix" aria-pressed="${SFX.voix}" aria-label="Voix de Midi et Minuit" title="Voix de Midi et Minuit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h18v12H11l-5 5v-5H3z"/><path d="M8 10h.01M12 10h.01M16 10h.01" stroke-linecap="round" stroke-width="2.6"/></svg></button><button class="pastille ico ${MUSIC.on?'':'coupe'}" data-a="music" aria-pressed="${MUSIC.on}" aria-label="Musique d’ambiance" title="Musique d’ambiance">${ICO.music}</button></header>`}`}
const insec=t=>t.replace(/ ([?!:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0');
function carte(k,o={}){const j=JEUX[k]||{},n=insec(o.n||j.n),dans=`<span class="cad">${affiche(o.af||k,o.large)}<b>${n}</b></span><span class="sous"><strong>${o.qui||j.qui}</strong> ${o.d||j.d}</span>`;
  return o.href?`<a class="jeu ${o.cl||''}" href="${o.href}">${dans}</a>`:`<button class="jeu ${o.cl||''}" data-a="${o.a||'ouvrir'}" data-v="${k}">${dans}</button>`}
function vAccueil(){
  const join=ld('sl-join'),sauve=ld('sl-host'),e=MOT.etat(),r=ld('frise-best');
  return `<main class="accueil"><section class="entree"><i class="soleil"></i><i class="lune" style="--r:.62"></i><div class="foule" aria-hidden="true">${[MODELES[0],MODELES[3],MODELES[2],null,MODELES[12]].map((n,i)=>buste(n?{id:'f'+i,av:{n}}:moiP())).join('')}</div><button class="cesttoi" data-a="perso" aria-label="Créer ou changer ton personnage"><span>${ME.name?'C’est toi':'Crée ton personnage'}</span></button><div class="titre"><h1 class="logo" aria-label="La grande soirée">${['La','grande','soirée'].map((m,i)=>`<span>${[...m].map((c,j)=>`<i style="--k:${i*3+j}">${c}</i>`).join('')}</span>`).join('')}</h1>
    <div class="portes"><form id="joinf"><label for="code">On t’a donné un code ?</label><div><input id="code" maxlength="6" placeholder="CODE" autocomplete="off" value="${esc(S.invite||(join&&join.code)||'')}"><button class="btn" type="submit">Rejoindre</button></div></form>
    <div class="ouvre"><p>C’est toi qui reçois ?</p><button class="btn b2 grand" data-a="ouvrir" data-v="quiz">Ouvrir un salon</button>${sauve&&sauve.code?`<button class="lienb" data-a="reprendre">Reprendre le salon ${esc(sauve.code)}</button>`:''}</div>
    ${S.err?`<p class="err" role="alert">${esc(S.err)}</p>`:''}</div></div></section>
  <section class="enligne"><div><h2>Avec tes amis, même loin</h2><p>Ouvre un salon et envoie le lien. Chacun joue de chez soi, sur son écran. Appelez-vous en même temps pour vous entendre râler.</p><button class="btn" data-a="ouvrir" data-v="quiz">Inviter des amis</button></div><div><h2>Avec des inconnus</h2><p>Rejoins une partie ouverte. Pseudo au hasard, pas de photo, pas de messages.</p><button class="btn" data-a="public">Trouver une partie</button></div></section>
  <section class="avec">${duo()}<div><h2>Ce soir, avec Midi et Minuit</h2><p>Ils lancent les jeux, posent les questions et commentent vos réponses. L’un s’emballe pour tout, l’autre pour rien.</p><button class="btn" data-a="ecouter">Écouter le duo</button></div></section>
  <section class="surtele"><svg viewBox="0 0 300 200" aria-hidden="true"><path fill="#1c1b22" d="M10 8H290V168H170V184H214V196H86V184H130V168H10Z"/><path fill="#1d4e89" d="M24 22H276V154H24Z"/><circle cx="118" cy="88" r="46" fill="#f3b32a"/><circle cx="182" cy="88" r="46" fill="#b5d6dc"/></svg><div><h2>Jouer sur la télé</h2><p>Ouvre ce site dans le navigateur de ta télé. Elle affiche le spectacle et un QR code, et chacun répond avec son téléphone.</p><a class="btn" href="${lien('tv.html')}">Ouvrir l’écran télé ici</a></div></section>
  <div class="progr"><h2>La soirée en un seul jeu</h2>
  <div class="jeux une">${carte('mega',{cl:'large tour',large:'bande'})}</div>
  <h2>Autour du plateau, en 3D</h2>
  <div class="jeux une plateaux">${carte('foire',{cl:'large',large:'bande'})}${carte('couleur',{cl:'large',large:'bande'})}</div>
  <h2>À plusieurs, chacun son écran</h2>
  <div class="jeux">${carte('quiz',{cl:'large',large:true})}${['croquis','blindtest','intrus','menteurs'].map(k=>carte(k)).join('')}${carte('loupgarou',{cl:'large',large:true})}${['tete','connais','quidenous'].map(k=>carte(k)).join('')}${['trous','bac','ecrit','telepathie','entre'].map(k=>carte(k)).join('')}</div>
  ${JEUX.baisers?`<h2>Au musée et en voyage</h2>
  <div class="jeux une culture">${carte('murs',{cl:'large',large:true})}${carte('baisers',{cl:'large',large:true})}</div>`:`<h2>Au musée</h2>
  <div class="jeux une musee">${carte('murs',{cl:'large',large:'bande'})}</div>`}
  <h2>Tous ensemble, contre un seul menteur</h2>
  <div class="jeux une enq1">${carte('enquete',{cl:'large',large:'bande'})}</div>
  <h2>Les grands classiques, à deux</h2>
  <div class="jeux classiques">${['echecs','dames','reversi','quatre','moulin','navale'].map(k=>carte(k)).join('')}</div>
  <h2>En équipes, les Soleils contre les Lunes</h2>
  <div class="jeux une camp2">${carte('couverts',{cl:'large',large:'bande'})}</div>
  <h2>Dans la vraie vie, l’appli arbitre</h2>
  <div class="jeux reel">${carte('trois',{cl:'large',large:true})}${['rire','defis','mimes','interdit'].map(k=>carte(k)).join('')}</div>
  <h2>Seul ce soir</h2>
  <div class="jeux solo">${carte('mot',{a:'mot',n:'Le mot du soir',qui:e==='fini'?'Joué aujourd’hui':'3 min',d:e==='fini'?'Revois ton résultat, ou continue en jeu libre.':e==='encours'?'Ta partie du jour t’attend.':'Un mot secret par jour, six essais.'})}${carte('frise',{a:'frise',n:'La frise',qui:r?`Ton record : ${r}`:'5 min',d:'Replace les événements dans l’histoire.'})}${carte('quiz',{a:'solo',n:'Quiz en solo',qui:'5 min',d:'Le grand quiz, face à toi-même.'})}${carte('echecs',{a:'solo',n:'Échecs contre Minuit',qui:'10 à 30 min',d:'Ou contre Midi, si tu débutes. Trois niveaux.'})}${carte('dames',{a:'solo',n:'Dames contre Minuit',qui:'10 à 20 min',d:'Cent cases, et une lune qui calcule bien.'})}${carte('enquete',{a:'solo',n:'Une enquête en solo',qui:'10 min',d:'Tous les indices pour toi, et un menteur à trouver.'})}${carte('murs',{a:'solo',n:'Le musée pour toi',qui:'5 min',d:'Les murs ont des yeux, sans personne devant.'})}${JEUX.baisers?carte('baisers',{a:'solo',n:'Le tour du monde en solo',qui:'5 min',d:'Ta carte, ton épingle, et le monde entier.'}):''}${carte('foire',{a:'solo',n:'La foire contre les robots',qui:'15 min',d:'Trois robots en affaires, et pas d’amis.'})}${carte('blindtest',{a:'solo',n:'Blind test en solo',qui:'5 min',d:'Les mêmes extraits, contre la montre.'})}</div>
  <footer><p>Sur téléphone, ajoute l’appli à ton écran d’accueil. Android : « Installer l’appli ». iPhone : Partager, puis « Sur l’écran d’accueil ».</p><p class="credit">Œuvres et photos : Wikimedia Commons et Metropolitan Museum of Art, images libres, <a href="oeuvres/CREDITS.txt">crédits complets</a>.</p><p class="credit">Musique de l’accueil : « Hep Cats », Kevin MacLeod (<a href="https://incompetech.com">incompetech.com</a>), licence <a href="https://creativecommons.org/licenses/by/4.0/deed.fr">CC BY 4.0</a>, raccourcie. Musiques du méga quiz : « Sock Hop » et « Street Party », Kevin MacLeod ; « Cyaron’s Gate », « Remember », « From Here », « Deeper » et « Destiny », <a href="https://tannerhelland.com/music.html">Tanner Helland</a>, même licence, <a href="musique/CREDITS.txt">détail</a>.</p>${CREDIT}<p class="credit">Bruitages : instruments de la VCSL et public de freesound.org (CC0), <a href="sons/CREDITS.txt">détail</a>. Voix de Midi et Minuit : synthèse vocale Kokoro.</p></footer></div></main>`;
}
const fenetre=(t,c)=>`<div class="voile"><div class="fen" role="dialog" aria-modal="true" aria-label="${t}">${c}</div></div>`;

/* avant de partir : [titre, conséquence, action, bouton] */
const SORTIES={salon:['Fermer le salon','Il se ferme pour tout le monde, et les scores de la soirée sont perdus.','quitter','Fermer le salon'],
  moi:['Quitter le salon','Tes points sont gardés. Pour revenir, il faudra retaper le code.','quitter','Quitter'],
  publi:['Fermer la partie','C’est toi qui la tiens : elle s’arrête pour tout le monde.','quitter','Fermer la partie'],
  inconnu:['Quitter la partie','Les autres continuent sans toi.','quitter','Quitter'],
  seul:['Quitter la partie','Elle sera perdue.','quitter','Quitter'],
  jeu:['Arrêter ce jeu','Il s’arrête pour tout le monde, et vous revenez au choix des jeux.','lobby','Arrêter le jeu']};
const APPUI=(()=>{
  let bas=false,attend=false,t=0;
  const lacher=()=>{clearTimeout(t);if(!bas)return;bas=false;if(attend){attend=false;setTimeout(()=>{if(!bas)render();else attend=true},0)}};
  addEventListener('pointerdown',e=>{const z=e.target.closest&&e.target.closest('#app button,#app input[type=range]');if(!z)return;clearTimeout(t);bas=true;if(z.tagName==='BUTTON')t=setTimeout(lacher,3000)},true);
  /* le clic arrive juste après le relâchement : on lui laisse le temps de trouver son bouton */
  addEventListener('pointerup',()=>{if(bas){clearTimeout(t);t=setTimeout(lacher,60)}},true);
  addEventListener('click',lacher,true);addEventListener('pointercancel',lacher,true);addEventListener('blur',lacher);
  return{tient(){if(bas)attend=true;return bas}};
})();
function render(){
  const v=S.view,g=v&&v.g;if((S.sur==='jeu'||S.sur==='seul')&&!enJeu(v))S.sur=false;
  /* messages posés par-dessus la page, sans la redessiner */
  let et=$('#etat');if(!et){et=document.createElement('div');et.id='etat';et.setAttribute('role','status');document.body.appendChild(et)}
  et.innerHTML=(v&&S.status?`<p class="alerte">${esc(S.status)}</p>`:v&&v.attend&&v.attend.length?`<p class="alerte">On attend le retour ${esc(de(AMB.et(v.attend)))}…</p>`:'')+S.toasts.map(n=>`<p class="${n.out?'out':''} ${n.cle?'cle':''} ${Date.now()-n.ts<400?'new':''}">${esc(n.t)}</p>`).join('');
  JEUX.blindtest.son(v);
  BRUME.decor(v);
  /* en mode télé, tout le son sort de la télé */
  SFX.muet=!!v&&v.tele&&!v.ecran;TOUR.maj(v);
  const k=[S.role,!!v,S.page,v&&v.phase,v&&v.mega&&v.mega.k+v.jeu,g&&g.ph,g&&g.i,g&&g.s].join('|'),neuf=k!==uKey,dessus=S.sur||S.atelier||S.nom;
  /* un bouton ou un curseur est sous le doigt : on redessine quand il est relâché */
  if(!neuf&&APPUI.tient())return;
  if(!neuf&&v&&v.ecran&&TV.maj(v))return;
  if(!neuf&&!dessus&&!S.dessus&&g&&JEUX[v.jeu].maj&&JEUX[v.jeu].maj(v))return;
  S.dessus=dessus;uKey=k;if(neuf)U={};
  let h,monde='plateau0';
  if(S.role&&!v)h=`<div class="plateau simple"><div class="jeuz"><h1 class="q">Un instant…</h1><p role="status">${esc(S.status)}</p></div></div>`;
  else if(v){monde=v.jeu;h=v.tele?TV.vue(v):!g?vSalon():g.ph==='intro'?generique(v):JEUX[v.jeu].render(v)}
  else if(S.page==='mot'){monde='mot';h=MOT.vue()}
  else if(S.page==='public'){monde='quiz';h=PUB.page()}
  else if(S.page==='frise'){monde='frise';h=FRISE.vue()}
  else h=window.TELE?TV.accueil():vAccueil();
  h=(window.TELE?TV.barre(v):barreHaut())+h;
  if(S.sur&&v){const[t,d,a,b]=SORTIES[S.sur];h+=fenetre(t,`<h2>${t} ?</h2><p>${d}</p><div class="row"><button class="btn" data-a="${a}">${b}</button><button class="btn b2" data-a="rester">Rester</button></div>`)}
  else if(S.nom)h+=fenetre('Ton prénom',`<h2>Comment tu t’appelles ?</h2><form id="nomf"><input id="nm" maxlength="18" value="${esc(ME.name)}" placeholder="Ton prénom" autocomplete="given-name" aria-label="Ton prénom"><button class="btn">En piste</button></form><button class="lienb" data-a="nomnon">Annuler</button>`);
  else if(S.atelier)h+=`<div class="voile"><div class="fen at" role="dialog" aria-modal="true" aria-label="Ton personnage">${vTete('<button class="btn" data-a="perso">C’est moi !</button>')}</div></div>`;
  const rac=document.documentElement,avant=rac.dataset.scene;rac.dataset.tele=!v||!v.tele?'':v.ecran?'ecran':'manette';rac.dataset.ph=g?g.ph+(g.s===v.moi?' moi':''):'';rac.dataset.monde=monde;rac.dataset.manche=v&&v.mega&&v.jeu==='mega'&&g.ph!=='fin'?v.mega.t:'';rac.dataset.scene=v?(g?(g.ph==='intro'?'intro':g.ph==='fin'?'fin':g.ph==='annonce'?'annonce':'jeu'):'salon'):S.page==='accueil'&&!S.role?'accueil':S.page==='accueil'?'attente':'solo';
  /* un nouvel écran repart du haut ; sinon on garde la saisie, le curseur et la position */
  const a=document.activeElement,id=a&&a.id,champs={},f0=$('.fen'),ft=f0&&f0.scrollTop,ch0=$('#at-choix'),ct=ch0&&ch0.scrollTop,og0=$('.at-onglets'),ot=og0&&og0.scrollLeft;let sel=null;
  if(!neuf)document.querySelectorAll('#app input:not([type=checkbox]):not([type=file])').forEach(x=>{if(x.id)champs[x.id]=x.value});
  try{if(id&&a.selectionStart!=null)sel=[a.selectionStart,a.selectionEnd]}catch(e){}
  const bt=a&&a.dataset&&a.dataset.a?`[data-a="${a.dataset.a}"]${a.dataset.v!=null?`[data-v="${CSS.escape(a.dataset.v)}"]`:''}`:'';
  /* le mot du jour et la frise comptent sur des cases neuves pour rejouer leur petit mouvement, et les classiques posent eux-mêmes leurs pièces */
  if(neuf||!v||JEUX[v.jeu].classique&&g)$('#app').innerHTML=h;else RACCORD($('#app'),h);
  for(const c in champs){const x=document.getElementById(c);if(x&&c!=='ttl'&&(c!=='nm'||S.nom))x.value=champs[c]}
  if(id&&$('#'+id)){const x=$('#'+id);x.focus({preventScroll:true});try{if(sel)x.setSelectionRange(...sel)}catch(e){}}
  else if(bt&&!neuf&&$(bt))$(bt).focus({preventScroll:true});
  if($('.fen')&&f0){$('.fen').scrollTop=ft;$('.fen').classList.add('deja')}if($('#at-choix')&&ch0){$('#at-choix').scrollTop=ct;$('.at-onglets').scrollLeft=ot}
  if(g)P3D.poser();else P3D.quitter();if(g&&g.ph==='intro'&&JEUX[v.jeu].avant)JEUX[v.jeu].avant(v);
  estAff();if(window.TELE)TV.ajuster();if(g&&g.ph!=='intro'&&JEUX[v.jeu].apres)JEUX[v.jeu].apres(v);
  if(neuf){finSuspense();scrollTo(0,0);const f=$('.saisie:not([hidden]) input');if(f&&matchMedia('(pointer:fine)').matches)f.focus();
    document.body.classList.remove('neuf');void document.body.offsetWidth;document.body.classList.add('neuf');clearTimeout(S.fT);S.fT=setTimeout(()=>document.body.classList.remove('neuf'),1400);
    const change=avant&&avant!==rac.dataset.scene,att=g&&g.ph==='reveal'&&SUSPENSE[v.jeu]&&!calme()?SUSPENSE[v.jeu]:0;
    if(!g){SFX.fond(false);DUO.silence();if(v&&!SFX.muet)DUO.accueil(v);else MUSIC.hold(false)}
    else{if(att)suspense(v,g,att);else SFX.jouer(sonDe(v,g));if(!SFX.muet)DUO.ecran(v,g,att);else MUSIC.hold(true)}
    if(!att)mouvement(v,g,change)}
  if(v&&!g){MUSIC.hold(false);const n=v.players.filter(p=>p.on).length;if(!neuf&&S.nbj&&n>S.nbj){SFX.jouer('arrive');if(!SFX.muet)DUO.arrivee(v)}S.nbj=n}else if(!v)S.nbj=0;
  drawCrop();veille();
}
/* le bon son pour chaque moment */
const sonDe=(v,g)=>JEUX[v.jeu].bruit&&JEUX[v.jeu].bruit(v,g)!=null?JEUX[v.jeu].bruit(v,g):JEUX[v.jeu].muetSon&&g.ph!=='intro'?'':({intro:'intro',annonce:'annonce',fin:g.erreur?'neutre':'fin',pret:'question',ecoute:'',prepa:''})[g.ph]??(g.ph==='reveal'?v.ecran?(Object.values(g.gain||{}).some(n=>n>0)?'bon':'rate'):(g.gain&&g.gain[v.moi]>0?'bon':g.ma!=null||v.jeu==='blindtest'?'rate':'neutre'):'question');
/* le suspense : roulement de caisse, les mauvaises réponses tombent une à une, puis la bonne s'imprime. Durée en ms, par jeu. */
const SUSPENSE={quiz:1600,mega:1600,couleur:1600,connais:1600,quidenous:1600,menteurs:1600,intrus:1600,ecrit:1600,entre:1600,trous:1600,enquete:1600,murs:1600,baisers:1600};let suT=[];
function finSuspense(){suT.forEach(clearTimeout);suT=[];document.body.classList.remove('suspense','bis')}
function suspense(v,g,ms){
  const c=document.body.classList;c.add('suspense');SFX.jouer('roulement');
  document.querySelectorAll('[data-de]').forEach(z=>{z.dataset.a=z.textContent;z.textContent=z.dataset.de});
  const F=[...document.querySelectorAll('.reps.fini button,.defs.fini button')].map((b,i)=>b.classList.contains('bon')?-1:i).filter(i=>i>=0).sort((a,b)=>(a*7+(g.i||0)*3)%5-(b*7+(g.i||0)*3)%5),pas=Math.min(330,1000/F.length);
  F.forEach((i,k)=>suT.push(setTimeout(()=>{const b=document.querySelectorAll('.reps.fini button,.defs.fini button')[i];if(b)b.classList.add('out');SFX.jouer('elimine')},420+k*pas)));
  suT.push(setTimeout(()=>{c.remove('suspense','neuf');document.querySelectorAll('[data-a][data-de]').forEach(z=>z.textContent=z.dataset.a);
    void document.body.offsetWidth;c.add('neuf','bis');clearTimeout(S.fT);S.fT=setTimeout(()=>c.remove('neuf','bis'),1400);SFX.jouer(sonDe(v,g));mouvement(v,g,false)},ms));
}
/* ce qui bouge une seule fois, quand un nouvel écran arrive : le rideau d'encre, les points qui montent, les confettis */
const calme=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function eclat(cl,html,ms){const z=document.createElement('div');z.className=cl;z.setAttribute('aria-hidden','true');z.innerHTML=html;document.body.appendChild(z);setTimeout(()=>z.remove(),ms)}
function mouvement(v,g,change){
  if(!v||calme())return;
  if(change&&!JEUX[v.jeu].muetSon&&!document.documentElement.dataset.salle){eclat('rideau','',900);SFX.jouer('rideau')}
  const L=[...document.querySelectorAll('[data-de]')].map(z=>({z,a:+z.dataset.de,b:+z.textContent})),t0=performance.now()+(g&&g.ph==='fin'?900:250);
  if(L.length){const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/900)),e=1-(1-k)**3;L.forEach(o=>o.z.textContent=Math.round(o.a+(o.b-o.a)*e));if(k<1&&L[0].z.isConnected)requestAnimationFrame(f)};f(performance.now())}
  const n=!g?0:v.ecran?g.ph==='fin'?36:g.ph==='reveal'&&Object.values(g.gain||{}).some(n=>n>0)?14:0:g.ph==='fin'?70:g.ph==='reveal'&&g.gain&&g.gain[v.moi]>0?26:0;
  if(n){const f=()=>eclat('confettis',Array.from({length:n},(_,i)=>`<i style="left:${(Math.random()*100).toFixed(1)}%;--c:${['#e4472b','#f3b32a','#1d4e89','#1f7a5c','#f2b49c','#1c1b22'][i%6]};--x:${Math.round(Math.random()*160-80)}px;--s:${(.7+Math.random()).toFixed(2)};animation-delay:${(Math.random()*(n>30?1.6:.4)).toFixed(2)}s" class="f${i%4}"></i>`).join(''),n>30?5200:3600);JEUX[v.jeu].apresFilm?JEUX[v.jeu].apresFilm(f):f()}
}
function veille(){if(S.wl||!navigator.wakeLock||!S.view)return;S.wl=1;navigator.wakeLock.request('screen').then(l=>{S.wl=l;l.addEventListener('release',()=>{S.wl=null})}).catch(()=>{S.wl=null})}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')veille()});

/* sans prénom, on le demande puis on reprend l'action */
const avecNom=f=>{if(ME.name)return f();S.nom=f;render();$('#nm')?.focus()};
const enJeu=v=>!!v&&v.phase==='jeu'&&!!v.g&&v.g.ph!=='fin';
const UI={...ATUI,...ACTIONS,
  perso:()=>{if(S.atelier)saveName();S.atelier=!S.atelier;S.crop=null;S.atavant=[];render();
    /* déjà dans un salon : l'hôte reçoit la nouvelle tête */
    if(!S.atelier&&S.role==='client'&&S.send)S.send(bonjour());
    if(!S.atelier&&S.role==='host'&&H){const p=H.players.find(q=>q.id===ME.id);if(p){p.av=cleanAv(ME.av);if(pris(ME.name,p.id))prenomPris(p.name);else p.name=ME.name||p.name;p.title=ME.title||'';delete H.photos[ME.id];Object.assign(H.photos,mesPhotos());S.photos=H.photos;for(const k in conns)conns[k].send({t:'photos',p:H.photos});push()}}},
  ouvrir:v=>avecNom(()=>ouvrirSalon(v)),
  solo:v=>avecNom(()=>ouvrirSalon(v,true)),
  nomnon:()=>{S.nom=null;render()},frise:()=>{history.replaceState(null,'','#frise');FRISE.aller()},sfx:()=>{SFX.basculer();render()},voix:()=>{SFX.basculerVoix();if(!SFX.voix)DUO.silence();render()},ecouter:()=>DUO.dire(REPLIQUES.bienvenue[S.duoN=((S.duoN??-1)+1)%3]),
  reprendre:()=>avecNom(reprendreSalon),
  mot:()=>{history.replaceState(null,'','#mot');MOT.aller()},
  accueil:()=>{history.replaceState(null,'',lien('./'));S.page='accueil';render()},
  motk:v=>MOT.touche(v),motlibre:()=>MOT.libre(),motpart:()=>MOT.partage(),
  inviter:()=>copier(inviteLien(),'Lien copié','On joue ensemble ? Rejoins-moi, sans rien installer :'),
  quitter:()=>{const v=S.view,q=S.sur?'':S.role==='client'?v&&(S.pub?enJeu(v)&&'inconnu':'moi'):H&&H.seul?enJeu(v)&&'seul':H&&H.players.some(p=>p.id!==monId()&&!isBot(p.id))&&(H.pub?'publi':'salon');
    if(q){S.sur=q;return render()}
    if(S.role==='host'&&H&&!H.seul){
      for(const id in conns)conns[id].send({t:'ferme'});if(H.pub)PUB.fermer();else sv(GARDE,null)}
    if(S.role==='client')sv('sl-join',null);S.role=null;setTimeout(()=>location.replace(lien('./')+(S.pub?'#public':'')),300)},
  arret:()=>{if(enJeu(S.view)){S.sur='jeu';render()}else envoyer({t:'lobby'})},
  rester:()=>{S.sur=false;render()},
  music:()=>{MUSIC.toggle();render()},son:()=>SON.debloquer(),
  install:()=>{const e=S.inst;S.inst=null;if(e)e.prompt();render()},
};
['start','again','lobby','next','bot','zero'].forEach(a=>UI[a]=()=>envoyer({t:a}));
UI.lobby=()=>{S.sur=false;envoyer({t:'lobby'})};
['jeu','kick','rep'].forEach(a=>UI[a]=v=>{if(a!=='rep')return envoyer({t:a,v});SFX.jouer('valide');
  /* le temps mis à répondre, mesuré sur cet écran */
  envoyer({t:a,v,ms:S.fin?Math.round(S.duree-(S.fin-Date.now())):null})});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled&&UI[b.dataset.a])UI[b.dataset.a](b.dataset.v)});
document.addEventListener('submit',e=>{e.preventDefault();
  if(e.target.id==='joinf'){const c=$('#code').value.trim().toUpperCase();if(!okC(c)){S.err='Le code fait 4 caractères, ou 6 pour une partie ouverte.';return render()}PUB.est(c)?rejoindre(c):avecNom(()=>rejoindre(c))}
  if(e.target.id==='nomf'){const f=S.nom;if(saveName()&&f){S.nom=null;f()}}
  if(e.target.dataset.f==='rep'){const x=e.target.querySelector('input'),t=x.value.trim();x.value='';if(t)envoyer({t:'rep',v:t});x.focus()}});
document.addEventListener('change',e=>{const o=e.target.dataset.opt;if(o)envoyer({t:'opt',k:o,v:e.target.value})});
document.addEventListener('input',e=>{if(e.target.id==='btvol')SON.vol(+e.target.value)});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();S.inst=e;render()});
addEventListener('beforeunload',e=>{if(!window.TELE&&S.role==='host'&&H&&!H.seul&&H.phase==='jeu'&&H.g.ph!=='fin'){e.preventDefault();e.returnValue=''}});
if(!window.TELE&&'serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
if(LOCAL)window.__sl={get H(){return H},S,act,DZ,BT,MOT,FRISE};

(()=>{
  if(window.TELE)return TV.demarrer();
  const o=(QS.get('ouvrir')||'').toUpperCase(),r=(QS.get('rejoindre')||'').toUpperCase(),s=ld('sl-host'),j=ld('sl-join');
  if(o||r)history.replaceState(null,'',lien('./'));
  if(okC(o)&&s&&s.code===o&&ME.name)return reprendreSalon();
  if(PUB.est(r)){S.patience=Date.now()+12000;return rejoindre(r)}
  if(okC(r)){S.invite=r;if(ME.name){S.patience=Date.now()+(QS.get('retour')?90000:12000);return rejoindre(r)}return avecNom(()=>rejoindre(r))}
  if(j&&j.code&&(ME.name||PUB.est(j.code)))return rejoindre(j.code);
  if(location.hash==='#public'){history.replaceState(null,'',lien('./'));return ACTIONS.public()}
  if(location.hash==='#mot')return MOT.aller();if(location.hash==='#frise')return FRISE.aller();
  render();
})();
