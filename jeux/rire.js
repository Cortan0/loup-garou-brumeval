/* ====== Pince-sans-rire ====== qui rit, tombe. Cinq numéros : seul en scène, le duel, le journal de la nuit, le chœur, et le spectacle
   de Midi et Minuit. Le contenu est dans jeux/mots-rire.js.
   g.cib : ceux qui doivent rester de marbre ; g.acc : qui a vu rire qui ; g.bas : ceux qui sont tombés, dans l'ordre. */
/* les trous du journal : ce qu'on demande, un exemple, et de quoi remplir si personne n'a répondu */
const TROUS={
  o:['Un objet','une brosse à cheveux',['un parapluie mouillé','une vieille éponge','un trombone géant']],
  a:['Un animal','un poney',['un dindon enrhumé','une taupe','un lama']],
  m:['Un métier, avec « un » ou « une »','un plombier',['un dresseur de puces','un notaire','un gardien de phare']],
  l:['Un endroit, avec « dans », « sur » ou « chez »','dans un ascenseur',['dans un placard à balais','sur un rond-point','chez le dentiste']],
  p:['Quelque chose qui se mange','de la purée',['du chou tiède','des cornichons','de la raclette froide']],
  c:['Une partie du corps','le gros orteil',['le coude gauche','les narines','le nombril']],
  v:['Un verbe, à l’infinitif','ronfler',['ronfler','danser la polka','lécher les vitres']],
  x:['Un cri ou un bruit','youpla boum',['pouet','cocorico','sapristi']],
  n:['Un nombre','87',['12','87','4000']],
  q:['Un adjectif, au masculin','gluant',['gluant','majestueux','mollasson']]};
JEUX.rire={n:'Pince-sans-rire',qui:'Dès 2 joueurs · 15 min',min:2,seuil:true,robots:false,tous:'mots',brut:true,
  d:'Tu ris, tu tombes. Reste de marbre.',
  regles:'Dans la même pièce, face à face. À chaque numéro, quelqu’un essaie de faire rire les autres. Tu ris, ou même tu souris ? Tu tombes, et les points avec. 100 points si tu restes de marbre, 50 par personne que tu fais craquer. Si tu ris, dénonce-toi. Sinon, les autres s’en chargeront.',
  opts:{tours:1,quoi:'mix',temps:60},
  champs:(o,h)=>champ('tours','Passages par joueur',o.tours,[[1,'1'],[2,'2'],[3,'3']],h)+champ('quoi','Quels numéros',o.quoi,[['mix','Tout mélangé'],['solo','Seul en scène'],['duel','Duels'],['journal','Le journal'],['choeur','Tous ensemble'],['duo','Midi et Minuit']],h)+champ('temps','Temps par numéro',o.temps,[[45,'45 secondes'],[60,'1 min'],[90,'1 min 30']],h),
  start(h,o){const n=joueurs(h).length,L=[];
    for(let t=0;t<o.tours;t++){
      if(o.quoi!=='mix'){for(let i=0;i<n;i++)L.push(o.quoi);continue}
      /* le duo ouvre la soirée : personne n'a besoin de se lancer le premier */
      const E=['duel','journal','choeur'],pas=Math.ceil(n/3);L.push('duo');for(let i=1;i<=n;i++){L.push('solo');if(i%pas===0&&E.length)L.push(E.shift())}L.push(...E)}
    const T=(k,x,f)=>VUS.trier(k,x.split('\n'),f);
    h.g={L,i:0,temps:o.temps,fois:{},vu:{},tenu:{},fait:{},B:T('rire-b',Q_BLAGUES,x=>x.split('|')[0]),P:T('rire-p',Q_PHRASES),M:T('rire-m',Q_MANIERES),N:T('rire-n',Q_NUMEROS),R:T('rire-r',Q_RONDES),J:T('rire-j',Q_JOURNAL,x=>x.split('|')[0]),D:T('rire-d',Q_SPECTACLE,x=>x.split('|')[0])};this.tour(h)},
  /* chaque écran retient les cartes jouées, une fois le numéro terminé */
  vu:g=>Object.entries(g.jouees||{}).map(([k,L])=>['rire-'+k,...L]),
  /* la carte suivante d'une pile, qui repart du début quand elle est finie */
  pioche(g,k){const x=g[k].shift();g[k].push(x);(g.jouees[k.toLowerCase()]=g.jouees[k.toLowerCase()]||[]).push(/[BJD]/.test(k)?x.split('|')[0]:x);return x},
  carte(g,types){const t=types[g.k%types.length];g.c=t==='b'?['b',...this.pioche(g,'B').split('|')]:t==='p'?['p',this.pioche(g,'P'),this.pioche(g,'M')]:['n',this.pioche(g,'N')]},
  tour(h){const g=h.g,J=joueurs(h).map(p=>p.id);if(g.i>=g.L.length||J.length<2)return phase('fin');
    const f=g.f=g.L[g.i++],K=f==='choeur'||f==='duo'?0:f==='duel'?2:1,F=g.fois[f]=g.fois[f]||{};
    /* passent d'abord ceux qui sont passés le moins souvent */
    const S1=shuffle(J).sort((a,b)=>(F[a]||0)-(F[b]||0)).slice(0,K);S1.forEach(id=>F[id]=(F[id]||0)+1);
    g.sc=S1;g.s=K===1?S1[0]:null;g.cib=f==='solo'?J.filter(id=>id!==g.s):f==='duel'?S1:J;
    g.acc={};g.bas=[];g.gain={};g.jouees={};g.k=0;g.c=null;g.bl=null;g.x=null;g.avant=0;
    if(f==='choeur')g.x=this.pioche(g,'R');
    if(f==='duo')g.S=Array.from({length:4},()=>this.pioche(g,'D').split('|'));
    if(f==='journal'){[g.titre,g.txt]=this.pioche(g,'J').split('|');const autres=shuffle(J.filter(id=>id!==g.s)),T=[...new Set([...g.txt.matchAll(/\{(\w)\}/g)].map(m=>m[1]))].filter(k=>TROUS[k]);
      g.tr={};shuffle(T).forEach((k,i)=>(g.tr[autres[i%autres.length]]=g.tr[autres[i%autres.length]]||[]).push(k));g.mots={};g.pr=autres;return phase('mots',60000)}
    phase('avant',45000)},
  next(h){const g=h.g;if(g.ph==='mots'){this.composer(h);return phase('avant',45000)}if(g.ph==='avant')return this.scene(h);if(g.ph==='scene')return this.compte(h);if(g.ph==='reveal')this.tour(h)},
  scene(h){const g=h.g;let ms=g.temps*1000;
    if(g.f==='solo')this.carte(g,'bpnbp');if(g.f==='duel')this.carte(g,'bp');if(g.f==='journal')ms=Math.max(ms,75000);
    if(g.f==='duo'){let t=1200;g.pas=[];g.S.forEach(([q,c],k)=>{g.pas.push([t,k,0]);t+=1400+q.length*45;g.pas.push([t,k,1]);t+=3400+c.length*62});ms=t;g.bl=[-1,0]}
    phase('scene',ms);g.t0=Date.now()},
  /* le spectacle avance tout seul, au même rythme sur tous les écrans */
  tick(h){const g=h.g;if(g.f!=='duo'||g.ph!=='scene'||g.avant)return;const t=Date.now()-g.t0,p=g.pas.filter(x=>x[0]<=t).pop();if(p&&(p[1]!==g.bl[0]||p[2]!==g.bl[1])){g.bl=[p[1],p[2]];push()}},
  /* remplit le texte. Les mots des joueurs sont entre \u0001 et \u0002 pour être mis en valeur. */
  composer(h){const g=h.g,V={},N=g.pr.map(id=>hj(id)).filter(Boolean).map(p=>p.name);
    for(const id in g.tr)g.tr[id].forEach((k,i)=>V[k]=(g.mots[id]||[])[i]||'');
    for(const k in TROUS)if(!V[k])V[k]=rnd(TROUS[k][2]);
    V.j=N[0]||'Midi';V.k=N[1]||'Minuit';
    g.txt=g.txt.replace(/(\bde |\bque )?\{(\w)\}/gi,(_,a,k,i,T)=>{let x=V[k];if(!i||/[.!?] $/.test(T.slice(0,i)))x=maj1(x);if(a&&/^[aeiouyàâéèêëîïôùûœ]/i.test(x))a=a.slice(0,-2)+'’';return (a||'')+'\u0001'+x+'\u0002'})},
  temoins(h,id){const g=h.g;return joueurs(h).filter(p=>p.id!==id&&!(g.f==='duel'&&g.sc.includes(p.id))).length},
  /* on tombe si on se dénonce, si la personne en scène l'a vu, ou si plus de la moitié des témoins sont d'accord */
  tombe(h,id){const g=h.g,A=g.acc[id]||[];return A.includes(id)||g.f!=='duel'&&g.s&&g.s!==id&&A.includes(g.s)||g.f==='duel'&&!this.temoins(h,id)&&A.length>0||A.filter(a=>!(g.f==='duel'&&g.sc.includes(a))).length*2>Math.max(1,this.temoins(h,id))},
  act(h,p,a){const g=h.g;
    if(a.t==='mots'&&g.ph==='mots'&&g.tr[p.id]&&!g.mots[p.id]){if(!Array.isArray(a.v))return false;
      g.mots[p.id]=g.tr[p.id].map((k,i)=>{let x=String(a.v[i]||'').replace(/[\u0001-\u001f«»|]/g,' ').trim().replace(/\s+/g,' ').replace(/[.!]+$/,'').trim().slice(0,40);if(k==='n')x=(x.replace(/\s/g,'').match(/\d{1,9}/)||[''])[0];return x&&x[0].toLowerCase()+x.slice(1)});return}
    if(a.t==='go'&&g.ph==='avant'&&(g.sc.length?g.sc.includes(p.id):p.id===chef()))return this.next(h);
    if(g.ph!=='scene')return false;
    if(a.t==='passe'&&(g.f==='solo'||g.f==='duel')&&+a.v===g.k&&p.id===g.sc[g.k%g.sc.length]){g.k++;this.carte(g,g.f==='solo'?'bpnbp':'bp');return}
    /* le journal est fini : la personne qui lit peut rendre l'antenne */
    if(a.t==='fait'&&g.f==='journal'&&p.id===g.s||a.t==='fait'&&g.f==='choeur'&&p.id===chef())return this.next(h);
    if(a.t==='ri'&&g.cib.includes(a.v)){const A=g.acc[a.v]=g.acc[a.v]||[],i=A.indexOf(p.id);if(i>=0)A.splice(i,1);else A.push(p.id);
      const T=g.cib.filter(id=>this.tombe(h,id));g.bas=g.bas.filter(id=>T.includes(id)).concat(T.filter(id=>!g.bas.includes(id)));
      /* tout le monde est tombé, ou le duel est joué : trois secondes pour corriger une erreur, puis on compte */
      const fini=g.f==='duel'?g.bas.length>0:g.bas.length===g.cib.length;
      if(fini&&!g.avant){g.avant=g.end;g.end=Math.min(g.end,Date.now()+3000)}else if(!fini&&g.avant){g.end=Math.max(g.avant,Date.now()+3000);g.avant=0}return}
    return false},
  compte(h){const g=h.g,C=g.cib.filter(id=>hj(id)),bas=g.bas.filter(id=>hj(id)),debout=C.filter(id=>!bas.includes(id));
    C.forEach(id=>{g.vu[id]=(g.vu[id]||0)+1;if(!bas.includes(id))g.tenu[id]=(g.tenu[id]||0)+1});
    if(g.f==='duel')debout.forEach(id=>AMB.plus(g,id,bas.length?150:75));else debout.forEach(id=>AMB.plus(g,id,100));
    if(g.f==='duel'&&bas.length===1&&debout[0])g.fait[debout[0]]=(g.fait[debout[0]]||0)+1;
    if(g.s){const n=bas.filter(id=>id!==g.s).length,nb=C.filter(id=>id!==g.s).length;AMB.plus(g,g.s,50*n+(n>1&&n===nb?100:0));if(n)g.fait[g.s]=(g.fait[g.s]||0)+n}
    phase('reveal',g.f==='journal'?20000:12000)},
  pret:(h,id)=>h.g.ph!=='mots'||!h.g.tr[id]||!!h.g.mots[id],
  view(h,pid){const g=h.g,o={i:g.i,n:g.L.length};
    if(g.ph==='fin'){const tri=(t,f)=>Object.keys(t).filter(id=>hj(id)&&t[id]).map(id=>({id,n:f(id)})).sort((a,b)=>b.n-a.n);
      o.marbre=tri(g.tenu,id=>g.tenu[id]/g.vu[id]).slice(0,1).map(x=>({id:x.id,a:g.tenu[x.id],b:g.vu[x.id]}))[0];o.drole=tri(g.fait,id=>g.fait[id])[0];return AMB.fin(h,o)}
    Object.assign(o,{f:g.f,s:g.s,sc:g.sc,cib:g.cib});
    if(g.ph==='mots')return Object.assign(o,{tr:g.tr[pid]||null,ma:g.mots[pid]?1:null,ok:joueurs(h).map(p=>p.id).filter(id=>this.pret(h,id))});
    if(g.f==='choeur')o.x=g.x;if(g.f==='journal')o.titre=g.titre;
    if(g.ph==='avant')return o;
    o.bas=g.bas;
    if(g.ph==='scene'){o.mes=g.cib.filter(id=>(g.acc[id]||[]).includes(pid));o.nb=Object.fromEntries(g.cib.map(id=>[id,(g.acc[id]||[]).length]));o.k=g.k;
      /* la carte ne part que chez la personne qui la lit */
      if(g.c){o.lit=g.sc[g.k%g.sc.length];if(o.lit===pid)o.c=g.c}
      if(g.f==='journal'&&pid===g.s)o.txt=g.txt;
      if(g.f==='duo'&&g.bl[0]>=0)o.bl=[...g.bl,...g.S[g.bl[0]].slice(0,g.bl[1]+1)];return o}
    if(g.f==='journal')o.txt=g.txt;return Object.assign(o,{gain:g.gain,jouees:g.jouees})},

  NOMS:{solo:'Seul en scène',duel:'Le duel',journal:'Le journal de la nuit',choeur:'Tous ensemble',duo:'Midi et Minuit en spectacle'},
  dit:(v,g)=>g.ph==='avant'?'rire'+g.f:g.ph==='reveal'?!g.bas.length?'riremarbre':g.bas.length===g.cib.length?'riretous':'rirereste':'',
  bravo(v,n){const g=v.g;return g.bas.includes(v.moi)?'Tu as ri, tu tombes !':g.s===v.moi?(n?'Quel numéro !':'Pas un sourire…'):g.cib.includes(v.moi)?'De marbre !':'Tu n’étais pas en scène.'},
  main(v,T){const g=v.g;if(g.ph==='mots'&&(!g.tr||g.ma))return T.attente(v,g.tr?'C’est envoyé':'Prépare ta voix',g.tr?'Les autres cherchent encore.':'Tu vas lire le journal. Les autres écrivent des mots pour te piéger.');
    if(g.ph==='avant'&&g.sc.length&&!g.sc.includes(v.moi))return T.attente(v,'Prépare ton visage',`${AMB.noms(g.sc)} ${g.sc.length>1?'s’affrontent':'entre en scène'}. Pas un sourire.`)},
  apres(v){const g=v.g,n=(g.bas||[]).length;
    if(g.ph==='scene'){if(U.nb!=null&&n>U.nb)SFX.jouer('rires');U.nb=n;
      /* une seule voix pour toute la pièce : la télé, ou l'appareil de l'hôte */
      const b=g.bl&&g.bl.slice(0,2).join();if(b&&b!==U.bl){U.bl=b;const q='MN'[g.bl[1]],t=g.bl[2+g.bl[1]],R=document.documentElement;
        if(v.ecran||!v.tele&&S.role==='host')SFX.parler(DUO.empreinte(q+'|'+t));
        R.dataset.dit=q==='M'?'midi':'minuit';DUO.plusTard(()=>{if(U.bl===b)delete R.dataset.dit},300+t.length*60);if(q==='N')DUO.plusTard(()=>{if(U.bl===b)SFX.jouer('blague')},500+t.length*62)}}},
  envoie:()=>envoyer({t:'mots',v:[...document.querySelectorAll('[data-trou]')].map(x=>x.value)}),
  mots:t=>insec(esc(t)).replace(/\u0001/g,'<mark>').replace(/\u0002/g,'</mark>'),

  /* les joueurs en statues : de pierre tant qu'ils tiennent, en couleur dès qu'ils rient */
  statues(v,L,fige){const g=v.g;return `<div class="statues ${fige?'fige':''}" style="--nb:${L.length}">${L.map(id=>{const p=jp(id),bas=g.bas.includes(id),moi=id===v.moi,vu=!fige&&(g.mes||[]).includes(id);
    return `<button data-a="ri" data-v="${esc(id)}" ${fige||v.ecran?'disabled':''} class="${bas?'bas':''} ${vu?'vu':''}" aria-pressed="${vu}">${pav(p,96)}<b>${moi?'Toi':esc(p.name)}</b><small>${bas?'a ri !':fige?'de marbre':vu?'dénoncé':g.nb&&g.nb[id]?pl(g.nb[id],'témoin'):v.ecran?'de marbre':'a ri ?'}</small></button>`}).join('')}</div>`},
  render(v){const g=v.g,moi=g.sc&&g.sc.includes(v.moi),s=g.s&&esc(jp(g.s).name),t=this.NOMS[g.f],opt={actif:g.s,ok:g.ok,gain:g.gain,cl:'rire r-'+g.f};
    if(g.ph==='fin'){const m=g.marbre,d=g.drole;return finPartie(v,(m?`<section class="pan prix"><h3>Visage de marbre</h3>${pav(jp(m.id),92)}<p class="gros">${esc(jp(m.id).name)}</p><p>${m.a} numéro${m.a>1?'s':''} sur ${m.b} sans rire</p></section>`:'')+(d?`<section class="pan prix drole"><h3>Le plus drôle</h3>${pav(jp(d.id),92)}<p class="gros">${esc(jp(d.id).name)}</p><p>${pl(d.n,'victime')}</p></section>`:''))}
    const scene=g.sc.length?`<div class="sellette">${g.sc.map(id=>pav(jp(id),110)).join('')}</div>`:'';
    if(g.ph==='mots')return plateau(t,!g.tr?`${scene}<h1 class="q">${v.ecran?`Des mots pour piéger ${s}`:'Prépare ta voix de journaliste'}</h1><p class="consigne">${v.ecran?'Écrivez sur vos téléphones. Plus c’est absurde, mieux c’est.':'Les autres écrivent des mots en secret. Tu vas les lire à voix haute, sans rire.'}</p>`:
      `<h1 class="q">${g.ma?'C’est envoyé':`Des mots pour piéger ${s}`}</h1><p class="aide">${g.ma?'Les autres cherchent encore.':'Ils finiront dans un texte à lire sans rire. Plus c’est absurde, mieux c’est.'}</p>${g.ma?'':`<form id="trouf" class="bacf">${g.tr.map((k,i)=>`<label for="trou${i}">${insec(TROUS[k][0])}<input id="trou${i}" data-trou="${k}" maxlength="40" autocomplete="off" ${k==='n'?'inputmode="numeric"':''} enterkeyhint="${i<g.tr.length-1?'next':'done'}" placeholder="${esc(TROUS[k][1])}"></label>`).join('')}<button class="btn grand">Envoyer</button></form>`}`,opt);
    if(g.ph==='avant'){const T={solo:[moi?'Fais-les rire':`${s} entre en scène`,moi?'Lis tes cartes à voix haute, joue-les, exagère. Touche la tête de ceux qui rient.':'Regardez, écoutez, et ne riez surtout pas.'],
        duel:[g.sc.map(id=>esc(id===v.moi?'Toi':jp(id).name)).join(' contre '),moi?'Yeux dans les yeux. Lisez vos cartes chacun votre tour. Le premier qui rit a perdu.':'Les yeux dans les yeux, le premier qui rit a perdu. Les autres, surveillez-les.'],
        journal:[moi?'Tu présentes le journal':`${s} présente le journal`,moi?'Lis le texte à voix haute, avec sérieux. Si tu ris, tu tombes aussi.':'Personne ne doit rire, et surtout pas la personne qui lit.'],
        choeur:['Tout le monde joue',insec(g.x||'')],duo:['Midi et Minuit en spectacle','Quatre blagues. Montez le son, regardez-vous, et restez de marbre.']}[g.f];
      return plateau(t,`${g.f==='duo'?duo('rduo'):scene}<h1 class="q">${T[0]}</h1><p class="consigne">${T[1]}</p>${moi||!g.sc.length&&v.host?'<div class="row"><button class="btn grand" data-a="go">C’est parti</button></div>':''}`,opt)}
    const bas=g.bas.length,nb=g.cib.length;
    if(g.ph==='reveal'){const N=g.bas.map(id=>id===v.moi?'toi':esc(jp(id).name)),titre=!bas?(g.f==='duel'?'Deux statues, match nul':'Tout le monde est de marbre'):g.f==='duel'?(bas>1?'Double fou rire, match nul !':`${maj1(AMB.noms(g.cib.filter(id=>!g.bas.includes(id))))} ${g.cib.find(id=>!g.bas.includes(id))===v.moi?'gagnes':'gagne'} le duel !`):bas===nb&&nb>1?'Tout le monde a craqué !':`${maj1(AMB.et(N))} ${bas>1?(N.includes('toi')?'avez':'ont'):N[0]==='toi'?'as':'a'} ri !`;
      return plateau(t,`<h1 class="q ${titre.length>34?'long':''}">${titre.replace(/^Toi (as|gagnes)/,'Tu $1')}</h1>${this.statues(v,g.cib,true)}${g.txt&&!v.ecran?`<p class="journal petit">${this.mots(g.txt)}</p>`:''}${verdict(v.ecran?(bas?`${nb-bas} sur ${nb} ${nb-bas>1?'tiennent':'tient'} encore debout.`:'Pas un sourire. Impressionnant.'):this.bravo(v,g.gain[v.moi]),g.gain[v.moi],hote('next',g.i<g.n?'Numéro suivant':'Voir les résultats'))}`,opt)}
    /* pendant le numéro */
    const cible=g.cib.includes(v.moi),autres=g.cib.filter(id=>id!==v.moi),ri=g.bas.includes(v.moi),c=g.c;
    const avoue=cible?`<button class="buzz avoue ${ri?'tombe':''}" data-a="ri" data-v="${esc(v.moi)}">${ri?'Tu as ri !':'J’ai ri'}</button>`:'';
    const garde=L=>L.length?`<div class="garde"><p>${ri?'Venge-toi : qui d’autre a ri ?':'Qui a ri ?'}</p>${this.statues(v,L)}</div>`:'';
    const carte=c&&`<div class="carte rirec ${c[0]}"><span>${{b:'Lis à voix haute',p:insec(c[2]||''),n:'Fais-le'}[c[0]]}</span><strong class="${c[1].length>34?'long':''}">${insec(esc(c[0]==='p'?`« ${c[1]} »`:c[1]))}</strong>${c[0]==='b'?`<em>${insec(esc(c[2]))}</em>`:''}</div>`;
    let haut='';
    if(g.f==='duo')haut=`${duo('rduo')}<div class="rblague" aria-live="polite">${g.bl?`<p>${insec(esc(g.bl[2]))}</p>${g.bl[3]?`<strong>${insec(esc(g.bl[3]))}</strong>`:''}`:'<p>Mesdames, messieurs…</p>'}</div>`;
    else if(g.f==='choeur')haut=`<h1 class="q ${g.x.length>60?'long':''}">${insec(g.x)}</h1>`;
    else if(g.f==='journal')haut=g.txt?`<div class="journal"><b>${esc(g.titre)}</b><p>${this.mots(g.txt)}</p></div>`:`${v.ecran?scene:''}<h1 class="q">${esc(g.titre)}</h1><p class="consigne">${s} lit le journal. ${v.ecran?'Écoutez, et ne bougez':'Écoute, et ne bouge'} pas un cil.</p>`;
    else if(carte)haut=`${carte}<button class="btn b2" data-a="passe" data-v="${g.k}">${g.f==='duel'?'À l’autre':'Carte suivante'}</button>`;
    else haut=`${v.ecran?scene:''}<h1 class="q">${g.f==='duel'?(moi?`${esc(jp(g.lit).name)} lit. Tiens bon`:`Au tour ${esc(de(jp(g.lit).name))}`):`${s} est en scène`}</h1><p class="consigne">${v.ecran?(g.f==='duel'?'Les autres, surveillez leurs visages.':'Pas un sourire !'):cible?'Regarde bien, et reste de marbre.':'Surveille leurs visages.'}</p>`;
    if(v.ecran)return plateau(t,haut+this.statues(v,g.cib),opt);
    const fin=(g.f==='journal'&&g.s===v.moi)||(g.f==='choeur'&&v.host)?`<button class="btn b2" data-a="fait">${g.f==='journal'?'J’ai fini de lire':'Terminé'}</button>`:'';
    /* en duel, seuls les témoins jugent ; à deux, chacun surveille l'autre */
    const L=g.f==='duel'&&moi&&v.players.filter(p=>p.on).length>2?[]:autres;
    return plateau(t,`${haut}${fin}${avoue}${garde(L)}`,opt)}
};
ACTIONS.ri=v=>envoyer({t:'ri',v});
document.addEventListener('submit',e=>{if(e.target.id==='trouf'){SFX.jouer('valide');JEUX.rire.envoie()}});
document.addEventListener('keydown',e=>{const x=e.target;if(!x.dataset||x.dataset.trou==null||e.key!=='Enter')return;const n=$('#trou'+(+x.id.slice(4)+1));if(n){e.preventDefault();n.focus()}});
