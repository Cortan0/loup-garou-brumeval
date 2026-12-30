/* ====== Le salon : une personne l'ouvre, les autres le rejoignent, et on enchaîne les jeux sans changer de code. ======
   L'hôte détient tout (H) et n'envoie à chacun que ce qu'il a le droit de voir. Chaque jeu s'inscrit dans JEUX :
   {n, min, d, regles, opts, champs(o), start(h), act(h,p,a), tick(h), view(h,p), render(v), bot(h,b)} */
const JEUX={},ACTIONS={};
const S={role:null,view:null,photos:{},status:'',send:null,code:'',err:'',inst:null,wl:null,toasts:[],page:'accueil',atelier:false,patience:0,copie:false};
APP.S=S;APP.render=()=>render();APP.ns='veillee-v1';
let U={},uKey='',H=null,botT=null;const conns={};
/* ce que cet appareil a déjà vu passer, jeu par jeu, du plus ancien au plus récent. Chacun le note chez soi, même sans être
   l'hôte : on ne retombe donc pas sur les mêmes questions quand un autre ouvre le salon. */
const VUS=(()=>{
  const M={},dernier={},emp=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)>>>0;return h.toString(36)};
  const lire=k=>ld('vus-'+k)||M[k]||[];
  return{
    noter(k,...T){const C=T.map(emp),j=C.join();if(dernier[k]===j)return;dernier[k]=j;sv('vus-'+k,M[k]=lire(k).filter(x=>!C.includes(x)).concat(C).slice(-2000))},
    /* d'abord le jamais vu, au hasard, puis le vu il y a le plus longtemps, un peu mélangé */
    trier(k,L,texte=x=>x){const R=new Map(lire(k).map((x,i)=>[x,i])),A=L.map(x=>[R.get(emp(texte(x)))??-1,x]),
      vieux=A.filter(a=>a[0]>=0).sort((a,b)=>a[0]-b[0]).map(a=>a[1]),r=shuffle(A.filter(a=>a[0]<0).map(a=>a[1]));
      while(vieux.length)r.push(...shuffle(vieux.splice(0,25)));return r}};
})();
const hj=id=>H.players.find(p=>p.id===id);
const isBot=id=>String(id).startsWith('bot-');
/* le salon ouvert sur une télé (H.tele) : la télé tient la partie sans y jouer, et le premier téléphone connecté commande */
const GARDE=window.TELE?'tl-host':'sl-host';
const chef=()=>{if(!H.tele)return H.hostId;const p=H.players.find(q=>conns[q.id]);return p&&p.id};
const online=id=>id===H.hostId||isBot(id)||!!conns[id];
const okC=c=>/^[A-Z0-9]{4}([A-Z0-9]{2})?$/.test(c);
/* avec des inconnus (S.pub, le code de la partie publique), le vrai profil ne sort pas de l'appareil */
const monId=()=>S.pub?PUB.moi(S.pub).id:ME.id;
const moi=()=>S.pub?{id:monId(),name:PUB.moi(S.pub).name,av:PUB.tete(),title:'',score:0}:{id:ME.id,name:ME.name,av:cleanAv(ME.av),title:ME.title||'',score:0};
const mesPhotos=()=>!S.pub&&ME.usePhoto&&okPhoto(ME.photo)?{[ME.id]:ME.photo}:{};

function ouvrirSalon(jeu,seul,pub){
  const code=seul?'':rid(pub?6:4).toUpperCase();S.pub=pub?code:null;
  H={code,seul:!!seul,pub:pub?Date.now():0,hostId:monId(),photos:mesPhotos(),phase:'lobby',jeu:JEUX[jeu]?jeu:'quiz',opts:{},players:[moi()],g:null};
  S.role='host';S.err='';S.photos=H.photos;if(pub)PUB.tenir();
  if(seul){S.status='';push()}else{S.status='Ouverture du salon…';render();ecouter()}
}
function ouvrirTele(){H={code:rid(4).toUpperCase(),tele:true,hostId:'ecran',photos:{},phase:'lobby',jeu:'quiz',opts:{},players:[],g:null};S.role='host';S.err='';S.photos=H.photos;S.status='Ouverture du salon…';render();ecouter()}
const pris=(name,id)=>H.players.some(q=>q.id!==id&&q.name.toLowerCase()===name.toLowerCase());
/* un joueur revient avec un autre appareil : son nouvel identifiant remplace l'ancien partout dans la partie */
function remplacer(p,id){const de=p.id,x=o=>o&&JSON.parse(JSON.stringify(o).split(de).join(id));
  if(/^[a-z0-9]{8,20}$/.test(de)&&/^[a-z0-9]{8,20}$/.test(id)){H.g=x(H.g);H.M=x(H.M);H.eq=x(H.eq)}
  delete H.photos[de];p.id=id;relancer()}
/* la partie vient d'être relue : un jeu qui attendait une réponse du réseau doit la redemander */
const relancer=()=>{const j=JEUX[H.jeu];if(H.phase==='jeu'&&H.g&&H.g.ph!=='intro'&&j.reprise)j.reprise(H)};
function reprendreSalon(){H=ld(GARDE);H.photos=Object.assign(H.photos||{},H.tele?{}:mesPhotos());S.role='host';S.photos=H.photos;S.status='Réouverture du salon…';relancer();render();ecouter()}
function ecouter(){
  NET.host(H.code,c=>{
    let pid=null;const debit=H.pub?PUB.debit():null;
    c.on('data',m=>{
      if(!m||typeof m!=='object'||debit&&!debit())return;m=propre(m);
      if(m.t==='hello'){
        const non=H.pub?PUB.entrer(m,String(m.id||'')):'';if(non)return c.send({t:'err',msg:non});
        const id=String(m.id||'').slice(0,20),name=String(m.name||'').trim().slice(0,18),photo=okPhoto(m.photo)?m.photo:null;
        if(!id||!name)return c.send({t:'err',msg:'Prénom manquant.'});
        if(id===H.hostId||isBot(id))return c.send({t:'err',msg:'Cet appareil a déjà ouvert le salon.'});
        let p=hj(id);
        if(!p){const same=H.players.find(q=>q.name.toLowerCase()===name.toLowerCase());
          if(same&&online(same.id))return c.send({t:'err',msg:'Ce prénom est déjà pris dans le salon.'});
          /* le même prénom, sur un autre appareil : il reprend sa place et ses points */
          if(same){remplacer(same,id);p=same;notify(`${name} est de retour`)}
          else if(H.players.length>=18)return c.send({t:'err',msg:'Le salon est complet.'});
          else{p={id,name,score:0};if(H.pub)p.cle=String(m.cle);H.players.push(p);notify(`${name} a rejoint le salon`)}}
        else if(!online(id))notify(`${name} est de retour`);
        /* un prénom changé en cours de route doit rester libre */
        if(pris(name,id))c.send({t:'prenom',n:p.name});else p.name=name;p.av=cleanAv(m.av);
        /* deux joueurs n'ont jamais la même tête dans les mêmes couleurs */
        const sosie=()=>H.players.some(q=>q!==p&&q.av&&(p.av.n?q.av.n&&q.av.n.join()===p.av.n.join():!q.av.n&&q.av.m===p.av.m&&q.av.q===p.av.q)),kI=PIECES.findIndex(x=>x[0]==='K');
        for(let i=0;i<8&&sosie();i++)if(p.av.n)p.av.n[kI]=(p.av.n[kI]+1)%TISSU.length;else p.av.q=(p.av.q+1)%8;
        p.title=String(m.title||'').trim().slice(0,24);
        if(photo)H.photos[id]=photo;else delete H.photos[id];
        if(H.pub&&name!==String(m.dit||''))c.send({t:'prenom',n:name});
        pid=id;const old=conns[pid];conns[pid]=c;if(old&&old!==c)try{old.close()}catch(e){}
        for(const k in conns)conns[k].send({t:'photos',p:H.photos});push();
      }else if(m.t==='act'&&pid&&conns[pid]===c&&hj(pid))act(pid,m.a||{});
    });
    c.on('close',()=>{if(pid&&conns[pid]===c){delete conns[pid];const q=hj(pid);if(q)notify(`${q.name} s’est déconnecté`,true);push()}});
  },()=>{S.status='';push()},()=>{S.status=H.pub?'Impossible de joindre les relais. Les parties publiques ont besoin d’eux : réessaie dans un moment.':'Impossible de joindre les serveurs de connexion. Vérifie ta connexion internet, puis recharge la page.';render()});
}
MUSIC.setMode('accueil');
function notify(t,out,cle){const n={t,out,cle,ts:Date.now()};S.toasts=S.toasts.concat(n).slice(-4);MUSIC.sting(out?'leave':'join');setTimeout(()=>{S.toasts=S.toasts.filter(x=>x!==n);render()},4500)}
/* ceux qui jouent : les robots ne savent pas dessiner ni donner des indices */
const joueurs=(h=H)=>h.players.filter(p=>online(p.id)&&(JEUX[h.jeu].robots!==false||!isBot(p.id)));
function vue(pid){
  const j=JEUX[H.jeu],g=H.phase==='jeu'?H.g:null,sans=g&&j.robots===false,
    /* un jeu fait de plusieurs jeux (le méga quiz) montre l'écran de celui qui a la main */
    m=g&&g.ph!=='intro'&&j.vue?j.vue(H):null;
  return{attend:g&&g.att?H.players.filter(q=>!online(q.id)).map(q=>q.name):null,code:H.code,seul:H.seul,host:pid===chef(),tele:!!H.tele,ecran:!!H.tele&&pid===H.hostId,chef:chef(),moi:pid,pub:!!H.pub,auto:H.auto?Math.max(0,H.auto-Date.now()):null,phase:H.phase,jeu:m?m.jeu:H.jeu,mega:m?m.mega:null,opts:optsDe(H.jeu),
    players:H.players.filter(q=>!sans||!isBot(q.id)).map(q=>({id:q.id,name:q.name,av:q.av,title:q.title||'',ph:!!H.photos[q.id],score:q.score,partie:q.partie||0,on:online(q.id),bot:isBot(q.id)})),
    g:g?Object.assign({ph:g.ph,dur:g.dur,left:g.end?Math.max(0,g.end-Date.now()):null},m?{encore:m.encore}:null,g.ph==='intro'?{}:j.view(H,pid)):null};
}
const optsDe=j=>Object.assign({},JEUX[j].opts,H.opts[j],H.pub?JEUX[j].optsInconnus:null);
function push(){
  if(!H)return;
  for(const id in conns){if(hj(id))conns[id].send({t:'view',v:vue(id)});else{conns[id].send({t:'err',msg:'Tu as été retiré du salon.'});delete conns[id]}}
  recevoir(vue(H.hostId));if(!H.seul&&!H.pub)sv(GARDE,H);
  if(H.phase==='jeu'&&!botT&&H.players.some(q=>isBot(q.id)))botT=setTimeout(()=>{botT=null;const j=JEUX[H.jeu];if(H.phase!=='jeu'||H.g.ph==='intro'||!j.bot)return;
    const b=shuffle(H.players.filter(q=>isBot(q.id))).find(q=>!j.pret(H,q.id));if(b){const a=j.bot(H,b);if(a)act(b.id,a)}},350+Math.random()*1000);
}
function recevoir(v){S.view=v;{const j=JEUX[v.jeu],g=v.g;if(g&&j.vu&&g.ph!=='intro'&&g.ph!=='fin')for(const x of j.vu(g))VUS.noter(...x)}S.status='';S.fin=v.g&&v.g.left!=null?Date.now()+v.g.left:null;S.duree=v.g&&v.g.dur||0;S.autoFin=v.auto!=null?Date.now()+v.auto:null;render()}
function lancer(){const j=JEUX[H.jeu];if(joueurs().length<j.min&&!(H.seul&&j.solo)||joueurs().length>(j.max||99))return;H.players.forEach(p=>p.partie=0);H.phase='jeu';H.g={};phase('intro',7600)}
/* un jeu qui s'arrête quand il manque du monde (seuil) attend une minute, entre deux tours, le retour de ceux qui ont décroché */
function patienter(j){const g=H.g;if(!j.seuil||g.ph!=='reveal'||joueurs().length>=j.min||H.players.every(p=>online(p.id))){delete g.att;return false}
  g.att=g.att||Date.now();if(Date.now()-g.att>60000){delete g.att;return false}g.end=Date.now()+1000;return true}
/* passe à l'étape suivante, en sortant d'abord du générique */
function suite(){const j=JEUX[H.jeu];if(patienter(j))return;if(H.g.ph==='intro'){H.g={};j.start(H,optsDe(H.jeu))}else j.next(H)}
/* la fin d'un jeu : le résultat, ou la manche suivante quand il est joué à l'intérieur d'un autre */
const finJeu=h=>JEUX[h.jeu].manche?JEUX[h.jeu].manche(h):phase('fin');
/* points : comptés pour la partie en cours et pour la soirée */
const points=(p,n)=>{if(p){p.partie=(p.partie||0)+n;p.score+=n}};
function phase(ph,ms){H.g.ph=ph;H.g.dur=ms||0;H.g.end=ms?Date.now()+ms:0}
function act(pid,a){
  const tv=H.tele&&pid===H.hostId,p=hj(pid)||(tv?{id:pid}:null);if(!p)return;
  if(tv||pid===chef())switch(a.t){
    case 'jeu':if(H.phase==='lobby'&&!H.pub&&JEUX[a.v])H.jeu=a.v;return push();
    case 'opt':{const o=JEUX[H.jeu].opts;if(H.phase==='lobby'&&a.k in o)H.opts[H.jeu]=Object.assign({},H.opts[H.jeu],{[a.k]:typeof o[a.k]==='number'?+a.v:a.v});return push()}
    case 'bot':{if(H.players.length>=(H.pub?PUB.max(H.jeu):18))return;const u=H.players.map(q=>q.name);H.players.push({id:'bot-'+rid(4),name:rnd(BOTS.filter(b=>!u.includes(b))),av:randAv(),title:'robot',score:0});return push()}
    case 'kick':if(a.v!==chef()){if(H.pub)(H.bannis=H.bannis||[]).push(a.v);H.players=H.players.filter(q=>q.id!==a.v)}return push();
    case 'zero':H.players.forEach(q=>q.score=0);return push();
    case 'start':case 'again':if(H.phase==='lobby'||H.g.ph==='fin')lancer();
      /* le méga quiz se joue en musique, sur le seul écran de l'hôte, sauf s'il l'a coupée */
      if(H.jeu==='mega'&&!H.tele&&MUSIC.neutre)MUSIC.lancer();return push();
    case 'lobby':H.phase='lobby';H.g=null;return push();
    case 'next':if(H.phase==='jeu'&&H.g.ph!=='fin')suite();return push();
  }
  if(tv&&a.t!=='tout')return;
  if(H.phase==='jeu'&&H.g.ph!=='intro'&&JEUX[H.jeu].act(H,p,a)!==false)push();
}
/* l'horloge de l'hôte fait avancer les jeux */
setInterval(()=>{if(H&&H.pub){PUB.horloge(H);if(H&&H.phase==='jeu'&&H.g.ph==='fin')return}if(!H||H.phase!=='jeu')return;const j=JEUX[H.jeu],g=H.g;if(j.tick&&g.ph!=='intro')j.tick(H);if(H.phase!=='jeu')return;
  if(g.end&&Date.now()>=g.end){g.end=0;suite();push()}
  else if(j.tous&&[].concat(j.tous).includes(g.ph)&&joueurs().length&&joueurs().every(p=>j.pret(H,p.id))){g.end=0;suite();push()}},250);

/* le prénom choisi est déjà porté dans le salon : on garde le précédent */
function prenomPris(n){if(S.pub)return PUB.nommer(n);if(!n||n===ME.name)return;notify(`${ME.name} est déjà pris, tu restes ${n}`,true);ME.name=n;sv('bv-me',ME);render()}
function envoyer(a){if(S.role==='host')act(H.hostId,a);else if(S.send)S.send({t:'act',a})}
const bonjour=()=>S.pub?{t:'hello',id:monId(),cle:PUB.moi(S.pub).cle,name:PUB.moi(S.pub).name,dit:PUB.moi(S.pub).name,av:PUB.tete()}:({t:'hello',id:ME.id,name:ME.name,av:ME.av,title:ME.title,photo:mesPhotos()[ME.id]||null});
function rejoindre(code){
  S.pub=PUB.est(code)?code:null;S.role='client';S.code=code;S.status=S.pub?'On te fait entrer…':'Connexion au salon '+code+'…';S.err='';render();sv('sl-join',{code});
  const encore=t=>{S.status=t;render();setTimeout(()=>{if(S.role==='client')rejoindre(S.code)},2500)};
  const arret=t=>{if(S.pub){PUB.echec(code);S.pub=null;S.page='public';PUB.regarder()}S.role=null;S.view=null;S.send=null;S.err=t;S.status='';sv('sl-join',null);render()};
  NET.join(code,send=>{S.send=send;S.status='';S.patience=0;send(bonjour())},
    m=>{if(!m||typeof m!=='object')return;m=propre(m);
      if(S.pub){if(m.t==='view'){const v=m.v&&PUB.filtre(m.v,code);return v?recevoir(v):undefined}if(m.t==='err')return arret(PUB.erreur(m.msg));if(m.t!=='prenom'&&m.t!=='ferme')return}
      if(m.t==='photos'){const o={};for(const k in(m.p||{}))if(okPhoto(m.p[k]))o[k]=m.p[k];S.photos=o;render()}
      else if(m.t==='view'&&m.v&&JEUX[m.v.jeu])recevoir(m.v);
      else if(m.t==='dessin')CROQ.recu(m);
      else if(m.t==='prenom')prenomPris(String(m.n||'').slice(0,18));
      else if(m.t==='err')arret(m.msg);else if(m.t==='ferme')arret('L’hôte a fermé le salon.')},
    ()=>{if(S.role==='client'){S.send=null;if(S.pub)S.patience=Date.now()+40000;encore('Connexion perdue. Nouvelle tentative…')}},
    e=>{if(S.role!=='client')return;
      if(e==='peer-unavailable'){if(S.view&&!S.pub||Date.now()<S.patience)encore('En attente de l’hôte…');else arret(S.pub?'Cette partie n’existe plus. Choisis un jeu pour en trouver une autre.':'Salon '+code+' introuvable. Vérifie le code, et que l’hôte a gardé sa page ouverte.')}
      else if(e==='lib'&&!window.mqtt)arret('Impossible de charger le module réseau. Vérifie ta connexion internet.');
      else encore('Problème réseau. Nouvelle tentative…')});
}

/* ====== Affichage du salon ====== */
/* un gain peut être négatif quand on perd des points */
const signe=n=>(n>0?'+':'−')+Math.abs(n);
const suivantT=(g,t)=>g.i<g.n?t:g.encore?'Manche suivante':'Voir les résultats';
const jp=id=>S.view.players.find(p=>p.id===id)||{id,name:'?',av:{}};
const pav=(p,sz=28)=>tete(p,sz);
const de=n=>/^[aeiouyhàâéèêëîïôùûœ]/i.test(n)?`d’${n}`:`de ${n}`;
const pl=(n,m)=>`${n} ${m}${n>1?'s':''}`;
const hote=(a,l,c='btn')=>S.view.host?`<button class="${c}" data-a="${a}">${l}</button>`:'';
/* l'éclipse : la lune finit de cacher le soleil quand le temps est écoulé */
const eclipse=g=>{const t=g.left!=null&&g.ph!=='reveal';return `<div class="ciel" ${t?'id="tps" aria-hidden="true"':''} style="--r:${t?(S.duree?g.left/S.duree:0):1.18}"><i class="soleil">${visage('M')}</i><i class="lune">${visage('N')}</i></div>`};
/* les joueurs, serrés comme sur une affiche : au fond les premiers arrivés, devant les derniers */
function pupitres(v,o={}){
  const L=v.players.filter(p=>p.on||p.partie),n=L.length,place=c=>Math.min(457/c,257/Math.ceil(n/c),240),
    co=window.TELE?[1,2,3,4,5,6,7].reduce((a,c)=>place(c)>place(a)?c:a):n<3?n:n<5?2:n<10?3:n<13?4:5;
  return `<div class="pupitres" id="pup" style="--co:${co};--ra:${Math.ceil(n/co)};--nb:${n}${window.TELE?`;--w:${Math.round(place(co))}px`:''}">${L.map(p=>{const g=o.gain&&o.gain[p.id];return buste(p,`<b>${esc(p.name)}</b><span ${g?`data-de="${p.partie-g}"`:''}>${p.partie}</span>${g?`<em class="${g<0?'moins':''}">${signe(g)}</em>`:''}`,`pup ${o.ok&&o.ok.includes(p.id)?'ok':''} ${o.actif===p.id?'actif':''} ${g>0?'gagne':o.gain&&(g||!o.actif)?'perdu':''} ${p.on?'':'off'}`)}).join('')}</div>`}
/* le chrono en chiffres, à côté du soleil et de la lune, partout où le temps est compté. L'horloge en bas de ce fichier le fait avancer. */
const chronoTexte=()=>{const r=S.fin?Math.max(0,Math.ceil((S.fin-Date.now())/1000)):0;return r<60?String(r):fmt(r)};
const chrono=v=>{const g=v&&v.g;return g&&g.left!=null&&!['intro','annonce','pret','marques','elu','etape','lecture','reveal','fin'].includes(g.ph)?`<span class="chrono" role="timer" aria-label="Temps restant">${chronoTexte()}</span>`:''};
/* un écran de jeu : en-tête avec l'avancement, le jeu, les pupitres */
function plateau(titre,corps,o={}){const v=S.view,g=v.g;
  return `<div class="plateau ${o.cl||''}"><div class="cote"><div class="fixe">${eclipse(g)}${pupitres(v,o)}</div></div><div class="avance">${chrono(v)}${g.n>1&&g.i?`<strong>${Math.min(g.i,g.n)}/${g.n}</strong>`:''}<b>${v.mega&&g.ph!=='etape'?`Manche ${v.mega.k}/${v.mega.n} · `:''}${titre}${v.mega&&v.mega.th?` · ${esc(v.mega.th)}`:''}</b>${g.n>1?`<span class="pts" aria-label="${g.i} sur ${g.n}">${Array.from({length:Math.min(g.n,30)},(_,i)=>`<i class="${i+1<g.i?'fait':i+1===g.i?'la':''}"></i>`).join('')}</span>`:''}</div><div class="jeuz">${corps}${v.ecran?TV.compte(v):''}</div></div>`}
/* sur la télé, le verdict parle de tout le monde */
const verdict=(t,n,suivant='')=>S.view.ecran?`<div class="bilan"><p class="verdict">${TV.verdict(t)}</p></div>`:`<div class="bilan"><p class="verdict ${n>0?'bon':''}">${n?`<b>${signe(n)}</b> `:''}${t}</p>${suivant}</div>`;
function generique(v){const j=JEUX[v.jeu];return `<div class="generique"><div class="gaff">${affiche(v.jeu,true)}</div><div><h1>${j.n}</h1><p>${j.regles}</p>${hote('next','C’est parti')}</div>${duo()}</div>`}
function finPartie(v,extra=''){
  const t=v.g.scores,L=v.players.slice().sort((a,b)=>t[b.id]-t[a.id]),best=t[L[0].id],win=L.filter(p=>t[p.id]===best&&best>0),un=L.length===1;
  const titre=v.g.titre?v.g.titre:un?`${t[L[0].id]} points`:win.length===1?(win[0].id===v.moi?'Tu gagnes la partie !':`${esc(win[0].name)} gagne la partie !`):win.length?'Égalité au sommet !':'Personne n’a marqué';
  const rg=p=>1+L.filter(q=>t[q.id]>t[p.id]).length,soir=v.players.some(p=>p.score!==t[p.id]),tete1=(win.length?win:L).slice(0,3);
  return `<div class="plateau final ${un?'seul':''}"><div class="cote"><div class="fixe"><i class="soleil"></i><div class="pupitres" style="--co:${tete1.length};--ra:1;--nb:${tete1.length}${window.TELE?`;--w:${Math.round(Math.min(452/tete1.length,460))}px`:''}">${tete1.map(p=>buste(p,`<b>${esc(p.name)}</b>`,'pup')).join('')}</div></div></div><div class="jeuz"><h1>${titre}</h1>${un?'':`<ol class="rangs">${L.map(p=>`<li style="--c:${encre(p).p};--l:${best>0?Math.max(0,t[p.id])/best:0};--i:${rg(p)}"><strong>${rg(p)}</strong>${pav(p,58)}<div><b>${esc(p.name)}</b><i></i></div><span data-de="0">${t[p.id]}</span></li>`).join('')}</ol>`}
   <div class="row fin">${hote('again','Rejouer')}${hote('lobby',v.pub?'Attendre d’autres joueurs':'Choisir un autre jeu','btn b2')}${v.pub?`<p>${v.auto!=null?`Retour à l’attente dans <b id="auto">${PUB.compte()}</b>.`:''}</p>`:v.host?'':`<p>${v.tele&&v.chef?esc(jp(v.chef).name):'L’hôte'} choisit la suite${v.ecran?' sur son téléphone':''}.</p>`}</div>
   ${extra||!un&&soir?`<div class="bas">${extra}${!un&&soir?`<section class="pan"><h3>Toute la soirée</h3><ol class="suite">${v.players.slice().sort((a,b)=>b.score-a.score).map(p=>`<li>${pav(p,32)}<span>${esc(p.name)}</span><strong>${p.score}</strong></li>`).join('')}</ol></section>`:''}</div>`:''}</div></div>`}
const ORDRE=['mega','foire','couleur','quiz','blindtest','murs','baisers','croquis','intrus','menteurs','couverts','bac','interdit','mimes','defis','trous','rire','trois','echecs','dames','reversi','quatre','moulin','navale','ecrit','telepathie','entre','tete','enquete','connais','quidenous','loupgarou'];
function vSalon(){
  const v=S.view,j=JEUX[v.jeu],P=v.players.filter(p=>p.on&&(j.robots!==false||!p.bot)),manque=Math.max(0,(v.seul&&j.solo?1:j.min)-P.length),trop=P.length>(j.max||99);
  const ids=ORDRE.filter(k=>!(v.seul&&!JEUX[k].solo));
  return `<div class="salon">
  <div class="stete ${v.pub?'spub':''}"><div class="invit">${v.tele?'<h1>À toi de jouer</h1><p>C’est toi qui commandes la télé.</p>':v.pub?PUB.entete(v):v.seul?'<h1>En solo</h1><p>Seul, ou contre des robots.</p>':`<div class="tableau"><span>Code du salon</span><strong>${esc(v.code)}</strong></div><div class="inv"><p>Tes amis ouvrent le lien, ou tapent ce code. À distance, appelez-vous en même temps.</p><button class="btn" data-a="inviter">${S.copie?'Lien copié !':'Envoyer le lien'}</button></div>`}</div>
   <div class="table"><ul style="--nb:${v.players.length}">${v.players.map(p=>`<li class="${(U.vus=U.vus||{})[p.id]?'':(U.vus[p.id]=1,'nouveau')}">${buste(p,`<b>${esc(p.name)}</b><span>${p.score||(p.on?(p.id===v.moi?'toi':p.bot?'robot':p.title?esc(p.title):'prêt'):'parti')}</span>`,p.on?'':'off')}${v.host&&p.id!==v.moi?`<button class="rond" data-a="kick" data-v="${esc(p.id)}" aria-label="Retirer ${esc(p.name)}">✕</button>`:''}</li>`).join('')}</ul></div>
   <div class="row outilsal">${v.pub?'':'<button class="lienb" data-a="perso">Changer mon personnage</button>'}${v.host?`<button class="lienb" data-a="bot">Ajouter un robot</button>${v.players.some(p=>p.score)?'<button class="lienb" data-a="zero">Remettre les scores à zéro</button>':''}`:''}</div></div>
  ${v.pub?`<section class="programme"><h2>${insec(j.n)}</h2><div class="pubaff">${affiche(v.jeu,true)}</div></section>`:`<section class="programme"><h2>${v.host?'À quoi on joue ?':'L’hôte choisit le jeu'}</h2><div class="minis" role="radiogroup" aria-label="Jeu">${ids.map(k=>`<button role="radio" aria-checked="${v.jeu===k}" class="mini ${v.jeu===k?'on':''}" ${v.host?`data-a="jeu" data-v="${k}"`:'disabled'}>${affiche(k)}<b>${insec(JEUX[k].n)}</b></button>`).join('')}</div></section>`}
  <section class="pan choisi"><h2>${j.n}</h2><p class="qui">${j.qui}</p><p>${j.regles}</p>
   ${v.host?`${manque?`<p class="manque">Il manque ${pl(manque,'joueur')}. ${j.robots===false?'Ce jeu se joue sans robots.':'Attends tes amis ou ajoute un robot.'}</p>`:trop?`<p class="manque">Ce jeu se joue à ${j.max} au plus.</p>`:''}<button class="btn grand" data-a="start" ${manque||trop?'disabled':''}>Lancer la partie</button>`:`<p class="manque">${v.pub?'La partie commence toute seule dès qu’il y a assez de monde.':'La partie démarre dès que l’hôte la lance.'}</p>`}${j.champs?`<div class="champs">${j.champs(v.opts,v.host)}</div>`:''}</section></div>${j.dessus?j.dessus(v):''}`;
}
const champ=(k,l,val,opts,host)=>`<label><span>${l}</span>${host?`<select id="o-${k}" data-opt="${k}">${opts.map(([v,t])=>`<option value="${v}" ${String(val)===String(v)?'selected':''}>${t}</option>`).join('')}</select>`:`<b>${(opts.find(o=>String(o[0])===String(val))||['',''])[1]}</b>`}</label>`;
/* la lune glisse d'une seule traite jusqu'à la fin du temps : l'appareil la déplace sans rien recalculer. On ne la relance que si
   l'écran est neuf ou si la fin du temps a changé. */
function eclipser(b){if(b._fin&&Math.abs(b._fin-S.fin)<150)return;b._fin=S.fin;const l=b.querySelector('.lune'),s=b.querySelector('.soleil .vis'),ms=Math.max(1,S.fin-Date.now()),r=Math.min(1,ms/S.duree);if(!l||!l.animate)return;
  const glisse=(z,K)=>{if(z._a)z._a.cancel();z._a=z.animate(K,{duration:ms,fill:'forwards'})},va=x=>({transform:`translate(${x*64}%,${x*-14}%)`}),vu=x=>Math.max(0,Math.min(1,x*3-.5));
  glisse(l,[va(r),va(0)]);if(s)glisse(s,[r,...[.5,1/6].filter(x=>x<r),0].map(x=>({opacity:vu(x),offset:1-x/r})))}
let ticS=0;setInterval(()=>{document.querySelectorAll('.chrono').forEach(c=>{const t=chronoTexte();if(c.textContent!==t){c.textContent=t;c.classList.toggle('vite',S.fin-Date.now()<=10000)}});const b=$('#tps');if(!b||!S.fin||!S.duree)return;const r=Math.ceil((S.fin-Date.now())/1000);if(r!==ticS){ticS=r;const v=S.view;b.classList.toggle('vite',r<=5);if(r>0&&r<=5&&v&&v.g&&v.g.ph!=='reveal'&&v.g.ph!=='intro'&&v.jeu!=='blindtest'&&v.g.ph!=="pret"&&v.g.ph!=='etape'&&v.g.ph!=='lecture'&&v.g.ph!=='annonce'){SFX.jouer(r%2?'tic':'tac');if(r===5&&v.g.i%3===1)DUO.presse(v)}}eclipser(b)},100);
