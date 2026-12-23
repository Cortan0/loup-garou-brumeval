/* Questions du grand quiz. Choix : « question|bonne|fausse|fausse|fausse ». Éclair : « affirmation|v ou f ».
   Au plus près : « question|réponse|mini|maxi|unité ». DATES sert à la manche « Dans l’ordre » et à La frise. */
const QZ_CHOIX=`Quel est le plus long fleuve de France ?|La Loire|Le Rhône|La Seine|La Garonne
Quelle est la capitale de l’Australie ?|Canberra|Sydney|Melbourne|Perth
Quelle est la capitale du Canada ?|Ottawa|Toronto|Montréal|Vancouver
Quelle planète est la plus proche du Soleil ?|Mercure|Vénus|Mars|La Terre
Quelle est la plus grande planète du système solaire ?|Jupiter|Saturne|Neptune|Uranus
Qui a peint « La Nuit étoilée » ?|Vincent van Gogh|Claude Monet|Paul Cézanne|Salvador Dalí
Qui a peint « Guernica » ?|Pablo Picasso|Joan Miró|Henri Matisse|Francisco de Goya
Dans quelle ville se trouve la Sagrada Família ?|Barcelone|Madrid|Séville|Valence
Quel est le plus grand océan ?|Le Pacifique|L’Atlantique|L’océan Indien|L’Arctique
Combien de cordes possède un violon ?|Quatre|Cinq|Six|Trois
Qui a écrit « Les Misérables » ?|Victor Hugo|Émile Zola|Alexandre Dumas|Gustave Flaubert
Qui a écrit « Le Petit Prince » ?|Antoine de Saint-Exupéry|Jules Verne|Marcel Pagnol|Jacques Prévert
Quel animal est le plus rapide sur terre ?|Le guépard|Le lion|L’antilope|L’autruche
Combien de cœurs possède une pieuvre ?|Trois|Un|Deux|Huit
Quel est le symbole chimique de l’or ?|Au|Or|Ag|Go
Quel gaz les plantes absorbent-elles pour la photosynthèse ?|Le dioxyde de carbone|L’oxygène|L’azote|L’hélium
Quel os est le plus long du corps humain ?|Le fémur|Le tibia|L’humérus|La colonne
Quel pays a la forme d’une botte ?|L’Italie|La Grèce|Le Portugal|La Croatie
De quel pays vient la feta ?|La Grèce|L’Italie|La Bulgarie|Chypre
Quel est l’ingrédient principal du guacamole ?|L’avocat|Le concombre|Le petit pois|Le poivron vert
Avec quoi fait-on le houmous ?|Des pois chiches|Des lentilles|Des fèves|Des haricots blancs
Quelle épice est la plus chère du monde ?|Le safran|La vanille|La cardamome|Le curcuma
Dans quel pays se trouve le Machu Picchu ?|Le Pérou|La Bolivie|Le Chili|Le Mexique
Quelle mer borde la ville de Nice ?|La Méditerranée|L’Adriatique|La mer du Nord|La mer Noire
Qui a réalisé « Titanic » et « Avatar » ?|James Cameron|Steven Spielberg|Ridley Scott|Peter Jackson
Dans « Astérix », comment s’appelle le chien d’Obélix ?|Idéfix|Milou|Rantanplan|Pif
Quel est le métier de Tintin ?|Reporter|Détective|Marin|Professeur
Comment s’appelle le lion héros du « Roi Lion » ?|Simba|Mufasa|Scar|Nala
Dans quelle maison de Poudlard est Harry Potter ?|Gryffondor|Serpentard|Serdaigle|Poufsouffle
Combien de joueurs une équipe de football aligne-t-elle ?|Onze|Dix|Douze|Treize
Combien de joueurs une équipe de rugby à XV aligne-t-elle ?|Quinze|Treize|Onze|Dix-sept
Quel tournoi du Grand Chelem se joue sur terre battue ?|Roland-Garros|Wimbledon|L’US Open|L’Open d’Australie
Quelle couleur a le maillot du leader du Tour de France ?|Jaune|Vert|Blanc|Rouge
Combien y a-t-il de cases sur un échiquier ?|64|81|100|49
Au Scrabble, quelle lettre vaut dix points en français ?|Le Z|Le J|Le Q|Le H
Quel instrument Frédéric Chopin pratiquait-il ?|Le piano|Le violon|La flûte|Le violoncelle
Quel compositeur a écrit « Les Quatre Saisons » ?|Vivaldi|Mozart|Bach|Beethoven
Quelle langue compte le plus de locuteurs natifs ?|Le mandarin|L’anglais|L’espagnol|L’hindi
Quelle est la monnaie du Japon ?|Le yen|Le yuan|Le won|Le baht
Quelle est la capitale de la Turquie ?|Ankara|Istanbul|Izmir|Antalya
Quelle est la capitale du Brésil ?|Brasilia|Rio de Janeiro|São Paulo|Salvador
Quel est le plus petit État du monde ?|Le Vatican|Monaco|Saint-Marin|Le Liechtenstein
Quel désert couvre le nord de l’Afrique ?|Le Sahara|Le Kalahari|Le Gobi|Le Namib
Qui a découvert la pénicilline ?|Alexander Fleming|Louis Pasteur|Marie Curie|Robert Koch
Qui a formulé la théorie de la relativité ?|Albert Einstein|Isaac Newton|Niels Bohr|Galilée
Quel roi était surnommé le Roi-Soleil ?|Louis XIV|Louis XVI|François Ier|Henri IV
Où Napoléon est-il mort ?|À Sainte-Hélène|À l’île d’Elbe|À Waterloo|À Paris
Dans quelle ville se trouve le Colisée ?|Rome|Athènes|Naples|Vérone
Qui était la déesse grecque de la sagesse ?|Athéna|Aphrodite|Héra|Artémis
Quel dieu grec règne sur les mers ?|Poséidon|Hadès|Apollon|Arès
Quel animal est un cétacé ?|Le dauphin|Le requin|Le phoque|Le lamantin
Comment appelle-t-on le petit du sanglier ?|Le marcassin|Le faon|Le levraut|Le goret
Comment appelle-t-on la femelle du cerf ?|La biche|La chevrette|La laie|La hase
Quel oiseau pond les plus gros œufs ?|L’autruche|L’aigle|L’émeu|Le cygne
De quoi se nourrit surtout le panda géant ?|De bambou|De feuilles d’eucalyptus|De fourmis|De poisson
Quel fruit donne les pruneaux ?|La prune|Le raisin|La figue|La datte
Quelle pâte entoure les éclairs ?|La pâte à choux|La pâte feuilletée|La pâte sablée|La pâte à brioche
Avec quoi fait-on traditionnellement le saké ?|Du riz|Du blé|Des pommes de terre|De l’orge
Quelle ville est surnommée la Grosse Pomme ?|New York|Los Angeles|Chicago|Boston
Quel pays a offert la statue de la Liberté aux États-Unis ?|La France|Le Royaume-Uni|L’Italie|L’Espagne
Quel est le plus haut sommet des Alpes ?|Le mont Blanc|Le Cervin|Le mont Rose|L’Eiger
Quelle ville accueille le Festival international du film en mai ?|Cannes|Deauville|Nice|Annecy
Quelle ville accueille un grand festival de théâtre en juillet ?|Avignon|Lyon|Arles|Nîmes
Combien de faces possède un cube ?|Six|Quatre|Huit|Douze
Combien de minutes dure un match de football, hors prolongation ?|90|80|60|100
Que mesure un sismographe ?|Les tremblements de terre|Le vent|La pression|La pluie
Que mesure un anémomètre ?|La vitesse du vent|L’humidité|L’altitude|La température
Qu’étudie un ornithologue ?|Les oiseaux|Les insectes|Les poissons|Les serpents
Quel groupe a chanté « Hey Jude » ?|The Beatles|The Rolling Stones|Queen|ABBA
De quel pays vient le groupe ABBA ?|La Suède|La Norvège|Le Danemark|Les Pays-Bas
Quelle est la couleur du cheval blanc d’Henri IV ?|Blanc|Gris|Noir|Bai
Combien de temps met la lumière du Soleil pour nous atteindre ?|Environ 8 minutes|Environ 8 secondes|Environ 1 heure|Environ 1 jour
Quel est le point d’ébullition de l’eau au niveau de la mer ?|100 °C|90 °C|80 °C|120 °C
Dans quel sport marque-t-on un « strike » en renversant dix quilles ?|Le bowling|La pétanque|Le curling|Le croquet
Quel jeu vidéo met en scène un plombier moustachu ?|Super Mario|Sonic|Zelda|Pac-Man
Quelle entreprise a créé la PlayStation ?|Sony|Nintendo|Sega|Microsoft
Quel personnage vit dans un ananas sous la mer ?|Bob l’éponge|Nemo|Ariel|Popeye
Dans quel pays se déroule la fête de la bière de Munich ?|L’Allemagne|L’Autriche|La Suisse|La Belgique
Quelle organisation a son siège à Genève ?|La Croix-Rouge internationale|L’OTAN|L’UNESCO|Interpol
Quelle ville est traversée par le Danube ?|Vienne|Berlin|Prague|Varsovie`;
const QZ_ECLAIR=`Une araignée est un insecte.|f
La tomate est un fruit au sens botanique.|v
La Grande Muraille de Chine se voit à l’œil nu depuis la Lune.|f
Le Groenland appartient au royaume du Danemark.|v
Les chauves-souris sont des mammifères.|v
Un jour sur Vénus dure plus longtemps qu’une année sur Vénus.|v
Le son voyage plus vite que la lumière.|f
Napoléon est né en Corse.|v
Les manchots vivent au pôle Nord.|f
La Suisse fait partie de l’Union européenne.|f
Le miel se conserve très longtemps sans s’abîmer.|v
Les requins ont des os.|f
L’Écosse a la licorne pour animal emblématique.|v
La tour Eiffel devait être démontée au bout de vingt ans.|v
Les escargots ont des dents.|v
Le cerveau humain n’utilise que 10 % de ses capacités.|f
L’Islande n’a pas de forêt du tout.|f
La banane pousse sur un arbre au tronc de bois.|f
L’eau de mer gèle à une température plus basse que l’eau douce.|v
Mozart était italien.|f
Le Nil coule vers le nord.|v
Un groupe sanguin peut être AB négatif.|v
Les crocodiles peuvent tirer la langue.|f
La capitale de la Nouvelle-Zélande est Auckland.|f
Le mot « robot » vient du tchèque.|v
Les koalas sont des ours.|f
La Russie touche la Norvège.|v
Une olympiade dure deux ans.|f
L’hippopotame est surtout herbivore.|v
Le diamant est fait de carbone.|v
Les papillons goûtent avec leurs pattes.|v
Jules César a été empereur romain.|f
Le violon est un instrument à vent.|f
La Joconde est peinte sur du bois.|v
Les flamants roses naissent roses.|f
L’Angleterre a déjà gagné la Coupe du monde de football masculine.|v
La mer Morte est en réalité un lac.|v
Le homard a le sang bleu.|v`;
const QZ_ESTIME=`Combien de marches faut-il pour monter à pied du sol au 2e étage de la tour Eiffel ?|674|200|1500|marches
En quelle année la tour Eiffel a-t-elle été inaugurée ?|1889|1800|1950|
Combien d’os compte un squelette humain adulte ?|206|100|400|os
Quelle est l’altitude de l’Everest ?|8849|5000|12000|m
Combien de pays compte l’Union européenne ?|27|10|50|pays
Quelle est la distance moyenne entre la Terre et la Lune ?|384000|100000|900000|km
Combien de touches compte un piano classique ?|88|40|140|touches
Combien de départements compte la France, outre-mer compris ?|101|60|140|départements
Quelle est la longueur officielle d’un marathon ?|42195|30000|55000|m
Combien de cartes compte un jeu de tarot français ?|78|40|120|cartes
Combien d’États membres compte l’ONU ?|193|120|250|États
Combien de dents a un adulte, dents de sagesse comprises ?|32|20|48|dents
Combien de dalmatiens dans le célèbre dessin animé de Disney ?|101|50|200|chiens
En quelle année l’homme a-t-il marché sur la Lune pour la première fois ?|1969|1940|1990|
Combien de jours compte une année bissextile ?|366|300|400|jours
À quelle vitesse va la lumière dans le vide, environ ?|300000|100000|600000|km/s
Combien de points vaut la mouche au centre d’une cible de fléchettes ?|50|10|100|points
Combien de kilomètres mesure la Loire, environ ?|1006|400|1800|km
Quelle hauteur fait la tour Eiffel, antennes comprises ?|330|150|600|m
Combien d’heures compte une semaine ?|168|100|250|heures
Combien de secondes dans une heure ?|3600|1000|8000|secondes
Quelle température fait-il à la surface du Soleil, environ ?|5500|1000|15000|°C
Combien de cases compte un plateau de Monopoly ?|40|20|80|cases
Combien de lettres compte le jeu de Scrabble français, jokers compris ?|102|60|160|lettres
En quelle année est sorti le premier film « Star Wars » ?|1977|1950|2000|
Quelle est la hauteur d’un panier de basket ?|305|200|400|cm
Combien d’étoiles sur le drapeau des États-Unis ?|50|10|90|étoiles
En quelle année le mur de Berlin est-il tombé ?|1989|1950|2010|
Combien de pièces y a-t-il au début d’une partie d’échecs ?|32|16|64|pièces
Combien de minutes dans une journée ?|1440|600|3000|minutes`;
const DATES=`Construction de la pyramide de Khéops|-2560
Premiers Jeux olympiques antiques|-776
Assassinat de Jules César|-44
Éruption du Vésuve sur Pompéi|79
Chute de l’Empire romain d’Occident|476
Couronnement impérial de Charlemagne|800
Bataille de Hastings|1066
Début du chantier de Notre-Dame de Paris|1163
Signature de la Magna Carta|1215
Mort de Jeanne d’Arc|1431
Chute de Constantinople|1453
Arrivée de Christophe Colomb en Amérique|1492
Bataille de Marignan|1515
Massacre de la Saint-Barthélemy|1572
Édit de Nantes|1598
Première de « Roméo et Juliette », environ|1595
Arrivée du Mayflower en Amérique|1620
Début du règne de Louis XIV|1643
Grand incendie de Londres|1666
Naissance de Mozart|1756
Indépendance des États-Unis|1776
Premier vol habité en montgolfière|1783
Prise de la Bastille|1789
Sacre de Napoléon|1804
Bataille de Waterloo|1815
Première photographie conservée, environ|1827
Abolition définitive de l’esclavage par la France|1848
Ouverture du canal de Suez|1869
Brevet du téléphone de Graham Bell|1876
Inauguration de la statue de la Liberté|1886
Inauguration de la tour Eiffel|1889
Première projection publique des frères Lumière|1895
Premiers Jeux olympiques modernes|1896
Ouverture du métro de Paris|1900
Premier Tour de France|1903
Naufrage du Titanic|1912
Début de la Première Guerre mondiale|1914
Armistice de la Grande Guerre|1918
Traversée de l’Atlantique par Lindbergh|1927
Première Coupe du monde de football|1930
Premiers congés payés en France|1936
Sortie de « Blanche-Neige » de Disney|1937
Débarquement de Normandie|1944
Invention du bikini|1946
Première ascension de l’Everest|1953
Lancement de Spoutnik|1957
Sortie du premier album d’Astérix|1961
Construction du mur de Berlin|1961
Assassinat de John F. Kennedy|1963
Premiers pas sur la Lune|1969
Mise en vente du premier Rubik’s Cube en Hongrie|1977
Premier vol commercial du Concorde|1976
Abolition de la peine de mort en France|1981
Catastrophe de Tchernobyl|1986
Chute du mur de Berlin|1989
Libération de Nelson Mandela|1990
Ouverture de Disneyland Paris|1992
Ouverture du tunnel sous la Manche|1994
Clonage de la brebis Dolly|1996
Première victoire de la France en Coupe du monde de football|1998
Sortie du premier film « Harry Potter »|2001
Mise en circulation des pièces en euros|2002
Création de Facebook|2004
Mise en ligne de la première vidéo YouTube|2005
Sortie du premier iPhone|2007
Première élection de Barack Obama|2008
Sortie de Minecraft en version complète|2011
Incendie de Notre-Dame de Paris|2019
Jeux olympiques de Paris avec épreuve de breaking|2024`;
