/* ====== Ce que disent Midi et Minuit ======
   M : Midi, le soleil, qui s'emballe pour tout. N : Minuit, la lune, qui n'en pense pas moins.
   Une réplique est une suite de [qui, texte]. Après un changement, relancer outils/voix.py pour enregistrer les voix manquantes. */
const REPLIQUES={
  bienvenue:[
    [['M','Bonsoir ! Moi, c’est Midi.'],['N','Et moi, Minuit. Il fallait bien équilibrer.']],
    [['M','Le salon est ouvert ! Entrez, entrez !'],['N','Essuyez vos pieds, tout de même.']],
    [['N','Bonsoir. Je vois que vous avez du temps à perdre.'],['M','Il veut dire : bienvenue !']]],
  arrivee:[
    [['M','Quelqu’un arrive ! On se serre !']],
    [['N','Tiens. Une nouvelle victime.']],
    [['M','Et un de plus ! J’adore quand il y a du monde.']],
    [['N','Encore du monde. Je vais chercher une chaise.']]],
  quiz:[
    [['M','Le grand quiz ! Les plus rapides marquent plus de points.'],['N','Les autres auront au moins appris quelque chose.']],
    [['M','C’est l’heure du grand quiz ! Doigts prêts ?'],['N','Le cerveau aussi, si possible.']]],
  blindtest:[
    [['M','Blind test ! Montez le son, ça va chanter !'],['N','Pas trop fort. Je me lève tout juste.']],
    [['N','Blind test. Midi, interdiction de fredonner.'],['M','Je ne promets rien !']]],
  /* le méga quiz : son générique, ses cartons (m + la manche), ses réactions */
  mega:[
    [['M','Le méga quiz ! Tous les jeux en un, et une finale à couper le souffle !'],['N','Prévenez vos proches. On en a pour la soirée.']],
    [['N','Plusieurs manches, un seul survivant.'],['M','Il veut dire un seul gagnant ! Tout le monde survit !']]],
  mniveau:[[['M','Avant de monter, votez pour le niveau !'],['N','Nul, Lambda ou Génie. Soyez honnêtes, pour une fois.']],[['M','Quel niveau ce soir ? Tout le monde vote !'],['N','La démocratie, ce beau risque.']]],
  mega_niv0:[[['M','Ce sera Nul ! On va rire !'],['N','Au moins, c’est lucide.']]],
  mega_niv1:[[['M','Ce sera Lambda ! Juste ce qu’il faut !'],['N','Le choix de la raison. Quel ennui.']]],
  mega_niv2:[[['M','Ce sera Génie ! Accrochez-vous !'],['N','Enfin, une soirée intéressante.']]],
  mega_ega0:[[['N','Égalité. Je tire au sort.'],['M','Et c’est… Nul !']]],
  mega_ega1:[[['N','Égalité. Je tire au sort.'],['M','Et c’est… Lambda !']]],
  mega_ega2:[[['N','Égalité. Je tire au sort.'],['M','Et c’est… Génie !']]],
  mmonte:[[['M','En voiture ! On monte !']],[['N','Attention à la fermeture des portes.']]],
  mquiz:[[['M','Premier étage, on s’échauffe avec le grand quiz !'],['N','Les muscles froids se déchirent. Les neurones aussi.']]],
  mgenre:[[['M','À vous de choisir le thème ! Prenez celui que vous connaissez !'],['N','Ou celui que les autres ignorent. C’est plus élégant.']]],
  mblind:[[['M','Et maintenant, musique ! Vous choisissez le genre !'],['N','Je sens que je vais souffrir.']]],
  mrapide:[[['M','Le premier qui trouve rafle la mise ! Vite, vite !'],['N','Et une erreur coûte des points. Réfléchissez. Rapidement.']]],
  mmise:[[['N','Combien valez-vous vraiment ? Misez.'],['M','Osez ! La fortune sourit aux audacieux !']]],
  mseul:[
    [['M','La grande finale ! Un seul joueur, face à tous les autres !'],['N','C’est injuste. C’est parfait.']],
    [['N','Quelqu’un mène la partie. Faites-le tomber.'],['M','Ou tiens bon, champion ! Tout se joue maintenant !']]],
  metape:[[['M','Voyons où on en est !']],[['N','Le classement. Certains devraient fermer les yeux.']],[['M','Ça bouge, ça bouge !']],[['N','Rien n’est joué. Sauf pour les derniers.'],['M','Mais non ! On y croit !']]],
  metapefin:[[['N','Il ne reste que la finale.'],['M','Et la première place va avoir chaud !']]],
  mtheme:[[['M','Alors, quel thème ?']],[['N','Choisis bien. Tout le monde te regarde.']],[['M','Un petit thème facile ? Ou un piège ?']]],
  mmusique:[[['M','Votez pour votre musique !']],[['N','Votez. Je me contenterai du résultat.']]],
  mmiser:[[['N','La prudence n’a jamais fait de légende.']],[['M','Tu le sens bien, ce thème ? Alors mise !']],[['N','Un peu, beaucoup, à la folie ?']]],
  mvite:[[['M','Quelle vitesse ! Je n’ai rien vu passer !']],[['N','Rapide. Et juste, en plus.']],[['M','Un éclair ! Un vrai éclair !']]],
  mtombe:[[['M','Aïe ! La tête vacille !']],[['N','On partage le butin. Servez-vous.']],[['M','Raté, et tout le monde en profite !']]],
  mtient:[[['M','Seul contre tous, et ça tient !']],[['N','Imperturbable. C’est agaçant.']],[['M','Quel champion ! Quel sang-froid !']]],
  couleur:[
    [['M','Haut en couleur ! Six encres, une affiche, et tout le quartier à parcourir !'],['N','Ne marchez pas dans la peinture.']],
    [['N','Le premier qui imprime son affiche a gagné. Les autres resteront en noir et blanc.'],['M','Allez, on lance les dés !']]],
  hc_lancer:[[['M','Les dés sont prêts ! À toi l’honneur !']],[['N','Lance. Le hasard fera le reste, ou pas.']]],
  hc_chemin:[[['M','Deux dés, deux chemins ! Lequel tu prends ?']],[['N','Réfléchis. Le quartier est petit, mais traître.']],[['M','Par ici, par là ? Choisis ta rue !']]],
  hc_cadran:[[['M','Choisis-moi ! C’est facile, en plein jour !'],['N','Choisis-moi. C’est mieux payé.']],[['N','Midi, ou moi ?'],['M','La question est vite répondue !']]],
  hc_tram:[[['M','En voiture ! Prochain arrêt, l’atelier !']],[['N','Le tramway. Pour ceux que marcher fatigue.']]],
  hc_encre:[[['M','Une encre de plus ! L’affiche prend des couleurs !']],[['N','Une encre gagnée. Attention à ta chemise.']],[['M','Splash ! Quelle belle couleur !']]],
  hc_pot:[[['M','Le pot déborde ! Et voilà une encre de plus !']],[['N','Goutte à goutte, on arrive à tout.']]],
  hc_presse:[[['M','La presse se met en route ! Deux bonnes réponses, et c’est gagné !'],['N','Silence dans l’atelier.']],[['N','L’heure de l’impression. Rien ne presse. Enfin, si.'],['M','Allez, on y croit !']]],
  hc_finaleoui:[[['M','Une de bonne ! Encore, encore !']],[['N','Juste. La machine ronronne.']]],
  hc_finalenon:[[['N','Bourrage papier.']],[['M','Aïe, ça coince !']]],
  hc_affiche:[[['M','Elle est imprimée ! Quelle affiche magnifique !'],['N','On l’accrochera. Quelque part.']],[['N','L’encre est à peine sèche.'],['M','Et c’est déjà un chef-d’œuvre !']]],
  croquis:[
    [['M','Croquis ! Un dessine, les autres devinent.'],['N','Le talent est facultatif. Je dirais même absent.']],
    [['N','Sortez les crayons. Et les excuses.'],['M','Moi, je suis sûr que ce sera magnifique !']]],
  intrus:[
    [['N','Parmi vous se cache un intrus. Et il ne le sait même pas.'],['M','Oh, j’en ai des frissons !']],
    [['M','Un mot pour tout le monde, sauf un ! Ouvrez l’œil.'],['N','Et méfiez-vous des gens trop sûrs d’eux.']]],
  menteurs:[
    [['M','Le dico des menteurs ! Inventez, brodez, trompez vos amis !'],['N','Enfin un jeu honnête.']],
    [['N','Ce soir, le mensonge rapporte des points.'],['M','Mais seulement ce soir !']]],
  connais:[
    [['M','Tu me connais ? On va voir qui sont les vrais amis !'],['N','Préparez les mouchoirs.']],
    [['N','On croit connaître les gens. Et puis on joue à ça.'],['M','Allez, un peu de confiance !']]],
  quidenous:[
    [['M','Qui de nous ? On vote, et on assume !'],['N','Je prépare les réconciliations.']],
    [['N','Le jeu où l’on apprend ce que pensent les autres.'],['M','Rien que des compliments, j’en suis sûr !']]],
  loupgarou:[
    [['N','Celui-ci, c’est mon jeu. Midi, va te coucher.'],['M','Je laisse la lumière du couloir allumée !']],
    [['M','Brumeval ? Quel joli petit village !'],['N','Tu ne diras pas ça cette nuit.']],
    [['N','Regardez bien vos amis. Vous ne les verrez plus jamais pareil.'],['M','Moi, j’ai confiance en tout le monde !'],['N','Tu ne passeras pas la première nuit.']]],
  bac:[
    [['M','Petit bac ! Une lettre, cinq mots, et on court !'],['N','Les mots inventés seront jugés.']],
    [['N','Petit bac. Le jeu où l’on oublie tous les prénoms.'],['M','Moi, j’en connais plein !']]],
  interdit:[
    [['M','Le mot interdit ! Parlez, parlez, mais pas n’importe comment !'],['N','Pour Midi, ce sera l’enfer.']],
    [['N','Quatre mots à ne pas dire. Le reste est permis.'],['M','Je sens que je vais craquer !']]],
  mimes:[
    [['M','Mimes ! Debout tout le monde, on pousse la table !'],['N','Et on se tait. Enfin.']],
    [['N','Le corps parle, la bouche se tait.'],['M','C’est le jeu le plus dur de ma vie !']]],
  defis:[
    [['M','Cap ou pas cap ? On pose les téléphones et on se lève !'],['N','Je reste assis. Je juge.']],
    [['N','Des défis, dans la vraie vie. Vous vous souvenez d’elle ?'],['M','Allez, tout le monde debout !']]],
  ecrit:[
    [['M','Qui a écrit ça ? Soyez drôles, soyez vous-mêmes !'],['N','Ou faites semblant d’être quelqu’un d’autre.']],
    [['N','Écrivez en secret. J’écrirai peut-être aussi.'],['M','Il triche, je vous préviens !']]],
  telepathie:[
    [['M','Télépathie ! Pensez tous à la même chose !'],['N','Je pense à une sieste.']],
    [['N','Ce soir, l’originalité ne rapporte rien.'],['M','Tous ensemble, on se concentre !']]],
  entre:[
    [['M','Entre les deux ! Un indice, et on vise juste !'],['N','Entre le jour et la nuit, par exemple. Je connais bien.']],
    [['N','Rien n’est tout noir ni tout blanc.'],['M','Tout est une question de curseur !']]],
  trous:[
    [['M','Une case en moins ! Une phrase, un trou, et vos pires idées !'],['N','Je sens que je vais avoir honte pour vous.']],
    [['N','Il manque un mot à la phrase. Et une case aux joueurs.'],['M','Le plus drôle rafle les votes !']]],
  trouschoix:[[['M','Choisis ta carte la plus drôle !']],[['N','Aucune bonne réponse. Seulement de mauvaises idées.']],[['M','Allez, on bouche ce trou !']]],
  trousvote:[[['M','Alors, laquelle vous a fait rire ? Votez !']],[['N','Votez. Et assumez votre humour.']],[['N','L’heure de juger est arrivée. Enfin.']]],
  trousbravo:[[['M','Oh, celle-là, je la raconterai demain !']],[['N','J’ai failli sourire. Failli.']],[['M','Quelle imagination ! C’est du grand art !']],[['N','Il y a vraiment une case en moins, ici.']]],
  trousplein:[[['M','Carton plein ! Toute la table a voté pour toi !']],[['N','L’unanimité. Je m’incline.']]],
  trousminuit:[[['N','J’ai joué une carte au hasard. Et je gagne.']],[['M','Battus par une carte tirée au hasard ! Oh là là !']]],
  baclettre:[[['M','Voilà la lettre ! C’est parti !']],[['N','Cinq mots. Prenez une belle écriture.']],[['M','Vite, vite, un mot par ligne !']]],
  baccontrole:[[['N','Passons au contrôle. Je ne laisserai rien passer.']],[['M','Alors, on accepte tout ça ?']]],
  interditavant:[[['M','Qui se lance ? Attention à ta langue !']],[['N','Quatre mots interdits. Un seul suffit à tout perdre.']]],
  mimesavant:[[['M','En scène ! Et pas un mot !']],[['N','Silence. L’artiste se concentre.']],[['M','On fait de la place, ça va bouger !']]],
  bravoequipe:[[['M','Quelle équipe ! Magnifique !']],[['N','Vous vous comprenez. C’est presque inquiétant.']],[['M','Et on applaudit bien fort !']]],
  rire:[
    [['M','Pince-sans-rire ! Le premier qui sourit est perdu !'],['N','Enfin un jeu où j’ai toutes mes chances.']],
    [['N','Ce soir, le rire est une faute.'],['M','Oh non. Oh non, non, non. Je ne tiendrai jamais !']]],
  trois:[
    [['M','Tout, un mot, rien ! Trois manches, et toujours les mêmes cartes !'],['N','À la fin, vous vous comprendrez d’un regard. Ou pas.']],
    [['N','Le jour contre la nuit. Je connais déjà le résultat.'],['M','Allez, les Soleils ! On va briller !']]],
  troisequipes:[[['M','Les Soleils, avec moi !'],['N','Les Lunes, faites comme si vous étiez contentes.']]],
  trois1:[[['M','Première manche ! Dites tout ce qui vous passe par la tête !'],['N','Sauf le nom. J’écoute.']]],
  trois2:[[['N','Deuxième manche. Un seul mot. Le rêve.'],['M','Un seul ? Mais je n’y arriverai jamais !']]],
  trois3:[[['N','Dernière manche. Plus un mot. Enfin.'],['M','On mime ! Que le plus ridicule gagne !']]],
  troisavant0:[[['M','Allez, les Soleils, on brille !']],[['N','Aux Soleils. Soyez brefs.']],[['M','C’est à nous ! Tout le monde est prêt ?']]],
  troisavant1:[[['N','Les Lunes. Avec élégance.']],[['M','Au tour des Lunes ! On reste fair-play !']],[['N','À nous. Montrons-leur.']]],
  troisfort:[[['M','Quelle avalanche de cartes !']],[['N','Impressionnant. Vous partagez un cerveau ?']]],
  riresolo:[[['M','La scène est à toi ! Fais-les craquer !']],[['N','Un artiste seul face au silence. J’adore ce moment.']],[['M','Tous en place ! Plus un sourire !']]],
  rireduel:[[['N','Les yeux dans les yeux. Que le plus triste gagne.']],[['M','Un duel ! Attention aux petits coins de la bouche !']]],
  rirejournal:[[['M','Le journal de la nuit ! Avec vos propres mots !']],[['N','Un texte sérieux, lu par quelqu’un de sérieux. En principe.']]],
  rirechoeur:[[['M','Tout le monde joue, et personne ne rit !']],[['N','Le ridicule, mais en groupe.']]],
  rireduo:[[['M','C’est notre tour, Minuit ! Notre spectacle !'],['N','J’avais dit que je ne voulais pas.']],[['N','On me force à raconter des blagues.'],['M','Il adore ça !']]],
  riremarbre:[[['N','Pas un sourire. Vous êtes ma famille.']],[['M','Mais comment vous faites ?']],[['N','Quel beau silence.']]],
  riretous:[[['M','Tout le monde a craqué ! Magnifique !']],[['N','Aucune tenue. Aucune.']],[['M','Une hécatombe de fous rires !']]],
  rirereste:[[['N','Certains ont tenu. Je les respecte.']],[['M','Aïe, ça tombe comme des mouches !']],[['N','J’ai vu des dents.']]],
  ecritvote:[[['N','Quelqu’un ici a vraiment écrit cela.']],[['M','Alors, c’est de qui ? Regardez les sourires !']],[['N','Observez qui évite votre regard.']]],
  ecritminuit:[[['N','C’était de moi. Je vous en prie.']],[['M','C’était Minuit ! Je le savais !']]],
  telepathes:[[['M','Tous pareil ! Vous lisez dans les pensées !']],[['N','Un seul cerveau pour tout le monde. C’est économique.']]],
  chacunsoi:[[['N','Aucun point commun. Restez amis quand même.']],[['M','Que d’originalité ! Un peu trop, même !']]],
  entreindice:[[['N','Un seul indice. Choisis-le bien.']],[['M','Trouve l’indice parfait !']]],
  defisolo:[[['M','Un défi pour toi tout seul ! Cap ?']],[['N','Tout le monde te regarde. Aucune pression.']]],
  defiduo:[[['M','À deux, c’est encore mieux !']],[['N','Il va falloir s’entendre, tous les deux.']]],
  defitous:[[['M','Tout le monde joue ! Personne ne se cache !']],[['N','Un défi collectif. Le ridicule sera partagé.']]],
  defireussi:[[['M','Défi relevé ! Quel panache !']],[['N','Réussi. Je ne l’aurais pas parié.']],[['M','Un tonnerre d’applaudissements !']]],
  defirate:[[['N','Raté. Mais quel courage.']],[['M','Oh, c’était si près !']]],
  /* les cartons, avant une manche du quiz */
  choix:[[['M','Quatre réponses, une seule est bonne !']],[['N','Quatre réponses. Trois vont vous décevoir.']]],
  eclair:[[['M','Vrai ou faux, et que ça saute !']],[['N','Vrai ou faux. Une chance sur deux, ne gâchez rien.']]],
  estime:[[['M','Au plus près ! Visez juste !']],[['N','Au plus près. Le pifomètre est autorisé.']]],
  ordre:[[['M','Remettez-moi tout ça dans l’ordre !']],[['N','Du plus ancien au plus récent. Je me souviens de tout, moi.']]],
  finale:[
    [['M','Dernière question, et elle compte double !'],['N','Tout peut basculer. C’est cruel. J’adore.']],
    [['N','Dernière question. Les points sont doublés.'],['M','Respirez un grand coup !']]],
  /* pendant qu'on répond */
  presse:[[['M','Vite, vite, vite !']],[['N','Je vais bientôt tout recouvrir.']],[['M','Plus que quelques secondes !']],[['N','Le temps passe. C’est mon passe-temps.']],[['M','Allez, on se décide !']]],
  /* après une réponse */
  tous:[
    [['M','Tout le monde a trouvé ! Mais vous êtes brillants !']],
    [['N','Carton plein. C’était donc trop facile.']],
    [['M','C’est un sans faute !'],['N','Je vais demander des questions plus dures.']],
    [['M','Cent pour cent de réussite, je rayonne !']]],
  personne:[
    [['N','Personne. Absolument personne.'],['M','Ce n’est rien, on se reprend !']],
    [['M','Oh non, personne n’a trouvé !']],
    [['N','Un silence d’éclipse.']],
    [['N','Je note : zéro. C’est rond, c’est joli.']],
    [['M','Aïe, elle était coriace, celle-là !']]],
  seulbon:[[['M','Exact ! Continuez comme ça !']],[['N','C’est correct. Je m’incline.']],[['M','Et voilà, bien joué !']],[['N','Bonne réponse. Je suis presque ému.']]],
  seulrate:[[['N','Raté. Mais avec élégance.']],[['M','Oh, pas cette fois !']],[['N','Ce n’était pas ça. Du tout.']],[['M','Aïe ! La prochaine sera la bonne !']]],
  un:[
    [['M','Une seule bonne réponse ! Chapeau !']],
    [['N','Un seul cerveau allumé. On progresse.']],
    [['M','Seul contre tous, et ça passe !']],
    [['N','Quelqu’un révise la nuit. J’ai des noms.']]],
  partage:[
    [['M','Joli ! Ça se resserre au score !']],
    [['N','Pas mal. J’ai vu pire. J’ai vu mieux aussi.']],
    [['M','Bravo à ceux qui ont trouvé !'],['N','Et courage aux familles des autres.']],
    [['N','Certains savent. D’autres espèrent.']],
    [['M','Quel match, mais quel match !']],
    [['N','Intéressant.'],['M','Il est très enthousiaste, là.']],
    [['M','On ne lâche rien, tout est encore possible !']]],
  /* les autres jeux */
  oreille:[[['M','Tendez l’oreille…']],[['N','Silence. On écoute.']],[['M','Celle-là, je l’adore !']],[['N','Celle-ci, vous la connaissez.']],[['M','Attention, ça part !']]],
  crayon:[[['M','Un nouvel artiste entre en scène !']],[['N','À qui le crayon ? Bon courage à tous.']],[['M','On choisit son mot, et on se lance !']]],
  chefdoeuvre:[[['M','Magnifique ! À encadrer !']],[['N','C’était donc ça. Si vous le dites.']],[['N','L’art contemporain, sans doute.']],[['M','Quel coup de crayon !']]],
  soupcon:[[['N','C’est l’heure de voter. Regardez-vous bien dans les yeux.']],[['M','Alors, qui est l’intrus ? Votez !']]],
  demasque:[[['M','Démasqué ! Bien joué !']],[['N','L’intrus est pris. Belle enquête.']]],
  echappe:[[['N','L’intrus vous a bien eus.']],[['M','Raté ! L’intrus court toujours !']]],
  plume:[[['N','Un mot rare. Mentez bien.']],[['M','À vos plumes ! Soyez crédibles !']],[['N','Je connais la réponse. Je ne dirai rien.']]],
  mensonge:[[['M','Laquelle est la vraie ? Méfiance !']],[['N','Une seule dit vrai. Les autres sont de vos amis.']]],
  debat:[[['N','Voilà. C’est dit.']],[['M','Oh là là, ça va discuter !']],[['N','Assumez, maintenant.']],[['M','La majorité a parlé !']]],
  complices:[[['M','Comme vous vous connaissez bien !']],[['N','Voilà une amitié solide.']]],
  mystere:[[['N','Il faudrait vous parler, parfois.']],[['M','Quel mystère, celui-là !']]],
  /* la fin */
  victoire:[
    [['M','Et voilà notre grand gagnant ! Quel talent !'],['N','La gloire dure une nuit. Profitez-en.']],
    [['M','C’est la victoire ! Un tonnerre d’applaudissements !'],['N','Les autres, vous avez bien participé.']],
    [['N','Le verdict est tombé.'],['M','Bravo, bravo, bravo ! On en refait une ?']]],
  egalite:[[['M','Égalité au sommet ! Incroyable !'],['N','Tant d’efforts pour un match nul.']]],
  bredouille:[[['N','Aucun point. C’est une performance.'],['M','On va dire que c’était un échauffement !']]],
  seul:[[['M','Partie terminée ! Beau score !'],['N','Vous étiez seul en lice, mais tout de même.']],[['N','C’est fini. Vous pouvez faire mieux.'],['M','Moi, je suis déjà fier de vous !']]]
};
