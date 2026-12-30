/* ====== Le mode télé ====== la télé (tv.html) ouvre le salon et montre le spectacle, chaque téléphone est une manette.
   Ce fichier sert des deux côtés : v.ecran est vrai sur la télé, v.tele l'est partout dans un salon ouvert sur une télé.
   La télé charge tele/tele.js et tele/tele.css, des copies pour vieux navigateurs faites par outils/tele.mjs. */
const TV=(()=>{
  const L=1280,HT=720;
  /* l'écran peut aussi être un ordinateur : souris visible, et bouton plein écran */
  const PC=!/TV|Tizen|Web0S|WebOS|BRAVIA|AFT[A-Z]/i.test(navigator.userAgent)&&!!document.fullscreenEnabled&&matchMedia('(hover:hover) and (pointer:fine)').matches;
  const manche={choix:'Quatre réponses',eclair:'Vrai ou faux',estime:'Au plus près',ordre:'Dans l’ordre'};
  const attend=v=>{const g=v.g,j=JEUX[v.jeu];return g&&g.ok&&([].concat(j.tous).includes(g.ph)||['question','vote','ecrire'].includes(g.ph))};
  const presents=v=>v.players.filter(p=>p.on&&(JEUX[v.jeu].robots!==false||!p.bot));

  /* ---------- la télé ---------- */
  /* sur la télé, le bilan d'une question nomme ceux qui ont marqué */
  function verdict(t){const v=S.view,g=v.g;if(['quidenous','intrus'].includes(v.jeu)||JEUX[v.jeu].brut||v.jeu==='connais'&&g.rep[g.s]==null)return t;
    const N=v.players.filter(p=>g.gain&&g.gain[p.id]>0&&p.id!==g.s).map(p=>esc(p.name)),n=presents(v).filter(p=>p.id!==g.s).length;
    if(!N.length)return v.jeu==='connais'?'Personne n’a trouvé. Quel mystère !':'Personne n’a trouvé.';
    if(N.length>1&&N.length===n)return 'Tout le monde marque !';
    return N.length>3?`${N.length} joueurs sur ${n} marquent.`:`${N.length>1?N.slice(0,-1).join(', ')+' et ':''}${N[N.length-1]} ${N.length>1?'marquent':'marque'} !`}
  const compte=v=>{if(!attend(v))return '';const n=v.g.ok.length,t=presents(v).length;return `<p class="compte" id="compte"><strong>${n}/${t}</strong> ${v.g.ph==='controle'?'d’accord avec le reste':n===t?'Tout le monde a répondu !':n?(n>1?'réponses':'réponse')+' sur vos téléphones':'Répondez sur vos téléphones'}</p>`};
  /* une réponse arrive : on ne touche qu'aux joueurs et au compteur, l'écran continue de vivre */
  let nOk=0;
  function maj(v){const c=$('#compte');if(!c||!attend(v)||S.status||v.g.ph==='controle')return false;const g=v.g,s=v.players.map(p=>p.id+p.on+(g.ok.includes(p.id)?1:0)).join();
    if(s!==U.tvs){U.tvs=s;const p=$('#pup');if(p)p.outerHTML=JEUX[v.jeu].gens?JEUX[v.jeu].gens(v,{ok:g.ok}):pupitres(v,{ok:g.ok,actif:g.s});c.outerHTML=compte(v);if(g.ok.length>nOk)SFX.jouer('valide')}
    nOk=g.ok.length;return true}
  /* le contenu doit toujours tenir dans l'écran : personne ne peut faire défiler une télé */
  function ajuster(){const z=$('.jeuz');nOk=S.view&&S.view.g&&S.view.g.ok?S.view.g.ok.length:0;if(!z)return;z.style.zoom='';const max=HT-z.offsetTop;
    for(let k=1;k>.5&&(z.scrollHeight*k>max+2||z.scrollWidth>z.clientWidth+2);)z.style.zoom=k-=.06;
    /* un vieux navigateur n'étire pas les rangées de réponses : on lui donne leur hauteur */
    const r=$('.reps,.vf,.defs');if(r){const n=Math.ceil(r.children.length/(r.closest('.mur')?1:2)),h=Math.floor(r.clientHeight/n);if(h>r.children[0].offsetHeight+4)r.style.gridAutoRows=h+'px'}}
  const lienJoindre=v=>new URL(lien('./',{rejoindre:v.code}),location.href).href;
  function qr(t){const q=qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x} ${y}h1v1h-1z`;
    return `<svg class="qr" viewBox="-3 -3 ${n+6} ${n+6}" shape-rendering="crispEdges" role="img" aria-label="QR code pour rejoindre"><path fill="#fff" d="M-3-3h${n+6}v${n+6}h-${n+6}z"/><path fill="#1c1b22" d="${d}"/></svg>`}
  function salonTele(v){const j=JEUX[v.jeu],c=v.chef&&jp(v.chef),ids=ORDRE,n=presents(v).length,manque=Math.max(0,j.min-n);
    return `<div class="tvs"><section class="tvq"><h1>Prends ton téléphone</h1>${qr(lienJoindre(v))}<p>Vise ce carré avec l’appareil photo, ou tape le code sur <b>${esc(location.host+new URL('./',location.href).pathname.replace(/\/$/,''))}</b></p><strong>${esc(v.code)}</strong></section>
    <section class="tvp"><div class="tvm">${ids.map(k=>`<div class="mini ${k===v.jeu?'on':''}" data-v="${k}">${affiche(k)}</div>`).join('')}</div>
     <div class="tvj"><h2>${j.n}</h2><p>${!c?'Le premier arrivé commande la soirée.':manque?`Il manque ${pl(manque,'joueur')} pour ce jeu.`:`${esc(c.name)} choisit le jeu et lance la partie.`}</p></div>
     <div class="tvt">${v.players.length?`<ul style="--w:${Math.min(210,Math.round(800/v.players.length))}px">${v.players.map(p=>`<li class="${(U.vus=U.vus||{})[p.id]?'':(U.vus[p.id]=1,'nouveau')}">${buste(p,`<b>${esc(p.name)}</b><span>${p.score||(p.id===v.chef?'chef':p.on?'prêt':'parti')}</span>`,p.on?'':'off')}</li>`).join('')}</ul>`:duo()}</div></section></div>`}
  const rond=(a,on,l,i)=>`<button class="pastille ico ${on?'':'coupe'}" data-a="${a}" aria-pressed="${on}" aria-label="${l}">${i}</button>`;
  const barre=v=>`<header class="haut"><span class="vide"></span>${v&&v.g?`<span class="pastille codeh">${esc(v.code)}</span>`:''}${PC&&!(v&&v.g)?rond('plein',true,'Plein écran','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>'):''}${v&&!v.g?rond('voix',SFX.voix,'Voix de Midi et Minuit','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h18v12H11l-5 5v-5H3z"/></svg>')+rond('sfx',SFX.on,'Bruitages',ICO.voice)+rond('music',MUSIC.on,'Musique',ICO.music):''}</header>`;
  function accueilTele(){const s=ld(GARDE);
    return `<main class="tva"><i class="soleil"></i><i class="lune"></i>${duo()}<div class="tvh"><h1 class="logo">${['La','grande','soirée'].map(m=>`<span>${m}</span>`).join('')}</h1><p>${PC?'Cet écran':'La télé'} montre le jeu, vos téléphones servent de manettes.</p>
     <button class="btn b2 grand" data-a="tvouvre">Commencer la soirée</button>${s&&s.code&&s.players.length?`<button class="btn" data-a="tvreprend">Reprendre le salon ${esc(s.code)}</button>`:''}<small>${PC?'Clique ici, ou appuie sur Entrée.':'Appuie sur OK avec la télécommande.'}</small></div></main>`}

  /* une estimation : la télé ne montre que l'échelle, chacun règle sa réponse sur son téléphone */
  const echelle=(g,f)=>`<p class="reponse tvest">? <small>${g.u}</small></p><div class="regle"><b>${f(g.min)}</b><b>${f(g.max)}</b></div>`;

  /* ---------- la manette ---------- */
  const rang=(v,t)=>1+v.players.filter(p=>t(p)>t(jp(v.moi))).length,ieme=n=>n===1?'1<sup>er</sup>':n+'<sup>e</sup>';
  const ecranM=(cl,h,suite='')=>`<div class="man ${cl}">${chrono(S.view)}<div class="manc">${h}</div>${suite?`<div class="mans">${suite}</div>`:''}</div>`;
  const GAGNE={quiz:'Bonne réponse !',blindtest:'Bien entendu !',connais:'Rien ne t’échappe !',quidenous:'Tu as voté comme les autres !',menteurs:'Bien joué !',croquis:'Bien vu !',intrus:'Bien joué !'};
  function resultat(v){const g=v.g,n=g.gain&&g.gain[v.moi]||0,p=jp(v.moi),r=rang(v,q=>q.partie),j=JEUX[v.jeu],rien=g.ma==null&&['quiz','blindtest','quidenous'].includes(v.jeu);
    const mot=j.bravo?j.bravo(v,n):v.jeu==='connais'&&g.s===v.moi?(n?'On te connaît bien !':'Tu restes un mystère.'):v.jeu==='croquis'&&g.s===v.moi?(n?'Quel coup de crayon !':'Personne n’a trouvé.'):v.jeu==='intrus'&&g.x===v.moi?(n?'L’intrus, c’était toi !':'Démasqué !'):n?GAGNE[v.jeu]:rien?'Trop tard !':'Pas cette fois.';
    return ecranM(`res ${n>0?'oui':'non'}`,`${buste(p,`<b>${esc(p.name)}</b><span>${p.partie}</span>`,n>0?'gagne':'perdu')}<div>${n?`<strong>${signe(n)}</strong>`:''}<h1>${mot}</h1><p>${g.eq&&g.moi>=0?`Ton équipe a ${pl(g.tot[g.moi],'point')}`:v.players.length>1?`Tu es ${ieme(r)} avec ${p.partie} points`:`${p.partie} points`}</p></div>`,hote('next',g.i<g.n||g.encore?'Continuer':'Voir les résultats'))}
  function attente(v,titre,texte,suite){return ecranM('att',`<svg class="ecr" viewBox="0 0 300 200" aria-hidden="true"><path fill="#1c1b22" d="M10 8H290V168H170V184H214V196H86V184H130V168H10Z"/></svg><h1>${titre}</h1><p>${texte}</p>`,suite)}
  function manette(v){const g=v.g,j=JEUX[v.jeu],p=jp(v.moi),c=v.chef?esc(jp(v.chef).name):'';
    if(!g)return v.host?vSalon():ecranM('pretm',`${buste(p,`<b>${esc(p.name)}</b><span>${p.score||'prêt'}</span>`)}<div><h1>Tu es dans la partie</h1><p>Regarde la télé. ${c?c+' choisit le jeu.':''}</p></div>`,'<button class="btn b2" data-a="perso">Changer ma tête</button>');
    if(g.ph==='intro')return attente(v,j.n,'Regarde la télé, ça commence.',hote('next','C’est parti'));
    if(g.ph==='annonce'&&j.titreAnnonce)return attente(v,j.titreAnnonce(g),j.regleAnnonce(g),hote('next','On y va'));
    if(g.ph==='annonce')return attente(v,g.dbl?'Dernière question':manche[g.t],g.dbl?'Les points sont doublés.':'Prépare tes doigts.',hote('next','On y va'));
    if(g.ph==='prepa'||g.ph==='pret')return attente(v,'Tends l’oreille','La musique sort de la télé.');
    if(v.jeu==='loupgarou')return j.render(v);
    if(g.ph==='fin'){if(g.erreur)return attente(v,'La musique ne répond pas','La télé n’arrive pas à charger les extraits.',hote('again','Réessayer')+hote('lobby','Autre jeu','btn b2'));
      const t=g.scores,eq=g.gagne!=null,r=!eq?rang(v,q=>t[q.id]):g.gagne<0||g.gagne===g.moi?1:2;return ecranM(`res ${r===1&&t[v.moi]?'oui':'fin'}`,`${buste(p,`<b>${esc(p.name)}</b><span>${t[v.moi]}</span>`,r===1&&t[v.moi]?'gagne':'')}<div>${v.players.length>1?`<strong>${ieme(r)}</strong>`:''}<h1>${eq?g.titre:v.players.length>1&&r===1&&t[v.moi]?'Tu gagnes la partie !':'C’est fini !'}</h1><p>${t[v.moi]} points${v.host?'':`. ${c||'Le chef'} choisit la suite.`}</p></div>`,hote('again','Rejouer')+hote('lobby','Autre jeu','btn b2'))}
    if(g.ph==='reveal')return resultat(v);
    /* la réponse est partie : on relève la tête vers la télé */
    if(v.jeu==='quiz'&&g.ma!=null){const x=g.t==='choix'?g.r[g.ma]:g.t==='eclair'?['Vrai','Faux'][g.ma]:g.t==='estime'?`${g.ma.toLocaleString('fr-FR')} ${g.u}`:g.ma.map(i=>g.r[i]).join(', puis ');return envoye(v,x,g.t==='choix'?g.ma:-1)}
    if(v.jeu==='blindtest'&&g.mode==='choix'&&g.ma)return envoye(v,g.choix[g.ma.v][0],g.ma.v);
    if(v.jeu==='menteurs'&&g.ma!=null)return envoye(v,g.ph==='ecrire'?g.ma:g.C[g.ma].d,-1);
    if(v.jeu==='croquis'&&g.trouve)return envoye(v,g.mot,-1,'Trouvé !');
    if(v.jeu==='intrus'&&!g.J.includes(v.moi)||v.jeu==='intrus'&&g.ph==='sauve'&&g.x!==v.moi)return attente(v,'Regarde la télé',g.ph==='sauve'?'L’intrus tente de deviner votre mot.':'Tu joueras à la prochaine manche.');
    if(v.jeu==='intrus'&&g.ph==='indice'&&g.s!==v.moi)return ecranM('mots',`<p>Ton mot secret</p><h1>${esc(g.mot)}</h1><p>${esc(jp(g.s).name)} donne un indice. Écoute bien, ton tour vient.</p>`);
    const m=j.main&&j.main(v,{attente,envoye});if(m)return m;
    return j.render(v)}
  const envoye=(v,x,i,t='C’est envoyé')=>ecranM(`env ${i>=0?'r'+i:''}`,`${i>=0?SIGNES[i%4]:''}<p>${t}</p><h1 class="${String(x).length>40?'long':''}">${esc(x)}</h1><p>Regarde la télé.</p>`);

  /* ---------- la télécommande de la télé ---------- */
  let sortie=0;
  function mettreAEchelle(){const k=Math.min(innerWidth/L,innerHeight/HT),b=document.body.style;b.transform=`scale(${k})`;b.left=(innerWidth-L*k)/2+'px';b.top=(innerHeight-HT*k)/2+'px'}
  function touches(e){const k=e.key||'',c=e.keyCode,v=S.view,B=[...document.querySelectorAll('button[data-a]')].filter(b=>!b.disabled&&b.offsetWidth),i=B.indexOf(document.activeElement);
    const sens=k==='ArrowRight'||k==='ArrowDown'||c===39||c===40?1:k==='ArrowLeft'||k==='ArrowUp'||c===37||c===38?-1:0;
    if(sens&&B.length){e.preventDefault();B[i<0?(sens>0?0:B.length-1):(i+sens+B.length)%B.length].focus()}
    else if(k==='Enter'||c===13){e.preventDefault();if(e.repeat)return;if(i>=0)return B[i].click();if(!v)return B[0]&&B[0].click();if(!v.g){if(v.chef)envoyer({t:'start'})}else if(['intro','annonce','reveal'].includes(v.g.ph))envoyer({t:'next'});else if(B[0])B[0].click()}}
  function demarrer(){mettreAEchelle();addEventListener('resize',mettreAEchelle);document.addEventListener('keydown',touches);
    /* sans mouvement, la souris s'efface de l'écran */
    let repos;const bouge=()=>{document.documentElement.classList.remove('immobile');clearTimeout(repos);repos=setTimeout(()=>document.documentElement.classList.add('immobile'),2500)};addEventListener('mousemove',bouge);bouge();
    /* la touche Retour fermerait la soirée : il faut appuyer deux fois */
    history.pushState({},'');addEventListener('popstate',()=>{if(!S.view||Date.now()-sortie<4000)return history.back();sortie=Date.now();history.pushState({},'');notify('Appuie encore sur Retour pour quitter',true,true)});
    render();const b=$('.tvh .btn');if(b)b.focus()}
  const allume=f=>()=>{f();MUSIC.lancer()};
  Object.assign(ACTIONS,{tvouvre:allume(ouvrirTele),tvreprend:allume(reprendreSalon),plein(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>notify('Appuie sur F11 pour le plein écran',true,true))}});

  return{verdict,echelle,compte,maj,ajuster,barre,accueil:accueilTele,demarrer,
    vue:v=>v.ecran?(!v.g?salonTele(v):v.g.ph==='intro'?generique(v):JEUX[v.jeu].render(v)):manette(v)};
})();
