/* ====== Le salon : une personne l'ouvre, les autres le rejoignent, et on enchaîne les jeux sans changer de code. ======
   L'hôte détient tout (H) et n'envoie à chacun que ce qu'il a le droit de voir. Chaque jeu s'inscrit dans JEUX :
   {n, min, d, regles, opts, champs(o), start(h), act(h,p,a), tick(h), view(h,p), render(v), bot(h,b)} */
const JEUX={};
const S={role:null,view:null,photos:{},status:'',send:null,code:'',err:'',inst:null,wl:null,toasts:[],page:'accueil',atelier:false,patience:0,copie:false};
APP.S=S;APP.render=()=>render();APP.ns='veillee-v1';
let U={},uKey='',H=null,botT=null;const conns={};
const hj=id=>H.players.find(p=>p.id===id);
const isBot=id=>String(id).startsWith('bot-');
const online=id=>id===H.hostId||isBot(id)||!!conns[id];
const actifs=()=>H.players.filter(p=>online(p.id));
const okC=c=>/^[A-Z0-9]{4}$/.test(c);
const moi=()=>({id:ME.id,name:ME.name,av:cleanAv(ME.av),title:ME.title||'',score:0});
const mesPhotos=()=>ME.usePhoto&&okPhoto(ME.photo)?{[ME.id]:ME.photo}:{};

function ouvrirSalon(jeu,seul){
  H={code:seul?'':rid(4).toUpperCase(),seul:!!seul,hostId:ME.id,photos:mesPhotos(),phase:'lobby',jeu:JEUX[jeu]?jeu:'blindtest',opts:{},players:[moi()],g:null};
  S.role='host';S.err='';S.photos=H.photos;
  if(seul){S.status='';push()}else{S.status='Ouverture du salon…';render();ecouter()}
}
function reprendreSalon(){H=ld('sl-host');H.photos=Object.assign(H.photos||{},mesPhotos());S.role='host';S.photos=H.photos;S.status='Réouverture du salon…';render();ecouter()}
function ecouter(){
  NET.host(H.code,c=>{
    let pid=null;
    c.on('data',m=>{
      if(!m||typeof m!=='object')return;
      if(m.t==='hello'){
        const id=String(m.id||'').slice(0,20),name=String(m.name||'').trim().slice(0,18),photo=okPhoto(m.photo)?m.photo:null;
        if(!id||!name)return c.send({t:'err',msg:'Prénom manquant.'});
        if(id===H.hostId||isBot(id))return c.send({t:'err',msg:'Cet appareil a déjà ouvert le salon.'});
        let p=hj(id);
        if(!p){const same=H.players.find(q=>q.name.toLowerCase()===name.toLowerCase());
          if(same&&(online(same.id)))return c.send({t:'err',msg:'Ce prénom est déjà pris dans le salon.'});
          if(H.players.length>=18)return c.send({t:'err',msg:'Le salon est complet.'});
          p={id,name,score:0};H.players.push(p);notify(`${name} a rejoint le salon`)}
        else if(!online(id))notify(`${name} est de retour`);
        p.name=name;p.av=cleanAv(m.av);p.title=String(m.title||'').trim().slice(0,24);
        if(photo)H.photos[id]=photo;else delete H.photos[id];
        pid=id;const old=conns[pid];conns[pid]=c;if(old&&old!==c)try{old.close()}catch(e){}
        for(const k in conns)conns[k].send({t:'photos',p:H.photos});push();
      }else if(m.t==='act'&&pid&&conns[pid]===c&&hj(pid))act(pid,m.a||{});
    });
    c.on('close',()=>{if(pid&&conns[pid]===c){delete conns[pid];const q=hj(pid);if(q)notify(`${q.name} s’est déconnecté`,true);push()}});
  },()=>{S.status='';push()},()=>{S.status='Impossible de joindre les serveurs de connexion. Vérifie ta connexion internet, puis recharge la page.';render()});
}
function notify(t,out){const n={t,out,ts:Date.now()};S.toasts=S.toasts.concat(n).slice(-4);MUSIC.sting(out?'leave':'join');setTimeout(()=>{S.toasts=S.toasts.filter(x=>x!==n);render()},4500)}
function vue(pid){
  const j=JEUX[H.jeu],g=H.phase==='jeu'?H.g:null;
  return{code:H.code,seul:H.seul,host:pid===H.hostId,moi:pid,phase:H.phase,jeu:H.jeu,opts:optsDe(H.jeu),
    players:H.players.map(q=>({id:q.id,name:q.name,av:q.av,title:q.title||'',ph:!!H.photos[q.id],score:q.score,on:online(q.id),bot:isBot(q.id)})),
    g:g?Object.assign({ph:g.ph,dur:g.dur,left:g.end?Math.max(0,g.end-Date.now()):null},j.view(H,pid)):null};
}
const optsDe=j=>Object.assign({},JEUX[j].opts,H.opts[j]);
function push(){
  if(!H)return;
  for(const id in conns){if(hj(id))conns[id].send({t:'view',v:vue(id)});else{conns[id].send({t:'err',msg:'Tu as été retiré du salon.'});delete conns[id]}}
  recevoir(vue(H.hostId));if(!H.seul)sv('sl-host',H);
  if(H.phase==='jeu'&&!botT&&H.players.some(q=>isBot(q.id)))botT=setTimeout(()=>{botT=null;const j=JEUX[H.jeu];if(H.phase!=='jeu'||!j.bot)return;
    const b=shuffle(H.players.filter(q=>isBot(q.id))).find(q=>!j.pret(H,q.id));if(b){const a=j.bot(H,b);if(a)act(b.id,a)}},900+Math.random()*1800);
}
function recevoir(v){S.view=v;S.status='';S.fin=v.g&&v.g.left!=null?Date.now()+v.g.left:null;S.duree=v.g&&v.g.dur||0;render()}
function lancer(){const j=JEUX[H.jeu];if(j.lien||actifs().length<j.min&&!(H.seul&&j.solo))return;H.players.forEach(p=>p.partie=0);H.phase='jeu';H.g={};j.start(H,optsDe(H.jeu))}
/* points : comptés pour la partie en cours et pour la soirée */
const points=(p,n)=>{if(p){p.partie=(p.partie||0)+n;p.score+=n}};
function phase(ph,ms){H.g.ph=ph;H.g.dur=ms||0;H.g.end=ms?Date.now()+ms:0}
function act(pid,a){
  const p=hj(pid);if(!p)return;
  if(pid===H.hostId)switch(a.t){
    case 'jeu':if(H.phase==='lobby'&&JEUX[a.v])H.jeu=a.v;return push();
    case 'opt':{const o=JEUX[H.jeu].opts;if(H.phase==='lobby'&&a.k in o)H.opts[H.jeu]=Object.assign({},H.opts[H.jeu],{[a.k]:typeof o[a.k]==='number'?+a.v:a.v});return push()}
    case 'bot':{if(H.players.length>=18)return;const u=H.players.map(q=>q.name);H.players.push({id:'bot-'+rid(4),name:rnd(BOTS.filter(b=>!u.includes(b))),av:randAv(),title:'robot',score:0});return push()}
    case 'kick':if(a.v!==H.hostId){H.players=H.players.filter(q=>q.id!==a.v)}return push();
    case 'zero':H.players.forEach(q=>q.score=0);return push();
    case 'start':case 'again':if(H.phase==='lobby'||H.g.ph==='fin')lancer();return push();
    case 'lobby':H.phase='lobby';H.g=null;return push();
    case 'loup':if(H.seul)return;for(const id in conns)conns[id].send({t:'loup'});sv('sl-host',H);
      setTimeout(()=>location.replace(lien('loup-garou.html',{ouvrir:H.code})),700);return;
    case 'next':if(H.phase==='jeu'&&JEUX[H.jeu].next)JEUX[H.jeu].next(H);return push();
  }
  if(H.phase==='jeu'&&JEUX[H.jeu].act(H,p,a)!==false)push();
}
/* l'horloge de l'hôte fait avancer les jeux */
setInterval(()=>{if(!H||H.phase!=='jeu')return;const j=JEUX[H.jeu],g=H.g;
  if(g.end&&Date.now()>=g.end){g.end=0;j.next(H);push()}
  else if(j.tous&&g.ph===j.tous&&actifs().every(p=>j.pret(H,p.id))){g.end=0;j.next(H);push()}},250);

function envoyer(a){if(S.role==='host')act(H.hostId,a);else if(S.send)S.send({t:'act',a})}
function rejoindre(code){
  S.role='client';S.code=code;S.status='Connexion au salon '+code+'…';S.err='';render();sv('sl-join',{code});
  const encore=t=>{S.status=t;render();setTimeout(()=>{if(S.role==='client')rejoindre(S.code)},2500)};
  const arret=t=>{S.role=null;S.view=null;S.send=null;S.err=t;S.status='';sv('sl-join',null);render()};
  NET.join(code,send=>{S.send=send;S.status='';S.patience=0;send({t:'hello',id:ME.id,name:ME.name,av:ME.av,title:ME.title,photo:mesPhotos()[ME.id]||null})},
    m=>{if(m.t==='photos'){const o={};for(const k in(m.p||{}))if(okPhoto(m.p[k]))o[k]=m.p[k];S.photos=o;render()}
      else if(m.t==='view'&&m.v&&JEUX[m.v.jeu])recevoir(m.v);
      else if(m.t==='loup'){S.role=null;sv('sl-join',null);location.replace(lien('loup-garou.html',{rejoindre:code}))}
      else if(m.t==='err')arret(m.msg);else if(m.t==='ferme')arret('L’hôte a fermé le salon.')},
    ()=>{if(S.role==='client'){S.send=null;encore('Connexion perdue. Nouvelle tentative…')}},
    e=>{if(S.role!=='client')return;
      if(e==='peer-unavailable'){if(S.view||Date.now()<S.patience)encore('En attente de l’hôte…');else arret('Salon '+code+' introuvable. Vérifie le code, et que l’hôte a gardé sa page ouverte.')}
      else if(e==='lib')arret('Impossible de charger le module réseau. Vérifie ta connexion internet.');
      else encore('Problème réseau. Nouvelle tentative…')});
}

/* ====== Affichage du salon ====== */
const jp=id=>S.view.players.find(p=>p.id===id)||{id,name:'?',av:{}};
const pav=(p,sz=28)=>p.ph&&okPhoto(S.photos[p.id])?`<img class="av" src="${S.photos[p.id]}" width="${sz}" height="${sz}" alt="">`:avatar(p.av,sz);
const de=n=>/^[aeiouyhàâéèêëîïôùûœ]/i.test(n)?`d’${n}`:`de ${n}`;
const pl=(n,m)=>`${n} ${m}${n>1?'s':''}`;
const hote=(a,l,c='btn')=>S.view.host?`<button class="${c}" data-a="${a}">${l}</button>`:'';
const barre=()=>S.view.g&&S.view.g.left!=null?`<div class="temps" role="timer" aria-label="Temps restant"><i id="tps" style="transform:scaleX(${S.duree?S.view.g.left/S.duree:0})"></i></div>`:'';
/* qui a déjà répondu, sans dire quoi */
const attente=ok=>`<div class="presence" aria-label="Réponses reçues">${S.view.players.filter(p=>p.on).map(p=>`<span class="${ok.includes(p.id)?'ok':''}" title="${esc(p.name)}">${pav(p,34)}</span>`).join('')}</div>`;
function classement(v,pts,titre){
  const L=v.players.map(p=>({p,n:pts(p)})).sort((a,b)=>b.n-a.n);let rang=0,prev=null;
  return `<section class="card">${titre?`<h3>${titre}</h3>`:''}<ol class="podium">${L.map((x,i)=>{if(x.n!==prev){rang=i+1;prev=x.n}return `<li class="r${rang}"><b class="rg">${rang}</b>${pav(x.p,38)}<span>${esc(x.p.name)}${x.p.id===v.moi?' (toi)':''}</span><b class="pt">${x.n}</b></li>`}).join('')}</ol></section>`}
function finPartie(v,extra=''){
  const t=v.g.scores,best=Math.max(...Object.values(t)),win=v.players.filter(p=>t[p.id]===best&&best>0),un=v.players.length===1;
  const titre=un?`${t[v.moi]} points`:win.length===1?(win[0].id===v.moi?'Tu gagnes la partie !':`${esc(win[0].name)} gagne la partie`):win.length?'Égalité au sommet':'Personne n’a marqué';
  const cumul=v.players.some(p=>p.score!==t[p.id]);
  return tete(titre,JEUX[v.jeu].n)+`<div class="wrap"><div class="${extra||cumul?'grid2':'col'}">${un?'':classement(v,p=>t[p.id]||0,'La partie')}${extra}${!un&&cumul?classement(v,p=>p.score,'La soirée'):''}</div>
  <div class="row fin">${hote('again','Rejouer')}${hote('lobby','Choisir un autre jeu','')}${v.host?'':'<p class="mut">L’hôte choisit la suite.</p>'}</div></div>`}
function tete(titre,kick,sous){return `<div class="top"><div class="scenebox sm">${scene(false,true)}</div><div class="ttl">${kick?`<p class="kick">${kick}</p>`:''}<h2>${titre}</h2><div class="orn"></div>${sous?`<p>${sous}</p>`:''}</div></div>`}
function manche(kick,corps){return `<div class="manche"><p class="kick">${kick}</p>${corps}</div>`}
function vSalon(){
  const v=S.view,n=v.players.filter(p=>p.on).length,j=JEUX[v.jeu],manque=j.lien?0:Math.max(0,(v.seul&&j.solo?1:j.min)-n);
  const ids=Object.keys(JEUX).filter(k=>!(v.seul&&JEUX[k].lien));
  const joueurs=`<section class="card"><h3>${v.seul?'À la table':`Autour de la table (${n})`}</h3><ol class="pl">${v.players.map(p=>`<li>${pav(p,34)}<span>${esc(p.name)}${p.id===v.moi?' (toi)':''}${p.title?` <span class="mut">· ${esc(p.title)}</span>`:''}</span>${p.score?`<b class="pt">${p.score}</b>`:''}${v.seul?'':`<i class="dot ${p.on?'on':''}" title="${p.on?'connecté':'déconnecté'}"></i>`}${v.host&&p.id!==v.moi?`<button class="ghost" data-a="kick" data-v="${esc(p.id)}" aria-label="Retirer ${esc(p.name)}">✕</button>`:''}</li>`).join('')}</ol>
    ${v.host?`<div class="row"><button class="small" data-a="bot">Ajouter un robot</button>${v.players.some(p=>p.score)?'<button class="ghost small" data-a="zero">Remettre les scores à zéro</button>':''}</div>`:''}</section>`;
  return tete(v.seul?'Sans connexion':'Le salon',v.seul?'Seul ou contre des robots':'Avant de jouer')+`<div class="wrap">
  ${v.seul?'':`<section class="invite"><div><p class="kick">Code du salon</p><div class="code">${esc(v.code)}</div></div><div><p>Tes amis ouvrent le site et tapent ce code, ou suivent ton lien.</p><button data-a="inviter">${S.copie?'Lien copié':'Envoyer le lien d’invitation'}</button></div></section>`}
  <div class="salon"><section><h3>${v.host?'Choisis le jeu':'L’hôte choisit le jeu'}</h3><div class="choix" role="radiogroup" aria-label="Jeu">${ids.map(k=>`<button role="radio" aria-checked="${v.jeu===k}" class="cj ${v.jeu===k?'on':''}" style="--t:${JEUX[k].teinte}" ${v.host?`data-a="jeu" data-v="${k}"`:'disabled'}>${embleme(k)}<span><b>${JEUX[k].n}</b><small>${JEUX[k].qui}</small></span></button>`).join('')}</div>
   <div class="card reglages"><h3>${j.n}</h3><p>${j.regles}</p>${j.champs?`<div class="champs">${j.champs(v.opts,v.host)}</div>`:''}
   ${v.host?`${manque?`<p class="note">Il manque ${pl(manque,'joueur')} : attends tes amis ou ajoute un robot.</p>`:''}<button class="btn" data-a="${j.lien?'loup':'start'}" ${manque?'disabled':''}>${j.lien?'Emmener tout le monde à Brumeval':'Commencer'}</button>`:'<p class="mut">La partie démarre dès que l’hôte la lance.</p>'}</div></section>
  ${joueurs}</div>
  <p class="center"><button class="ghost small" data-a="quitter">Quitter le salon</button></p></div>`;
}
const champ=(k,l,val,opts,host)=>`<label><span>${l}</span>${host?`<select id="o-${k}" data-opt="${k}">${opts.map(([v,t])=>`<option value="${v}" ${String(val)===String(v)?'selected':''}>${t}</option>`).join('')}</select>`:`<b>${(opts.find(o=>String(o[0])===String(val))||['',''])[1]}</b>`}</label>`;
setInterval(()=>{const b=$('#tps');if(b&&S.fin&&S.duree)b.style.transform=`scaleX(${Math.max(0,Math.min(1,(S.fin-Date.now())/S.duree))})`},100);
