/* ====== Les jeux de culture en images ====== Les murs ont des yeux (tableaux, sculptures, visages) et Bons baisers d'où ? (monuments).
   Les œuvres, leurs fiches et leurs crédits sont dans jeux/oeuvres.js, fabriqué par outils/oeuvres.py ; les images dans oeuvres/.
   L'hôte n'envoie que des numéros d'œuvre : chaque écran retrouve l'image et la fiche dans ses propres fichiers. */
const MUSEE=(()=>{
  const O={},A={},lignes=t=>t.split('\n').filter(Boolean).map(l=>l.split('|'));
  for(const[k,n,a,b]of lignes(ARTISTES))A[k]={k,n,a:+a,b:+b};
  const det=x=>x?x.split(',').map(Number):null;
  /* g : p peinture, s sculpture, v visage, m monument. niv : 1 connu de tous, 2 moins, 3 pour amateurs */
  for(const[id,g,titre,art,quand,an,ou,r,niv,d,opt,f,c]of lignes(OEUVRES))O[id]={id,g,titre,art,quand,an:+an,ou,r:+r,niv:+niv,d:det(d),opt:opt||'',f,c};
  for(const[id,titre,quand,qui,sexe,r,niv,f,c]of lignes(VISAGES))O[id]={id,g:'v',titre,quand,qui,sexe,an:parseInt(quand)||0,r:+r,niv:+niv,f,c};
  for(const[id,titre,ville,pays,lat,lon,r,niv,d,f,c]of lignes(MONUMENTS))O[id]={id,g:'m',titre,ville,pays,lat:+lat,lon:+lon,r:+r,niv:+niv,d:det(d),f,c};
  const TOUT=Object.values(O),src=(id,d)=>`oeuvres/${id}${d?'-d':''}.webp`;
  /* distance à la surface de la Terre, en km */
  const km=(a,b)=>{const q=Math.PI/180,h=Math.sin((b.lat-a.lat)*q/2)**2+Math.cos(a.lat*q)*Math.cos(b.lat*q)*Math.sin((b.lon-a.lon)*q/2)**2;return 12742*Math.asin(Math.min(1,Math.sqrt(h)))};
  const nomA=o=>A[o.art]?A[o.art].n:'Artiste inconnu';
  const uniq=L=>[...new Set(L)];
  /* trois réponses fausses mais plausibles : prises au hasard parmi les plus proches */
  const leurres=(L,dist,n=3,parmi=9)=>shuffle(L.slice().sort((a,b)=>dist(a)-dist(b)).slice(0,parmi)).slice(0,n);
  const Z=5; /* le grossissement de la loupe ; outils/oeuvres.py découpe les gros plans avec le même */

  /* les façons de poser une question : ok, les œuvres qui conviennent ; fait, la question */
  const T={
    auteur:{ms:24000,pts:100,ok:o=>(o.g==='p'||o.g==='s')&&A[o.art],fait:o=>{const a=A[o.art],L=uniq(TOUT.filter(x=>x.g===o.g&&A[x.art]&&x.art!==o.art).map(x=>x.art)).map(k=>A[k]);
      return qcm(a.n,leurres(L,x=>Math.abs(x.a-a.a)).map(x=>x.n))}},
    titre:{ms:24000,pts:100,ok:o=>(o.g==='p'||o.g==='s')&&!/t/.test(o.opt),fait:o=>{const L=TOUT.filter(x=>x.g===o.g&&x.titre!==o.titre);
      return qcm(o.titre,leurres(L,x=>Math.abs(x.an-o.an)-(x.art===o.art?60:0),3,12).map(x=>x.titre))}},
    detail:{ms:26000,pts:100,ok:o=>o.d,fait:o=>{const n=x=>x.titre,L=TOUT.filter(x=>x.g===o.g&&x.titre!==o.titre);
      return qcm(n(o),leurres(L,x=>o.g==='m'?km(x,o):Math.abs(x.an-o.an),3,14).map(n))}},
    galerie:{ms:22000,pts:100,ok:o=>o.g==='p'&&A[o.art]&&o.r>.6&&o.r<1.9,fait:o=>{const L=TOUT.filter(x=>x.g==='p'&&x.art!==o.art&&x.r>.6&&x.r<1.9),R=[];
      for(const x of leurres(L,x=>Math.abs(x.an-o.an),20,24))if(R.length<3&&R.every(y=>y.art!==x.art))R.push(x);
      const r=shuffle([o,...R]).map(x=>x.id);return{r,bon:r.indexOf(o.id)}}},
    faux:{ms:20000,pts:100,ok:o=>o.g==='p'&&!/x/.test(o.opt)&&o.niv<3,fait:()=>{const bon=ri(2);return{r:bon?[1,0]:[0,1],bon}}},
    epoque:{ms:28000,pts:0,ok:o=>o.g==='p'&&o.an>=1400,fait:()=>({min:1400,max:1950})},
    visage:{ms:24000,pts:100,ok:o=>o.g==='v',fait:o=>qcm(o.titre,leurres(TOUT.filter(x=>x.g==='v'&&x!==o&&x.sexe===o.sexe),x=>Math.abs(x.an-o.an)+(x.qui===o.qui?0:60),3,9).map(x=>x.titre))},
    nom:{ms:24000,pts:100,ok:o=>o.g==='m',fait:o=>qcm(o.titre,leurres(TOUT.filter(x=>x.g==='m'&&x!==o),x=>km(x,o),3,12).map(x=>x.titre))},
    pays:{ms:22000,pts:100,ok:o=>o.g==='m',fait:o=>{const L=TOUT.filter(x=>x.g==='m'&&x.pays!==o.pays).sort((a,b)=>km(a,o)-km(b,o));return qcm(o.pays,shuffle(uniq(L.map(x=>x.pays)).slice(0,7)).slice(0,3))}},
    carte:{ms:45000,pts:0,ok:o=>o.g==='m',fait:()=>({})}
  };
  const qcm=(b,L)=>{const r=shuffle([b,...L]);return{r,bon:r.indexOf(b)}};
  /* ce que l'on demande, lu aussi par Midi et Minuit (outils/voix.py) */
  const question=q=>{const o=O[q.o];return{auteur:o.g==='s'?MU_LIRE.sculpteur:MU_LIRE.peintre,titre:o.g==='s'?MU_LIRE.titres:MU_LIRE.titrep,detail:o.g==='m'?MU_LIRE.detailm:MU_LIRE.detail,faux:MU_LIRE.faux,epoque:MU_LIRE.epoque,visage:MU_LIRE.visage,nom:MU_LIRE.nom,pays:MU_LIRE.pays,carte:MU_LIRE.carte}[q.t]||''};

  /* une partie : des épreuves variées, puis pour chacune l'œuvre la moins vue, sans reprendre un artiste ou un pays */
  function tirer(cle,n,suite,filtre){
    const L=VUS.trier(cle,TOUT.filter(filtre),x=>x.id),pris={},Q=[];
    /* les épreuves les plus exigeantes choisissent d'abord */
    const S=Array.from({length:n},(_,i)=>suite[i%suite.length]),ordre=S.map((t,i)=>[i,L.filter(T[t].ok).length]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
    for(const i of ordre){let t=S[i],P=L.filter(T[t].ok);if(!P.length){t=suite.find(k=>L.some(T[k].ok));if(!t)break;P=L.filter(T[t].ok)}
      const tete=P.slice(0,40),k=x=>x.art||x.pays||x.titre,m=Math.min(...tete.map(x=>pris[k(x)]||0)),o=tete.find(x=>(pris[k(x)]||0)===m);
      pris[k(o)]=m+1;L.splice(L.indexOf(o),1);Q[i]=Object.assign({t,o:o.id},T[t].fait(o))}
    return Q.filter(Boolean)}

  /* ---------- ce qui se voit ---------- */
  const tele=()=>!!window.TELE;
  const img=(o,cl='',d)=>`<img class="${cl}" src="${src(o.id,d)}" alt="" decoding="sync" draggable="false">`;
  /* le tableau accroché. o.d : le centre du gros plan, en % ; la loupe recule jusqu'à montrer toute l'image */
  function cadre(o,q){
    const L=660,H=430,w=tele()?`;--w:${Math.round(Math.min(L,H*o.r))}px`:'';
    if(!q||q.t!=='detail'||q.ph==='reveal')return `<div class="tab" style="--r:${o.r}${w}"><div class="toi">${img(o)}</div></div>`;
    const orig=c=>Math.max(0,Math.min(1,(c/100*Z-.5)/(Z-1))),x=orig(o.d[0]),y=orig(o.d[1]),e=S.fin?S.duree-(S.fin-Date.now()):0;
    return `<div class="tab" style="--r:${o.r}${w}"><div class="toi loupe" style="--z:${Z};transform-origin:${(x*100).toFixed(2)}% ${(y*100).toFixed(2)}%;animation-duration:${S.duree-3000}ms;animation-delay:-${Math.max(0,Math.round(e))}ms">${img(o)}<img class="gp" src="${src(o.id,1)}" alt="" decoding="sync" style="left:${(x*(1-1/Z)*100).toFixed(3)}%;top:${(y*(1-1/Z)*100).toFixed(3)}%;width:${100/Z}%;height:${100/Z}%"></div></div>`}
  /* la fiche, comme le cartel posé à côté d'une œuvre */
  function cartel(o){
    const s=o.g==='m'?o.ville:o.g==='v'?`${o.qui}, ${o.quand}`:`${nomA(o)}, ${o.quand}`;
    return `<div class="cartel"><h2 class="${o.titre.length>34?'long':''}">${esc(insec(o.titre))}</h2><p><b>${esc(s)}</b>${o.ou?`<br>${esc(o.ou)}`:''}</p><p class="fiche">${esc(insec(o.f))}</p>${o.c?`<small>${o.g==='v'?'Portrait':'Photo'} : ${esc(o.c)}</small>`:''}</div>`}
  /* l'écran de jeu : le mur et ses visiteurs à gauche, la question à droite */
  function mur(v,titre,tableau,corps,o={}){const g=v.g,L=v.players.filter(p=>p.on||p.partie),n=L.length;
    return `<div class="plateau mur ${o.cl||''}"><div class="cote"><div class="fixe">${eclipse(g)}<div class="cimaise">${tableau}</div><div class="visiteurs">${pupitres(v,o).replace('id="pup" style="',`id="pup" style="--n:${Math.max(n,3)};${tele()?`--w:${Math.round(Math.min(150,700/n))}px;`:''}`).replace(/;--w:\d+px"/,tele()?'"':'$&')}</div></div></div>
     <div class="avance">${chrono(v)}<strong>${Math.min(g.i,g.n)}/${g.n}</strong><b>${titre}</b></div><div class="jeuz">${corps}${v.ecran?TV.compte(v):''}</div></div>`}

  /* la carte du monde. Un premier appui rapproche, le suivant pose l'épingle. */
  const X=lon=>(lon+180)/360*1000,Y=lat=>(78-lat)/360*1000,ici={};
  const fond=()=>`<path class="terre" d="${CARTE_MONDE.terre}"/><path class="bords" d="${CARTE_MONDE.bords}"/>`;
  const epingle=(x,y,k,c)=>`<g class="${c}" transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${k})"><path d="M0 0C-4-14-15-20-15-32A15 15 0 0 1 15-32C15-20 4-14 0 0Z"/><circle cy="-32" r="6"/></g>`;
  function carte(v){const z=ici.z,p=v.g.ma||ici.p,w=z?z[2]:1000,h=w*.6,x=z?z[0]-w/2:0,y=z?z[1]-h/2:187-h/2;
    return `<div class="mappe ${v.g.ma?'fige':''}"><svg id="mappe" viewBox="${x.toFixed(1)} ${y.toFixed(1)} ${w} ${h}" role="img" aria-label="Carte du monde">${fond()}${p?epingle(X(p[1]),Y(p[0]),w/520,'ep'):''}</svg></div>
      <div class="mapb">${v.g.ma?'<p class="aide">Épingle posée. On attend les autres.</p>':`<button class="btn b2" data-a="mu_monde" ${z?'':'disabled'}>Voir le monde</button><button class="btn" data-a="mu_ok" ${p?'':'disabled'}>Je valide</button>`}</div>`}
  /* le résultat : chacun au bout de son fil, et le vrai lieu */
  function verite(v){const g=v.g,o=O[g.o],x=X(o.lon),y=Y(o.lat),P=v.players.filter(p=>g.rep[p.id]);
    return `<div class="mappe vraie"><div><svg viewBox="0 0 1000 375">${fond()}${P.map(p=>`<path class="fil" d="M${x} ${y}L${X(g.rep[p.id][1]).toFixed(1)} ${Y(g.rep[p.id][0]).toFixed(1)}"/>`).join('')}${epingle(x,y,1.1,'ep vrai')}</svg>${P.map(p=>`<span style="left:${X(g.rep[p.id][1])/10}%;top:${Y(g.rep[p.id][0])/3.75}%">${pav(p,38)}</span>`).join('')}</div></div>
     <ol class="dists">${P.map(p=>[p,km(o,{lat:g.rep[p.id][0],lon:g.rep[p.id][1]})]).sort((a,b)=>a[1]-b[1]).slice(0,v.ecran?5:18).map(([p,d])=>`<li>${pav(p,34)}<span>${esc(p.name)}</span><b>${d<30?'En plein dans le mille':Math.round(d<200?d:Math.round(d/10)*10).toLocaleString('fr-FR')+' km'}</b></li>`).join('')}</ol>`}
  document.addEventListener('click',e=>{const s=e.target.closest&&e.target.closest('#mappe'),v=S.view;if(!s||!v||!v.g||v.g.ma||v.g.ph!=='question')return;
    const m=s.getScreenCTM();if(!m)return;const x=(e.clientX-m.e)/m.a,y=(e.clientY-m.f)/m.d;
    if(!ici.z)ici.z=[Math.max(110,Math.min(890,x)),Math.max(60,Math.min(330,y)),230];
    else ici.p=[Math.max(-57,Math.min(78,78-y*.36)),Math.max(-180,Math.min(180,x*.36-180))];
    SFX.jouer('valide');render()});
  Object.assign(ACTIONS,{mu_monde(){ici.z=null;render()},mu_ok(){if(ici.p)envoyer({t:'rep',v:ici.p})}});
  const precharge={};
  const charger=(id,d)=>{const s=src(id,d);if(O[id]&&!precharge[s]){precharge[s]=new Image();precharge[s].src=s}};

  /* ---------- le jeu, commun aux deux ---------- */
  const NOM={auteur:'Qui l’a fait ?',titre:'Quel est son titre ?',detail:'À la loupe',galerie:'Une sur quatre',faux:'Le faussaire',epoque:'De quand date-t-il ?',visage:'Ce visage te dit…',nom:'Quel est ce lieu ?',pays:'Quel pays ?',carte:'Plante ton épingle'};
  const REGLE={auteur:'Un tableau ou une sculpture, quatre artistes.',titre:'Une œuvre, quatre titres.',detail:'On part d’un gros plan, qui recule peu à peu. Plus tu réponds tôt, plus tu marques.',galerie:'Quatre tableaux, un seul est de l’artiste demandé.',faux:'Le faussaire a tout copié à l’envers, comme dans un miroir. Trouve l’original.',epoque:'Choisis l’année sur la frise. Le plus proche marque le plus.',visage:'Reconnais le personnage.',nom:'Un monument, quatre noms.',pays:'Une carte postale, quatre pays.',carte:'Appuie sur la carte pour t’approcher, puis pose ton épingle. Le plus proche marque le plus.'};
  const base={solo:true,min:1,tous:'question',inconnus:true,titreAnnonce:g=>g.dbl?'Dernière question':NOM[g.t.slice(3)],regleAnnonce:g=>g.dbl?'Les points sont doublés.':REGLE[g.t.slice(3)],
    vu:g=>g.o?[['musee',g.o]]:[],
    der:g=>g.i===g.Q.length&&g.i>1,
    start(h,o){h.g={Q:this.partie(o),i:0,vuT:{}};this.tour(h)},
    tour(h){const g=h.g;if(g.i>=g.Q.length)return finJeu(h);g.q=g.Q[g.i++];g.rep={};g.gain={};const t=g.q.t,der=this.der(g);
      if(der||!g.vuT[t]){g.vuT[t]=1;return phase('annonce',der?5600:5200)}this.poser(h)},
    poser(h){phase('question',T[h.g.q.t].ms)},
    next(h){const g=h.g;if(g.ph==='reveal')return this.tour(h);if(g.ph==='annonce')return this.poser(h);if(g.ph!=='question')return;
      const q=g.q,o=O[q.o],k=this.der(g)?2:1,R=Object.entries(g.rep).filter(([id])=>hj(id));g.gain={};
      if(q.t==='epoque'||q.t==='carte'){
        const d=q.t==='epoque'?r=>Math.abs(r.v-o.an):r=>km(o,{lat:r.v[0],lon:r.v[1]}),P=R.map(([id,r])=>[id,d(r)]).sort((a,b)=>a[1]-b[1]);
        for(const[id,e]of P){let n=Math.round(15*(q.t==='epoque'?Math.max(0,1-e/120):Math.exp(-e/1500)))*10;if(P.length>1&&e===P[0][1])n+=50;if(e<=(q.t==='epoque'?3:150))n+=50;if(n)g.gain[id]=n*k}}
      else for(const[id,r]of R)if(r.v===q.bon)g.gain[id]=(T[q.t].pts+Math.round(r.r*(q.t==='detail'?15:10))*10)*k;
      for(const id in g.gain)points(hj(id),g.gain[id]);phase('reveal',17000)},
    pret:(h,id)=>h.g.ph!=='question'||!!h.g.rep[id],
    act(h,p,a){const g=h.g,q=g.q;if(a.t!=='rep'||g.ph!=='question'||g.rep[p.id])return false;let v=a.v;
      if(q.t==='carte'){if(!Array.isArray(v)||v.length!==2||!v.every(x=>typeof x==='number'&&Number.isFinite(x)))return false;v=[Math.max(-90,Math.min(90,v[0])),Math.max(-180,Math.min(180,v[1]))]}
      else{v=Number(v);if(!Number.isInteger(v))return false;if(q.t==='epoque')v=Math.max(q.min,Math.min(q.max,v));else if(!q.r[v]&&q.r[v]!==0)return false}
      g.rep[p.id]={v,r:Math.max(0,(g.end-Date.now())/g.dur)}},
    bot(h){const q=h.g.q,o=O[q.o];return{t:'rep',v:q.t==='carte'?[o.lat+(Math.random()-.5)*50,o.lon+(Math.random()-.5)*70]:q.t==='epoque'?Math.round(o.an+(Math.random()-.5)*160):Math.random()<.5?q.bon:ri(q.r.length)}},
    view(h,pid){const g=h.g,q=g.q,o={i:g.i,n:g.Q.length},s=g.Q[g.i-(g.ph==='annonce'?1:0)];
      if(g.ph==='fin'){o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0]));o.vues=g.Q.map(x=>x.o);return o}
      /* de quoi charger les prochaines images à l'avance */
      if(s&&g.ph!=='question')o.suiv=[s.t==='galerie'?s.r:[s.o],s.t==='detail'];
      if(g.ph==='annonce')return Object.assign(o,{t:'mu_'+q.t,dbl:this.der(g)});
      const m=g.rep[pid];Object.assign(o,{t:q.t,o:q.o,r:q.r,min:q.min,max:q.max,u:'',ma:m?m.v:null,ok:Object.keys(g.rep),dbl:this.der(g)});
      if(g.ph==='reveal'){o.gain=g.gain;o.bon=q.bon;o.ok=[];o.rep=Object.fromEntries(Object.entries(g.rep).map(([k,r])=>[k,r.v]))}return o},
    lit:(v,g)=>g.ph==='question'&&O[g.o]?question(g):'',
    dit:(v,g)=>{if(g.ph!=='reveal')return '';const n=v.players.filter(p=>p.on).length,b=Object.keys(g.gain).length;
      return g.t==='faux'&&n>1?(b?'mu_vrai':'mu_dupe'):n===1?(b?'seulbon':'seulrate'):!b?'personne':g.t==='carte'||g.t==='epoque'?'partage':b===n?'tous':b===1?'un':'partage'},
    bravo:(v,n)=>v.g.ma==null?'Trop tard !':n?(v.g.t==='carte'||v.g.t==='epoque'?'Joli flair !':'Quel œil !'):'Pas cette fois.',
    main(v,E){const g=v.g;if(g.ma==null||g.ph!=='question')return '';const s={galerie:x=>'Le tableau n° '+(x+1),faux:x=>x?'Celui de droite':'Celui de gauche',epoque:x=>String(x),carte:()=>'Épingle posée'}[g.t];return E.envoye(v,s?s(g.ma):g.r[g.ma],s?-1:g.ma)},
    apres(v){const g=v.g;if(g.suiv)g.suiv[0].forEach(id=>charger(id)),g.suiv[1]&&charger(g.suiv[0][0],1);if(g.ph!=='question'||g.t!=='carte')ici.z=ici.p=null},
    render(v){const g=v.g;
      if(g.ph==='fin'){const L=g.vues.map(id=>O[id]).filter(Boolean);return finPartie(v,`<section class="pan accro"><h3>${this.souvenir}</h3><div>${L.map(o=>`<figure>${img(o)}<figcaption>${esc(o.titre)}</figcaption></figure>`).join('')}</div></section>`)}
      if(g.ph==='annonce')return `<div class="annonce ${g.dbl?'der':''}"><div><p>${g.dbl?'Les points sont doublés':`Question ${g.i} sur ${g.n}`}</p><h1>${this.titreAnnonce(g)}</h1>${g.dbl?'':`<p class="regle1">${this.regleAnnonce(g)}</p>`}${hote('next','On y va')}</div>${duo('large')}</div>`;
      const o=O[g.o],rv=g.ph==='reveal';if(!o)return plateau(this.n,'<h1 class="q">Recharge la page pour voir cette œuvre.</h1>');
      const n=rv&&g.gain[v.moi]||0,qui=i=>rv?v.players.filter(p=>g.rep[p.id]===i):null,nom=g.dbl?'Dernière question, points doublés':NOM[g.t],opt={ok:g.ok,gain:g.gain,cl:`mu-${g.t} ${rv?'rv':''} ${g.dbl?'double':''}`};
      const suivant=rv?verdict(n?(g.t==='epoque'||g.t==='carte'?'Joli flair !':'Quel œil !'):g.ma==null?'Trop tard !':'Eh non…',n,hote('next',suivantT(g,'Question suivante'))):`<p class="aide">${g.ma!=null&&v.players.length>1?'Réponse verrouillée. On attend les autres.':'&nbsp;'}</p>`;
      const h1=t=>`<h1 class="q ${t.length>34?'long':''}">${esc(insec(t))}</h1>`,fige=rv||g.ma!=null;
      if((g.t==='galerie'||g.t==='faux')&&!rv){
        const R=g.t==='faux'?g.r.map(f=>[o,f]):g.r.map(id=>[O[id]||o,0]);
        return plateau(nom,`${h1(g.t==='faux'?MU_LIRE.faux:`Lequel est de ${nomA(o)} ?`.replace(/de ([AEIOUÉH])/,'d’$1'))}<div class="accroche n${R.length}">${R.map(([x,f],i)=>`<button data-a="rep" data-v="${i}" ${fige?'disabled':''} class="${g.ma===i?'on':''}" aria-label="Tableau ${i+1}"><span style="--r:${x.r}">${img(x,f?'envers':'')}</span><b>${i+1}</b></button>`).join('')}</div>${suivant}`,opt)}
      let c=rv?cartel(o):h1(question(g)),tab=cadre(o,{t:g.t,ph:g.ph});
      if(g.t==='galerie'||g.t==='faux'){
        const f=v.players.filter(p=>g.rep[p.id]===g.bon);c+=`<p class="trouveurs">${f.length?`Vu par ${AMB.noms(f.map(p=>p.id))}`:'Personne n’a eu l’œil'}</p>`;
        if(g.t==='galerie')c+=`<div class="autres">${g.r.map(id=>O[id]).filter(x=>x&&x!==o).map(x=>`<figure>${img(x)}<figcaption>${esc(nomA(x))}</figcaption></figure>`).join('')}</div>`}
      else if(g.t==='epoque'){const pc=x=>(x-g.min)/(g.max-g.min)*100;
        if(rv)c+=`<div class="regle"><i class="juste" style="left:${pc(o.an)}%"></i>${v.players.filter(p=>g.rep[p.id]!=null).map((p,i)=>`<span style="left:${pc(g.rep[p.id])}%;--h:${i%3}">${pav(p,38)}<small>${g.rep[p.id]}</small></span>`).join('')}</div>`;
        else if(v.ecran)c+=TV.echelle(g,String);
        else{const x=g.ma??Math.round((g.min+g.max)/2);c+=`<p class="gros reponse"><output id="esto">${x}</output></p><input type="range" class="curseur" id="estim" min="${g.min}" max="${g.max}" step="1" value="${x}" ${fige?'disabled':''} aria-label="Année"><div class="bornes"><button class="rond" data-a="estpm" data-v="-1" aria-label="Moins">−</button><button class="btn" data-a="estok" ${fige?'disabled':''}>${fige?'C’est noté':'Je valide'}</button><button class="rond" data-a="estpm" data-v="1" aria-label="Plus">+</button></div>`}}
      else if(g.t==='carte')c+=rv?verite(v):v.ecran?'<p class="consigne">Chacun pose son épingle sur la carte de son téléphone.</p>':carte(v);
      else if(rv){const bon=v.players.filter(p=>g.rep[p.id]===g.bon);c+=`<ul class="votes">${g.r.map((t,i)=>`<li class="${i===g.bon?'bon':''} ${g.ma===i?'moi':''}"><span>${esc(t)}</span><span class="qui">${qui(i).map(p=>pav(p,28)).join('')}</span></li>`).join('')}</ul>`}
      else c+=reponses(g.r.map(t=>({t})),{ma:g.ma,bon:null,fige});
      return mur(v,nom,tab,c+suivant,opt)}
  };
  return{O,T,A,base,tirer,km,TOUT,nomA,visages:TOUT.some(o=>o.g==='v'),lieux:TOUT.some(o=>o.g==='m')}
})();

JEUX.murs=Object.assign({},MUSEE.base,{n:'Les murs ont des yeux',qui:'Dès 1 joueur · 5 à 12 min',souvenir:'Les œuvres de la partie',
  d:MUSEE.visages?'Tableaux, sculptures, visages célèbres : qui a l’œil ?':'Tableaux et sculptures célèbres : qui a l’œil ?',
  regles:'Des chefs-d’œuvre s’accrochent au mur. Retrouve l’artiste, le titre, l’année, démasque la copie du faussaire, ou devine le tableau à partir d’un détail. Les rapides marquent plus, et chaque réponse a son histoire.',
  opts:{n:12,theme:'tout',niveau:2},
  champs:(o,h)=>champ('n','Œuvres',o.n,[[8,'8, visite éclair'],[12,'12'],[20,'20, grande visite']],h)+champ('theme','Au mur',o.theme,[['tout','Un peu de tout'],['p','Seulement des tableaux'],['s','Seulement des sculptures'],...(MUSEE.visages?[['v','Seulement des visages']]:[])],h)+champ('niveau','Niveau',o.niveau,[[1,'Les plus célèbres'],[2,'Curieux'],[3,'Amateurs d’art']],h),
  partie(o){const va=x=>x.g!=='m'&&(o.theme==='tout'||x.g===o.theme),assez=MUSEE.TOUT.filter(x=>va(x)&&x.niv<=o.niveau).length>=o.n*1.5; /* trop peu d'œuvres à ce niveau : on les prend toutes */
    return MUSEE.tirer('musee',o.n,{tout:['auteur','detail','visage','galerie','titre','epoque','faux','visage','detail','auteur'],p:['auteur','detail','titre','galerie','epoque','faux'],s:['titre','auteur','detail'],v:['visage']}[o.theme]||['auteur'],
    x=>va(x)&&(!assez||x.niv<=o.niveau))}});
/* sans photo de monument (voir outils/oeuvres.py), le jeu n'est pas proposé */
if(!MUSEE.lieux)ORDRE.splice(ORDRE.indexOf('baisers'),1);
else JEUX.baisers=Object.assign({},MUSEE.base,{n:'Bons baisers d’où ?',qui:'Dès 1 joueur · 5 à 12 min',souvenir:'Les cartes postales de la partie',
  d:'Des photos du XIXe siècle, un monument : c’est où, ça ?',
  regles:'Une vieille carte postale arrive, mais d’où ? Trouve le monument, son pays, reconnais-le à un détail, puis plante ton épingle sur la carte du monde. Le plus proche marque le plus.',
  opts:{n:12,mode:'mix'},
  champs:(o,h)=>champ('n','Cartes postales',o.n,[[8,'8, petit tour'],[12,'12'],[20,'20, tour du monde']],h)+champ('mode','Épreuves',o.mode,[['mix','Toutes les épreuves'],['carte','Seulement la carte du monde'],['choix','Seulement quatre réponses']],h),
  partie:o=>MUSEE.tirer('musee',o.n,{mix:['nom','carte','pays','detail','carte'],carte:['carte'],choix:['nom','pays','detail']}[o.mode]||['nom'],x=>x.g==='m')});
