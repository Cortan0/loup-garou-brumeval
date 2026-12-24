/* Questions du grand quiz. Choix, rangés par thème pour varier dans une même partie : « question|bonne|fausse|fausse|fausse ». Éclair : « affirmation|v ou f ».
   Au plus près : « question|réponse|mini|maxi|unité ». DATES sert à la manche « Dans l’ordre » et à La frise. */
const QZ_THEMES={
/* Géographie */
geo:`Quel est le plus long fleuve de France ?|La Loire|Le Rhône|La Seine|La Garonne
Quelle est la capitale de l’Australie ?|Canberra|Sydney|Melbourne|Perth
Quelle est la capitale du Canada ?|Ottawa|Toronto|Montréal|Vancouver
Quel est le plus grand océan ?|Le Pacifique|L’Atlantique|L’océan Indien|L’Arctique
Quel pays a la forme d’une botte ?|L’Italie|La Grèce|Le Portugal|La Croatie
Dans quel pays se trouve le Machu Picchu ?|Le Pérou|La Bolivie|Le Chili|Le Mexique
Quelle mer borde la ville de Nice ?|La Méditerranée|L’Adriatique|La mer du Nord|La mer Noire
Quelle est la capitale de la Turquie ?|Ankara|Istanbul|Izmir|Antalya
Quelle est la capitale du Brésil ?|Brasilia|Rio de Janeiro|São Paulo|Salvador
Quel est le plus petit État du monde ?|Le Vatican|Monaco|Saint-Marin|Le Liechtenstein
Quel désert couvre le nord de l’Afrique ?|Le Sahara|Le Kalahari|Le Gobi|Le Namib
Quel est le plus haut sommet des Alpes ?|Le mont Blanc|Le Cervin|Le mont Rose|L’Eiger
Quelle ville est traversée par le Danube ?|Vienne|Berlin|Prague|Varsovie
Quelle est la capitale du Portugal ?|Lisbonne|Porto|Faro|Coimbra
Quelle est la capitale du Maroc ?|Rabat|Casablanca|Marrakech|Fès
Quelle est la capitale de la Suisse ?|Berne|Zurich|Genève|Bâle
Quelle est la capitale du Vietnam ?|Hanoï|Hô Chi Minh-Ville|Hué|Da Nang
Quelle est la capitale de l’Argentine ?|Buenos Aires|Córdoba|Rosario|Mendoza
Quelle est la capitale du Kenya ?|Nairobi|Mombasa|Kampala|Dodoma
Quelle est la capitale de la Norvège ?|Oslo|Bergen|Stockholm|Trondheim
Quelle est la capitale de l’Islande ?|Reykjavik|Akureyri|Tórshavn|Nuuk
Quelle est la capitale de la Mongolie ?|Oulan-Bator|Astana|Tachkent|Bichkek
Quelle est la capitale du Pérou ?|Lima|Cuzco|Quito|La Paz
Quelle est la capitale de la Nouvelle-Zélande ?|Wellington|Auckland|Christchurch|Hamilton
Quelle est la capitale du Sénégal ?|Dakar|Bamako|Saint-Louis|Conakry
Quel est le plus grand pays du monde par la superficie ?|La Russie|Le Canada|La Chine|Les États-Unis
Quel pays partage la plus longue frontière terrestre avec la France ?|Le Brésil|L’Espagne|La Belgique|L’Allemagne
Quelle chaîne de montagnes sépare la France de l’Espagne ?|Les Pyrénées|Les Alpes|Le Jura|Les Vosges
Quel est le plus haut sommet d’Afrique ?|Le Kilimandjaro|Le mont Kenya|Le Toubkal|Le mont Cameroun
Quel détroit sépare l’Espagne du Maroc ?|Gibraltar|Le Bosphore|Magellan|Ormuz
Dans quel pays se trouve la ville de Tombouctou ?|Le Mali|Le Niger|Le Tchad|La Mauritanie
Quelle est la plus grande île de la Méditerranée ?|La Sicile|La Sardaigne|Chypre|La Corse
À quel pays appartiennent les îles Canaries ?|L’Espagne|Le Portugal|Le Maroc|La France
Quelle ville française est la préfecture du Bas-Rhin ?|Strasbourg|Colmar|Mulhouse|Metz
Quel fleuve traverse Bordeaux ?|La Garonne|La Loire|L’Adour|La Charente
Quel fleuve traverse Londres ?|La Tamise|La Severn|Le Shannon|La Mersey
Quel fleuve traverse Le Caire ?|Le Nil|Le Tigre|L’Euphrate|Le Jourdain
Dans quel pays peut-on visiter les temples d’Angkor ?|Le Cambodge|La Thaïlande|Le Laos|La Birmanie
Quel pays compte le plus d’habitants en Afrique ?|Le Nigeria|L’Égypte|L’Éthiopie|L’Afrique du Sud
Combien de pays ont une frontière avec le Portugal ?|Un|Deux|Trois|Aucun
Quel océan borde la côte est des États-Unis ?|L’Atlantique|Le Pacifique|L’Arctique|L’océan Indien
Quel lac est le plus profond du monde ?|Le lac Baïkal|Le lac Tanganyika|Le lac Supérieur|Le lac Victoria
Dans quelle région se trouve Quimper ?|La Bretagne|La Normandie|Les Pays de la Loire|La Nouvelle-Aquitaine
Quelle ville est à cheval sur l’Europe et l’Asie ?|Istanbul|Moscou|Athènes|Tbilissi
Quel pays entoure entièrement le Lesotho ?|L’Afrique du Sud|La Namibie|Le Botswana|Le Mozambique
Quelle est la capitale de la Roumanie ?|Bucarest|Budapest|Sofia|Cluj
Quelle île française est surnommée l’île de Beauté ?|La Corse|La Réunion|Belle-Île|L’île de Ré
Quel volcan domine la ville de Naples ?|Le Vésuve|L’Etna|Le Stromboli|Le Vulcano
Quel est le plus long fleuve d’Europe ?|La Volga|Le Danube|Le Rhin|Le Dniepr
Dans quel pays se trouve la Transylvanie ?|La Roumanie|La Hongrie|La Slovaquie|La Serbie
Quelle est la capitale de l’Inde ?|New Delhi|Bombay|Calcutta|Bangalore
Quel désert est réputé le plus aride, au nord du Chili ?|L’Atacama|Le Gobi|Le Sonora|Le Mojave
Dans quelle ville se trouve la Cannebière ?|Marseille|Toulon|Nice|Montpellier`,
/* Pays et traditions */
monde:`Quelle est la monnaie du Japon ?|Le yen|Le yuan|Le won|Le baht
Quelle ville est surnommée la Grosse Pomme ?|New York|Los Angeles|Chicago|Boston
Dans quel pays se déroule la fête de la bière de Munich ?|L’Allemagne|L’Autriche|La Suisse|La Belgique
Quelle organisation a son siège à Genève ?|La Croix-Rouge internationale|L’OTAN|L’UNESCO|Interpol
Dans quel pays danse-t-on traditionnellement le flamenco ?|L’Espagne|Le Portugal|L’Argentine|Le Mexique
Dans quelle ville est né le tango, avec Montevideo ?|Buenos Aires|La Havane|Lima|Séville
Quelle est la monnaie du Royaume-Uni ?|La livre sterling|L’euro|La couronne|Le dollar
Quelle est la monnaie de l’Inde ?|La roupie|Le baht|Le dirham|Le yuan
Quelle est la monnaie de la Suède ?|La couronne|L’euro|Le florin|Le mark
Quel vêtement traditionnel japonais se ferme avec un obi ?|Le kimono|Le sari|Le poncho|Le boubou
Quel vêtement traditionnel porte-t-on en Écosse ?|Le kilt|Le dirndl|Le poncho|Le caftan
Quelle fête mexicaine honore les ancêtres début novembre ?|Le jour des Morts|La Pâque|Le carnaval|La Saint-Patrick
Quel pays fête la Saint-Patrick, son saint patron, le 17 mars ?|L’Irlande|L’Écosse|Le pays de Galles|L’Australie
Que lance-t-on pendant la fête indienne de Holi ?|Des poudres colorées|Des tomates|Des pétales séchés|Des lanternes
Que se lance-t-on à la Tomatina, en Espagne ?|Des tomates|Des oranges|De la farine|Des œufs
Quel mois est sacré et jeûné chez les musulmans ?|Le ramadan|Le muharram|Le safar|Le rajab
Quelle ville est célèbre pour son carnaval et ses masques sur les canaux ?|Venise|Bruges|Amsterdam|Vérone
Quel animal est sacré pour les hindous ?|La vache|Le tigre|Le paon|Le buffle
Combien de couleurs compte le drapeau de l’Italie ?|Trois|Deux|Quatre|Cinq
Quel pays a une feuille d’érable sur son drapeau ?|Le Canada|Le Liban|Le Japon|La Suède
Quel arbre figure sur le drapeau du Liban ?|Le cèdre|L’olivier|Le palmier|Le cyprès
Quel pays n’a pas un drapeau rectangulaire ?|Le Népal|Le Bhoutan|Le Sri Lanka|Cuba
Comment dit-on « merci » en japonais ?|Arigato|Sayonara|Konnichiwa|Sushi
Comment dit-on « bonjour » en grec ?|Kalimera|Efharisto|Yamas|Opa
Que veut dire « hakuna matata » en swahili ?|Sans souci|Bon voyage|Vive le roi|Bonne chance
Quelle langue parle-t-on au Brésil ?|Le portugais|L’espagnol|Le brésilien|L’italien
Combien de langues officielles compte la Belgique ?|Trois|Deux|Une|Quatre
Dans quel pays offre-t-on des poupées gigognes appelées matriochkas ?|La Russie|La Finlande|La Chine|L’Autriche
Dans quel pays se trouve la tour de Pise ?|L’Italie|L’Espagne|La Grèce|La Croatie
Quelle ville est surnommée la Ville éternelle ?|Rome|Athènes|Jérusalem|Le Caire
Quel monument indien l’empereur Shah Jahan a-t-il fait bâtir pour son épouse ?|Le Taj Mahal|Le Fort Rouge|Le Temple d’or|Le palais des Vents
Comment s’appelle la danse guerrière des Maoris ?|Le haka|La hula|Le tamouré|La capoeira
Quel art martial brésilien ressemble à une danse ?|La capoeira|Le judo|Le krav-maga|Le muay-thaï
De quel archipel vient la hula ?|Hawaï|Les Canaries|Les Philippines|Les Maldives
Quelle ville est surnommée la Cité des anges ?|Los Angeles|San Francisco|Miami|Las Vegas
Comment appelle-t-on le bain de vapeur finlandais ?|Le sauna|Le hammam|L’onsen|Le jacuzzi
Quel jour les Américains célèbrent-ils leur fête nationale ?|Le 4 juillet|Le 14 juillet|Le 1er mai|Le 25 novembre
Quel fruit sculpte-t-on pour Halloween ?|La citrouille|La pastèque|Le melon|La noix de coco
Comment appelle-t-on la maison de glace des Inuits ?|L’igloo|Le tipi|La yourte|La case
Quelle habitation ronde utilisent les nomades de Mongolie ?|La yourte|Le tipi|Le chalet|L’isba`,
/* Histoire */
histoire:`Quel roi était surnommé le Roi-Soleil ?|Louis XIV|Louis XVI|François Ier|Henri IV
Où Napoléon est-il mort ?|À Sainte-Hélène|À l’île d’Elbe|À Waterloo|À Paris
Quel pays a offert la statue de la Liberté aux États-Unis ?|La France|Le Royaume-Uni|L’Italie|L’Espagne
Quelle est la couleur du cheval blanc d’Henri IV ?|Blanc|Gris|Noir|Bai
Quel roi de France fut guillotiné en 1793 ?|Louis XVI|Louis XV|Charles X|Louis XVIII
Qui fut la dernière reine de la monarchie d’Ancien Régime ?|Marie-Antoinette|Catherine de Médicis|Anne d’Autriche|Marie de Médicis
Quel navigateur a dirigé la première expédition autour du monde ?|Magellan|Vasco de Gama|Jacques Cartier|James Cook
Quel peuple a bâti le Machu Picchu ?|Les Incas|Les Mayas|Les Aztèques|Les Olmèques
Quelle reine d’Égypte a séduit César et Marc Antoine ?|Cléopâtre|Néfertiti|Hatchepsout|Isis
Quel chef gaulois a affronté César à Alésia ?|Vercingétorix|Ambiorix|Brennus|Clovis
Quel général carthaginois a traversé les Alpes avec des éléphants ?|Hannibal|Spartacus|Scipion|Xerxès
Quel roi des Francs fut baptisé à Reims ?|Clovis|Charlemagne|Dagobert|Pépin le Bref
Quel cardinal fut le grand ministre de Louis XIII ?|Richelieu|Dubois|Fleury|Retz
Qui a lancé l’appel du 18 juin 1940 ?|Charles de Gaulle|Jean Moulin|Philippe Pétain|Léon Blum
Quelle pucelle a libéré Orléans des Anglais ?|Jeanne d’Arc|Jeanne Hachette|Geneviève|Aliénor d’Aquitaine
Quel empire a construit le Colisée ?|L’Empire romain|L’Empire ottoman|L’Empire perse|L’Empire byzantin
Quel président américain a aboli l’esclavage aux États-Unis ?|Abraham Lincoln|George Washington|Thomas Jefferson|Ulysses Grant
Qui fut le premier président des États-Unis ?|George Washington|Abraham Lincoln|Benjamin Franklin|John Adams
Quel mur a coupé une capitale européenne en deux de 1961 à 1989 ?|Le mur de Berlin|Le mur d’Hadrien|Le mur de Vienne|Le mur de l’Atlantique
Quelle guerre a opposé la France et l’Angleterre à la fin du Moyen Âge ?|La guerre de Cent Ans|La guerre de Trente Ans|La guerre de Sept Ans|La guerre des Deux-Roses
Quel château Louis XIV a-t-il transformé en immense palais ?|Versailles|Chambord|Fontainebleau|Chenonceau
Quelle maladie a ravagé l’Europe au milieu du XIVe siècle ?|La peste noire|Le choléra|La variole|La grippe espagnole
Quel peuple nordique naviguait sur des drakkars ?|Les Vikings|Les Huns|Les Celtes|Les Wisigoths
Qui menait les Huns au Ve siècle ?|Attila|Gengis Khan|Alaric|Tamerlan
Quel conquérant mongol a fondé un immense empire au XIIIe siècle ?|Gengis Khan|Attila|Saladin|Darius
En quelle année a commencé la Révolution française ?|1789|1799|1776|1815
Quelle pierre a permis à Champollion de déchiffrer les hiéroglyphes ?|La pierre de Rosette|La pierre de Bologne|La pierre philosophale|La pierre de Ré
Quel roi d’Angleterre a eu six épouses ?|Henri VIII|Richard Cœur de Lion|Charles Ier|Jacques II
Quelle ville fut ensevelie par le Vésuve en 79 ?|Pompéi|Syracuse|Ostie|Carthage
Quel paquebot a coulé après avoir heurté un iceberg en 1912 ?|Le Titanic|Le Lusitania|Le Normandie|Le France
Quel explorateur vénitien a raconté son voyage en Chine ?|Marco Polo|Amerigo Vespucci|Jean Cabot|Casanova
Quel était le métier de Robespierre avant la Révolution ?|Avocat|Médecin|Boulanger|Imprimeur
Où fut exilé Napoléon en 1814, avant les Cent-Jours ?|L’île d’Elbe|Sainte-Hélène|La Corse|Malte
Quelle femme a refusé de céder sa place dans un bus de Montgomery en 1955 ?|Rosa Parks|Angela Davis|Coretta King|Harriet Tubman
Qui a prononcé le discours « I have a dream » ?|Martin Luther King|Malcolm X|John F. Kennedy|Nelson Mandela
Quelle ville fut la capitale de l’Empire byzantin ?|Constantinople|Athènes|Antioche|Alexandrie
Quel prisonnier légendaire de Louis XIV avait le visage caché ?|Le Masque de fer|Le comte de Monte-Cristo|Vidocq|Cartouche
Quel hors-la-loi volait les riches dans la forêt de Sherwood ?|Robin des Bois|Zorro|Mandrin|Billy the Kid
Quelle année marque la fin de la Seconde Guerre mondiale ?|1945|1944|1943|1946
Quel droit les Françaises ont-elles exercé pour la première fois en 1945 ?|Le droit de vote|Le droit au divorce|Le droit de conduire|Le droit de travailler`,
/* Espace */
espace:`Quelle planète est la plus proche du Soleil ?|Mercure|Vénus|Mars|La Terre
Quelle est la plus grande planète du système solaire ?|Jupiter|Saturne|Neptune|Uranus
Combien de temps met la lumière du Soleil pour nous atteindre ?|Environ 8 minutes|Environ 8 secondes|Environ 1 heure|Environ 1 jour
Quelle planète est surnommée la planète rouge ?|Mars|Vénus|Jupiter|Mercure
Quelle planète est célèbre pour ses grands anneaux brillants ?|Saturne|Mars|Vénus|Mercure
Combien de planètes compte le système solaire ?|Huit|Neuf|Sept|Dix
Quel astre a perdu son statut de planète en 2006 ?|Pluton|Cérès|Neptune|Éris
Dans quelle galaxie vivons-nous ?|La Voie lactée|Andromède|Le Triangle|La galaxie du Sombrero
Qui fut le premier humain dans l’espace ?|Youri Gagarine|Neil Armstrong|John Glenn|Alexeï Leonov
Qui a marché le premier sur la Lune ?|Neil Armstrong|Buzz Aldrin|Michael Collins|Youri Gagarine
Quel animal nommé Laïka est parti dans l’espace en 1957 ?|Une chienne|Une guenon|Une chatte|Une souris
Quelle mission a posé les premiers humains sur la Lune ?|Apollo 11|Apollo 13|Gemini 4|Soyouz 1
Quelle est la planète la plus chaude du système solaire ?|Vénus|Mercure|Mars|Jupiter
Comment s’appelle l’étoile la plus proche de la Terre ?|Le Soleil|Proxima du Centaure|Sirius|L’étoile polaire
Combien de temps met la Terre pour faire le tour du Soleil ?|Environ 365 jours|Environ 30 jours|Environ 24 heures|Environ 100 jours
Qu’est-ce qui provoque surtout les marées ?|L’attraction de la Lune|Le vent|La rotation des pôles|Les courants chauds
Comment appelle-t-on une étoile filante arrivée jusqu’au sol ?|Une météorite|Une comète|Un astéroïde|Un satellite
Quelle comète célèbre revient environ tous les 76 ans ?|Halley|Hale-Bopp|Tchouri|Encke
Quel télescope spatial a été lancé en 1990 ?|Hubble|James-Webb|Kepler|Spitzer
Quel phénomène colore le ciel polaire de vert ?|L’aurore boréale|L’arc-en-ciel|La foudre|Le mirage
Que se passe-t-il pendant une éclipse solaire ?|La Lune passe devant le Soleil|La Terre passe devant le Soleil|Le Soleil s’éteint un instant|Vénus cache la Lune
Quel Français a passé six mois dans l’ISS en 2016 et 2017 ?|Thomas Pesquet|Jean-Loup Chrétien|Patrick Baudry|Philippe Perrin
Comment s’appelle le robot de la NASA posé sur Mars en 2012 ?|Curiosity|Philae|Rosetta|Cassini
Quelle constellation contient l’étoile polaire ?|La Petite Ourse|Orion|Cassiopée|Le Cygne
Quelle est la planète la plus éloignée du Soleil ?|Neptune|Uranus|Saturne|Jupiter
Quelle grande tache Jupiter porte-t-elle depuis des siècles ?|Une tempête rouge|Un océan noir|Un cratère blanc|Une forêt verte
De quoi le Soleil est-il surtout composé ?|D’hydrogène|De lave|D’oxygène|De fer
Quel astre tourne autour de la Terre ?|La Lune|Le Soleil|Mars|Vénus
Comment appelle-t-on la phase où la Lune est invisible ?|La nouvelle lune|La pleine lune|Le premier quartier|La lune rousse
D’où décollent les fusées Ariane ?|Kourou|Toulouse|Cap Canaveral|Baïkonour
Quel savant italien a observé les lunes de Jupiter en 1610 ?|Galilée|Copernic|Léonard de Vinci|Volta
Quelle unité mesure les distances entre les étoiles ?|L’année-lumière|Le nœud|Le mille marin|Le mégamètre
Qui a placé le Soleil au centre du système au XVIe siècle ?|Copernic|Ptolémée|Newton|Aristote
Comment s’appellent les deux lunes de Mars ?|Phobos et Déimos|Io et Europe|Titan et Rhéa|Castor et Pollux
Quel trou a une gravité si forte que la lumière n’en sort pas ?|Le trou noir|Le trou de ver|Le trou d’ozone|Le trou blanc
Autour de quelle planète tourne Titan ?|Saturne|Jupiter|Neptune|Mars`,
/* Arts */
arts:`Qui a peint « La Nuit étoilée » ?|Vincent van Gogh|Claude Monet|Paul Cézanne|Salvador Dalí
Qui a peint « Guernica » ?|Pablo Picasso|Joan Miró|Henri Matisse|Francisco de Goya
Dans quelle ville se trouve la Sagrada Família ?|Barcelone|Madrid|Séville|Valence
Dans quelle ville se trouve le Colisée ?|Rome|Athènes|Naples|Vérone
Quelle ville accueille un grand festival de théâtre en juillet ?|Avignon|Lyon|Arles|Nîmes
Qui a peint « La Joconde » ?|Léonard de Vinci|Raphaël|Michel-Ange|Botticelli
Qui a peint « La Naissance de Vénus » ?|Botticelli|Titien|Léonard de Vinci|Le Caravage
Qui a peint le plafond de la chapelle Sixtine ?|Michel-Ange|Raphaël|Giotto|Donatello
Qui a peint une célèbre série de nymphéas à Giverny ?|Claude Monet|Edgar Degas|Auguste Renoir|Camille Pissarro
Qui a peint « Le Cri » ?|Edvard Munch|Gustav Klimt|Egon Schiele|Paul Klee
Qui a peint « Le Baiser » couvert de feuilles d’or ?|Gustav Klimt|Alfons Mucha|Edvard Munch|Marc Chagall
Qui a sculpté « Le Penseur » ?|Auguste Rodin|Camille Claudel|Michel-Ange|Alberto Giacometti
Qui a peint « La Jeune Fille à la perle » ?|Johannes Vermeer|Rembrandt|Rubens|Jan van Eyck
Quel peintre surréaliste a peint des montres molles ?|Salvador Dalí|René Magritte|Joan Miró|Max Ernst
Quel artiste belge a écrit « Ceci n’est pas une pipe » ?|René Magritte|Hergé|Paul Delvaux|James Ensor
Quel artiste a peint des boîtes de soupe Campbell ?|Andy Warhol|Roy Lichtenstein|Keith Haring|Jackson Pollock
Quel artiste de rue a vu son œuvre se déchirer aux enchères en 2018 ?|Banksy|Invader|JR|Shepard Fairey
Quel musée parisien occupe une ancienne gare ?|Le musée d’Orsay|Le Louvre|Le Centre Pompidou|Le musée Rodin
Dans quel musée est exposée la « Vénus de Milo » ?|Le Louvre|Le British Museum|Le Prado|Les Offices
Qui a conçu la pyramide du Louvre ?|Ieoh Ming Pei|Jean Nouvel|Renzo Piano|Le Corbusier
Quel architecte a dessiné la Sagrada Família ?|Antoni Gaudí|Gustave Eiffel|Frank Gehry|Oscar Niemeyer
Quel peintre s’est coupé un morceau d’oreille ?|Vincent van Gogh|Paul Gauguin|Paul Cézanne|Toulouse-Lautrec
Quel peintre est parti vivre à Tahiti ?|Paul Gauguin|Henri Matisse|Georges Seurat|Édouard Manet
Quelle artiste mexicaine est connue pour ses autoportraits ?|Frida Kahlo|Tamara de Lempicka|Georgia O’Keeffe|Berthe Morisot
Quel mouvement Claude Monet a-t-il contribué à lancer ?|L’impressionnisme|Le cubisme|Le surréalisme|Le pop art
Quel mouvement Picasso et Braque ont-ils créé ?|Le cubisme|Le fauvisme|Le dadaïsme|Le futurisme
Quelles couleurs mélange-t-on pour obtenir du vert ?|Le bleu et le jaune|Le bleu et le rouge|Le rouge et le jaune|Le violet et le jaune
Quelles sont les couleurs primaires en peinture ?|Bleu, rouge, jaune|Vert, orange, violet|Noir, blanc, gris|Rouge, vert, blanc
Comment appelle-t-on l’art japonais du papier plié ?|L’origami|L’ikebana|Le kabuki|Le haïku
Comment appelle-t-on l’art de la belle écriture ?|La calligraphie|La typographie|La sténographie|La graphologie
Quel photographe a pris « Le Baiser de l’hôtel de ville » ?|Robert Doisneau|Henri Cartier-Bresson|Willy Ronis|Brassaï
Quel couturier a imaginé la petite robe noire et le parfum N° 5 ?|Coco Chanel|Christian Dior|Yves Saint Laurent|Hubert de Givenchy
Quel ballet de Tchaïkovski oppose un jouet au roi des souris ?|Casse-Noisette|Pétrouchka|Coppélia|Giselle
Comment appelle-t-on une peinture faite sur un enduit frais ?|Une fresque|Une aquarelle|Une gouache|Une estampe
Qui a peint « La Liberté guidant le peuple » ?|Eugène Delacroix|Théodore Géricault|Jacques-Louis David|Ingres
Qui a peint « Le Radeau de la Méduse » ?|Théodore Géricault|Eugène Delacroix|Gustave Courbet|Nicolas Poussin
Qui a gravé « La Grande Vague de Kanagawa » ?|Hokusai|Hiroshige|Murakami|Utamaro
Quel peintre a collectionné les danseuses en tutu sur ses toiles ?|Edgar Degas|Paul Signac|Alfred Sisley|Eugène Boudin
Quelle technique consiste à peindre par petits points ?|Le pointillisme|Le lavis|Le pochoir|Le glacis
Quel matériau travaille un souffleur de Murano ?|Le verre|Le marbre|Le bronze|Le bois
Quel monument de Paris Gustave Eiffel a-t-il construit ?|La tour Eiffel|L’Arc de triomphe|Le Sacré-Cœur|Le Panthéon`,
/* Musique */
musique:`Combien de cordes possède un violon ?|Quatre|Cinq|Six|Trois
Quel instrument Frédéric Chopin pratiquait-il ?|Le piano|Le violon|La flûte|Le violoncelle
Quel compositeur a écrit « Les Quatre Saisons » ?|Vivaldi|Mozart|Bach|Beethoven
Quel groupe a chanté « Hey Jude » ?|The Beatles|The Rolling Stones|Queen|ABBA
De quel pays vient le groupe ABBA ?|La Suède|La Norvège|Le Danemark|Les Pays-Bas
Combien de cordes a une guitare classique ?|Six|Quatre|Cinq|Huit
Combien de touches noires y a-t-il dans une octave de piano ?|Cinq|Sept|Quatre|Six
Quel compositeur devenu sourd a écrit la « Neuvième Symphonie » avec l’« Ode à la joie » ?|Beethoven|Mozart|Brahms|Schubert
Qui a composé « La Flûte enchantée » ?|Mozart|Verdi|Haydn|Rossini
Qui a composé le « Boléro » ?|Maurice Ravel|Claude Debussy|Erik Satie|Hector Berlioz
Qui a composé l’opéra « Carmen » ?|Georges Bizet|Giuseppe Verdi|Jules Massenet|Charles Gounod
Qui a composé « Le Lac des cygnes » ?|Tchaïkovski|Stravinsky|Prokofiev|Rachmaninov
Quel chanteur était surnommé le King ?|Elvis Presley|Michael Jackson|Chuck Berry|Johnny Cash
Quel chanteur était surnommé le roi de la pop ?|Michael Jackson|Prince|Elvis Presley|Stevie Wonder
Qui chantait « La Vie en rose » ?|Édith Piaf|Barbara|Dalida|Juliette Gréco
Qui chantait « Ne me quitte pas » ?|Jacques Brel|Georges Brassens|Léo Ferré|Charles Trenet
Quel était le groupe de Freddie Mercury ?|Queen|Genesis|Pink Floyd|The Who
De quel pays venait Bob Marley ?|La Jamaïque|Cuba|Haïti|Trinité-et-Tobago
Quel duo français portait des casques de robots ?|Daft Punk|Justice|Air|Cassius
De quel pays vient la chanteuse Björk ?|L’Islande|La Suède|La Finlande|Le Danemark
De quel pays vient le groupe U2 ?|L’Irlande|L’Écosse|L’Australie|Les États-Unis
De quel pays vient le groupe AC/DC ?|L’Australie|Le Royaume-Uni|Les États-Unis|Le Canada
De quel pays vient la K-pop ?|La Corée du Sud|Le Japon|La Chine|La Thaïlande
Quel chanteur belge a interprété « Papaoutai » ?|Stromae|Damso|Roméo Elvis|Arno
Quel instrument Louis Armstrong jouait-il ?|La trompette|Le saxophone|La clarinette|La contrebasse
Quel instrument a des pédales, des cordes et se joue assis entre les bras ?|La harpe|La mandoline|Le luth|La viole
À quelle famille appartient le saxophone ?|Les bois|Les cuivres|Les cordes|Les percussions
Quelle voix d’homme est la plus grave ?|La basse|Le baryton|Le ténor|Le contre-ténor
Quelle voix de femme est la plus aiguë ?|La soprano|L’alto|La mezzo-soprano|La contralto
Combien de lignes compte une portée musicale ?|Cinq|Quatre|Six|Sept
Quelle note suit le « fa » dans la gamme ?|Sol|La|Mi|Si
Quel instrument est typique de l’Écosse ?|La cornemuse|L’accordéon|Le banjo|Le bandonéon
Quel instrument indien Ravi Shankar a-t-il fait connaître ?|Le sitar|Le tabla|Le koto|L’oud
Quel festival américain a marqué l’été 1969 ?|Woodstock|Coachella|Lollapalooza|Burning Man
Quel chanteur est l’auteur de « La Bohème » ?|Charles Aznavour|Yves Montand|Gilbert Bécaud|Serge Reggiani
Quel pays a remporté l’Eurovision 1974 avec « Waterloo » ?|La Suède|Le Royaume-Uni|La France|Israël
Quel groupe anglais a sorti l’album « The Dark Side of the Moon » ?|Pink Floyd|Led Zeppelin|The Beatles|The Clash
Quel rocker français chantait « Allumer le feu » ?|Johnny Hallyday|Eddy Mitchell|Jacques Dutronc|Alain Bashung
Quelle chanteuse québécoise a interprété « My Heart Will Go On » ?|Céline Dion|Lara Fabian|Isabelle Boulay|Garou
Quel mot italien indique de jouer doucement ?|Piano|Forte|Presto|Allegro
Que fait un chef d’orchestre avec son bras droit, le plus souvent ?|Il bat la mesure|Il tourne les pages|Il accorde le violon|Il joue du triangle`,
/* Livres */
livres:`Qui a écrit « Les Misérables » ?|Victor Hugo|Émile Zola|Alexandre Dumas|Gustave Flaubert
Qui a écrit « Le Petit Prince » ?|Antoine de Saint-Exupéry|Jules Verne|Marcel Pagnol|Jacques Prévert
Dans quelle maison de Poudlard est Harry Potter ?|Gryffondor|Serpentard|Serdaigle|Poufsouffle
Qui a écrit « Le Comte de Monte-Cristo » ?|Alexandre Dumas|Victor Hugo|Honoré de Balzac|Théophile Gautier
Qui a écrit « Vingt mille lieues sous les mers » ?|Jules Verne|H. G. Wells|Robert Louis Stevenson|Pierre Loti
Qui a écrit « Germinal » ?|Émile Zola|Guy de Maupassant|Stendhal|Victor Hugo
Qui a écrit « Madame Bovary » ?|Gustave Flaubert|Honoré de Balzac|George Sand|Marcel Proust
Qui a écrit « Les Fleurs du mal » ?|Charles Baudelaire|Arthur Rimbaud|Paul Verlaine|Alfred de Musset
Qui a écrit « L’Étranger » ?|Albert Camus|Jean-Paul Sartre|Boris Vian|André Gide
Qui a écrit « Le Malade imaginaire » ?|Molière|Racine|Corneille|Marivaux
Qui a écrit « Le Cid » ?|Corneille|Racine|Molière|Beaumarchais
Qui a écrit « Le Corbeau et le Renard » en vers français ?|Jean de La Fontaine|Charles Perrault|Jean Racine|Pierre de Ronsard
Qui a écrit « Hamlet » ?|William Shakespeare|Oscar Wilde|Christopher Marlowe|Charles Dickens
Qui a écrit « 1984 » ?|George Orwell|Aldous Huxley|Ray Bradbury|Philip K. Dick
Qui a écrit « Le Seigneur des anneaux » ?|J. R. R. Tolkien|C. S. Lewis|George R. R. Martin|Terry Pratchett
Qui a créé Sherlock Holmes ?|Arthur Conan Doyle|Agatha Christie|Edgar Allan Poe|Maurice Leblanc
Qui a créé Arsène Lupin ?|Maurice Leblanc|Gaston Leroux|Georges Simenon|Eugène Sue
Qui a créé le commissaire Maigret ?|Georges Simenon|Fred Vargas|San-Antonio|Maurice Leblanc
Quel est le prénom du détective Poirot ?|Hercule|Achille|Hector|Auguste
Qui a écrit « Frankenstein » ?|Mary Shelley|Bram Stoker|Jane Austen|Emily Brontë
Qui a écrit « Dracula » ?|Bram Stoker|Mary Shelley|Edgar Allan Poe|Stephen King
Qui a écrit « Orgueil et Préjugés » ?|Jane Austen|Charlotte Brontë|Virginia Woolf|Agatha Christie
Qui a écrit « Don Quichotte » ?|Cervantès|Lope de Vega|García Lorca|Borges
Qui a écrit « Cent ans de solitude » ?|Gabriel García Márquez|Pablo Neruda|Paulo Coelho|Isabel Allende
Qui a écrit « Le Vieil Homme et la mer » ?|Ernest Hemingway|John Steinbeck|Herman Melville|Jack London
Quelle baleine poursuit le capitaine Achab ?|Moby Dick|Willy|Monstro|Bruce
Qui a écrit « Guerre et Paix » ?|Léon Tolstoï|Fiodor Dostoïevski|Anton Tchekhov|Alexandre Pouchkine
Qui dit au Petit Prince qu’on ne voit bien qu’avec le cœur ?|Le renard|La rose|Le serpent|L’allumeur de réverbères
Comment s’appelle le voisin de cellule qui instruit Edmond Dantès ?|L’abbé Faria|Le père Goriot|L’abbé Mouret|Caderousse
Combien sont les mousquetaires du roman de Dumas, d’Artagnan compris ?|Quatre|Trois|Cinq|Sept
Quel personnage des « Misérables » vole un pain ?|Jean Valjean|Javert|Marius|Thénardier
Quel conte met en scène une pantoufle de verre ?|Cendrillon|Peau d’âne|Blanche-Neige|Raiponce
Qui a écrit « La Petite Sirène » ?|Hans Christian Andersen|Les frères Grimm|Charles Perrault|Lewis Carroll
Qui a écrit « Alice au pays des merveilles » ?|Lewis Carroll|James Barrie|Roald Dahl|Rudyard Kipling
Qui a écrit « Le Livre de la jungle » ?|Rudyard Kipling|Jack London|Daniel Defoe|Mark Twain
Qui a écrit « Charlie et la Chocolaterie » ?|Roald Dahl|J. K. Rowling|Enid Blyton|Michael Ende
Quel prix littéraire français est remis chaque automne chez Drouant ?|Le Goncourt|Le Nobel|Le César|Le Booker
Que cherche Harry Potter au quai neuf trois quarts ?|Le train pour Poudlard|La banque des sorciers|Une baguette|La carte du Maraudeur
Dans quel roman les pompiers brûlent-ils les livres ?|Fahrenheit 451|1984|Dune|Le Meilleur des mondes
Comment appelle-t-on un poème japonais de dix-sept syllabes ?|Un haïku|Un sonnet|Une ode|Une ballade
Combien de vers compte un sonnet ?|Quatorze|Douze|Dix|Seize`,
/* Animaux */
animaux:`Quel animal est le plus rapide sur terre ?|Le guépard|Le lion|L’antilope|L’autruche
Combien de cœurs possède une pieuvre ?|Trois|Un|Deux|Huit
Quel animal est un cétacé ?|Le dauphin|Le requin|Le phoque|Le lamantin
Comment appelle-t-on le petit du sanglier ?|Le marcassin|Le faon|Le levraut|Le goret
Comment appelle-t-on la femelle du cerf ?|La biche|La chevrette|La laie|La hase
Quel oiseau pond les plus gros œufs ?|L’autruche|L’aigle|L’émeu|Le cygne
De quoi se nourrit surtout le panda géant ?|De bambou|De feuilles d’eucalyptus|De fourmis|De poisson
Quel est le plus grand animal du monde ?|La baleine bleue|L’éléphant d’Afrique|Le requin-baleine|Le cachalot
Quel mammifère sait vraiment voler ?|La chauve-souris|L’écureuil volant|Le lémurien|Le galago
Quel mammifère pond des œufs ?|L’ornithorynque|Le pangolin|Le tatou|Le hérisson
Combien de pattes a une araignée ?|Huit|Six|Dix|Douze
Combien de pattes a un insecte ?|Six|Huit|Quatre|Dix
Comment appelle-t-on le petit de la jument ?|Le poulain|Le veau|L’ânon|Le chevreau
Comment appelle-t-on le petit de l’oie ?|L’oison|Le caneton|Le dindonneau|L’aiglon
Comment appelle-t-on la femelle du sanglier ?|La laie|La truie|La biche|La hase
Comment appelle-t-on la femelle du lièvre ?|La hase|La lapine|La laie|La renarde
Quel cri pousse la chouette ?|Elle hulule|Elle croasse|Elle cancane|Elle glapit
Quel cri pousse le corbeau ?|Il croasse|Il coasse|Il jacasse|Il roucoule
Quel cri pousse l’éléphant ?|Il barrit|Il brame|Il blatère|Il meugle
Quel animal brame ?|Le cerf|Le bœuf|L’âne|Le loup
Quel animal change de couleur et bouge ses yeux séparément ?|Le caméléon|Le gecko|L’iguane|La salamandre
Quel oiseau vole à reculons ?|Le colibri|L’hirondelle|Le martinet|Le faucon
Quel est l’oiseau le plus rapide en piqué ?|Le faucon pèlerin|L’aigle royal|Le martinet|L’albatros
Quel animal a le plus long cou ?|La girafe|L’autruche|Le lama|Le chameau
Combien de bosses a un dromadaire ?|Une|Deux|Trois|Aucune
Où vivent les kangourous à l’état sauvage ?|En Australie|En Afrique du Sud|En Argentine|En Inde
Quel animal construit des barrages ?|Le castor|La loutre|Le ragondin|Le raton laveur
Quel poisson porte les petits dans la poche du mâle ?|L’hippocampe|Le poisson-clown|La raie|Le saumon
Quel poisson remonte les rivières pour pondre là où il est né ?|Le saumon|Le thon|La sole|La sardine
Où les manchots empereurs couvent-ils leurs œufs ?|Sur leurs pattes|Dans un terrier|Dans l’eau|Dans un arbre
Qui couve l’œuf chez le manchot empereur ?|Le mâle|La femelle|Les deux ensemble|Personne
Quel animal est un marsupial ?|Le koala|Le paresseux|Le panda roux|Le lémurien
Que produit le ver à soie ?|Un cocon|Du miel|De la cire|De la nacre
Comment appelle-t-on la maison des abeilles élevées ?|La ruche|Le guêpier|La fourmilière|Le clapier
Quel reptile perd sa queue pour s’échapper ?|Le lézard|La vipère|La tortue|Le crocodile
Quel est le plus grand félin sauvage ?|Le tigre|Le lion|Le jaguar|La panthère
Quel animal est l’emblème du WWF ?|Le panda|Le tigre|L’ours polaire|La baleine
Que mange surtout un koala ?|De l’eucalyptus|Du bambou|Des insectes|Des racines
Quel animal rit, dit-on, dans la savane ?|La hyène|Le chacal|Le babouin|Le phacochère
Quel animal est réputé le plus lent des mammifères ?|Le paresseux|Le tatou|Le blaireau|Le porc-épic
Comment s’appelle un groupe de loups ?|Une meute|Un troupeau|Un essaim|Une harde
Comment s’appelle un groupe d’abeilles en vol ?|Un essaim|Une meute|Un banc|Une nuée
Quelle race de chien a une langue bleue ?|Le chow-chow|Le dalmatien|Le husky|Le carlin
De quelle couleur est la peau de l’ours polaire sous ses poils ?|Noire|Blanche|Rose|Grise
Quel grand singe roux vit à Bornéo et à Sumatra ?|L’orang-outan|Le gorille|Le chimpanzé|Le gibbon`,
/* Sciences */
sciences:`Quel est le symbole chimique de l’or ?|Au|Or|Ag|Go
Quel gaz les plantes absorbent-elles pour la photosynthèse ?|Le dioxyde de carbone|L’oxygène|L’azote|L’hélium
Qui a découvert la pénicilline ?|Alexander Fleming|Louis Pasteur|Marie Curie|Robert Koch
Qui a formulé la théorie de la relativité ?|Albert Einstein|Isaac Newton|Niels Bohr|Galilée
Combien de faces possède un cube ?|Six|Quatre|Huit|Douze
Que mesure un sismographe ?|Les tremblements de terre|Le vent|La pression|La pluie
Que mesure un anémomètre ?|La vitesse du vent|L’humidité|L’altitude|La température
Quel est le point d’ébullition de l’eau au niveau de la mer ?|100 °C|90 °C|80 °C|120 °C
Quelle est la formule chimique de l’eau ?|H2O|CO2|O2|NaCl
Quel est le symbole chimique du fer ?|Fe|Fr|F|Ir
Quel est le symbole chimique de l’argent ?|Ag|Ar|Au|At
Quel est le nom chimique du sel de table ?|Chlorure de sodium|Bicarbonate de soude|Sulfate de cuivre|Nitrate de potassium
Quel gaz est le plus abondant dans l’air ?|L’azote|L’oxygène|Le dioxyde de carbone|L’argon
Quel gaz fait flotter les ballons de fête ?|L’hélium|Le néon|L’oxygène|Le méthane
Quel métal est liquide à température ambiante ?|Le mercure|L’étain|Le plomb|Le zinc
Avec quel métal fabrique-t-on surtout les canettes ?|L’aluminium|Le cuivre|Le plomb|L’or
Quelle est l’unité de la force ?|Le newton|Le watt|Le volt|Le pascal
Quelle est l’unité de la puissance électrique ?|Le watt|L’ampère|L’ohm|Le lumen
Quelle est l’unité de fréquence ?|Le hertz|Le joule|Le tesla|Le décibel
Que mesure un baromètre ?|La pression de l’air|Le vent|La pluie|La lumière
Que mesure-t-on en décibels ?|L’intensité du son|La lumière|La vitesse|La chaleur
Quel est l’angle d’un angle droit ?|90 degrés|45 degrés|180 degrés|60 degrés
Combien vaut la somme des angles d’un triangle ?|180 degrés|360 degrés|90 degrés|270 degrés
Combien de côtés a un hexagone ?|Six|Cinq|Huit|Sept
Combien de côtés a un dodécagone ?|Douze|Dix|Vingt|Deux
Quelle est la racine carrée de 144 ?|12|14|11|16
Combien font 7 fois 8 ?|56|54|48|64
Quel nombre vaut environ 3,14 ?|Pi|Le nombre d’or|Phi|Epsilon
Que donne un nombre multiplié par zéro ?|Zéro|Le même nombre|Un|L’infini
Quel est le plus petit nombre premier ?|2|1|3|0
Quel nombre s’écrit L en chiffres romains ?|50|100|500|5
Quel nombre s’écrit D en chiffres romains ?|500|50|1000|100
Quelle savante a reçu deux prix Nobel, en physique et en chimie ?|Marie Curie|Irène Joliot-Curie|Rosalind Franklin|Lise Meitner
Quel savant aurait crié « Eurêka » dans son bain ?|Archimède|Pythagore|Euclide|Thalès
Quel savant est lié à la chute d’une pomme ?|Isaac Newton|Galilée|Albert Einstein|Blaise Pascal
Qui a proposé la théorie de l’évolution par la sélection naturelle ?|Charles Darwin|Gregor Mendel|Louis Pasteur|Carl von Linné
Qui a mis au point le vaccin contre la rage ?|Louis Pasteur|Alexander Fleming|Edward Jenner|Robert Koch
Quel savant a classé les éléments chimiques en tableau ?|Mendeleïev|Lavoisier|Dalton|Bohr
Quel est l’état de l’eau à −10 °C, normalement ?|Solide|Liquide|Gazeux|Plasma
Comment appelle-t-on le passage de l’état solide à l’état liquide ?|La fusion|La condensation|La sublimation|L’évaporation
Quelle pierre précieuse est verte ?|L’émeraude|Le rubis|Le saphir|L’améthyste
Quelle pierre précieuse est rouge ?|Le rubis|L’opale|La topaze|Le jade
Quel est le minéral naturel le plus dur ?|Le diamant|Le quartz|Le granite|Le marbre
Quelle roche volcanique flotte sur l’eau ?|La pierre ponce|Le basalte|L’obsidienne|Le granite
Quelle échelle classe les séismes ?|L’échelle de Richter|L’échelle de Beaufort|L’échelle de Scoville|L’échelle de Mohs
Que mesure l’échelle de Scoville ?|Le piquant du piment|La dureté des roches|Le vent|Le sucre`,
/* Corps humain */
corps:`Quel os est le plus long du corps humain ?|Le fémur|Le tibia|L’humérus|La colonne
Combien de dents de lait a un enfant ?|20|16|24|32
Quel est l’organe le plus étendu du corps humain ?|La peau|Le foie|Les poumons|L’intestin
Quel organe pompe le sang ?|Le cœur|Le foie|Le poumon|La rate
Quel organe filtre le sang et fabrique l’urine ?|Le rein|L’estomac|Le pancréas|La vessie
Quel est le plus petit os du corps humain ?|L’étrier, dans l’oreille|La rotule|Le coccyx|L’os du petit doigt
Où se trouve la rotule ?|Au genou|Au coude|À l’épaule|À la cheville
Où se trouve le tympan ?|Dans l’oreille|Dans l’œil|Dans la gorge|Dans le nez
Où se trouve la clavicule ?|Près de l’épaule|Dans le pied|Dans le bassin|Au poignet
Quelle partie colorée de l’œil entoure la pupille ?|L’iris|La rétine|La cornée|Le cristallin
Quelle vitamine le soleil aide-t-il à fabriquer ?|La vitamine D|La vitamine C|La vitamine A|La vitamine K
Quelle vitamine trouve-t-on surtout dans les agrumes ?|La vitamine C|La vitamine D|La vitamine B12|La vitamine K
Quel manque causait le scorbut chez les marins ?|La vitamine C|Le fer|Le sel|Le calcium
Combien de côtes a normalement un être humain ?|24|12|20|30
Quel muscle permet surtout de respirer ?|Le diaphragme|Le biceps|Le deltoïde|Le quadriceps
Où se trouve le biceps ?|Dans le bras|Dans la cuisse|Dans le dos|Dans le mollet
Où se trouvent les quadriceps ?|Dans la cuisse|Dans le bras|Dans le ventre|Dans le cou
Combien de temps dure en moyenne une grossesse ?|Neuf mois|Sept mois|Onze mois|Six mois
Quel sens utilise-t-on avec les papilles ?|Le goût|L’odorat|Le toucher|L’ouïe
Quelle est la température normale du corps, environ ?|37 °C|35 °C|39 °C|33 °C
Quelles cellules transportent l’oxygène dans le sang ?|Les globules rouges|Les globules blancs|Les plaquettes|Les neurones
Quelles cellules transmettent les messages nerveux ?|Les neurones|Les plaquettes|Les globules rouges|Les cellules grasses
Quel groupe sanguin est dit donneur universel ?|O négatif|AB positif|A positif|B négatif
Quelle hormone fait baisser le sucre dans le sang ?|L’insuline|L’adrénaline|La mélatonine|La cortisone
Quelle hormone aide à s’endormir ?|La mélatonine|L’adrénaline|L’insuline|La dopamine
Que soigne un cardiologue ?|Le cœur|La peau|Les os|Les yeux
Que soigne un dermatologue ?|La peau|Les dents|Le cœur|Les reins
Que soigne un ophtalmologue ?|Les yeux|Les oreilles|Les pieds|Les poumons
Que soigne un podologue ?|Les pieds|Les enfants|Les mains|Les poumons
Que soigne un pédiatre ?|Les enfants|Les pieds|Les animaux|Les nerfs
Quelle maladie d’enfance donne des boutons qui grattent ?|La varicelle|L’otite|L’angine|La bronchite
Quel est le nom savant du mal de tête ?|La céphalée|La myalgie|L’otite|La gastralgie
Que n’arrive pas à faire un insomniaque ?|Dormir|Manger|Marcher|Entendre
Combien de paires de chromosomes a un être humain ?|23|46|12|32
Où se trouvent les cordes vocales ?|Dans le larynx|Dans les poumons|Sur la langue|Dans le nez
Quel os protège le cerveau ?|Le crâne|Le sternum|L’omoplate|Le bassin
Que lave-t-on dans un pédiluve ?|Les pieds|Les mains|Les cheveux|Le dos`,
/* Cuisine */
cuisine:`De quel pays vient la feta ?|La Grèce|L’Italie|La Bulgarie|Chypre
Quel est l’ingrédient principal du guacamole ?|L’avocat|Le concombre|Le petit pois|Le poivron vert
Avec quoi fait-on le houmous ?|Des pois chiches|Des lentilles|Des fèves|Des haricots blancs
Quelle épice est la plus chère du monde ?|Le safran|La vanille|La cardamome|Le curcuma
Quel fruit donne les pruneaux ?|La prune|Le raisin|La figue|La datte
Quelle pâte entoure les éclairs ?|La pâte à choux|La pâte feuilletée|La pâte sablée|La pâte à brioche
Avec quoi fait-on traditionnellement le saké ?|Du riz|Du blé|Des pommes de terre|De l’orge
Quel légume donne sa couleur au bortsch ?|La betterave|La tomate|La carotte|Le chou rouge
Quel est l’ingrédient principal de la ratatouille, avec la courgette et la tomate ?|L’aubergine|La pomme de terre|Le poireau|Le navet
Quelle ville est célèbre pour la bouillabaisse ?|Marseille|Bordeaux|Lyon|Brest
De quelle région vient la quiche au lard ?|La Lorraine|La Bretagne|Le Pays basque|L’Auvergne
De quelle région vient le kouign-amann ?|La Bretagne|L’Alsace|La Provence|La Corse
De quelle région vient la choucroute garnie ?|L’Alsace|La Normandie|La Savoie|Le Limousin
Quel haricot entre dans le cassoulet ?|Le haricot blanc|Le haricot vert|Le haricot rouge|Le soja
Quel fromage met-on dans une vraie tartiflette ?|Le reblochon|Le camembert|Le roquefort|Le chèvre
Avec quel lait fait-on le roquefort ?|De brebis|De vache|De chèvre|De bufflonne
Avec quel lait fait-on la vraie mozzarella de Campanie ?|De bufflonne|De brebis|De chèvre|De jument
De quel pays vient le gouda ?|Les Pays-Bas|La Suisse|Le Danemark|L’Allemagne
De quel pays vient la paella ?|L’Espagne|Le Portugal|L’Italie|Le Mexique
Quel pays est célèbre pour son ceviche, du poisson mariné au citron vert ?|Le Pérou|Le Japon|La Grèce|Le Maroc
De quel pays vient la poutine, frites et fromage en grains ?|Le Canada|La Belgique|La Russie|L’Irlande
De quel pays viennent les sushis ?|Le Japon|La Chine|La Corée|Le Vietnam
De quel pays vient la soupe phở ?|Le Vietnam|Le Japon|La Thaïlande|L’Indonésie
De quel pays vient le kimchi ?|La Corée|La Chine|L’Inde|Le Népal
De quel pays vient la moussaka la plus célèbre ?|La Grèce|L’Espagne|La Hongrie|La Pologne
Quel plat hongrois est un ragoût au paprika ?|Le goulasch|Le bortsch|Le strudel|Le chili
Quelle herbe domine dans le pesto à la génoise ?|Le basilic|Le persil|La menthe|La coriandre
Quelle herbe domine dans le taboulé libanais ?|Le persil|Le thym|L’aneth|Le romarin
Quel alcool parfume un mojito ?|Le rhum|La vodka|Le gin|La tequila
De quelle plante vient la tequila ?|L’agave|La canne à sucre|Le maïs|Le riz
De quoi est faite la polenta ?|De maïs|De blé|De riz|De pois chiches
Avec quoi fait-on le tofu ?|Du soja|Du riz|Du lait|Du blé
Avec quelle graine fait-on le tahini ?|Le sésame|Le tournesol|Le lin|Le pavot
Quel dessert italien mélange café, mascarpone et biscuits ?|Le tiramisu|La panna cotta|Le panettone|Le cannolo
Quel dessert doit son nom à deux sœurs qui auraient raté une tarte ?|La tarte Tatin|La pavlova|Le paris-brest|La crêpe Suzette
Quel gâteau en forme de roue rend hommage à une course cycliste ?|Le paris-brest|Le saint-honoré|L’opéra|Le baba
Quelle spécialité bordelaise est un petit gâteau caramélisé et cannelé ?|Le canelé|La madeleine|Le calisson|Le macaron
Quelle ville est célèbre pour ses calissons ?|Aix-en-Provence|Montélimar|Dijon|Cambrai
Quelle ville est célèbre pour son nougat ?|Montélimar|Aix-en-Provence|Vichy|Nancy
Quelle ville est célèbre pour sa moutarde ?|Dijon|Reims|Troyes|Tours
Quelle ville est célèbre pour ses bêtises, des bonbons à la menthe ?|Cambrai|Lille|Amiens|Arras
Quelle sauce mélange jaune d’œuf, huile et moutarde ?|La mayonnaise|La béchamel|La hollandaise|La vinaigrette
Quelle sauce se fait avec du beurre, de la farine et du lait ?|La béchamel|La béarnaise|La mayonnaise|L’aïoli
Que contient surtout l’aïoli ?|De l’ail|De l’oignon|Du piment|Du citron
Que veut dire « al dente » pour des pâtes ?|Encore fermes|Très salées|Sans sauce|Trop cuites
Quel fruit sec est un raisin ?|Le raisin de Corinthe|Le pruneau|L’abricot sec|La canneberge
Avec quel fruit fait-on le cidre ?|La pomme|La poire|Le raisin|La cerise`,
/* Cinéma et séries */
cinema:`Qui a réalisé « Titanic » et « Avatar » ?|James Cameron|Steven Spielberg|Ridley Scott|Peter Jackson
Comment s’appelle le lion héros du « Roi Lion » ?|Simba|Mufasa|Scar|Nala
Quelle ville accueille le Festival international du film en mai ?|Cannes|Deauville|Nice|Annecy
Quel acteur joue Jack dans « Titanic » ?|Leonardo DiCaprio|Brad Pitt|Matt Damon|Johnny Depp
Qui a réalisé « Les Dents de la mer » ?|Steven Spielberg|George Lucas|Alfred Hitchcock|Martin Scorsese
Qui a réalisé « Pulp Fiction » ?|Quentin Tarantino|Joel Coen|Martin Scorsese|David Fincher
Qui a réalisé « Psychose » et « Les Oiseaux » ?|Alfred Hitchcock|Orson Welles|Stanley Kubrick|Billy Wilder
Qui a réalisé « Le Grand Bleu » et « Le Cinquième Élément » ?|Luc Besson|Jean-Jacques Annaud|Claude Lelouch|Jean-Pierre Jeunet
Qui joue Amélie Poulain ?|Audrey Tautou|Marion Cotillard|Mélanie Laurent|Cécile de France
Dans quel quartier de Paris vit Amélie Poulain ?|Montmartre|Le Marais|Belleville|Bastille
Qui joue Édith Piaf dans « La Môme » ?|Marion Cotillard|Audrey Tautou|Isabelle Adjani|Vanessa Paradis
Quel duo d’acteurs mène « Intouchables » ?|Omar Sy et François Cluzet|Jean Dujardin et Gilles Lellouche|Kad Merad et Dany Boon|Gad Elmaleh et Alain Chabat
Quel film de Dany Boon se passe à Bergues ?|Bienvenue chez les Ch’tis|Rien à déclarer|Supercondriaque|Radin !
Dans « La Grande Vadrouille », avec qui Louis de Funès traverse-t-il la France ?|Bourvil|Fernandel|Jean Gabin|Yves Montand
Quelle comédie se passe chez SOS Détresse Amitié un soir de réveillon ?|Le père Noël est une ordure|Les Bronzés|Papy fait de la résistance|Viens chez moi, j’habite chez une copine
Dans « Le Dîner de cons », avec quoi François Pignon fait-il ses maquettes ?|Des allumettes|Des bouchons|Des Lego|Des cure-dents
Quel film muet français a gagné l’Oscar du meilleur film en 2012 ?|The Artist|Hugo Cabret|Les Choristes|Un prophète
Quel robot fait équipe avec R2-D2 ?|C-3PO|Wall-E|RoboCop|HAL 9000
Qui est le père de Luke Skywalker ?|Dark Vador|Obi-Wan Kenobi|Yoda|Han Solo
Quelle voiture voyage dans le temps dans « Retour vers le futur » ?|Une DeLorean|Une Mustang|Une Cadillac|Une Coccinelle
Quel archéologue a peur des serpents ?|Indiana Jones|Benjamin Gates|Allan Quatermain|Rick O’Connell
Quel numéro porte James Bond ?|007|001|009|700
Dans « Matrix », quelle pilule Neo choisit-il ?|La rouge|La bleue|La verte|La noire
Quel objet Frodon doit-il détruire ?|Un anneau|Une épée|Une couronne|Un livre
Quel ogre vert est ami avec un âne ?|Shrek|Hulk|Grinch|Fiona
Quel animal est le héros de « Babe » ?|Un cochon|Un chien|Un mouton|Un canard
Quel gorille grimpe sur l’Empire State Building ?|King Kong|Donkey Kong|César|Mighty Joe
Que voit l’enfant de « Sixième Sens » ?|Des morts|L’avenir|Des couleurs|Des extraterrestres
Quel acteur joue le Joker dans « The Dark Knight » ?|Heath Ledger|Joaquin Phoenix|Jack Nicholson|Jared Leto
Quel acteur joue le capitaine Jack Sparrow ?|Johnny Depp|Orlando Bloom|Javier Bardem|Geoffrey Rush
Quel acteur joue Terminator ?|Arnold Schwarzenegger|Sylvester Stallone|Bruce Willis|Jean-Claude Van Damme
Quel boxeur monte les marches du musée de Philadelphie ?|Rocky|Creed|Raging Bull|Ali
Dans quel café se retrouvent les amis de « Friends » ?|Au Central Perk|Au MacLaren’s|Au Luke’s|Au Bada Bing
Quelle série se déroule dans le royaume de Westeros ?|Game of Thrones|Vikings|The Witcher|Kaamelott
Quel métier exerce Walter White au début de « Breaking Bad » ?|Professeur de chimie|Pharmacien|Policier|Avocat
Dans « Kaamelott », qui joue le roi Arthur ?|Alexandre Astier|Lionel Astier|Franck Pitiot|Thomas Cousseau
Quel masque portent les braqueurs de « La Casa de papel » ?|Salvador Dalí|Guy Fawkes|Un clown|Pablo Picasso
Dans « Stranger Things », quel nombre sert de prénom à l’héroïne ?|Onze|Sept|Treize|Neuf
Quel trophée récompense le cinéma français ?|Le César|Le Molière|L’Ours|Le Lion
Quel trophée remet le Festival de Cannes ?|La Palme d’or|Le Lion d’or|L’Ours d’or|Le Léopard d’or`,
/* BD et dessins animés */
dessins:`Dans « Astérix », comment s’appelle le chien d’Obélix ?|Idéfix|Milou|Rantanplan|Pif
Quel est le métier de Tintin ?|Reporter|Détective|Marin|Professeur
Quel personnage vit dans un ananas sous la mer ?|Bob l’éponge|Nemo|Ariel|Popeye
Comment s’appelle le druide du village d’Astérix ?|Panoramix|Abraracourcix|Assurancetourix|Ordralfabétix
Que transporte Obélix sur son dos ?|Un menhir|Un tonneau|Un sanglier vivant|Une enclume
Comment s’appelle le barde du village d’Astérix ?|Assurancetourix|Cétautomatix|Agecanonix|Panoramix
Comment s’appelle le chien de Tintin ?|Milou|Idéfix|Rantanplan|Snoopy
Dans quel château vit le capitaine Haddock ?|Moulinsart|Cheverny|Chambord|Hautecombe
Quel savant distrait est l’ami de Tintin ?|Tournesol|Mortimer|Champignac|Géo Trouvetou
De quelle couleur sont les Schtroumpfs ?|Bleus|Verts|Rouges|Jaunes
Qui poursuit les Schtroumpfs ?|Gargamel|Gaston|Olrik|Rastapopoulos
Comment s’appelle le chat de Gargamel ?|Azraël|Lucifer|Garfield|Figaro
Quel cow-boy tire plus vite que son ombre ?|Lucky Luke|Blueberry|Buffalo Bill|Woody
Comment s’appelle le cheval de Lucky Luke ?|Jolly Jumper|Tornado|Petit Tonnerre|Pégase
Combien sont les frères Dalton ?|Quatre|Trois|Cinq|Deux
Quel gaffeur travaille au journal de Spirou ?|Gaston Lagaffe|Fantasio|Achille Talon|Boule
Quel est le cri du Marsupilami ?|Houba !|Hourra !|Youpi !|Waouh !
Comment s’appelle le chien de Boule ?|Bill|Pif|Milou|Cubitus
Quel chat orange adore les lasagnes ?|Garfield|Félix|Tom|Le Chat
Quel est l’oncle le plus riche de Donald ?|Picsou|Gontran|Géo|Pat
Comment s’appellent les trois neveux de Donald ?|Riri, Fifi et Loulou|Tic, Tac et Toc|Pif, Paf et Pouf|Athos, Porthos et Aramis
Dans « Toy Story », quel jouet est un ranger de l’espace ?|Buzz l’Éclair|Woody|Rex|Zigzag
Quel poisson bleu perd sans cesse la mémoire ?|Dory|Nemo|Marin|Polochon
Quel rat rêve de devenir chef cuisinier ?|Rémy|Bernard|Splinter|Ratigan
Comment s’appelle la reine des neiges ?|Elsa|Anna|Aurore|Merida
Comment s’appelle le bonhomme de neige de « La Reine des neiges » ?|Olaf|Sven|Kristoff|Hans
Quelle princesse Disney a de très longs cheveux magiques ?|Raiponce|Belle|Tiana|Jasmine
Quel fruit empoisonne Blanche-Neige ?|Une pomme|Une poire|Une prune|Une fraise
Dans « La Belle et la Bête », quel objet Lumière est-il devenu ?|Un chandelier|Une horloge|Une théière|Un miroir
Comment s’appelle l’éléphant de Disney qui vole avec ses oreilles ?|Dumbo|Babar|Horton|Elmer
Quel ours adore le miel et a un ami nommé Porcinet ?|Winnie l’ourson|Baloo|Paddington|Petit Ours brun
Dans « Vice-versa », de quelle couleur est Colère ?|Rouge|Bleue|Verte|Violette
Quel est le prénom du père de Bart Simpson ?|Homer|Ned|Barney|Moe
Dans quelle ville vivent les Simpson ?|Springfield|South Park|Quahog|Bikini Bottom
Quel studio a produit « Le Voyage de Chihiro » ?|Ghibli|Toei|Pixar|Madhouse
Combien de boules de cristal faut-il réunir dans « Dragon Ball » ?|Sept|Cinq|Neuf|Douze
Que veut devenir Luffy dans « One Piece » ?|Le roi des pirates|Un ninja|Maître Pokémon|Champion de boxe
Quel légume donne sa force à Popeye ?|L’épinard|La carotte|Le brocoli|Le chou
Quel super-héros vient de la planète Krypton ?|Superman|Thor|Batman|Green Lantern
Quelle ville Batman protège-t-il ?|Gotham City|Metropolis|New York|Star City
Quel animal a mordu Peter Parker ?|Une araignée|Une chauve-souris|Un serpent|Une fourmi
Quel est le métal du bouclier de Captain America ?|Le vibranium|L’adamantium|Le mithril|Le titane`,
/* Sport */
sport:`Combien de joueurs une équipe de football aligne-t-elle ?|Onze|Dix|Douze|Treize
Combien de joueurs une équipe de rugby à XV aligne-t-elle ?|Quinze|Treize|Onze|Dix-sept
Quel tournoi du Grand Chelem se joue sur terre battue ?|Roland-Garros|Wimbledon|L’US Open|L’Open d’Australie
Quelle couleur a le maillot du leader du Tour de France ?|Jaune|Vert|Blanc|Rouge
Combien de minutes dure un match de football, hors prolongation ?|90|80|60|100
Dans quel sport marque-t-on un « strike » en renversant dix quilles ?|Le bowling|La pétanque|Le curling|Le croquet
Combien de joueurs compte une équipe de basket sur le terrain ?|Cinq|Six|Sept|Quatre
Combien de joueurs compte une équipe de handball sur le terrain ?|Sept|Six|Huit|Cinq
Combien de joueurs compte une équipe de volley sur le terrain ?|Six|Cinq|Sept|Huit
Combien de points vaut un essai au rugby à XV ?|Cinq|Trois|Sept|Quatre
Combien d’anneaux compte le drapeau olympique ?|Cinq|Quatre|Six|Sept
Tous les combien d’années ont lieu les Jeux d’été ?|Quatre ans|Deux ans|Cinq ans|Trois ans
Quelle ville a accueilli les Jeux d’été 2016 ?|Rio de Janeiro|Londres|Tokyo|Athènes
Quelle ville a accueilli les Jeux d’été 2012 ?|Londres|Pékin|Sydney|Madrid
Quel pays a gagné la Coupe du monde de football 2022 ?|L’Argentine|La France|Le Brésil|La Croatie
Quel pays a gagné la Coupe du monde de football 2018 ?|La France|La Croatie|L’Allemagne|La Belgique
Quel pays a remporté cinq Coupes du monde de football entre 1958 et 2002 ?|Le Brésil|L’Allemagne|L’Italie|L’Argentine
Quel joueur a marqué deux buts de la tête en finale du Mondial 1998 ?|Zinédine Zidane|Thierry Henry|Youri Djorkaeff|Didier Deschamps
Quel sprinteur jamaïcain a couru le 100 mètres en 9 s 58 ?|Usain Bolt|Yohan Blake|Asafa Powell|Carl Lewis
Quel nageur a gagné huit médailles d’or à Pékin en 2008 ?|Michael Phelps|Ian Thorpe|Mark Spitz|Alain Bernard
Quel judoka français détient le record de titres mondiaux ?|Teddy Riner|David Douillet|Lucie Décosse|Djamel Bouras
Quel tennisman espagnol a gagné quatorze fois Roland-Garros ?|Rafael Nadal|Carlos Alcaraz|Sergi Bruguera|Carlos Moyà
Sur quelle surface joue-t-on Wimbledon ?|Le gazon|La terre battue|Le parquet|La moquette
Quel score suit 30 au tennis ?|40|45|50|35
Comment dit-on zéro au tennis en anglais ?|Love|Zero|Duck|Nil
Quel basketteur portait le 23 aux Chicago Bulls ?|Michael Jordan|Larry Bird|Magic Johnson|Scottie Pippen
Quel boxeur se comparait à un papillon et à une abeille ?|Mohamed Ali|Mike Tyson|Joe Frazier|Rocky Marciano
Quelle distance court-on sur un tour de piste d’athlétisme ?|400 m|200 m|500 m|800 m
Sur quelle distance se court le steeple olympique ?|3 000 m|5 000 m|1 500 m|800 m
Combien d’épreuves compte le décathlon ?|Dix|Sept|Cinq|Douze
Quels sports composent le triathlon ?|Natation, vélo, course|Ski, tir, course|Escrime, tir, équitation|Aviron, vélo, natation
Quels sports composent le biathlon ?|Ski de fond et tir|Ski alpin et luge|Natation et course|Patinage et tir
Quel sport pratique-t-on avec un fleuret ?|L’escrime|Le golf|La pêche|Le tir à l’arc
Dans quel sport fait-on un « birdie » ?|Le golf|Le badminton|Le cricket|Le baseball
Dans quel sport parle-t-on de mêlée ?|Le rugby|Le handball|Le hockey|Le water-polo
Dans quel sport balaie-t-on la glace ?|Le curling|Le hockey|Le patinage|Le bobsleigh
Quelle ceinture est au-dessus de la marron au judo ?|La noire|La bleue|La verte|La violette
De quel pays vient le sumo ?|Le Japon|La Mongolie|La Chine|La Corée
Quelle course automobile dure 24 heures dans la Sarthe ?|Les 24 Heures du Mans|Le Rallye de Monte-Carlo|Le Dakar|Le Bol d’or
Quel pilote allemand a gagné sept titres en Formule 1 ?|Michael Schumacher|Sebastian Vettel|Nico Rosberg|Niki Lauda
Quel maillot récompense le meilleur grimpeur du Tour de France ?|Le maillot à pois|Le maillot vert|Le maillot blanc|Le maillot arc-en-ciel
Quelle course à la voile en solitaire part des Sables-d’Olonne ?|Le Vendée Globe|La Route du Rhum|La Transat Jacques Vabre|La Coupe de l’America
De quelle ville part la Route du Rhum ?|Saint-Malo|Brest|La Rochelle|Le Havre
À la pétanque, comment s’appelle la petite boule visée ?|Le cochonnet|Le bouchon rouge|Le palet|Le mille
Que veut dire un carton rouge au football ?|L’expulsion|Un avertissement|Un but refusé|La mi-temps`,
/* Jeux */
jeux:`Combien y a-t-il de cases sur un échiquier ?|64|81|100|49
Au Scrabble, quelle lettre vaut dix points en français ?|Le Z|Le J|Le Q|Le H
Quel jeu vidéo met en scène un plombier moustachu ?|Super Mario|Sonic|Zelda|Pac-Man
Quelle entreprise a créé la PlayStation ?|Sony|Nintendo|Sega|Microsoft
Quelle est la rue la plus chère du Monopoly français classique ?|La rue de la Paix|Les Champs-Élysées|Le boulevard de Belleville|L’avenue Foch
Combien reçoit-on en passant par la case départ au Monopoly classique ?|200|100|400|50
Quelle pièce d’échecs se déplace en L ?|Le cavalier|Le fou|La tour|La dame
Quelle pièce d’échecs se déplace en diagonale seulement ?|Le fou|La tour|Le roi|Le cavalier
Quelle pièce faut-il menacer sans issue pour gagner aux échecs ?|Le roi|La dame|Le fou|La tour
Combien de cartes compte un jeu classique sans jokers ?|52|54|32|48
Combien de cartes utilise-t-on à la belote ?|32|52|24|40
Quelle est la plus forte main au poker ?|La quinte flush royale|Le carré|Le full|La couleur
Combien de points font deux dés à six faces, au maximum ?|12|10|11|18
Combien de points font ensemble deux faces opposées d’un dé ?|7|6|8|5
Dans quel jeu dit-on « touché, coulé » ?|La bataille navale|Les dames|Le mikado|Les petits chevaux
Dans quel jeu cherche-t-on le colonel Moutarde ?|Le Cluedo|La Bonne Paye|Le Risk|Le Mille Bornes
Dans quel jeu conquiert-on le monde avec des armées ?|Le Risk|Le Scrabble|Le Uno|Le Trivial Pursuit
Dans quel jeu dit-on son nom quand il reste une carte ?|Le Uno|Le tarot|La belote|Le rami
Dans quel jeu faut-il retirer des baguettes sans bouger les autres ?|Le mikado|Le Jenga|Le puissance 4|Le morpion
Combien de jetons faut-il aligner au Puissance 4 ?|Quatre|Trois|Cinq|Six
Quel jeu utilise la crevaison et la botte de l’increvable ?|Le Mille Bornes|Le Risk|Le Monopoly|Le Docteur Maboul
Combien de couleurs a un Rubik’s Cube classique ?|Six|Quatre|Huit|Neuf
Combien de cases a une grille de sudoku classique ?|81|64|100|49
Quel jeu utilise des pierres noires et blanches sur un plateau quadrillé, en Asie ?|Le go|Le mah-jong|Le shogi|Le backgammon
De quel pays vient le mah-jong ?|La Chine|L’Inde|La Thaïlande|Le Vietnam
Que vaut le roi au tarot français ?|4,5 points|1 point|10 points|3 points
Comment s’appelle le frère de Mario ?|Luigi|Wario|Toad|Yoshi
Quelle princesse Mario sauve-t-il le plus souvent ?|Peach|Zelda|Daisy|Harmonie
Quel héros porte une tunique verte et sauve Zelda ?|Link|Ganon|Kirby|Epona
Quel hérisson bleu court très vite ?|Sonic|Tails|Knuckles|Crash
Quel Pokémon jaune accompagne Sacha ?|Pikachu|Salamèche|Bulbizarre|Psykokwak
En quoi évolue Salamèche ?|Reptincel|Dracaufeu|Carapuce|Herbizarre
Dans quel jeu mange-t-on des points en fuyant des fantômes ?|Pac-Man|Tetris|Space Invaders|Pong
De quel pays vient le jeu Tetris ?|L’Union soviétique|Le Japon|Les États-Unis|La Finlande
Dans quel jeu creuse-t-on et construit-on avec des cubes ?|Minecraft|Fortnite|Fifa|Candy Crush
Quelle créature verte explose dans Minecraft ?|Le creeper|L’enderman|Le zombie|Le ghast
Dans « Les Sims », de quelle couleur est le losange au-dessus des têtes ?|Vert|Bleu|Rose|Blanc
Quelle entreprise a créé la Game Boy ?|Nintendo|Sega|Sony|Atari
Quelle entreprise fabrique la Xbox ?|Microsoft|Sony|Apple|Nintendo
De quel pays vient Lego ?|Le Danemark|La Suède|L’Allemagne|Les Pays-Bas
Quel objet rend invincible dans Mario Kart ?|L’étoile|La banane|La carapace verte|L’encre
Dans « Among Us », comment appelle-t-on le traître ?|L’imposteur|Le fantôme|Le mutant|Le capitaine`,
/* Langue */
langue:`Quelle langue compte le plus de locuteurs natifs ?|Le mandarin|L’anglais|L’espagnol|L’hindi
Qu’étudie un ornithologue ?|Les oiseaux|Les insectes|Les poissons|Les serpents
Quel est le pluriel de « cheval » ?|Chevaux|Chevals|Chevauls|Cheveaux
Quel est le pluriel de « festival » ?|Festivals|Festivaux|Festivaus|Festival
Quel mot est bien orthographié ?|Accueil|Acceuil|Acueil|Accueuil
Quel mot est bien écrit ?|Dilemme|Dilemne|Dilème|Dillemme
Lequel de ces mots s’écrit correctement ?|Millénaire|Milénaire|Millennaire|Millénnaire
Quel est le féminin de « bouc » ?|Chèvre|Bouquette|Brebis|Biche
Quel est le contraire de « prolixe » ?|Concis|Bavard|Généreux|Lent
Quel est le contraire de « opaque » ?|Transparent|Sombre|Épais|Lourd
Quel mot est un synonyme de « véloce » ?|Rapide|Courageux|Doux|Bruyant
Quel mot est un synonyme de « pusillanime » ?|Craintif|Minuscule|Orgueilleux|Bavard
Quel mot est un synonyme de « cocasse » ?|Drôle|Cassé|Sucré|Triste
Que veut dire « procrastiner » ?|Remettre à plus tard|Manger trop vite|Parler tout seul|Répéter sans cesse
Que veut dire « avoir un chat dans la gorge » ?|Être enroué|Être jaloux|Mentir|Avoir faim
Que veut dire « poser un lapin » ?|Ne pas venir au rendez-vous|Offrir un cadeau|Courir très vite|Gagner au jeu
Que veut dire « tomber dans les pommes » ?|S’évanouir|Avoir de la chance|Se tromper|Tomber amoureux
Que veut dire « avoir le cafard » ?|Être triste|Être sale|Avoir peur|Être fauché
Que veut dire « mettre la charrue avant les bœufs » ?|Brûler les étapes|Travailler dur|Être têtu|Partir en voyage
Que veut dire « coûter les yeux de la tête » ?|Coûter très cher|Être invisible|Faire pleurer|Être gratuit
Que veut dire « avoir la main verte » ?|Savoir jardiner|Être jaloux|Être malade|Dépenser vite
Complète : « Pierre qui roule… »|n’amasse pas mousse|gagne le gros lot|finit en sable|ne dort jamais
Complète : « Qui vole un œuf… »|vole un bœuf|mange l’omelette|craint la poule|finit au four
Complète : « Tant va la cruche à l’eau… »|qu’à la fin elle se casse|qu’elle finit pleine|qu’elle apprend à nager|qu’elle en a soif
Complète : « Quand le chat n’est pas là… »|les souris dansent|le chien dort|le lait déborde|les oiseaux chantent
Complète : « L’habit… »|ne fait pas le moine|cache la misère|vaut un sourire|fait le roi
Complète : « Les cordonniers… »|sont les plus mal chaussés|marchent toujours pieds nus|courent les plus vite|ne perdent pas le nord
De quelle langue vient le mot « tsunami » ?|Du japonais|Du chinois|De l’arabe|Du hawaïen
De quelle langue vient le mot « algèbre » ?|De l’arabe|Du grec|Du latin|De l’hébreu
De quelle langue vient le mot « paparazzi » ?|De l’italien|De l’espagnol|Du portugais|Du roumain
De quelle langue vient le mot « sauna » ?|Du finnois|Du suédois|Du russe|Du danois
De quelle langue vient le mot « chocolat » ?|Du nahuatl|Du portugais|Du swahili|Du turc
Combien de voyelles, y compris le y, compte l’alphabet français ?|Six|Cinq|Sept|Huit
Quel mot se lit dans les deux sens ?|Kayak|Radis|Canot|Tapis
Comment appelle-t-on un mot qui se lit dans les deux sens ?|Un palindrome|Une anagramme|Un oxymore|Un acronyme
Quelle figure de style est « une obscure clarté » ?|Un oxymore|Une métaphore|Une litote|Un pléonasme
Quelle lettre est la plus fréquente en français ?|Le E|Le A|Le S|Le T
Quel signe place-t-on sous le C de « garçon » ?|Une cédille|Un tréma|Un tilde|Une virgule
Qu’étudie un entomologiste ?|Les insectes|Les mots|Les volcans|Les étoiles
Qu’étudie un paléontologue ?|Les fossiles|Les écritures|Les champignons|Les nuages
Que collectionne un philatéliste ?|Les timbres|Les pièces|Les papillons|Les cartes postales
Que collectionne un numismate ?|Les pièces de monnaie|Les timbres|Les clés|Les montres
Qu’étudie un œnologue ?|Le vin|Les œufs|Les nuages|Les abeilles`,
/* Mythes et légendes */
mythes:`Qui était la déesse grecque de la sagesse ?|Athéna|Aphrodite|Héra|Artémis
Quel dieu grec règne sur les mers ?|Poséidon|Hadès|Apollon|Arès
Quel est le roi des dieux grecs ?|Zeus|Cronos|Apollon|Hermès
Quel est le nom romain de Zeus ?|Jupiter|Mars|Neptune|Vulcain
Quel est le nom romain d’Aphrodite ?|Vénus|Junon|Diane|Minerve
Quel est le dieu grec des enfers ?|Hadès|Arès|Héphaïstos|Dionysos
Quel est le dieu grec de la guerre ?|Arès|Hermès|Apollon|Pan
Quel est le dieu grec du vin ?|Dionysos|Hermès|Éole|Héphaïstos
Quel dieu porte des sandales ailées ?|Hermès|Zeus|Poséidon|Hadès
Quelle créature a des serpents à la place des cheveux ?|Méduse|La Chimère|Le Sphinx|Circé
Quel monstre vit dans le Labyrinthe ?|Le Minotaure|Le Cyclope|L’Hydre|Le Centaure
Qui a tué le Minotaure ?|Thésée|Persée|Héraclès|Achille
Qui a donné un fil à Thésée ?|Ariane|Pénélope|Phèdre|Hélène
Combien de travaux Hercule a-t-il accomplis ?|Douze|Dix|Sept|Neuf
Quel chien garde l’entrée des enfers ?|Cerbère|Argos|Anubis|Fenrir
Combien de têtes a Cerbère, le plus souvent ?|Trois|Deux|Sept|Neuf
Quel héros est faible du talon ?|Achille|Hector|Ajax|Ulysse
Combien d’yeux a un cyclope ?|Un|Deux|Trois|Aucun
Quel cheval ailé est né du sang de Méduse ?|Pégase|Bucéphale|Sleipnir|Incitatus
Quel animal a une tête d’homme et un corps de cheval ?|Le centaure|Le satyre|Le griffon|Le sphinx
Qui s’est approché trop près du Soleil avec des ailes de cire ?|Icare|Dédale|Phaéton|Orphée
Qui est tombé amoureux de son propre reflet ?|Narcisse|Adonis|Apollon|Pâris
Qui a ouvert une boîte pleine de malheurs ?|Pandore|Cassandre|Psyché|Médée
Par quelle ruse les Grecs sont-ils entrés dans Troie ?|Un cheval de bois|Un tunnel|Un faux mariage|Un pont flottant
Quelle épouse d’Ulysse défaisait son tissage la nuit ?|Pénélope|Calypso|Circé|Nausicaa
Quel oiseau renaît de ses cendres ?|Le phénix|Le griffon|L’aigle|Le corbeau
Quel dieu nordique manie un marteau ?|Thor|Odin|Loki|Baldr
Quel dieu nordique est célèbre pour ses ruses ?|Loki|Thor|Tyr|Freyr
Où vont les guerriers vikings morts au combat ?|Au Valhalla|À l’Olympe|À Avalon|Aux champs Élysées
Quel dieu égyptien a une tête de chacal ?|Anubis|Horus|Thot|Sobek
Quel dieu égyptien a une tête de faucon ?|Horus|Anubis|Sobek|Bès
Quel est le dieu égyptien du Soleil ?|Rê|Seth|Osiris|Anubis
Qui a retiré l’épée du rocher ?|Arthur|Lancelot|Merlin|Perceval
Comment s’appelle l’épée du roi Arthur ?|Excalibur|Durandal|Joyeuse|Narsil
Comment s’appelle l’épée de Roland ?|Durandal|Excalibur|Tizona|Joyeuse
Que cherchent les chevaliers de la Table ronde ?|Le Graal|La Toison d’or|L’Atlantide|La pierre philosophale
Quel monstre vivrait dans un lac écossais ?|Nessie|Le Kraken|Le Yéti|La Tarasque
Quels jumeaux une louve a-t-elle nourris, selon la légende ?|Romulus et Rémus|Castor et Pollux|Énée et Anchise|César et Brutus
Quel héros a conduit les Argonautes ?|Jason|Persée|Ulysse|Énée`,
/* Vie quotidienne */
quotidien:`Combien de jours compte le mois de février une année ordinaire ?|28|29|30|27
Combien de semaines compte une année, environ ?|52|48|60|45
Combien de zéros faut-il pour écrire un milliard ?|Neuf|Six|Douze|Huit
Quelle fleur offre-t-on en France le 1er mai ?|Le muguet|La rose|Le mimosa|Le coquelicot
Quel cadeau symbolise dix ans de mariage ?|L’étain|L’or|Le papier|Le coton
Combien d’années de mariage fête-t-on pour les noces d’or ?|50|25|60|40
Combien d’années de mariage fête-t-on pour les noces d’argent ?|25|50|10|40
Quel jour fête-t-on les amoureux ?|Le 14 février|Le 14 mars|Le 1er février|Le 24 juin
Quel indicatif téléphonique est celui de la France ?|+33|+32|+34|+44
Quel numéro d’urgence fonctionne dans toute l’Union européenne ?|112|911|999|118
Quel numéro appelle les pompiers en France ?|18|15|17|19
Quel numéro appelle le SAMU en France ?|15|17|18|12
Dans quel meuble dort-on ?|Un clic-clac|Un bahut|Un vaisselier|Un guéridon
Quel nœud porte-t-on au cou avec un smoking ?|Le nœud papillon|Le nœud marin|Le nœud coulant|Le nœud plat
Que signifie le « S » d’un vêtement ?|Small|Super|Standard|Slim
Quel outil sert à enfoncer un clou ?|Le marteau|La lime|Le rabot|L’équerre
Quel outil sert à vérifier qu’une étagère est droite ?|Le niveau à bulle|Le pied-de-biche|La perceuse|Le compas
Quel objet protège le doigt en couture ?|Le dé|L’ourlet|La bobine|L’épingle
Que mesure-t-on avec un pèse-lettre ?|Un poids|Une longueur|Une température|Une vitesse
Que veut dire un panneau triangulaire à bord rouge sur la route ?|Un danger|Une interdiction|Une obligation|Un parking
Quelle forme a le panneau stop ?|Un octogone|Un triangle|Un rond|Un carré
Quelle couleur vient après l’orange sur un feu tricolore français ?|Le rouge|Le vert|Le bleu|Le jaune
De quelle couleur est la bande centrale du drapeau français ?|Blanche|Bleue|Rouge|Jaune
Quelle femme symbolise la République française ?|Marianne|Jeanne|Madelon|Bécassine
Quel est l’hymne national français ?|La Marseillaise|Le Chant du départ|La Madelon|Le Chant des partisans
Quel animal est un symbole de la France ?|Le coq|L’aigle|Le lion|Le taureau
Combien de signes compte l’horoscope chinois ?|Douze|Dix|Treize|Sept
Quel signe du zodiaque suit le Bélier ?|Le Taureau|Les Gémeaux|Les Poissons|Le Lion
Quel signe du zodiaque a deux jumeaux ?|Les Gémeaux|Les Poissons|Le Bélier|Le Cancer
Dans quel sens tournent les aiguilles d’une montre, vues de face ?|Vers la droite depuis midi|Vers la gauche depuis midi|Au hasard|Dans les deux sens
Quelle heure est-il à New York quand il est midi à Paris, en hiver ?|6 heures du matin|18 heures|Minuit|9 heures du matin
Combien de feuilles a un trèfle porte-bonheur ?|Quatre|Trois|Cinq|Six
Combien d’années de malheur promet un miroir brisé ?|Sept|Trois|Dix|Treize
Que trouve-t-on caché dans une galette des Rois ?|Une fève|Une pièce de 2 euros|Un raisin|Un message
Que chasse-t-on dans le jardin à Pâques ?|Les œufs en chocolat|Les papillons|Les trèfles|Les escargots
Combien de bougies compte une couronne de l’Avent traditionnelle ?|Quatre|Douze|Vingt-quatre|Six`,
/* Inventions */
inventions:`Qui a mis au point l’imprimerie à caractères mobiles en Europe ?|Gutenberg|Léonard de Vinci|Érasme|Galilée
Qui a popularisé l’ampoule électrique à la fin du XIXe siècle ?|Thomas Edison|Alexander Graham Bell|Benjamin Franklin|Samuel Morse
Qui a inventé la dynamite ?|Alfred Nobel|Marie Curie|Antoine Lavoisier|Enrico Fermi
Qui a inventé le paratonnerre ?|Benjamin Franklin|Thomas Edison|Alessandro Volta|Michael Faraday
Qui a inventé un code de points et de traits ?|Samuel Morse|Louis Braille|Alan Turing|Claude Chappe
Qui a inventé l’écriture en relief pour les aveugles ?|Louis Braille|Samuel Morse|Valentin Haüy|Abbé de L’Épée
Quels frères ont fait voler une montgolfière en 1783 ?|Les Montgolfier|Les Lumière|Les Wright|Les Michelin
Quels frères ont fait voler le premier avion à moteur, en 1903 ?|Les Wright|Les Montgolfier|Les Farman|Les Voisin
Quels frères ont inventé le cinématographe ?|Les Lumière|Les Wright|Les Pathé|Les Montgolfier
Qui a traversé la Manche en avion le premier, en 1909 ?|Louis Blériot|Clément Ader|Roland Garros|Charles Lindbergh
Qui a inventé la pile électrique ?|Alessandro Volta|Luigi Galvani|André-Marie Ampère|Nikola Tesla
Quel préfet a imposé des boîtes à ordures aux Parisiens ?|Eugène Poubelle|Baron Haussmann|Joseph Fouché|Jean Chiappe
Quel médecin a donné son nom à une machine à exécuter ?|Guillotin|Charcot|Laennec|Pinel
Quel instrument Laennec a-t-il inventé pour écouter le cœur ?|Le stéthoscope|Le thermomètre|Le microscope|L’oscilloscope
Quel Hongrois a donné son nom à un stylo ?|Bíró|Rubik|Bartók|Puskás
Quel objet le Hongrois Ernő Rubik a-t-il inventé ?|Un cube à tourner|Un stylo|Un parapluie|Un yo-yo
Quel mathématicien a aidé à casser le code Enigma ?|Alan Turing|John von Neumann|Kurt Gödel|Henri Poincaré
Quelle comtesse anglaise est considérée comme la première programmeuse ?|Ada Lovelace|Jane Austen|Mary Shelley|Emmeline Pankhurst
Qui a cofondé Apple avec Steve Wozniak ?|Steve Jobs|Bill Gates|Larry Page|Elon Musk
Qui a cofondé Microsoft ?|Bill Gates|Steve Jobs|Mark Zuckerberg|Jeff Bezos
Qui a inventé le Web au CERN ?|Tim Berners-Lee|Vint Cerf|Bill Gates|Linus Torvalds
Que veut dire « www » ?|World Wide Web|World Web Wire|Wide World Wave|Web Way World
Combien de bits compte un octet ?|Huit|Dix|Quatre|Seize
Dans quel système comptent les ordinateurs ?|Le binaire|Le décimal|Le romain|Le ternaire
Quel animal donne son nom à l’accessoire qui déplace le curseur ?|La souris|Le hérisson|La puce|Le ver
Que veut dire le sigle GPS ?|Système de positionnement mondial|Guide pour satellites|Grand plan des stations|Groupe de pilotage spatial
Que veut dire « Wi-Fi » en pratique ?|Une connexion sans fil|Un fil très fin|Un fichier image|Un mot de passe
Quel peuple a inventé la poudre à canon et la boussole ?|Les Chinois|Les Romains|Les Vikings|Les Grecs
Quel peuple a tracé les premiers hiéroglyphes sur papyrus ?|Les Égyptiens|Les Perses|Les Celtes|Les Mayas
Quel train français à grande vitesse roule depuis 1981 ?|Le TGV|L’Orient-Express|Le Transilien|Le Capitole
Quel avion franco-britannique volait plus vite que le son ?|Le Concorde|La Caravelle|L’Airbus A380|Le Mirage
Dans quelle ville se trouve le siège d’Airbus ?|Toulouse|Nantes|Bordeaux|Marseille
Quel constructeur a produit la 2 CV ?|Citroën|Renault|Peugeot|Simca
Quel constructeur a produit la 4L ?|Renault|Citroën|Peugeot|Panhard
De quel pays vient la marque Ferrari ?|L’Italie|L’Allemagne|La France|Le Royaume-Uni
Quel tunnel relie la France à l’Angleterre ?|Le tunnel sous la Manche|Le tunnel du Mont-Blanc|Le tunnel du Fréjus|Le tunnel de la Mersey
Quel inventeur serbo-américain a défendu le courant alternatif ?|Nikola Tesla|Thomas Edison|Guglielmo Marconi|Heinrich Hertz
Qui a fait progresser la radio sans fil et traversé l’Atlantique avec un signal ?|Guglielmo Marconi|Alexander Bell|Samuel Morse|Louis Lumière`,
/* Nature */
nature:`Quel arbre produit des glands ?|Le chêne|Le hêtre|L’orme|Le bouleau
Quel arbre produit des marrons d’Inde ?|Le marronnier|Le châtaignier|Le noyer|Le platane
Quel arbre a une écorce blanche ?|Le bouleau|Le chêne|L’if|Le noyer
Quel conifère perd ses aiguilles en hiver ?|Le mélèze|Le sapin|Le cèdre|L’épicéa
Quel arbre géant d’Afrique a un tronc énorme ?|Le baobab|Le séquoia|L’eucalyptus|Le teck
Quel arbre peut dépasser cent mètres de haut ?|Le séquoia|Le chêne|L’olivier|Le bouleau
De quel arbre vient le liège ?|Du chêne-liège|Du pin|Du peuplier|Du cerisier
De quel arbre vient la sève du sirop canadien ?|L’érable|Le bouleau|Le hêtre|Le frêne
Quel insecte pollinise les fleurs et fait du miel ?|L’abeille|La guêpe|Le frelon|Le taon
Quel pigment rend les feuilles vertes ?|La chlorophylle|La mélanine|Le carotène|L’hémoglobine
Quelle fleur se tourne vers le soleil ?|Le tournesol|La tulipe|Le lilas|L’iris
Quelle fleur est le symbole des Pays-Bas ?|La tulipe|La rose|Le lys|L’œillet
Quelle fleur blanche se trouve en haute montagne ?|L’edelweiss|Le nénuphar|Le lotus|Le dahlia
De quelle fleur extrait-on le safran ?|Le crocus|La jonquille|La pensée|Le souci
Quelle plante pique quand on la touche ?|L’ortie|La fougère|La menthe|Le trèfle
Quelle plante carnivore se referme sur les insectes ?|La dionée|Le nénuphar|L’orchidée|Le cactus
De quelle plante vient la vanille ?|D’une orchidée|D’un palmier|D’un cactus|D’un bambou
Où pousse la pomme de terre ?|Sous terre|Sur un arbre|Sur une liane|Dans l’eau
Où pousse l’arachide ?|Sous terre|Sur un arbre|Dans l’eau|Sur un cactus
Quel champignon rouge à points blancs est toxique ?|L’amanite tue-mouches|Le cèpe|La girolle|La morille
Quel champignon les cochons aidaient-ils à trouver ?|La truffe|Le pleurote|Le cèpe|Le bolet
Quel nuage annonce l’orage ?|Le cumulonimbus|Le cirrus|Le stratus|L’altocumulus
Combien de couleurs compte l’arc-en-ciel selon la tradition ?|Sept|Cinq|Six|Neuf
Quelle couleur est tout en haut de l’arc-en-ciel ?|Le rouge|Le violet|Le vert|Le jaune
Quel vent froid souffle dans la vallée du Rhône ?|Le mistral|Le sirocco|Le foehn|L’alizé
Quel vent chaud vient du Sahara ?|Le sirocco|Le mistral|La tramontane|La bise
Comment appelle-t-on la glace qui pend d’un toit ?|Une stalactite|Une stalagmite|Une congère|Un névé
Qu’est-ce qui monte du sol dans une grotte ?|Les stalagmites|Les stalactites|Les icebergs|Les dunes
Comment appelle-t-on une forêt de palétuviers au bord de l’eau ?|Une mangrove|Une toundra|Une garrigue|Une steppe
Comment appelle-t-on un anneau de corail autour d’un lagon ?|Un atoll|Un fjord|Un delta|Un isthme
Comment appelle-t-on une vallée glaciaire envahie par la mer ?|Un fjord|Un atoll|Un delta|Un canyon
Au large de quel pays se trouve la Grande Barrière de corail ?|L’Australie|L’Indonésie|Le Mexique|Madagascar
Quelle forêt est la plus grande forêt tropicale ?|L’Amazonie|La forêt du Congo|La forêt de Bornéo|La forêt noire
Quel canyon le fleuve Colorado a-t-il creusé ?|Le Grand Canyon|Les gorges du Verdon|Bryce Canyon|Le canyon de Colca
Dans quel département se trouvent surtout les gorges du Verdon, avec le Var ?|Les Alpes-de-Haute-Provence|La Drôme|L’Ardèche|La Lozère
Quelle dune géante se trouve près d’Arcachon ?|La dune du Pilat|La dune de Bray|La dune Marchand|La dune de Merzouga
Quel jour est le plus long de l’année dans l’hémisphère Nord ?|Le solstice d’été|L’équinoxe de printemps|Le 15 août|Le solstice d’hiver
Quel oiseau migrateur annonce le printemps ?|L’hirondelle|Le moineau|La pie|Le pigeon`};
const QZ_CHOIX=Object.values(QZ_THEMES).join('\n');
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
Le homard a le sang bleu.|v
Le Sahara est le plus grand désert du monde, déserts froids compris.|f
L’Australie est plus large que la Lune.|v
Le Canada compte plus de lacs que n’importe quel autre pays.|v
La Turquie a pour capitale Istanbul.|f
Le Vatican est un État indépendant.|v
Monaco est plus grand que Paris.|f
L’Alaska appartient au Canada.|f
Le mont Blanc dépasse 4 000 mètres.|v
L’Égypte est en Afrique.|v
Le Chili et le Brésil ont une frontière commune.|f
La Loire se jette dans la Méditerranée.|f
Le Rhin passe par Strasbourg.|v
La Réunion se trouve dans l’océan Indien.|v
La Martinique se trouve dans l’océan Pacifique.|f
Le Danube est plus long que la Seine.|v
L’Irlande du Nord fait partie du Royaume-Uni.|v
La mer Caspienne communique directement avec l’océan.|f
Il existe une ville nommée Paris au Texas.|v
Le Japon est un archipel.|v
La Finlande a une frontière avec la Russie.|v
L’Autriche a un accès à la mer.|f
Le Luxembourg est membre de l’Union européenne.|v
Madagascar est la plus grande île du monde.|f
Le lac Titicaca se trouve entre le Pérou et la Bolivie.|v
Le drapeau de la Suisse est carré.|v
L’Équateur doit son nom à la ligne de l’équateur.|v
Le fleuve Amazone se jette dans le Pacifique.|f
Une pieuvre a trois cœurs.|v
Une vache a un estomac à quatre poches.|v
Un escargot peut se déplacer sur une lame de rasoir sans se couper.|v
Les poissons rouges ont une mémoire de trois secondes.|f
Les autruches enfouissent la tête dans le sable quand elles ont peur.|f
Les chats voient dans le noir total.|f
Les taureaux sont énervés par la couleur rouge.|f
Les girafes ont le même nombre de vertèbres au cou que nous.|v
La langue de la baleine bleue peut peser autant qu’un éléphant.|v
Les fourmis dorment.|v
Un cafard peut vivre plusieurs jours sans tête.|v
Le crapaud est le mâle de la grenouille.|f
Le hibou est le mâle de la chouette.|f
Les dauphins dorment avec une moitié du cerveau éveillée.|v
Le panda roux est un bébé panda géant.|f
Un ours polaire peut croiser un manchot dans la nature.|f
Les serpents ont des paupières.|f
Les chevaux peuvent dormir debout.|v
Le lama crache quand il est contrarié.|v
Le colibri peut voler sur place.|v
Les moustiques mâles piquent les humains.|f
Le dragon de Komodo est un vrai animal.|v
La licorne de mer, ou narval, a une longue dent.|v
Une coccinelle a autant de points que d’années.|f
Les hippocampes mâles portent les petits.|v
Les éléphants savent sauter à pieds joints.|f
Le tigre a des rayures aussi sur la peau.|v
Les loups hurlent seulement à la pleine lune.|f
Le castor a les dents orange.|v
Certaines tortues vivent plus de cent ans.|v
Les os d’un bébé sont plus nombreux que ceux d’un adulte.|v
Le cœur se trouve complètement à droite.|f
Les ongles continuent vraiment à pousser après la mort.|f
On peut éternuer en gardant les yeux ouverts.|v
Le sang dans nos veines est bleu.|f
L’estomac contient de l’acide.|v
Le fémur est l’os le plus long du corps.|v
Se raser rend les poils plus épais.|f
La langue est divisée en zones qui ne sentent qu’un seul goût.|f
Craquer ses doigts donne forcément de l’arthrose.|f
Le corps humain contient plus d’eau que de graisse.|v
On a chacun des empreintes digitales différentes, même entre jumeaux.|v
On perd toute sa chaleur par la tête.|f
L’intestin grêle est plus long que le gros intestin.|v
Le foie peut se régénérer en partie.|v
La Terre est parfaitement ronde.|f
Saturne est moins dense que l’eau.|v
Il y a du son dans le vide spatial.|f
Le Soleil est une étoile.|v
La Lune produit sa propre lumière.|f
On voit toujours la même face de la Lune depuis la Terre.|v
Mars a des calottes glaciaires.|v
Les empreintes de pas laissées sur la Lune y sont encore.|v
Jupiter est une planète rocheuse.|f
La foudre peut tomber deux fois au même endroit.|v
La foudre est plus chaude que la surface du Soleil.|v
Le verre est fabriqué à partir de sable.|v
L’or rouille.|f
L’eau chaude et l’eau froide ont toujours la même densité.|f
La glace flotte parce qu’elle est moins dense que l’eau.|v
Un kilo de plumes pèse moins qu’un kilo de plomb.|f
Le zéro est un nombre pair.|v
Le chiffre 1 est un nombre premier.|f
Un carré est aussi un rectangle.|v
L’acier est un alliage de fer et de carbone.|v
Le bronze contient du cuivre.|v
Le platine est un gaz.|f
L’ambre est une résine fossile.|v
La perle naturelle est fabriquée par un mollusque.|v
Napoléon a gagné la bataille de Waterloo.|f
Napoléon a gagné la bataille d’Austerlitz.|v
Napoléon était minuscule pour son époque.|f
Les Vikings portaient des casques à cornes au combat.|f
Christophe Colomb a découvert l’Australie.|f
La guerre de Cent Ans a duré exactement cent ans.|f
Louis XIV est devenu roi à quatre ans.|v
Marie Curie est née en Pologne.|v
Cléopâtre a vécu plus près de nous que de la construction de la pyramide de Khéops.|v
Le Titanic a coulé pendant son premier voyage.|v
La guillotine a été utilisée en France jusqu’en 1977.|v
Jeanne d’Arc a été brûlée à Rouen.|v
La Bastille était une prison.|v
Les Gaulois construisaient des menhirs.|f
Charlemagne a inventé l’école.|f
Les pyramides d’Égypte ont été bâties par les Romains.|f
La statue de la Liberté a d’abord été montée à Paris.|v
Einstein était nul en maths à l’école.|f
Le Royaume-Uni a eu un roi nommé George VI.|v
Molière est mort sur scène, en plein milieu d’une réplique.|f
Christophe Colomb était un marin génois.|v
Paris s’appelait autrefois Lutèce.|v
Le premier marathon moderne a eu lieu à Athènes en 1896.|v
La Première Guerre mondiale a commencé en 1914.|v
John Lennon était membre des Beatles.|v
La trompette fait partie des cuivres.|v
Le piano a 88 touches en général.|v
Beethoven était aveugle.|f
Mozart a composé dès l’enfance.|v
La flûte traversière est classée parmi les bois.|v
Une blanche dure deux fois plus longtemps qu’une noire.|v
Le violoncelle est plus petit que le violon.|f
Édith Piaf était surnommée « la Môme ».|v
Le reggae est né au Brésil.|f
ABBA est un groupe norvégien.|f
Le ukulélé a normalement quatre cordes.|v
« Carmen » se passe en Espagne.|v
Vincent van Gogh a vendu des centaines de tableaux de son vivant.|f
Léonard de Vinci est mort en France.|v
La Vénus de Milo a perdu ses bras.|v
Le musée du Louvre était un palais royal.|v
Pablo Picasso était portugais.|f
Le jaune et le bleu donnent du orange.|f
Victor Hugo a écrit « Notre-Dame de Paris ».|v
Sherlock Holmes habite au 221B Baker Street.|v
« Les Trois Mousquetaires » a été écrit par Balzac.|f
Agatha Christie a créé Miss Marple.|v
Pinocchio est un conte italien.|v
Jules Verne a écrit « Le Tour du monde en quatre-vingts jours ».|v
Roméo et Juliette vivent à Vérone.|v
Frankenstein est le nom du monstre dans le roman.|f
Harry Potter a une cicatrice en forme d’éclair.|v
La baguette magique d’Harry Potter contient une plume de phénix.|v
Tintin apparaît d’abord dans un voyage au pays des Soviets.|v
Hergé était belge.|v
Astérix a été créé par Goscinny et Uderzo.|v
Le chien d’Obélix s’appelle Milou.|f
Mickey a une queue.|v
Donald porte un pantalon.|f
Bambi est une biche femelle.|f
Pixar a créé « Toy Story ».|v
Dark Vador dit exactement « Luke, je suis ton père » dans la version anglaise.|f
E.T. veut téléphoner à la maison.|v
Le film « Titanic » a gagné onze Oscars.|v
Charlie Chaplin a joué dans des films muets.|v
Alfred Hitchcock apparaît souvent dans ses propres films.|v
Homer Simpson travaille dans une centrale nucléaire.|v
Bob l’éponge vit dans une pomme de pin.|f
Pikachu est de type eau.|f
Mario est apparu dans le jeu « Donkey Kong ».|v
Le jeu d’échecs a été inventé aux États-Unis.|f
Un échiquier compte 32 cases noires.|v
Au poker, un full bat une couleur.|v
Au Monopoly classique, il y a quatre gares.|v
Un dé classique a un total de 21 points.|v
Le jeu de tarot français a 78 cartes.|v
Au bowling, un strike renverse toutes les quilles d’un coup.|v
Les Jeux olympiques d’été ont lieu tous les deux ans.|f
La France a gagné la Coupe du monde de football en 1998.|v
Un match de basket NBA se joue en quatre quarts-temps.|v
Le golf a déjà été joué sur la Lune.|v
Au tennis, un set se gagne toujours en sept jeux.|f
Le judo est né en Chine.|f
Le maillot vert du Tour de France récompense le meilleur grimpeur.|f
Un ballon de rugby est ovale.|v
Le water-polo se joue à cheval.|f
Un marathon mesure un peu plus de 42 kilomètres.|v
Le badminton se joue avec un volant.|v
La carotte rend les yeux capables de voir la nuit comme un chat.|f
La cacahuète est une légumineuse, comme le haricot.|v
La fraise est une vraie baie au sens botanique.|f
La banane est une baie au sens botanique.|v
Le chocolat blanc contient du beurre de cacao.|v
Le croissant a une lointaine origine autrichienne.|v
Les frites ont été inventées en Chine.|f
Le wasabi est une sorte de fromage.|f
Le caviar est fait d’œufs de poisson.|v
Le piment se calme mieux avec du lait qu’avec de l’eau.|v
Le café contient de la caféine naturellement.|v
Le thé vert et le thé noir viennent de la même plante.|v
Le champagne est produit en Bourgogne.|f
Les pâtes contiennent toujours des œufs.|f
Le sel conserve les aliments.|v
La pizza Margherita porte les couleurs du drapeau italien.|v
Le vin rouge se fait avec du raisin blanc uniquement.|f
Le kiwi contient de la vitamine C.|v
La vanille pousse sur une orchidée.|v
La rhubarbe se mange par ses feuilles.|f
Le concombre est composé surtout d’eau.|v
Les cactus ne fleurissent jamais.|f
Le bambou peut pousser de plusieurs dizaines de centimètres par jour.|v
Le bambou est une herbe géante.|v
On peut lire l’âge d’un arbre dans ses cernes.|v
Le muguet est toxique.|v
Les champignons sont des plantes.|f
La mousse pousse toujours uniquement au nord des arbres.|f
Un arc-en-ciel apparaît avec du soleil et de la pluie.|v
Les nuages sont faits d’eau.|v
Un flocon de neige a le plus souvent six branches.|v
Le mot « week-end » vient de l’anglais.|v
Le mot « amour » est masculin au singulier et souvent féminin au pluriel.|v
« Aujourd’hui » contient une apostrophe.|v
Le mot « oiseau » contient cinq voyelles différentes.|v
L’espagnol et l’italien viennent du latin.|v
L’arabe s’écrit de gauche à droite.|f
Le japonais utilise plusieurs systèmes d’écriture.|v
L’espéranto est une langue inventée.|v
La lettre W est une voyelle en français.|f
Le premier téléphone portable date des années 1970.|v
Bill Gates a cofondé Apple.|f
Le premier message électronique a été envoyé en 2005.|f
Un mégaoctet est plus grand qu’un gigaoctet.|f
Le code Morse utilise des points et des traits.|v
La fermeture éclair existait avant la Seconde Guerre mondiale.|v
Le micro-ondes est né d’une découverte faite par hasard.|v
La Tour de Pise penche depuis sa construction.|v
Le Concorde volait plus vite que le son.|v
L’autoroute française a une limite générale à 130 km/h par temps sec.|v
La boîte noire d’un avion est orange.|v
Au Royaume-Uni, on roule à gauche.|v
Au Japon, on roule à droite.|f
Les billets en euros sont faits en coton.|v
Un siècle dure cent ans.|v
L’an 2000 était une année bissextile.|v
L’année 1900 était une année bissextile.|f
Le vendredi 13 arrive au moins une fois par an.|v
La Saint-Valentin est le 14 février.|v
Les pharaons mettaient des momies de chats dans des tombes.|v
Cerbère est un chien à trois têtes.|v
Dans la mythologie, Zeus est le fils de Poséidon.|f
Ulysse met vingt ans à rentrer chez lui, guerre comprise.|v
Thor manie un marteau.|v`;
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
Combien de minutes dans une journée ?|1440|600|3000|minutes
Quelle est l’altitude du mont Blanc, environ ?|4806|2500|7000|m
Combien de kilomètres mesure la Seine, environ ?|777|300|1500|km
Combien de kilomètres mesure la Grande Muraille de Chine, toutes sections comprises ?|21000|3000|40000|km
Combien de kilomètres mesure le tunnel sous la Manche ?|50|15|120|km
Quelle est la circonférence de la Terre à l’équateur ?|40075|15000|80000|km
Quelle est la profondeur de la fosse des Mariannes, environ ?|11000|3000|20000|m
Quelle est l’altitude du Kilimandjaro ?|5895|3000|8500|m
Quelle hauteur fait la tour Burj Khalifa à Dubaï ?|828|300|1300|m
Quelle hauteur fait la statue de la Liberté, socle compris ?|93|30|200|m
Quelle hauteur fait la tour Montparnasse ?|210|80|400|m
Quelle hauteur fait la dune du Pilat, environ ?|100|20|300|m
De combien de degrés penche la tour de Pise, environ ?|4|1|20|degrés
Combien de pays y a-t-il en Afrique, selon l’ONU ?|54|25|80|pays
Combien de régions compte la France, outre-mer compris ?|18|8|40|régions
Combien de cantons compte la Suisse ?|26|8|50|cantons
Combien d’arrondissements compte Paris ?|20|8|40|arrondissements
Combien de stations compte le métro de Paris, environ ?|320|100|700|stations
Combien de ponts traversent la Seine dans Paris ?|37|10|80|ponts
Combien de marches mènent au sommet de l’Arc de triomphe ?|284|100|600|marches
Combien de communes compte la France, environ ?|35000|5000|70000|communes
En quelle année a été fondé Québec ?|1608|1450|1850|
En quelle année a eu lieu la bataille de Marignan ?|1515|1300|1750|
En quelle année Christophe Colomb a-t-il atteint l’Amérique ?|1492|1350|1650|
En quelle année a été signée la Déclaration d’indépendance américaine ?|1776|1650|1900|
En quelle année a eu lieu la bataille de Waterloo ?|1815|1750|1900|
En quelle année le Titanic a-t-il coulé ?|1912|1880|1950|
En quelle année est mort Louis XIV ?|1715|1600|1800|
En quelle année les Françaises ont-elles obtenu le droit de vote ?|1944|1880|1975|
En quelle année la peine de mort a-t-elle été abolie en France ?|1981|1920|2005|
En quelle année a été inauguré Disneyland Paris ?|1992|1975|2010|
En quelle année les pièces en euros sont-elles arrivées dans nos poches ?|2002|1985|2015|
En quelle année est sorti le premier iPhone ?|2007|1995|2018|
En quelle année a été lancée la première Game Boy ?|1989|1975|2005|
En quelle année Google a-t-il été fondé ?|1998|1985|2010|
En quelle année YouTube a-t-il été lancé ?|2005|1995|2015|
En quelle année est sorti « Titanic » de James Cameron, aux États-Unis ?|1997|1980|2010|
En quelle année est sorti « Le Roi lion » en dessin animé ?|1994|1975|2010|
En quelle année est sorti « Blanche-Neige » de Disney ?|1937|1915|1970|
En quelle année les Beatles se sont-ils séparés ?|1970|1955|1990|
En quelle année est mort Michael Jackson ?|2009|1995|2020|
En quelle année a eu lieu le premier Tour de France ?|1903|1870|1950|
En quelle année a eu lieu la première Coupe du monde de football ?|1930|1890|1970|
En quelle année ont eu lieu les premiers Jeux olympiques modernes ?|1896|1850|1940|
En quelle année a commencé le métro parisien ?|1900|1850|1960|
En quelle année a volé pour la première fois le Concorde ?|1969|1945|1990|
En quelle année le premier TGV Paris-Lyon a-t-il roulé avec des voyageurs ?|1981|1955|2000|
À quel âge est mort Mozart ?|35|20|80|ans
À quel âge est mort Napoléon ?|51|30|90|ans
À quel âge est mort Victor Hugo ?|83|40|100|ans
À quel âge Louis XIV est-il devenu roi ?|4|1|30|ans
Combien d’années Louis XIV a-t-il régné, environ ?|72|20|90|ans
À quel âge est morte Jeanne Calment, doyenne de l’humanité ?|122|95|140|ans
Combien d’années a duré la guerre de Cent Ans ?|116|50|200|ans
Combien de tomes compte la série de livres « Harry Potter » ?|7|3|15|tomes
Combien de fables a écrites Jean de La Fontaine, environ ?|240|50|600|fables
Combien de pièces a écrites Shakespeare, environ ?|38|10|120|pièces
Combien de symphonies a composées Beethoven ?|9|3|40|symphonies
Combien d’albums de Tintin sont terminés ?|23|10|60|albums
Combien de Schtroumpfs vivent au village au début de la série ?|100|20|400|Schtroumpfs
Combien de Pokémon comptait la première génération ?|151|50|400|Pokémon
Combien de rayons a la couronne de la statue de la Liberté ?|7|3|20|rayons
Combien d’oscars a gagnés « Titanic » ?|11|3|20|oscars
Combien pèse un éléphant d’Afrique mâle, environ ?|6000|1000|15000|kg
Combien pèse une baleine bleue adulte, environ ?|150|20|400|tonnes
Combien pèse le cerveau humain adulte, environ ?|1400|500|3000|g
Combien pèse un œuf d’autruche, environ ?|1500|300|4000|g
À quelle vitesse peut courir un guépard ?|110|50|180|km/h
À quelle vitesse peut courir une autruche ?|70|25|120|km/h
À quelle vitesse plonge un faucon pèlerin, au maximum ?|390|100|600|km/h
Combien de temps dure la gestation d’une éléphante, environ ?|22|6|36|mois
Combien de temps dure la gestation d’une chatte, environ ?|63|20|150|jours
Combien d’heures par jour dort un koala, environ ?|20|6|24|heures
Combien de dents a un chien adulte ?|42|20|70|dents
Combien de vertèbres a le cou d’une girafe ?|7|3|30|vertèbres
Combien d’œufs pond une poule par an, environ, en élevage ?|300|80|600|œufs
Combien de litres de lait produit une vache par jour, environ ?|28|5|80|litres
Combien de fleurs visite une abeille pour faire un kilo de miel, en millions ?|4|1|20|millions
Combien de muscles compte le corps humain, environ ?|640|150|1200|muscles
Combien de litres de sang a un adulte, environ ?|5|1|15|litres
Combien de fois bat un cœur au repos en une minute, environ ?|70|30|150|battements
Combien de cheveux a-t-on sur la tête, environ ?|120000|20000|400000|cheveux
Combien de mètres mesure l’intestin grêle, environ ?|6|1|20|m
Combien de vertèbres a un être humain à la naissance ?|33|12|60|vertèbres
Combien d’éléments compte le tableau périodique ?|118|60|200|éléments
À quelle vitesse va le son dans l’air, environ ?|340|100|1000|m/s
À quelle température fond l’or, environ ?|1064|300|3000|°C
À quelle température fond le fer, environ ?|1538|500|4000|°C
Quel record de froid a été mesuré en Antarctique, en dessous de zéro ?|89|40|150|°C
Combien de jours met la Lune pour faire le tour de la Terre, environ ?|27|10|60|jours
Combien de jours dure une année sur Mars, en jours terrestres ?|687|200|1500|jours
Combien de lunes a Mars ?|2|0|20|lunes
Quel est le diamètre de la Terre, environ ?|12742|5000|30000|km
Combien de degrés compte un cercle ?|360|100|600|degrés
Combien font 12 fois 12 ?|144|100|200|
Combien font 17 fois 6 ?|102|60|160|
Quelle est la somme des nombres de 1 à 20 ?|210|80|400|
Combien de grammes dans une livre anglaise, environ ?|454|200|900|g
Combien de centimètres mesure un pied anglais, environ ?|30|10|80|cm
Combien de mètres mesure un mile, environ ?|1609|800|3000|m
Combien de litres contient un baril de pétrole, environ ?|159|50|400|litres
Combien de bouteilles classiques dans un nabuchodonosor de champagne ?|20|4|60|bouteilles
Combien de grains de café faut-il pour un expresso, environ ?|50|10|200|grains
Combien de litres de lait faut-il pour un kilo de comté, environ ?|10|2|40|litres
Combien de fleurs de crocus faut-il pour un gramme de safran, environ ?|150|20|500|fleurs
Combien de grammes pèse une baguette classique ?|250|80|600|g
Combien de trous compte un parcours de golf complet ?|18|6|40|trous
Combien de mètres mesure une piscine olympique ?|50|20|120|m
Quelle est la largeur d’un but de football ?|732|300|1200|cm
Combien de minutes dure un match de rugby, hors arrêts de jeu ?|80|40|150|minutes
Combien de fois Rafael Nadal a-t-il gagné Roland-Garros ?|14|3|25|fois
Combien de cordes a une harpe de concert ?|47|15|100|cordes
Combien de musiciens compte un grand orchestre symphonique, environ ?|90|20|250|musiciens
Combien de dominos compte un jeu classique ?|28|12|60|dominos
Combien de cartes compte un jeu de Uno classique ?|108|50|200|cartes
Combien de points marque un jeu complet au bowling, au maximum ?|300|100|600|points
Combien de cases compte un damier international ?|100|36|200|cases
Combien de points contient au total un jeu de belote, avec le dix de der ?|162|80|300|points
Combien de jours dure la grossesse humaine à partir de la conception, environ ?|266|150|400|jours
Combien de kilomètres séparent Paris et Marseille à vol d’oiseau, environ ?|660|250|1300|km
Combien de kilomètres séparent Paris et New York à vol d’oiseau, environ ?|5840|2000|12000|km
Combien de kilomètres séparent Paris et Tokyo à vol d’oiseau, environ ?|9700|4000|18000|km
À quelle vitesse roule un TGV en service commercial, au maximum ?|320|150|600|km/h
Combien de passagers peut transporter un Airbus A380, au maximum ?|853|300|1500|passagers
Combien de jours durait le voyage d’Apollo 11, aller et retour ?|8|2|40|jours
Combien de tours du monde boucle l’ISS en une journée, environ ?|16|2|50|tours
À quelle altitude vole l’ISS, environ ?|400|50|2000|km
Combien de marches compte l’escalier de la place d’Espagne à Rome, environ ?|135|40|300|marches
Combien d’hectares compte Central Park, environ ?|341|50|900|hectares
Combien de cheminées compte le château de Chambord ?|282|50|600|cheminées`;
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
Jeux olympiques de Paris avec épreuve de breaking|2024
Apparition de l’écriture en Mésopotamie, environ|-3300
Règne de Toutânkhamon, environ|-1330
Fondation légendaire de Rome|-753
Bataille de Marathon|-490
Achèvement du Parthénon, environ|-432
Mort de Socrate|-399
Mort d’Alexandre le Grand|-323
Unification de la Chine par Qin Shi Huang|-221
Hannibal traverse les Alpes|-218
Siège d’Alésia|-52
Mort de Cléopâtre|-30
Grand incendie de Rome sous Néron|64
Inauguration du Colisée|80
Début du mur d’Hadrien|122
Fondation de Constantinople comme capitale|330
Mort d’Attila|453
Fin des travaux de Sainte-Sophie|537
Départ de Mahomet pour Médine|622
Bataille de Poitiers menée par Charles Martel|732
Partage de l’empire de Charlemagne à Verdun|843
Siège de Paris par les Vikings|885
Hugues Capet devient roi des Francs|987
Appel à la première croisade|1095
Début du règne de Saladin en Égypte|1171
Richard Cœur de Lion devient roi|1189
Gengis Khan devient chef de tous les Mongols|1206
Bataille de Bouvines|1214
Départ de Marco Polo pour la Chine|1271
Arrestation des Templiers en France|1307
Arrivée de la peste noire à Marseille|1347
Bataille d’Azincourt|1415
Fin de la guerre de Cent Ans|1453
Impression de la Bible de Gutenberg, environ|1455
Naissance de Léonard de Vinci|1452
Vasco de Gama atteint l’Inde|1498
Michel-Ange termine le « David »|1504
Luther publie ses 95 thèses|1517
Départ de l’expédition de Magellan|1519
Début du chantier de Chambord|1519
Jacques Cartier arrive au Canada|1534
Copernic publie sa théorie du système solaire|1543
Bataille de Lépante|1571
Défaite de l’Invincible Armada|1588
Assassinat d’Henri IV|1610
Galilée observe les lunes de Jupiter|1610
Première représentation du « Cid »|1637
Achèvement du Taj Mahal, environ|1653
Mort de Molière|1673
Newton publie la loi de la gravitation|1687
Mort de Louis XIV|1715
Fondation de Saint-Pétersbourg|1703
Tremblement de terre de Lisbonne|1755
Première version connue du sandwich, environ|1762
James Cook aborde la côte est de l’Australie|1770
Mort de Louis XVI|1793
Découverte de la pierre de Rosette|1799
Bataille d’Austerlitz|1805
Première ligne de train de voyageurs à vapeur, en Angleterre|1825
Champollion déchiffre les hiéroglyphes|1822
Les Trois Glorieuses à Paris|1830
Début du règne de la reine Victoria|1837
Publication des « Trois Mousquetaires »|1844
Première exposition universelle, à Londres|1851
Publication de « Madame Bovary »|1857
Darwin publie « L’Origine des espèces »|1859
Parution des « Misérables »|1862
Début de la guerre de Sécession|1861
Création de la Croix-Rouge|1863
Assassinat d’Abraham Lincoln|1865
Mendeleïev publie son tableau des éléments|1869
Proclamation de la Troisième République|1870
Première exposition des impressionnistes|1874
Première de « Carmen » à Paris|1875
Edison présente son phonographe|1877
Lois de Jules Ferry sur l’école obligatoire|1882
Pasteur vaccine un enfant contre la rage|1885
Première apparition de Sherlock Holmes|1887
Van Gogh peint « La Nuit étoilée »|1889
Ouverture de l’Olympia à Paris|1893
« J’accuse… ! » d’Émile Zola|1898
Premier vol motorisé des frères Wright|1903
Loi de séparation des Églises et de l’État|1905
Séisme et incendie de San Francisco|1906
Traversée de la Manche par Louis Blériot|1909
Vol de « La Joconde » au Louvre|1911
Amundsen atteint le pôle Sud|1911
Révolution russe|1917
Ouverture du tombeau de Toutânkhamon|1922
Premières 24 Heures du Mans|1923
Premiers Jeux olympiques d’hiver, à Chamonix|1924
Première aventure de Tintin|1929
Découverte de la pénicilline|1928
Premier film avec Mickey et du son|1928
Krach de Wall Street|1929
Inauguration de l’Empire State Building|1931
Sortie de « King Kong »|1933
Première édition du Monopoly par Parker|1935
Sortie du film « Autant en emporte le vent »|1939
Appel du 18 juin|1940
Attaque de Pearl Harbor|1941
Publication du « Petit Prince »|1943
Premier vote des Françaises|1945
Création de la Sécurité sociale française|1945
Premier Festival de Cannes|1946
Indépendance de l’Inde|1947
Lancement de la 2 CV au Salon de Paris|1948
Déclaration universelle des droits de l’homme|1948
Naissance du championnat du monde de Formule 1|1950
Couronnement d’Élisabeth II|1953
Ouverture du premier Disneyland, en Californie|1955
Sortie de la Citroën DS|1955
Traité de Rome, début du Marché commun|1957
Naissance de la brique Lego moderne|1958
Naissance de la poupée Barbie|1959
Début de la Cinquième République|1958
Première apparition d’Astérix dans « Pilote »|1959
Lancement du paquebot France|1960
Youri Gagarine dans l’espace|1961
Fin de la guerre d’Algérie|1962
Premier album des Beatles|1963
Première greffe du cœur|1967
Barricades de Mai 68|1968
Festival de Woodstock|1969
Premier numéro de Charlie Hebdo|1970
Mort de Jim Morrison à Paris|1971
Sortie du jeu vidéo Pong|1972
Inauguration de la tour Montparnasse|1973
Victoire d’ABBA à l’Eurovision|1974
Fin de la guerre du Viêt Nam|1975
Sortie des « Dents de la mer »|1975
Fondation d’Apple|1976
Sortie du premier « Star Wars »|1977
Mort d’Elvis Presley|1977
Ouverture du Centre Pompidou|1977
Sortie du Walkman|1979
Sortie du jeu Pac-Man|1980
Premier TGV entre Paris et Lyon|1981
Sortie d’« E.T., l’extra-terrestre »|1982
Première Fête de la musique|1982
Sortie de l’album « Thriller »|1982
Lancement de Canal+|1984
Sortie de Tetris|1984
Sortie de « Super Mario Bros. » au Japon|1985
Découverte de l’épave du Titanic|1985
Accident de la navette Challenger|1986
Ouverture du musée d’Orsay|1986
Sortie du « Grand Bleu »|1988
Inauguration de la pyramide du Louvre|1989
Proposition du Web par Tim Berners-Lee|1989
Lancement du télescope Hubble|1990
Fin de l’Union soviétique|1991
Jeux olympiques d’hiver d’Albertville|1992
Sortie de « Jurassic Park »|1993
Élection de Nelson Mandela à la présidence|1994
Sortie de la première PlayStation au Japon|1994
Première diffusion de « Friends »|1994
Sortie de « Toy Story »|1995
Naissance des Pokémon au Japon|1996
Mort de la princesse Diana|1997
Sortie de « Titanic » aux États-Unis|1997
Fondation de Google|1998
Tempêtes Lothar et Martin en France|1999
Naufrage du pétrolier Erika|1999
Première saison de « Loft Story »|2001
Lancement de Wikipédia|2001
Sortie du « Fabuleux Destin d’Amélie Poulain »|2001
Premier « Star Academy » en France|2001
Dernier vol commercial du Concorde|2003
Canicule historique en France|2003
Ouverture du viaduc de Millau|2004
Coup de tête de Zidane en finale du Mondial|2006
Naissance de Twitter|2006
Interdiction de fumer dans les bars français|2008
Sortie de « Bienvenue chez les Ch’tis »|2008
Mort de Michael Jackson|2009
Sortie du premier « Avatar »|2009
Lancement d’Instagram|2010
Ouverture du Burj Khalifa|2010
Sortie d’« Intouchables »|2011
Première de la série « Game of Thrones »|2011
Curiosity se pose sur Mars|2012
Sortie de « La Reine des neiges »|2013
Loi sur le mariage pour tous en France|2013
Première photo rapprochée de Pluton|2015
Premier envol de Thomas Pesquet vers l’ISS|2016
Sortie de Pokémon Go|2016
Lancement de la Nintendo Switch|2017
Deuxième étoile de l’équipe de France de football|2018
Première image d’un trou noir|2019
Premier confinement en France|2020
Lancement du télescope James-Webb|2021
Finale de Coupe du monde Argentine-France au Qatar|2022
Couronnement de Charles III|2023
Réouverture de Notre-Dame de Paris|2024`;
