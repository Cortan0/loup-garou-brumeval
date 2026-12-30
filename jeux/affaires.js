/* ====== Les affaires ====== le contenu et la fabrique d'enquêtes du jeu « Le fin mot de l'affaire » (jeux/enquete.js).
   Une affaire n'est jamais écrite d'avance : AFFAIRE.creer() tire un lieu, des suspects et une soirée, puis choisit les indices.
   Les règles du monde, que tout indice respecte :
   - à chaque heure, chaque suspect est dans une pièce ; le vol a lieu à l'une des heures, sauf la dernière, dans la pièce LIEUX[..].p[0] ;
   - à l'heure du vol, le coupable y est seul ; une heure plus tard, il cache le butin dans la pièce où il se trouve, une autre ;
   - les innocents disent la vérité, le coupable ment sur l'heure du vol ; les pièces à conviction ne mentent jamais.
   Avant de servir une affaire, la fabrique vérifie qu'elle n'a qu'une solution (qui, quand, où), que chaque indice retenu est utile,
   et que chaque conclusion tient en peu d'indices. Les gens, les lieux et les textes sont à nous : ne rien reprendre d'un jeu du commerce. */
/* un lieu : n le nom, d la situation, p les pièces [nom, « dans la pièce », mot court, dessin], m les métiers [au féminin, au masculin], b les butins [butin, aveu] */
const LIEUX=[
  {k:'theatre',n:'Le théâtre du Grand Rideau',d:'Soir de première. La salle applaudit, les coulisses chuchotent.',
    p:[['la loge','dans la loge','Loge','etoile'],['le bar','au bar','Bar','verre'],['la scène','sur la scène','Scène','rideau'],['le balcon','au balcon','Balcon','balustre'],['le vestiaire','au vestiaire','Vestiaire','cintre'],['l’atelier','à l’atelier','Atelier','ciseaux']],
    m:[['la soprano','le ténor'],['la souffleuse','le souffleur'],['la costumière','le costumier'],['l’ouvreuse','l’ouvreur'],['la critique','le critique'],['la doublure','la doublure'],['la pianiste','le pianiste'],['la machiniste','le machiniste']],
    b:[['le collier de la diva','Il était faux, comme ses larmes au troisième acte. Je voulais seulement le prouver.'],['le manuscrit du dernier acte','Mon personnage mourait à la page douze. J’ai corrigé la page douze.'],['la perruque porte-bonheur','Dix ans que je joue sans applaudissements. Je voulais savoir si ça venait des cheveux.'],['la caisse de la soirée','Je comptais la rendre demain, avec un pourboire.']]},
  {k:'train',n:'Le rapide de minuit',d:'Un train de nuit, de la neige sur la voie, et personne ne peut descendre.',
    p:[['le fourgon','dans le fourgon','Fourgon','malle'],['le salon','au salon','Salon','fauteuil'],['la locomotive','dans la locomotive','Loco','roue'],['le wagon-lit','au wagon-lit','Lits','lune'],['le wagon-bar','au wagon-bar','Bar','verre'],['le toit','sur le toit','Toit','girouette']],
    m:[['la contrôleuse','le contrôleur'],['la romancière','le romancier'],['la mécanicienne','le mécanicien'],['la violoniste','le violoniste'],['la représentante en boutons','le représentant en boutons'],['l’héritière','l’héritier'],['la cuisinière','le cuisinier'],['la championne d’échecs','le champion d’échecs']],
    b:[['la valise à double fond','Il n’y avait qu’un sandwich, dans le double fond. Un très bon sandwich.'],['le violon de poche','Il jouait la même valse depuis la gare de départ. J’ai agi pour le bien de tous.'],['la montre du chef de gare','Si le temps s’arrête, personne n’arrive en retard. C’était ça, mon plan.'],['le sac du courrier','J’avais posté une lettre que je regrettais. J’ai dû prendre tout le sac.']]},
  {k:'paquebot',n:'Le paquebot Mirabelle',d:'Troisième nuit en mer, bal du commandant, et une houle à renverser les flûtes.',
    p:[['la cabine','dans la cabine','Cabine','ancre'],['le pont','sur le pont','Pont','bouee'],['la salle de bal','dans la salle de bal','Bal','note'],['la cuisine','en cuisine','Cuisine','toque'],['la piscine','à la piscine','Piscine','vague'],['la cale','à la cale','Cale','tonneau']],
    m:[['la chanteuse','le chanteur'],['la maîtresse-nageuse','le maître-nageur'],['la cheffe pâtissière','le chef pâtissier'],['l’exploratrice','l’explorateur'],['la danseuse mondaine','le danseur mondain'],['la radio de bord','le radio de bord'],['la passagère du 12','le passager du 12'],['la médecin de bord','le médecin de bord']],
    b:[['la boussole du commandant','On tourne en rond depuis mardi. Il fallait bien que quelqu’un prenne les choses en main.'],['la carte au trésor','Le trésor, c’était un bon de réduction. J’ai pleuré dans la chaloupe.'],['le perroquet empaillé','Il me regardait. Toute la traversée, il me regardait.'],['la coupe du bal','J’ai dansé trois nuits avec une ampoule au pied. Cette coupe était à moi.']]},
  {k:'musee',n:'Le musée des Choses perdues',d:'Vernissage sous la pluie. Petits fours, grands discours, et une vitrine de trop.',
    p:[['la galerie','dans la galerie','Galerie','cadre'],['le jardin','au jardin','Jardin','feuille'],['la réserve','à la réserve','Réserve','caisse'],['la boutique','à la boutique','Boutique','sac'],['le hall','dans le hall','Hall','colonne'],['le toit','sur le toit','Toit','girouette']],
    m:[['la conservatrice','le conservateur'],['la gardienne','le gardien'],['la peintre','le peintre'],['la collectionneuse','le collectionneur'],['la guide','le guide'],['la restauratrice de tableaux','le restaurateur de tableaux'],['la mécène','le mécène'],['la journaliste','le journaliste']],
    b:[['le gant de la main gauche','J’ai le droit. Depuis onze ans, j’ai le droit, et il me manquait le gauche.'],['le petit tableau penché','Il penchait. Je voulais juste le redresser, et puis tout s’est enchaîné.'],['la clé qui n’ouvre rien','Elle ouvre ma cave. Je l’ai perdue en mars, et je dors à l’hôtel.'],['le parapluie de l’impératrice','Il pleuvait. Vous auriez demandé, vous ?']]},
  {k:'hotel',n:'L’hôtel de la Dernière Neige',d:'La route est coupée, le téléphone aussi. Il reste du chocolat chaud et des soupçons.',
    p:[['le bureau','dans le bureau','Bureau','coffre'],['le salon','au salon','Salon','fauteuil'],['la cuisine','en cuisine','Cuisine','toque'],['la cave','à la cave','Cave','tonneau'],['le grenier','au grenier','Grenier','malle'],['la véranda','sous la véranda','Véranda','feuille']],
    m:[['la patronne','le patron'],['la monitrice de ski','le moniteur de ski'],['la femme de chambre','le valet de chambre'],['la touriste égarée','le touriste égaré'],['la guide de montagne','le guide de montagne'],['la veuve joyeuse','le veuf joyeux'],['la fromagère','le fromager'],['la météorologue','le météorologue']],
    b:[['le livre d’or','J’y avais laissé un avis, en 2009. La jeunesse est cruelle, surtout avec la soupe.'],['la clé de la chambre 13','On me répète qu’elle n’existe pas. Je voulais prendre une photo.'],['la recette de la fondue','Il y a un ingrédient secret. C’est du fromage. J’ai tout risqué pour du fromage.'],['la cloche du concierge','Dring, dring, dring, toute la journée. Le silence n’a pas de prix.']]},
  {k:'imprimerie',n:'L’imprimerie Grosse Encre',d:'On boucle l’affiche du siècle avant l’aube. L’encre est fraîche, les nerfs aussi.',
    p:[['la salle des presses','aux presses','Presses','roue'],['l’atelier','à l’atelier','Atelier','ciseaux'],['le quai','sur le quai','Quai','caisse'],['la cantine','à la cantine','Cantine','couverts'],['les archives','aux archives','Archives','livre'],['le séchoir','au séchoir','Séchoir','cintre']],
    m:[['la typographe','le typographe'],['l’affichiste','l’affichiste'],['la correctrice','le correcteur'],['la livreuse','le livreur'],['la patronne','le patron'],['l’apprentie','l’apprenti'],['la cliente pressée','le client pressé'],['la relieuse','le relieur']],
    b:[['la plaque de l’affiche','Il restait une faute dans le titre. J’ai préféré le scandale à la faute.'],['le tampon doré','Je voulais tamponner mon bulletin de salaire. Pour voir ce que ça fait.'],['la lettre E','La plus demandée. Sans elle, plus personne n’écrit rien de méchant sur moi.'],['le pot de rouge vermillon','Regardez ce mur. Regardez-le bien. Vous auriez fait pareil.']]},
  {k:'observatoire',n:'L’observatoire du mont Pointu',d:'Nuit d’éclipse. Tous les yeux au ciel, et personne pour surveiller la porte.',
    p:[['la coupole','sous la coupole','Coupole','telescope'],['la terrasse','sur la terrasse','Terrasse','balustre'],['la bibliothèque','à la bibliothèque','Biblio','livre'],['la cantine','à la cantine','Cantine','couverts'],['le dortoir','au dortoir','Dortoir','lune'],['la réserve','à la réserve','Réserve','caisse']],
    m:[['l’astronome','l’astronome'],['l’astrologue','l’astrologue'],['la gardienne du phare','le gardien du phare'],['l’opticienne','l’opticien'],['la poétesse','le poète'],['la muletière','le muletier'],['l’étudiante','l’étudiant'],['la chasseuse de comètes','le chasseur de comètes']],
    b:[['la grande lentille','De près, la Lune a l’air fatiguée. Elle méritait un peu d’intimité.'],['le carnet des étoiles','J’ai une étoile à mon nom, page 40. Quelqu’un l’avait rayée.'],['le morceau de comète','J’en ai mis un peu dans la soupe. Vous avez tous dit qu’elle était bonne.'],['l’horloge de l’éclipse','Je l’ai retardée de cinq minutes. La fin du monde, je la préfère après le dessert.']]},
  {k:'confiserie',n:'La confiserie Grandbec',d:'Veille de fête. Trois tonnes de caramel en cuisson, et un secret qui colle aux doigts.',
    p:[['le laboratoire','au laboratoire','Labo','fiole'],['la boutique','à la boutique','Boutique','sac'],['la cour','dans la cour','Cour','lanterne'],['l’entrepôt','à l’entrepôt','Entrepôt','caisse'],['le bureau','au bureau','Bureau','coffre'],['le four','au four','Four','flamme']],
    m:[['la chocolatière','le chocolatier'],['la goûteuse','le goûteur'],['la dentiste','le dentiste'],['la vendeuse','le vendeur'],['la concurrente','le concurrent'],['la comptable','le comptable'],['l’emballeuse','l’emballeur'],['l’inventrice','l’inventeur']],
    b:[['la recette du caramel bleu','C’est ma grand-mère qui l’a inventée. Elle, au moins, me laissait lécher la cuillère.'],['le bonbon de cent ans','Je l’ai mangé. Il avait un goût de tiroir. Je ne regrette rien.'],['le moule du grand lapin','Chaque année, on casse les oreilles d’abord. Je voulais que ça cesse.'],['la louche en argent','Une louche pareille, pour remuer du sucre ! Chez moi, elle connaîtra la soupe.']]}];
const GENS={f:'Odette Carambole|Suzanne Flûtiau|Irma Praline|Colette Boulon|Ginette Tournevis|Léonie Carafe|Simone Grelot|Yvonne Mistral|Paulette Bobine|Zélie Cornichon|Marthe Baluchon|Apolline Virgule|Gisèle Pantoufle|Agathe Zigzag|Josette Trombone|Hélène Papillote|Iris Cartouche|Olga Samovar|Célestine Ragoût|Philomène Tapioca|Bernadette Cymbale|Mireille Plumeau|Edwige Pastille|Ursule Marmite'.split('|'),
  m:'Achille Passoire|Barnabé Clafoutis|Edmond Parapluie|Fernand Bretelle|Hector Fricassé|Igor Soupière|Jules Tabouret|Norbert Cacahuète|Octave Trompette|Prosper Bigorneau|Raymond Chicorée|Sylvain Tirebouchon|Ulysse Brioche|Victor Accordéon|Wilfried Bouillotte|Anselme Radis|Honoré Fourchette|Désiré Lampion|Ambroise Cerceau|Théodule Biscotte|Gustave Pamplemousse|Lazare Guimauve|Maurice Escargot|Balthazar Flan'.split('|')};

/* ce que les suspects ajoutent pour faire joli. Aucun indice là-dedans. */
const TICS='Je le jure sur ma collection de bouchons.|Notez-le bien, je ne le redirai pas.|Et j’ai une excellente mémoire, sauf le lundi.|Vous écrivez avec un S ou sans S ?|Puis-je ravoir mon manteau ?|Je n’aime pas votre ton.|Demandez à ma mère, je ne mens jamais.|C’est tout ce que je sais, ou presque.|Est-ce que je passe dans le journal ?|Vous avez une miette, là.|Ça creuse, un interrogatoire.|Je dis la vérité, enfin, ma vérité.|On m’a toujours trouvé un air coupable. C’est de famille.|J’avais froid aux pieds, si ça vous intéresse.|Cette lampe me fait mal aux yeux.|Je préfère parler en présence d’un biscuit.|Vous me croyez, au moins ?|Je ne balance personne, je précise.|Quelle soirée, mes aïeux !|J’ai un train à prendre.|Mes chaussures peuvent témoigner.|J’en ai encore des frissons.|Je l’ai noté dans mon agenda, en vert.|Si je mens, je mange mon chapeau.';

const AFFAIRE=(()=>{
  const NIV=[{S:4,P:4,I:8,max:[3,2,2],min:2,essais:8},{S:5,P:5,I:11,max:[4,3,3],min:4,essais:8},{S:6,P:5,I:14,max:[5,4,4],min:5,essais:5}],T=4;
  /* ce qui se voit sur un portrait et peut servir d'indice : [« avec … », mot sous le portrait, test] */
  const TRAITS=[['un chapeau','chapeau',o=>o.x>0],['des lunettes','lunettes',o=>o.l>0],['une barbe ou une moustache','barbe',o=>o.f>0],
    ...[['rouge',0],['jaune',1],['vert',2],['bleu',3],['noir',5]].map(([n,k])=>['un habit '+n,'habit '+n,o=>o.K===k])];
  const nb=n=>['zéro','une','deux','trois','quatre','cinq','six'][n],maj=t=>t[0].toUpperCase()+t.slice(1);

  /* ---------- le vérificateur ---------- une heure de la soirée = un numéro : la pièce de chaque suspect, en base P.
     Un indice est, pour chaque heure, l'ensemble des numéros possibles, un bit chacun : croiser des indices, c'est faire un ET. */
  function monde(S,P){
    const N=P**S,W=Math.ceil(N/32),pos=Array.from({length:S},(_,s)=>{const d=P**s;return Uint8Array.from({length:N},(_,i)=>Math.floor(i/d)%P)}),memo={};
    const ens=(cle,f)=>memo[cle]=memo[cle]||(()=>{const m=new Uint32Array(W);for(let i=0;i<N;i++)if(f(i))m[i>>5]|=1<<(i&31);return m})();
    const compte=(i,p)=>{let n=0;for(let s=0;s<S;s++)if(pos[s][i]===p)n++;return n};
    const est=(s,p)=>ens('e'+s+p,i=>pos[s][i]===p),pas=(s,p)=>ens('p'+s+p,i=>pos[s][i]!==p),avec=(a,b)=>ens('a'+Math.min(a,b)+Math.max(a,b),i=>pos[a][i]===pos[b][i]),
      n=(p,k)=>ens('n'+p+k,i=>compte(i,p)===k),un=(G,p)=>ens('u'+G+'|'+p,i=>G.some(s=>pos[s][i]===p)),aucun=(G,p)=>ens('z'+G+'|'+p,i=>!G.some(s=>pos[s][i]===p)),
      seul=(s,p)=>ens('s'+s+p,i=>pos[s][i]===p&&compte(i,p)===1),et=(...M)=>{const r=M[0].slice();for(const m of M.slice(1))for(let w=0;w<W;w++)r[w]&=m[w];return r};
    const commun=M=>{for(let w=0;w<W;w++){let x=-1;for(let k=0;k<M.length&&x;k++)x&=M[k][w];if(x)return true}return false};
    /* toutes les solutions « coupable, heure, cachette » compatibles avec des indices. filtre : ne regarder que certaines */
    function solutions(I,filtre=()=>true,une){const R=[];
      for(let c=0;c<S;c++){let H=(1<<T-1)-1;const B=Array.from({length:T},()=>[]);
        for(const x of I){if(x.H!=null)H&=x.H;if(x.q!==c)x.m.forEach((m,t)=>m&&B[t].push(m))}
        const ok=B.map(M=>commun(M));if(ok.includes(false))continue;
        for(let h=0;h<T-1;h++){if(!(H>>h&1))continue;const L=[];for(let l=1;l<P;l++)if(filtre(c,h,l))L.push(l);
          if(!L.length||!commun([...B[h],seul(c,0)]))continue;
          for(const l of L)if(commun([...B[h+1],est(c,l)])){R.push([c,h,l]);if(une)return R}}}
      return R}
    return{est,pas,avec,n,un,aucun,seul,et,solutions}}

  /* ---------- la fabrique ---------- */
  function essai(niv,F,G){
    const{S,P}=niv,M=G.M,c=ri(S),h=ri(T-1),{noms,sexe,traits,piece:p,heure,butin}=F,tous=[...Array(S).keys()];
    /* la vraie soirée */
    const V=Array.from({length:T},()=>tous.map(()=>ri(P)));
    tous.forEach(s=>{if(s!==c&&V[h][s]===0)V[h][s]=1+ri(P-1)});V[h][c]=0;V[h+1][c]=1+ri(P-1);
    const la=(t,q)=>tous.filter(s=>V[t][s]===q),I=[],vide=()=>Array(T).fill(null);
    const A=(poids,q,ms,texte,plus)=>{const m=vide();for(const[t,x]of ms)m[t]=m[t]?M.et(m[t],x):x;I.push({q,m,t:texte,poids,k:plus&&plus.im||texte.slice(0,3),...plus})};
    const seul=s=>sexe[s]==='f'?'seule':'seul',H=t=>heure[t],dans=q=>p[q][1];
    /* les témoignages. Le coupable raconte la même chose que les autres, sauf à l'heure du vol, où il s'invente un alibi. */
    tous.forEach(s=>{
      const dit=(t)=>s===c&&t===h?1+(V[h][c]+G.alibi)%(P-1):V[t][s],L=shuffle([0,1,2,3]);
      const deux=(a,b)=>{const x=Math.min(a,b),y=Math.max(a,b),u=dit(x),v=dit(y);A(s===c?0:3,s,[[x,M.est(s,u)],[y,M.est(s,v)]],u===v&&y===x+1?`De ${H(x)} à ${H(y)}, je n’ai pas quitté ma place : j’étais ${dans(u)}.`:rnd([`À ${H(x)}, j’étais ${dans(u)}. À ${H(y)}, on m’a vu${sexe[s]==='f'?'e':''} ${dans(v)}.`,`J’étais ${dans(u)} à ${H(x)}, puis ${dans(v)} à ${H(y)}.`]),{ment:s===c&&(x===h||y===h)})};
      if(s===c){for(let t=0;t<T;t++)if(t!==h)deux(h,t);
        const autres=tous.filter(o=>o!==c&&V[h][o]===dit(h)),x=autres.length?rnd(autres):rnd(tous.filter(o=>o!==c));
        A(0,s,[[h,M.et(M.est(s,dit(h)),M.est(x,dit(h)))]],`À ${H(h)}, j’étais ${dans(dit(h))} avec ${noms[x]}. Demandez donc !`,{ment:true});
        A(0,s,[[h,M.seul(s,dit(h))]],`À ${H(h)}, j’étais ${seul(s)} ${dans(dit(h))}. Personne pour le confirmer, hélas.`,{ment:true});return}
      deux(L[0],L[1]);deux(L[1],L[2]);
      for(let t=0;t<T;t++){const q=V[t][s],E=la(t,q).filter(o=>o!==s),D=tous.filter(o=>o!==s&&V[t][o]!==q);
        if(!E.length){A(2,s,[[t,M.seul(s,q)]],`À ${H(t)}, j’étais ${dans(q)}, absolument ${seul(s)}.`)}
        else{const o=rnd(E);A(0,s,[[t,M.avec(s,o)]],rnd([`À ${H(t)}, j’étais avec ${noms[o]}. Où ? Je ne sais plus très bien.`,`${noms[o]} et moi, on était dans la même pièce à ${H(t)}. Je n’en dirai pas plus.`]));
          A(3,s,[[t,M.et(M.est(s,q),M.est(o,q))]],`À ${H(t)}, j’ai croisé ${noms[o]} ${dans(q)}.`);
          A(1,s,[[t,M.et(M.est(s,q),M.n(q,E.length+1))]],`À ${H(t)}, nous étions ${nb(E.length+1)} ${dans(q)}, moi compris${sexe[s]==='f'?'e':''}.`)}
        if(D.length){const o=rnd(D);A(1,s,[[t,M.et(M.est(s,q),M.pas(o,q))]],rnd([`À ${H(t)}, j’étais ${dans(q)}. ${noms[o]} n’y était pas, je l’aurais remarqué.`,`J’ai attendu ${noms[o]} ${dans(q)} à ${H(t)}. Personne n’est venu de ce nom.`,`${maj(dans(q))}, à ${H(t)}, j’ai bien regardé autour de moi : pas l’ombre ${de(noms[o])}.`,`À ${H(t)}, je prenais l’air ${dans(q)}, et ${noms[o]} était ailleurs.`]),{k:'pas'})}}});
    /* les pièces à conviction */
    for(let t=0;t<T;t++)for(let q=0;q<P;q++){const E=la(t,q),k=E.length;
      if(!k)A(1,-1,[[t,M.n(q,0)]],rnd([`Ronde de ${H(t)} : personne ${dans(q)}.`,`À ${H(t)}, tout était éteint ${dans(q)}. Il n’y avait personne.`]),{im:'lanterne'});
      else A(k>2?2:0,-1,[[t,M.n(q,k)]],k===1?rnd([`À ${H(t)}, une seule personne ${dans(q)}. Une seule ombre au mur, c’est certain.`,`Une seule trace de pas ${dans(q)} à ${H(t)} : il n’y avait qu’une personne.`]):rnd([`${maj(nb(k))} verres encore frais ${dans(q)} à ${H(t)} : il y avait exactement ${nb(k)} personnes.`,`On a compté ${nb(k)} personnes ${dans(q)} à ${H(t)}. Ni plus, ni moins.`]),{im:'empreinte'});
      traits.forEach(({x,G:g})=>{if(E.some(s=>g.includes(s))){if(g.length>1&&g.length<4)A(0,-1,[[t,M.un(g,q)]],`Photo floue de ${H(t)}, ${dans(q)} : on y devine au moins une personne avec ${x}.`,{im:'photo'})}
        else if(g.length>=2)A(1,-1,[[t,M.aucun(g,q)]],`Le personnel est formel : à ${H(t)}, personne avec ${x} ${dans(q)}.`,{im:'carnet'})})}
    tous.forEach(s=>{for(let q=0;q<P;q++){if(V.every(v=>v[s]!==q))A(q?1:4,-1,V.map((_,t)=>[t,M.pas(s,q)]),`Aucune trace ${de(noms[s])} ${dans(q)}, à aucun moment de la soirée.`,{im:'loupe'});
      const u=V.filter(v=>v[s]===q).length;if(u===1){const t=V.findIndex(v=>v[s]===q);A(4,-1,[[t,M.est(s,q)]],`Un ticket au nom ${de(noms[s])}, poinçonné ${dans(q)} à ${H(t)}.`,{im:'ticket'})}}});
    for(let t=0;t<T-1;t++){if(t<h)A(1,-1,[],`À ${H(t)}, ${butin} était encore à sa place. Le vol a eu lieu plus tard.`,{H:(1<<T-1)-(2<<t),im:'montre'});
      if(t>h)A(1,-1,[],`À ${H(t)}, la place était déjà vide. Le vol a eu lieu plus tôt.`,{H:(1<<t)-1,im:'montre'})}
    /* on part d'un tirage large, puis on retire tout ce dont on peut se passer, les indices les plus bavards d'abord */
    const juste=J=>{const R=M.solutions(J);return R.length===1};
    const place={pas:4,photo:4,carnet:4,empreinte:5};let J=shuffle(I.slice()).filter(x=>x.ment||(place[x.k]==null?Math.random()<.65:place[x.k]-->0));
    /* un seul témoignage du coupable, toujours sur l'heure du vol */
    {const m=rnd(J.filter(x=>x.ment));J=J.filter(x=>x.q!==c||x===m)}
    if(!juste(J))return null;
    const ordre=shuffle(J.slice()).sort((a,b)=>b.poids+Math.random()*2-a.poids-Math.random()*2);
    for(const x of ordre){if(x.ment)continue;const K=J.filter(y=>y!==x);if(juste(K))J=K}
    /* chaque suspect a la parole au moins une fois */
    const utiles=J.length;tous.forEach(s=>{if(!J.some(x=>x.q===s)){const x=I.filter(x=>x.q===s&&x.poids<2);if(x.length)J.push(rnd(x))}});
    /* puis de quoi occuper tout le monde, sans rien de trop bavard */
    {const R=shuffle(I.filter(x=>x.q!==c&&x.poids<2&&x.k!=='pas'&&!J.includes(x)));while(J.length<niv.I&&R.length)J.push(R.pop())}
    /* les preuves : le plus petit paquet d'indices trouvé pour chaque conclusion */
    const paquet=(f,D=J)=>{let best=null;for(let k=0;k<6;k++){let K=shuffle(D.slice());for(const x of K.slice()){const L=K.filter(y=>y!==x);if(!M.solutions(L,f,true).length)K=L}if(!best||K.length<best.length)best=K}return best.map(x=>J.indexOf(x)).sort((a,b)=>a-b)};
    const pH=paquet((a,b)=>b!==h),U=paquet((a,b)=>a!==c&&b===h).map(i=>J[i]),pS=tous.map(s=>s===c?null:paquet((a,b)=>a===s&&b===h,U)),l=V[h+1][c],pL=paquet((a,b,x)=>a===c&&b===h&&x!==l);
    return{c,h,l,V,J,utiles,pH,pS,pL,nU:U.length,dur:[pH.length,Math.max(...pS.map(x=>x?x.length:0)),pL.length]}}

  /* des suspects dessinés avec les pièces de tetes.js, assez différents pour que chapeaux, lunettes et habits servent d'indices */
  function distribution(S,lieu,evite){
    const mur=TETE.mur().map(t=>lire(t.n)).filter(o=>[0,1,2,3,5,6,7].includes(o.x)),pris=new Set(evite.map(x=>x.toLowerCase()));let D;
    for(let k=0;k<60;k++){D=shuffle(mur).slice(0,S);const n=TRAITS.slice(0,3).map(t=>D.filter(t[2]).length);if(n.every(x=>x>0&&x<S)&&new Set(D.map(o=>o.K)).size>=Math.min(3,S-1)&&D.filter(o=>!o.f).length>=2)break}
    const sexe=D.map(o=>o.f?'m':Math.random()<.72?'f':'m'),N={f:shuffle(GENS.f.slice()),m:shuffle(GENS.m.slice())},mt=shuffle(lieu.m.slice());
    return D.map((o,i)=>{const s=sexe[i];let n;do n=N[s].pop();while(pris.has(n.split(' ')[0].toLowerCase()));return{n:ecrirePerso(o),nom:n,court:n.split(' ')[0],s,m:mt[i][s==='f'?0:1],tr:TRAITS.filter(t=>t[2](o)).map(t=>t[1])}})}

  /* min : il faut croiser au moins ce nombre d'indices pour confondre le coupable, sinon l'affaire est trop vite pliée */
  /* niveau 0, 1 ou 2 ; evite : les prénoms des joueurs */
  function creer(niveau,{lieu,butin,evite=[]}={}){
    const niv=NIV[niveau],L=LIEUX.find(l=>l.k===lieu)||rnd(LIEUX),B=L.b[butin!=null?butin:ri(L.b.length)],R=distribution(niv.S,L,evite),base=19+ri(3);
    const piece=[L.p[0],...shuffle(L.p.slice(1)).slice(0,niv.P-1)],heure=Array.from({length:T},(_,t)=>base+t===24?'minuit':base+t+' h'),
      D=R.map(r=>lire(r.n)),traits=TRAITS.map(t=>({x:t[0],G:D.map((o,i)=>t[2](o)?i:-1).filter(i=>i>=0)})).filter(t=>t.G.length&&t.G.length<niv.S);
    const F={noms:R.map(r=>r.court),sexe:R.map(r=>r.s),traits,piece,heure,butin:B[0]},M=monde(niv.S,niv.P);let mieux=null,note=1e9;
    for(let k=0,bons=0;k<200&&bons<niv.essais;k++){const E=essai(niv,F,{M,alibi:ri(20)});if(!E)continue;bons++;
      const x=E.dur.reduce((s,d,i)=>s+4*Math.max(0,d-niv.max[i]),0)+Math.max(0,E.J.length-niv.I)*2+Math.max(0,niv.S*1.6-E.utiles)+3*Math.max(0,niv.min-E.nU);if(x<note){note=x;mieux=E}if(note<1)break}
    const{c,h,l,V,J,pH,pS,pL,dur}=mieux;
    return{lieu:L.k,titre:maj(B[0]),butin:B[0],aveu:B[1],gens:R,piece,heure,c,h,l,V,I:(T=>J.map(x=>({q:x.q,t:x.t,im:x.im||'',s:x.q>=0&&Math.random()<.5?T.pop():''})))(shuffle(TICS.split('|'))),pH,pS,pL,dur}}
  return{creer,monde,NIV,T}
})();
