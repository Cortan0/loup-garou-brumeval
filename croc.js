/* ====== Croc ====== le loup qui présente la soirée. Il commente en sous-titres, et tout le monde lit la même réplique au même moment. */
const CROC=(()=>{
  let cle='',fin=null,dit='',avant={},tri=0;
  const hach=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822519);return(h^h>>>13)>>>0};
  const pige=(L,g)=>L[hach(g)%L.length];
  const liste=N=>N.length<2?N[0]||'':N.slice(0,-1).join(', ')+' et '+N[N.length-1];
  const ACCUEIL=['Bonsoir ! Moi, c’est Croc. Ouvre un salon, je m’occupe du spectacle.','Le plateau est chaud, les projecteurs aussi. Il ne manque que tes amis.','Dix jeux, un seul présentateur, et beaucoup trop de charisme. On commence ?'];
  const INTRO={quiz:['Le grand quiz ! Quatre types de manches, et la dernière question compte double.','Culture générale, mes amis. Ceux qui dormaient en classe vont le regretter.'],
    blindtest:['Blind test ! Ouvrez grand les oreilles. Les miennes sont déjà bien dressées.','Trente secondes de musique, et zéro excuse.'],
    croquis:['Croquis ! Un crayon, un mot secret, et beaucoup de mauvaise foi.','J’ai vu des bonshommes bâtons qui m’ont fait pleurer. Surprenez-moi.'],
    intrus:['L’intrus ! L’un de vous n’a pas le même mot que les autres, et il ne le sait même pas.','Un mot, un indice, un traître. J’adore ce jeu.'],
    menteurs:['Le dico des menteurs ! Inventez une définition assez belle pour qu’on y croie.','Ce soir, mentir rapporte des points. Profitez-en.'],
    connais:['Tu me connais ? On va voir qui écoute vraiment pendant les dîners.','Amis depuis dix ans ? Très bien. Prouvez-le.'],
    quidenous:['Qui de nous ? Votez en secret, assumez en public.','Je préviens : des amitiés ont vacillé sur ce plateau.']};
  const CHOIX={quiz:'Le grand quiz ? Une valeur sûre. J’ai préparé mes fiches.',blindtest:'Blind test ! Je monte le son.',croquis:'Croquis. J’espère que quelqu’un ici sait dessiner un cheval.',intrus:'L’intrus. Regardez bien vos voisins, l’un d’eux va mentir sans le savoir.',menteurs:'Le dico des menteurs. Enfin un jeu honnête.',connais:'Tu me connais ? Les vieux dossiers sont les bienvenus.',quidenous:'Qui de nous ? Personne n’en sort indemne.',loupgarou:'Le loup-garou ! Enfin un jeu où les loups sont pris au sérieux.'};
  const QU={choix:['Quatre réponses, une seule bonne. Les rapides marquent plus.','Ne réfléchis pas trop, ça se voit sur ta créature.','Celle-là, même moi je la savais.','Facile, celle-là. Enfin, pour un loup.'],eclair:['Vrai ou faux ? Vite, vite, vite !','Une chance sur deux. Même le hasard peut gagner.'],estime:['Au plus près ! Le doigt mouillé est autorisé.','Pas besoin d’être exact, il suffit d’être moins loin que les autres.'],ordre:['Du plus ancien au plus récent. Dans cet ordre-là, merci.','Remettez-moi un peu d’ordre dans l’histoire.']};
  const TOUS=['Tout le monde a bon ! Je vais devoir corser les choses.','Sans faute, tout le plateau ! Vous trichez, ou vous êtes brillants.'];
  const AUCUN=['Personne ? Vraiment personne ? J’ai honte pour vous.','Un silence magnifique, et zéro point.','Le public se tait. Moi aussi. Question suivante.'];
  const SEUL=['Un seul nom à retenir sur ce coup : {n}.','{n}, sans personne pour partager les points. Du grand art.','Les autres dormaient, mais pas {n}.'];
  const DES=['Bien joué {l} !','Des points pour {l}. Les autres, on se réveille !','{l}, le plateau est à vous.'];
  const TETE=['{n} prend la tête du plateau !','Nouveau leader : {n}. Accrochez-vous.'];
  const DERN=['{n}, il reste du temps. Un peu. Pas beaucoup.','Courage {n}, la remontée sera légendaire.'];
  const GAGNE=['{n} l’emporte ! J’exige un recomptage.','Victoire de {n} ! Champagne pour tout le monde, enfin surtout pour {n}.','Et c’est {n} qui gagne ! Je savais que miser sur toi était une bonne idée.'];
  function replique(v){const g=v.g,P=v.players.filter(p=>p.on||p.partie),nom=id=>(P.find(p=>p.id===id)||{name:'?'}).name;
    if(!g){if(v.seul)return[v.jeu,CHOIX[v.jeu],'neutre'];const n=P.length,der=P[n-1];
      return[v.jeu+n,n<2?'Le salon est ouvert. Envoie le code à tes amis, je fais patienter le public.':cle.startsWith('L')&&cle.includes('#'+(n-1)+'#')?pige(['Bienvenue {n} ! Prends place derrière ton pupitre.','Ah, {n} ! On n’attendait plus que toi. Enfin, presque.','Applaudissements pour {n} !'],der.id).replace('{n}',der.name):CHOIX[v.jeu],n<2?'accueil':'joie']}
    const k=v.code+v.jeu+g.i+g.ph+(g.s||''),un=P.length<2;
    if(g.ph==='intro')return[k,pige(INTRO[v.jeu],k+P.length),'accueil'];
    if(g.ph==='fin'){const t=g.scores;if(!t)return null;const m=Math.max(...Object.values(t)),G=P.filter(p=>t[p.id]===m);if(un)return[k,m?`${m} points. Je note ça dans mon carnet.`:'Zéro. On va dire que c’était l’échauffement.',m?'joie':'triste'];return[k,!m?'Aucun point. Un record, dans son genre.':G.length>1?`Égalité entre ${liste(G.map(p=>p.name))} ! Il faut une revanche.`:pige(GAGNE,k+G[0].id).replaceAll('{n}',G[0].name),m?'joie':'triste']}
    if(g.ph==='reveal'){
      if(v.jeu==='quidenous'){const E=g.elus||[];return[k,E.length===1?pige(['{n}, le peuple a parlé.','{n} ! Je l’aurais parié.','Aucune surprise : {n}.'],k).replace('{n}',nom(E[0])):E.length?`${liste(E.map(nom))} à égalité. Le débat est ouvert.`:'Aucune majorité. Vous n’êtes d’accord sur rien, c’est beau.',E.length?'joie':'pense']}
      if(v.jeu==='intrus')return[k,g.elu===g.x?`${nom(g.x)} se fait démasquer ! Quel flair, on dirait des loups.`:`${nom(g.x)} se promenait parmi vous, et personne n’a rien vu.`,g.elu===g.x?'joie':'triste'];
      const o=g.gain||{},W=P.filter(p=>o[p.id]),c=p=>p.partie,m=Math.max(...P.map(c)),A=P.filter(p=>c(p)===m),l=A.length===1&&m>0?A[0]:null,change=l&&avant.n===v.code+v.jeu&&avant.l&&avant.l!==l.id;if(l)avant={n:v.code+v.jeu,l:l.id};
      if(un)return[k,W.length?pige(['Bien vu. Continue comme ça.','Exact ! Le public est debout.','Tu avais la réponse au bout de la patte.'],k):pige(['Eh non. On ne dira rien à personne.','Raté. Ça arrive aux meilleurs, et à toi aussi.'],k),W.length?'joie':'triste'];
      if(change)return[k,pige(TETE,k).replace('{n}',l.name),'joie'];
      if(!W.length)return[k,v.jeu==='croquis'?'Personne n’a trouvé. L’artiste était en avance sur son temps.':pige(AUCUN,k),'triste'];
      if(W.length===P.length&&v.jeu!=='croquis')return[k,g.t==='estime'?'Pas mal, pas mal. Les plus précis se reconnaîtront.':pige(TOUS,k),'joie'];
      if(W.length===1)return[k,pige(SEUL,k).replace('{n}',W[0].name),'joie'];
      const Q=P.filter(p=>c(p)===Math.min(...P.map(c)));if(g.i>2&&Q.length===1&&hach(k)%4===0)return[k,pige(DERN,k).replace('{n}',Q[0].name),'pense'];
      return[k,pige(DES,k).replace('{l}',W.length>3?`${W.length} d’entre vous`:liste(W.map(p=>p.name))),'joie']}
    /* pendant la question */
    if(v.jeu==='quiz')return[k,g.dbl?'Dernière question, les points sont doublés. Tout peut basculer !':pige(QU[g.t],k),'question'];
    if(v.jeu==='blindtest')return g.ph==='ecoute'?[k,pige(['Chut… écoutez.','Tu le connais, ce morceau. Mais si, tu le connais.','Le premier qui trouve rafle la mise.'],k),'pense']:[k,g.ph==='prepa'?'Un instant, je fouille dans ma collection de vinyles.':'Silence sur le plateau…','question'];
    if(v.jeu==='croquis')return[k,g.ph==='choix'?`${nom(g.s)} choisit son mot. Taillez les crayons.`:`${nom(g.s)} dessine. À vous de deviner !`,'question'];
    if(v.jeu==='intrus')return[k,g.ph==='indice'?pige(['{n}, un indice. Un seul mot, et pas trop voyant.','À toi {n}. Sois subtil, pour une fois.','{n}, on t’écoute.'],k+g.ind.length).replace('{n}',nom(g.s)):g.ph==='vote'?'L’heure du vote. Qui ment sans le savoir ?':`${nom(g.x)}, une dernière chance : quel était leur mot ?`,g.ph==='vote'?'pense':'question'];
    if(v.jeu==='menteurs')return[k,g.ph==='ecrire'?`« ${g.mot} ». Ça existe, je le jure. Inventez-moi une définition.`:'Une seule est vraie. Les autres sont signées par vos amis.',g.ph==='ecrire'?'question':'pense'];
    if(v.jeu==='connais')return[k,pige(['{n} sur la sellette ! Les autres, devinez.','Que répondrait {n} ? Vous avez intérêt à le savoir.'],k).replace('{n}',nom(g.s)),'question'];
    if(v.jeu==='quidenous')return[k,pige(['Un nom, vite. Et pas forcément le tien.','Votez avec le cœur. Ou avec rancune.','Soyez honnêtes, personne ne vous regarde. Sauf moi.'],k),'pense'];
    return null}
  /* écrit la réplique lettre par lettre, et la fait articuler */
  function dire(t,h='neutre'){const z=$('#dit');t=insec(t);if(!z||t===dit)return;dit=t;clearInterval(fin);const s=Math.min(4.2,t.length*.042);window.DECOR&&DECOR.croc(h,s);
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){z.textContent=t;return}
    z.innerHTML=[...t].map(c=>`<i>${esc(c)}</i>`).join('');const L=z.children;let i=0;const d=Date.now();fin=setInterval(()=>{const n=Math.min(L.length,Math.ceil((Date.now()-d)/s/1000*L.length));for(;i<n;i++)L[i].className='v';if(n%4===0&&n<L.length)SFX.parler();if(n>=L.length){clearInterval(fin);z.textContent=t}},33)}
  function suivre(v,page,neuf){let r;
    if(v)r=replique(v);else if(page==='accueil')r=['accueil',ACCUEIL[tri=tri||1+hach(String(Date.now()))%3,tri-1],'accueil'];else return;
    if(!r)return;const k=v&&!v.g?`L${r[0].replace(/\d+$/,'')}#${v.players.length}#`:r[0];if(k===cle)return;cle=k;dire(r[1],r[2]);
    if(v&&v.g&&neuf&&window.DECOR){if(v.g.ph==='reveal'){DECOR.pouls(1);if(v.g.gain&&v.g.gain[v.moi])DECOR.fete()}if(v.g.ph==='fin'){DECOR.pouls(1.4);DECOR.fete(true)}}}
  addEventListener('decor',()=>{const t=dit;dit='';if(t)dire(t,'accueil')});
  return{suivre,dire(t,h){cle='x'+t;dire(t,h)}};
})();
