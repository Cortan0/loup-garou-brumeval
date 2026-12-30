/* ====== Les grands classiques : la partie, tenue par l'hôte ====== six duels qui partagent tout, sauf leurs règles (classiques-regles.js).
   Deux joueurs s'affrontent, les autres regardent : le gagnant reste, le suivant prend la place du perdant. Seul, on joue contre l'ordinateur,
   qui prend la tête de Midi (facile), des deux (moyen) ou de Minuit (difficile). Les robots du salon jouent aussi, au niveau choisi.

   g : J les deux joueurs (J[0] commence), E la partie en cours, k le nombre de coups joués, D le dernier coup, N la partie notée,
   T le temps qu'il reste à chacun au début du tour, F l'ordre de passage, res le résultat de la partie. Un coup reçu n'est joué que s'il est dans coups(E).
   L'écran est dans classiques-vues.js. */
const ORDI=id=>/^ordi-/.test(id),ORDIS=['Midi','Midi et Minuit','Minuit'];
/* la réflexion se fait dans un Worker, pour que l'écran reste fluide ; sans Worker, elle se fait ici, plus courte */
const PENSEUR=(()=>{
  let w=null,mort=false,n=0;const A={};
  const ouvrir=()=>{if(w||mort)return;try{w=new Worker(URL.createObjectURL(new Blob([`var R=(${MOTEUR.toString()})();onmessage=function(e){var d=e.data;postMessage({n:d.n,c:R.penser(d.jeu,d.E,d.niv,d.ms)})}`],{type:'text/javascript'})));
      w.onmessage=e=>{const f=A[e.data.n];delete A[e.data.n];if(f)f(e.data.c)};
      w.onerror=()=>{mort=true;w=null;for(const k in A){const f=A[k];delete A[k];f(null)}}}catch(e){mort=true}};
  return(jeu,E,niv,ok)=>{ouvrir();const sans=()=>setTimeout(()=>ok(REGLES.penser(jeu,E,niv,500)),30);if(!w)return sans();A[++n]=c=>c?ok(c):sans();w.postMessage({n,jeu,E,niv,ms:1300})}
})();

const CLASSIQUE=(cle,o)=>{const G=REGLES[cle];
  JEUX[cle]={n:o.n,qui:o.qui,d:o.d,regles:o.regles,min:2,solo:true,seuil:true,inconnus:true,inconnusMax:2,muetSon:true,classique:true,camps:o.camps,nulle:o.nulle,
    opts:{niv:1,pend:-1,n:0},
    champs:(x,h)=>champ('niv','Ordinateur et robots',x.niv,[[0,'Midi, facile'],[1,'Les deux, moyen'],[2,'Minuit, difficile']],h)+
      champ('pend','Temps par joueur',x.pend,[[-1,`Entre amis : ${o.min} min`],[0,'Sans limite'],[3,'3 min'],[5,'5 min'],[10,'10 min'],[20,'20 min']],h)+
      (S.view.players.filter(p=>p.on).length>1?champ('n','Parties',x.n,[[0,'Selon les joueurs'],[1,'1'],[3,'3'],[5,'5'],[7,'7']],h):''),

    start(h,x){const L=joueurs(h).map(p=>p.id),F=[...shuffle(L.filter(i=>!isBot(i))),...shuffle(L.filter(isBot))];
      h.g={i:0,n:F.length<2?1:x.n||(F.length>2?F.length:1),F,o:x,J:[],serie:rid(5)};this.nouvelle(h)},
    /* une nouvelle partie : les deux premiers de la file */
    nouvelle(h){const g=h.g,L=joueurs(h).map(p=>p.id);g.F=g.F.filter(i=>L.includes(i)).concat(L.filter(i=>!g.F.includes(i)));if(!g.F.length)return finJeu(h);
      const J=g.F.length<2?[g.F[0],'ordi-'+g.o.niv]:g.F.slice(0,2),av=g.J;
      /* les mêmes deux joueurs changent de camp */
      if(J.every(i=>av.includes(i))&&av.length)J.splice(0,2,av[1],av[0]);else shuffle(J);
      const seul=J.some(ORDI),min=+g.o.pend===-1?(seul||J.some(isBot)?0:o.min):+g.o.pend;
      Object.assign(g,{i:g.i+1,J,E:G.debut(),k:0,D:null,N:[],av:[],T:min?[min*6e4,min*6e4]:null,nul:null,abs:{},res:null,gain:null,seul});delete g.att;
      if(cle==='navale'){J.forEach((id,j)=>{if(ORDI(id)||isBot(id))g.E.f[j]=G.hasard()});return phase('place',seul?0:90000)}
      this.tour(h)},
    tour(h){const g=h.g;g.deb=Date.now();phase('coup',g.T?Math.max(1,g.T[g.E.t]):0)},
    coup(h,c){const g=h.g,E=g.E,F=G.jouer(E,c),t=E.t;
      if(g.T)g.T[t]=Math.max(0,g.T[t]-(Date.now()-g.deb));
      if(g.seul){g.av.push([E,g.D]);if(g.av.length>60)g.av.shift()}
      if(G.ecrire)g.N.push(G.ecrire(E,c,F));
      g.D=Object.assign({},c,{t});delete g.D.o;if(cle==='navale'){const x=E.f[1-t].find(b=>G.cases(b).includes(c.ch[0]));g.D.x=!!x;g.D.co=!!x&&G.coule(x,F.tirs[1-t])}
      if(g.nul&&g.nul!==g.J[t])g.nul=null;
      g.E=F;g.k++;if(F.g!=null)this.conclure(h,F.g,F.r);else this.tour(h)},
    /* w : 0 ou 1, le camp gagnant ; -1 pour une nulle */
    conclure(h,w,r){const g=h.g;g.res={w,r};g.nul=null;delete g.att;g.gain={};const donner=(j,n)=>{const p=hj(g.J[j]);if(p){points(p,n);g.gain[p.id]=n}};
      if(w<0){donner(0,150);donner(1,150)}else donner(w,300);
      if(cle==='navale'&&g.E.g==null)g.E.g=w;
      /* le perdant repart en bout de file ; après une nulle, c'est le plus ancien des deux */
      const sort=w<0?g.F[0]:g.J[1-w];if(g.F.length>2)g.F=g.F.filter(i=>i!==sort).concat(sort);
      if(g.n===1)return finJeu(h);phase('reveal',25000)},
    next(h){const g=h.g;
      if(g.ph==='place')return this.commencer(h);
      if(g.ph==='coup'){if(g.T&&Date.now()-g.deb>=g.T[g.E.t]-60){const t=g.E.t;g.T[t]=0;
          /* au temps, un roi seul ne peut pas gagner */
          const nu=cle==='echecs'&&!g.E.b.some(p=>(t?p>0&&p<6:p<0&&p>-6));return this.conclure(h,nu?-1:1-t,'temps')}return}
      if(g.ph==='reveal')return g.i>=g.n?finJeu(h):this.nouvelle(h)},
    commencer(h){const f=h.g.E.f;[0,1].forEach(j=>{if(!f[j])f[j]=G.hasard()});this.tour(h)},

    tick(h){const g=h.g;if(!g.J||g.ph!=='coup'&&g.ph!=='place')return;
      /* un joueur parti a une minute pour revenir */
      let ch=false;g.J.forEach((id,j)=>{if(ORDI(id))return;const p=hj(id);if(p&&online(id)){if(g.abs[j]){delete g.abs[j];ch=true}return}
        if(!p)g.abs[j]=1;else if(!g.abs[j]){g.abs[j]=Date.now();ch=true}});
      const A=Object.keys(g.abs);if(A.length)g.att=1;else delete g.att;
      if(A.length&&Date.now()-Math.min(...A.map(j=>g.abs[j]))>60000){this.conclure(h,A.length>1?-1:1-A[0],'absent');return push()}
      if(ch)push();
      if(g.ph!=='coup')return;const id=g.J[g.E.t];if(!ORDI(id)&&!isBot(id))return;
      const q=[g.serie,g.i,g.k,g.av.length].join('/');if(this.pense===q)return;this.pense=q;const t0=Date.now();
      PENSEUR(cle,g.E,ORDI(id)?+id.slice(5):+g.o.niv,c=>setTimeout(()=>{if(this.pense!==q)return;if(H!==h||h.g!==g||g.ph!=='coup'||[g.serie,g.i,g.k,g.av.length].join('/')!==q||!c)return;
        /* la partie a pu être relue entre-temps : le coup est revérifié comme les autres */
        const L=G.coups(g.E),x=L.find(y=>G.cle(y)===REGLES.cle(c))||L[0];if(x){this.coup(h,x);push()}},Math.max(0,(cle==='navale'?950:750)-(Date.now()-t0))))},
    /* la page a été rechargée : la réflexion est à refaire, et la pendule ne compte pas l'absence */
    reprise(h){this.pense='';if(h.g.ph==='coup')this.tour(h)},
    pret:()=>true,

    act(h,p,a){const g=h.g,j=g.J.indexOf(p.id);if(j<0||g.ph!=='coup'&&g.ph!=='place')return false;
      if(a.t==='dmabandon')return this.conclure(h,1-j,'abandon');
      if(g.ph==='place'){if(a.t!=='dmflotte'||g.E.f[j]||!G.valide(a.v))return false;g.E.f[j]=a.v.map(x=>[x[0],x[1],x[2]]);if(g.E.f.every(Boolean))this.commencer(h);return}
      if(a.t==='dmcoup'){if(g.E.t!==j)return false;const c=G.coups(g.E).find(c=>G.cle(c)===a.v);if(!c)return false;return this.coup(h,c)}
      if(a.t==='dmnulle'&&o.nulle&&!isBot(g.J[1-j])&&!g.seul){if(g.nul===g.J[1-j])return this.conclure(h,-1,'accord');g.nul=p.id;return}
      if(a.t==='dmnon'&&g.nul===g.J[1-j]){g.nul=null;return}
      if(a.t==='dmretour'&&g.seul&&cle!=='navale'&&g.av.length){let i=g.av.length-1;while(i>=0&&g.av[i][0].t!==j)i--;if(i<0)return false;
        g.k-=g.av.length-i;g.N.length=Math.min(g.N.length,g.k);[g.E,g.D]=g.av[i];g.av.length=i;this.pense='';return this.tour(h)}
      return false},

    view(h,pid){const g=h.g,E=Object.assign({},g.E);delete E.h;const fini=!!g.res;
      /* la flotte d'en face reste cachée, sauf les bateaux coulés */
      if(E.f)E.f=E.f.map((F,j)=>!F?null:fini||g.J[j]===pid?F:g.ph==='place'?[]:F.map(b=>G.coule(b,E.tirs[j])?b:null));
      const v={i:g.i,n:g.n,encore:g.i<g.n,serie:g.serie,J:g.J,E,k:g.k,D:g.D,N:g.N,T:g.T,nul:g.nul,seul:g.seul,ret:g.av.length,F:g.F,res:g.res,gain:g.gain};
      if(g.ph==='place')v.ok=g.J.filter((_,j)=>g.E.f[j]);
      if(g.ph==='fin')v.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0]));return v},

    /* ====== Les écrans, communs aux six jeux ====== */
    avant:v=>DAMIER.avant(v),apres:v=>DAMIER.apres(v),render:v=>DAMIER.render(v),maj:v=>DAMIER.maj(v),main:(v,T)=>DAMIER.main(v,T),bravo:(v,n)=>DAMIER.bravo(v,n),
    bruit:(v,g)=>g.ph==='intro'?'intro':g.res&&(g.ph==='reveal'||g.ph==='fin')?(g.res.w<0?'neutre':v.ecran||g.J[g.res.w]===v.moi||!g.J.includes(v.moi)&&!ORDI(g.J[g.res.w])?'fin':'rate'):'',
    ecran:(v,g)=>DAMIER.ecran(v,g),
    /* pas de confettis quand c'est l'ordinateur qui gagne */
    apresFilm(f){const g=S.view&&S.view.g;if(g&&(!g.res||g.res.w>=0&&!ORDI(g.J[g.res.w])))f()}};
};
CLASSIQUE('echecs',{n:'Échecs',qui:'À 2, ou seul · 10 à 30 min',d:'Le roi des jeux, contre un ami ou contre Minuit.',camps:['Blancs','Noirs'],min:10,nulle:true,
  regles:'Touche une pièce, l’appli montre où elle peut aller. Attaque le roi adverse : s’il ne peut plus s’échapper, c’est échec et mat. Roque, prise en passant et promotion sont là. Vous êtes plus de deux ? Le gagnant reste, le suivant prend la place du perdant.'});
CLASSIQUE('dames',{n:'Dames',qui:'À 2, ou seul · 10 à 20 min',d:'Le grand damier de cent cases, règles françaises.',camps:['Blancs','Noirs'],min:10,nulle:true,
  regles:'Les pions avancent en diagonale et prennent en sautant, en avant comme en arrière. Prendre est obligatoire, et il faut prendre le plus de pièces possible. Un pion qui finit son coup au bout devient une dame, et la dame traverse tout le damier. Qui n’a plus de coup a perdu.'});
CLASSIQUE('reversi',{n:'Reversi',qui:'À 2, ou seul · 10 min',d:'Encadre les pions d’en face, ils passent dans ton camp.',camps:['Noirs','Blancs'],min:5,
  regles:'Pose un pion pour prendre en tenaille une ligne de pions adverses, dans n’importe quel sens : ils se retournent et passent dans ton camp. Sans coup possible, on passe son tour. Quand plus personne ne peut jouer, le plus grand nombre de pions l’emporte. Les coins ne se reprennent jamais.'});
CLASSIQUE('quatre',{n:'Quatre à la suite',qui:'À 2, ou seul · 5 min',d:'Quatre jetons alignés, et c’est gagné.',camps:['Soleils','Lunes'],min:3,
  regles:'Chacun son tour, lâche un jeton dans une colonne : il tombe tout en bas. Le premier qui en aligne quatre, en ligne, en colonne ou en diagonale, a gagné. Surveille aussi ce que l’autre prépare.'});
CLASSIQUE('moulin',{n:'Le moulin',qui:'À 2, ou seul · 10 min',d:'Vieux comme Rome : aligne trois pions, prends-en un.',camps:['Rouges','Bleus'],min:5,nulle:true,
  regles:'Posez d’abord vos neuf pions chacun, puis faites-les glisser le long des traits. Trois pions alignés forment un moulin : retire alors un pion adverse, mais pas dans un moulin s’il y en a un autre à prendre. Réduit à trois pions, on vole n’importe où. À deux pions, ou bloqué, on a perdu.'});
CLASSIQUE('navale',{n:'La bataille navale',qui:'À 2, ou seul · 10 min',d:'Cache ta flotte, et trouve celle d’en face.',camps:['Flotte rouge','Flotte jaune'],min:5,
  regles:'Placez vos cinq bateaux en secret, puis tirez chacun votre tour sur la mer d’en face. À l’eau, la main passe. Touché, on rejoue ! Le premier qui coule toute la flotte adverse a gagné.'});
