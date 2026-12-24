/* ====== La nuit de Brumeval : ce qu'on voit et ce qu'on entend ======
   Le village (#brume) est une image 3D posée derrière la page ; entre le soir et la nuit, un petit film la remplace.
   Pendant une étape, maj() ne retouche que ce qui a changé : rien ne clignote et on peut écrire tranquillement. */
const BRUME=(()=>{
  const V='?v=31',img=(n,cl='',alt='')=>`<img class="${cl}" src="brumeval/${n}.webp${V}" alt="${alt}">`;
  const E=id=>S.view.g.J.find(p=>p.id===id),nom=id=>esc(jp(id).name),et=L=>AMB.et(L.map(nom)),toi=id=>id===S.view.moi;
  const carteRole=(r,cl='')=>`<figure class="lgc c-${LG_ROLES[r].camp} ${cl}">${img(r,'',LG_ROLES[r].n)}<figcaption>${LG_ROLES[r].n}</figcaption></figure>`;
  const pastille=r=>`<i class="lgp c-${LG_ROLES[r].camp}">${img(r)}</i>`;
  const bouton=(a,l,o={})=>`<button class="btn ${o.cl||''}" data-a="lg" data-v="${a}" ${o.non?'disabled':''}>${l}</button>`;

  /* ---------- le village derrière la page ---------- */
  let heure='',film=null,prologue=false,cine=null;const FILMS={};
  function precharger(){if(FILMS.fait)return;FILMS.fait=1;for(const n of ['lieu-jour','lieu-soir','lieu-nuit']){new Image().src='brumeval/'+n+'.webp'+V}}
  /* les deux cinématiques de fin : l'écran attend, puis se pose sur leur dernière image */
  const CINE={loups:'nuit',village:'jour'};
  function prevoir(){if(FILMS.cine||calme())return;FILMS.cine={};for(const n in CINE){new Image().src=`brumeval/fin-${n}.webp${V}`;fetch(`brumeval/fin-${n}.mp4${V}`).then(r=>r.ok?r.blob():null).then(b=>{if(b)FILMS.cine[n]=URL.createObjectURL(b)}).catch(()=>{})}}
  function cinema(z,n){
    const R=document.documentElement,x=film=document.createElement('video'),c=cine={n,suite:[]};R.dataset.cine=n;
    x.muted=true;x.playsInline=true;x.setAttribute('playsinline','');x.preload='auto';x.src=FILMS.cine&&FILMS.cine[n]||`brumeval/fin-${n}.mp4${V}`;
    const p=document.createElement('button');p.className='lgpasser';p.textContent='Passer';document.body.appendChild(p);
    c.fini=tot=>{if(cine!==c)return;cine=null;if(film===x)film=null;clearTimeout(c.garde);p.remove();delete R.dataset.cine;x.classList.add('fini');setTimeout(()=>x.remove(),700);if(tot!=='parti')c.suite.forEach(f=>f(tot))};
    c.garde=setTimeout(()=>c.fini(true),4000);p.addEventListener('click',()=>c.fini(true));
    x.addEventListener('playing',()=>{x.classList.add('va');clearTimeout(c.garde);c.garde=setTimeout(()=>c.fini(true),14000)});x.addEventListener('ended',()=>c.fini(false));x.addEventListener('error',()=>c.fini(true));
    z.insertBefore(x,z.lastChild);const q=x.play();if(q)q.catch(()=>c.fini(true))}
  /* ce qui attend la fin du film : les confettis, les voix */
  const apresFilm=f=>cine?cine.suite.push(f):f(false);
  function decor(v){
    const g=v&&v.g,ici=g&&v.jeu==='loupgarou'&&g.ph!=='intro';let z=$('#brume');
    if(cine&&!(ici&&g.ph==='fin'))cine.fini('parti');
    if(!ici){const avant=v&&v.jeu==='loupgarou'&&g;if(z){z.remove();heure='';film=null}/* l’inquiétude commence dès la présentation du jeu */if(avant){precharger();MUSIC.setMode('prologue')}else if(z||prologue)MUSIC.setMode('accueil');prologue=!!avant;return}prologue=true;
    if(!z){z=document.createElement('div');z.id='brume';z.setAttribute('aria-hidden','true');z.innerHTML=['jour','soir','nuit'].map(h=>img('lieu-'+h,'h-'+h)).join('')+'<b></b>';document.body.insertBefore(z,document.body.firstChild)}
    const h=['conte','role','nuit','sorciere'].includes(g.ph)?'nuit':g.ph==='fin'?(['village','amoureux'].includes(g.w)?'jour':'nuit'):['vote','verdict','chasseur','tir','succession'].includes(g.ph)?'soir':'jour';
    if(ici&&g.ph==='vote')prevoir();
    const fin=g.ph==='fin'&&CINE[g.w]?g.w:'';z.className='ph-'+g.ph+(fin?' f-'+fin:'');const cle=h+fin;if(cle===heure)return;const avant=heure;heure=cle;z.dataset.h=h;
    if(fin){if(!z.querySelector('.h-f'+fin))z.insertBefore(Object.assign(new Image(),{className:'h-f'+fin,alt:'',src:`brumeval/fin-${fin}.webp${V}`}),z.lastChild);if(film){film.remove();film=null}if(avant&&!calme())cinema(z,fin);return}
    const f=g.ph==='conte'?'intro':avant&&avant!=='nuit'&&h==='nuit'?'soir':avant==='nuit'&&g.ph==='aube'?'aube':'';
    if(film){film.remove();film=null}
    if(!f||calme())return;
    const x=film=document.createElement('video');x.muted=true;x.playsInline=true;x.setAttribute('playsinline','');x.preload='auto';x.src='brumeval/'+f+'.mp4'+V;
    const fini=()=>{if(film===x)film=null;x.classList.add('fini');setTimeout(()=>x.remove(),700)};
    /* le film du soir part de l'heure qu'il est */
    if(f==='soir'&&avant==='soir')x.addEventListener('loadedmetadata',()=>{x.currentTime=1.4});
    x.addEventListener('playing',()=>x.classList.add('va'));x.addEventListener('ended',fini);x.addEventListener('error',fini);
    z.insertBefore(x,z.lastChild);const p=x.play();if(p)p.catch(fini)}

  /* ---------- les voix, les sons, la musique ---------- */
  /* le son des cinématiques, calé sur les images : [son, volume, seconde] */
  const BANDE={loups:[['glas',.6,.3],['nuit',.5,2.4],['loups',1,5.3]],village:[['feu',.45,0],['glas',.4,1.5],['aube',.8,3.7],['victoire',.7,5.9]]};
  function bandeSon(v,g){const n=cine.n,[L]=raconter(v);MUSIC.hold(false);if(n==='loups')MUSIC.setMode('loups');else DUO.plusTard(()=>MUSIC.setMode('victoire'),3300);
    BANDE[n].forEach(([s,f,t])=>DUO.plusTard(()=>SFX.village(s,f),t*1000));
    cine.suite.push(tot=>{if(tot)DUO.silence();MUSIC.setMode(n==='loups'?'loups':'victoire');DUO.plusTard(()=>DUO.dire(L),500)})}
  function ecran(v,g){
    if(cine)return bandeSon(v,g);
    MUSIC.hold(false);MUSIC.setMode(g.ph==='fin'?(['loups','loupblanc','personne'].includes(g.w)?'loups':'victoire'):['conte','role'].includes(g.ph)?'prologue':['nuit','sorciere'].includes(g.ph)?'nuit':['vote','capitaine','chasseur','succession'].includes(g.ph)?'vote':'jour');
    const [L,son,t]=raconter(v)||[[]];if(son)SFX.village(son,son==='tir'?.95:.7);if(g.ph==='aube'&&g.ours)SFX.village('ours',.8,3.2);
    DUO.plusTard(()=>DUO.dire(L),t||200)}
  function vibrer(v,g){const moi=g.moi;if(!moi||!navigator.vibrate)return;
    const m=g.ph==='role'||moi.v&&(['nuit','vote','capitaine'].includes(g.ph)||g.ph==='sorciere'&&g.pot)||g.ch===v.moi||g.infecte===2&&g.ph==='aube';if(m)try{navigator.vibrate([90,60,90])}catch(e){}}

  /* ---------- les villageois ---------- */
  const enVie=(g,p)=>p.v||(g.morts||[]).some(m=>m.id===p.id)||g.ph==='tir'&&g.tir.h===p.id;
  const choix=(v,g)=>{const m=g.moi;if(!m||v.ecran)return null;const V=g.J.filter(p=>p.v),A=V.filter(p=>p.id!==v.moi);
    if(g.ph==='nuit'&&m.v){const loup=LG_ROLES[m.r].camp!=='village';
      if(loup)return g.calme?[]:V.filter(p=>!LG_ROLES[p.r]||p.su||LG_ROLES[p.r].camp==='village');
      if(g.fait||g.espion)return[];
      if(m.r==='garde')return V.filter(p=>p.id!==g.ex);return m.r==='voyante'||!['cupidon','renard','corbeau'].includes(m.r)||m.r==='cupidon'&&g.nuit>1?A:V}
    if(g.ph==='sorciere'&&g.pot)return g.pot.mort?A:[];
    if(g.ph==='debat'&&m.v)return A;
    if(g.ph==='vote'&&m.v&&g.idiot!==v.moi)return A.filter(p=>!g.duel||g.duel.includes(p.id));
    if(g.ph==='capitaine'&&m.v)return V;
    if(['chasseur','succession'].includes(g.ph)&&g.ch===v.moi)return V;return null};
  function personne(v,g,p,L){
    const viv=enVie(g,p),j=jp(p.id),c=[],moi=p.id===v.moi,sel=[].concat(U.sel||[]).includes(p.id);
    const montre=p.r&&!(moi&&!g.tout)&&!(viv&&!p.v&&['verdict','tir'].includes(g.ph));
    if(!viv)c.push('mort');if(moi)c.push('moi');if(sel)c.push('sel');if(L&&!L.some(x=>x.id===p.id))c.push('non');if(j.on===false)c.push('off');if(g.meute&&LG_ROLES[p.r]&&LG_ROLES[p.r].camp!=='village')c.push('loup');
    if(g.duel&&g.duel.includes(p.id))c.push('accuse');
    let m='';const petites=(ids,cl)=>ids.length?`<span class="lgq ${cl}">${ids.slice(0,7).map(x=>pav(jp(x),30)).join('')}${ids.length>7?`<b>+${ids.length-7}</b>`:''}</span>`:'';
    if(p.id===g.cap)m+='<i class="lgb cap" title="Capitaine">★</i>';if(p.id===g.am||g.couple&&g.couple.includes(p.id))m+='<i class="lgb coeur">♥</i>';if(p.id===g.lettre)m+=`<i class="lgb lettre">+2</i>`;
    if(g.ok&&g.ok.includes(p.id)&&g.ph!=='role')m+='<i class="lgb ok">✓</i>';
    if(montre)m+=pastille(p.r);
    if(g.meute&&g.ph==='nuit')m+=petites(Object.keys(g.meute).filter(k=>g.meute[k]===p.id),'griffe');
    if(g.espion&&g.vises.includes(p.id))m+='<span class="lgq griffe"><b>visé</b></span>';
    if(g.ph==='sorciere'&&g.vic===p.id)m+='<span class="lgq griffe"><b>attaqué</b></span>';
    if(g.ph==='debat'){m+=petites(Object.keys(g.doigts).filter(k=>g.doigts[k]===p.id),'doigt')}
    if(g.ph==='verdict'){const q=Object.keys(g.voix||{}),n=g.compte[p.id];
      if(n)m+=`<span class="lgq voix">${g.voix?q.map((k,i)=>g.voix[k]===p.id?`<span style="animation-delay:${.9+i*.42}s">${pav(jp(k),34)}</span>`:'').join(''):''}<b style="animation-delay:${(LG_VERDICT(g)-700)/1000}s">${n}</b></span>`}
    const d=g.ph==='debat'&&g.dits[p.id];
    const corps=viv?buste(j,`<b>${esc(j.name)}</b>${j.title&&!v.ecran?`<span>${esc(j.title)}</span>`:''}`):`<div class="lgt">${img('tombe')}<b>${esc(j.name)}</b></div>`;
    return{id:p.id,cl:'lgj '+c.join(' '),non:!(L&&L.some(x=>x.id===p.id)),h:`${corps}${m}`,bulle:d?`<q data-k="${d.k}">${esc(insec(d.x))}</q>`:'',lab:esc(j.name)+(viv?'':', éliminé')}}
  const gens=(v,g)=>{const L=choix(v,g);return g.J.map(p=>personne(v,g,p,L))};
  /* combien de rangées pour que les figurines soient les plus grandes possible, selon la place qu'il reste */
  const grille=(n,avec)=>{const t=window.TELE,L=t?1180:avec?880:1240,H=t?(n>9?330:300):400,k=t?1.12:1.3;let co=n,ra=1,m=0;
    for(let r=1;r<4;r++){const c=Math.ceil(n/r),w=Math.min(L/c,H/r/k,t?220:200);if(w>m*1.04){m=w;co=c;ra=r}}
    return `--n:${n};--co:${co};--ra:${ra};--mc:${n<5?2:n<10?3:4}${t?`;--w:${Math.floor(m)}px`:''}`};
  const foule=(v,g,avec)=>`<div id="lgg" class="lgg" style="${grille(g.J.length,avec)}">${gens(v,g).map(p=>`<button id="j-${esc(p.id)}" data-a="lgs" data-v="${esc(p.id)}" class="${p.cl}" ${p.non?'tabindex="-1" aria-disabled="true"':''} aria-label="${p.lab}"><span class="lgx">${p.h}</span><span class="lgd">${p.bulle}</span></button>`).join('')}</div>`;

  /* ---------- le titre et la consigne ---------- */
  const NUITS=['','Première nuit','Deuxième nuit','Troisième nuit','Quatrième nuit','Cinquième nuit','Sixième nuit','Septième nuit','Huitième nuit'],JOURS=['','Premier jour','Deuxième jour','Troisième jour','Quatrième jour','Cinquième jour','Sixième jour','Septième jour','Huitième jour'];
  const nuitN=n=>NUITS[n]||n+'e nuit',jourN=n=>JOURS[n]||n+'e jour';
  const FIN={village:['Le village a gagné','Plus un loup ne rôde à Brumeval.'],loups:['Les loups ont gagné','Brumeval s’éteint dans un dernier hurlement.'],loupblanc:['Le Loup blanc a gagné','Il a trahi les siens et règne seul.'],amoureux:['Les amoureux ont gagné','Seuls au monde, main dans la main.'],personne:['Personne n’a gagné','Il ne reste que la brume.']};
  function titre(v,g){
    const m=g.moi,viv=m&&m.v;
    switch(g.ph){
      case 'nuit':{const t=nuitN(g.nuit);if(v.ecran||!m)return[t,'Chacun joue en secret sur son écran.'];if(!viv)return[t,'Tu observes depuis l’au-delà.'];
        const r=m.r;if(LG_ROLES[r].camp!=='village')return[t,g.calme?'La meute fait connaissance. Pas d’attaque cette nuit.':g.pris?`${nom(g.pris)} vous espionne : c’est la Petite fille !`:'Choisis la victime de la meute.'];
        if(g.fait)return[t,'C’est fait. La nuit suit son cours.'];
        if(r==='cupidon'&&g.nuit===1)return[t,'Choisis les deux amoureux. Tu peux en être.'];
        if(r==='petitefille')return[t,g.espion?'Tu entends la meute…':'Espionner, ou dormir ?'];
        return[t,{voyante:'De qui veux-tu voir la carte ?',garde:'Devant quelle porte veilles-tu ?',corbeau:'À qui envoies-tu ta lettre ?',renard:g.sansFlair?'Ton flair est perdu. Qui soupçonnes-tu ?':'Qui veux-tu flairer, avec ses deux voisins ?'}[r]||'Tu dors mal. Qui soupçonnes-tu ?']}
      case 'sorciere':return[nuitN(g.nuit),g.pot?(g.vic?(toi(g.vic)?'Les loups t’attaquent, toi.':`Les loups attaquent ${nom(g.vic)}.`):'Les loups n’ont attaqué personne.'):'La Sorcière penche la tête sur ses potions.'];
      case 'capitaine':return['Le capitaine','Sa voix compte double. Qui doit mener le village ?'];
      case 'debat':return[jourN(g.nuit),v.ecran?'Accusez, défendez-vous.':!viv?'Les morts se taisent.':'Touche un joueur pour le montrer du doigt.'];
      case 'vote':return[g.duel?'Égalité':'Le vote',g.duel?`Entre ${et(g.duel)}, il faut choisir.`:v.ecran?'Qui le village condamne-t-il ?':!viv?'Les morts ne votent pas.':g.idiot===v.moi?'L’Idiot du village ne vote plus.':'Qui le village doit-il condamner ?'];
      case 'verdict':return['Le verdict',g.voix?'':'Bulletins secrets : seules les voix comptent.'];
      case 'chasseur':return['Un dernier tir',g.ch===v.moi?'Tu tombes, mais ton fusil est chargé. Qui emportes-tu ?':`${nom(g.ch)} était le Chasseur, et vise quelqu’un…`];
      case 'succession':return['La succession',g.ch===v.moi?'Tu étais capitaine. À qui laisses-tu la lanterne ?':`${nom(g.ch)} choisit le prochain capitaine.`];
      case 'role':return['Votre carte','Regardez-la sur votre écran, sans la montrer.'];
    }return['','']}
  const tete1=(v,g)=>{const [t,s]=titre(v,g);return `<h1>${t}</h1><p>${insec(s)}</p>`};

  /* ---------- la barre d'action, en bas ---------- */
  const qsel=()=>typeof U.sel==='string'?U.sel:null;
  function pied(v,g){
    const m=g.moi;if(v.ecran){const n=g.ph==='debat'?g.nPret:0;return g.ok&&g.ph!=='role'?`<p class="lgn"><strong>${g.ok.length}/${g.n||g.J.filter(p=>p.v).length}</strong> ont voté</p>`:n?`<p class="lgn"><strong>${n}</strong> ${n>1?'joueurs prêts':'joueur prêt'} à voter</p>`:''}
    const s=qsel(),nm=s?nom(s):'',B=[];let note='';
    const suite=(l)=>v.host?bouton('next',l,{cl:'b3'}):'';
    if(m&&m.v)switch(g.ph){
      case 'nuit':{const r=m.r;
        if(LG_ROLES[r].camp!=='village'){
          if(g.calme)B.push(g.fait?'':bouton('nuit','Se rendormir'));
          else{const mien=g.meute[v.moi];if(r==='loupnoir'&&g.peutInf)B.push(`<button class="lgo ${U.inf?'on':''}" data-a="lg" data-v="inf" aria-pressed="${!!U.inf}">Infecter au lieu de dévorer</button>`);
            if(r==='loupblanc'&&g.peutBlanc&&g.J.some(p=>p.v&&p.id!==v.moi&&p.r&&!p.su&&LG_ROLES[p.r].camp!=='village'))B.push(`<label class="lgo"><span>Trahir</span><select id="lgw"><option value="">personne</option>${g.J.filter(p=>p.v&&p.id!==v.moi&&p.r&&!p.su&&LG_ROLES[p.r].camp!=='village').map(p=>`<option value="${esc(p.id)}" ${U.w===p.id?'selected':''}>${nom(p.id)}</option>`).join('')}</select></label>`);
            B.push(bouton('nuit',s?`${U.inf?'Infecter':'Dévorer'} ${nm}`:mien?`La meute vise ${nom(mien)}`:'Dévorer…',{non:!s,cl:'rouge'}))}}
        else if(g.fait){const x=r==='voyante'&&g.vus.filter(x=>x.n===g.nuit)[0],f=r==='renard'&&g.flair.filter(x=>x.n===g.nuit)[0];
          if(x)B.push(`<div class="lgv">${carteRole(x.r)}<p><b>${nom(x.id)}</b> est ${LG_ROLES[x.r].le}.</p></div>`);
          else if(f)B.push(`<div class="lgv"><p><b>${f.oui?'Tu sens un loup !':'Aucune odeur de loup.'}</b> ${et(f.ids)}${f.oui?' : l’un d’eux au moins.':' : tous innocents. Ton flair est épuisé.'}</p></div>`);
          else note=g.reste?`${g.reste>1?g.reste+' joueurs réfléchissent':'Un joueur réfléchit'} encore.`:'Le jour approche.'}
        else if(r==='cupidon'&&g.nuit===1){const L=[].concat(U.sel||[]);B.push(bouton('nuit',L.length===2?`Unir ${nom(L[0])} et ${nom(L[1])}`:L.length?`${nom(L[0])} et…`:'Unir deux joueurs',{non:L.length!==2}))}
        else if(r==='petitefille'){if(g.espion)B.push(bouton('nuit','Refermer les yeux'));else{note='Une fois sur quatre, ils te surprennent. Sinon, touche celui que tu soupçonnes et rendors-toi.';B.push(bouton('espion','Espionner la meute',{cl:'rouge'}),bouton('nuit',s?`Soupçonner ${nm}`:'Dormir',{non:!s}))}}
        else if(r==='corbeau')B.push(bouton('nuit',s?`Accuser ${nm}`:'Accuser…',{non:!s}),bouton('rien','Aucune lettre',{cl:'b3'}));
        else{const l={voyante:'Voir la carte de',garde:'Protéger',renard:g.sansFlair?'':'Flairer'}[r]||'';if(!l)note='Ton flair rapporte des points à la fin, si tu vises juste.';B.push(bouton('nuit',s?(l?LG.elide(`${l} ${toi(s)?'ta porte':nm}`):`Je soupçonne ${nm}`):(l||'Soupçonner')+'…',{non:!s}))}
        break}
      case 'sorciere':if(g.pot)B.push(`<button class="lgf vie ${U.vie?'on':''}" data-a="lg" data-v="vie" ${g.pot.vie&&g.vic?'':'disabled'} aria-pressed="${!!U.vie}">${img('vie')}<span>${!g.pot.vie?'Déjà bue':g.vic?`Sauver ${toi(g.vic)?'ta peau':nom(g.vic)}`:'Personne à sauver'}</span></button>`,
          `<button class="lgf mortel ${s?'on':''}" data-a="lg" data-v="mort" disabled>${img('mort')}<span>${!g.pot.mort?'Déjà versée':s?`Empoisonner ${nm}`:'Touche un joueur pour l’empoisonner'}</span></button>`,bouton('potions',U.vie||s?'Verser':'Ne rien faire'));break;
      case 'debat':B.push(`<form id="lgdire" class="lgdire"><input id="lgmot" maxlength="140" placeholder="Parler à tous" autocomplete="off" aria-label="Dire quelque chose à tous"><button class="btn b3" aria-label="Dire">Dire</button></form>`,bouton('pret',g.pret?`On attend les autres (${g.nPret})`:`Prêt à voter${g.nPret?` (${g.nPret})`:''}`,{cl:g.pret?'b3':''}));break;
      case 'vote':if(g.idiot!==v.moi){const x=g.ma&&g.ma!=='blanc'?nom(g.ma):'';B.push(bouton('voix',s&&s!==g.ma?`Voter contre ${nm}`:g.ma?(x?`Ton vote : ${x}`:'Vote blanc'):'Voter…',{non:!s||s===g.ma,cl:'rouge'}),bouton('blanc','Vote blanc',{cl:'b3',non:g.ma==='blanc'}));if(g.cap===v.moi)note='Ta voix compte double.';else if(g.ma)note='Tu peux encore changer d’avis.'}break;
      case 'capitaine':B.push(bouton('voix',s&&s!==g.ma?toi(s)?'Voter pour moi':`Élire ${nm}`:g.ma?`Ton choix : ${nom(g.ma)}`:'Élire…',{non:!s||s===g.ma}));break;
    }
    if(g.ch===v.moi){if(g.ph==='chasseur')B.push(bouton('tir',s?`Tirer sur ${nm}`:'Tirer…',{non:!s,cl:'rouge'}));if(g.ph==='succession')B.push(bouton('succ',s?`Choisir ${nm}`:'Choisir…',{non:!s}))}
    if(g.ph==='verdict')B.push(suite('Continuer'));
    if(g.ph==='debat')B.push(suite('Passer au vote'));
    return `${m?`<button class="lgmoi" data-a="lg" data-v="carte" aria-label="Ma carte"><i></i><span>Ma carte</span></button>`:''}<div class="lga">${note?`<p>${insec(note)}</p>`:''}<div>${B.join('')}</div></div>`}

  /* ---------- les messages secrets ---------- */
  function secrets(v,g){
    if(v.ecran||!g.moi)return[];const R=[],m=g.moi;
    if(g.loups&&(g.moi.v||g.loups.length)&&['nuit','sorciere'].includes(g.ph))R.push({k:'loups',t:g.espion?'Ce que murmure la meute':'La meute',L:g.loups,w:m.v&&!g.espion&&LG_ROLES[m.r].camp!=='village'&&'Message à la meute'});
    if(g.amour&&g.ph!=='fin')R.push({k:'amour',t:`Toi et ${nom(g.am)}`,L:g.amour,w:'Message secret'});
    if(g.tombes&&g.ph!=='fin')R.push({k:'morts',t:'Le cimetière',L:g.tombes,w:'Entre morts seulement'});
    return R}
  const fil=(L)=>L.length?L.map(m=>`<p>${m.f?pav(jp(m.f),28):''}<span>${m.f?`<b>${toi(m.f)?'Toi':nom(m.f)}</b> `:''}${esc(m.x)}</span></p>`).join(''):'<p class="vide">Rien pour l’instant.</p>';
  const cote=(v,g)=>secrets(v,g).map(s=>`<section class="lgs s-${s.k}"><h2>${s.t}</h2><div class="lgfil" id="fil-${s.k}">${fil(s.L)}</div>${s.w?`<form data-lgc="${s.k}"><input id="mot-${s.k}" maxlength="200" placeholder="${s.w}" autocomplete="off" aria-label="${s.w}"><button class="btn b3" aria-label="Envoyer">›</button></form>`:''}</section>`).join('')+coulisses(v,g);
  function coulisses(v,g){const c=g.coulisses;if(!c)return '';const L=[];if(c.garde)L.push(`Le Garde protège ${nom(c.garde)}.`);if(c.vu)L.push(`La Voyante regarde ${nom(c.vu)}.`);if(c.corbeau)L.push(`Le Corbeau écrit à ${nom(c.corbeau)}.`);if(c.espion)L.push(`${nom(c.espion)} espionne la meute.`);if(c.vic)L.push(`Les loups ont choisi ${nom(c.vic)}.`);
    return L.length?`<section class="lgs"><h2>Dans l’ombre</h2><ul>${L.map(x=>`<li>${x}</li>`).join('')}</ul></section>`:''}

  /* ---------- les grands moments ---------- */
  const CAUSE={loups:'n’a pas passé la nuit',poison:'n’a pas passé la nuit',blanc:'n’a pas passé la nuit',chagrin:'n’a pas survécu au chagrin',tir:'tombe avec le Chasseur'};
  function perdus(g,d0){return `<div class="lgm n${Math.min(4,g.morts.length)}">${g.morts.map((m,i)=>{const p=E(m.id);return `<article style="--d:${d0+i*1.1}s"><div class="lgtourne"><div class="dos">${pav(jp(m.id),150)}</div>${p.r&&(g.o.montre==='oui'||g.tout)?carteRole(p.r):`<div class="lgc inconnu">${pav(jp(m.id),150)}</div>`}</div><h2>${nom(m.id)}</h2><p>${CAUSE[m.k]}</p></article>`}).join('')}</div>`}
  const continuer=(v,l='Continuer')=>v.host&&!v.ecran?`<div class="lgsuite">${bouton('next',l)}</div>`:'';
  function vAube(v,g){const n=g.morts.length;
    return `<main class="lg lgaube"><header class="lgh cent"><h1>${n?(n>1?'Ils ne se sont pas réveillés':'Une porte reste close'):'Tout le monde est là'}</h1><p>${n?jourN(g.nuit):'Personne n’est mort cette nuit.'}</p></header>
      ${n?perdus(g,3.6):`<div class="lgg vivent" style="${grille(g.J.filter(p=>p.v).length)}">${g.J.filter(p=>p.v).map(p=>`<span class="lgj">${buste(jp(p.id),`<b>${nom(p.id)}</b>`)}</span>`).join('')}</div>`}
      <div class="lginfos" style="--d:${3.6+n*1.1+(n?2:0)}s">${g.ours?`<p class="lginfo">${pastille('ours')}<span><b>L’ours grogne.</b> Un voisin de son maître est un loup.</span></p>`:''}${g.lettre?`<p class="lginfo">${pastille('corbeau')}<span><b>Une lettre accuse ${nom(g.lettre)}.</b> Deux voix contre, dès le vote.</span></p>`:''}
      ${g.infecte===2?`<p class="lginfo secret2">${pastille('loupnoir')}<span><b>Le Loup noir t’a infecté.</b> Tu as perdu ton pouvoir : tu gagnes désormais avec les loups. Garde le secret.</span></p>`:''}${g.am&&g.nuit===1?`<p class="lginfo secret2">${pastille('cupidon')}<span><b>Tu aimes ${nom(g.am)}.</b> Si l’un meurt, l’autre aussi. Un message secret vous attend.</span></p>`:''}</div>${continuer(v)}</main>`}
  function vTir(v,g){return `<main class="lg lgaube"><header class="lgh cent"><h1>Le coup part</h1><p>${nom(g.tir.h)} emporte ${nom(g.tir.t)}.</p></header>${perdus(g,1.6)}${continuer(v)}</main>`}
  function sentence(v,g){const d=LG_VERDICT(g)/1000;
    if(g.gracie)return `<div class="lgsent" style="--d:${d}s"><article>${carteRole('idiot')}<div><h2>${nom(g.gracie)} a la vie sauve</h2><p>On ne condamne pas l’Idiot du village. Il reste, mais ne votera plus.</p></div></article></div>`;
    if(!g.out)return `<div class="lgsent" style="--d:${d}s"><article><div><h2>Personne n’est condamné</h2><p>${g.egal?'Le village n’a pas su choisir.':'Aucune voix ne s’est élevée.'}</p></div></article></div>`;
    const p=E(g.out),r=p.r&&(g.o.montre==='oui'||g.tout)?p.r:null,x=g.morts.slice(1);
    return `<div class="lgsent" style="--d:${d}s"><article><div class="lgtourne"><div class="dos">${pav(jp(p.id),150)}</div>${r?carteRole(r):`<div class="lgc inconnu">${pav(jp(p.id),150)}</div>`}</div><div><h2>${nom(p.id)}</h2><p>${r?(LG_ROLES[r].camp==='village'?`C’était ${LG_ROLES[r].le}. Le village s’est trompé.`:`C’était ${LG_ROLES[r].le} !`):'Sa carte reste cachée.'}${x.length?` ${et(x.map(m=>m.id))} n’y survit pas : le chagrin.`:''}</p></div></article></div>`}
  function vRole(v,g){
    if(v.ecran||!g.moi)return scene(v,g);
    const r=g.moi.r,R=LG_ROLES[r],M=g.J.filter(p=>p.id!==v.moi&&p.r);
    return `<main class="lg lgrole"><button class="lgcarte ${U.vu?'vu':''}" data-a="lg" data-v="tourne" aria-label="${U.vu?R.n:'Retourner ma carte'}"><span class="f"><i></i><b>Touche ta carte</b><small>Personne ne regarde ?</small></span><span class="r">${U.vu?carteRole(r):''}</span></button>
      <div class="lgqui ${U.vu?'vu':''}">${U.vu?`<h1>${R.n}</h1><p class="camp">${R.camp==='seul'?'Avec les loups, mais pour toi seul':R.camp==='loups'?'Camp des loups':'Camp du village'}</p><p>${R.d}</p>${R.camp!=='village'?`<p><b>${M.length?`Ta meute : ${et(M.map(p=>p.id))}.`:'Tu chasses seul.'}</b></p>`:''}${g.pret?`<p class="att">On attend les autres (${g.ok.length}/${g.J.length}).</p>`:bouton('vu','C’est retenu')}`:`<h1>Ta carte</h1><p>Elle t’attend, face cachée.</p>`}</div></main>`}
  function vConte(v,g){return `<main class="lg lgconte"><h1>Brumeval</h1>${v.host&&!v.ecran?`<div class="lgsuite">${bouton('next','Passer l’histoire',{cl:'b3'})}</div>`:''}</main>`}
  function scene(v,g){
    const lat=cote(v,g);
    return `<main class="lg lgscene ${lat?'lgavec':''}"><header class="lgh" id="lgh">${tete1(v,g)}</header>${chrono(v)}${foule(v,g,!!lat)}<aside class="lgcote" id="lgcote">${lat}</aside><footer class="lgpied" id="lgpied">${g.ph==='role'?`<p class="lgn"><strong>${g.ok.length}/${g.J.length}</strong> ont vu leur carte</p>`:pied(v,g)}</footer>${g.ph==='verdict'?sentence(v,g):''}<div id="lgsur">${maCarte(v,g)}</div></main>`}
  /* ma carte et toutes celles de la partie */
  function maCarte(v,g){if(!U.carte||!g.moi)return '';const r=g.moi.r,R=LG_ROLES[r],L=Object.keys(LG_ROLES).filter(k=>g.c[k]||k==='villageois'&&g.J.length>LG.total(g.c));
    return `<div class="voile lgvoile" data-a="lg" data-v="carte"><div class="fen lgfen" role="dialog" aria-label="Ma carte"><div class="lgma">${carteRole(r)}<div><h2>${R.n}</h2><p>${R.d}</p>${g.moi.ex?`<p><b>Tu étais ${LG_ROLES[g.moi.ex].le}. Le Loup noir t’a infecté.</b></p>`:''}${g.am?`<p><b>Tu aimes ${nom(g.am)}.</b></p>`:''}${g.vus&&g.vus.length?`<p><b>Ce que tu as vu :</b> ${g.vus.map(x=>`${nom(x.id)}, ${LG_ROLES[x.r].n}`).join(' ; ')}.</p>`:''}${g.flair&&g.flair.length?`<p><b>Ton flair :</b> ${g.flair.map(x=>`${et(x.ids)}, ${x.oui?'un loup parmi eux':'innocents'}`).join(' ; ')}.</p>`:''}</div></div>
      <h3>Les cartes de la partie</h3><ul class="lgliste">${L.map(k=>`<li>${pastille(k)}<div><b>${LG_ROLES[k].n}${g.c[k]>1?` × ${g.c[k]}`:''}</b><p>${LG_ROLES[k].d}</p></div></li>`).join('')}</ul><button class="btn" data-a="lg" data-v="carte">Cacher</button></div></div>`}
  function vFin(v,g){
    const [t,s]=FIN[g.w],moiG=g.gagne.includes(v.moi),G=g.gagne.map(E),P=g.J.filter(p=>!g.gagne.includes(p.id));
    const ligne=p=>`<li>${pastille(p.r)}${pav(jp(p.id),46)}<div><b>${nom(p.id)}</b><span>${LG_ROLES[p.r].n}${p.ex?` (${LG_ROLES[p.ex].n} infecté)`:''}</span></div><strong>${g.scores[p.id]||0}</strong></li>`;
    return `<main class="lg lgfin f-${g.w}"><header class="lgh"><h1>${t}</h1><p>${s}</p>${g.moi&&!v.ecran?`<p class="lgmoig ${moiG?'oui':''}">${moiG?'Et toi aussi !':'Pas toi, cette fois.'}</p>`:''}<div class="row">${v.ecran?'':hote('again','Rejouer','btn')+hote('lobby','Autre jeu','btn b3')}${v.host||v.ecran?'':'<p>L’hôte choisit la suite.</p>'}</div></header>
      <div class="lgheros">${G.slice(0,8).map((p,i)=>`<figure class="lgc" style="--i:${i}">${img(p.r)}<figcaption>${nom(p.id)}<small>${LG_ROLES[p.r].n}</small></figcaption></figure>`).join('')||carteRole('villageois','vide')}</div>
      <div class="lgbas">${g.titres.length?`<section class="lgtitres">${g.titres.map(x=>`<article>${pav(jp(x.id),84)}<div><h3>${x.t}</h3><p><b>${nom(x.id)}</b>, ${x.d}</p></div></article>`).join('')}</section>`:''}
      <section><h2>Les cartes</h2><ul class="lgcartes">${[...G,...P].map(ligne).join('')}</ul></section>
      <section class="lgrecit"><h2>Ce qui s’est passé</h2><ol>${g.recit.filter(r=>r.L.length).map(r=>`<li class="${r.t}"><h3>${r.t==='nuit'?nuitN(r.n):jourN(r.n)}</h3>${r.L.map(([k,x])=>`<p>${LG_ROLES[k]?pastille(k):'<i class="lgp"></i>'}<span>${esc(insec(x))}</span></p>`).join('')}</li>`).join('')}</ol></section></div></main>`}

  function render(v){const g=v.g;switch(g.ph){case 'conte':return vConte(v,g);case 'role':return vRole(v,g);case 'aube':return vAube(v,g);case 'tir':return vTir(v,g);case 'fin':return vFin(v,g);default:return scene(v,g)}}
  /* ---------- pendant une étape, on ne retouche que ce qui change ---------- */
  const M={},sans=h=>h.replace(/--t0:-?[\d.]+s/g,'');
  function poser(id,h){const z=$('#'+id);if(!z)return;const k=sans(h);if(M[id]===k&&z.dataset.lg)return;const f=document.activeElement,fid=f&&z.contains(f)&&f.id,x=fid&&f.value;M[id]=k;z.innerHTML=h;z.dataset.lg=1;if(fid&&$('#'+fid)){$('#'+fid).value=x;$('#'+fid).focus({preventScroll:true})}}
  function memo(v){const g=v.g;for(const k in M)delete M[k];if(!$('#lgg'))return;M.lgh=sans(tete1(v,g));M.lgpied=sans(pied(v,g));M.lgcote=sans(cote(v,g));gens(v,g).forEach(p=>{M['j'+p.id]=sans(p.h);M['b'+p.id]=p.bulle});for(const id of ['lgh','lgpied','lgcote'])if($('#'+id))$('#'+id).dataset.lg=1;$$fils()}
  const $$fils=()=>document.querySelectorAll('.lgfil').forEach(z=>z.scrollTop=z.scrollHeight);
  function maj(v){
    const g=v.g;if(['aube','tir','fin','conte'].includes(g.ph))return !!$('.lg');if(!$('#lgg')||g.ph==='role')return false;
    poser('lgh',tete1(v,g));
    const mot=$('#lgmot'),x=mot&&mot.value,foc=document.activeElement===mot;poser('lgpied',pied(v,g));if(x&&$('#lgmot')){$('#lgmot').value=x;if(foc)$('#lgmot').focus({preventScroll:true})}
    gens(v,g).forEach(p=>{const z=document.getElementById('j-'+p.id);if(!z)return;if(z.className!==p.cl)z.className=p.cl;if(p.non)z.setAttribute('aria-disabled','true');else z.removeAttribute('aria-disabled');const h=sans(p.h);if(M['j'+p.id]!==h){M['j'+p.id]=h;z.firstChild.innerHTML=p.h}if(M['b'+p.id]!==p.bulle){M['b'+p.id]=p.bulle;z.lastChild.innerHTML=p.bulle}});
    const s=secrets(v,g),z=$('#lgcote');if(s.length&&s.every(q=>$('#fil-'+q.k))){s.forEach(q=>{const f=$('#fil-'+q.k),h=fil(q.L);if(M['f'+q.k]!==sans(h)){M['f'+q.k]=sans(h);f.innerHTML=h;f.scrollTop=f.scrollHeight}})}else poser('lgcote',cote(v,g));
    if(z){const a=!!z.innerHTML;z.parentNode.classList.toggle('lgavec',a);$('#lgg').style.cssText=grille(v.g.J.length,a)}
    const t=$('.lg>.chrono');if(t&&S.fin)t.textContent=chronoTexte();
    return true}
  function redessine(){const v=S.view;if($('#lgg')&&maj(v)){const z=$('#lgsur');if(z){const h=maCarte(v,v.g);if(z.dataset.h!==String(!!h)){z.innerHTML=h;z.dataset.h=!!h}}}else{const a=$('#app .lg');if(a){a.outerHTML=JEUX.loupgarou.render(v);memo(v)}}}

  /* ---------- les gestes ---------- */
  const GESTES={
    next:()=>envoyer({t:'next'}),tourne(){if(U.vu)return;U.vu=true;SFX.jouer('rideau');redessine()},vu:()=>envoyer({t:'vu'}),carte(){U.carte=!U.carte;redessine()},
    inf(){U.inf=!U.inf;redessine()},vie(){U.vie=!U.vie;redessine()},
    nuit(){const L=[].concat(U.sel||[]),w=$('#lgw')?$('#lgw').value:L[1];SFX.jouer('valide');envoyer({t:'nuit',v:L[0]||null,w:w||null,inf:!!U.inf});U.sel=null;redessine()},
    rien:()=>envoyer({t:'nuit',v:null}),espion:()=>envoyer({t:'espion'}),
    potions(){SFX.village('potion',.8);envoyer({t:'potions',vie:!!U.vie,v:qsel()})},pret:()=>envoyer({t:'pret'}),
    voix(){SFX.jouer('valide');const s=qsel();U.sel=null;envoyer({t:'voix',v:s})},blanc(){U.sel=null;envoyer({t:'voix',v:null})},
    tir:()=>envoyer({t:'tir',v:qsel()}),succ:()=>envoyer({t:'succ',v:qsel()})};
  ACTIONS.lg=v=>{const f=GESTES[v];if(f&&S.view&&S.view.g)f()};
  ACTIONS.lgs=id=>{const v=S.view,g=v&&v.g;if(!g||v.ecran)return;const L=choix(v,g);if(!L||!L.some(p=>p.id===id))return;
    if(g.ph==='debat'){SFX.jouer('tac');return envoyer({t:'doigt',v:id})}
    if(g.ph==='nuit'&&g.moi.r==='cupidon'&&g.nuit===1){const s=[].concat(U.sel||[]);U.sel=s.includes(id)?s.filter(x=>x!==id):[...s,id].slice(-2)}
    else U.sel=U.sel===id?null:id;SFX.jouer('tac');redessine()};
  document.addEventListener('submit',e=>{const f=e.target;if(f.id==='lgdire'){const x=$('#lgmot'),t=x.value.trim();x.value='';if(t)envoyer({t:'dire',x:t})}
    else if(f.dataset.lgc){const x=f.querySelector('input'),t=x.value.trim();x.value='';if(t)envoyer({t:'chat',c:f.dataset.lgc,x:t});x.focus()}});
  document.addEventListener('change',e=>{if(e.target.id==='lgw')U.w=e.target.value});

  /* ---------- les réglages, dans le salon ---------- */
  ACTIONS.lgc=x=>{const v=S.view,n=Math.max(4,v.players.filter(p=>p.on).length),c=x==='auto'?null:LG.composition(v.opts,n);if(!c)return envoyer({t:'opt',k:'c',v:''});
    const [r,d]=x.split(':');c[r]=d?Math.max(0,Math.min(6,(c[r]||0)+ +d)):c[r]?0:1;envoyer({t:'opt',k:'c',v:LG.ecrire(c)||'aucun'})};
  /* ce que fait chaque carte : une seule en grand, ou toutes à la suite */
  const CAMPS={loups:'Camp des loups',seul:'Joue seul',village:'Camp du village'};
  ACTIONS.lgf=x=>{U.fiche=x||null;SFX.jouer('tac');APP.render();const b=$('.lgfiche .btn');if(b)b.focus({preventScroll:true})};
  document.addEventListener('keydown',e=>{if(!$('.lgfiche'))return;const p=$(e.key==='Escape'?'.lgfiche [data-v=""]':e.key==='ArrowLeft'?'.lgfiche .avant':e.key==='ArrowRight'?'.lgfiche .apres':'.lgfiche .aucune');if(p)p.click()});
  const reglage=(r,k,host)=>!host||r==='villageois'?`<span class="lgnb">${k?`Dans la partie${k>1?` : ${k}`:''}`:'Pas dans la partie'}</span>`
    :r==='loup'?`<span class="lgnb"><button class="btn b3" data-a="lgc" data-v="loup:-1" aria-label="Un loup de moins" ${k?'':'disabled'}>−</button><b>${k}</b><button class="btn b3" data-a="lgc" data-v="loup:1" aria-label="Un loup de plus">+</button></span>`
    :`<button class="btn ${k?'b3':''}" data-a="lgc" data-v="${r}">${k?'Retirer':'Ajouter'}</button>`;
  function fiche(x,nb,host){const L=Object.keys(LG_ROLES),i=L.indexOf(x),va=d=>L[(i+d+L.length)%L.length],fermer='<button class="btn lgfermer" data-a="lgf" data-v="">Fermer</button>';
    if(i<0)return `<div class="voile lgvoile lgfiche"><div class="fen lgfen" role="dialog" aria-modal="true" aria-label="Toutes les cartes"><h2>Qui fait quoi ?</h2><ul class="lgliste">${L.map(r=>`<li>${pastille(r)}<div><b>${LG_ROLES[r].n}</b><p>${LG_ROLES[r].d}</p>${reglage(r,nb(r),host)}</div></li>`).join('')}</ul>${fermer}</div></div>`;
    const R=LG_ROLES[x];
    return `<div class="voile lgvoile lgfiche"><div class="fen lgfen" role="dialog" aria-modal="true" aria-label="${esc(R.n)}"><div class="lgma">${carteRole(x)}<div><h2>${R.n}</h2><span class="lgcamp c-${R.camp}">${CAMPS[R.camp]}</span><p>${R.d}</p>${reglage(x,nb(x),host)}</div></div>
      <div class="lgnav"><button class="lienb avant" data-a="lgf" data-v="${va(-1)}">‹ ${LG_ROLES[va(-1)].n}</button><button class="lienb apres" data-a="lgf" data-v="${va(1)}">${LG_ROLES[va(1)].n} ›</button></div>${fermer}</div></div>`}
  function compo(o){const m=Math.max(4,S.view.players.filter(p=>p.on).length),perso=o.c?LG.lire(o.c):null,c=perso||LG.conseil(m);
    return{m,perso,nb:r=>r==='villageois'?Math.max(0,m-LG.total(c)):c[r]||0}}
  function champs(o,host){const{m,perso,nb}=compo(o),er=perso?LG.faute(m,perso):'';
    return `<div class="lgcomp"><h3>Les cartes, à ${m}</h3><ul>${Object.keys(LG_ROLES).map(r=>{const k=nb(r);return `<li class="${k?'on':''} c-${LG_ROLES[r].camp}"><button data-a="lgf" data-v="${r}" aria-label="${esc(LG_ROLES[r].n)}, ${k?'dans la partie':'pas dans la partie'}. Voir ce que fait cette carte">${img(r)}<b>${LG_ROLES[r].n}</b>${k>1||r==='loup'||r==='villageois'?`<strong>${k}</strong>`:''}</button></li>`}).join('')}</ul>
      ${er?`<p class="manque">${er} La composition conseillée sera utilisée.</p>`:''}<p class="aidec">Touche une carte pour savoir ce qu’elle fait${host?', l’ajouter ou la retirer':''}.</p><button type="button" class="lienb" data-a="lgf" data-v="tout">Lire toutes les cartes</button>${host&&perso?'<button type="button" class="lienb" data-a="lgc" data-v="auto">Revenir aux cartes conseillées</button>':''}</div>
      ${champ('temps','Débat',o.temps,[['auto','Selon le nombre'],['60','1 min'],['120','2 min'],['180','3 min'],['300','5 min']],host)}${champ('montre','Cartes des morts',o.montre,[['oui','Révélées'],['non','Cachées']],host)}${champ('calme','Première nuit',o.calme,[['auto','Calme à 4 ou 5'],['oui','Sans attaque'],['non','Avec attaque']],host)}${champ('cap','Capitaine',o.cap,[['non','Sans'],['oui','Élu le premier jour']],host)}${champ('secret','Votes',o.secret,[['non','Visibles'],['oui','Secrets']],host)}${champ('intro','Histoire du début',o.intro,[['oui','Racontée'],['non','Passée']],host)}`}

  Object.assign(JEUX,{loupgarou:{n:'Loup-garou',qui:'De 4 à 18 joueurs · 15 à 40 min',min:4,brut:true,
    d:'Des rôles secrets, et des loups parmi vous.',
    regles:'La nuit, les loups dévorent. Le jour, le village débat et vote. Chacun reçoit une carte secrète sur son écran, et l’appli mène le jeu.',
    dessus:v=>U.fiche?fiche(U.fiche,compo(v.opts).nb,v.host):'',
    opts:{c:'',temps:'auto',montre:'oui',calme:'auto',cap:'non',secret:'non',intro:'oui'},champs,
    start:(h,o)=>LG.debut(h,o),next:h=>LG.suivant(h),act:(h,p,a)=>LG.agir(h,p,a),view:(h,id)=>LG.voir(h,id),tick:h=>LG.ROBOT.tic(h),pret:()=>true,
    render,maj,apresFilm,apres(v){memo(v);if(S.phLG!==v.g.ph+v.g.nuit){S.phLG=v.g.ph+v.g.nuit;if(!v.ecran)vibrer(v,v.g)}},ecran,muetSon:true,
    /* un joueur revient avec un autre appareil : il reprend sa place */
    remplace(h,de,a){h.g=JSON.parse(JSON.stringify(h.g).split(JSON.stringify(de)).join(JSON.stringify(a)))}}});
  return{decor,carteRole,pastille}
})();
