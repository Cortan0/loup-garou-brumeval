/* ====== Le conteur de Brumeval ====== trois voix enregistrées (outils/voix.py) racontent la partie de loup-garou (jeux/brumeval-vues.js).
   C : le Conteur, vieil homme au coin du feu. V : la Veilleuse, qui guette le village. W : les loups.
   Un récit est une suite de [qui, phrase]. Aucun prénom n'est dit, ils s'affichent à l'écran.
   Après un changement de texte, relancer outils/voix.py. */
const NOMBRE=['','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf','vingt'];
const RECIT={
  essai:[['C','Bonsoir. Je suis le conteur de Brumeval.'],['V','Et moi, la Veilleuse. Je garde la lanterne.'],['W','Et nous… nous avons faim.']],
  debut:[
    [['C','Il était une fois, au creux d’une vallée que la brume ne quitte jamais, un village nommé Brumeval.'],['C','On y vivait de peu : le pain du four, le bois de la forêt, et les longues veillées au coin du feu.'],['V','Mais depuis quelques lunes, des hurlements montent des sapins. Et chaque matin, une porte reste close.'],['C','Les anciens le murmurent : des loups-garous se cachent parmi les villageois.'],['C','Le jour, ils ont votre visage.'],['W','La nuit, nous avons faim.']],
    [['C','Approchez. Rapprochez-vous du feu, la nuit sera longue.'],['C','Voici l’histoire de Brumeval, un village si petit que la carte l’a oublié.'],['V','La lune, elle, ne l’a jamais oublié. Quand elle est pleine, on barre les portes et on compte les enfants.'],['C','Car des loups-garous vivent ici. Ils achètent leur pain, ils disent bonjour.'],['W','Et nous connaissons vos prénoms.']],
    [['V','Vous entendez ? Le vent est tombé. Même la rivière se tait.'],['C','À Brumeval, ce silence-là n’annonce rien de bon.'],['C','Il y a un mois, un berger n’est pas rentré. Puis un second. On a retrouvé leurs lanternes, encore allumées.'],['V','Les traces allaient de la forêt jusqu’aux maisons. Aucune ne repartait.'],['W','Pourquoi repartir ? On est si bien, chez vous.']]],
  defense:['C','Heureusement, le village n’est pas sans défense.'],
  pouvoir:{voyante:['V','Une voyante lit dans les âmes.'],sorciere:['V','Une sorcière garde deux potions sous sa cape.'],garde:['C','Un garde veille sur les portes.'],chasseur:['C','Un chasseur a juré de ne jamais partir seul.'],cupidon:['V','Cupidon a déjà tendu son arc.'],petitefille:['V','Une petite fille espionne, le nez à la fenêtre.'],ancien:['C','Un ancien a survécu à tout, même aux loups.'],renard:['V','Un renard a le nez plus fin que tout le monde.'],corbeau:['V','Un corbeau glisse des lettres sous les portes.'],ours:['C','Un montreur d’ours dort près de sa bête.'],idiot:['C','Et l’idiot du village n’est peut-être pas si idiot.']},
  table:n=>['C',`Ce soir, vous êtes ${NOMBRE[n]} autour du feu.`],
  loups:n=>['V',n>1?`${NOMBRE[n][0].toUpperCase()+NOMBRE[n].slice(1)} d’entre vous ne sont pas ceux qu’ils prétendent être.`:'L’un d’entre vous n’est pas celui qu’il prétend être.'],
  carte:['C','Découvrez votre carte en secret. Et que la lune vous soit clémente.'],
  nuit1:[
    [['C','La nuit tombe sur Brumeval. Les volets se ferment, les chandelles s’éteignent une à une.'],['V','Que ceux qui ont un pouvoir s’éveillent, et agissent en silence.'],['W','Et nous, choisissons notre proie.']],
    [['V','Voici la première nuit. Je lève ma lanterne, et je ne vois que la brume.'],['C','Le village s’endort. Pas tout le monde, hélas.'],['W','Enfin. Cela sent la chair fraîche.']]],
  nuit:[
    [['C','La nuit retombe sur Brumeval. La brume monte du ruisseau et avale les chemins.'],['V','Que chacun joue son tour, sans un bruit.']],
    [['V','Encore une nuit. Quelque part dans la forêt, un hurlement répond à la lune.'],['W','C’est nous. Bonne nuit.']],
    [['C','Le village s’endort. Mais certains font seulement semblant.'],['V','Je guette. Jouez votre tour.']],
    [['C','On souffle les bougies. On vérifie le verrou, deux fois.'],['W','Un verrou. Comme c’est mignon.']],
    [['V','La lune est haute, les chiens se taisent. Ce n’est pas bon signe.'],['C','Que chacun joue son tour.']],
    [['C','Une nuit de plus. Il y a moins de fenêtres éclairées qu’hier.'],['W','Et demain, une de moins.']]],
  sorciere:[
    [['V','La Sorcière s’éveille. Elle sait qui les loups ont choisi.'],['C','Va-t-elle sauver cette âme ?']],
    [['C','Dans une cabane au bord du marais, un chaudron frémit.'],['V','Sorcière, deux potions t’attendent. L’une sauve, l’autre tue.']],
    [['V','Une ombre traverse le village, une fiole dans chaque main.'],['C','La Sorcière hésite. Et la nuit retient son souffle.']]],
  aube1:[
    [['C','Le jour se lève sur Brumeval, et une porte reste close.'],['V','Cette nuit, l’un des nôtres nous a quittés.']],
    [['V','Le coq a chanté. J’ai frappé à chaque porte. Une seule est restée muette.'],['C','Le village pleure l’un des siens.']],
    [['C','L’aube est grise. Sur le seuil d’une maison, des traces de griffes.'],['V','Il est trop tard. Nous n’avons rien pu faire.']],
    [['V','J’ai trouvé une lanterne renversée, et plus personne à côté.'],['W','C’était délicieux. Merci beaucoup.']]],
  aubeN:[
    [['C','Le jour se lève sur Brumeval, et plusieurs portes restent closes.'],['V','La nuit a été terrible. Comptez-vous.']],
    [['V','Le coq a chanté, mais trop de voix manquent à l’appel.'],['C','Le village n’avait pas connu une telle nuit depuis longtemps.']]],
  aube0:[
    [['C','Le jour se lève sur Brumeval. Le coq chante, les portes s’ouvrent.'],['V','Et, miracle, personne ne manque à l’appel.']],
    [['V','L’aube est grise, mais tout le monde est là.'],['W','Nous sommes repartis le ventre vide. Cela ne se reproduira pas.']],
    [['C','Ce matin, le boulanger a compté ses clients. Le compte est bon.'],['V','Profitez-en. Cela ne durera pas.']]],
  etait:r=>['C',`C’était ${ARTICLE[r]}.`],
  parmi:r=>['C',`Parmi les victimes, ${ARTICLE[r]}.`],
  aussi:r=>['V',`Et puis, ${ARTICLE[r]}.`],
  chagrin:['V','Et un cœur s’est arrêté, de chagrin.'],
  ours:[
    [['V','Écoutez. Dans sa cage, l’ours grogne. Un loup dort tout près de son maître.']],
    [['C','L’ours a grogné toute la nuit. Son maître a un loup pour voisin.']]],
  lettre:[
    [['V','Une lettre sans signature était clouée sur la place. Elle accuse l’un de vous.']],
    [['C','Un corbeau a laissé tomber une lettre. Deux voix pèsent déjà sur quelqu’un.']]],
  duel:[
    [['C','Égalité. Les accusés ont encore un instant pour se défendre.'],['V','Puis vous voterez de nouveau. Entre eux seulement.']],
    [['V','Le village est coupé en deux. Accusés, plaidez votre cause.'],['W','Nous adorons ce moment.']]],
  gracie:[
    [['C','On retourne la carte. C’est l’Idiot du village ! On ne condamne pas l’Idiot.'],['V','Il reste parmi nous. Mais il ne votera plus.']]],
  calme:[
    [['C','La nuit tombe sur Brumeval. La première est toujours la plus douce.'],['V','Que ceux qui ont un pouvoir s’éveillent, et agissent en silence.'],['W','Ce soir, nous faisons seulement connaissance.']]],
  capitaine:[
    [['C','Avant toute chose, le village doit choisir son capitaine.'],['V','Sa voix comptera double. Choisissez bien.']],
    [['V','Il faut quelqu’un pour tenir la lanterne et trancher les querelles.'],['C','Élisez votre capitaine. Sa voix comptera double.']]],
  debat:[
    [['C','Le débat est ouvert. Accusez, défendez-vous. Mentez, s’il le faut.']],
    [['C','Que le débat commence. Les loups sont parmi vous, et ils vous écoutent.'],['W','Avec beaucoup d’intérêt.']],
    [['V','Parlez. Chaque mot compte. Chaque silence aussi.']],
    [['C','Regardez bien vos voisins. L’un d’eux a mal dormi.'],['V','Et ce n’est pas à cause du vent.']],
    [['V','Tout le monde se dit innocent. C’est curieux, les loups aussi.']]],
  vote:[
    [['C','Le temps est écoulé. Que chacun désigne celui qu’il croit coupable.']],
    [['V','Nous avons assez parlé. Que chacun lève la main.']],
    [['C','L’heure du jugement a sonné. Votez en votre âme et conscience.'],['W','Ou au hasard. Cela nous va aussi.']]],
  condamne:[
    [['C','Le village a tranché. La sentence est sans appel.']],
    [['V','Les voix sont comptées. Une silhouette s’éloigne dans la brume.']],
    [['C','Brumeval a parlé. Le condamné quitte la place, sans se retourner.']]],
  grace:[
    [['C','Les voix se partagent. Personne ne sera éliminé aujourd’hui.']],
    [['V','Le village hésite, et se tait. Aucun condamné ce soir.'],['W','Merci bien.']]],
  innocent:[['V','Un innocent. Le village vient de se tromper.'],['V','Ce n’était pas un loup. Quelqu’un, ici, sourit en silence.']],
  loupmort:[['V','Un loup de moins. On respire un peu mieux.'],['W','Tu nous le paieras.']],
  chasseur:[
    [['C','Le Chasseur s’effondre. Mais sa main trouve encore son fusil.'],['V','Il emporte quelqu’un avec lui.']],
    [['V','On ne tue pas un chasseur sans en payer le prix.'],['C','Il lui reste une cartouche.']]],
  tir:[
    [['C','Un coup de feu résonne dans la vallée. Quelqu’un tombe à son tour.']],
    [['V','Le coup est parti. Et l’écho met longtemps à se taire.']]],
  succession:[
    [['C','Le capitaine, dans un dernier souffle, désigne son successeur.']],
    [['V','La lanterne du capitaine vacille. À qui va-t-il la confier ?']]],
  fin:{
    loups:[[['W','Les loups ont gagné.'],['C','Brumeval s’éteint dans un dernier hurlement.']],[['C','Il n’y a plus de lumière à Brumeval. Les loups ont gagné.'],['W','Au village suivant.']]],
    village:[[['C','Le village a gagné. Plus un loup ne rôde à Brumeval.'],['V','J’éteins ma lanterne. Dormez tranquilles.']],[['V','C’est fini. Le dernier loup est tombé, le village a gagné.'],['C','On raconte encore cette histoire, les soirs de brume.']]],
    amoureux:[[['V','Les amoureux ont gagné.'],['C','Seuls au monde, ils se tiennent la main au lever du jour.']]],
    loupblanc:[[['W','Le Loup blanc a gagné.'],['C','Il a trahi les siens. Désormais, il règne seul sur Brumeval.']]],
    personne:[[['C','Personne n’a gagné. Brumeval est désert.'],['V','Il ne reste que la brume.']]]}
};
const ARTICLE={loupnoir:'le Loup noir',loup:'un loup-garou',villageois:'un simple villageois',voyante:'la Voyante',sorciere:'la Sorcière',garde:'le Garde',chasseur:'le Chasseur',cupidon:'Cupidon',petitefille:'la Petite fille',ancien:'l’Ancien',loupblanc:'le Loup blanc',renard:'le Renard',corbeau:'le Corbeau',ours:'le Montreur d’ours',idiot:'l’Idiot du village'};
/* toutes les phrases à enregistrer */
const toutLeRecit=()=>{const L=[],va=x=>{if(Array.isArray(x))typeof x[0]==='string'&&x.length===2&&/^[CVW]$/.test(x[0])?L.push(x):x.forEach(va);else if(x&&typeof x==='object')Object.values(x).forEach(va)};
  va(RECIT);for(let n=4;n<=20;n++)L.push(RECIT.table(n));for(let n=1;n<=6;n++)L.push(RECIT.loups(n));for(const r in ARTICLE)L.push(RECIT.etait(r),RECIT.parmi(r),RECIT.aussi(r));return L};

/* tout le monde entend la même version : elle dépend du code, de l'étape et de la nuit */
const version=(k,v)=>{const L=RECIT[k],n=[...((v.code||'solo')+k)].reduce((s,c)=>s*31+c.charCodeAt(0)>>>0,7);return L[(n+(v.g&&v.g.nuit||0))%L.length]};
/* ce que l'on raconte à une étape de la partie : [phrases, son du village, attente avant de parler en ms] */
function raconter(v){
  const g=v.g,role=id=>{const p=g.J.find(q=>q.id===id);return p&&p.r&&!g.tout||p&&p.r&&g.o.montre==='oui'?p.r:null};
  const qui=L=>{const r=L.map(m=>role(m.id)).filter(Boolean);return!r.length?[]:L.length===1?[RECIT.etait(r[0])]:r.map((x,i)=>i?RECIT.aussi(x):RECIT.parmi(x))};
  const chagrin=(g.morts||[]).some(m=>m.k==='chagrin')?[RECIT.chagrin]:[];
  switch(g.ph){
    case 'conte':return[version('debut',v),'feu',2600];
    case 'role':{const c=g.c,pw=shuffleStable(Object.keys(RECIT.pouvoir).filter(r=>c[r]),v.code).slice(0,4),n=g.J.length;return[[RECIT.defense,...pw.map(r=>RECIT.pouvoir[r]),...(n>3&&n<21?[RECIT.table(n)]:[]),RECIT.loups(LG.nbLoups(c)),RECIT.carte],'',500]}
    case 'nuit':return g.nuit>1?[version('nuit',v),'nuit',3200]:[g.o.calme?RECIT.calme[0]:version('nuit1',v),'loups',3200];
    case 'sorciere':return[version('sorciere',v),'potion',1300];
    case 'aube':return[[...(g.morts.length?[...version(g.morts.length>1?'aubeN':'aube1',v),...qui(g.morts),...chagrin]:version('aube0',v)),...(g.ours?version('ours',v):[]),...(g.lettre?version('lettre',v):[])],g.morts.length?'glas':'aube',3400];
    case 'capitaine':return[version('capitaine',v),'',300];
    case 'debat':return[version('debat',v),'',300];
    case 'vote':return g.duel?[version('duel',v),'marteau',1200]:[version('vote',v),'marteau',1200];
    case 'verdict':{const t=LG_VERDICT(g);if(g.gracie)return[[...version('condamne',v),...RECIT.gracie[0]],'glas',t];if(!g.out)return[version('grace',v),'',t];
      const r=role(g.out);return[[...version('condamne',v),...qui(g.morts),...chagrin,...(!r||g.morts.length>1?[]:LG_ROLES[r].camp!=='village'?RECIT.loupmort:[RECIT.innocent[g.nuit%2]])],'glas',t]}
    case 'chasseur':return[version('chasseur',v),'',300];
    case 'tir':return[[...version('tir',v),...qui(g.morts),...chagrin],'tir',1900];
    case 'succession':return[version('succession',v),'',300];
    case 'fin':{const L=RECIT.fin[g.w]||RECIT.fin.personne;return[L[g.nuit%L.length],['loups','loupblanc','personne'].includes(g.w)?'loups':'victoire',2600]}
  }
}
const shuffleStable=(L,c)=>L.map((x,i)=>[x,([...(c+x)].reduce((s,k)=>s*31+k.charCodeAt(0)>>>0,7))]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]);
/* les voix tombent une à une avant la sentence */
const LG_VERDICT=g=>900+Object.keys(g.voix||g.compte||{}).length*420+900;
