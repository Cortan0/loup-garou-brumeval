/* ====== Les parties publiques ====== jouer en ligne avec des inconnus, sans compte et sans serveur à nous.
   - L'annonce d'une partie passe par les relais publics : le code du salon, le jeu et le nombre de joueurs, rien d'autre.
     N'importe qui peut écrire sur ces relais, donc tout ce qui en vient est vérifié ici.
   - Le code d'une partie publique fait 6 caractères, celui d'un salon privé 4. C'est ce code, et pas la parole de l'hôte,
     qui met en place les protections : pseudo tiré au sort, ni photo ni surnom ni prénom, et passage par le relais seulement,
     car une connexion directe montrerait à chacun l'adresse internet des autres.
   - Un salon privé n'est jamais annoncé, et ne peut pas devenir public.
   Un jeu s'y inscrit avec inconnus:true dans JEUX, seulement si les joueurs ne peuvent s'y envoyer ni texte, ni dessin, ni voix.
   Facultatifs : inconnusMax (sinon max, sinon 8) et optsInconnus, des options imposées. */
const PUB=(()=>{
  const NOMS='Renard Hibou Loutre Castor Panda Lynx Colibri Koala Cigogne Tortue Pélican Zèbre Gazelle Faucon Otarie Écureuil Mésange Marmotte Girafe Dauphin Moineau Puma Lama Toucan'.split(' '),
    QUAL='agile rapide timide farouche célèbre modeste magique intrépide sauvage nocturne aimable habile fidèle robuste honnête optimiste moderne classique énergique sensible drôle sage calme jeune'.split(' '),
    VALIDES=new Set(NOMS.flatMap(n=>QUAL.map(q=>n+' '+q)));
  const SUJET='publics/1/',BAT=4000,OUBLI=13000,AVANT=30000,SUITE=25000;
  const est=c=>/^[A-Z0-9]{6}$/.test(c||''),jeux=()=>ORDRE.filter(k=>JEUX[k]&&JEUX[k].inconnus),
    max=k=>Math.min(JEUX[k].inconnusMax||JEUX[k].max||8,10),min=k=>Math.max(2,JEUX[k].min),
    pseudo=(pris=[])=>{let n;do n=rnd(NOMS)+' '+rnd(QUAL);while(pris.includes(n));return n};

  /* ---------- qui je suis dans cette partie ---------- un identifiant neuf à chaque partie, sans lien avec le vrai profil.
     cle ne part que vers l'hôte : elle prouve que c'est bien moi qui reviens après une coupure. */
  let ici=null;
  const moi=code=>{if(code&&(!ici||ici.code!==code)){ici=ld('pub-moi');if(!ici||ici.code!==code){ici={code,id:rid(10),name:pseudo(),cle:rid(20)};sv('pub-moi',ici)}}return ici};
  const nommer=n=>{if(!VALIDES.has(n)||!ici)return;ici.name=n;sv('pub-moi',ici);render()};
  /* le personnage dessiné, jamais la photo */
  const tete=()=>{const a=cleanAv(ME.av);if(a.m===11)a.m=0;if(!a.n)a.n=cleanN(hasard());return a};

  /* ---------- le tableau des parties ---------- */
  const L=new Map(),mauvais=new Set();let fils=null,ecoute=false,annonce=null,dernier='';
  function noter(code,o){if(!est(code)||!o||typeof o!=='object')return;const avant=empreinte();
    if(o.fin)L.delete(code);
    else{const j=String(o.j),n=Math.floor(+o.n),m=JEUX[j]&&JEUX[j].inconnus?max(j):0;if(!m||!(n>=1&&n<=m)||!L.has(code)&&L.size>=80)return;L.set(code,{code,j,n,m,e:o.e?1:0,ts:Date.now()})}
    if(avant!==empreinte()&&S.page==='public'&&!S.role)render()}
  const empreinte=()=>[...L.values()].map(x=>[x.code,x.j,x.n,x.e]).join();
  const parties=()=>{for(const[c,x]of L)if(Date.now()-x.ts>OUBLI)L.delete(c);return[...L.values()].filter(x=>!mauvais.has(x.code)).sort((a,b)=>b.n-a.n||(a.code<b.code?-1:1))};
  /* une partie qui n'a pas commencé, et où il reste de la place */
  const ouvertes=j=>parties().filter(x=>!x.e&&x.n<x.m&&(!j||x.j===j));
  function relais(){if(fils)return;fils=[];
    if(LOCAL){const bc=new BroadcastChannel(SUJET);bc.onmessage=e=>{if(ecoute)noter(e.data.c,e.data.o)};fils.push({pret:true,dire:(c,o)=>bc.postMessage({c,o})});return}
    libMqtt().then(ok=>{if(ok)BROKERS.forEach(url=>{let cl;try{cl=mqtt.connect(url,{clientId:'bvp-'+rid(12),clean:true,connectTimeout:6000,reconnectPeriod:4000,keepalive:20})}catch(e){return}
      const f={pret:false,dire:(c,o)=>f.pret&&cl.publish(TOP(SUJET+c),JSON.stringify(o))};fils.push(f);
      cl.on('connect',()=>{f.pret=true;if(annonce)battre();cl.subscribe(TOP(SUJET+'+'));if(S.page==='public'&&!S.role)render()});cl.on('close',()=>{f.pret=false});
      cl.on('message',(t,b)=>{if(!ecoute||b.length>200)return;try{noter(t.split('/').pop(),JSON.parse(CHIF.td.decode(b)))}catch(e){}})})})}
  const battre=()=>{if(annonce&&fils){const o=annonce();if(o)fils.forEach(f=>f.dire(H.code,o))}};
  setInterval(()=>{battre();if(ecoute&&S.page==='public'&&!S.role){const e=parties().length+empreinte();if(e!==dernier){dernier=e;render()}}},BAT);
  const regarder=()=>{ecoute=true;relais()};
  /* je tiens une partie publique : je l'annonce tant qu'elle existe */
  const present=()=>H.players.filter(p=>!isBot(p.id)&&online(p.id));
  function tenir(){regarder();annonce=()=>H&&H.pub?{j:H.jeu,n:Math.min(present().length,max(H.jeu)),e:H.phase==='jeu'?1:0}:null;battre()}
  function fermer(){if(H&&H.pub&&fils)fils.forEach(f=>f.dire(H.code,{fin:1}));annonce=null}

  /* ---------- chercher, ouvrir ---------- */
  let cherche=null;
  function rapide(j){if(cherche||!JEUX[j]||!JEUX[j].inconnus)return;regarder();S.err='';cherche={j,t0:Date.now()};render();
    /* les parties s'annoncent toutes les 4 secondes : on écoute un peu plus longtemps avant d'en ouvrir une */
    const voir=()=>{if(!cherche)return;const x=ouvertes(j)[0];if(x){cherche=null;return aller(x.code)}
      if(Date.now()-cherche.t0>(LOCAL?1500:7000)){cherche=null;return ouvrirSalon(j,false,true)}setTimeout(voir,400)};voir()}
  const annuler=()=>{cherche=null;render()};
  const aller=code=>{if(!est(code))return;cherche=null;S.err='';S.patience=0;rejoindre(code)};
  const echec=code=>{mauvais.add(code);L.delete(code)};

  /* ---------- l'hôte ---------- la partie part toute seule : on ne peut pas demander à un inconnu de se dépêcher */
  function horloge(h){const t=Date.now(),j=h.jeu;
    if(h.phase==='jeu'){if(h.g.ph!=='fin'){h.auto=0;return}
      if(!h.auto){h.auto=t+SUITE;push()}else if(t>=h.auto){h.auto=0;h.phase='lobby';h.g=null;push();battre()}return}
    /* ceux qui sont partis libèrent leur place */
    const n0=h.players.length;h.players=h.players.filter(p=>{if(online(p.id)){delete p.off;return true}p.off=p.off||t;return t-p.off<15000});if(h.players.length!==n0){battre();push()}
    const n=present().length,pret=n>=2&&joueurs(h).length>=min(j),plein=h.players.length>=max(j);
    if(!pret){if(h.auto){h.auto=0;push()}
      /* seul, alors qu'une autre partie du même jeu attend aussi : l'un des deux rejoint l'autre, toujours dans le même sens */
      if(h.players.length===1&&t-h.pub>6000){const x=ouvertes(j).filter(x=>x.code<h.code).sort((a,b)=>a.code<b.code?-1:1)[0];if(x){fermer();H=null;S.role=null;setTimeout(()=>location.replace(lien('./',{rejoindre:x.code})),200)}}
      return}
    if(!h.auto){h.auto=t+AVANT;push()}
    if(plein&&h.auto-t>5000){h.auto=t+5000;push()}
    if(t>=h.auto){h.auto=0;lancer();push();battre()}}
  /* l'arrivée d'un inconnu : rend un message d'erreur, ou rien. m.name et m.av sont remis en ordre au passage. */
  function entrer(m,id){const cle=String(m.cle||'').slice(0,20),p=hj(id);
    if(!/^[a-z0-9]{10}$/.test(id)||cle.length<20)return'Connexion refusée.';
    if((H.bannis||[]).includes(id))return'Tu as été retiré du salon.';
    if(p&&p.cle!==cle)return'Connexion refusée.';
    /* un robot laisse sa place à une vraie personne, tant que la partie n'a pas commencé */
    if(!p&&H.players.length>=max(H.jeu)){const b=H.phase==='lobby'?H.players.findIndex(q=>isBot(q.id)):-1;if(b<0)return'Le salon est complet.';H.players.splice(b,1)}
    m.photo=null;m.title='';const pris=H.players.filter(q=>q.id!==id).map(q=>q.name);
    m.name=p?p.name:VALIDES.has(m.name)&&!pris.includes(m.name)?m.name:pseudo(pris);return''}
  /* un écran trafiqué ne doit pas pouvoir noyer l'hôte */
  const debit=()=>{let t=0,n=0;return()=>{const s=Math.floor(Date.now()/1000);if(s!==t){t=s;n=0}return++n<=30}};

  /* ---------- le joueur ---------- ce qui vient d'un hôte inconnu est relu avant d'être affiché */
  const ERR=['Le salon est complet.','Tu as été retiré du salon.','Connexion refusée.'];
  const erreur=t=>ERR.includes(t)?t:'Cette partie est terminée.';
  const nb=(x,m=1e6)=>Math.max(-m,Math.min(m,Math.round(+x)||0));
  function filtre(v,code){if(!JEUX[v.jeu]||!JEUX[v.jeu].inconnus||!Array.isArray(v.players)||v.players.length>12)return null;
    const P=v.players.filter(p=>p&&/^[a-z0-9-]{4,20}$/.test(p.id)).map(p=>{const bot=isBot(p.id);return{id:p.id,name:(bot?BOTS.includes(p.name):VALIDES.has(p.name))?p.name:'Joueur',av:cleanAv(p.av),title:bot?'robot':'',ph:false,score:nb(p.score),partie:nb(p.partie),on:!!p.on,bot}});
    return Object.assign({},v,{code,players:P,moi:ici.id,pub:true,tele:false,ecran:false,seul:false,attend:v.attend?P.filter(p=>!p.on).map(p=>p.name):null,auto:v.auto==null?null:nb(v.auto,60000)})}

  /* ---------- la page ---------- */
  const compte=()=>{const n=S.autoFin?Math.max(0,Math.ceil((S.autoFin-Date.now())/1000)):0;return `${n} s`};
  setInterval(()=>{const z=$('#auto');if(z){const t=compte();if(z.textContent!==t)z.textContent=t}},250);
  function page(){const O=ouvertes(),n=parties().filter(x=>x.e).length,j=cherche&&JEUX[cherche.j],pret=fils&&fils.some(f=>f.pret);
    if(cherche)return `<main class="publi attend">${duo()}<div><h1>On cherche du monde…</h1><p role="status">${j.n}. Si personne n’attend, on ouvre une partie et les autres te rejoignent.</p><button class="btn" data-a="pubstop">Annuler</button></div></main>`;
    return `<main class="publi"><section class="pubt"><h1>Jouer avec des inconnus</h1><p>Choisis un jeu : on te trouve une partie, ou on en ouvre une.</p>
      <ul><li><b>Personne ne sait qui tu es.</b> Tu reçois un pseudo au hasard. Ni prénom ni photo.</li><li><b>Pas de messages.</b> Seuls les jeux sans texte, sans dessin et sans voix sont ici.</li><li><b>Tu pars quand tu veux.</b> Moins de 15 ans ? Demande d’abord à un adulte.</li></ul>${S.err?`<p class="err" role="alert">${esc(S.err)}</p>`:''}</section>
     <section class="pubp"><h2>Parties ouvertes</h2>${O.length?`<ul class="publ">${O.slice(0,12).map(x=>`<li>${affiche(x.j)}<div><b>${insec(JEUX[x.j].n)}</b><span>${x.n} sur ${x.m} joueurs</span></div><button class="btn" data-a="pubva" data-v="${x.code}" aria-label="Rejoindre ${esc(JEUX[x.j].n)}">Rejoindre</button></li>`).join('')}</ul>`:`<p class="aide">${pret?'Personne n’attend en ce moment. Choisis un jeu ci-dessous : ta partie s’affichera ici chez les autres.':'On regarde qui est là…'}</p>`}${n?`<p class="aide">${pl(n,'partie')} en cours.</p>`:''}</section>
     <section class="pubj"><h2>Partie rapide</h2><div class="jeux">${jeux().map(k=>carte(k,{a:'pubjeu',qui:max(k)===2?'À deux':`De ${min(k)} à ${max(k)} joueurs`})).join('')}</div></section></main>`}
  /* l'attente, dans le salon */
  const entete=v=>{const m=max(v.jeu),n=v.players.filter(p=>p.on).length;
    return `<h1>Partie ouverte</h1><p>${v.auto!=null?`${v.host?'Elle':'La partie'} commence toute seule dans <b id="auto">${compte()}</b>.`:n<2?'On attend d’autres joueurs. Elle est visible par tout le monde.':`Il faut ${min(v.jeu)} joueurs pour commencer.`} ${n} sur ${m}.</p><div class="inv"><button class="btn" data-a="inviter">${S.copie?'Lien copié !':'Inviter un ami ici'}</button></div>`};
  return{est,moi,nommer,tete,max,min,jeux,regarder,tenir,fermer,rapide,annuler,aller,echec,horloge,entrer,debit,erreur,filtre,page,entete,compte,pseudo,parties,VALIDES}
})();
Object.assign(ACTIONS,{
  public:()=>{S.page='public';S.err='';PUB.regarder();render()},
  pubjeu:k=>PUB.rapide(k),pubva:c=>PUB.aller(c),pubstop:()=>PUB.annuler()});
