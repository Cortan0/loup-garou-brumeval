/* Questions du grand quiz. Choix, rangés par thème pour varier dans une même partie : « question|bonne|fausse|fausse|fausse|explication ». Éclair : « affirmation|v ou f|explication ».
   Au plus près : « question|réponse|mini|maxi|unité|explication ». DATES sert à la manche « Dans l’ordre » et à La frise. */
const QZ_THEMES={
/* Géographie */
geo:`Quel est le plus long fleuve de France ?|La Loire|Le Rhône|La Seine|La Garonne|Avec environ 1 006 kilomètres, elle prend sa source en Ardèche et rejoint l’Atlantique à Saint-Nazaire.
Quelle est la capitale de l’Australie ?|Canberra|Sydney|Melbourne|Perth|La ville a été bâtie exprès au début du XXe siècle pour départager Sydney et Melbourne.
Quelle est la capitale du Canada ?|Ottawa|Toronto|Montréal|Vancouver|La reine Victoria a choisi cette ville, entre l’Ontario anglophone et le Québec francophone.
Quel est le plus grand océan ?|Le Pacifique|L’Atlantique|L’océan Indien|L’Arctique|À lui seul, il couvre environ un tiers de la surface de la Terre.
Quel pays a la forme d’une botte ?|L’Italie|La Grèce|Le Portugal|La Croatie|Sa pointe semble donner un coup de pied à la Sicile.
Dans quel pays se trouve le Machu Picchu ?|Le Pérou|La Bolivie|Le Chili|Le Mexique|Cette cité inca est perchée à environ 2 400 mètres dans les Andes, près de Cuzco.
Quelle mer borde la ville de Nice ?|La Méditerranée|L’Adriatique|La mer du Nord|La mer Noire|La ville donne sur la baie des Anges, bordée par la promenade des Anglais.
Quelle est la capitale de la Turquie ?|Ankara|Istanbul|Izmir|Antalya|Mustafa Kemal Atatürk y a installé la capitale en 1923, à la place d’Istanbul.
Quelle est la capitale du Brésil ?|Brasilia|Rio de Janeiro|São Paulo|Salvador|Cette ville moderne, inaugurée en 1960, a remplacé Rio de Janeiro.
Quel est le plus petit État du monde ?|Le Vatican|Monaco|Saint-Marin|Le Liechtenstein|Il mesure à peine 0,44 km² et se trouve en plein cœur de Rome.
Quel désert couvre le nord de l’Afrique ?|Le Sahara|Le Kalahari|Le Gobi|Le Namib|C’est le plus grand désert chaud du monde, presque aussi vaste que les États-Unis.
Quel est le plus haut sommet des Alpes ?|Le mont Blanc|Le Cervin|Le mont Rose|L’Eiger|Il culmine à un peu plus de 4 805 mètres, une hauteur qui varie avec la neige du sommet.
Quelle ville est traversée par le Danube ?|Vienne|Berlin|Prague|Varsovie|Le Danube traverse aussi Bratislava, Budapest et Belgrade, un record de capitales.
Quelle est la capitale du Portugal ?|Lisbonne|Porto|Faro|Coimbra|Elle est bâtie sur des collines, à l’embouchure du Tage.
Quelle est la capitale du Maroc ?|Rabat|Casablanca|Marrakech|Fès|Casablanca est plus peuplée, mais le roi et le gouvernement siègent à Rabat.
Quelle est la capitale de la Suisse ?|Berne|Zurich|Genève|Bâle|La Suisse n’a pas de capitale officielle : Berne est la « ville fédérale ».
Quelle est la capitale du Vietnam ?|Hanoï|Hô Chi Minh-Ville|Hué|Da Nang|Hô Chi Minh-Ville, l’ancienne Saïgon, est plus peuplée, mais le pouvoir est à Hanoï.
Quelle est la capitale de l’Argentine ?|Buenos Aires|Córdoba|Rosario|Mendoza|Elle se trouve sur le Río de la Plata, et ses habitants s’appellent les Porteños.
Quelle est la capitale du Kenya ?|Nairobi|Mombasa|Kampala|Dodoma|Son nom vient d’une expression massaï qui évoque l’eau fraîche.
Quelle est la capitale de la Norvège ?|Oslo|Bergen|Stockholm|Trondheim|La ville s’est appelée Christiania, puis Kristiania, jusqu’en 1925.
Quelle est la capitale de l’Islande ?|Reykjavik|Akureyri|Tórshavn|Nuuk|C’est la capitale d’un État souverain la plus au nord du monde.
Quelle est la capitale de la Mongolie ?|Oulan-Bator|Astana|Tachkent|Bichkek|Près de la moitié des Mongols vivent dans cette ville aux hivers glacials.
Quelle est la capitale du Pérou ?|Lima|Cuzco|Quito|La Paz|Fondée par le conquistador Pizarro en 1535, elle borde l’océan Pacifique.
Quelle est la capitale de la Nouvelle-Zélande ?|Wellington|Auckland|Christchurch|Hamilton|Auckland est bien plus grande, mais Wellington est la capitale depuis 1865.
Quelle est la capitale du Sénégal ?|Dakar|Bamako|Saint-Louis|Conakry|La ville occupe la pointe la plus à l’ouest du continent africain.
Quel est le plus grand pays du monde par la superficie ?|La Russie|Le Canada|La Chine|Les États-Unis|Avec 17 millions de km², elle couvre onze fuseaux horaires.
Quel pays partage la plus longue frontière terrestre avec la France ?|Le Brésil|L’Espagne|La Belgique|L’Allemagne|Grâce à la Guyane, la France partage environ 730 kilomètres de frontière avec le Brésil.
Quelle chaîne de montagnes sépare la France de l’Espagne ?|Les Pyrénées|Les Alpes|Le Jura|Les Vosges|Leur plus haut sommet, l’Aneto, dépasse 3 400 mètres et se trouve en Espagne.
Quel est le plus haut sommet d’Afrique ?|Le Kilimandjaro|Le mont Kenya|Le Toubkal|Le mont Cameroun|Ce volcan de Tanzanie culmine à 5 895 mètres.
Quel détroit sépare l’Espagne du Maroc ?|Gibraltar|Le Bosphore|Magellan|Ormuz|À son point le plus étroit, il ne mesure qu’environ 14 kilomètres.
Dans quel pays se trouve la ville de Tombouctou ?|Le Mali|Le Niger|Le Tchad|La Mauritanie|Cette ancienne cité du désert était un grand centre du commerce et du savoir islamique.
Quelle est la plus grande île de la Méditerranée ?|La Sicile|La Sardaigne|Chypre|La Corse|Elle dépasse de peu la Sardaigne, sa voisine.
À quel pays appartiennent les îles Canaries ?|L’Espagne|Le Portugal|Le Maroc|La France|Elles se trouvent pourtant au large du Maroc, dans l’Atlantique.
Quelle ville française est la préfecture du Bas-Rhin ?|Strasbourg|Colmar|Mulhouse|Metz|La ville accueille aussi le Parlement européen.
Quel fleuve traverse Bordeaux ?|La Garonne|La Loire|L’Adour|La Charente|Elle rejoint ensuite la Dordogne pour former l’estuaire de la Gironde.
Quel fleuve traverse Londres ?|La Tamise|La Severn|Le Shannon|La Mersey|Elle passe devant le Parlement et sous le Tower Bridge.
Quel fleuve traverse Le Caire ?|Le Nil|Le Tigre|L’Euphrate|Le Jourdain|Il se sépare en delta juste après la ville, avant la Méditerranée.
Dans quel pays peut-on visiter les temples d’Angkor ?|Le Cambodge|La Thaïlande|Le Laos|La Birmanie|Le plus célèbre, Angkor Vat, figure sur le drapeau du pays.
Quel pays compte le plus d’habitants en Afrique ?|Le Nigeria|L’Égypte|L’Éthiopie|L’Afrique du Sud|Il compte plus de 200 millions d’habitants.
Combien de pays ont une frontière avec le Portugal ?|Un|Deux|Trois|Aucun|Son seul voisin est l’Espagne. À l’ouest et au sud, il n’y a que l’océan.
Quel océan borde la côte est des États-Unis ?|L’Atlantique|Le Pacifique|L’Arctique|L’océan Indien|La côte ouest, elle, donne sur le Pacifique.
Quel lac est le plus profond du monde ?|Le lac Baïkal|Le lac Tanganyika|Le lac Supérieur|Le lac Victoria|Ce lac de Sibérie descend à plus de 1 600 mètres.
Dans quelle région se trouve Quimper ?|La Bretagne|La Normandie|Les Pays de la Loire|La Nouvelle-Aquitaine|C’est la préfecture du Finistère, célèbre pour sa faïence.
Quelle ville est à cheval sur l’Europe et l’Asie ?|Istanbul|Moscou|Athènes|Tbilissi|Le détroit du Bosphore sépare ses deux rives.
Quel pays entoure entièrement le Lesotho ?|L’Afrique du Sud|La Namibie|Le Botswana|Le Mozambique|Ce petit royaume de montagnes est une enclave dans son unique voisin.
Quelle est la capitale de la Roumanie ?|Bucarest|Budapest|Sofia|Cluj|On l’a surnommée le petit Paris de l’Est entre les deux guerres.
Quelle île française est surnommée l’île de Beauté ?|La Corse|La Réunion|Belle-Île|L’île de Ré|Son point culminant, le Monte Cinto, dépasse 2 700 mètres.
Quel volcan domine la ville de Naples ?|Le Vésuve|L’Etna|Le Stromboli|Le Vulcano|Sa dernière éruption date de 1944.
Quel est le plus long fleuve d’Europe ?|La Volga|Le Danube|Le Rhin|Le Dniepr|Elle parcourt plus de 3 500 kilomètres en Russie avant la mer Caspienne.
Dans quel pays se trouve la Transylvanie ?|La Roumanie|La Hongrie|La Slovaquie|La Serbie|C’est la région associée au comte Dracula de Bram Stoker.
Quelle est la capitale de l’Inde ?|New Delhi|Bombay|Calcutta|Bangalore|Les Britanniques y ont transféré la capitale depuis Calcutta au début du XXe siècle.
Quel désert est réputé le plus aride, au nord du Chili ?|L’Atacama|Le Gobi|Le Sonora|Le Mojave|Certaines de ses stations météo n’ont presque jamais mesuré de pluie.
Dans quelle ville se trouve la Cannebière ?|Marseille|Toulon|Nice|Montpellier|Cette grande avenue descend jusqu’au Vieux-Port.
Quelle est la capitale de l’Écosse ?|Édimbourg|Glasgow|Aberdeen|Inverness|Glasgow est plus peuplée, mais le Parlement écossais siège à Édimbourg.
Quelle est la capitale de la Corée du Sud ?|Séoul|Busan|Pyongyang|Taipei|Près de la moitié des Sud-Coréens vivent dans la ville ou autour d’elle.
Quelle est la capitale de la Finlande ?|Helsinki|Tallinn|Stockholm|Riga|Un ferry la relie en deux heures environ à Tallinn, en Estonie.
Quelle est la capitale de Cuba ?|La Havane|Santiago|Kingston|Saint-Domingue|Elle est célèbre pour ses vieilles voitures américaines des années 1950.
Quelle est la capitale de l’Éthiopie ?|Addis-Abeba|Nairobi|Khartoum|Kampala|Elle accueille le siège de l’Union africaine.
Quelle est la capitale de la Pologne ?|Varsovie|Cracovie|Gdansk|Prague|Son centre ancien a été reconstruit après la Seconde Guerre mondiale.
Quelle est la capitale de la Bulgarie ?|Sofia|Bucarest|Belgrade|Skopje|Son nom signifie « sagesse » en grec, comme le prénom.
Dans quel pays se trouve la ville de Marrakech ?|Le Maroc|La Tunisie|L’Algérie|L’Égypte|On la surnomme la ville rouge, à cause de la couleur de ses murs.
Quel est le plus petit océan du monde ?|L’Arctique|L’Atlantique|L’océan Indien|Le Pacifique|Une grande partie est couverte de glace, surtout l’hiver.
Quel canal relie la mer Méditerranée à la mer Rouge ?|Le canal de Suez|Le canal de Panama|Le canal de Corinthe|Le canal du Midi|Ouvert en 1869, il évite aux bateaux de contourner l’Afrique.
Quelle ville est la préfecture du Rhône ?|Lyon|Grenoble|Valence|Saint-Étienne|La Saône y rejoint le Rhône.
Quelle mer borde la ville de Venise ?|L’Adriatique|La mer Égée|La mer Noire|La mer Tyrrhénienne|La ville est bâtie sur plus de cent petites îles, dans une lagune.
Quel pays a la forme d’une longue bande de plus de 4 000 kilomètres ?|Le Chili|L’Argentine|Le Pérou|La Norvège|Il ne mesure en moyenne que 180 kilomètres de large environ.
Quel pays possède la ville de Dubrovnik ?|La Croatie|La Grèce|L’Albanie|La Slovénie|Ses remparts ont servi de décor à « Game of Thrones ».
Dans quelle mer se trouve l’île de la Jamaïque ?|La mer des Caraïbes|La mer Rouge|La mer du Nord|La mer de Chine|Son nom viendrait d’une langue amérindienne et signifierait « terre des sources ».
Quel désert s’étend sur une partie de la Mongolie et de la Chine ?|Le Gobi|Le Kalahari|L’Atacama|Le Namib|C’est un désert froid : il peut y neiger l’hiver.
Quel est le plus grand pays d’Amérique du Sud ?|Le Brésil|L’Argentine|Le Pérou|La Colombie|Il occupe près de la moitié du continent.`,
/* Pays et traditions */
monde:`Quelle est la monnaie du Japon ?|Le yen|Le yuan|Le won|Le baht|Son symbole est ¥, et son nom signifie « rond » en japonais.
Quelle ville est surnommée la Grosse Pomme ?|New York|Los Angeles|Chicago|Boston|Un journaliste sportif, John J. Fitz Gerald, a popularisé ce surnom dans les années 1920.
Dans quel pays se déroule la fête de la bière de Munich ?|L’Allemagne|L’Autriche|La Suisse|La Belgique|L’Oktoberfest commence en réalité en septembre.
Quelle organisation a son siège à Genève ?|La Croix-Rouge internationale|L’OTAN|L’UNESCO|Interpol|Elle est née dans cette ville en 1863, à l’initiative d’Henry Dunant.
Dans quel pays danse-t-on traditionnellement le flamenco ?|L’Espagne|Le Portugal|L’Argentine|Le Mexique|Cet art vient surtout d’Andalousie et mêle chant, guitare et danse.
Dans quelle ville est né le tango, avec Montevideo ?|Buenos Aires|La Havane|Lima|Séville|Il est apparu à la fin du XIXe siècle sur les deux rives du Río de la Plata.
Quelle est la monnaie du Royaume-Uni ?|La livre sterling|L’euro|La couronne|Le dollar|C’est l’une des plus anciennes monnaies encore utilisées.
Quelle est la monnaie de l’Inde ?|La roupie|Le baht|Le dirham|Le yuan|Son symbole, ₹, date seulement de 2010.
Quelle est la monnaie de la Suède ?|La couronne|L’euro|Le florin|Le mark|Les Suédois ont refusé l’euro par référendum en 2003.
Quel vêtement traditionnel japonais se ferme avec un obi ?|Le kimono|Le sari|Le poncho|Le boubou|L’obi est une large ceinture nouée dans le dos.
Quel vêtement traditionnel porte-t-on en Écosse ?|Le kilt|Le dirndl|Le poncho|Le caftan|Son motif à carreaux s’appelle le tartan.
Quelle fête mexicaine honore les ancêtres début novembre ?|Le jour des Morts|La Pâque|Le carnaval|La Saint-Patrick|Les familles dressent des autels avec des fleurs orange, des bougies et des photos.
Quel pays fête la Saint-Patrick, son saint patron, le 17 mars ?|L’Irlande|L’Écosse|Le pays de Galles|L’Australie|Selon la légende, saint Patrick expliquait la Trinité avec un trèfle.
Que lance-t-on pendant la fête indienne de Holi ?|Des poudres colorées|Des tomates|Des pétales séchés|Des lanternes|Cette fête des couleurs célèbre l’arrivée du printemps.
Que se lance-t-on à la Tomatina, en Espagne ?|Des tomates|Des oranges|De la farine|Des œufs|Cette bataille a lieu à Buñol, le dernier mercredi d’août.
Quel mois est sacré et jeûné chez les musulmans ?|Le ramadan|Le muharram|Le safar|Le rajab|C’est le neuvième mois du calendrier musulman, qui suit la Lune.
Quelle ville est célèbre pour son carnaval et ses masques sur les canaux ?|Venise|Bruges|Amsterdam|Vérone|Les masques permettaient de se mêler aux autres sans montrer son rang.
Quel animal est sacré pour les hindous ?|La vache|Le tigre|Le paon|Le buffle|Elle symbolise la vie et la générosité, notamment grâce à son lait.
Combien de couleurs compte le drapeau de l’Italie ?|Trois|Deux|Quatre|Cinq|Vert, blanc et rouge, en bandes verticales.
Quel pays a une feuille d’érable sur son drapeau ?|Le Canada|Le Liban|Le Japon|La Suède|Ce drapeau n’a été adopté qu’en 1965.
Quel arbre figure sur le drapeau du Liban ?|Le cèdre|L’olivier|Le palmier|Le cyprès|Cet arbre est cité de nombreuses fois dans la Bible.
Quel pays n’a pas un drapeau rectangulaire ?|Le Népal|Le Bhoutan|Le Sri Lanka|Cuba|Il est formé de deux triangles superposés, avec la Lune et le Soleil.
Comment dit-on « merci » en japonais ?|Arigato|Sayonara|Konnichiwa|Sushi|Pour être plus poli, on dit « arigato gozaimasu ».
Comment dit-on « bonjour » en grec ?|Kalimera|Efharisto|Yamas|Opa|Le mot vient de « bonne journée » et se dit surtout le matin.
Que veut dire « hakuna matata » en swahili ?|Sans souci|Bon voyage|Vive le roi|Bonne chance|L’expression est devenue célèbre avec « Le Roi lion ».
Quelle langue parle-t-on au Brésil ?|Le portugais|L’espagnol|Le brésilien|L’italien|Le pays fut une colonie portugaise jusqu’en 1822.
Combien de langues officielles compte la Belgique ?|Trois|Deux|Une|Quatre|Le néerlandais, le français et l’allemand.
Dans quel pays offre-t-on des poupées gigognes appelées matriochkas ?|La Russie|La Finlande|La Chine|L’Autriche|Leur nom vient du prénom Matriona, qui évoque la mère de famille.
Dans quel pays se trouve la tour de Pise ?|L’Italie|L’Espagne|La Grèce|La Croatie|Elle penche parce que le sol est trop mou sous ses fondations.
Quelle ville est surnommée la Ville éternelle ?|Rome|Athènes|Jérusalem|Le Caire|Les poètes romains de l’Antiquité l’appelaient déjà ainsi.
Quel monument indien l’empereur Shah Jahan a-t-il fait bâtir pour son épouse ?|Le Taj Mahal|Le Fort Rouge|Le Temple d’or|Le palais des Vents|Ce mausolée de marbre blanc fut construit pour Mumtaz Mahal.
Comment s’appelle la danse guerrière des Maoris ?|Le haka|La hula|Le tamouré|La capoeira|Les All Blacks l’exécutent avant leurs matchs de rugby.
Quel art martial brésilien ressemble à une danse ?|La capoeira|Le judo|Le krav-maga|Le muay-thaï|Elle a été développée par des esclaves venus d’Afrique.
De quel archipel vient la hula ?|Hawaï|Les Canaries|Les Philippines|Les Maldives|Les gestes des danseurs racontent une histoire.
Quelle ville est surnommée la Cité des anges ?|Los Angeles|San Francisco|Miami|Las Vegas|Son nom vient de l’espagnol, « les anges ».
Comment appelle-t-on le bain de vapeur finlandais ?|Le sauna|Le hammam|L’onsen|Le jacuzzi|On compte plusieurs millions de saunas pour 5,5 millions de Finlandais.
Quel jour les Américains célèbrent-ils leur fête nationale ?|Le 4 juillet|Le 14 juillet|Le 1er mai|Le 25 novembre|Cette date rappelle la Déclaration d’indépendance de 1776.
Quel fruit sculpte-t-on pour Halloween ?|La citrouille|La pastèque|Le melon|La noix de coco|Les Irlandais sculptaient à l’origine des navets.
Comment appelle-t-on la maison de glace des Inuits ?|L’igloo|Le tipi|La yourte|La case|La neige tassée isole très bien : il y fait bien plus chaud que dehors.
Quelle habitation ronde utilisent les nomades de Mongolie ?|La yourte|Le tipi|Le chalet|L’isba|Sa structure en bois et en feutre se démonte en quelques heures.
Quelle est la monnaie de la Suisse ?|Le franc|L’euro|Le mark|La couronne|C’est le dernier pays d’Europe à utiliser une monnaie appelée franc, avec son voisin le Liechtenstein.
Quelle est la monnaie de la Pologne ?|Le zloty|La couronne|Le forint|Le leu|Son nom signifie « en or ».
Quelle est la monnaie du Mexique ?|Le peso|Le real|Le dollar|Le sol|Le signe $ a d’abord servi pour le peso, avant le dollar.
Quel animal figure sur le drapeau de l’Albanie ?|Un aigle à deux têtes|Un lion|Un dragon|Un cheval|Il est noir sur fond rouge.
Quelle couleur occupe le drapeau du Japon, avec le blanc ?|Le rouge|Le bleu|Le vert|Le jaune|Le disque représente le Soleil : le Japon est le « pays du Soleil levant ».
Comment dit-on « bonjour » en espagnol ?|Buenos días|Bom dia|Guten Tag|Dobry den|On dit « buenas tardes » l’après-midi et « buenas noches » le soir.
Comment dit-on « merci » en allemand ?|Danke|Bitte|Grazie|Tack|« Bitte » veut dire à la fois « s’il vous plaît » et « de rien ».
Que veut dire « ciao » en Italie ?|Bonjour ou au revoir|Merci beaucoup|Bon appétit|S’il vous plaît|Le mot vient d’une expression vénitienne qui voulait dire « je suis votre esclave ».
Quel chapeau à larges bords est typique du Mexique ?|Le sombrero|Le panama|Le béret|Le fez|Son nom vient de « sombra », l’ombre.
De quel pays vient en réalité le chapeau panama ?|L’Équateur|Le Panama|Le Mexique|Cuba|Il a pris ce nom en transitant par le Panama.
Quelle danse à deux vient de Vienne et se danse à trois temps ?|La valse|La salsa|Le rock|La polka|Elle a choqué au début, car les danseurs se tenaient enlacés.
Quelle ville organise un carnaval géant avec des écoles de samba ?|Rio de Janeiro|Nice|Dunkerque|Venise|Les écoles défilent dans un stade spécial, le Sambodrome.
Avec quoi mange-t-on traditionnellement au Japon ?|Des baguettes|Une fourchette|Les pieds|Une louche|On évite de les planter dans le riz : ce geste rappelle les funérailles.
Dans quel pays danse-t-on le tango depuis ses origines ?|L’Argentine|L’Espagne|Le Mexique|Cuba|Il est né à la fin du XIXe siècle sur les rives du Río de la Plata, aussi en Uruguay.
Dans quelle ville se dresse le Christ rédempteur ?|Rio de Janeiro|Lisbonne|Bogota|Buenos Aires|Il veille sur la baie depuis le mont du Corcovado, à environ 700 mètres d’altitude.
Quelle ville italienne se visite en gondole ?|Venise|Florence|Naples|Milan|Elle est bâtie sur plus d’une centaine de petites îles.`,
/* Histoire */
histoire:`Quel roi était surnommé le Roi-Soleil ?|Louis XIV|Louis XVI|François Ier|Henri IV|Il avait choisi le Soleil comme emblème et a dansé le rôle d’Apollon.
Où Napoléon est-il mort ?|À Sainte-Hélène|À l’île d’Elbe|À Waterloo|À Paris|Il est mort en 1821 sur cette île perdue dans l’Atlantique Sud.
Quel pays a offert la statue de la Liberté aux États-Unis ?|La France|Le Royaume-Uni|L’Italie|L’Espagne|Le sculpteur Bartholdi l’a dessinée, et Gustave Eiffel a conçu sa charpente.
Quelle est la couleur du cheval blanc d’Henri IV ?|Blanc|Gris|Noir|Bai|La réponse est dans la question ! C’est une vieille devinette française.
Quel roi de France fut guillotiné en 1793 ?|Louis XVI|Louis XV|Charles X|Louis XVIII|Il fut exécuté le 21 janvier sur l’actuelle place de la Concorde.
Qui fut la dernière reine de la monarchie d’Ancien Régime ?|Marie-Antoinette|Catherine de Médicis|Anne d’Autriche|Marie de Médicis|Née en Autriche, elle fut guillotinée neuf mois après son mari.
Quel navigateur a dirigé la première expédition autour du monde ?|Magellan|Vasco de Gama|Jacques Cartier|James Cook|Tué aux Philippines en 1521, il n’a pas terminé lui-même le voyage.
Quel peuple a bâti le Machu Picchu ?|Les Incas|Les Mayas|Les Aztèques|Les Olmèques|Il fut construit au XVe siècle, sans doute pour l’empereur Pachacutec.
Quelle reine d’Égypte a séduit César et Marc Antoine ?|Cléopâtre|Néfertiti|Hatchepsout|Isis|Elle fut la dernière souveraine de l’Égypte des Ptolémées.
Quel chef gaulois a affronté César à Alésia ?|Vercingétorix|Ambiorix|Brennus|Clovis|Il s’est rendu à César en 52 avant notre ère.
Quel général carthaginois a traversé les Alpes avec des éléphants ?|Hannibal|Spartacus|Scipion|Xerxès|Il est parti d’Espagne en 218 avant notre ère, avec une trentaine d’éléphants.
Quel roi des Francs fut baptisé à Reims ?|Clovis|Charlemagne|Dagobert|Pépin le Bref|L’évêque Remi l’a baptisé autour de l’an 500.
Quel cardinal fut le grand ministre de Louis XIII ?|Richelieu|Dubois|Fleury|Retz|Il a aussi fondé l’Académie française en 1635.
Qui a lancé l’appel du 18 juin 1940 ?|Charles de Gaulle|Jean Moulin|Philippe Pétain|Léon Blum|Il parlait depuis Londres, au micro de la BBC.
Quelle pucelle a libéré Orléans des Anglais ?|Jeanne d’Arc|Jeanne Hachette|Geneviève|Aliénor d’Aquitaine|Elle a levé le siège en mai 1429, à environ 17 ans.
Quel empire a construit le Colisée ?|L’Empire romain|L’Empire ottoman|L’Empire perse|L’Empire byzantin|Les empereurs Vespasien et Titus l’ont fait bâtir au Ier siècle.
Quel président américain a aboli l’esclavage aux États-Unis ?|Abraham Lincoln|George Washington|Thomas Jefferson|Ulysses Grant|Il a soutenu le treizième amendement, ratifié en 1865 peu après sa mort.
Qui fut le premier président des États-Unis ?|George Washington|Abraham Lincoln|Benjamin Franklin|John Adams|Élu en 1789, il a donné son nom à la capitale du pays.
Quel mur a coupé une capitale européenne en deux de 1961 à 1989 ?|Le mur de Berlin|Le mur d’Hadrien|Le mur de Vienne|Le mur de l’Atlantique|Il a été élevé en une nuit, du 12 au 13 août 1961.
Quelle guerre a opposé la France et l’Angleterre à la fin du Moyen Âge ?|La guerre de Cent Ans|La guerre de Trente Ans|La guerre de Sept Ans|La guerre des Deux-Roses|Elle a duré de 1337 à 1453, avec de longues trêves.
Quel château Louis XIV a-t-il transformé en immense palais ?|Versailles|Chambord|Fontainebleau|Chenonceau|Ce n’était au départ qu’un pavillon de chasse de son père, Louis XIII.
Quelle maladie a ravagé l’Europe au milieu du XIVe siècle ?|La peste noire|Le choléra|La variole|La grippe espagnole|Elle a tué entre un tiers et la moitié des Européens.
Quel peuple nordique naviguait sur des drakkars ?|Les Vikings|Les Huns|Les Celtes|Les Wisigoths|« Drakkar » est un mot inventé en France au XIXe siècle : les Vikings ne l’utilisaient pas.
Qui menait les Huns au Ve siècle ?|Attila|Gengis Khan|Alaric|Tamerlan|On le surnommait le « fléau de Dieu ».
Quel conquérant mongol a fondé un immense empire au XIIIe siècle ?|Gengis Khan|Attila|Saladin|Darius|Son vrai nom était Temüjin.
En quelle année a commencé la Révolution française ?|1789|1799|1776|1815|La Bastille est tombée le 14 juillet de cette année-là.
Quelle pierre a permis à Champollion de déchiffrer les hiéroglyphes ?|La pierre de Rosette|La pierre de Bologne|La pierre philosophale|La pierre de Ré|Le même texte y est gravé en trois écritures, dont le grec.
Quel roi d’Angleterre a eu six épouses ?|Henri VIII|Richard Cœur de Lion|Charles Ier|Jacques II|Il a rompu avec le pape, qui refusait d’annuler son premier mariage.
Quelle ville fut ensevelie par le Vésuve en 79 ?|Pompéi|Syracuse|Ostie|Carthage|Les cendres ont conservé rues, fresques et même des pains.
Quel paquebot a coulé après avoir heurté un iceberg en 1912 ?|Le Titanic|Le Lusitania|Le Normandie|Le France|Environ 1 500 personnes ont péri dans l’eau glacée.
Quel explorateur vénitien a raconté son voyage en Chine ?|Marco Polo|Amerigo Vespucci|Jean Cabot|Casanova|Son récit a été dicté à un compagnon de prison, à Gênes.
Quel était le métier de Robespierre avant la Révolution ?|Avocat|Médecin|Boulanger|Imprimeur|Il exerçait à Arras avant d’être élu aux états généraux.
Où fut exilé Napoléon en 1814, avant les Cent-Jours ?|L’île d’Elbe|Sainte-Hélène|La Corse|Malte|Il s’en est échappé au bout de dix mois pour reprendre le pouvoir.
Quelle femme a refusé de céder sa place dans un bus de Montgomery en 1955 ?|Rosa Parks|Angela Davis|Coretta King|Harriet Tubman|Son arrestation a déclenché un an de boycott des bus.
Qui a prononcé le discours « I have a dream » ?|Martin Luther King|Malcolm X|John F. Kennedy|Nelson Mandela|Il l’a prononcé à Washington le 28 août 1963.
Quelle ville fut la capitale de l’Empire byzantin ?|Constantinople|Athènes|Antioche|Alexandrie|C’est aujourd’hui Istanbul.
Quel prisonnier légendaire de Louis XIV avait le visage caché ?|Le Masque de fer|Le comte de Monte-Cristo|Vidocq|Cartouche|Son identité reste discutée. Son masque était sans doute en velours, pas en fer.
Quel hors-la-loi volait les riches dans la forêt de Sherwood ?|Robin des Bois|Zorro|Mandrin|Billy the Kid|Il apparaît dans des ballades anglaises dès le Moyen Âge.
Quelle année marque la fin de la Seconde Guerre mondiale ?|1945|1944|1943|1946|L’Allemagne capitule en mai, le Japon en septembre.
Quel droit les Françaises ont-elles exercé pour la première fois en 1945 ?|Le droit de vote|Le droit au divorce|Le droit de conduire|Le droit de travailler|Il leur avait été accordé par une ordonnance d’avril 1944.
Quel empereur fut sacré à Rome en l’an 800 ?|Charlemagne|Napoléon|Clovis|Charles Quint|Le pape Léon III l’a couronné le jour de Noël.
Quel roi de France a accueilli Léonard de Vinci à Amboise ?|François Ier|Henri IV|Louis XI|Saint Louis|C’est ainsi que « La Joconde » est arrivée en France.
Quel roi a signé l’édit de Nantes ?|Henri IV|Louis XIV|François Ier|Charles IX|Signé en 1598, il accordait une certaine liberté aux protestants.
Qui fut assassiné par Ravaillac en 1610 ?|Henri IV|Henri III|Louis XIII|Richelieu|Son carrosse était bloqué dans un embouteillage, rue de la Ferronnerie à Paris.
Quel pharaon a une tombe découverte presque intacte en 1922 ?|Toutânkhamon|Ramsès II|Khéops|Akhenaton|Howard Carter y a trouvé plus de 5 000 objets.
Quel savant fut condamné par l’Église en 1633 pour ses idées sur la Terre ?|Galilée|Newton|Copernic|Pasteur|Il soutenait qu’elle tourne autour du Soleil.
Quelle ville a été détruite par la première bombe atomique ?|Hiroshima|Tokyo|Nagasaki|Kyoto|C’était le 6 août 1945. Nagasaki fut touchée trois jours plus tard.
Quel président américain fut assassiné à Dallas en 1963 ?|John F. Kennedy|Richard Nixon|Ronald Reagan|Harry Truman|Il avait 46 ans et était président depuis moins de trois ans.
Quel homme est devenu président d’Afrique du Sud après 27 ans de prison ?|Nelson Mandela|Desmond Tutu|Steve Biko|Kofi Annan|Il a reçu le prix Nobel de la paix en 1993, un an avant son élection.
Quel leader indien a mené une marche du sel en 1930 ?|Gandhi|Nehru|Tagore|Bouddha|Il protestait sans violence contre l’impôt britannique sur le sel.
Quelle femme politique a défendu la loi sur l’avortement en France en 1974 ?|Simone Veil|Simone de Beauvoir|Édith Cresson|Louise Michel|Rescapée d’Auschwitz, elle a ensuite présidé le Parlement européen.
Quelle reine a régné 70 ans sur le Royaume-Uni ?|Élisabeth II|Victoria|Élisabeth Ire|Anne|Elle est montée sur le trône en 1952 et est morte en 2022.
Quel navigateur portugais a rejoint l’Inde par la mer en 1498 ?|Vasco de Gama|Magellan|Jacques Cartier|Christophe Colomb|Il a contourné l’Afrique par le cap de Bonne-Espérance.
Quel empereur a été vaincu à Waterloo ?|Napoléon Ier|Napoléon III|Charlemagne|Guillaume II|C’était le 18 juin 1815, dans l’actuelle Belgique.
Quel mur est tombé en novembre 1989 ?|Le mur de Berlin|Le mur d’Hadrien|Le mur des Lamentations|Le mur de l’Atlantique|Il coupait la ville en deux depuis 1961.`,
/* Espace */
espace:`Quelle planète est la plus proche du Soleil ?|Mercure|Vénus|Mars|La Terre|Elle en fait le tour en 88 jours seulement.
Quelle est la plus grande planète du système solaire ?|Jupiter|Saturne|Neptune|Uranus|On pourrait y loger plus de mille planètes comme la Terre.
Combien de temps met la lumière du Soleil pour nous atteindre ?|Environ 8 minutes|Environ 8 secondes|Environ 1 heure|Environ 1 jour|Le Soleil est à environ 150 millions de kilomètres.
Quelle planète est surnommée la planète rouge ?|Mars|Vénus|Jupiter|Mercure|Sa couleur vient de l’oxyde de fer, autrement dit de la rouille.
Quelle planète est célèbre pour ses grands anneaux brillants ?|Saturne|Mars|Vénus|Mercure|Ils sont surtout faits de blocs et de grains de glace.
Combien de planètes compte le système solaire ?|Huit|Neuf|Sept|Dix|Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus et Neptune.
Quel astre a perdu son statut de planète en 2006 ?|Pluton|Cérès|Neptune|Éris|Il est classé depuis comme « planète naine ».
Dans quelle galaxie vivons-nous ?|La Voie lactée|Andromède|Le Triangle|La galaxie du Sombrero|Elle compte au moins cent milliards d’étoiles.
Qui fut le premier humain dans l’espace ?|Youri Gagarine|Neil Armstrong|John Glenn|Alexeï Leonov|Son vol du 12 avril 1961 a duré 108 minutes.
Qui a marché le premier sur la Lune ?|Neil Armstrong|Buzz Aldrin|Michael Collins|Youri Gagarine|Il a posé le pied le 21 juillet 1969, heure de Paris.
Quel animal nommé Laïka est parti dans l’espace en 1957 ?|Une chienne|Une guenon|Une chatte|Une souris|Elle a voyagé dans Spoutnik 2 et n’a pas survécu au vol.
Quelle mission a posé les premiers humains sur la Lune ?|Apollo 11|Apollo 13|Gemini 4|Soyouz 1|Armstrong et Aldrin se sont posés pendant que Collins restait en orbite.
Quelle est la planète la plus chaude du système solaire ?|Vénus|Mercure|Mars|Jupiter|Son épaisse atmosphère piège la chaleur : il y fait environ 460 °C.
Comment s’appelle l’étoile la plus proche de la Terre ?|Le Soleil|Proxima du Centaure|Sirius|L’étoile polaire|La suivante, Proxima du Centaure, est à plus de quatre années-lumière.
Combien de temps met la Terre pour faire le tour du Soleil ?|Environ 365 jours|Environ 30 jours|Environ 24 heures|Environ 100 jours|Plus précisément 365 jours et presque 6 heures, d’où les années bissextiles.
Qu’est-ce qui provoque surtout les marées ?|L’attraction de la Lune|Le vent|La rotation des pôles|Les courants chauds|Le Soleil joue aussi un rôle, environ deux fois plus faible.
Comment appelle-t-on une étoile filante arrivée jusqu’au sol ?|Une météorite|Une comète|Un astéroïde|Un satellite|Dans le ciel, la traînée lumineuse s’appelle un météore.
Quelle comète célèbre revient environ tous les 76 ans ?|Halley|Hale-Bopp|Tchouri|Encke|Son dernier passage date de 1986, et elle reviendra en 2061.
Quel télescope spatial a été lancé en 1990 ?|Hubble|James-Webb|Kepler|Spitzer|Des astronautes ont dû corriger son miroir, un peu flou au départ.
Quel phénomène colore le ciel polaire de vert ?|L’aurore boréale|L’arc-en-ciel|La foudre|Le mirage|Des particules venues du Soleil y excitent l’oxygène de l’air.
Que se passe-t-il pendant une éclipse solaire ?|La Lune passe devant le Soleil|La Terre passe devant le Soleil|Le Soleil s’éteint un instant|Vénus cache la Lune|Elle paraît aussi grande que le Soleil parce qu’elle est bien plus proche.
Quel Français a passé six mois dans l’ISS en 2016 et 2017 ?|Thomas Pesquet|Jean-Loup Chrétien|Patrick Baudry|Philippe Perrin|Il y est retourné en 2021 pour la mission Alpha.
Comment s’appelle le robot de la NASA posé sur Mars en 2012 ?|Curiosity|Philae|Rosetta|Cassini|Ce robot de la taille d’une voiture explore le cratère Gale.
Quelle constellation contient l’étoile polaire ?|La Petite Ourse|Orion|Cassiopée|Le Cygne|Elle indique presque exactement le nord.
Quelle est la planète la plus éloignée du Soleil ?|Neptune|Uranus|Saturne|Jupiter|Elle met environ 165 ans à faire le tour du Soleil.
Quelle grande tache Jupiter porte-t-elle depuis des siècles ?|Une tempête rouge|Un océan noir|Un cratère blanc|Une forêt verte|Cette tempête est plus large que la Terre.
De quoi le Soleil est-il surtout composé ?|D’hydrogène|De lave|D’oxygène|De fer|Il le transforme en hélium, ce qui produit sa lumière et sa chaleur.
Quel astre tourne autour de la Terre ?|La Lune|Le Soleil|Mars|Vénus|Elle s’éloigne de nous d’environ 4 centimètres par an.
Comment appelle-t-on la phase où la Lune est invisible ?|La nouvelle lune|La pleine lune|Le premier quartier|La lune rousse|Sa face éclairée est alors tournée vers le Soleil, à l’opposé de nous.
D’où décollent les fusées Ariane ?|Kourou|Toulouse|Cap Canaveral|Baïkonour|Près de l’équateur, la rotation de la Terre donne un élan aux fusées.
Quel savant italien a observé les lunes de Jupiter en 1610 ?|Galilée|Copernic|Léonard de Vinci|Volta|Il en a vu quatre : Io, Europe, Ganymède et Callisto.
Quelle unité mesure les distances entre les étoiles ?|L’année-lumière|Le nœud|Le mille marin|Le mégamètre|C’est la distance que parcourt la lumière en un an, près de 9 500 milliards de kilomètres.
Qui a placé le Soleil au centre du système au XVIe siècle ?|Copernic|Ptolémée|Newton|Aristote|Son livre est paru en 1543, l’année de sa mort.
Comment s’appellent les deux lunes de Mars ?|Phobos et Déimos|Io et Europe|Titan et Rhéa|Castor et Pollux|Leurs noms signifient « peur » et « terreur » en grec.
Quel trou a une gravité si forte que la lumière n’en sort pas ?|Le trou noir|Le trou de ver|Le trou d’ozone|Le trou blanc|La première image de l’un d’eux a été publiée en 2019.
Autour de quelle planète tourne Titan ?|Saturne|Jupiter|Neptune|Mars|C’est la seule lune connue à avoir une atmosphère épaisse.
Quelle est la plus petite planète du système solaire ?|Mercure|Mars|Vénus|La Terre|Elle est à peine plus grande que notre Lune.
Quelle planète tourne presque couchée sur le côté ?|Uranus|Jupiter|Mars|Mercure|Un choc géant l’aurait renversée il y a très longtemps.
Quelle planète est la troisième en partant du Soleil ?|La Terre|Vénus|Mars|Jupiter|Elle est à une distance qui permet à l’eau de rester liquide.
Qui fut la première femme dans l’espace ?|Valentina Terechkova|Sally Ride|Claudie Haigneré|Svetlana Savitskaïa|Elle a fait 48 fois le tour de la Terre en juin 1963.
Qui fut la première Française dans l’espace ?|Claudie Haigneré|Valentina Terechkova|Marie Curie|Sophie Adenot|Elle a volé vers la station russe Mir en 1996.
Quel volcan de Mars est le plus haut du système solaire ?|Olympus Mons|L’Etna|Le Mauna Kea|Le Vésuve|Il est plus de deux fois plus haut que l’Everest.
Quelle lune de Jupiter est la plus grande du système solaire ?|Ganymède|Io|Titan|Triton|Elle est même plus grande que la planète Mercure.
Quel télescope spatial géant a été lancé à Noël 2021 ?|James-Webb|Hubble|Kepler|Gaia|Une fusée Ariane 5 l’a emporté depuis la Guyane.
Quelle sonde lancée en 1977 a quitté la zone d’influence du Soleil ?|Voyager 1|Cassini|Rosetta|Philae|Elle emporte un disque d’or avec des sons de la Terre.
Quel petit robot s’est posé sur une comète en 2014 ?|Philae|Curiosity|Hubble|Spoutnik|La sonde européenne Rosetta l’a largué après dix ans de voyage.
Comment appelle-t-on un groupe d’étoiles qui forme un dessin dans le ciel ?|Une constellation|Une comète|Une nébuleuse|Une orbite|On en compte 88 officielles. Leurs étoiles sont souvent très loin les unes des autres.
Que voit-on sur la Lune quand on parle de ses « mers » ?|Des plaines de lave|De l’eau|De la glace|Des nuages|Les premiers astronomes les prenaient pour de vraies mers.`,
/* Arts */
arts:`Qui a peint « La Nuit étoilée » ?|Vincent van Gogh|Claude Monet|Paul Cézanne|Salvador Dalí|Il l’a peinte en 1889, alors qu’il était soigné à Saint-Rémy-de-Provence.
Qui a peint « Guernica » ?|Pablo Picasso|Joan Miró|Henri Matisse|Francisco de Goya|Le tableau dénonce le bombardement de cette ville basque en 1937.
Dans quelle ville se trouve la Sagrada Família ?|Barcelone|Madrid|Séville|Valence|Le chantier de cette basilique a commencé en 1882.
Dans quelle ville se trouve le Colisée ?|Rome|Athènes|Naples|Vérone|Il pouvait accueillir au moins 50 000 spectateurs.
Quelle ville accueille un grand festival de théâtre en juillet ?|Avignon|Lyon|Arles|Nîmes|Jean Vilar l’a créé en 1947.
Qui a peint « La Joconde » ?|Léonard de Vinci|Raphaël|Michel-Ange|Botticelli|Le tableau mesure à peine 77 centimètres sur 53.
Qui a peint « La Naissance de Vénus » ?|Botticelli|Titien|Léonard de Vinci|Le Caravage|Il est exposé à la galerie des Offices, à Florence.
Qui a peint le plafond de la chapelle Sixtine ?|Michel-Ange|Raphaël|Giotto|Donatello|Il y a travaillé environ quatre ans, de 1508 à 1512.
Qui a peint une célèbre série de nymphéas à Giverny ?|Claude Monet|Edgar Degas|Auguste Renoir|Camille Pissarro|Il avait lui-même fait creuser le bassin dans son jardin.
Qui a peint « Le Cri » ?|Edvard Munch|Gustav Klimt|Egon Schiele|Paul Klee|Il existe plusieurs versions de cette œuvre, dont deux ont été volées puis retrouvées.
Qui a peint « Le Baiser » couvert de feuilles d’or ?|Gustav Klimt|Alfons Mucha|Edvard Munch|Marc Chagall|Son père était orfèvre.
Qui a sculpté « Le Penseur » ?|Auguste Rodin|Camille Claudel|Michel-Ange|Alberto Giacometti|Il devait à l’origine représenter le poète Dante.
Qui a peint « La Jeune Fille à la perle » ?|Johannes Vermeer|Rembrandt|Rubens|Jan van Eyck|On ne sait toujours pas qui était le modèle.
Quel peintre surréaliste a peint des montres molles ?|Salvador Dalí|René Magritte|Joan Miró|Max Ernst|Le tableau s’appelle « Persistance de la mémoire » et date de 1931.
Quel artiste belge a écrit « Ceci n’est pas une pipe » ?|René Magritte|Hergé|Paul Delvaux|James Ensor|Car l’image d’une pipe n’est pas une pipe : on ne peut pas la fumer.
Quel artiste a peint des boîtes de soupe Campbell ?|Andy Warhol|Roy Lichtenstein|Keith Haring|Jackson Pollock|Il en a peint 32 en 1962, une par parfum.
Quel artiste de rue a vu son œuvre se déchirer aux enchères en 2018 ?|Banksy|Invader|JR|Shepard Fairey|Un broyeur était caché dans le cadre de « La Petite Fille au ballon ».
Quel musée parisien occupe une ancienne gare ?|Le musée d’Orsay|Le Louvre|Le Centre Pompidou|Le musée Rodin|Elle avait été construite pour l’Exposition universelle de 1900.
Dans quel musée est exposée la « Vénus de Milo » ?|Le Louvre|Le British Museum|Le Prado|Les Offices|Elle a été découverte sur l’île grecque de Milo en 1820.
Qui a conçu la pyramide du Louvre ?|Ieoh Ming Pei|Jean Nouvel|Renzo Piano|Le Corbusier|Très critiquée au départ, elle a été inaugurée en 1989.
Quel architecte a dessiné la Sagrada Família ?|Antoni Gaudí|Gustave Eiffel|Frank Gehry|Oscar Niemeyer|Il y a consacré plus de quarante ans de sa vie.
Quel peintre s’est coupé un morceau d’oreille ?|Vincent van Gogh|Paul Gauguin|Paul Cézanne|Toulouse-Lautrec|C’était à Arles, en décembre 1888, après une dispute avec Gauguin.
Quel peintre est parti vivre à Tahiti ?|Paul Gauguin|Henri Matisse|Georges Seurat|Édouard Manet|Il s’y est installé en 1891 et est mort aux îles Marquises.
Quelle artiste mexicaine est connue pour ses autoportraits ?|Frida Kahlo|Tamara de Lempicka|Georgia O’Keeffe|Berthe Morisot|Elle a commencé à peindre après un grave accident de bus.
Quel mouvement Claude Monet a-t-il contribué à lancer ?|L’impressionnisme|Le cubisme|Le surréalisme|Le pop art|Le nom vient de son tableau « Impression, soleil levant ».
Quel mouvement Picasso et Braque ont-ils créé ?|Le cubisme|Le fauvisme|Le dadaïsme|Le futurisme|Ils montraient un objet sous plusieurs angles à la fois.
Quelles couleurs mélange-t-on pour obtenir du vert ?|Le bleu et le jaune|Le bleu et le rouge|Le rouge et le jaune|Le violet et le jaune|Plus il y a de jaune, plus le vert est clair.
Quelles sont les couleurs primaires en peinture ?|Bleu, rouge, jaune|Vert, orange, violet|Noir, blanc, gris|Rouge, vert, blanc|En imprimerie, on utilise plutôt le cyan, le magenta et le jaune.
Comment appelle-t-on l’art japonais du papier plié ?|L’origami|L’ikebana|Le kabuki|Le haïku|« Ori » veut dire plier, et « kami » papier.
Comment appelle-t-on l’art de la belle écriture ?|La calligraphie|La typographie|La sténographie|La graphologie|Le mot vient du grec « kallos », la beauté.
Quel photographe a pris « Le Baiser de l’hôtel de ville » ?|Robert Doisneau|Henri Cartier-Bresson|Willy Ronis|Brassaï|La photo de 1950 était posée par deux comédiens.
Quel couturier a imaginé la petite robe noire et le parfum N° 5 ?|Coco Chanel|Christian Dior|Yves Saint Laurent|Hubert de Givenchy|Le parfum a été lancé en 1921.
Quel ballet de Tchaïkovski oppose un jouet au roi des souris ?|Casse-Noisette|Pétrouchka|Coppélia|Giselle|Il est joué dans le monde entier au moment de Noël.
Comment appelle-t-on une peinture faite sur un enduit frais ?|Une fresque|Une aquarelle|Une gouache|Une estampe|Les couleurs pénètrent dans l’enduit avant qu’il ne sèche.
Qui a peint « La Liberté guidant le peuple » ?|Eugène Delacroix|Théodore Géricault|Jacques-Louis David|Ingres|Le tableau évoque les journées de juillet 1830, pas la Révolution de 1789.
Qui a peint « Le Radeau de la Méduse » ?|Théodore Géricault|Eugène Delacroix|Gustave Courbet|Nicolas Poussin|Il s’inspire d’un vrai naufrage survenu en 1816.
Qui a gravé « La Grande Vague de Kanagawa » ?|Hokusai|Hiroshige|Murakami|Utamaro|On aperçoit le mont Fuji, tout petit, derrière la vague.
Quel peintre a collectionné les danseuses en tutu sur ses toiles ?|Edgar Degas|Paul Signac|Alfred Sisley|Eugène Boudin|Il a aussi sculpté une danseuse vêtue d’un vrai tutu.
Quelle technique consiste à peindre par petits points ?|Le pointillisme|Le lavis|Le pochoir|Le glacis|Georges Seurat en est le maître. L’œil mélange les couleurs de loin.
Quel matériau travaille un souffleur de Murano ?|Le verre|Le marbre|Le bronze|Le bois|Les verriers y ont été regroupés en 1291 par crainte des incendies à Venise.
Quel monument de Paris Gustave Eiffel a-t-il construit ?|La tour Eiffel|L’Arc de triomphe|Le Sacré-Cœur|Le Panthéon|Elle devait marquer l’Exposition universelle de 1889.
Qui a peint « Les Tournesols » dans un vase ?|Vincent van Gogh|Claude Monet|Henri Matisse|Paul Cézanne|Il voulait en décorer la chambre de Gauguin, à Arles.
Qui a peint « Le Déjeuner sur l’herbe » ?|Édouard Manet|Claude Monet|Gustave Courbet|Edgar Degas|Une femme nue à côté d’hommes habillés a fait scandale en 1863.
Qui a peint « La Ronde de nuit » ?|Rembrandt|Vermeer|Rubens|Van Dyck|La scène se passait de jour : c’est le vernis qui avait noirci.
Qui a sculpté le « David » de marbre, à Florence ?|Michel-Ange|Rodin|Donatello|Le Bernin|Il mesure plus de cinq mètres et a été taillé dans un bloc abandonné.
Qui a peint « Les Demoiselles d’Avignon » ?|Pablo Picasso|Henri Matisse|Salvador Dalí|Joan Miró|Il s’agit d’une rue de Barcelone, pas de la ville française.
Quel artiste a emballé l’Arc de triomphe en 2021 ?|Christo|Banksy|Jeff Koons|Daniel Buren|Le projet a été réalisé après sa mort, selon ses plans.
Qui a installé des colonnes rayées au Palais-Royal ?|Daniel Buren|César|Jean Tinguely|Yves Klein|Elles sont 260, de hauteurs différentes.
Quel peintre a donné son nom à un bleu très intense ?|Yves Klein|Joan Miró|Pierre Soulages|Vassily Kandinsky|Il s’appelle IKB, pour « International Klein Blue ».
Quel peintre français n’utilisait presque que du noir ?|Pierre Soulages|Yves Klein|Henri Matisse|Marc Chagall|Il jouait avec la lumière sur la matière et parlait d’« outrenoir ».
Quelle ville abrite le musée du Prado ?|Madrid|Barcelone|Séville|Lisbonne|On peut y voir « Les Ménines » de Velázquez.
Quelle artiste a créé une araignée géante appelée « Maman » ?|Louise Bourgeois|Niki de Saint Phalle|Camille Claudel|Frida Kahlo|Elle rendait hommage à sa mère, qui réparait des tapisseries.
Qui a sculpté les « Nanas » rondes et colorées ?|Niki de Saint Phalle|Louise Bourgeois|Camille Claudel|Sonia Delaunay|Elle a aussi décoré la fontaine Stravinsky à Paris, avec Jean Tinguely.`,
/* Musique */
musique:`Combien de cordes possède un violon ?|Quatre|Cinq|Six|Trois|Sol, ré, la et mi, de la plus grave à la plus aiguë.
Quel instrument Frédéric Chopin pratiquait-il ?|Le piano|Le violon|La flûte|Le violoncelle|Né en Pologne, il a vécu près de la moitié de sa vie en France.
Quel compositeur a écrit « Les Quatre Saisons » ?|Vivaldi|Mozart|Bach|Beethoven|Ce sont quatre concertos pour violon, un par saison.
Quel groupe a chanté « Hey Jude » ?|The Beatles|The Rolling Stones|Queen|ABBA|Paul McCartney l’a écrite pour consoler Julian, le fils de John Lennon.
De quel pays vient le groupe ABBA ?|La Suède|La Norvège|Le Danemark|Les Pays-Bas|Le nom reprend les initiales des quatre membres.
Combien de cordes a une guitare classique ?|Six|Quatre|Cinq|Huit|Mi, la, ré, sol, si, mi, de la plus grave à la plus aiguë.
Combien de touches noires y a-t-il dans une octave de piano ?|Cinq|Sept|Quatre|Six|Elles sont groupées par deux et par trois, entre sept touches blanches.
Quel compositeur devenu sourd a écrit la « Neuvième Symphonie » avec l’« Ode à la joie » ?|Beethoven|Mozart|Brahms|Schubert|À la première, en 1824, on a dû le retourner pour qu’il voie les applaudissements.
Qui a composé « La Flûte enchantée » ?|Mozart|Verdi|Haydn|Rossini|Il l’a créée à Vienne en 1791, deux mois avant sa mort.
Qui a composé le « Boléro » ?|Maurice Ravel|Claude Debussy|Erik Satie|Hector Berlioz|Le tambour y répète le même rythme du début à la fin.
Qui a composé l’opéra « Carmen » ?|Georges Bizet|Giuseppe Verdi|Jules Massenet|Charles Gounod|Mal accueilli en 1875, c’est devenu l’un des opéras les plus joués du monde.
Qui a composé « Le Lac des cygnes » ?|Tchaïkovski|Stravinsky|Prokofiev|Rachmaninov|La première, à Moscou en 1877, n’avait pas eu de succès.
Quel chanteur était surnommé le King ?|Elvis Presley|Michael Jackson|Chuck Berry|Johnny Cash|Sa maison de Memphis, Graceland, se visite encore.
Quel chanteur était surnommé le roi de la pop ?|Michael Jackson|Prince|Elvis Presley|Stevie Wonder|« Thriller » reste l’un des albums les plus vendus de l’histoire.
Qui chantait « La Vie en rose » ?|Édith Piaf|Barbara|Dalida|Juliette Gréco|Elle en a aussi écrit les paroles.
Qui chantait « Ne me quitte pas » ?|Jacques Brel|Georges Brassens|Léo Ferré|Charles Trenet|Il l’a enregistrée pour la première fois en 1959.
Quel était le groupe de Freddie Mercury ?|Queen|Genesis|Pink Floyd|The Who|Son vrai nom était Farrokh Bulsara, né à Zanzibar.
De quel pays venait Bob Marley ?|La Jamaïque|Cuba|Haïti|Trinité-et-Tobago|Il est né dans le village de Nine Mile.
Quel duo français portait des casques de robots ?|Daft Punk|Justice|Air|Cassius|Thomas Bangalter et Guy-Manuel de Homem-Christo se sont séparés en 2021.
De quel pays vient la chanteuse Björk ?|L’Islande|La Suède|La Finlande|Le Danemark|Elle a enregistré son premier disque à onze ans.
De quel pays vient le groupe U2 ?|L’Irlande|L’Écosse|L’Australie|Les États-Unis|Le groupe s’est formé à Dublin en 1976.
De quel pays vient le groupe AC/DC ?|L’Australie|Le Royaume-Uni|Les États-Unis|Le Canada|Les frères Young, ses fondateurs, étaient nés en Écosse.
De quel pays vient la K-pop ?|La Corée du Sud|Le Japon|La Chine|La Thaïlande|Le K vient de « Korea ».
Quel chanteur belge a interprété « Papaoutai » ?|Stromae|Damso|Roméo Elvis|Arno|Son nom de scène est « maestro » en verlan.
Quel instrument Louis Armstrong jouait-il ?|La trompette|Le saxophone|La clarinette|La contrebasse|On le surnommait « Satchmo ».
Quel instrument a des pédales, des cordes et se joue assis entre les bras ?|La harpe|La mandoline|Le luth|La viole|Une harpe de concert a 47 cordes et sept pédales.
À quelle famille appartient le saxophone ?|Les bois|Les cuivres|Les cordes|Les percussions|Il est en métal, mais le son vient d’une anche en bois.
Quelle voix d’homme est la plus grave ?|La basse|Le baryton|Le ténor|Le contre-ténor|Au-dessus viennent le baryton, puis le ténor.
Quelle voix de femme est la plus aiguë ?|La soprano|L’alto|La mezzo-soprano|La contralto|La célèbre Reine de la nuit de Mozart est un rôle de soprano.
Combien de lignes compte une portée musicale ?|Cinq|Quatre|Six|Sept|On peut ajouter de petites lignes supplémentaires au-dessus et au-dessous.
Quelle note suit le « fa » dans la gamme ?|Sol|La|Mi|Si|Do, ré, mi, fa, sol, la, si.
Quel instrument est typique de l’Écosse ?|La cornemuse|L’accordéon|Le banjo|Le bandonéon|L’air est stocké dans une poche, ce qui donne un son continu.
Quel instrument indien Ravi Shankar a-t-il fait connaître ?|Le sitar|Le tabla|Le koto|L’oud|Il en a donné des leçons à George Harrison, des Beatles.
Quel festival américain a marqué l’été 1969 ?|Woodstock|Coachella|Lollapalooza|Burning Man|Environ 400 000 personnes y ont assisté.
Quel chanteur est l’auteur de « La Bohème » ?|Charles Aznavour|Yves Montand|Gilbert Bécaud|Serge Reggiani|Il l’a créée en 1965, avec des paroles de Jacques Plante.
Quel pays a remporté l’Eurovision 1974 avec « Waterloo » ?|La Suède|Le Royaume-Uni|La France|Israël|C’est la chanson d’ABBA.
Quel groupe anglais a sorti l’album « The Dark Side of the Moon » ?|Pink Floyd|Led Zeppelin|The Beatles|The Clash|Sa pochette montre un rayon de lumière qui traverse un prisme.
Quel rocker français chantait « Allumer le feu » ?|Johnny Hallyday|Eddy Mitchell|Jacques Dutronc|Alain Bashung|Il l’a chantée pour ses concerts au Stade de France en 1998.
Quelle chanteuse québécoise a interprété « My Heart Will Go On » ?|Céline Dion|Lara Fabian|Isabelle Boulay|Garou|C’est la chanson du film « Titanic ».
Quel mot italien indique de jouer doucement ?|Piano|Forte|Presto|Allegro|L’instrument s’appelait « pianoforte », car il jouait doux et fort.
Que fait un chef d’orchestre avec son bras droit, le plus souvent ?|Il bat la mesure|Il tourne les pages|Il accorde le violon|Il joue du triangle|Sa main gauche indique plutôt les nuances et l’expression.
Combien de cordes a une basse électrique classique ?|Quatre|Six|Huit|Trois|Mi, la, ré et sol, comme la contrebasse.
Qui chantait « Non, je ne regrette rien » ?|Édith Piaf|Barbara|Dalida|Juliette Gréco|Charles Dumont a composé la musique, et elle l’a créée en 1960.
Quel groupe a chanté « Bohemian Rhapsody » ?|Queen|Genesis|The Who|Pink Floyd|La chanson dure presque six minutes et n’a pas de refrain.
Quel groupe a chanté « Smells Like Teen Spirit » ?|Nirvana|Oasis|Metallica|Radiohead|Teen Spirit était à l’origine une marque de déodorant.
Quelle chanteuse a été surnommée la « Queen of Pop » ?|Madonna|Beyoncé|Rihanna|Cher|Elle s’appelle vraiment Madonna Louise Ciccone.
Qui a composé « Clair de lune », pour piano ?|Claude Debussy|Maurice Ravel|Erik Satie|Gabriel Fauré|Le titre vient d’un poème de Verlaine.
Qui a composé les « Gymnopédies » ?|Erik Satie|Claude Debussy|Frédéric Chopin|Franz Liszt|Il possédait, dit-on, une douzaine de costumes de velours identiques.
Quel est le métier d’un luthier ?|Il fabrique des violons|Il accorde des pianos|Il écrit des paroles|Il dirige un chœur|Le plus célèbre est Antonio Stradivari, dit Stradivarius.
Quel instrument à percussion a des lames de bois ?|Le xylophone|Le triangle|Les cymbales|Le tambourin|« Xylon » signifie bois en grec.
Que veut dire « a cappella » ?|Sans instruments|Très vite|À deux voix|Très fort|En italien, cela veut dire « à la manière de la chapelle ».
Qui a chanté « Tous les garçons et les filles » ?|Françoise Hardy|Sylvie Vartan|France Gall|Sheila|Elle l’a écrite et sortie à 18 ans, en 1962.
Quelle chanteuse a gagné l’Eurovision pour le Luxembourg en 1965 ?|France Gall|Françoise Hardy|Dalida|Nana Mouskouri|C’était avec « Poupée de cire, poupée de son », de Serge Gainsbourg.
De quel instrument joue un « batteur » ?|La batterie|La basse|Le clavier|La guitare|Il utilise les deux mains et les deux pieds, souvent sur des rythmes différents.
Quel instrument possède des touches noires et blanches et des tuyaux ?|L’orgue|Le piano|Le clavecin|Le xylophone|C’est l’air soufflé dans ses tuyaux qui le fait sonner.
Quel groupe de Liverpool a chanté « Yesterday » ?|Les Beatles|Les Rolling Stones|Queen|Pink Floyd|Paul McCartney dit que la mélodie lui est venue en rêve.`,
/* Livres */
livres:`Qui a écrit « Les Misérables » ?|Victor Hugo|Émile Zola|Alexandre Dumas|Gustave Flaubert|Il l’a publié en 1862, pendant son exil à Guernesey.
Qui a écrit « Le Petit Prince » ?|Antoine de Saint-Exupéry|Jules Verne|Marcel Pagnol|Jacques Prévert|Il l’a écrit aux États-Unis, où il est paru en 1943.
Dans quelle maison de Poudlard est Harry Potter ?|Gryffondor|Serpentard|Serdaigle|Poufsouffle|Le Choixpeau avait pourtant hésité avec Serpentard.
Qui a écrit « Le Comte de Monte-Cristo » ?|Alexandre Dumas|Victor Hugo|Honoré de Balzac|Théophile Gautier|Le roman est paru en feuilleton dans un journal, à partir de 1844.
Qui a écrit « Vingt mille lieues sous les mers » ?|Jules Verne|H. G. Wells|Robert Louis Stevenson|Pierre Loti|Le sous-marin du capitaine Nemo s’appelle le Nautilus.
Qui a écrit « Germinal » ?|Émile Zola|Guy de Maupassant|Stendhal|Victor Hugo|Pour l’écrire, il est descendu dans une mine à Anzin.
Qui a écrit « Madame Bovary » ?|Gustave Flaubert|Honoré de Balzac|George Sand|Marcel Proust|L’auteur fut jugé pour ce roman en 1857, puis acquitté.
Qui a écrit « Les Fleurs du mal » ?|Charles Baudelaire|Arthur Rimbaud|Paul Verlaine|Alfred de Musset|Six poèmes du recueil ont été interdits en 1857.
Qui a écrit « L’Étranger » ?|Albert Camus|Jean-Paul Sartre|Boris Vian|André Gide|Il a reçu le prix Nobel de littérature en 1957.
Qui a écrit « Le Malade imaginaire » ?|Molière|Racine|Corneille|Marivaux|Il est mort quelques heures après la quatrième représentation.
Qui a écrit « Le Cid » ?|Corneille|Racine|Molière|Beaumarchais|La pièce de 1637 a déclenché une grande querelle littéraire.
Qui a écrit « Le Corbeau et le Renard » en vers français ?|Jean de La Fontaine|Charles Perrault|Jean Racine|Pierre de Ronsard|Il s’est inspiré d’Ésope, un conteur grec de l’Antiquité.
Qui a écrit « Hamlet » ?|William Shakespeare|Oscar Wilde|Christopher Marlowe|Charles Dickens|C’est la pièce de « Être ou ne pas être ».
Qui a écrit « 1984 » ?|George Orwell|Aldous Huxley|Ray Bradbury|Philip K. Dick|Le roman a popularisé l’expression « Big Brother ».
Qui a écrit « Le Seigneur des anneaux » ?|J. R. R. Tolkien|C. S. Lewis|George R. R. Martin|Terry Pratchett|Il était professeur à Oxford et inventait des langues.
Qui a créé Sherlock Holmes ?|Arthur Conan Doyle|Agatha Christie|Edgar Allan Poe|Maurice Leblanc|Il était médecin, et s’est inspiré d’un de ses professeurs.
Qui a créé Arsène Lupin ?|Maurice Leblanc|Gaston Leroux|Georges Simenon|Eugène Sue|Le gentleman cambrioleur est apparu en 1905.
Qui a créé le commissaire Maigret ?|Georges Simenon|Fred Vargas|San-Antonio|Maurice Leblanc|Il lui a consacré 75 romans.
Quel est le prénom du détective Poirot ?|Hercule|Achille|Hector|Auguste|Agatha Christie a créé ce détective belge en 1920.
Qui a écrit « Frankenstein » ?|Mary Shelley|Bram Stoker|Jane Austen|Emily Brontë|Elle a imaginé l’histoire à 18 ans, lors d’un été pluvieux près de Genève.
Qui a écrit « Dracula » ?|Bram Stoker|Mary Shelley|Edgar Allan Poe|Stephen King|Cet Irlandais n’a jamais visité la Transylvanie.
Qui a écrit « Orgueil et Préjugés » ?|Jane Austen|Charlotte Brontë|Virginia Woolf|Agatha Christie|Le roman est paru en 1813 sans son nom.
Qui a écrit « Don Quichotte » ?|Cervantès|Lope de Vega|García Lorca|Borges|La première partie est parue en 1605.
Qui a écrit « Cent ans de solitude » ?|Gabriel García Márquez|Pablo Neruda|Paulo Coelho|Isabel Allende|Cet auteur colombien a reçu le prix Nobel en 1982.
Qui a écrit « Le Vieil Homme et la mer » ?|Ernest Hemingway|John Steinbeck|Herman Melville|Jack London|Le livre lui a valu le prix Pulitzer en 1953.
Quelle baleine poursuit le capitaine Achab ?|Moby Dick|Willy|Monstro|Bruce|Herman Melville a publié ce roman en 1851.
Qui a écrit « Guerre et Paix » ?|Léon Tolstoï|Fiodor Dostoïevski|Anton Tchekhov|Alexandre Pouchkine|Son récit suit la Russie face à Napoléon.
Qui dit au Petit Prince qu’on ne voit bien qu’avec le cœur ?|Le renard|La rose|Le serpent|L’allumeur de réverbères|Il ajoute : « L’essentiel est invisible pour les yeux. »
Comment s’appelle le voisin de cellule qui instruit Edmond Dantès ?|L’abbé Faria|Le père Goriot|L’abbé Mouret|Caderousse|Il lui révèle aussi où se trouve le trésor.
Combien sont les mousquetaires du roman de Dumas, d’Artagnan compris ?|Quatre|Trois|Cinq|Sept|Athos, Porthos, Aramis et d’Artagnan.
Quel personnage des « Misérables » vole un pain ?|Jean Valjean|Javert|Marius|Thénardier|Ce vol et ses évasions lui valent dix-neuf ans de bagne.
Quel conte met en scène une pantoufle de verre ?|Cendrillon|Peau d’âne|Blanche-Neige|Raiponce|La pantoufle de verre apparaît dans la version de Charles Perrault, en 1697.
Qui a écrit « La Petite Sirène » ?|Hans Christian Andersen|Les frères Grimm|Charles Perrault|Lewis Carroll|Dans son conte de 1837, la fin est bien plus triste que chez Disney.
Qui a écrit « Alice au pays des merveilles » ?|Lewis Carroll|James Barrie|Roald Dahl|Rudyard Kipling|Son vrai nom était Charles Dodgson, et il était mathématicien.
Qui a écrit « Le Livre de la jungle » ?|Rudyard Kipling|Jack London|Daniel Defoe|Mark Twain|Né en Inde, il y a situé les aventures de Mowgli.
Qui a écrit « Charlie et la Chocolaterie » ?|Roald Dahl|J. K. Rowling|Enid Blyton|Michael Ende|Enfant, il goûtait des chocolats pour la marque Cadbury.
Quel prix littéraire français est remis chaque automne chez Drouant ?|Le Goncourt|Le Nobel|Le César|Le Booker|Le gagnant ne reçoit que dix euros, mais ses ventes s’envolent.
Que cherche Harry Potter au quai neuf trois quarts ?|Le train pour Poudlard|La banque des sorciers|Une baguette|La carte du Maraudeur|On y accède en traversant un mur à la gare de King’s Cross.
Dans quel roman les pompiers brûlent-ils les livres ?|Fahrenheit 451|1984|Dune|Le Meilleur des mondes|Ce titre désigne la température à laquelle le papier brûlerait.
Comment appelle-t-on un poème japonais de dix-sept syllabes ?|Un haïku|Un sonnet|Une ode|Une ballade|Ses syllabes sont réparties en 5, 7 et 5.
Combien de vers compte un sonnet ?|Quatorze|Douze|Dix|Seize|Deux strophes de quatre vers, puis deux de trois.
Qui a écrit « Notre-Dame de Paris » ?|Victor Hugo|Émile Zola|Alexandre Dumas|Honoré de Balzac|On y rencontre Quasimodo et Esmeralda.
Qui a écrit « Bel-Ami » ?|Guy de Maupassant|Gustave Flaubert|Émile Zola|Stendhal|Il a aussi écrit plus de 300 nouvelles, dont « Le Horla ».
Qui a écrit « Le Rouge et le Noir » ?|Stendhal|Balzac|Flaubert|Chateaubriand|Son vrai nom était Henri Beyle.
Qui a écrit « Candide » ?|Voltaire|Rousseau|Diderot|Montesquieu|Le conte finit par « il faut cultiver notre jardin ».
Qui a écrit « À la recherche du temps perdu » ?|Marcel Proust|André Gide|Albert Camus|Colette|Le goût d’une madeleine y réveille des souvenirs d’enfance.
Qui a écrit « Antigone » en 1944 ?|Jean Anouilh|Jean Giraudoux|Jean-Paul Sartre|Eugène Ionesco|Il a repris une tragédie grecque de Sophocle.
Qui a écrit « Le Petit Nicolas » ?|René Goscinny|Marcel Pagnol|Jacques Prévert|Roald Dahl|Sempé en a fait les dessins.
Qui a écrit « La Gloire de mon père » ?|Marcel Pagnol|Jean Giono|Marcel Proust|Alphonse Daudet|Il y raconte ses vacances d’enfant dans les collines de Provence.
Qui a écrit « Le Meilleur des mondes » ?|Aldous Huxley|George Orwell|Ray Bradbury|H. G. Wells|Huxley a été le professeur de français d’Orwell au collège.
Qui a écrit « La Métamorphose », où un homme se réveille en insecte ?|Franz Kafka|Thomas Mann|Stefan Zweig|Hermann Hesse|Le héros s’appelle Gregor Samsa.
Quelle autrice a créé la série « Harry Potter » ?|J. K. Rowling|Suzanne Collins|Enid Blyton|Stephenie Meyer|Plusieurs éditeurs avaient d’abord refusé son manuscrit.
Quelle héroïne se bat dans « Hunger Games » ?|Katniss Everdeen|Hermione Granger|Bella Swan|Arya Stark|Elle prend la place de sa petite sœur aux jeux.
Comment appelle-t-on le résumé au dos d’un livre ?|La quatrième de couverture|La préface|L’épilogue|La jaquette|On compte les faces de la couverture : devant, ses deux intérieurs et le dos.
Quel conte raconte l’histoire de trois maisons de paille, de bois et de briques ?|Les Trois Petits Cochons|Boucle d’or|Hansel et Gretel|Le Chat botté|Seule la maison de briques résiste au souffle du loup.
Qui a imaginé le capitaine Nemo et son « Nautilus » ?|Jules Verne|H. G. Wells|Hergé|Robert Louis Stevenson|On le rencontre dans « Vingt mille lieues sous les mers ».`,
/* Animaux */
animaux:`Quel animal est le plus rapide sur terre ?|Le guépard|Le lion|L’antilope|L’autruche|Il ne tient sa vitesse maximale que quelques centaines de mètres.
Combien de cœurs possède une pieuvre ?|Trois|Un|Deux|Huit|Deux envoient le sang aux branchies, et le troisième au reste du corps.
Quel animal est un cétacé ?|Le dauphin|Le requin|Le phoque|Le lamantin|C’est un mammifère : il respire à la surface et allaite ses petits.
Comment appelle-t-on le petit du sanglier ?|Le marcassin|Le faon|Le levraut|Le goret|Son pelage rayé le cache dans les sous-bois.
Comment appelle-t-on la femelle du cerf ?|La biche|La chevrette|La laie|La hase|Elle ne porte pas de bois, et son petit s’appelle le faon.
Quel oiseau pond les plus gros œufs ?|L’autruche|L’aigle|L’émeu|Le cygne|Un seul équivaut à une vingtaine d’œufs de poule.
De quoi se nourrit surtout le panda géant ?|De bambou|De feuilles d’eucalyptus|De fourmis|De poisson|Il peut en manger plus de dix kilos par jour.
Quel est le plus grand animal du monde ?|La baleine bleue|L’éléphant d’Afrique|Le requin-baleine|Le cachalot|Elle peut peser environ 150 tonnes, plus qu’aucun dinosaure connu.
Quel mammifère sait vraiment voler ?|La chauve-souris|L’écureuil volant|Le lémurien|Le galago|Les autres planent. Elle, elle bat des ailes, faites de peau tendue entre ses doigts.
Quel mammifère pond des œufs ?|L’ornithorynque|Le pangolin|Le tatou|Le hérisson|Les échidnés sont les seuls autres mammifères à pondre.
Combien de pattes a une araignée ?|Huit|Six|Dix|Douze|C’est ce qui la distingue des insectes.
Combien de pattes a un insecte ?|Six|Huit|Quatre|Dix|Leur corps se divise aussi en trois : tête, thorax et abdomen.
Comment appelle-t-on le petit de la jument ?|Le poulain|Le veau|L’ânon|Le chevreau|Si c’est une femelle, on l’appelle une pouliche.
Comment appelle-t-on le petit de l’oie ?|L’oison|Le caneton|Le dindonneau|L’aiglon|Le mâle de l’oie s’appelle le jars.
Comment appelle-t-on la femelle du sanglier ?|La laie|La truie|La biche|La hase|Elle élève ses marcassins en groupe avec d’autres femelles.
Comment appelle-t-on la femelle du lièvre ?|La hase|La lapine|La laie|La renarde|Son petit s’appelle le levraut.
Quel cri pousse la chouette ?|Elle hulule|Elle croasse|Elle cancane|Elle glapit|On dit aussi qu’elle chuinte, selon l’espèce.
Quel cri pousse le corbeau ?|Il croasse|Il coasse|Il jacasse|Il roucoule|À ne pas confondre avec la grenouille, qui coasse.
Quel cri pousse l’éléphant ?|Il barrit|Il brame|Il blatère|Il meugle|Le mot vient du latin « barrire ».
Quel animal brame ?|Le cerf|Le bœuf|L’âne|Le loup|On l’entend à l’automne, pendant la saison des amours.
Quel animal change de couleur et bouge ses yeux séparément ?|Le caméléon|Le gecko|L’iguane|La salamandre|Il change de couleur surtout pour communiquer, pas pour se cacher.
Quel oiseau vole à reculons ?|Le colibri|L’hirondelle|Le martinet|Le faucon|Il bat des ailes des dizaines de fois par seconde.
Quel est l’oiseau le plus rapide en piqué ?|Le faucon pèlerin|L’aigle royal|Le martinet|L’albatros|Il peut dépasser 300 km/h quand il plonge sur sa proie.
Quel animal a le plus long cou ?|La girafe|L’autruche|Le lama|Le chameau|Il peut mesurer environ deux mètres.
Combien de bosses a un dromadaire ?|Une|Deux|Trois|Aucune|Le chameau de Bactriane en a deux.
Où vivent les kangourous à l’état sauvage ?|En Australie|En Afrique du Sud|En Argentine|En Inde|Le pays compte plus de kangourous que d’habitants, selon les années.
Quel animal construit des barrages ?|Le castor|La loutre|Le ragondin|Le raton laveur|Il inonde la zone pour protéger l’entrée de sa hutte.
Quel poisson porte les petits dans la poche du mâle ?|L’hippocampe|Le poisson-clown|La raie|Le saumon|C’est donc le père qui « accouche » des petits.
Quel poisson remonte les rivières pour pondre là où il est né ?|Le saumon|Le thon|La sole|La sardine|Il retrouve sa rivière en partie grâce à son odorat.
Où les manchots empereurs couvent-ils leurs œufs ?|Sur leurs pattes|Dans un terrier|Dans l’eau|Dans un arbre|Un repli de peau garde l’œuf au chaud, loin de la glace.
Qui couve l’œuf chez le manchot empereur ?|Le mâle|La femelle|Les deux ensemble|Personne|Il jeûne pendant environ deux mois au cœur de l’hiver antarctique.
Quel animal est un marsupial ?|Le koala|Le paresseux|Le panda roux|Le lémurien|Son petit grandit dans une poche pendant environ six mois.
Que produit le ver à soie ?|Un cocon|Du miel|De la cire|De la nacre|Un seul fil de soie peut mesurer plusieurs centaines de mètres.
Comment appelle-t-on la maison des abeilles élevées ?|La ruche|Le guêpier|La fourmilière|Le clapier|L’apiculteur en récolte le miel.
Quel reptile perd sa queue pour s’échapper ?|Le lézard|La vipère|La tortue|Le crocodile|Elle repousse, mais souvent plus courte.
Quel est le plus grand félin sauvage ?|Le tigre|Le lion|Le jaguar|La panthère|Un tigre de Sibérie mâle peut dépasser 200 kilos.
Quel animal est l’emblème du WWF ?|Le panda|Le tigre|L’ours polaire|La baleine|Le dessin est inspiré de Chi-Chi, un panda du zoo de Londres.
Que mange surtout un koala ?|De l’eucalyptus|Du bambou|Des insectes|Des racines|Ces feuilles sont toxiques pour beaucoup d’autres animaux.
Quel animal rit, dit-on, dans la savane ?|La hyène|Le chacal|Le babouin|Le phacochère|Ce « rire » de la hyène tachetée signale souvent du stress.
Quel animal est réputé le plus lent des mammifères ?|Le paresseux|Le tatou|Le blaireau|Le porc-épic|Il descend de son arbre environ une fois par semaine pour ses besoins.
Comment s’appelle un groupe de loups ?|Une meute|Un troupeau|Un essaim|Une harde|C’est le plus souvent une famille : un couple et ses petits.
Comment s’appelle un groupe d’abeilles en vol ?|Un essaim|Une meute|Un banc|Une nuée|Les abeilles suivent leur reine pour fonder une nouvelle colonie.
Quelle race de chien a une langue bleue ?|Le chow-chow|Le dalmatien|Le husky|Le carlin|Les chiots naissent avec la langue rose, qui fonce ensuite.
De quelle couleur est la peau de l’ours polaire sous ses poils ?|Noire|Blanche|Rose|Grise|Ses poils sont en fait transparents et creux.
Quel grand singe roux vit à Bornéo et à Sumatra ?|L’orang-outan|Le gorille|Le chimpanzé|Le gibbon|Son nom signifie « homme de la forêt » en malais.
Comment appelle-t-on le petit de la chèvre ?|Le chevreau|L’agneau|Le veau|Le faon|On l’appelle aussi cabri.
Comment appelle-t-on le petit du lapin ?|Le lapereau|Le levraut|Le lionceau|Le raton|Il naît sans poils et aveugle, contrairement au petit lièvre.
Comment appelle-t-on la femelle du cheval ?|La jument|La biche|La brebis|L’ânesse|Elle porte son petit pendant environ onze mois.
Comment appelle-t-on la femelle du singe ?|La guenon|La laie|La hase|La louve|Les espèces de singes se comptent par centaines.
Quel cri pousse le cochon ?|Il grogne|Il brait|Il bêle|Il glousse|On dit aussi qu’il grouine.
Quel cri pousse l’âne ?|Il brait|Il hennit|Il bêle|Il mugit|On peut l’entendre à plusieurs kilomètres.
Quel animal dort la tête en bas ?|La chauve-souris|Le paresseux|Le hibou|Le koala|Ses tendons bloquent ses griffes, sans aucun effort.
Quel est le plus grand poisson du monde ?|Le requin-baleine|Le grand requin blanc|Le thon rouge|La baleine bleue|Il peut dépasser 12 mètres et se nourrit de plancton.
Quel animal a des empreintes digitales presque comme les nôtres ?|Le koala|Le chat|L’ours|Le lapin|Même au microscope, elles sont difficiles à distinguer.
Quelle est la plus grande chauve-souris, surnommée renard volant ?|La roussette|La pipistrelle|Le vampire|La noctule|Certaines ont des ailes d’un mètre et demi et mangent des fruits.
Quel animal roule sa boule de bouse ?|Le bousier|La cigale|Le scorpion|La mante religieuse|Certains se repèrent la nuit grâce à la Voie lactée.
Quel oiseau accuse-t-on, à tort, de voler les objets brillants ?|La pie|Le merle|La mésange|Le pigeon|Des tests montrent qu’elle a plutôt peur des objets inconnus.
Quel animal peut survivre à des froids et des chaleurs extrêmes, malgré sa taille minuscule ?|Le tardigrade|La puce|Le moustique|L’acarien|On en a même envoyé dans l’espace, et certains ont survécu.
Quelle méduse est réputée capable de redevenir jeune ?|Turritopsis|La physalie|La méduse lune|La cuboméduse|Blessée ou affamée, elle peut revenir au stade de polype.`,
/* Sciences */
sciences:`Quel est le symbole chimique de l’or ?|Au|Or|Ag|Go|Du latin « aurum », qui a aussi donné « aurifère ».
Quel gaz les plantes absorbent-elles pour la photosynthèse ?|Le dioxyde de carbone|L’oxygène|L’azote|L’hélium|Elles rejettent en échange de l’oxygène.
Qui a découvert la pénicilline ?|Alexander Fleming|Louis Pasteur|Marie Curie|Robert Koch|En 1928, il a remarqué qu’une moisissure tuait ses bactéries.
Qui a formulé la théorie de la relativité ?|Albert Einstein|Isaac Newton|Niels Bohr|Galilée|Sa formule la plus célèbre est E = mc².
Combien de faces possède un cube ?|Six|Quatre|Huit|Douze|Il a aussi huit sommets et douze arêtes.
Que mesure un sismographe ?|Les tremblements de terre|Le vent|La pression|La pluie|Il trace les vibrations du sol sur un graphique.
Que mesure un anémomètre ?|La vitesse du vent|L’humidité|L’altitude|La température|Le modèle courant a de petites coupelles qui tournent.
Quel est le point d’ébullition de l’eau au niveau de la mer ?|100 °C|90 °C|80 °C|120 °C|En altitude, elle bout plus tôt : environ 70 °C au sommet de l’Everest.
Quelle est la formule chimique de l’eau ?|H2O|CO2|O2|NaCl|Deux atomes d’hydrogène pour un d’oxygène.
Quel est le symbole chimique du fer ?|Fe|Fr|F|Ir|Du latin « ferrum ».
Quel est le symbole chimique de l’argent ?|Ag|Ar|Au|At|Du latin « argentum », qui a aussi donné son nom à l’Argentine.
Quel est le nom chimique du sel de table ?|Chlorure de sodium|Bicarbonate de soude|Sulfate de cuivre|Nitrate de potassium|Sa formule est NaCl.
Quel gaz est le plus abondant dans l’air ?|L’azote|L’oxygène|Le dioxyde de carbone|L’argon|Il représente environ 78 % de l’air, contre 21 % pour l’oxygène.
Quel gaz fait flotter les ballons de fête ?|L’hélium|Le néon|L’oxygène|Le méthane|Il est plus léger que l’air et ne brûle pas, contrairement à l’hydrogène.
Quel métal est liquide à température ambiante ?|Le mercure|L’étain|Le plomb|Le zinc|Il a longtemps servi dans les thermomètres.
Avec quel métal fabrique-t-on surtout les canettes ?|L’aluminium|Le cuivre|Le plomb|L’or|Il se recycle à l’infini, ou presque.
Quelle est l’unité de la force ?|Le newton|Le watt|Le volt|Le pascal|Elle porte le nom d’Isaac Newton.
Quelle est l’unité de la puissance électrique ?|Le watt|L’ampère|L’ohm|Le lumen|James Watt a perfectionné la machine à vapeur.
Quelle est l’unité de fréquence ?|Le hertz|Le joule|Le tesla|Le décibel|Un hertz correspond à un battement par seconde.
Que mesure un baromètre ?|La pression de l’air|Le vent|La pluie|La lumière|Quand elle baisse vite, le mauvais temps arrive souvent.
Que mesure-t-on en décibels ?|L’intensité du son|La lumière|La vitesse|La chaleur|Dix décibels de plus correspondent à une intensité dix fois plus forte.
Quel est l’angle d’un angle droit ?|90 degrés|45 degrés|180 degrés|60 degrés|C’est un quart de tour complet.
Combien vaut la somme des angles d’un triangle ?|180 degrés|360 degrés|90 degrés|270 degrés|C’est vrai pour tous les triangles dessinés à plat.
Combien de côtés a un hexagone ?|Six|Cinq|Huit|Sept|Les alvéoles des abeilles ont cette forme.
Combien de côtés a un dodécagone ?|Douze|Dix|Vingt|Deux|« Dodéca » signifie douze en grec.
Quelle est la racine carrée de 144 ?|12|14|11|16|Car 12 fois 12 font 144.
Combien font 7 fois 8 ?|56|54|48|64|L’astuce : 5, 6, 7, 8, car 56 = 7 × 8.
Quel nombre vaut environ 3,14 ?|Pi|Le nombre d’or|Phi|Epsilon|C’est le rapport entre le tour d’un cercle et son diamètre.
Que donne un nombre multiplié par zéro ?|Zéro|Le même nombre|Un|L’infini|C’est vrai même pour un nombre énorme.
Quel est le plus petit nombre premier ?|2|1|3|0|C’est aussi le seul nombre premier pair.
Quel nombre s’écrit L en chiffres romains ?|50|100|500|5|Suivent C pour 100, D pour 500 et M pour 1 000.
Quel nombre s’écrit D en chiffres romains ?|500|50|1000|100|C’est la moitié de M, qui vaut 1 000.
Quelle savante a reçu deux prix Nobel, en physique et en chimie ?|Marie Curie|Irène Joliot-Curie|Rosalind Franklin|Lise Meitner|Elle les a reçus en 1903 et en 1911.
Quel savant aurait crié « Eurêka » dans son bain ?|Archimède|Pythagore|Euclide|Thalès|Il aurait compris pourquoi les corps flottent en voyant l’eau monter.
Quel savant est lié à la chute d’une pomme ?|Isaac Newton|Galilée|Albert Einstein|Blaise Pascal|Rien ne dit qu’elle lui soit tombée sur la tête.
Qui a proposé la théorie de l’évolution par la sélection naturelle ?|Charles Darwin|Gregor Mendel|Louis Pasteur|Carl von Linné|Il l’a publiée en 1859, après son voyage sur le Beagle.
Qui a mis au point le vaccin contre la rage ?|Louis Pasteur|Alexander Fleming|Edward Jenner|Robert Koch|Il l’a testé en 1885 sur le jeune Joseph Meister.
Quel savant a classé les éléments chimiques en tableau ?|Mendeleïev|Lavoisier|Dalton|Bohr|En 1869, il y a laissé des cases vides pour des éléments encore inconnus.
Quel est l’état de l’eau à −10 °C, normalement ?|Solide|Liquide|Gazeux|Plasma|Elle gèle à 0 °C, à pression normale.
Comment appelle-t-on le passage de l’état solide à l’état liquide ?|La fusion|La condensation|La sublimation|L’évaporation|Le passage inverse s’appelle la solidification.
Quelle pierre précieuse est verte ?|L’émeraude|Le rubis|Le saphir|L’améthyste|Elle doit sa couleur à des traces de chrome ou de vanadium.
Quelle pierre précieuse est rouge ?|Le rubis|L’opale|La topaze|Le jade|Il est fait du même minéral que le saphir, le corindon.
Quel est le minéral naturel le plus dur ?|Le diamant|Le quartz|Le granite|Le marbre|Il atteint 10, le maximum, sur l’échelle de Mohs.
Quelle roche volcanique flotte sur l’eau ?|La pierre ponce|Le basalte|L’obsidienne|Le granite|Elle est pleine de bulles de gaz.
Quelle échelle classe les séismes ?|L’échelle de Richter|L’échelle de Beaufort|L’échelle de Scoville|L’échelle de Mohs|Les spécialistes utilisent aujourd’hui surtout la magnitude de moment.
Que mesure l’échelle de Scoville ?|Le piquant du piment|La dureté des roches|Le vent|Le sucre|Un poivron est à zéro, un habanero dépasse 100 000.
Quel est le symbole chimique de l’oxygène ?|O|Ox|Og|Y|Il se trouve en général par deux dans l’air, d’où O2.
Quel est le symbole chimique du potassium ?|K|P|Po|Pt|Il vient de « kalium », son nom latin.
Quel est l’élément le plus léger ?|L’hydrogène|L’hélium|L’oxygène|Le carbone|C’est aussi le plus répandu dans l’univers.
Que mesure un hygromètre ?|L’humidité de l’air|La pluie tombée|La température|L’altitude|Les premiers utilisaient un cheveu, qui s’allonge quand l’air est humide.
Que mesure un pluviomètre ?|La pluie tombée|Le vent|La neige au sol|L’humidité|Un millimètre correspond à un litre d’eau par mètre carré.
Quelle force nous maintient au sol ?|La gravité|Le magnétisme|La friction|L’électricité|Elle est six fois plus faible sur la Lune.
Combien de côtés a un octogone ?|Huit|Six|Sept|Dix|« Octo » signifie huit, comme les bras de l’octopus, la pieuvre.
Comment s’appelle le plus long côté d’un triangle rectangle ?|L’hypoténuse|La médiane|La hauteur|La diagonale|Le théorème de Pythagore permet de calculer sa longueur.
Combien font 9 fois 9 ?|81|72|90|99|Dans la table de 9, les chiffres du résultat font toujours 9 : 8 + 1.
Combien font 15 % de 200 ?|30|15|20|45|10 % font 20, et 5 % font 10.
Quel nombre s’écrit XC en chiffres romains ?|90|110|60|40|Le X placé avant le C se retire : cent moins dix.
Quel gaz donne ses bulles aux sodas ?|Le dioxyde de carbone|L’oxygène|L’azote|L’hélium|Il est dissous sous pression et s’échappe à l’ouverture.
De quoi est fait un crayon à papier au milieu ?|De graphite|De plomb|De charbon de bois|De fer|On parle encore de mine de plomb, mais il n’y en a pas.
Quel scientifique a donné son nom à un chat à la fois mort et vivant ?|Schrödinger|Einstein|Heisenberg|Bohr|C’était une expérience de pensée, aucun chat n’a été mis en danger.
Quel instrument mesure la pression de l’air ?|Le baromètre|Le thermomètre|L’anémomètre|L’hygromètre|Quand elle chute, le mauvais temps arrive souvent.`,
/* Corps humain */
corps:`Quel os est le plus long du corps humain ?|Le fémur|Le tibia|L’humérus|La colonne|Il représente environ un quart de notre taille.
Combien de dents de lait a un enfant ?|20|16|24|32|Elles tombent à partir de six ans environ.
Quel est l’organe le plus étendu du corps humain ?|La peau|Le foie|Les poumons|L’intestin|Elle mesure près de deux mètres carrés chez l’adulte.
Quel organe pompe le sang ?|Le cœur|Le foie|Le poumon|La rate|Il bat environ 100 000 fois par jour.
Quel organe filtre le sang et fabrique l’urine ?|Le rein|L’estomac|Le pancréas|La vessie|Nous en avons deux, mais on peut vivre avec un seul.
Quel est le plus petit os du corps humain ?|L’étrier, dans l’oreille|La rotule|Le coccyx|L’os du petit doigt|Il mesure environ 3 millimètres.
Où se trouve la rotule ?|Au genou|Au coude|À l’épaule|À la cheville|Ce petit os mobile protège l’articulation.
Où se trouve le tympan ?|Dans l’oreille|Dans l’œil|Dans la gorge|Dans le nez|Cette fine membrane vibre au rythme des sons.
Où se trouve la clavicule ?|Près de l’épaule|Dans le pied|Dans le bassin|Au poignet|Elle relie le sternum à l’omoplate.
Quelle partie colorée de l’œil entoure la pupille ?|L’iris|La rétine|La cornée|Le cristallin|Il se resserre ou s’ouvre selon la lumière.
Quelle vitamine le soleil aide-t-il à fabriquer ?|La vitamine D|La vitamine C|La vitamine A|La vitamine K|Elle aide à fixer le calcium sur les os.
Quelle vitamine trouve-t-on surtout dans les agrumes ?|La vitamine C|La vitamine D|La vitamine B12|La vitamine K|Le kiwi et le poivron en contiennent encore plus que l’orange.
Quel manque causait le scorbut chez les marins ?|La vitamine C|Le fer|Le sel|Le calcium|La marine britannique leur a donné des citrons.
Combien de côtes a normalement un être humain ?|24|12|20|30|Douze paires, chez les hommes comme chez les femmes.
Quel muscle permet surtout de respirer ?|Le diaphragme|Le biceps|Le deltoïde|Le quadriceps|Quand il se contracte par surprise, on a le hoquet.
Où se trouve le biceps ?|Dans le bras|Dans la cuisse|Dans le dos|Dans le mollet|Il sert à plier le coude.
Où se trouvent les quadriceps ?|Dans la cuisse|Dans le bras|Dans le ventre|Dans le cou|Leur nom vient de leurs quatre parties.
Combien de temps dure en moyenne une grossesse ?|Neuf mois|Sept mois|Onze mois|Six mois|L’enfant pèse en moyenne un peu plus de 3 kilos à la naissance.
Quel sens utilise-t-on avec les papilles ?|Le goût|L’odorat|Le toucher|L’ouïe|On en distingue cinq : sucré, salé, acide, amer et umami.
Quelle est la température normale du corps, environ ?|37 °C|35 °C|39 °C|33 °C|Elle varie un peu selon l’heure et les personnes.
Quelles cellules transportent l’oxygène dans le sang ?|Les globules rouges|Les globules blancs|Les plaquettes|Les neurones|Leur couleur vient de l’hémoglobine, qui contient du fer.
Quelles cellules transmettent les messages nerveux ?|Les neurones|Les plaquettes|Les globules rouges|Les cellules grasses|Notre cerveau en compte environ 86 milliards.
Quel groupe sanguin est dit donneur universel ?|O négatif|AB positif|A positif|B négatif|Ses globules rouges peuvent être donnés à presque tout le monde.
Quelle hormone fait baisser le sucre dans le sang ?|L’insuline|L’adrénaline|La mélatonine|La cortisone|Elle est fabriquée par le pancréas.
Quelle hormone aide à s’endormir ?|La mélatonine|L’adrénaline|L’insuline|La dopamine|Le cerveau en produit quand la lumière baisse.
Que soigne un cardiologue ?|Le cœur|La peau|Les os|Les yeux|« Kardia » signifie cœur en grec.
Que soigne un dermatologue ?|La peau|Les dents|Le cœur|Les reins|« Derma » signifie peau en grec.
Que soigne un ophtalmologue ?|Les yeux|Les oreilles|Les pieds|Les poumons|« Ophtalmos » signifie œil en grec.
Que soigne un podologue ?|Les pieds|Les enfants|Les mains|Les poumons|« Podos » signifie pied en grec, comme dans « podium ».
Que soigne un pédiatre ?|Les enfants|Les pieds|Les animaux|Les nerfs|« Paidos » signifie enfant en grec.
Quelle maladie d’enfance donne des boutons qui grattent ?|La varicelle|L’otite|L’angine|La bronchite|Le même virus peut revenir plus tard sous forme de zona.
Quel est le nom savant du mal de tête ?|La céphalée|La myalgie|L’otite|La gastralgie|« Képhalê » signifie tête en grec.
Que n’arrive pas à faire un insomniaque ?|Dormir|Manger|Marcher|Entendre|« Somnus » signifie sommeil en latin.
Combien de paires de chromosomes a un être humain ?|23|46|12|32|Soit 46 au total, une moitié de chaque parent.
Où se trouvent les cordes vocales ?|Dans le larynx|Dans les poumons|Sur la langue|Dans le nez|Elles vibrent au passage de l’air quand on parle.
Quel os protège le cerveau ?|Le crâne|Le sternum|L’omoplate|Le bassin|Il est formé de plusieurs os soudés entre eux.
Que lave-t-on dans un pédiluve ?|Les pieds|Les mains|Les cheveux|Le dos|On en trouve à l’entrée des piscines.
Combien de doigts et d’orteils a en général un être humain ?|Vingt|Dix|Quinze|Vingt-quatre|Ils contiennent 56 os au total.
Quel est le plus gros muscle du corps ?|Le grand fessier|Le biceps|Le mollet|Le trapèze|Il nous aide à tenir debout et à monter les escaliers.
Combien de poumons a en général un être humain ?|Deux|Un|Trois|Quatre|Le gauche est un peu plus petit pour laisser de la place au cœur.
Quel organe fabrique la bile ?|Le foie|L’estomac|Le rein|La rate|La vésicule biliaire la met en réserve.
Quel organe produit l’insuline ?|Le pancréas|Le foie|La thyroïde|La vessie|Il se cache derrière l’estomac.
Où se trouve le tibia ?|Dans la jambe|Dans le bras|Dans le dos|Dans la main|La fibule, autrefois appelée péroné, se trouve juste à côté.
Où se trouve l’humérus ?|Dans le bras|Dans la jambe|Dans le cou|Dans le pied|Il relie l’épaule au coude.
Où se trouve l’omoplate ?|Dans le haut du dos|Au genou|Au poignet|À la hanche|Son nom moderne est la scapula.
Que soigne un dentiste ?|Les dents|Les oreilles|Les os|Le ventre|L’émail des dents est la matière la plus dure du corps.
Que soigne un ORL ?|Le nez, la gorge et les oreilles|Le cœur|Les os|Les reins|Le sigle est court pour oto-rhino-laryngologiste.
Avec quel organe sent-on les odeurs ?|Le nez|La langue|La peau|L’oreille|Une grande partie du goût des aliments vient en fait de lui.
Quelle substance donne leur couleur à la peau et aux cheveux ?|La mélanine|La kératine|L’hémoglobine|Le collagène|Elle protège aussi la peau des rayons du soleil.
De quoi sont faits surtout les ongles et les cheveux ?|De kératine|De calcium|De cartilage|De graisse|C’est aussi la matière des sabots, des plumes et des cornes de rhinocéros.
Combien de dents compte une dentition adulte complète ?|32|28|30|36|Ce nombre comprend les quatre dents de sagesse, que tout le monde n’a pas.`,
/* Cuisine */
cuisine:`De quel pays vient la feta ?|La Grèce|L’Italie|La Bulgarie|Chypre|Elle est faite de lait de brebis, parfois mêlé de lait de chèvre, et se conserve en saumure.
Quel est l’ingrédient principal du guacamole ?|L’avocat|Le concombre|Le petit pois|Le poivron vert|Son nom vient d’un mot aztèque qui signifie « sauce d’avocat ».
Avec quoi fait-on le houmous ?|Des pois chiches|Des lentilles|Des fèves|Des haricots blancs|On les mixe avec du sésame, du citron et de l’ail.
Quelle épice est la plus chère du monde ?|Le safran|La vanille|La cardamome|Le curcuma|Il faut environ 150 000 fleurs, cueillies à la main, pour un kilo.
Quel fruit donne les pruneaux ?|La prune|Le raisin|La figue|La datte|Les plus célèbres, ceux d’Agen, viennent de la prune d’Ente.
Quelle pâte entoure les éclairs ?|La pâte à choux|La pâte feuilletée|La pâte sablée|La pâte à brioche|C’est aussi celle des chouquettes, des profiteroles et des religieuses.
Avec quoi fait-on traditionnellement le saké ?|Du riz|Du blé|Des pommes de terre|De l’orge|Le riz fermente un peu comme l’orge de la bière.
Quel légume donne sa couleur au bortsch ?|La betterave|La tomate|La carotte|Le chou rouge|Cette soupe est particulièrement célèbre en Ukraine.
Quel est l’ingrédient principal de la ratatouille, avec la courgette et la tomate ?|L’aubergine|La pomme de terre|Le poireau|Le navet|Le plat vient de Nice.
Quelle ville est célèbre pour la bouillabaisse ?|Marseille|Bordeaux|Lyon|Brest|Les pêcheurs y mettaient les poissons qu’ils n’avaient pas vendus.
De quelle région vient la quiche au lard ?|La Lorraine|La Bretagne|Le Pays basque|L’Auvergne|Son nom vient sans doute de l’allemand « Kuchen », le gâteau.
De quelle région vient le kouign-amann ?|La Bretagne|L’Alsace|La Provence|La Corse|En breton, « kouign » veut dire gâteau et « amann » beurre.
De quelle région vient la choucroute garnie ?|L’Alsace|La Normandie|La Savoie|Le Limousin|Le chou est coupé finement puis fermenté dans le sel.
Quel haricot entre dans le cassoulet ?|Le haricot blanc|Le haricot vert|Le haricot rouge|Le soja|Castelnaudary, Carcassonne et Toulouse se disputent la vraie recette.
Quel fromage met-on dans une vraie tartiflette ?|Le reblochon|Le camembert|Le roquefort|Le chèvre|Le plat a été popularisé dans les années 1980 pour faire vendre ce fromage.
Avec quel lait fait-on le roquefort ?|De brebis|De vache|De chèvre|De bufflonne|Il est affiné dans les caves naturelles de Roquefort-sur-Soulzon, en Aveyron.
Avec quel lait fait-on la vraie mozzarella de Campanie ?|De bufflonne|De brebis|De chèvre|De jument|Celle au lait de vache s’appelle « fior di latte » en Italie.
De quel pays vient le gouda ?|Les Pays-Bas|La Suisse|Le Danemark|L’Allemagne|Il porte le nom d’une ville hollandaise où il était vendu.
De quel pays vient la paella ?|L’Espagne|Le Portugal|L’Italie|Le Mexique|Elle est née dans la région de Valence, et son nom désigne la poêle.
Quel pays est célèbre pour son ceviche, du poisson mariné au citron vert ?|Le Pérou|Le Japon|La Grèce|Le Maroc|L’acidité du citron « cuit » le poisson sans feu.
De quel pays vient la poutine, frites et fromage en grains ?|Le Canada|La Belgique|La Russie|L’Irlande|Elle est née au Québec dans les années 1950, arrosée de sauce brune.
De quel pays viennent les sushis ?|Le Japon|La Chine|La Corée|Le Vietnam|À l’origine, le riz servait surtout à conserver le poisson.
De quel pays vient la soupe phở ?|Le Vietnam|Le Japon|La Thaïlande|L’Indonésie|Le bouillon mijote de longues heures avec des épices et des os.
De quel pays vient le kimchi ?|La Corée|La Chine|L’Inde|Le Népal|C’est le plus souvent du chou fermenté et pimenté.
De quel pays vient la moussaka la plus célèbre ?|La Grèce|L’Espagne|La Hongrie|La Pologne|Sa couche de béchamel date seulement du début du XXe siècle.
Quel plat hongrois est un ragoût au paprika ?|Le goulasch|Le bortsch|Le strudel|Le chili|Son nom vient de « gulyás », le gardien de troupeau.
Quelle herbe domine dans le pesto à la génoise ?|Le basilic|Le persil|La menthe|La coriandre|Avec du parmesan, de l’ail, des pignons et de l’huile d’olive.
Quelle herbe domine dans le taboulé libanais ?|Le persil|Le thym|L’aneth|Le romarin|Au Liban, le boulgour n’y est qu’un petit ajout.
Quel alcool parfume un mojito ?|Le rhum|La vodka|Le gin|La tequila|Ce cocktail est né à Cuba.
De quelle plante vient la tequila ?|L’agave|La canne à sucre|Le maïs|Le riz|Elle est distillée surtout autour de la ville de Tequila, au Mexique.
De quoi est faite la polenta ?|De maïs|De blé|De riz|De pois chiches|Avant l’arrivée du maïs d’Amérique, on la faisait avec d’autres céréales.
Avec quoi fait-on le tofu ?|Du soja|Du riz|Du lait|Du blé|On fait cailler le lait de soja, un peu comme un fromage.
Avec quelle graine fait-on le tahini ?|Le sésame|Le tournesol|Le lin|Le pavot|C’est un ingrédient clé du houmous.
Quel dessert italien mélange café, mascarpone et biscuits ?|Le tiramisu|La panna cotta|Le panettone|Le cannolo|Son nom signifie à peu près « remonte-moi ».
Quel dessert doit son nom à deux sœurs qui auraient raté une tarte ?|La tarte Tatin|La pavlova|Le paris-brest|La crêpe Suzette|Les sœurs Tatin tenaient un hôtel à Lamotte-Beuvron, en Sologne.
Quel gâteau en forme de roue rend hommage à une course cycliste ?|Le paris-brest|Le saint-honoré|L’opéra|Le baba|Un pâtissier de Maisons-Laffitte l’aurait créé en 1910.
Quelle spécialité bordelaise est un petit gâteau caramélisé et cannelé ?|Le canelé|La madeleine|Le calisson|Le macaron|Sa croûte brune cache un cœur tendre au rhum et à la vanille.
Quelle ville est célèbre pour ses calissons ?|Aix-en-Provence|Montélimar|Dijon|Cambrai|On y trouve des amandes, du melon confit et un glaçage blanc.
Quelle ville est célèbre pour son nougat ?|Montélimar|Aix-en-Provence|Vichy|Nancy|Il contient des amandes, du miel et des pistaches.
Quelle ville est célèbre pour sa moutarde ?|Dijon|Reims|Troyes|Tours|On la prépare avec des graines de moutarde broyées dans un liquide acide.
Quelle ville est célèbre pour ses bêtises, des bonbons à la menthe ?|Cambrai|Lille|Amiens|Arras|Selon la légende, elles seraient nées d’une erreur d’apprenti confiseur.
Quelle sauce mélange jaune d’œuf, huile et moutarde ?|La mayonnaise|La béchamel|La hollandaise|La vinaigrette|Le jaune d’œuf permet à l’huile et au reste de rester mélangés.
Quelle sauce se fait avec du beurre, de la farine et du lait ?|La béchamel|La béarnaise|La mayonnaise|L’aïoli|Elle porte le nom de Louis de Béchameil, maître d’hôtel de Louis XIV.
Que contient surtout l’aïoli ?|De l’ail|De l’oignon|Du piment|Du citron|Le mot vient du provençal : « ai », l’ail, et « òli », l’huile.
Que veut dire « al dente » pour des pâtes ?|Encore fermes|Très salées|Sans sauce|Trop cuites|Littéralement, « à la dent ».
Quel fruit sec est un raisin ?|Le raisin de Corinthe|Le pruneau|L’abricot sec|La canneberge|Il porte le nom de la ville grecque de Corinthe.
Avec quel fruit fait-on le cidre ?|La pomme|La poire|Le raisin|La cerise|Il est surtout produit en Bretagne et en Normandie.
De quel pays viennent les tapas ?|L’Espagne|Le Portugal|L’Italie|La Grèce|« Tapa » veut dire couvercle : on en aurait posé sur les verres.
De quel pays vient le parmesan ?|L’Italie|La Suisse|La France|L’Espagne|Il est affiné au moins douze mois, autour de Parme et de Reggio d’Émilie.
De quel pays vient le hot-dog tel qu’on le connaît ?|Les États-Unis|La Belgique|La Suisse|L’Angleterre|La saucisse, elle, est venue avec des immigrés allemands.
Quelle ville est célèbre pour ses macarons fourrés, vendus chez Ladurée ?|Paris|Nice|Lille|Bordeaux|Les deux coques collées par une crème datent du début du XXe siècle.
Quelle ville italienne a inventé la pizza Margherita ?|Naples|Rome|Milan|Venise|L’art de ses pizzaïolos est inscrit au patrimoine de l’Unesco.
Quel ingrédient fait lever le pain ?|La levure|Le sel|L’eau|L’huile|Elle mange les sucres de la farine et rejette du gaz.
Quel poisson trouve-t-on dans la brandade ?|La morue|Le thon|La sardine|Le saumon|La morue est du cabillaud salé et séché.
Avec quel légume fait-on la soupe vichyssoise ?|Le poireau|La carotte|Le chou-fleur|La courge|Avec de la pomme de terre et de la crème, on la sert froide.
Quelle viande met-on dans un bœuf bourguignon ?|Du bœuf|Du veau|Du porc|De l’agneau|La réponse est dans le nom ! Il mijote dans du vin rouge.
Quel fromage à croûte blanche porte le nom d’un village normand ?|Le camembert|Le munster|Le beaufort|Le cantal|La légende l’attribue à Marie Harel, pendant la Révolution.
Quelle épice jaune domine dans le curry ?|Le curcuma|Le poivre|La cannelle|Le paprika|Le curry est un mélange d’épices, pas une seule plante.
De quoi est faite la semoule du couscous ?|De blé dur|De riz|De maïs|D’avoine|C’est aussi avec lui qu’on fait les pâtes sèches.
Avec quel fruit fait-on la tapenade ?|L’olive|La figue|La prune|La datte|Elle doit son nom à « tapeno », la câpre en provençal.
Quel dessert glacé est entouré de meringue et passe au four ?|L’omelette norvégienne|La forêt-noire|Le mille-feuille|L’île flottante|La meringue isole la glace de la chaleur.
Avec quel légume prépare-t-on la choucroute ?|Le chou|Le navet|Le poireau|L’endive|On le coupe en lanières, puis on le laisse fermenter dans le sel.`,
/* Cinéma et séries */
cinema:`Qui a réalisé « Titanic » et « Avatar » ?|James Cameron|Steven Spielberg|Ridley Scott|Peter Jackson|« Avatar » et « Titanic » ont chacun rapporté plus de deux milliards de dollars.
Comment s’appelle le lion héros du « Roi Lion » ?|Simba|Mufasa|Scar|Nala|Son nom signifie « lion » en swahili.
Quelle ville accueille le Festival international du film en mai ?|Cannes|Deauville|Nice|Annecy|La première édition s’est tenue en 1946.
Quel acteur joue Jack dans « Titanic » ?|Leonardo DiCaprio|Brad Pitt|Matt Damon|Johnny Depp|Il a dû attendre 2016 pour gagner son premier Oscar.
Qui a réalisé « Les Dents de la mer » ?|Steven Spielberg|George Lucas|Alfred Hitchcock|Martin Scorsese|Le requin mécanique tombait si souvent en panne qu’on le voit peu.
Qui a réalisé « Pulp Fiction » ?|Quentin Tarantino|Joel Coen|Martin Scorsese|David Fincher|Le film a reçu la Palme d’or en 1994.
Qui a réalisé « Psychose » et « Les Oiseaux » ?|Alfred Hitchcock|Orson Welles|Stanley Kubrick|Billy Wilder|Il adorait apparaître quelques secondes dans ses propres films.
Qui a réalisé « Le Grand Bleu » et « Le Cinquième Élément » ?|Luc Besson|Jean-Jacques Annaud|Claude Lelouch|Jean-Pierre Jeunet|Il plongeait beaucoup lui-même dans sa jeunesse.
Qui joue Amélie Poulain ?|Audrey Tautou|Marion Cotillard|Mélanie Laurent|Cécile de France|Le film de Jean-Pierre Jeunet est sorti en 2001.
Dans quel quartier de Paris vit Amélie Poulain ?|Montmartre|Le Marais|Belleville|Bastille|Son café, le Café des Deux Moulins, existe vraiment rue Lepic.
Qui joue Édith Piaf dans « La Môme » ?|Marion Cotillard|Audrey Tautou|Isabelle Adjani|Vanessa Paradis|Elle a gagné l’Oscar de la meilleure actrice en 2008.
Quel duo d’acteurs mène « Intouchables » ?|Omar Sy et François Cluzet|Jean Dujardin et Gilles Lellouche|Kad Merad et Dany Boon|Gad Elmaleh et Alain Chabat|Le film s’inspire de la vraie amitié de Philippe Pozzo di Borgo et Abdel Sellou.
Quel film de Dany Boon se passe à Bergues ?|Bienvenue chez les Ch’tis|Rien à déclarer|Supercondriaque|Radin !|Avec plus de 20 millions d’entrées, c’est le film français le plus vu en France.
Dans « La Grande Vadrouille », avec qui Louis de Funès traverse-t-il la France ?|Bourvil|Fernandel|Jean Gabin|Yves Montand|Ils jouent un chef d’orchestre et un peintre en bâtiment.
Quelle comédie se passe chez SOS Détresse Amitié un soir de réveillon ?|Le père Noël est une ordure|Les Bronzés|Papy fait de la résistance|Tandem|C’était d’abord une pièce de théâtre de la troupe du Splendid.
Dans « Le Dîner de cons », avec quoi François Pignon fait-il ses maquettes ?|Des allumettes|Des bouchons|Des Lego|Des cure-dents|Il a ainsi construit la tour Eiffel, en milliers d’allumettes.
Quel film muet français a gagné l’Oscar du meilleur film en 2012 ?|The Artist|Hugo Cabret|Les Choristes|Un prophète|Jean Dujardin y a gagné l’Oscar du meilleur acteur.
Quel robot fait équipe avec R2-D2 ?|C-3PO|Wall-E|RoboCop|HAL 9000|Ce droïde doré dit parler plus de six millions de formes de communication.
Qui est le père de Luke Skywalker ?|Dark Vador|Obi-Wan Kenobi|Yoda|Han Solo|Il ne dit pas « Luke, je suis ton père », mais « Non, je suis ton père ».
Quelle voiture voyage dans le temps dans « Retour vers le futur » ?|Une DeLorean|Une Mustang|Une Cadillac|Une Coccinelle|Elle doit atteindre 88 miles à l’heure, soit environ 142 km/h.
Quel archéologue a peur des serpents ?|Indiana Jones|Benjamin Gates|Allan Quatermain|Rick O’Connell|Harrison Ford l’a incarné pour la première fois en 1981.
Quel numéro porte James Bond ?|007|001|009|700|Les deux zéros signifient qu’il a le droit de tuer.
Dans « Matrix », quelle pilule Neo choisit-il ?|La rouge|La bleue|La verte|La noire|La bleue l’aurait laissé dans son illusion.
Quel objet Frodon doit-il détruire ?|Un anneau|Une épée|Une couronne|Un livre|Il doit le jeter dans la lave de la montagne du Destin.
Quel ogre vert est ami avec un âne ?|Shrek|Hulk|Grinch|Fiona|Le premier film a reçu le tout premier Oscar du film d’animation.
Quel animal est le héros de « Babe » ?|Un cochon|Un chien|Un mouton|Un canard|Il devient champion des concours de chiens de berger.
Quel gorille grimpe sur l’Empire State Building ?|King Kong|Donkey Kong|César|Mighty Joe|Le film date de 1933, deux ans après l’ouverture du gratte-ciel.
Que voit l’enfant de « Sixième Sens » ?|Des morts|L’avenir|Des couleurs|Des extraterrestres|« Je vois des gens qui sont morts » est la réplique la plus célèbre du film.
Quel acteur joue le Joker dans « The Dark Knight » ?|Heath Ledger|Joaquin Phoenix|Jack Nicholson|Jared Leto|Il a reçu l’Oscar après sa mort, en 2009.
Quel acteur joue le capitaine Jack Sparrow ?|Johnny Depp|Orlando Bloom|Javier Bardem|Geoffrey Rush|Il s’est inspiré du guitariste Keith Richards.
Quel acteur joue Terminator ?|Arnold Schwarzenegger|Sylvester Stallone|Bruce Willis|Jean-Claude Van Damme|Il a ensuite été gouverneur de Californie.
Quel boxeur monte les marches du musée de Philadelphie ?|Rocky|Creed|Raging Bull|Ali|Sylvester Stallone a écrit lui-même le scénario.
Dans quel café se retrouvent les amis de « Friends » ?|Au Central Perk|Au MacLaren’s|Au Luke’s|Au Bada Bing|Rachel y travaille comme serveuse au début de la série.
Quelle série se déroule dans le royaume de Westeros ?|Game of Thrones|Vikings|The Witcher|Kaamelott|Elle adapte les romans de George R. R. Martin.
Quel métier exerce Walter White au début de « Breaking Bad » ?|Professeur de chimie|Pharmacien|Policier|Avocat|Il fabrique de la drogue après avoir appris qu’il a un cancer.
Dans « Kaamelott », qui joue le roi Arthur ?|Alexandre Astier|Lionel Astier|Franck Pitiot|Thomas Cousseau|Il a aussi créé la série, et son propre père y joue son beau-père.
Quel masque portent les braqueurs de « La Casa de papel » ?|Salvador Dalí|Guy Fawkes|Un clown|Pablo Picasso|Les braqueurs portent aussi des combinaisons rouges.
Dans « Stranger Things », quel nombre sert de prénom à l’héroïne ?|Onze|Sept|Treize|Neuf|Ce numéro est tatoué sur son poignet.
Quel trophée récompense le cinéma français ?|Le César|Le Molière|L’Ours|Le Lion|Il porte le nom du sculpteur César Baldaccini, qui l’a créé.
Quel trophée remet le Festival de Cannes ?|La Palme d’or|Le Lion d’or|L’Ours d’or|Le Léopard d’or|Elle a été remise pour la première fois en 1955.
Qui a réalisé « Jurassic Park » ?|Steven Spielberg|George Lucas|James Cameron|Ridley Scott|Les dinosaures n’apparaissent à l’écran qu’une quinzaine de minutes.
Qui a réalisé « Inception » ?|Christopher Nolan|David Fincher|Martin Scorsese|Denis Villeneuve|On ne sait pas si la toupie de la dernière image tombe ou non.
Qui a réalisé « Le Seigneur des anneaux » au cinéma ?|Peter Jackson|Tim Burton|Guillermo del Toro|Ridley Scott|Les trois films ont été tournés ensemble en Nouvelle-Zélande.
Quel acteur joue OSS 117 dans les parodies ?|Jean Dujardin|Gad Elmaleh|Alain Chabat|Franck Dubosc|Michel Hazanavicius a réalisé les deux premiers films, et « The Artist ».
Quel acteur joue Obélix dans plusieurs films ?|Gérard Depardieu|Christian Clavier|Jamel Debbouze|Jean Reno|Christian Clavier jouait Astérix à ses côtés dans les deux premiers.
Dans « Les Visiteurs », comment s’appelle l’écuyer ?|Jacquouille|Godefroy|Béranger|Merlin|Jean Reno joue son seigneur, Godefroy de Montmirail.
Quelle comédie met en scène un taxi marseillais ultra-rapide ?|Taxi|Le Convoyeur|Fast and Furious|Drive|Le chauffeur s’appelle Daniel, et la voiture est une Peugeot 406.
Quelle actrice joue Hermione dans « Harry Potter » ?|Emma Watson|Emma Stone|Keira Knightley|Natalie Portman|Elle n’avait que dix ans quand le premier tournage a commencé.
Quel acteur joue Indiana Jones ?|Harrison Ford|Mel Gibson|Tom Cruise|Sean Connery|Sean Connery y joue son père dans le troisième film.
Quel film suit des chasseurs de fantômes à New York ?|SOS Fantômes|Gremlins|Beetlejuice|Casper|Leur caserne existe vraiment, dans le quartier de Tribeca.
Quelle série suit des médecins au Seattle Grace Hospital ?|Grey’s Anatomy|Urgences|Dr House|Scrubs|Le titre joue sur « Gray’s Anatomy », un célèbre livre de médecine.
Quelle série suit trois sœurs sorcières, les Halliwell ?|Charmed|Buffy|Sabrina|The Witcher|Le « pouvoir des trois » les unit à San Francisco.
Quel métier fait Sherlock dans la série de la BBC ?|Détective|Médecin|Avocat|Journaliste|Benedict Cumberbatch l’incarne dans le Londres d’aujourd’hui.
Dans quel film un requin terrorise-t-il la station d’Amity ?|Les Dents de la mer|Le Grand Bleu|Abyss|Le Monde de Nemo|Steven Spielberg l’a tourné avec un requin mécanique qui tombait souvent en panne.
Dans « Les Temps modernes », quel métier exerce d’abord Charlot ?|Ouvrier à la chaîne|Pompier|Boulanger|Facteur|À force de serrer des boulons, il finit happé par les rouages.`,
/* BD et dessins animés */
dessins:`Dans « Astérix », comment s’appelle le chien d’Obélix ?|Idéfix|Milou|Rantanplan|Pif|Il pleure dès qu’on déracine un arbre.
Quel est le métier de Tintin ?|Reporter|Détective|Marin|Professeur|On ne le voit pourtant presque jamais écrire un article.
Quel personnage vit dans un ananas sous la mer ?|Bob l’éponge|Nemo|Ariel|Popeye|Il travaille au restaurant Le Crabe croustillant.
Comment s’appelle le druide du village d’Astérix ?|Panoramix|Abraracourcix|Assurancetourix|Ordralfabétix|Il est le seul à connaître la recette de la potion magique.
Que transporte Obélix sur son dos ?|Un menhir|Un tonneau|Un sanglier vivant|Une enclume|Il est livreur de menhirs de son métier.
Comment s’appelle le barde du village d’Astérix ?|Assurancetourix|Cétautomatix|Agecanonix|Panoramix|Tout le village redoute ses chansons.
Comment s’appelle le chien de Tintin ?|Milou|Idéfix|Rantanplan|Snoopy|C’est un fox-terrier blanc.
Dans quel château vit le capitaine Haddock ?|Moulinsart|Cheverny|Chambord|Hautecombe|Le dessin s’inspire du château de Cheverny.
Quel savant distrait est l’ami de Tintin ?|Tournesol|Mortimer|Champignac|Géo Trouvetou|Il a un air de famille avec le savant suisse Auguste Piccard.
De quelle couleur sont les Schtroumpfs ?|Bleus|Verts|Rouges|Jaunes|Le dessinateur Peyo les a créés en 1958.
Qui poursuit les Schtroumpfs ?|Gargamel|Gaston|Olrik|Rastapopoulos|Il rêve de les transformer en or ou de les manger.
Comment s’appelle le chat de Gargamel ?|Azraël|Lucifer|Garfield|Figaro|C’est un chat roux au caractère aussi mauvais que son maître.
Quel cow-boy tire plus vite que son ombre ?|Lucky Luke|Blueberry|Buffalo Bill|Woody|Morris l’a créé en 1946.
Comment s’appelle le cheval de Lucky Luke ?|Jolly Jumper|Tornado|Petit Tonnerre|Pégase|C’est le cheval le plus intelligent de l’Ouest, et il joue aux échecs.
Combien sont les frères Dalton ?|Quatre|Trois|Cinq|Deux|Joe, William, Jack et Averell, du plus petit au plus grand.
Quel gaffeur travaille au journal de Spirou ?|Gaston Lagaffe|Fantasio|Achille Talon|Boule|Franquin l’a créé en 1957.
Quel est le cri du Marsupilami ?|Houba !|Hourra !|Youpi !|Waouh !|Franquin l’a imaginé dans la jungle de Palombie, un pays inventé.
Comment s’appelle le chien de Boule ?|Bill|Pif|Milou|Cubitus|C’est un cocker, dessiné par Roba.
Quel chat orange adore les lasagnes ?|Garfield|Félix|Tom|Le Chat|Il est né en 1978 sous le crayon de Jim Davis.
Quel est l’oncle le plus riche de Donald ?|Picsou|Gontran|Géo|Pat|Il s’appelle Scrooge McDuck en anglais.
Comment s’appellent les trois neveux de Donald ?|Riri, Fifi et Loulou|Tic, Tac et Toc|Pif, Paf et Pouf|Athos, Porthos et Aramis|Ils s’appellent Huey, Dewey et Louie en anglais.
Dans « Toy Story », quel jouet est un ranger de l’espace ?|Buzz l’Éclair|Woody|Rex|Zigzag|Sorti en 1995, c’est le premier long métrage entièrement en images de synthèse.
Quel poisson bleu perd sans cesse la mémoire ?|Dory|Nemo|Marin|Polochon|C’est un poisson chirurgien bleu.
Quel rat rêve de devenir chef cuisinier ?|Rémy|Bernard|Splinter|Ratigan|« Ratatouille » se déroule dans un grand restaurant parisien.
Comment s’appelle la reine des neiges ?|Elsa|Anna|Aurore|Merida|Le film s’inspire très librement d’un conte d’Andersen.
Comment s’appelle le bonhomme de neige de « La Reine des neiges » ?|Olaf|Sven|Kristoff|Hans|Il rêve de connaître l’été.
Quelle princesse Disney a de très longs cheveux magiques ?|Raiponce|Belle|Tiana|Jasmine|Dans le conte des frères Grimm, le prince grimpe à ses cheveux.
Quel fruit empoisonne Blanche-Neige ?|Une pomme|Une poire|Une prune|Une fraise|C’est le premier long métrage de Disney, sorti en 1937.
Dans « La Belle et la Bête », quel objet Lumière est-il devenu ?|Un chandelier|Une horloge|Une théière|Un miroir|Son ami Big Ben, lui, est changé en horloge.
Comment s’appelle l’éléphant de Disney qui vole avec ses oreilles ?|Dumbo|Babar|Horton|Elmer|Le film de 1941 dure à peine plus d’une heure.
Quel ours adore le miel et a un ami nommé Porcinet ?|Winnie l’ourson|Baloo|Paddington|Petit Ours brun|A. A. Milne s’est inspiré des peluches de son fils.
Dans « Vice-versa », de quelle couleur est Colère ?|Rouge|Bleue|Verte|Violette|Joie est jaune, Tristesse bleue, Peur violette et Dégoût verte.
Quel est le prénom du père de Bart Simpson ?|Homer|Ned|Barney|Moe|Matt Groening a repris le prénom de son propre père.
Dans quelle ville vivent les Simpson ?|Springfield|South Park|Quahog|Bikini Bottom|C’est l’un des noms de ville les plus courants aux États-Unis.
Quel studio a produit « Le Voyage de Chihiro » ?|Ghibli|Toei|Pixar|Madhouse|Le film a reçu l’Oscar du film d’animation en 2003.
Combien de boules de cristal faut-il réunir dans « Dragon Ball » ?|Sept|Cinq|Neuf|Douze|Réunies, elles font apparaître un dragon qui exauce un vœu.
Que veut devenir Luffy dans « One Piece » ?|Le roi des pirates|Un ninja|Maître Pokémon|Champion de boxe|Il doit pour cela trouver le trésor de Gold Roger.
Quel légume donne sa force à Popeye ?|L’épinard|La carotte|Le brocoli|Le chou|On a longtemps cru, à tort, qu’il était très riche en fer.
Quel super-héros vient de la planète Krypton ?|Superman|Thor|Batman|Green Lantern|Il est apparu en 1938 dans une bande dessinée.
Quelle ville Batman protège-t-il ?|Gotham City|Metropolis|New York|Star City|Son nom était déjà un vieux surnom de New York.
Quel animal a mordu Peter Parker ?|Une araignée|Une chauve-souris|Un serpent|Une fourmi|Elle était radioactive dans la version d’origine.
Quel est le métal du bouclier de Captain America ?|Le vibranium|L’adamantium|Le mithril|Le titane|Ce métal imaginaire vient surtout du Wakanda.
Comment s’appelle le chef du village d’Astérix ?|Abraracourcix|Agecanonix|Cétautomatix|Ordralfabétix|Il n’a peur que d’une chose : que le ciel lui tombe sur la tête.
Comment s’appelle le poissonnier du village d’Astérix ?|Ordralfabétix|Cétautomatix|Assurancetourix|Panoramix|Ses poissons, pas toujours frais, déclenchent beaucoup de bagarres.
Comment s’appelle la cantatrice dans « Tintin » ?|Bianca Castafiore|Irma|Peggy|Carmen|Elle chante sans cesse l’« Air des bijoux », de l’opéra « Faust ».
Quels policiers presque jumeaux accompagnent Tintin ?|Dupond et Dupont|Tic et Tac|Laurel et Hardy|Quick et Flupke|On les distingue par la forme de leur moustache.
Quel poisson-clown est recherché par son père ?|Nemo|Dory|Marin|Polochon|Le père s’appelle Marin, et traverse l’océan pour le retrouver.
Comment s’appelle le cow-boy de « Toy Story » ?|Woody|Buzz|Rex|Zigzag|Le nom de son propriétaire, Andy, est écrit sous sa botte.
Dans « Le Roi lion », comment s’appelle l’oncle méchant ?|Scar|Mufasa|Zazu|Rafiki|Son nom veut dire « cicatrice » en anglais.
Quel héros Disney trouve une lampe magique ?|Aladdin|Hercule|Tarzan|Peter Pan|Robin Williams a improvisé beaucoup de répliques du Génie en anglais.
Quelle petite sirène Disney rêve de devenir humaine ?|Ariel|Ondine|Mulan|Jasmine|Elle échange sa voix contre des jambes.
Quel dragon noir est l’ami d’Harold ?|Krokmou|Mushu|Smaug|Falkor|Il s’appelle « Toothless », sans dents, en version originale.
Quels petits personnages jaunes adorent les bananes ?|Les Minions|Les Lapins crétins|Les Schtroumpfs|Les Barbapapa|Ils sont nés dans « Moi, moche et méchant », fait en partie en France.
Quel ninja blond rêve de devenir Hokage ?|Naruto|Sasuke|Goku|Luffy|Il porte en lui un renard à neuf queues.
Quel chat bleu venu du futur est célèbre au Japon ?|Doraemon|Hello Kitty|Totoro|Meowth|Il sort des gadgets d’une poche sur son ventre.
Quel ogre vert vit dans un marais ?|Shrek|Hulk|Yoda|Le Grinch|Le dessin animé a reçu le tout premier Oscar du film d’animation.
De quelle couleur est la salopette de Mario ?|Bleue|Jaune|Verte|Violette|Son pull et sa casquette, eux, sont rouges.
Quel animal accompagne Tintin dans ses aventures ?|Un fox-terrier|Un caniche|Un teckel|Un husky|Milou est un fox-terrier blanc, présent dès le premier album.`,
/* Sport */
sport:`Combien de joueurs une équipe de football aligne-t-elle ?|Onze|Dix|Douze|Treize|Dont un gardien de but.
Combien de joueurs une équipe de rugby à XV aligne-t-elle ?|Quinze|Treize|Onze|Dix-sept|Le rugby à sept, lui, est devenu olympique en 2016.
Quel tournoi du Grand Chelem se joue sur terre battue ?|Roland-Garros|Wimbledon|L’US Open|L’Open d’Australie|Son nom rend hommage à un aviateur, héros de la Première Guerre mondiale.
Quelle couleur a le maillot du leader du Tour de France ?|Jaune|Vert|Blanc|Rouge|C’était la couleur du papier du journal organisateur, « L’Auto ».
Combien de minutes dure un match de football, hors prolongation ?|90|80|60|100|Deux mi-temps de 45 minutes, plus le temps additionnel.
Dans quel sport marque-t-on un « strike » en renversant dix quilles ?|Le bowling|La pétanque|Le curling|Le croquet|Il faut les renverser dès la première boule.
Combien de joueurs compte une équipe de basket sur le terrain ?|Cinq|Six|Sept|Quatre|Le Canadien James Naismith a inventé le sport en 1891, avec des paniers de pêches.
Combien de joueurs compte une équipe de handball sur le terrain ?|Sept|Six|Huit|Cinq|Six joueurs de champ et un gardien.
Combien de joueurs compte une équipe de volley sur le terrain ?|Six|Cinq|Sept|Huit|Ils tournent d’un poste chaque fois qu’ils reprennent le service.
Combien de points vaut un essai au rugby à XV ?|Cinq|Trois|Sept|Quatre|La transformation en rapporte deux de plus.
Combien d’anneaux compte le drapeau olympique ?|Cinq|Quatre|Six|Sept|Ils représentent les cinq continents réunis.
Tous les combien d’années ont lieu les Jeux d’été ?|Quatre ans|Deux ans|Cinq ans|Trois ans|Les Grecs de l’Antiquité suivaient déjà ce rythme.
Quelle ville a accueilli les Jeux d’été 2016 ?|Rio de Janeiro|Londres|Tokyo|Athènes|C’étaient les premiers Jeux organisés en Amérique du Sud.
Quelle ville a accueilli les Jeux d’été 2012 ?|Londres|Pékin|Sydney|Madrid|C’était la troisième fois, après 1908 et 1948.
Quel pays a gagné la Coupe du monde de football 2022 ?|L’Argentine|La France|Le Brésil|La Croatie|Elle a battu la France aux tirs au but, après un 3 à 3.
Quel pays a gagné la Coupe du monde de football 2018 ?|La France|La Croatie|L’Allemagne|La Belgique|Elle a battu la Croatie 4 à 2 en finale, à Moscou.
Quel pays a remporté cinq Coupes du monde de football entre 1958 et 2002 ?|Le Brésil|L’Allemagne|L’Italie|L’Argentine|En 1958, 1962, 1970, 1994 et 2002.
Quel joueur a marqué deux buts de la tête en finale du Mondial 1998 ?|Zinédine Zidane|Thierry Henry|Youri Djorkaeff|Didier Deschamps|La France a battu le Brésil 3 à 0.
Quel sprinteur jamaïcain a couru le 100 mètres en 9 s 58 ?|Usain Bolt|Yohan Blake|Asafa Powell|Carl Lewis|Il a établi ce record à Berlin en 2009.
Quel nageur a gagné huit médailles d’or à Pékin en 2008 ?|Michael Phelps|Ian Thorpe|Mark Spitz|Alain Bernard|Il a battu les sept médailles d’or de Mark Spitz en 1972.
Quel judoka français détient le record de titres mondiaux ?|Teddy Riner|David Douillet|Lucie Décosse|Djamel Bouras|Il a aussi remporté plusieurs titres olympiques chez les lourds.
Quel tennisman espagnol a gagné quatorze fois Roland-Garros ?|Rafael Nadal|Carlos Alcaraz|Sergi Bruguera|Carlos Moyà|Son premier titre date de 2005, le dernier de 2022.
Sur quelle surface joue-t-on Wimbledon ?|Le gazon|La terre battue|Le parquet|La moquette|Les joueurs doivent y porter du blanc.
Quel score suit 30 au tennis ?|40|45|50|35|On compte 15, 30, 40, puis jeu.
Comment dit-on zéro au tennis en anglais ?|Love|Zero|Duck|Nil|Le mot viendrait peut-être de « l’œuf », mais rien n’est prouvé.
Quel basketteur portait le 23 aux Chicago Bulls ?|Michael Jordan|Larry Bird|Magic Johnson|Scottie Pippen|Il a remporté six titres de champion NBA avec cette équipe.
Quel boxeur se comparait à un papillon et à une abeille ?|Mohamed Ali|Mike Tyson|Joe Frazier|Rocky Marciano|« Flotter comme un papillon, piquer comme une abeille », disait-il.
Quelle distance court-on sur un tour de piste d’athlétisme ?|400 m|200 m|500 m|800 m|C’est la distance dans le couloir intérieur.
Sur quelle distance se court le steeple olympique ?|3 000 m|5 000 m|1 500 m|800 m|Les coureurs franchissent des barrières et une rivière.
Combien d’épreuves compte le décathlon ?|Dix|Sept|Cinq|Douze|Elles se déroulent sur deux jours.
Quels sports composent le triathlon ?|Natation, vélo, course|Ski, tir, course|Escrime, tir, équitation|Aviron, vélo, natation|Il est olympique depuis Sydney, en 2000.
Quels sports composent le biathlon ?|Ski de fond et tir|Ski alpin et luge|Natation et course|Patinage et tir|Chaque tir manqué coûte un tour de pénalité ou du temps.
Quel sport pratique-t-on avec un fleuret ?|L’escrime|Le golf|La pêche|Le tir à l’arc|Au fleuret, seules les touches portées avec la pointe comptent.
Dans quel sport fait-on un « birdie » ?|Le golf|Le badminton|Le cricket|Le baseball|C’est un trou réussi avec un coup de moins que prévu.
Dans quel sport parle-t-on de mêlée ?|Le rugby|Le handball|Le hockey|Le water-polo|Huit joueurs de chaque équipe poussent face à face.
Dans quel sport balaie-t-on la glace ?|Le curling|Le hockey|Le patinage|Le bobsleigh|Balayer fait légèrement fondre la glace, et la pierre va plus loin.
Quelle ceinture est au-dessus de la marron au judo ?|La noire|La bleue|La verte|La violette|Viennent avant blanche, jaune, orange, verte, bleue et marron.
De quel pays vient le sumo ?|Le Japon|La Mongolie|La Chine|La Corée|Il suffit de sortir l’adversaire du cercle ou de lui faire toucher le sol.
Quelle course automobile dure 24 heures dans la Sarthe ?|Les 24 Heures du Mans|Le Rallye de Monte-Carlo|Le Dakar|Le Bol d’or|La première édition a eu lieu en 1923.
Quel pilote allemand a gagné sept titres en Formule 1 ?|Michael Schumacher|Sebastian Vettel|Nico Rosberg|Niki Lauda|Deux avec Benetton, puis cinq avec Ferrari.
Quel maillot récompense le meilleur grimpeur du Tour de France ?|Le maillot à pois|Le maillot vert|Le maillot blanc|Le maillot arc-en-ciel|Il a été porté pour la première fois en 1975.
Quelle course à la voile en solitaire part des Sables-d’Olonne ?|Le Vendée Globe|La Route du Rhum|La Transat Jacques Vabre|La Coupe de l’America|C’est un tour du monde sans escale et sans assistance.
De quelle ville part la Route du Rhum ?|Saint-Malo|Brest|La Rochelle|Le Havre|Elle arrive à Pointe-à-Pitre, en Guadeloupe.
À la pétanque, comment s’appelle la petite boule visée ?|Le cochonnet|Le bouchon rouge|Le palet|Le mille|On l’appelle aussi le bouchon ou le petit.
Que veut dire un carton rouge au football ?|L’expulsion|Un avertissement|Un but refusé|La mi-temps|Son équipe termine le match avec un joueur de moins.
Quel pays a gagné la Coupe du monde de football 2014 ?|L’Allemagne|Le Brésil|L’Argentine|L’Espagne|Elle avait battu le Brésil 7 à 1 en demi-finale.
Quel pays a gagné la Coupe du monde de football 2010 ?|L’Espagne|Les Pays-Bas|L’Italie|L’Allemagne|La finale en Afrique du Sud s’est jouée sur un but d’Iniesta.
Quelle ville a accueilli les Jeux d’été 2008 ?|Pékin|Tokyo|Séoul|Sydney|Son stade est surnommé le Nid d’oiseau.
Quelle ville a accueilli les Jeux d’été 2024 ?|Paris|Los Angeles|Londres|Rome|La cérémonie d’ouverture s’est déroulée sur la Seine, sous la pluie.
Quel pays joue au rugby sous le nom des All Blacks ?|La Nouvelle-Zélande|L’Australie|L’Afrique du Sud|L’Angleterre|Leur maillot noir porte une fougère argentée.
Quel pays joue au rugby sous le nom des Springboks ?|L’Afrique du Sud|L’Australie|L’Argentine|Le Pays de Galles|Le springbok est une petite antilope qui saute très haut.
Combien de joueurs compte une équipe de hockey sur glace sur la patinoire, gardien compris ?|Six|Cinq|Huit|Onze|Ils se relaient en moins d’une minute, tant l’effort est intense.
Dans quel sport utilise-t-on un cheval d’arçons ?|La gymnastique|L’équitation|Le judo|Le polo|Il servait autrefois aux soldats pour s’entraîner à monter à cheval.
Dans quel sport fait-on un « ace » ?|Le tennis|Le rugby|Le golf|Le handball|C’est un service gagnant que l’adversaire ne touche pas.
Quel sport se pratique avec un arc et des flèches ?|Le tir à l’arc|L’escrime|Le javelot|Le biathlon|Aux Jeux, la cible est placée à 70 mètres.
Dans quel pays est né le basket-ball ?|Les États-Unis|Le Canada|L’Angleterre|La Lituanie|Son inventeur était canadien, mais il enseignait dans le Massachusetts.
Quel cycliste belge était surnommé le Cannibale ?|Eddy Merckx|Bernard Hinault|Jacques Anquetil|Miguel Indurain|Il a remporté cinq Tours de France et ne laissait rien aux autres.
Quelle distance parcourt-on dans un marathon ?|42,195 km|40 km|45,500 km|38,250 km|La distance a été fixée ainsi aux Jeux de Londres, en 1908.`,
/* Jeux */
jeux:`Combien y a-t-il de cases sur un échiquier ?|64|81|100|49|Huit rangées de huit, moitié claires, moitié foncées.
Au Scrabble, quelle lettre vaut dix points en français ?|Le Z|Le J|Le Q|Le H|K, W, X et Y valent aussi dix points.
Quel jeu vidéo met en scène un plombier moustachu ?|Super Mario|Sonic|Zelda|Pac-Man|À ses débuts, dans « Donkey Kong », il était charpentier.
Quelle entreprise a créé la PlayStation ?|Sony|Nintendo|Sega|Microsoft|La première est sortie au Japon en 1994.
Quelle est la rue la plus chère du Monopoly français classique ?|La rue de la Paix|Les Champs-Élysées|Le boulevard de Belleville|L’avenue Foch|Elle est bleu foncé, comme les Champs-Élysées.
Combien reçoit-on en passant par la case départ au Monopoly classique ?|200|100|400|50|200 francs ou 200 euros, selon l’édition.
Quelle pièce d’échecs se déplace en L ?|Le cavalier|Le fou|La tour|La dame|C’est la seule pièce qui peut sauter par-dessus les autres.
Quelle pièce d’échecs se déplace en diagonale seulement ?|Le fou|La tour|Le roi|Le cavalier|Il reste toute la partie sur la même couleur de cases.
Quelle pièce faut-il menacer sans issue pour gagner aux échecs ?|Le roi|La dame|Le fou|La tour|« Échec et mat » viendrait du persan, « le roi est sans défense ».
Combien de cartes compte un jeu classique sans jokers ?|52|54|32|48|Quatre couleurs de treize cartes.
Combien de cartes utilise-t-on à la belote ?|32|52|24|40|Du sept à l’as, dans quatre couleurs.
Quelle est la plus forte main au poker ?|La quinte flush royale|Le carré|Le full|La couleur|Dix, valet, dame, roi et as de la même couleur.
Combien de points font deux dés à six faces, au maximum ?|12|10|11|18|Le double six n’arrive qu’une fois sur 36 en moyenne.
Combien de points font ensemble deux faces opposées d’un dé ?|7|6|8|5|1 est face à 6, 2 face à 5, et 3 face à 4.
Dans quel jeu dit-on « touché, coulé » ?|La bataille navale|Les dames|Le mikado|Les petits chevaux|On y jouait déjà sur papier avant la version en plastique.
Dans quel jeu cherche-t-on le colonel Moutarde ?|Le Cluedo|La Bonne Paye|Le Risk|Le Mille Bornes|Le jeu a été inventé par un Anglais pendant la Seconde Guerre mondiale.
Dans quel jeu conquiert-on le monde avec des armées ?|Le Risk|Le Scrabble|Le Uno|Le Trivial Pursuit|Son inventeur est le réalisateur français Albert Lamorisse.
Dans quel jeu dit-on son nom quand il reste une carte ?|Le Uno|Le tarot|La belote|Le rami|Si on oublie de le dire, on doit piocher.
Dans quel jeu faut-il retirer des baguettes sans bouger les autres ?|Le mikado|Le Jenga|Le puissance 4|Le morpion|« Mikado » est un ancien titre de l’empereur du Japon.
Combien de jetons faut-il aligner au Puissance 4 ?|Quatre|Trois|Cinq|Six|En ligne, en colonne ou en diagonale.
Quel jeu utilise la crevaison et la botte de l’increvable ?|Le Mille Bornes|Le Risk|Le Monopoly|Le Docteur Maboul|Ce jeu français a été créé par Edmond Dujardin en 1954.
Combien de couleurs a un Rubik’s Cube classique ?|Six|Quatre|Huit|Neuf|Il existe plus de 43 milliards de milliards de positions possibles.
Combien de cases a une grille de sudoku classique ?|81|64|100|49|Neuf lignes de neuf cases.
Quel jeu utilise des pierres noires et blanches sur un plateau quadrillé, en Asie ?|Le go|Le mah-jong|Le shogi|Le backgammon|Il est né en Chine il y a plus de 2 500 ans.
De quel pays vient le mah-jong ?|La Chine|L’Inde|La Thaïlande|Le Vietnam|Il se joue avec des tuiles, le plus souvent à quatre.
Que vaut le roi au tarot français ?|4,5 points|1 point|10 points|3 points|La dame vaut 3,5, le cavalier 2,5 et le valet 1,5.
Comment s’appelle le frère de Mario ?|Luigi|Wario|Toad|Yoshi|Au départ, il était identique à Mario, mais en vert.
Quelle princesse Mario sauve-t-il le plus souvent ?|Peach|Zelda|Daisy|Harmonie|Elle est capturée par Bowser, le roi des Koopas.
Quel héros porte une tunique verte et sauve Zelda ?|Link|Ganon|Kirby|Epona|Beaucoup le confondent avec Zelda, qui est la princesse.
Quel hérisson bleu court très vite ?|Sonic|Tails|Knuckles|Crash|Il est devenu la mascotte de Sega en 1991.
Quel Pokémon jaune accompagne Sacha ?|Pikachu|Salamèche|Bulbizarre|Psykokwak|Son type est électrique, et ses joues lancent des éclairs.
En quoi évolue Salamèche ?|Reptincel|Dracaufeu|Carapuce|Herbizarre|Il évolue ensuite en Dracaufeu.
Dans quel jeu mange-t-on des points en fuyant des fantômes ?|Pac-Man|Tetris|Space Invaders|Pong|Son nom vient d’un mot japonais qui imite le bruit de la bouche.
De quel pays vient le jeu Tetris ?|L’Union soviétique|Le Japon|Les États-Unis|La Finlande|Alekseï Pajitnov l’a créé à Moscou en 1984.
Dans quel jeu creuse-t-on et construit-on avec des cubes ?|Minecraft|Fortnite|Fifa|Candy Crush|C’est le jeu vidéo le plus vendu de tous les temps.
Quelle créature verte explose dans Minecraft ?|Le creeper|L’enderman|Le zombie|Le ghast|Il est né d’un modèle de cochon raté.
Dans « Les Sims », de quelle couleur est le losange au-dessus des têtes ?|Vert|Bleu|Rose|Blanc|Il change de couleur selon l’humeur du personnage.
Quelle entreprise a créé la Game Boy ?|Nintendo|Sega|Sony|Atari|Elle est sortie au Japon en 1989, et tenait des heures avec quatre piles.
Quelle entreprise fabrique la Xbox ?|Microsoft|Sony|Apple|Nintendo|La première est sortie en 2001.
De quel pays vient Lego ?|Le Danemark|La Suède|L’Allemagne|Les Pays-Bas|Le nom vient de « leg godt », « joue bien » en danois.
Quel objet rend invincible dans Mario Kart ?|L’étoile|La banane|La carapace verte|L’encre|Elle rend aussi plus rapide pendant quelques secondes.
Dans « Among Us », comment appelle-t-on le traître ?|L’imposteur|Le fantôme|Le mutant|Le capitaine|Le jeu date de 2018 mais a explosé en 2020.
Dans quel jeu construit-on une tour en bois pièce par pièce sans la faire tomber ?|Le Jenga|Le Mikado|Les dominos|Le Kapla|Son nom vient d’un mot swahili qui veut dire « construire ».
Dans quel jeu fait-on deviner un mot sans dire les mots interdits ?|Le Taboo|Le Pictionary|Le Time’s Up|Le Scrabble|L’adversaire surveille et buzze à la moindre erreur.
Dans quel jeu échange-t-on du blé, du bois et des moutons ?|Catan|Le Risk|Le Monopoly|Carcassonne|Klaus Teuber, un prothésiste dentaire allemand, l’a créé en 1995.
Dans quel jeu devine-t-on des mots dessinés ?|Le Pictionary|Le Cluedo|Le Uno|Le Trivial Pursuit|Comme dans Croquis, mais sans téléphone !
Quel jeu pose des questions par camemberts de couleur ?|Le Trivial Pursuit|Le Scrabble|Le Risk|Le Mille Bornes|Deux journalistes canadiens l’ont imaginé en 1979.
Quelle pièce d’échecs peut se déplacer dans toutes les directions aussi loin qu’elle veut ?|La dame|Le roi|La tour|Le cavalier|Au Moyen Âge, elle n’avançait que d’une case.
Combien de pions a chaque joueur au début d’une partie d’échecs ?|Huit|Six|Dix|Douze|Un pion arrivé au bout peut devenir une dame.
Combien de cartes reçoit chaque joueur à la belote à quatre, au total ?|Huit|Cinq|Sept|Treize|Cinq d’abord, puis trois après le choix de l’atout.
Quel jeu vidéo fait courir un marsupial orange qui casse des caisses ?|Crash Bandicoot|Sonic|Spyro|Rayman|Le bandicoot est un vrai petit animal australien.
Quelle aventurière explore des tombeaux ?|Lara Croft|Samus Aran|Peach|Zelda|Elle est apparue en 1996 dans « Tomb Raider ».
Dans quel jeu vidéo cent joueurs s’affrontent-ils sur une île en construisant ?|Fortnite|Minecraft|FIFA|Overwatch|On y arrive en sautant d’un bus volant.
Quel jeu vidéo de vie tranquille se passe sur une île d’animaux ?|Animal Crossing|Les Sims|Zelda|Splatoon|Il a connu un succès immense pendant le confinement de 2020.
Quel jeu fait tomber des briques de couleur, à ranger en lignes ?|Tetris|Pong|Snake|Bejeweled|Son nom mêle « tétra », quatre en grec, et « tennis ».`,
/* Langue */
langue:`Quelle langue compte le plus de locuteurs natifs ?|Le mandarin|L’anglais|L’espagnol|L’hindi|L’anglais passe devant si l’on compte ceux qui l’ont appris ensuite.
Qu’étudie un ornithologue ?|Les oiseaux|Les insectes|Les poissons|Les serpents|« Ornis » signifie oiseau en grec.
Quel est le pluriel de « cheval » ?|Chevaux|Chevals|Chevauls|Cheveaux|La plupart des mots en -al font leur pluriel en -aux.
Quel est le pluriel de « festival » ?|Festivals|Festivaux|Festivaus|Festival|Comme bal, carnaval, chacal, régal et récital.
Quel mot est bien orthographié ?|Accueil|Acceuil|Acueil|Accueuil|Le u se place avant le e, pour garder le son dur du c.
Quel mot est bien écrit ?|Dilemme|Dilemne|Dilème|Dillemme|Il prend deux m, comme en grec, et pas de n.
Lequel de ces mots s’écrit correctement ?|Millénaire|Milénaire|Millennaire|Millénnaire|Deux l et deux n, comme « mille » et « année ».
Quel est le féminin de « bouc » ?|Chèvre|Bouquette|Brebis|Biche|Leur petit s’appelle le chevreau.
Quel est le contraire de « prolixe » ?|Concis|Bavard|Généreux|Lent|« Prolixe » veut dire trop bavard, trop long.
Quel est le contraire de « opaque » ?|Transparent|Sombre|Épais|Lourd|Un verre dépoli, entre les deux, est translucide.
Quel mot est un synonyme de « véloce » ?|Rapide|Courageux|Doux|Bruyant|On retrouve la même racine dans « vélocité » et « vélo ».
Quel mot est un synonyme de « pusillanime » ?|Craintif|Minuscule|Orgueilleux|Bavard|Le mot vient du latin et signifie « petite âme ».
Quel mot est un synonyme de « cocasse » ?|Drôle|Cassé|Sucré|Triste|On l’emploie pour une situation drôle et un peu étrange.
Que veut dire « procrastiner » ?|Remettre à plus tard|Manger trop vite|Parler tout seul|Répéter sans cesse|« Cras » veut dire demain en latin.
Que veut dire « avoir un chat dans la gorge » ?|Être enroué|Être jaloux|Mentir|Avoir faim|Les Anglais, eux, ont une grenouille dans la gorge.
Que veut dire « poser un lapin » ?|Ne pas venir au rendez-vous|Offrir un cadeau|Courir très vite|Gagner au jeu|Autrefois, l’expression voulait dire ne pas payer ce qu’on doit.
Que veut dire « tomber dans les pommes » ?|S’évanouir|Avoir de la chance|Se tromper|Tomber amoureux|On la trouve dans une lettre de George Sand, sous la forme « dans les pommes cuites ».
Que veut dire « avoir le cafard » ?|Être triste|Être sale|Avoir peur|Être fauché|Baudelaire a contribué à répandre cette expression.
Que veut dire « mettre la charrue avant les bœufs » ?|Brûler les étapes|Travailler dur|Être têtu|Partir en voyage|Les bœufs doivent tirer la charrue, donc marcher devant.
Que veut dire « coûter les yeux de la tête » ?|Coûter très cher|Être invisible|Faire pleurer|Être gratuit|Les yeux représentent ici ce que l’on a de plus précieux.
Que veut dire « avoir la main verte » ?|Savoir jardiner|Être jaloux|Être malade|Dépenser vite|En anglais, on dit avoir « le pouce vert ».
Complète : « Pierre qui roule… »|n’amasse pas mousse|gagne le gros lot|finit en sable|ne dort jamais|À force de bouger sans cesse, on n’amasse rien.
Complète : « Qui vole un œuf… »|vole un bœuf|mange l’omelette|craint la poule|finit au four|Les petites fautes en annoncent de plus grandes.
Complète : « Tant va la cruche à l’eau… »|qu’à la fin elle se casse|qu’elle finit pleine|qu’elle apprend à nager|qu’elle en a soif|À force de prendre des risques, on finit par avoir un accident.
Complète : « Quand le chat n’est pas là… »|les souris dansent|le chien dort|le lait déborde|les oiseaux chantent|Sans surveillance, chacun en profite.
Complète : « L’habit… »|ne fait pas le moine|cache la misère|vaut un sourire|fait le roi|Il ne faut pas juger les gens sur leur apparence.
Complète : « Les cordonniers… »|sont les plus mal chaussés|marchent toujours pieds nus|courent les plus vite|ne perdent pas le nord|On néglige souvent pour soi ce qu’on fait pour les autres.
De quelle langue vient le mot « tsunami » ?|Du japonais|Du chinois|De l’arabe|Du hawaïen|Il signifie « vague du port ».
De quelle langue vient le mot « algèbre » ?|De l’arabe|Du grec|Du latin|De l’hébreu|« Al-jabr » figurait dans le titre d’un livre du savant al-Khwarizmi.
De quelle langue vient le mot « paparazzi » ?|De l’italien|De l’espagnol|Du portugais|Du roumain|Paparazzo est un photographe dans « La Dolce Vita » de Fellini.
De quelle langue vient le mot « sauna » ?|Du finnois|Du suédois|Du russe|Du danois|C’est l’un des très rares mots français venus de cette langue.
De quelle langue vient le mot « chocolat » ?|Du nahuatl|Du portugais|Du swahili|Du turc|C’était la langue des Aztèques.
Combien de voyelles, y compris le y, compte l’alphabet français ?|Six|Cinq|Sept|Huit|A, e, i, o, u et y.
Quel mot se lit dans les deux sens ?|Kayak|Radis|Canot|Tapis|Comme « radar », « rotor » et « ressasser ».
Comment appelle-t-on un mot qui se lit dans les deux sens ?|Un palindrome|Une anagramme|Un oxymore|Un acronyme|« Palindromos » signifie « qui revient sur ses pas » en grec.
Quelle figure de style est « une obscure clarté » ?|Un oxymore|Une métaphore|Une litote|Un pléonasme|Elle vient du « Cid » de Corneille et réunit deux mots contraires.
Quelle lettre est la plus fréquente en français ?|Le E|Le A|Le S|Le T|Georges Perec a pourtant écrit un roman entier sans elle, « La Disparition ».
Quel signe place-t-on sous le C de « garçon » ?|Une cédille|Un tréma|Un tilde|Une virgule|Son nom vient de l’espagnol et signifie « petit z ».
Qu’étudie un entomologiste ?|Les insectes|Les mots|Les volcans|Les étoiles|« Entomon » signifie insecte en grec.
Qu’étudie un paléontologue ?|Les fossiles|Les écritures|Les champignons|Les nuages|Il ne faut pas le confondre avec l’archéologue, qui étudie les traces humaines.
Que collectionne un philatéliste ?|Les timbres|Les pièces|Les papillons|Les cartes postales|Le premier timbre, le Penny Black, date de 1840.
Que collectionne un numismate ?|Les pièces de monnaie|Les timbres|Les clés|Les montres|« Nomisma » signifie monnaie en grec.
Qu’étudie un œnologue ?|Le vin|Les œufs|Les nuages|Les abeilles|« Oinos » signifie vin en grec.
Quel est le pluriel de « œil » ?|Yeux|Œils|Oeux|Yeuls|On dit pourtant « des œils-de-bœuf » pour les petites fenêtres rondes.
Quel est le pluriel de « bijou » ?|Bijoux|Bijous|Bijoues|Bijouts|Comme caillou, chou, genou, hibou, joujou et pou.
Quel est le contraire de « éphémère » ?|Durable|Fragile|Rapide|Rare|L’insecte du même nom ne vit parfois que quelques heures une fois adulte.
Quel est le contraire de « altruiste » ?|Égoïste|Généreux|Joyeux|Courageux|« Alter » signifie l’autre en latin.
Quel mot est un synonyme de « loquace » ?|Bavard|Muet|Méchant|Lent|« Loqui » signifie parler en latin.
Que veut dire « donner sa langue au chat » ?|Renoncer à deviner|Dire un secret|Avoir très faim|Mentir|On disait autrefois « jeter sa langue aux chiens ».
Que veut dire « avoir un poil dans la main » ?|Être paresseux|Être bricoleur|Être chanceux|Être sale|Une main qui ne travaille jamais aurait le temps d’en faire pousser.
Que veut dire « il pleut des cordes » ?|Il pleut très fort|Il pleut un peu|Il fait froid|Il y a du vent|Les Anglais, eux, disent qu’il pleut des chats et des chiens.
Que veut dire « casser les pieds » à quelqu’un ?|L’ennuyer|Le blesser|Le faire danser|L’aider|C’est de là que vient l’adjectif « casse-pieds ».
Que veut dire « noyer le poisson » ?|Embrouiller pour éviter une réponse|Pêcher à la ligne|Boire beaucoup|Tout rater|Les pêcheurs fatiguent ainsi une prise avant de la sortir de l’eau.
Complète : « Mieux vaut tard… »|que jamais|que trop tôt|demain|et sans hâte|L’historien romain Tite-Live l’écrivait déjà en latin.
Complète : « À bon chat… »|bon rat|bon chien|bon lait|bon toit|Chaque adversaire trouve quelqu’un à sa hauteur.
De quelle langue vient le mot « kiosque » ?|Du turc|De l’anglais|Du russe|Du chinois|« Köşk » y désignait un pavillon de jardin.
De quelle langue vient le mot « ski » ?|Du norvégien|De l’allemand|Du russe|De l’italien|Le mot désignait à l’origine un morceau de bois fendu.
Comment appelle-t-on un mot qui se lit dans les deux sens ?|Un palindrome|Une anagramme|Un oxymore|Un acronyme|« Radar », « kayak » et « ressasser » en sont trois exemples.
Que fait-on quand on pose un lapin ?|On ne vient pas au rendez-vous|On raconte une blague|On triche aux cartes|On s’endort|La victime attend, et le lapin ne vient jamais.
De quelle langue vient le mot « spaghetti » ?|L’italien|L’espagnol|Le grec|Le portugais|C’est un diminutif de « spago », la ficelle.`,
/* Mythes et légendes */
mythes:`Qui était la déesse grecque de la sagesse ?|Athéna|Aphrodite|Héra|Artémis|La chouette est son animal, et Athènes porte son nom.
Quel dieu grec règne sur les mers ?|Poséidon|Hadès|Apollon|Arès|Il est armé d’un trident.
Quel est le roi des dieux grecs ?|Zeus|Cronos|Apollon|Hermès|Il lance la foudre depuis le mont Olympe.
Quel est le nom romain de Zeus ?|Jupiter|Mars|Neptune|Vulcain|La plus grande planète porte son nom.
Quel est le nom romain d’Aphrodite ?|Vénus|Junon|Diane|Minerve|Déesse de l’amour, elle a aussi donné son nom à une planète.
Quel est le dieu grec des enfers ?|Hadès|Arès|Héphaïstos|Dionysos|Il n’est pas un méchant, mais le gardien du royaume des morts.
Quel est le dieu grec de la guerre ?|Arès|Hermès|Apollon|Pan|Les Romains l’appelaient Mars.
Quel est le dieu grec du vin ?|Dionysos|Hermès|Éole|Héphaïstos|Les Romains l’appelaient Bacchus.
Quel dieu porte des sandales ailées ?|Hermès|Zeus|Poséidon|Hadès|C’est le messager des dieux, et le protecteur des voyageurs et des voleurs.
Quelle créature a des serpents à la place des cheveux ?|Méduse|La Chimère|Le Sphinx|Circé|Son regard changeait en pierre ceux qui le croisaient.
Quel monstre vit dans le Labyrinthe ?|Le Minotaure|Le Cyclope|L’Hydre|Le Centaure|Il a un corps d’homme et une tête de taureau.
Qui a tué le Minotaure ?|Thésée|Persée|Héraclès|Achille|Ce prince d’Athènes a été aidé par la fille du roi Minos.
Qui a donné un fil à Thésée ?|Ariane|Pénélope|Phèdre|Hélène|Il l’a déroulé pour retrouver la sortie du Labyrinthe.
Combien de travaux Hercule a-t-il accomplis ?|Douze|Dix|Sept|Neuf|Le premier consistait à vaincre le lion de Némée.
Quel chien garde l’entrée des enfers ?|Cerbère|Argos|Anubis|Fenrir|Il laisse entrer les morts, mais ne les laisse pas sortir.
Combien de têtes a Cerbère, le plus souvent ?|Trois|Deux|Sept|Neuf|Le poète Hésiode lui en donnait cinquante.
Quel héros est faible du talon ?|Achille|Hector|Ajax|Ulysse|Sa mère l’aurait tenu par là en le plongeant dans le Styx.
Combien d’yeux a un cyclope ?|Un|Deux|Trois|Aucun|Ulysse crève celui de Polyphème pour s’échapper.
Quel cheval ailé est né du sang de Méduse ?|Pégase|Bucéphale|Sleipnir|Incitatus|Son père est le dieu Poséidon.
Quel animal a une tête d’homme et un corps de cheval ?|Le centaure|Le satyre|Le griffon|Le sphinx|Le plus sage, Chiron, a élevé Achille.
Qui s’est approché trop près du Soleil avec des ailes de cire ?|Icare|Dédale|Phaéton|Orphée|La cire a fondu, et il est tombé dans la mer.
Qui est tombé amoureux de son propre reflet ?|Narcisse|Adonis|Apollon|Pâris|Une fleur porte son nom depuis.
Qui a ouvert une boîte pleine de malheurs ?|Pandore|Cassandre|Psyché|Médée|Seul l’espoir est resté au fond. À l’origine, c’était une jarre.
Par quelle ruse les Grecs sont-ils entrés dans Troie ?|Un cheval de bois|Un tunnel|Un faux mariage|Un pont flottant|L’idée venait d’Ulysse.
Quelle épouse d’Ulysse défaisait son tissage la nuit ?|Pénélope|Calypso|Circé|Nausicaa|Elle avait promis de choisir un nouveau mari une fois l’ouvrage fini.
Quel oiseau renaît de ses cendres ?|Le phénix|Le griffon|L’aigle|Le corbeau|Selon la légende, il n’en existe qu’un seul à la fois.
Quel dieu nordique manie un marteau ?|Thor|Odin|Loki|Baldr|Son marteau s’appelle Mjöllnir.
Quel dieu nordique est célèbre pour ses ruses ?|Loki|Thor|Tyr|Freyr|Il peut changer de forme, et même de sexe.
Où vont les guerriers vikings morts au combat ?|Au Valhalla|À l’Olympe|À Avalon|Aux champs Élysées|Le dieu Odin les y accueille pour des festins sans fin.
Quel dieu égyptien a une tête de chacal ?|Anubis|Horus|Thot|Sobek|Il protégeait les morts et présidait à l’embaumement.
Quel dieu égyptien a une tête de faucon ?|Horus|Anubis|Sobek|Bès|Le pharaon était considéré comme son représentant sur terre.
Quel est le dieu égyptien du Soleil ?|Rê|Seth|Osiris|Anubis|Il traversait le ciel en barque chaque jour.
Qui a retiré l’épée du rocher ?|Arthur|Lancelot|Merlin|Perceval|Ce geste prouvait qu’il était le roi légitime.
Comment s’appelle l’épée du roi Arthur ?|Excalibur|Durandal|Joyeuse|Narsil|Dans certains récits, il la reçoit de la Dame du lac.
Comment s’appelle l’épée de Roland ?|Durandal|Excalibur|Tizona|Joyeuse|Il aurait tenté de la briser à Roncevaux pour qu’on ne la prenne pas.
Que cherchent les chevaliers de la Table ronde ?|Le Graal|La Toison d’or|L’Atlantide|La pierre philosophale|Dans la tradition chrétienne, c’est la coupe du dernier repas du Christ.
Quel monstre vivrait dans un lac écossais ?|Nessie|Le Kraken|Le Yéti|La Tarasque|La photo la plus célèbre, de 1934, était un canular.
Quels jumeaux une louve a-t-elle nourris, selon la légende ?|Romulus et Rémus|Castor et Pollux|Énée et Anchise|César et Brutus|Romulus aurait fondé Rome en 753 avant notre ère.
Quel héros a conduit les Argonautes ?|Jason|Persée|Ulysse|Énée|Ils partaient chercher la Toison d’or.
Quel est le nom romain de Poséidon ?|Neptune|Mars|Pluton|Vulcain|La planète la plus lointaine, bleue, porte son nom.
Quelle est l’épouse de Zeus ?|Héra|Athéna|Aphrodite|Déméter|Elle est aussi sa sœur, et très jalouse de ses aventures.
Quel dieu grec est le forgeron de l’Olympe ?|Héphaïstos|Arès|Hermès|Apollon|Il est le mari d’Aphrodite. Les Romains l’appelaient Vulcain.
Quelle déesse grecque est la chasseuse, sœur d’Apollon ?|Artémis|Athéna|Héra|Hestia|Les Romains l’appelaient Diane.
Quel Titan a volé le feu pour le donner aux hommes ?|Prométhée|Atlas|Cronos|Épiméthée|Zeus l’a puni : un aigle venait chaque jour lui manger le foie.
Quel Titan porte le ciel sur ses épaules ?|Atlas|Prométhée|Hercule|Sisyphe|Son nom désigne aujourd’hui un livre de cartes.
Qui doit pousser un rocher en haut d’une colline pour toujours ?|Sisyphe|Tantale|Atlas|Icare|Le rocher retombe à chaque fois juste avant le sommet.
Qui a résolu l’énigme du Sphinx ?|Œdipe|Ulysse|Thésée|Jason|La réponse était l’homme : quatre pattes, puis deux, puis trois avec une canne.
Qui est descendu aux enfers chercher Eurydice ?|Orphée|Hercule|Persée|Achille|Il s’est retourné trop tôt et l’a perdue pour toujours.
Qui a coupé la tête de Méduse ?|Persée|Thésée|Hercule|Jason|Il la regardait dans le reflet de son bouclier.
Quel est le père des dieux nordiques, borgne ?|Odin|Thor|Loki|Freyr|Il a donné un œil pour boire à la source de la sagesse.
Quelle déesse égyptienne est l’épouse d’Osiris ?|Isis|Bastet|Hathor|Nout|Elle a rassemblé les morceaux de son mari pour le ramener à la vie.
Quel enchanteur conseille le roi Arthur ?|Merlin|Lancelot|Perceval|Gauvain|La légende dit que la fée Viviane l’a enfermé en forêt de Brocéliande.
Quelle créature mi-femme mi-poisson attire les marins ?|La sirène|La sphinge|La nymphe|La harpie|Chez les Grecs, elle était plutôt mi-femme mi-oiseau.
Dans la mythologie nordique, quelle arme manie Thor ?|Un marteau|Une lance|Un arc|Un trident|Il s’appelle Mjöllnir et revient dans la main de son maître.
Quelle créature a une tête d’aigle et un corps de lion ?|Le griffon|La chimère|Le centaure|Le basilic|Les légendes en faisaient un gardien de trésors.`,
/* Vie quotidienne */
quotidien:`Combien de jours compte le mois de février une année ordinaire ?|28|29|30|27|Il en compte 29 les années bissextiles.
Combien de semaines compte une année, environ ?|52|48|60|45|Plus un jour, ou deux les années bissextiles.
Combien de zéros faut-il pour écrire un milliard ?|Neuf|Six|Douze|Huit|Un milliard, c’est mille millions.
Quelle fleur offre-t-on en France le 1er mai ?|Le muguet|La rose|Le mimosa|Le coquelicot|La fête du Travail est fériée en France.
Quel cadeau symbolise dix ans de mariage ?|L’étain|L’or|Le papier|Le coton|C’est un métal souple et résistant, comme un couple qui dure.
Combien d’années de mariage fête-t-on pour les noces d’or ?|50|25|60|40|Après viennent les noces de diamant, à 60 ans.
Combien d’années de mariage fête-t-on pour les noces d’argent ?|25|50|10|40|C’est la moitié du chemin vers les noces d’or.
Quel jour fête-t-on les amoureux ?|Le 14 février|Le 14 mars|Le 1er février|Le 24 juin|C’est la Saint-Valentin.
Quel indicatif téléphonique est celui de la France ?|+33|+32|+34|+44|Il remplace le premier zéro du numéro.
Quel numéro d’urgence fonctionne dans toute l’Union européenne ?|112|911|999|118|L’appel est gratuit, même depuis un téléphone sans forfait.
Quel numéro appelle les pompiers en France ?|18|15|17|19|Le 112 fonctionne aussi.
Quel numéro appelle le SAMU en France ?|15|17|18|12|SAMU veut dire « service d’aide médicale urgente ».
Dans quel meuble dort-on ?|Un clic-clac|Un bahut|Un vaisselier|Un guéridon|C’est un canapé dont le dossier se rabat.
Quel nœud porte-t-on au cou avec un smoking ?|Le nœud papillon|Le nœud marin|Le nœud coulant|Le nœud plat|On le noue à la main ou on l’achète déjà noué.
Que signifie le « S » d’un vêtement ?|Small|Super|Standard|Slim|Il veut dire « petit » en anglais. M est « medium » et L « large ».
Quel outil sert à enfoncer un clou ?|Le marteau|La lime|Le rabot|L’équerre|Son autre côté sert souvent à arracher les clous.
Quel outil sert à vérifier qu’une étagère est droite ?|Le niveau à bulle|Le pied-de-biche|La perceuse|Le compas|La bulle se place au milieu quand la surface est bien horizontale.
Quel objet protège le doigt en couture ?|Le dé|L’ourlet|La bobine|L’épingle|Il évite de se piquer en poussant l’aiguille.
Que mesure-t-on avec un pèse-lettre ?|Un poids|Une longueur|Une température|Une vitesse|Il servait à calculer le prix du timbre.
Que veut dire un panneau triangulaire à bord rouge sur la route ?|Un danger|Une interdiction|Une obligation|Un parking|Un panneau rond à bord rouge indique une interdiction.
Quelle forme a le panneau stop ?|Un octogone|Un triangle|Un rond|Un carré|Sa forme unique le rend reconnaissable même couvert de neige.
Quelle couleur vient après l’orange sur un feu tricolore français ?|Le rouge|Le vert|Le bleu|Le jaune|Puis il repasse directement au vert, sans orange.
De quelle couleur est la bande centrale du drapeau français ?|Blanche|Bleue|Rouge|Jaune|Le bleu est du côté de la hampe.
Quelle femme symbolise la République française ?|Marianne|Jeanne|Madelon|Bécassine|Elle porte un bonnet phrygien, symbole de liberté.
Quel est l’hymne national français ?|La Marseillaise|Le Chant du départ|La Madelon|Le Chant des partisans|Rouget de Lisle l’a écrite à Strasbourg en 1792.
Quel animal est un symbole de la France ?|Le coq|L’aigle|Le lion|Le taureau|En latin, « gallus » désignait à la fois le coq et le Gaulois.
Combien de signes compte l’horoscope chinois ?|Douze|Dix|Treize|Sept|Chaque année porte le nom d’un animal, du Rat au Cochon.
Quel signe du zodiaque suit le Bélier ?|Le Taureau|Les Gémeaux|Les Poissons|Le Lion|Il va du 20 avril au 20 mai environ.
Quel signe du zodiaque a deux jumeaux ?|Les Gémeaux|Les Poissons|Le Bélier|Le Cancer|Ce sont Castor et Pollux, dans la mythologie.
Dans quel sens tournent les aiguilles d’une montre, vues de face ?|Vers la droite depuis midi|Vers la gauche depuis midi|Au hasard|Dans les deux sens|Elles imitent l’ombre des cadrans solaires dans l’hémisphère Nord.
Quelle heure est-il à New York quand il est midi à Paris, en hiver ?|6 heures du matin|18 heures|Minuit|9 heures du matin|Il y a six heures de décalage.
Combien de feuilles a un trèfle porte-bonheur ?|Quatre|Trois|Cinq|Six|On en trouve environ un sur plusieurs milliers.
Combien d’années de malheur promet un miroir brisé ?|Sept|Trois|Dix|Treize|Les Romains pensaient que la vie se renouvelait tous les sept ans.
Que trouve-t-on caché dans une galette des Rois ?|Une fève|Une pièce de 2 euros|Un raisin|Un message|C’était d’abord une vraie fève, le légume sec.
Que chasse-t-on dans le jardin à Pâques ?|Les œufs en chocolat|Les papillons|Les trèfles|Les escargots|On dit que les cloches les ont rapportés de Rome.
Combien de bougies compte une couronne de l’Avent traditionnelle ?|Quatre|Douze|Vingt-quatre|Six|On en allume une chaque dimanche avant Noël.
Quel jour vient deux jours avant samedi ?|Jeudi|Vendredi|Mercredi|Dimanche|Son nom vient de « jour de Jupiter ».
Combien de jours compte le mois de juillet ?|31|30|28|29|Astuce : les bosses du poing sont les mois longs, les creux les courts.
Combien de saisons compte une année en France ?|Quatre|Deux|Trois|Six|Elles viennent de l’inclinaison de la Terre, pas de sa distance au Soleil.
Que veut dire « RSVP » sur une invitation ?|Répondez s’il vous plaît|Rendez-vous sur place|Rien sans votre présence|Retour sans valise possible|Les Anglais utilisent aussi ce sigle français.
Quel numéro appelle la police en France ?|17|15|18|114|Le 114, lui, est réservé aux urgences par SMS, notamment pour les sourds.
Quel cadeau symbolise un an de mariage ?|Le coton|Le bois|Le cuir|L’or|Viennent ensuite le cuir, puis le froment.
Combien d’années de mariage fête-t-on pour les noces de diamant ?|60|40|50|70|À 70 ans de mariage, ce sont les noces de platine.
Quel outil sert à visser ?|Le tournevis|La scie|Le rabot|La lime|On visse vers la droite et on dévisse vers la gauche, presque toujours.
Que signifie un logo avec trois flèches en triangle ?|Recyclable|Dangereux|Fragile|Inflammable|Cela ne veut pas dire que l’objet est fait en matière recyclée.
Quel jour tombe le poisson d’avril ?|Le 1er avril|Le 30 avril|Le 15 avril|Le lundi de Pâques|En Écosse, la farce durait autrefois deux jours.
Quelle devise figure sur les mairies de France ?|Liberté, Égalité, Fraternité|Travail, Famille, Patrie|Honneur et Patrie|Un pour tous|Elle est née pendant la Révolution de 1789.
Que voit-on sur le côté français des pièces de deux euros, à l’origine ?|Un arbre|La tour Eiffel|Le Louvre|Notre-Dame|Il est entouré de la devise de la République.
Quel métal est attiré par un aimant ?|Le fer|L’or|L’aluminium|Le cuivre|Le nickel et le cobalt le sont aussi.
Combien de minutes y a-t-il dans une journée ?|1 440|1 200|2 400|3 600|Il suffit de multiplier 24 heures par 60 minutes.`,
/* Inventions */
inventions:`Qui a mis au point l’imprimerie à caractères mobiles en Europe ?|Gutenberg|Léonard de Vinci|Érasme|Galilée|Sa Bible fut imprimée vers 1455, à Mayence.
Qui a popularisé l’ampoule électrique à la fin du XIXe siècle ?|Thomas Edison|Alexander Graham Bell|Benjamin Franklin|Samuel Morse|D’autres y avaient travaillé avant lui, comme l’Anglais Joseph Swan.
Qui a inventé la dynamite ?|Alfred Nobel|Marie Curie|Antoine Lavoisier|Enrico Fermi|Sa fortune finance depuis 1901 les prix Nobel.
Qui a inventé le paratonnerre ?|Benjamin Franklin|Thomas Edison|Alessandro Volta|Michael Faraday|Il est aussi l’un des pères fondateurs des États-Unis.
Qui a inventé un code de points et de traits ?|Samuel Morse|Louis Braille|Alan Turing|Claude Chappe|SOS s’y écrit trois points, trois traits, trois points.
Qui a inventé l’écriture en relief pour les aveugles ?|Louis Braille|Samuel Morse|Valentin Haüy|Abbé de L’Épée|Devenu aveugle enfant, il l’a mise au point vers quinze ans.
Quels frères ont fait voler une montgolfière en 1783 ?|Les Montgolfier|Les Lumière|Les Wright|Les Michelin|Les premiers passagers furent un mouton, un canard et un coq.
Quels frères ont fait voler le premier avion à moteur, en 1903 ?|Les Wright|Les Montgolfier|Les Farman|Les Voisin|Le premier vol n’a duré que douze secondes.
Quels frères ont inventé le cinématographe ?|Les Lumière|Les Wright|Les Pathé|Les Montgolfier|Leur première séance publique payante date de décembre 1895, à Paris.
Qui a traversé la Manche en avion le premier, en 1909 ?|Louis Blériot|Clément Ader|Roland Garros|Charles Lindbergh|Il a mis moins de 40 minutes, sans boussole.
Qui a inventé la pile électrique ?|Alessandro Volta|Luigi Galvani|André-Marie Ampère|Nikola Tesla|Le « volt » porte son nom.
Quel préfet a imposé des boîtes à ordures aux Parisiens ?|Eugène Poubelle|Baron Haussmann|Joseph Fouché|Jean Chiappe|C’était en 1884. Il demandait déjà de trier une partie des déchets.
Quel médecin a donné son nom à une machine à exécuter ?|Guillotin|Charcot|Laennec|Pinel|Il ne l’a pas inventée : il voulait une mort égale pour tous et sans souffrance.
Quel instrument Laennec a-t-il inventé pour écouter le cœur ?|Le stéthoscope|Le thermomètre|Le microscope|L’oscilloscope|Le premier, en 1816, était un simple cahier roulé.
Quel Hongrois a donné son nom à un stylo ?|Bíró|Rubik|Bartók|Puskás|László Bíró a créé ce stylo à bille dans les années 1930.
Quel objet le Hongrois Ernő Rubik a-t-il inventé ?|Un cube à tourner|Un stylo|Un parapluie|Un yo-yo|Ce professeur d’architecture l’a imaginé en 1974.
Quel mathématicien a aidé à casser le code Enigma ?|Alan Turing|John von Neumann|Kurt Gödel|Henri Poincaré|On le considère comme l’un des pères de l’informatique.
Quelle comtesse anglaise est considérée comme la première programmeuse ?|Ada Lovelace|Jane Austen|Mary Shelley|Emmeline Pankhurst|Fille du poète Lord Byron, elle a écrit un programme en 1843.
Qui a cofondé Apple avec Steve Wozniak ?|Steve Jobs|Bill Gates|Larry Page|Elon Musk|Leurs débuts, en 1976, sont liés au garage de ses parents.
Qui a cofondé Microsoft ?|Bill Gates|Steve Jobs|Mark Zuckerberg|Jeff Bezos|Il l’a fondée en 1975 avec Paul Allen.
Qui a inventé le Web au CERN ?|Tim Berners-Lee|Vint Cerf|Bill Gates|Linus Torvalds|En 1989, il cherchait à partager les documents entre chercheurs.
Que veut dire « www » ?|World Wide Web|World Web Wire|Wide World Wave|Web Way World|En français, « la toile mondiale ».
Combien de bits compte un octet ?|Huit|Dix|Quatre|Seize|Un octet peut prendre 256 valeurs différentes.
Dans quel système comptent les ordinateurs ?|Le binaire|Le décimal|Le romain|Le ternaire|Il n’utilise que deux chiffres, 0 et 1.
Quel animal donne son nom à l’accessoire qui déplace le curseur ?|La souris|Le hérisson|La puce|Le ver|Le premier prototype, en bois, date des années 1960.
Que veut dire le sigle GPS ?|Système de positionnement mondial|Guide pour satellites|Grand plan des stations|Groupe de pilotage spatial|En anglais, « Global Positioning System ». Il est géré par les États-Unis.
Que veut dire « Wi-Fi » en pratique ?|Une connexion sans fil|Un fil très fin|Un fichier image|Un mot de passe|Le nom a été choisi par une agence. Il ne veut rien dire de précis.
Quel peuple a inventé la poudre à canon et la boussole ?|Les Chinois|Les Romains|Les Vikings|Les Grecs|On leur doit aussi le papier et l’imprimerie sur bois.
Quel peuple a tracé les premiers hiéroglyphes sur papyrus ?|Les Égyptiens|Les Perses|Les Celtes|Les Mayas|Ils fabriquaient ce support avec une plante des bords du Nil.
Quel train français à grande vitesse roule depuis 1981 ?|Le TGV|L’Orient-Express|Le Transilien|Le Capitole|La première ligne reliait Paris et Lyon.
Quel avion franco-britannique volait plus vite que le son ?|Le Concorde|La Caravelle|L’Airbus A380|Le Mirage|Il reliait Paris à New York en environ trois heures et demie.
Dans quelle ville se trouve le siège d’Airbus ?|Toulouse|Nantes|Bordeaux|Marseille|Des morceaux d’avion y arrivent de plusieurs pays d’Europe.
Quel constructeur a produit la 2 CV ?|Citroën|Renault|Peugeot|Simca|On disait qu’elle devait traverser un champ sans casser un panier d’œufs.
Quel constructeur a produit la 4L ?|Renault|Citroën|Peugeot|Panhard|Plus de huit millions d’exemplaires ont été vendus.
De quel pays vient la marque Ferrari ?|L’Italie|L’Allemagne|La France|Le Royaume-Uni|Son emblème est un cheval cabré.
Quel tunnel relie la France à l’Angleterre ?|Le tunnel sous la Manche|Le tunnel du Mont-Blanc|Le tunnel du Fréjus|Le tunnel de la Mersey|Il est ouvert depuis 1994 et mesure environ 50 kilomètres.
Quel inventeur serbo-américain a défendu le courant alternatif ?|Nikola Tesla|Thomas Edison|Guglielmo Marconi|Heinrich Hertz|Une célèbre marque de voitures électriques porte son nom.
Qui a fait progresser la radio sans fil et traversé l’Atlantique avec un signal ?|Guglielmo Marconi|Alexander Bell|Samuel Morse|Louis Lumière|Il a reçu le prix Nobel de physique en 1909.
Qui a fait breveter le téléphone en 1876 ?|Alexander Graham Bell|Thomas Edison|Samuel Morse|Guglielmo Marconi|L’Italien Antonio Meucci y avait travaillé avant lui.
Quel Français a donné son nom à la conservation par chauffage ?|Louis Pasteur|Nicolas Appert|Antoine Lavoisier|Pierre Curie|La pasteurisation tue les microbes du lait en le chauffant sans le faire bouillir.
Qui a inventé la conserve alimentaire ?|Nicolas Appert|Louis Pasteur|Auguste Escoffier|Antoine Parmentier|Il l’a mise au point vers 1795, pour nourrir les armées notamment.
Qui a fait accepter la pomme de terre aux Français ?|Parmentier|Vatel|Escoffier|Appert|Il faisait garder ses champs de jour pour donner envie de les piller la nuit.
Qui a inventé le premier vaccin, contre la variole ?|Edward Jenner|Louis Pasteur|Robert Koch|Alexander Fleming|Le mot vaccin vient de la vache, dont il utilisait une maladie bénigne.
Quelle marque a pour mascotte un bonhomme de pneus ?|Michelin|Goodyear|Pirelli|Dunlop|Il s’appelle Bibendum et date de 1898.
Quel objet Marcel Bich a-t-il rendu célèbre et bon marché ?|Le stylo à bille|Le briquet à essence|La montre|Le rasoir électrique|Il a retiré le h de son nom pour créer la marque Bic.
Quel tissu bleu a rendu Levi Strauss célèbre ?|Le denim|La soie|Le velours|Le lin|Le mot viendrait de « de Nîmes ».
Quel véhicule Karl Benz a-t-il fait breveter en 1886 ?|L’automobile à essence|La bicyclette|Le tramway|L’avion|Sa femme Bertha a fait le premier long trajet, sans le prévenir.
Quel moteur de recherche porte un nom proche d’un nombre immense ?|Google|Yahoo|Bing|Qwant|Un « gogol » est un 1 suivi de cent zéros.
Qui a lancé Facebook depuis Harvard ?|Mark Zuckerberg|Elon Musk|Jeff Bezos|Bill Gates|C’était en 2004, et le site était réservé aux étudiants.
Quelle entreprise Jeff Bezos a-t-il créée ?|Amazon|eBay|Google|Netflix|Au début, en 1994-1995, elle ne vendait que des livres.
Que signifie « USB », la prise des ordinateurs ?|Une connexion universelle|Une batterie|Une image|Un mot de passe|En anglais, « Universal Serial Bus ».
Quel véhicule les frères Wright ont-ils fait voler en 1903 ?|Un avion à moteur|Un hélicoptère|Un dirigeable|Une fusée|Le premier vol a duré douze secondes, en Caroline du Nord.`,
/* Nature */
nature:`Quel arbre produit des glands ?|Le chêne|Le hêtre|L’orme|Le bouleau|Les écureuils et les geais en oublient, et de nouveaux arbres poussent.
Quel arbre produit des marrons d’Inde ?|Le marronnier|Le châtaignier|Le noyer|Le platane|Ces marrons-là sont toxiques. Ceux qu’on mange sont des châtaignes.
Quel arbre a une écorce blanche ?|Le bouleau|Le chêne|L’if|Le noyer|Cette couleur le protège du soleil d’hiver.
Quel conifère perd ses aiguilles en hiver ?|Le mélèze|Le sapin|Le cèdre|L’épicéa|Ses aiguilles deviennent dorées à l’automne.
Quel arbre géant d’Afrique a un tronc énorme ?|Le baobab|Le séquoia|L’eucalyptus|Le teck|Il peut stocker de grandes quantités d’eau dans son tronc.
Quel arbre peut dépasser cent mètres de haut ?|Le séquoia|Le chêne|L’olivier|Le bouleau|Le plus haut connu, Hyperion, mesure environ 116 mètres.
De quel arbre vient le liège ?|Du chêne-liège|Du pin|Du peuplier|Du cerisier|On récolte l’écorce tous les neuf ans environ, sans couper l’arbre.
De quel arbre vient la sève du sirop canadien ?|L’érable|Le bouleau|Le hêtre|Le frêne|Il faut environ 40 litres de sève pour un litre de sirop.
Quel insecte pollinise les fleurs et fait du miel ?|L’abeille|La guêpe|Le frelon|Le taon|Une ouvrière produit moins d’une cuillère à café de miel dans sa vie.
Quel pigment rend les feuilles vertes ?|La chlorophylle|La mélanine|Le carotène|L’hémoglobine|À l’automne, elle disparaît et laisse voir les jaunes et les oranges.
Quelle fleur se tourne vers le soleil ?|Le tournesol|La tulipe|Le lilas|L’iris|Une fois adulte, il reste tourné vers l’est.
Quelle fleur est le symbole des Pays-Bas ?|La tulipe|La rose|Le lys|L’œillet|Elle vient d’Asie et est arrivée en Europe au XVIe siècle.
Quelle fleur blanche se trouve en haute montagne ?|L’edelweiss|Le nénuphar|Le lotus|Le dahlia|Ses poils blancs la protègent du froid et du soleil.
De quelle fleur extrait-on le safran ?|Le crocus|La jonquille|La pensée|Le souci|Chaque fleur ne donne que trois petits filaments rouges.
Quelle plante pique quand on la touche ?|L’ortie|La fougère|La menthe|Le trèfle|Ses poils se cassent comme du verre et injectent un liquide irritant.
Quelle plante carnivore se referme sur les insectes ?|La dionée|Le nénuphar|L’orchidée|Le cactus|Elle se ferme quand on touche ses poils deux fois de suite.
De quelle plante vient la vanille ?|D’une orchidée|D’un palmier|D’un cactus|D’un bambou|Hors du Mexique, on doit polliniser ses fleurs à la main.
Où pousse la pomme de terre ?|Sous terre|Sur un arbre|Sur une liane|Dans l’eau|C’est un tubercule, une réserve de la plante, et non une racine.
Où pousse l’arachide ?|Sous terre|Sur un arbre|Dans l’eau|Sur un cactus|Après la fleur, la tige s’enfonce dans la terre pour y former la gousse.
Quel champignon rouge à points blancs est toxique ?|L’amanite tue-mouches|Le cèpe|La girolle|La morille|C’est le champignon des contes et des jeux vidéo.
Quel champignon les cochons aidaient-ils à trouver ?|La truffe|Le pleurote|Le cèpe|Le bolet|On préfère les chiens aujourd’hui, car ils ne la mangent pas.
Quel nuage annonce l’orage ?|Le cumulonimbus|Le cirrus|Le stratus|L’altocumulus|Il peut dépasser dix kilomètres de haut.
Combien de couleurs compte l’arc-en-ciel selon la tradition ?|Sept|Cinq|Six|Neuf|Newton en a retenu sept, comme les notes de musique.
Quelle couleur est tout en haut de l’arc-en-ciel ?|Le rouge|Le violet|Le vert|Le jaune|Le violet est tout en bas.
Quel vent froid souffle dans la vallée du Rhône ?|Le mistral|Le sirocco|Le foehn|L’alizé|Il peut souffler à plus de 100 km/h.
Quel vent chaud vient du Sahara ?|Le sirocco|Le mistral|La tramontane|La bise|Il apporte parfois en Europe un sable rougeâtre.
Comment appelle-t-on la glace qui pend d’un toit ?|Une stalactite|Une stalagmite|Une congère|Un névé|C’est le même mot que dans les grottes, où elle est en calcaire.
Qu’est-ce qui monte du sol dans une grotte ?|Les stalagmites|Les stalactites|Les icebergs|Les dunes|Astuce : la stalagmite monte, la stalactite tombe.
Comment appelle-t-on une forêt de palétuviers au bord de l’eau ?|Une mangrove|Une toundra|Une garrigue|Une steppe|Ses racines protègent les côtes et abritent les jeunes poissons.
Comment appelle-t-on un anneau de corail autour d’un lagon ?|Un atoll|Un fjord|Un delta|Un isthme|Il se forme autour d’un volcan qui s’enfonce peu à peu.
Comment appelle-t-on une vallée glaciaire envahie par la mer ?|Un fjord|Un atoll|Un delta|Un canyon|La Norvège en compte plus d’un millier.
Au large de quel pays se trouve la Grande Barrière de corail ?|L’Australie|L’Indonésie|Le Mexique|Madagascar|Elle s’étend sur environ 2 300 kilomètres.
Quelle forêt est la plus grande forêt tropicale ?|L’Amazonie|La forêt du Congo|La forêt de Bornéo|La forêt noire|Elle s’étend sur neuf pays et territoires, surtout au Brésil.
Quel canyon le fleuve Colorado a-t-il creusé ?|Le Grand Canyon|Les gorges du Verdon|Bryce Canyon|Le canyon de Colca|Il descend jusqu’à environ 1 800 mètres de profondeur.
Dans quel département se trouvent surtout les gorges du Verdon, avec le Var ?|Les Alpes-de-Haute-Provence|La Drôme|L’Ardèche|La Lozère|La rivière y a creusé des falaises qui atteignent 700 mètres.
Quelle dune géante se trouve près d’Arcachon ?|La dune du Pilat|La dune de Bray|La dune Marchand|La dune de Merzouga|C’est la plus haute dune d’Europe, avec environ 100 mètres.
Quel jour est le plus long de l’année dans l’hémisphère Nord ?|Le solstice d’été|L’équinoxe de printemps|Le 15 août|Le solstice d’hiver|Il tombe vers le 21 juin.
Quel oiseau migrateur annonce le printemps ?|L’hirondelle|Le moineau|La pie|Le pigeon|Elle revient d’Afrique après un voyage de milliers de kilomètres.
Quel arbre donne des olives ?|L’olivier|Le figuier|Le palmier|Le cyprès|Certains oliviers de Méditerranée auraient plus de mille ans.
Quel arbre produit des pommes de pin ?|Le pin|Le chêne|Le hêtre|L’orme|Elles s’ouvrent quand il fait sec et se ferment à l’humidité.
Quel arbre pleureur pousse souvent au bord de l’eau ?|Le saule|Le sapin|Le hêtre|Le platane|L’aspirine vient à l’origine d’une substance de son écorce.
Quel fruit vient du châtaignier ?|La châtaigne|La noisette|La noix|Le gland|Sa coque piquante s’appelle une bogue.
Quelle fleur jaune devient une boule de graines qu’on souffle ?|Le pissenlit|Le bouton-d’or|La jonquille|Le mimosa|Son nom vient de son effet diurétique : « pisse en lit » !
Quelle fleur rouge pousse souvent dans les champs de blé ?|Le coquelicot|La tulipe|La rose|Le géranium|Les Britanniques la portent en mémoire de la Première Guerre mondiale.
Quelle fleur violette est cultivée en Provence pour son parfum ?|La lavande|La violette|L’iris|Le lilas|Les champs fleurissent surtout de fin juin à début août.
Quelle roche en fusion sort d’un volcan ?|La lave|Le granit|Le calcaire|L’argile|Sous terre, on l’appelle le magma.
Quel phénomène suit l’éclair ?|Le tonnerre|L’arc-en-ciel|La grêle|Le givre|Trois secondes d’écart font environ un kilomètre de distance.
Comment appelle-t-on une énorme vague causée par un séisme ?|Un tsunami|Un cyclone|Une marée|Un mascaret|En pleine mer, elle passe presque inaperçue mais file très vite.
Comment appelle-t-on un bloc de glace qui flotte en mer ?|Un iceberg|Un glacier|Une banquise|Un névé|Environ 90 % de sa masse se cache sous l’eau.
Comment appelle-t-on l’endroit où un fleuve prend naissance ?|La source|L’embouchure|Le confluent|Le delta|L’embouchure, elle, est l’endroit où il se jette dans la mer.
Quel animal des montagnes hiberne dans un terrier ?|La marmotte|Le renard|Le chamois|Le bouquetin|Son cœur ralentit alors à quelques battements par minute.
Que devient le têtard en grandissant ?|Une grenouille|Un poisson|Un lézard|Une anguille|Il perd sa queue et gagne quatre pattes.`};
const QZ_CHOIX=Object.values(QZ_THEMES).join('\n');
const QZ_ECLAIR=`Une araignée est un insecte.|f|Elle a huit pattes, alors qu’un insecte en a six. C’est un arachnide.
La tomate est un fruit au sens botanique.|v|Elle naît de la fleur et contient les graines. En cuisine, on la traite en légume.
La Grande Muraille de Chine se voit à l’œil nu depuis la Lune.|f|Elle est longue mais bien trop étroite. Les astronautes l’ont confirmé.
Le Groenland appartient au royaume du Danemark.|v|Il a pourtant son propre gouvernement et se trouve près du Canada.
Les chauves-souris sont des mammifères.|v|Elles ont des poils et allaitent leurs petits.
Un jour sur Vénus dure plus longtemps qu’une année sur Vénus.|v|Vénus tourne sur elle-même en 243 jours terrestres et autour du Soleil en 225.
Le son voyage plus vite que la lumière.|f|La lumière est près d’un million de fois plus rapide : on voit l’éclair avant d’entendre le tonnerre.
Napoléon est né en Corse.|v|Il est né à Ajaccio le 15 août 1769.
Les manchots vivent au pôle Nord.|f|Ils vivent dans l’hémisphère Sud. Au nord, on trouve les pingouins, qui volent.
La Suisse fait partie de l’Union européenne.|f|Elle est entourée de pays membres, mais n’a jamais adhéré.
Le miel se conserve très longtemps sans s’abîmer.|v|Il contient trop peu d’eau pour que les microbes s’y développent.
Les requins ont des os.|f|Leur squelette est en cartilage, comme le bout de notre nez.
L’Écosse a la licorne pour animal emblématique.|v|Elle figure sur les armoiries royales, face au lion anglais.
La tour Eiffel devait être démontée au bout de vingt ans.|v|Son rôle d’antenne pour la radio l’a sauvée.
Les escargots ont des dents.|v|Ils en ont des milliers, minuscules, sur une sorte de langue râpeuse.
Le cerveau humain n’utilise que 10 % de ses capacités.|f|Les images du cerveau montrent que toutes ses zones servent.
L’Islande n’a pas de forêt du tout.|f|Les forêts couvrent environ 2 % du pays, surtout des bouleaux.
La banane pousse sur un arbre au tronc de bois.|f|Le bananier est une herbe géante, et son « tronc » est fait de feuilles enroulées.
L’eau de mer gèle à une température plus basse que l’eau douce.|v|Le sel abaisse ce point à environ −2 °C.
Mozart était italien.|f|Il est né à Salzbourg, aujourd’hui en Autriche.
Le Nil coule vers le nord.|v|Il naît au cœur de l’Afrique et finit dans la Méditerranée.
Un groupe sanguin peut être AB négatif.|v|C’est l’un des groupes les plus rares.
Les crocodiles peuvent tirer la langue.|f|Une membrane la retient au fond de la gueule.
La capitale de la Nouvelle-Zélande est Auckland.|f|C’est Wellington. Auckland est la plus grande ville.
Le mot « robot » vient du tchèque.|v|Karel Čapek l’a utilisé dans une pièce de 1920. « Robota » veut dire corvée.
Les koalas sont des ours.|f|Ce sont des marsupiaux, plus proches des kangourous.
La Russie touche la Norvège.|v|Leur frontière mesure près de 200 kilomètres, tout au nord.
Une olympiade dure deux ans.|f|C’est la période de quatre ans entre deux Jeux d’été.
L’hippopotame est surtout herbivore.|v|Il broute surtout la nuit, plusieurs dizaines de kilos d’herbe.
Le diamant est fait de carbone.|v|Comme la mine d’un crayon, mais avec des atomes rangés autrement.
Les papillons goûtent avec leurs pattes.|v|Cela les aide à reconnaître la bonne plante pour pondre.
Jules César a été empereur romain.|f|Il a été dictateur. Le premier empereur fut Auguste, son fils adoptif.
Le violon est un instrument à vent.|f|C’est un instrument à cordes frottées.
La Joconde est peinte sur du bois.|v|Léonard de Vinci a choisi un panneau de peuplier.
Les flamants roses naissent roses.|f|Ils naissent gris. La couleur vient des algues et crevettes qu’ils mangent.
L’Angleterre a déjà gagné la Coupe du monde de football masculine.|v|C’était en 1966, chez elle, contre l’Allemagne de l’Ouest.
La mer Morte est en réalité un lac.|v|Elle est si salée qu’on y flotte sans effort.
Le homard a le sang bleu.|v|Il transporte l’oxygène avec du cuivre, et non avec du fer.
Le Sahara est le plus grand désert du monde, déserts froids compris.|f|C’est le plus grand désert chaud. L’Antarctique le dépasse.
L’Australie est plus large que la Lune.|v|Environ 4 000 kilomètres d’ouest en est, contre 3 474 de diamètre pour la Lune.
Le Canada compte plus de lacs que n’importe quel autre pays.|v|Il en compte bien plus d’un million en incluant les petits.
La Turquie a pour capitale Istanbul.|f|C’est Ankara, depuis 1923.
Le Vatican est un État indépendant.|v|Il l’est depuis les accords du Latran, en 1929.
Monaco est plus grand que Paris.|f|Il mesure environ 2 km², contre 105 pour Paris.
L’Alaska appartient au Canada.|f|Les États-Unis l’ont acheté à la Russie en 1867.
Le mont Blanc dépasse 4 000 mètres.|v|Il atteint environ 4 806 mètres.
L’Égypte est en Afrique.|v|Sa péninsule du Sinaï, elle, se trouve en Asie.
Le Chili et le Brésil ont une frontière commune.|f|C’est l’un des deux seuls pays d’Amérique du Sud sans frontière avec le Brésil, avec l’Équateur.
La Loire se jette dans la Méditerranée.|f|Elle rejoint l’Atlantique à Saint-Nazaire.
Le Rhin passe par Strasbourg.|v|Il y marque la frontière avec l’Allemagne.
La Réunion se trouve dans l’océan Indien.|v|Elle est à l’est de Madagascar.
La Martinique se trouve dans l’océan Pacifique.|f|Elle est entre la mer des Caraïbes et l’Atlantique.
Le Danube est plus long que la Seine.|v|Il mesure environ 2 850 kilomètres, contre 777 pour la Seine.
L’Irlande du Nord fait partie du Royaume-Uni.|v|Le reste de l’île forme un pays indépendant, membre de l’Union européenne.
La mer Caspienne communique directement avec l’océan.|f|C’est une mer fermée, souvent considérée comme le plus grand lac du monde.
Il existe une ville nommée Paris au Texas.|v|Elle a même sa petite tour Eiffel, coiffée d’un chapeau de cow-boy.
Le Japon est un archipel.|v|Il compte des milliers d’îles, dont quatre principales.
La Finlande a une frontière avec la Russie.|v|Elle mesure environ 1 300 kilomètres.
L’Autriche a un accès à la mer.|f|Elle est entourée de huit pays.
Le Luxembourg est membre de l’Union européenne.|v|C’est même l’un des six pays fondateurs.
Madagascar est la plus grande île du monde.|f|C’est le Groenland. Madagascar est la quatrième.
Le lac Titicaca se trouve entre le Pérou et la Bolivie.|v|Il se trouve à environ 3 800 mètres d’altitude.
Le drapeau de la Suisse est carré.|v|Avec celui du Vatican, c’est le seul drapeau d’État carré.
L’Équateur doit son nom à la ligne de l’équateur.|v|La ligne passe tout près de Quito, sa capitale.
Le fleuve Amazone se jette dans le Pacifique.|f|Il naît près du Pacifique, mais traverse le continent jusqu’à l’Atlantique.
Une pieuvre a trois cœurs.|v|Elle a aussi le sang bleu et neuf centres nerveux.
Une vache a un estomac à quatre poches.|v|La panse, le bonnet, le feuillet et la caillette.
Un escargot peut se déplacer sur une lame de rasoir sans se couper.|v|Son mucus et son pied souple le protègent.
Les poissons rouges ont une mémoire de trois secondes.|f|Des expériences montrent qu’ils retiennent des choses pendant des mois.
Les autruches enfouissent la tête dans le sable quand elles ont peur.|f|Elles se couchent au sol ou penchent la tête vers leurs œufs, d’où la légende.
Les chats voient dans le noir total.|f|Il leur faut un peu de lumière, mais bien moins qu’à nous.
Les taureaux sont énervés par la couleur rouge.|f|Ils la distinguent mal. C’est le mouvement de la cape qui les excite.
Les girafes ont le même nombre de vertèbres au cou que nous.|v|Sept, comme presque tous les mammifères, mais très longues.
La langue de la baleine bleue peut peser autant qu’un éléphant.|v|Elle pèse plusieurs tonnes, à peu près comme un petit éléphant d’Asie.
Les fourmis dorment.|v|Elles enchaînent des centaines de siestes d’environ une minute.
Un cafard peut vivre plusieurs jours sans tête.|v|Il respire par le corps, pas par la tête. Il finit par mourir de soif.
Le crapaud est le mâle de la grenouille.|f|Ce sont des animaux différents, et chacun a ses mâles et ses femelles.
Le hibou est le mâle de la chouette.|f|Ce sont des oiseaux différents. Le hibou a des plumes dressées en aigrettes.
Les dauphins dorment avec une moitié du cerveau éveillée.|v|Ils doivent remonter respirer sans jamais dormir tout à fait.
Le panda roux est un bébé panda géant.|f|C’est une espèce à part, plus proche du raton laveur.
Un ours polaire peut croiser un manchot dans la nature.|f|L’ours vit au nord et le manchot au sud.
Les serpents ont des paupières.|f|Une écaille transparente protège leurs yeux, toujours ouverts.
Les chevaux peuvent dormir debout.|v|Leurs articulations se verrouillent. Ils se couchent pour le sommeil profond.
Le lama crache quand il est contrarié.|v|C’est surtout un message envoyé aux autres lamas.
Le colibri peut voler sur place.|v|Il peut même voler en arrière.
Les moustiques mâles piquent les humains.|f|Seule la femelle pique, car il lui faut du sang pour ses œufs.
Le dragon de Komodo est un vrai animal.|v|C’est le plus grand lézard du monde, il peut atteindre trois mètres.
La licorne de mer, ou narval, a une longue dent.|v|Cette dent en spirale peut dépasser deux mètres.
Une coccinelle a autant de points que d’années.|f|Le nombre de points dépend de l’espèce.
Les hippocampes mâles portent les petits.|v|La femelle dépose ses œufs dans la poche du mâle.
Les éléphants savent sauter à pieds joints.|f|Ils sont trop lourds et gardent toujours une patte au sol.
Le tigre a des rayures aussi sur la peau.|v|Si on le rasait, on les verrait encore.
Les loups hurlent seulement à la pleine lune.|f|Ils hurlent pour se retrouver et marquer leur territoire.
Le castor a les dents orange.|v|Leur émail contient du fer, qui les rend très solides.
Certaines tortues vivent plus de cent ans.|v|Jonathan, une tortue de l’île de Sainte-Hélène, serait née vers 1832.
Les os d’un bébé sont plus nombreux que ceux d’un adulte.|v|Il en a près de 300. Beaucoup se soudent pour arriver à 206.
Le cœur se trouve complètement à droite.|f|Il est presque au centre, un peu décalé à gauche.
Les ongles continuent vraiment à pousser après la mort.|f|C’est la peau qui se rétracte et donne cette impression.
On peut éternuer en gardant les yeux ouverts.|v|C’est un réflexe de les fermer, mais on peut lui résister.
Le sang dans nos veines est bleu.|f|Il est toujours rouge. La peau filtre la lumière et le fait paraître bleu.
L’estomac contient de l’acide.|v|L’acide chlorhydrique y aide à digérer et tue des microbes.
Le fémur est l’os le plus long du corps.|v|Il représente environ un quart de notre taille.
Se raser rend les poils plus épais.|f|Le poil coupé net paraît plus dur, mais il n’a pas changé.
La langue est divisée en zones qui ne sentent qu’un seul goût.|f|Toutes les zones de la langue sentent tous les goûts.
Craquer ses doigts donne forcément de l’arthrose.|f|Le bruit vient d’une bulle de gaz. Aucune étude n’a montré de lien.
Le corps humain contient plus d’eau que de graisse.|v|L’eau représente environ 60 % du poids d’un adulte.
On a chacun des empreintes digitales différentes, même entre jumeaux.|v|Elles se forment avant la naissance, en partie au hasard.
On perd toute sa chaleur par la tête.|f|La tête n’en perd qu’environ 10 %, à peu près comme sa part de peau.
L’intestin grêle est plus long que le gros intestin.|v|Environ six mètres contre un mètre et demi. « Gros » parle de sa largeur.
Le foie peut se régénérer en partie.|v|Il peut retrouver sa taille après avoir été coupé en partie.
La Terre est parfaitement ronde.|f|Elle est un peu aplatie aux pôles et gonflée à l’équateur.
Saturne est moins dense que l’eau.|v|Dans une baignoire assez grande, elle flotterait !
Il y a du son dans le vide spatial.|f|Il faut de la matière, comme l’air, pour transporter le son.
Le Soleil est une étoile.|v|C’est une étoile de taille moyenne, âgée d’environ 4,6 milliards d’années.
La Lune produit sa propre lumière.|f|Elle renvoie seulement celle du Soleil.
On voit toujours la même face de la Lune depuis la Terre.|v|Elle tourne sur elle-même exactement en un tour de la Terre.
Mars a des calottes glaciaires.|v|Elles sont faites de glace d’eau et de glace carbonique.
Les empreintes de pas laissées sur la Lune y sont encore.|v|Sans vent ni pluie, elles peuvent durer des millions d’années.
Jupiter est une planète rocheuse.|f|C’est une géante faite surtout d’hydrogène et d’hélium.
La foudre peut tomber deux fois au même endroit.|v|La tour Eiffel est touchée plusieurs fois par an.
La foudre est plus chaude que la surface du Soleil.|v|L’air peut y atteindre environ 30 000 °C, contre 5 500 pour le Soleil.
Le verre est fabriqué à partir de sable.|v|Le sable est fondu à très haute température avec d’autres minéraux.
L’or rouille.|f|L’or ne s’oxyde pas. La rouille ne concerne que le fer.
L’eau chaude et l’eau froide ont toujours la même densité.|f|L’eau chaude est un peu plus légère et monte.
La glace flotte parce qu’elle est moins dense que l’eau.|v|L’eau est l’un des rares liquides à gonfler en gelant.
Un kilo de plumes pèse moins qu’un kilo de plomb.|f|Un kilo est un kilo ! Les plumes prennent juste plus de place.
Le zéro est un nombre pair.|v|Il se divise par deux sans reste.
Le chiffre 1 est un nombre premier.|f|Un nombre premier a exactement deux diviseurs. Le 1 n’en a qu’un.
Un carré est aussi un rectangle.|v|Il a bien quatre angles droits, avec en plus quatre côtés égaux.
L’acier est un alliage de fer et de carbone.|v|Il contient en général moins de 2 % de carbone.
Le bronze contient du cuivre.|v|On y ajoute surtout de l’étain.
Le platine est un gaz.|f|C’est un métal précieux, plus dense que l’or.
L’ambre est une résine fossile.|v|On y trouve parfois des insectes vieux de millions d’années.
La perle naturelle est fabriquée par un mollusque.|v|L’huître enrobe de nacre un intrus entré dans sa coquille.
Napoléon a gagné la bataille de Waterloo.|f|Il y fut battu le 18 juin 1815 par les Anglais et les Prussiens.
Napoléon a gagné la bataille d’Austerlitz.|v|C’était le 2 décembre 1805, un an jour pour jour après son sacre.
Napoléon était minuscule pour son époque.|f|Il mesurait environ 1,69 mètre, plus que la moyenne de l’époque.
Les Vikings portaient des casques à cornes au combat.|f|L’image vient surtout des opéras du XIXe siècle.
Christophe Colomb a découvert l’Australie.|f|Il a atteint l’Amérique en 1492 et n’est jamais allé en Océanie.
La guerre de Cent Ans a duré exactement cent ans.|f|Elle a duré 116 ans, de 1337 à 1453.
Louis XIV est devenu roi à quatre ans.|v|Sa mère, Anne d’Autriche, a gouverné en attendant.
Marie Curie est née en Pologne.|v|Elle a nommé un élément « polonium » en l’honneur de son pays.
Cléopâtre a vécu plus près de nous que de la construction de la pyramide de Khéops.|v|Environ 2 500 ans la séparent de Khéops, et 2 050 de nous.
Le Titanic a coulé pendant son premier voyage.|v|Il a coulé quatre jours après son départ de Southampton.
La guillotine a été utilisée en France jusqu’en 1977.|v|La peine de mort a été abolie quatre ans plus tard.
Jeanne d’Arc a été brûlée à Rouen.|v|C’était le 30 mai 1431, sur la place du Vieux-Marché.
La Bastille était une prison.|v|Il n’y restait que sept prisonniers le 14 juillet 1789.
Les Gaulois construisaient des menhirs.|f|Les menhirs ont été dressés des milliers d’années avant eux.
Charlemagne a inventé l’école.|f|Il a encouragé les écoles, mais elles existaient déjà dans l’Antiquité.
Les pyramides d’Égypte ont été bâties par les Romains.|f|Les Égyptiens les ont bâties plus de 2 000 ans avant l’arrivée des Romains.
La statue de la Liberté a d’abord été montée à Paris.|v|On l’a démontée en 350 morceaux pour lui faire traverser l’océan.
Einstein était nul en maths à l’école.|f|Il maîtrisait déjà des maths très avancées à quinze ans.
Le Royaume-Uni a eu un roi nommé George VI.|v|C’était le père d’Élisabeth II, héros du film « Le Discours d’un roi ».
Molière est mort sur scène, en plein milieu d’une réplique.|f|Il a eu un malaise pendant la pièce, mais il est mort chez lui peu après.
Christophe Colomb était un marin génois.|v|Il naviguait toutefois au service de l’Espagne.
Paris s’appelait autrefois Lutèce.|v|La ville tient son nom actuel du peuple gaulois des Parisii.
Le premier marathon moderne a eu lieu à Athènes en 1896.|v|C’est un berger grec, Spyridon Louis, qui l’a gagné.
La Première Guerre mondiale a commencé en 1914.|v|L’assassinat de l’archiduc François-Ferdinand l’a déclenchée.
John Lennon était membre des Beatles.|v|Avec Paul McCartney, George Harrison et Ringo Starr.
La trompette fait partie des cuivres.|v|Ce qui compte, c’est que le son naît de la vibration des lèvres.
Le piano a 88 touches en général.|v|Cinquante-deux blanches et trente-six noires.
Beethoven était aveugle.|f|Il était sourd et composait en entendant la musique dans sa tête.
Mozart a composé dès l’enfance.|v|Il aurait écrit ses premiers morceaux vers cinq ans.
La flûte traversière est classée parmi les bois.|v|Elle était autrefois en bois, et le classement est resté.
Une blanche dure deux fois plus longtemps qu’une noire.|v|La blanche vaut deux temps et la noire un seul.
Le violoncelle est plus petit que le violon.|f|Il est bien plus grand, et on le tient entre les genoux.
Édith Piaf était surnommée « la Môme ».|v|Ce surnom veut dire « la gamine » en argot.
Le reggae est né au Brésil.|f|Il est né en Jamaïque à la fin des années 1960.
ABBA est un groupe norvégien.|f|Il est suédois, même si la chanteuse Frida est née en Norvège.
Le ukulélé a normalement quatre cordes.|v|Il vient d’Hawaï, inspiré d’une petite guitare portugaise.
« Carmen » se passe en Espagne.|v|L’histoire se passe à Séville et dans ses environs.
Vincent van Gogh a vendu des centaines de tableaux de son vivant.|f|On n’est sûr que de quelques ventes, dont « La Vigne rouge ».
Léonard de Vinci est mort en France.|v|Il est mort à Amboise en 1519, invité par François Ier.
La Vénus de Milo a perdu ses bras.|v|On ne sait pas exactement quelle était leur position.
Le musée du Louvre était un palais royal.|v|Les rois l’ont habité jusqu’à ce que Louis XIV préfère Versailles.
Pablo Picasso était portugais.|f|Il était espagnol, né à Malaga en 1881.
Le jaune et le bleu donnent du orange.|f|Ils donnent du vert. Pour l’orange, il faut du jaune et du rouge.
Victor Hugo a écrit « Notre-Dame de Paris ».|v|Le succès du roman, en 1831, a aidé à sauver la cathédrale.
Sherlock Holmes habite au 221B Baker Street.|v|Un musée occupe aujourd’hui cette adresse à Londres.
« Les Trois Mousquetaires » a été écrit par Balzac.|f|C’est Alexandre Dumas, en 1844.
Agatha Christie a créé Miss Marple.|v|Cette vieille dame anglaise résout les crimes en observant son village.
Pinocchio est un conte italien.|v|Carlo Collodi l’a publié à partir de 1881.
Jules Verne a écrit « Le Tour du monde en quatre-vingts jours ».|v|Phileas Fogg y gagne son pari grâce au décalage horaire.
Roméo et Juliette vivent à Vérone.|v|On y visite encore un « balcon de Juliette », ajouté au XXe siècle.
Frankenstein est le nom du monstre dans le roman.|f|C’est le nom du savant. La créature n’a pas de nom.
Harry Potter a une cicatrice en forme d’éclair.|v|Elle vient du sort lancé par Voldemort quand il était bébé.
La baguette magique d’Harry Potter contient une plume de phénix.|v|Celle de Voldemort contient une plume du même oiseau.
Tintin apparaît d’abord dans un voyage au pays des Soviets.|v|L’histoire est parue à partir de janvier 1929.
Hergé était belge.|v|Son nom vient des initiales de Georges Remi inversées : R, G.
Astérix a été créé par Goscinny et Uderzo.|v|Il est apparu dans le journal « Pilote » en 1959.
Le chien d’Obélix s’appelle Milou.|f|C’est Idéfix. Milou est le chien de Tintin.
Mickey a une queue.|v|Walt Disney l’a imaginée longue et fine.
Donald porte un pantalon.|f|Il porte une vareuse et un béret de marin, mais rien en bas.
Bambi est une biche femelle.|f|C’est un mâle, qui devient un grand cerf.
Pixar a créé « Toy Story ».|v|C’est le premier long métrage du studio, sorti en 1995.
Dark Vador dit exactement « Luke, je suis ton père » dans la version anglaise.|f|Il dit « No, I am your father », « Non, je suis ton père ».
E.T. veut téléphoner à la maison.|v|Le film de Steven Spielberg est sorti en 1982.
Le film « Titanic » a gagné onze Oscars.|v|C’est le record, partagé avec « Ben-Hur » et « Le Seigneur des anneaux 3 ».
Charlie Chaplin a joué dans des films muets.|v|Son personnage de Charlot est né en 1914.
Alfred Hitchcock apparaît souvent dans ses propres films.|v|On le voit par exemple rater un bus dans « La Mort aux trousses ».
Homer Simpson travaille dans une centrale nucléaire.|v|Il y est inspecteur de la sécurité, ce qui n’est pas rassurant.
Bob l’éponge vit dans une pomme de pin.|f|Il vit dans un ananas, avec son escargot Gary.
Pikachu est de type eau.|f|Il est de type électrique.
Mario est apparu dans le jeu « Donkey Kong ».|v|C’était en 1981, et il s’appelait encore Jumpman.
Le jeu d’échecs a été inventé aux États-Unis.|f|Il vient d’Inde, puis a voyagé par la Perse.
Un échiquier compte 32 cases noires.|v|Et 32 blanches, soit 64 en tout.
Au poker, un full bat une couleur.|v|Le full réunit un brelan et une paire. Il est plus rare.
Au Monopoly classique, il y a quatre gares.|v|Dans la version française : Montparnasse, Lyon, Nord et Saint-Lazare.
Un dé classique a un total de 21 points.|v|1 + 2 + 3 + 4 + 5 + 6 = 21.
Le jeu de tarot français a 78 cartes.|v|Dont 21 atouts et l’Excuse.
Au bowling, un strike renverse toutes les quilles d’un coup.|v|Mais seulement dès la première boule. En deux boules, c’est un « spare ».
Les Jeux olympiques d’été ont lieu tous les deux ans.|f|Tous les quatre ans. Ceux d’hiver sont décalés de deux ans.
La France a gagné la Coupe du monde de football en 1998.|v|Elle a battu le Brésil 3 à 0 au Stade de France.
Un match de basket NBA se joue en quatre quarts-temps.|v|Chacun dure douze minutes.
Le golf a déjà été joué sur la Lune.|v|L’astronaute Alan Shepard y a frappé deux balles en 1971.
Au tennis, un set se gagne toujours en sept jeux.|f|Il faut en général six jeux, avec deux d’écart.
Le judo est né en Chine.|f|Jigorō Kanō l’a créé au Japon en 1882.
Le maillot vert du Tour de France récompense le meilleur grimpeur.|f|Il va au classement par points, souvent un sprinteur. Le grimpeur porte des pois.
Un ballon de rugby est ovale.|v|Il rappelle les vessies de porc utilisées à l’origine.
Le water-polo se joue à cheval.|f|Il se joue dans une piscine, à sept contre sept.
Un marathon mesure un peu plus de 42 kilomètres.|v|Exactement 42,195 kilomètres.
Le badminton se joue avec un volant.|v|Un smash peut le propulser à plus de 400 km/h.
La carotte rend les yeux capables de voir la nuit comme un chat.|f|Sa vitamine A est utile aux yeux, mais n’a rien de magique.
La cacahuète est une légumineuse, comme le haricot.|v|Sa gousse mûrit même sous terre.
La fraise est une vraie baie au sens botanique.|f|Les vrais fruits sont les petits grains à sa surface.
La banane est une baie au sens botanique.|v|Comme la tomate et le raisin, elle vient d’un seul ovaire de la fleur.
Le chocolat blanc contient du beurre de cacao.|v|Mais il ne contient pas de cacao en poudre, d’où sa couleur.
Le croissant a une lointaine origine autrichienne.|v|Il descend du « Kipferl » viennois, sans pâte feuilletée à l’époque.
Les frites ont été inventées en Chine.|f|Les Français et les Belges se disputent leur invention.
Le wasabi est une sorte de fromage.|f|C’est une plante dont on râpe la tige.
Le caviar est fait d’œufs de poisson.|v|Le vrai caviar vient de l’esturgeon.
Le piment se calme mieux avec du lait qu’avec de l’eau.|v|Une protéine du lait capture la molécule qui pique.
Le café contient de la caféine naturellement.|v|Elle protège la plante contre des insectes.
Le thé vert et le thé noir viennent de la même plante.|v|Les feuilles du thé noir sont simplement oxydées.
Le champagne est produit en Bourgogne.|f|Il vient de Champagne, autour de Reims et d’Épernay.
Les pâtes contiennent toujours des œufs.|f|Beaucoup de pâtes sèches ne contiennent que du blé dur et de l’eau.
Le sel conserve les aliments.|v|Il retire l’eau dont les microbes ont besoin.
La pizza Margherita porte les couleurs du drapeau italien.|v|Basilic vert, mozzarella blanche et tomate rouge.
Le vin rouge se fait avec du raisin blanc uniquement.|f|Il faut du raisin noir, dont la peau donne la couleur.
Le kiwi contient de la vitamine C.|v|Il en contient même plus que l’orange.
La vanille pousse sur une orchidée.|v|La gousse est le fruit de cette fleur.
La rhubarbe se mange par ses feuilles.|f|On mange les tiges. Les feuilles sont toxiques.
Le concombre est composé surtout d’eau.|v|Il en contient environ 95 %.
Les cactus ne fleurissent jamais.|f|Certains ne s’ouvrent qu’une seule nuit par an.
Le bambou peut pousser de plusieurs dizaines de centimètres par jour.|v|Certaines espèces ont été mesurées à près de 90 centimètres en un jour.
Le bambou est une herbe géante.|v|Il appartient à la même famille que le blé et le gazon.
On peut lire l’âge d’un arbre dans ses cernes.|v|Il en ajoute un par an, large ou étroit selon la météo.
Le muguet est toxique.|v|Même l’eau du vase peut être dangereuse.
Les champignons sont des plantes.|f|Ils forment un règne à part, plus proche des animaux.
La mousse pousse toujours uniquement au nord des arbres.|f|Elle pousse là où il fait humide, de tous les côtés parfois.
Un arc-en-ciel apparaît avec du soleil et de la pluie.|v|Pour le voir, il faut avoir le Soleil dans le dos.
Les nuages sont faits d’eau.|v|Ce sont de minuscules gouttes ou des cristaux de glace.
Un flocon de neige a le plus souvent six branches.|v|Cela vient de la façon dont les molécules d’eau s’assemblent.
Le mot « week-end » vient de l’anglais.|v|Les Québécois préfèrent dire « fin de semaine ».
Le mot « amour » est masculin au singulier et souvent féminin au pluriel.|v|Comme « délice » et « orgue ».
« Aujourd’hui » contient une apostrophe.|v|« Hui » voulait déjà dire « ce jour » en ancien français.
Le mot « oiseau » contient cinq voyelles différentes.|v|O, i, e, a et u. Et son s se prononce z !
L’espagnol et l’italien viennent du latin.|v|Comme le français, le portugais et le roumain.
L’arabe s’écrit de gauche à droite.|f|Il s’écrit de droite à gauche, mais les nombres se lisent de gauche à droite.
Le japonais utilise plusieurs systèmes d’écriture.|v|Les hiraganas, les katakanas et les kanjis, souvent mélangés.
L’espéranto est une langue inventée.|v|Un médecin polonais, Zamenhof, l’a publiée en 1887.
La lettre W est une voyelle en français.|f|C’est une consonne. Seules a, e, i, o, u et y sont des voyelles.
Le premier téléphone portable date des années 1970.|v|Le premier appel a été passé en 1973 à New York.
Bill Gates a cofondé Apple.|f|Il a cofondé Microsoft. Apple, c’est Steve Jobs et Steve Wozniak.
Le premier message électronique a été envoyé en 2005.|f|Il date de 1971. Ray Tomlinson y a utilisé le signe @.
Un mégaoctet est plus grand qu’un gigaoctet.|f|Un gigaoctet vaut environ mille mégaoctets.
Le code Morse utilise des points et des traits.|v|Les lettres les plus courantes ont les codes les plus courts.
La fermeture éclair existait avant la Seconde Guerre mondiale.|v|Sa forme moderne date des années 1910.
Le micro-ondes est né d’une découverte faite par hasard.|v|Une barre chocolatée aurait fondu dans la poche de l’ingénieur Percy Spencer.
La Tour de Pise penche depuis sa construction.|v|Elle a commencé à pencher avant même d’être finie, au XIIe siècle.
Le Concorde volait plus vite que le son.|v|Il volait à environ deux fois la vitesse du son.
L’autoroute française a une limite générale à 130 km/h par temps sec.|v|Elle descend à 110 km/h sous la pluie.
La boîte noire d’un avion est orange.|v|Cette couleur aide à la retrouver après un accident.
Au Royaume-Uni, on roule à gauche.|v|Environ un tiers de l’humanité vit dans un pays où l’on roule à gauche.
Au Japon, on roule à droite.|f|On y roule à gauche, comme au Royaume-Uni.
Les billets en euros sont faits en coton.|v|Le coton les rend plus solides que du papier ordinaire.
Un siècle dure cent ans.|v|Le XXIe siècle a commencé le 1er janvier 2001.
L’an 2000 était une année bissextile.|v|Il est divisible par 400.
L’année 1900 était une année bissextile.|f|Une année qui finit un siècle doit être divisible par 400.
Le vendredi 13 arrive au moins une fois par an.|v|Et au maximum trois fois.
La Saint-Valentin est le 14 février.|v|Au Japon, ce sont les femmes qui offrent du chocolat ce jour-là.
Les pharaons mettaient des momies de chats dans des tombes.|v|Les chats étaient liés à la déesse Bastet.
Cerbère est un chien à trois têtes.|v|Il garde l’entrée des enfers.
Dans la mythologie, Zeus est le fils de Poséidon.|f|Ce sont des frères, fils de Cronos.
Ulysse met vingt ans à rentrer chez lui, guerre comprise.|v|Dix ans de siège à Troie, puis dix ans de voyage.
Thor manie un marteau.|v|Il a donné son nom au jeudi anglais, « Thursday ».
Un éléphant peut attraper des coups de soleil.|v|Il se couvre de boue et de poussière pour se protéger.
Les vaches ont des dents du haut à l’avant, comme nous.|f|À la place, elles ont un bourrelet dur contre lequel elles coupent l’herbe.
Le cœur d’une crevette se trouve près de sa tête.|v|La tête et le thorax sont soudés, et le cœur est logé là.
Les abeilles meurent toujours quand elles piquent un autre insecte.|f|Leur dard reste coincé dans notre peau élastique, mais pas dans une carapace.
Les guêpes font du miel que l’on mange.|f|Elles se nourrissent de sucre et d’insectes, mais n’en font pas de réserves.
Une étoile de mer a un cerveau.|f|Elle a seulement un réseau de nerfs réparti dans ses bras.
Certains oiseaux ne savent pas voler.|v|C’est le cas de l’autruche, du manchot, du kiwi ou de l’émeu.
Le kangourou recule facilement en sautant.|f|Sa longue queue et ses grandes pattes l’en empêchent presque.
Un corbeau sait reconnaître un visage humain.|v|Il se souvient pendant des années de quelqu’un qui l’a embêté.
Les chiens voient seulement en noir et blanc.|f|Ils voient surtout les bleus et les jaunes, mais confondent rouge et vert.
Les chats retombent toujours sur leurs pattes, quelle que soit la hauteur.|f|Ils ont un très bon réflexe, mais se blessent souvent en tombant.
Le requin est un poisson.|v|Certaines espèces donnent pourtant naissance à des petits déjà formés.
La baleine est un poisson.|f|C’est un mammifère, qui respire avec des poumons.
Le plus petit pays du monde est Monaco.|f|C’est le Vatican. Monaco est le deuxième.
Le Portugal est à l’heure de Paris.|f|Il y est toujours une heure plus tôt.
La Corse est plus grande que la Sicile.|f|La Sicile est environ trois fois plus grande.
L’Afrique du Sud a trois capitales.|v|Pretoria, Le Cap et Bloemfontein se partagent les pouvoirs.
La France et les Pays-Bas ont une frontière terrestre commune.|v|Sur l’île de Saint-Martin, aux Antilles !
La France est le pays qui compte le plus de fuseaux horaires, avec l’outre-mer.|v|Elle en compte douze, un de plus que la Russie.
L’Australie a déjà perdu une guerre contre des oiseaux.|v|En 1932, l’armée a chassé des émeus, sans vraiment réussir.
Rome est plus au nord que New York.|v|New York est environ à la latitude de Naples, mais ses hivers sont bien plus froids.
La mer Rouge est rouge toute l’année.|f|Elle est bleue. Son nom vient peut-être d’algues qui rougissent parfois.
L’Antarctique appartient aux États-Unis.|f|Un traité signé en 1959 le réserve à la paix et à la science.
Un adulte a plus de 40 dents.|f|Il en a 32 avec les dents de sagesse.
Nos oreilles et notre nez paraissent plus grands avec l’âge.|v|Le cartilage et la peau s’affaissent avec la gravité.
Le cœur s’arrête quand on éternue.|f|Son rythme peut changer un peu, mais il ne s’arrête pas.
Le corps humain brille très faiblement dans le noir.|v|Cette lumière est environ mille fois trop faible pour nos yeux.
Un être humain peut vivre avec un seul rein.|v|Beaucoup de donneurs vivent ainsi en bonne santé.
Avaler un chewing-gum le garde sept ans dans le ventre.|f|Il n’est pas digéré, mais il ressort en quelques jours.
Lire dans le noir abîme définitivement les yeux.|f|Cela fatigue la vue, mais ne l’abîme pas pour de bon.
Il fait plus chaud l’été parce que la Terre est plus près du Soleil.|f|Elle en est même plus loin début juillet. C’est son inclinaison qui compte.
Un jour sur Mars dure presque autant que sur Terre.|v|Il dure environ 24 heures et 40 minutes.
Dans l’espace, les astronautes grandissent un peu.|v|Leur colonne s’étire de quelques centimètres, puis se tasse au retour.
Le Soleil est vert quand on le voit depuis l’espace.|f|Il paraît blanc, car il émet toutes les couleurs mélangées.
Il neige parfois dans le Sahara.|v|C’est rare, mais c’est arrivé plusieurs fois à Aïn Sefra, en Algérie.
L’eau pure conduit très bien l’électricité.|f|Ce sont les sels dissous dedans qui la rendent conductrice.
Le diamant peut brûler.|v|C’est du carbone : à plus de 700 °C dans l’air, il devient du gaz.
Le nombre pi s’arrête après un million de décimales.|f|Ses décimales ne finissent jamais et ne se répètent pas.
Il y a plus de façons de mélanger 52 cartes que d’atomes sur Terre.|v|C’est un nombre à 68 chiffres : votre mélange n’a sans doute jamais existé.
Dans un groupe de 23 personnes, deux ont une chance sur deux d’avoir le même anniversaire.|v|C’est le « paradoxe des anniversaires » : il y a 253 paires possibles.
Les derniers mammouths vivaient encore à l’époque des pharaons.|v|Des mammouths vivaient encore sur une île russe il y a 4 000 ans.
Les dinosaures et les humains ont vécu à la même époque.|f|Environ 65 millions d’années les séparent. Les oiseaux en descendent.
Vercingétorix a vaincu César à Gergovie.|v|Il a ensuite perdu à Alésia, la même année.
Marie-Antoinette a vraiment dit « qu’ils mangent de la brioche ».|f|Rousseau attribuait déjà la phrase à une princesse quand elle était enfant.
L’université d’Oxford est plus vieille que l’Empire aztèque.|v|On y enseignait déjà vers 1096. La capitale aztèque date de 1325.
Louis XVI a été le dernier roi de France.|f|Il y eut encore Louis XVIII, Charles X et Louis-Philippe.
Nintendo existait déjà au XIXe siècle.|v|Fondée en 1889, l’entreprise fabriquait des cartes à jouer.
La carotte a toujours été orange.|f|Les premières carottes cultivées étaient surtout violettes ou jaunes.
La noix de cajou pousse accrochée sous un fruit.|v|Ce fruit coloré s’appelle la pomme de cajou et se mange aussi.
Le poivron vert et le poivron rouge peuvent venir de la même plante.|v|Le vert est souvent un poivron cueilli avant d’être mûr.
Le café décaféiné ne contient plus du tout de caféine.|f|Il en reste toujours une toute petite quantité.
Le ketchup a d’abord été une sauce au poisson.|v|Il viendrait d’une sauce fermentée d’Asie. La tomate n’est arrivée qu’ensuite.
L’ananas pousse sur un grand arbre.|f|Il pousse au ras du sol, au milieu d’une plante basse.
Le mot le plus long du dictionnaire français courant est « anticonstitutionnellement ».|f|« Intergouvernementalisations », par exemple, le dépasse de deux lettres.
La lettre « ù » ne sert que dans un seul mot français.|v|C’est le mot « où », et elle a sa propre touche de clavier !
Le mot « vasistas » vient d’une question en allemand.|v|« Was ist das ? » veut dire « qu’est-ce que c’est ? ».
Au football, on peut marquer un but directement sur corner.|v|On appelle cela un corner olympique.
Le tir à la corde a été un sport olympique.|v|Il était au programme de 1900 à 1920.
Une balle de tennis a toujours été jaune.|f|Elle était souvent blanche. Le jaune se voit mieux à la télévision.
Aux échecs, les noirs commencent.|f|Les blancs jouent toujours en premier.
Le Scrabble existe dans plusieurs dizaines de langues.|v|La valeur des lettres change selon leur fréquence dans chaque langue.`;
const QZ_ESTIME=`Combien de marches faut-il pour monter à pied du sol au 2e étage de la tour Eiffel ?|674|200|1500|marches|La tour compte 674 marches ouvertes au public. Au-dessus, il faut prendre l’ascenseur.
En quelle année la tour Eiffel a-t-elle été inaugurée ?|1889|1800|1950||Elle fêtait les cent ans de la Révolution française.
Combien d’os compte un squelette humain adulte ?|206|100|400|os|Plus de la moitié se trouvent dans les mains et les pieds.
Quelle est l’altitude de l’Everest ?|8849|5000|12000|m|La Chine et le Népal ont annoncé ensemble cette mesure en 2020.
Combien de pays compte l’Union européenne ?|27|10|50|pays|Le Royaume-Uni est parti en 2020.
Quelle est la distance moyenne entre la Terre et la Lune ?|384000|100000|900000|km|On pourrait y aligner toutes les autres planètes, ou presque.
Combien de touches compte un piano classique ?|88|40|140|touches|Cinquante-deux blanches et trente-six noires.
Combien de départements compte la France, outre-mer compris ?|101|60|140|départements|Dont cinq outre-mer. La Corse compte pour deux.
Quelle est la longueur officielle d’un marathon ?|42195|30000|55000|m|La distance a été fixée aux Jeux de Londres, en 1908.
Combien de cartes compte un jeu de tarot français ?|78|40|120|cartes|Dont 21 atouts et l’Excuse.
Combien d’États membres compte l’ONU ?|193|120|250|États|Le Soudan du Sud est le dernier arrivé, en 2011.
Combien de dents a un adulte, dents de sagesse comprises ?|32|20|48|dents|Dont quatre dents de sagesse, que tout le monde n’a pas.
Combien de dalmatiens dans le célèbre dessin animé de Disney ?|101|50|200|chiens|Cruella veut en faire des manteaux.
En quelle année l’homme a-t-il marché sur la Lune pour la première fois ?|1969|1940|1990||Neil Armstrong et Buzz Aldrin y sont restés un peu plus de 21 heures.
Combien de jours compte une année bissextile ?|366|300|400|jours|Le jour ajouté est le 29 février.
À quelle vitesse va la lumière dans le vide, environ ?|300000|100000|600000|km/s|Elle ferait plus de sept fois le tour de la Terre en une seconde.
Combien de points vaut la mouche au centre d’une cible de fléchettes ?|50|10|100|points|L’anneau autour vaut 25 points.
Combien de kilomètres mesure la Loire, environ ?|1006|400|1800|km|C’est le plus long fleuve de France.
Quelle hauteur fait la tour Eiffel, antennes comprises ?|330|150|600|m|Une nouvelle antenne, posée en 2022, l’a fait gagner six mètres.
Combien d’heures compte une semaine ?|168|100|250|heures|Sept fois vingt-quatre.
Combien de secondes dans une heure ?|3600|1000|8000|secondes|Soixante fois soixante.
Quelle température fait-il à la surface du Soleil, environ ?|5500|1000|15000|°C|Son cœur, lui, atteint environ 15 millions de degrés.
Combien de cases compte un plateau de Monopoly ?|40|20|80|cases|Dix par côté, en comptant chaque coin une fois.
Combien de lettres compte le jeu de Scrabble français, jokers compris ?|102|60|160|lettres|Dont 15 fois la lettre E.
En quelle année est sorti le premier film « Star Wars » ?|1977|1950|2000||Il s’appelle aujourd’hui « Un nouvel espoir ».
Quelle est la hauteur d’un panier de basket ?|305|200|400|cm|Cela correspond à dix pieds.
Combien d’étoiles sur le drapeau des États-Unis ?|50|10|90|étoiles|Une par État. Les 13 bandes rappellent les premières colonies.
En quelle année le mur de Berlin est-il tombé ?|1989|1950|2010||C’était dans la nuit du 9 novembre.
Combien de pièces y a-t-il au début d’une partie d’échecs ?|32|16|64|pièces|Seize par joueur, dont huit pions.
Combien de minutes dans une journée ?|1440|600|3000|minutes|24 fois 60.
Quelle est l’altitude du mont Blanc, environ ?|4806|2500|7000|m|Sa hauteur change un peu selon la neige, on la remesure régulièrement.
Combien de kilomètres mesure la Seine, environ ?|777|300|1500|km|Elle naît en Bourgogne et finit au Havre.
Combien de kilomètres mesure la Grande Muraille de Chine, toutes sections comprises ?|21000|3000|40000|km|Elle a été bâtie par plusieurs dynasties, et beaucoup de murs ont disparu.
Combien de kilomètres mesure le tunnel sous la Manche ?|50|15|120|km|Dont environ 38 sous la mer.
Quelle est la circonférence de la Terre à l’équateur ?|40075|15000|80000|km|Le Grec Ératosthène l’avait déjà estimée dans l’Antiquité.
Quelle est la profondeur de la fosse des Mariannes, environ ?|11000|3000|20000|m|L’Everest y disparaîtrait entièrement.
Quelle est l’altitude du Kilimandjaro ?|5895|3000|8500|m|C’est le plus haut sommet d’Afrique.
Quelle hauteur fait la tour Burj Khalifa à Dubaï ?|828|300|1300|m|C’est le plus haut bâtiment du monde depuis 2010.
Quelle hauteur fait la statue de la Liberté, socle compris ?|93|30|200|m|La statue seule mesure environ 46 mètres.
Quelle hauteur fait la tour Montparnasse ?|210|80|400|m|C’était longtemps le plus haut gratte-ciel de France.
Quelle hauteur fait la dune du Pilat, environ ?|100|20|300|m|Elle avance un peu chaque année vers la forêt.
De combien de degrés penche la tour de Pise, environ ?|4|1|20|degrés|Des travaux l’ont redressée d’environ 40 centimètres vers l’an 2000.
Combien de pays y a-t-il en Afrique, selon l’ONU ?|54|25|80|pays|C’est le continent qui compte le plus de pays.
Combien de régions compte la France, outre-mer compris ?|18|8|40|régions|Treize en métropole et cinq outre-mer, depuis 2016.
Combien de cantons compte la Suisse ?|26|8|50|cantons|Le dernier créé est le Jura, en 1979.
Combien d’arrondissements compte Paris ?|20|8|40|arrondissements|Ils s’enroulent en escargot à partir du Louvre.
Combien de stations compte le métro de Paris, environ ?|320|100|700|stations|Ce nombre augmente avec chaque prolongement de ligne.
Combien de ponts traversent la Seine dans Paris ?|37|10|80|ponts|Le plus vieux s’appelle, curieusement, le Pont-Neuf.
Combien de marches mènent au sommet de l’Arc de triomphe ?|284|100|600|marches|Il mesure environ 50 mètres de haut.
Combien de communes compte la France, environ ?|35000|5000|70000|communes|C’est plus que dans n’importe quel autre pays de l’Union européenne.
En quelle année a été fondé Québec ?|1608|1450|1850||La ville a été fondée par Samuel de Champlain.
En quelle année a eu lieu la bataille de Marignan ?|1515|1300|1750||François Ier y a battu les Suisses, près de Milan.
En quelle année Christophe Colomb a-t-il atteint l’Amérique ?|1492|1350|1650||Il croyait avoir atteint l’Asie.
En quelle année a été signée la Déclaration d’indépendance américaine ?|1776|1650|1900||Thomas Jefferson en est le principal auteur.
En quelle année a eu lieu la bataille de Waterloo ?|1815|1750|1900||Elle met fin au règne de Napoléon.
En quelle année le Titanic a-t-il coulé ?|1912|1880|1950||Il transportait plus de 2 200 personnes.
En quelle année est mort Louis XIV ?|1715|1600|1800||Il est mort quelques jours avant ses 77 ans.
En quelle année les Françaises ont-elles obtenu le droit de vote ?|1944|1880|1975||Elles ont voté pour la première fois en avril 1945.
En quelle année la peine de mort a-t-elle été abolie en France ?|1981|1920|2005||Robert Badinter a défendu la loi devant les députés.
En quelle année a été inauguré Disneyland Paris ?|1992|1975|2010||Il s’appelait alors Euro Disney.
En quelle année les pièces en euros sont-elles arrivées dans nos poches ?|2002|1985|2015||L’euro existait déjà pour les banques depuis 1999.
En quelle année est sorti le premier iPhone ?|2007|1995|2018||Steve Jobs l’a présenté en janvier de cette année-là.
En quelle année a été lancée la première Game Boy ?|1989|1975|2005||Elle était vendue avec Tetris en Europe et en Amérique.
En quelle année Google a-t-il été fondé ?|1998|1985|2010||Larry Page et Sergey Brin étaient étudiants à Stanford.
En quelle année YouTube a-t-il été lancé ?|2005|1995|2015||La première vidéo montre un de ses créateurs au zoo.
En quelle année est sorti « Titanic » de James Cameron, aux États-Unis ?|1997|1980|2010||Il est sorti en France en janvier 1998.
En quelle année est sorti « Le Roi lion » en dessin animé ?|1994|1975|2010||L’histoire rappelle beaucoup celle de « Hamlet ».
En quelle année est sorti « Blanche-Neige » de Disney ?|1937|1915|1970||C’est le premier long métrage de Disney.
En quelle année les Beatles se sont-ils séparés ?|1970|1955|1990||Leur dernier album sorti, « Let It Be », date de la même année.
En quelle année est mort Michael Jackson ?|2009|1995|2020||Il préparait une série de concerts à Londres.
En quelle année a eu lieu le premier Tour de France ?|1903|1870|1950||Maurice Garin a gagné cette première édition.
En quelle année a eu lieu la première Coupe du monde de football ?|1930|1890|1970||L’Uruguay l’a organisée et gagnée.
En quelle année ont eu lieu les premiers Jeux olympiques modernes ?|1896|1850|1940||Ils se sont tenus à Athènes, avec environ 14 pays.
En quelle année a commencé le métro parisien ?|1900|1850|1960||La première ligne reliait la porte de Vincennes à la porte Maillot.
En quelle année a volé pour la première fois le Concorde ?|1969|1945|1990||Il a décollé de Toulouse le 2 mars.
En quelle année le premier TGV Paris-Lyon a-t-il roulé avec des voyageurs ?|1981|1955|2000||Le voyage durait alors environ 2 h 40.
À quel âge est mort Mozart ?|35|20|80|ans|Il a pourtant laissé plus de 600 œuvres.
À quel âge est mort Napoléon ?|51|30|90|ans|Il est mort à Sainte-Hélène en 1821.
À quel âge est mort Victor Hugo ?|83|40|100|ans|Plus d’un million de personnes auraient suivi ses funérailles.
À quel âge Louis XIV est-il devenu roi ?|4|1|30|ans|Son père, Louis XIII, est mort en 1643.
Combien d’années Louis XIV a-t-il régné, environ ?|72|20|90|ans|C’est le plus long règne connu d’un grand pays d’Europe.
À quel âge est morte Jeanne Calment, doyenne de l’humanité ?|122|95|140|ans|Elle est morte à Arles en 1997, et avait connu Van Gogh enfant, disait-elle.
Combien d’années a duré la guerre de Cent Ans ?|116|50|200|ans|De 1337 à 1453, avec de longues trêves.
Combien de tomes compte la série de livres « Harry Potter » ?|7|3|15|tomes|Le premier est sorti en 1997 au Royaume-Uni.
Combien de fables a écrites Jean de La Fontaine, environ ?|240|50|600|fables|Elles sont réparties dans douze livres.
Combien de pièces a écrites Shakespeare, environ ?|38|10|120|pièces|Il a aussi écrit 154 sonnets.
Combien de symphonies a composées Beethoven ?|9|3|40|symphonies|Il préparait une dixième quand il est mort.
Combien d’albums de Tintin sont terminés ?|23|10|60|albums|Le 24e, « Tintin et l’Alph-Art », est resté inachevé.
Combien de Schtroumpfs vivent au village au début de la série ?|100|20|400|Schtroumpfs|La Schtroumpfette n’est arrivée qu’ensuite.
Combien de Pokémon comptait la première génération ?|151|50|400|Pokémon|Le dernier, Mew, avait été ajouté en secret.
Combien de rayons a la couronne de la statue de la Liberté ?|7|3|20|rayons|On dit souvent qu’ils représentent les continents ou les mers.
Combien d’oscars a gagnés « Titanic » ?|11|3|20|oscars|Il était nommé quatorze fois.
Combien pèse un éléphant d’Afrique mâle, environ ?|6000|1000|15000|kg|C’est le plus lourd des animaux terrestres.
Combien pèse une baleine bleue adulte, environ ?|150|20|400|tonnes|C’est l’équivalent d’environ 25 éléphants d’Afrique.
Combien pèse le cerveau humain adulte, environ ?|1400|500|3000|g|Il ne pèse que 2 % du corps, mais consomme environ 20 % de son énergie.
Combien pèse un œuf d’autruche, environ ?|1500|300|4000|g|Il faudrait plus d’une heure pour le faire cuire dur.
À quelle vitesse peut courir un guépard ?|110|50|180|km/h|Il ne tient cette vitesse que quelques secondes.
À quelle vitesse peut courir une autruche ?|70|25|120|km/h|C’est l’oiseau le plus rapide à la course.
À quelle vitesse plonge un faucon pèlerin, au maximum ?|390|100|600|km/h|Ce record a été mesuré avec un faucon dressé, lâché d’un avion.
Combien de temps dure la gestation d’une éléphante, environ ?|22|6|36|mois|C’est la plus longue de tous les mammifères terrestres.
Combien de temps dure la gestation d’une chatte, environ ?|63|20|150|jours|Soit environ neuf semaines.
Combien d’heures par jour dort un koala, environ ?|20|6|24|heures|L’eucalyptus donne très peu d’énergie.
Combien de dents a un chien adulte ?|42|20|70|dents|C’est dix de plus que nous. Le chiot, lui, n’en a que 28.
Combien de vertèbres a le cou d’une girafe ?|7|3|30|vertèbres|Chacune peut mesurer plus de vingt centimètres.
Combien d’œufs pond une poule par an, environ, en élevage ?|300|80|600|œufs|Soit presque un par jour. Une poule sauvage en pond bien moins.
Combien de litres de lait produit une vache par jour, environ ?|28|5|80|litres|Une vache laitière de race très productive peut en donner bien plus.
Combien de fleurs visite une abeille pour faire un kilo de miel, en millions ?|4|1|20|millions|Les estimations varient beaucoup : certaines parlent plutôt d’un million.
Combien de muscles compte le corps humain, environ ?|640|150|1200|muscles|Le compte varie un peu selon la façon de les séparer.
Combien de litres de sang a un adulte, environ ?|5|1|15|litres|Cela représente environ 7 à 8 % du poids du corps.
Combien de fois bat un cœur au repos en une minute, environ ?|70|30|150|battements|Celui d’un grand sportif peut descendre à 40.
Combien de cheveux a-t-on sur la tête, environ ?|120000|20000|400000|cheveux|On en perd entre 50 et 100 par jour.
Combien de mètres mesure l’intestin grêle, environ ?|6|1|20|m|Il est replié dans le ventre.
Combien de vertèbres a un être humain à la naissance ?|33|12|60|vertèbres|Les dernières se soudent ensuite pour former le sacrum et le coccyx.
Combien d’éléments compte le tableau périodique ?|118|60|200|éléments|Le dernier, l’oganesson, n’existe qu’en laboratoire.
À quelle vitesse va le son dans l’air, environ ?|340|100|1000|m/s|Soit environ 1 200 km/h. Dans l’eau, il va plus de quatre fois plus vite.
À quelle température fond l’or, environ ?|1064|300|3000|°C|Une flamme de bougie est assez chaude, mais trop petite pour en fondre beaucoup.
À quelle température fond le fer, environ ?|1538|500|4000|°C|C’est nettement plus que l’or ou le cuivre.
Quel record de froid a été mesuré en Antarctique, en dessous de zéro ?|89|40|150|°C|C’était en 1983, à la base russe de Vostok.
Combien de jours met la Lune pour faire le tour de la Terre, environ ?|27|10|60|jours|Entre deux pleines lunes, il s’écoule un peu plus : 29 jours et demi.
Combien de jours dure une année sur Mars, en jours terrestres ?|687|200|1500|jours|On y fêterait son anniversaire presque deux fois moins souvent.
Combien de lunes a Mars ?|2|0|20|lunes|Phobos et Déimos, toutes petites et cabossées.
Quel est le diamètre de la Terre, environ ?|12742|5000|30000|km|C’est presque quatre fois celui de la Lune.
Combien de degrés compte un cercle ?|360|100|600|degrés|L’idée vient des Babyloniens, qui comptaient en base soixante.
Combien font 12 fois 12 ?|144|100|200||On appelle ce nombre une « grosse », soit douze douzaines.
Combien font 17 fois 6 ?|102|60|160||10 fois 6 font 60, et 7 fois 6 font 42.
Quelle est la somme des nombres de 1 à 20 ?|210|80|400||L’astuce : 10 paires qui font chacune 21.
Combien de grammes dans une livre anglaise, environ ?|454|200|900|g|En France, une « livre » au marché désigne plutôt 500 grammes.
Combien de centimètres mesure un pied anglais, environ ?|30|10|80|cm|Il vaut douze pouces, soit 30,48 cm exactement.
Combien de mètres mesure un mile, environ ?|1609|800|3000|m|Il vient des « mille pas » des soldats romains.
Combien de litres contient un baril de pétrole, environ ?|159|50|400|litres|Il correspond à 42 gallons américains.
Combien de bouteilles classiques dans un nabuchodonosor de champagne ?|20|4|60|bouteilles|Elle contient 15 litres et porte le nom d’un roi de Babylone.
Combien de grains de café faut-il pour un expresso, environ ?|50|10|200|grains|Cela représente environ 7 grammes de café.
Combien de litres de lait faut-il pour un kilo de comté, environ ?|10|2|40|litres|Une seule meule en demande donc environ 400.
Combien de fleurs de crocus faut-il pour un gramme de safran, environ ?|150|20|500|fleurs|Chaque fleur ne donne que trois filaments.
Combien de grammes pèse une baguette classique ?|250|80|600|g|Depuis 2022, son savoir-faire est inscrit au patrimoine de l’Unesco.
Combien de trous compte un parcours de golf complet ?|18|6|40|trous|L’usage vient du parcours de Saint Andrews, en Écosse.
Combien de mètres mesure une piscine olympique ?|50|20|120|m|Elle compte en général dix couloirs.
Quelle est la largeur d’un but de football ?|732|300|1200|cm|Et 2,44 mètres de haut. Ces mesures sont anglaises : 8 yards sur 8 pieds.
Combien de minutes dure un match de rugby, hors arrêts de jeu ?|80|40|150|minutes|Deux mi-temps de 40 minutes.
Combien de fois Rafael Nadal a-t-il gagné Roland-Garros ?|14|3|25|fois|Une statue de lui se trouve à l’entrée du stade.
Combien de cordes a une harpe de concert ?|47|15|100|cordes|Certaines sont rouges ou noires, pour s’y repérer.
Combien de musiciens compte un grand orchestre symphonique, environ ?|90|20|250|musiciens|Les cordes en représentent plus de la moitié.
Combien de dominos compte un jeu classique ?|28|12|60|dominos|Du double zéro au double six.
Combien de cartes compte un jeu de Uno classique ?|108|50|200|cartes|Les versions récentes y ajoutent quelques cartes spéciales.
Combien de points marque un jeu complet au bowling, au maximum ?|300|100|600|points|Il faut réussir douze strikes de suite.
Combien de cases compte un damier international ?|100|36|200|cases|Dix sur dix. Le damier anglais n’en a que 64.
Combien de points contient au total un jeu de belote, avec le dix de der ?|162|80|300|points|Les cartes en valent 152, et le dernier pli 10 de plus.
Combien de jours dure la grossesse humaine à partir de la conception, environ ?|266|150|400|jours|Soit 38 semaines. Les médecins comptent souvent 40 semaines depuis les dernières règles.
Combien de kilomètres séparent Paris et Marseille à vol d’oiseau, environ ?|660|250|1300|km|Par la route, il faut compter environ 775 kilomètres.
Combien de kilomètres séparent Paris et New York à vol d’oiseau, environ ?|5840|2000|12000|km|L’avion met environ huit heures dans ce sens.
Combien de kilomètres séparent Paris et Tokyo à vol d’oiseau, environ ?|9700|4000|18000|km|Les avions font parfois de grands détours, et le trajet est alors plus long.
À quelle vitesse roule un TGV en service commercial, au maximum ?|320|150|600|km/h|Un TGV spécial a atteint 574,8 km/h en 2007.
Combien de passagers peut transporter un Airbus A380, au maximum ?|853|300|1500|passagers|Les compagnies en installent plutôt autour de 500.
Combien de jours durait le voyage d’Apollo 11, aller et retour ?|8|2|40|jours|Il est parti le 16 juillet 1969 et a amerri le 24.
Combien de tours du monde boucle l’ISS en une journée, environ ?|16|2|50|tours|Ses occupants voient donc un lever de soleil toutes les 90 minutes.
À quelle altitude vole l’ISS, environ ?|400|50|2000|km|On peut la voir passer à l’œil nu, comme une étoile qui file.
Combien de marches compte l’escalier de la place d’Espagne à Rome, environ ?|135|40|300|marches|Il mène à l’église de la Trinité-des-Monts.
Combien d’hectares compte Central Park, environ ?|341|50|900|hectares|C’est plus grand que Monaco.
Combien de cheminées compte le château de Chambord ?|282|50|600|cheminées|Le château compte aussi plus de 400 pièces.
Combien d’années séparent la mort de Louis XVI de la prise de la Bastille ?|4|1|20|ans|La Bastille tombe en juillet 1789, et le roi est guillotiné en janvier 1793.
Quelle est la circonférence de la Lune, environ ?|10900|3000|30000|km|C’est presque quatre fois moins que le tour de la Terre.
En quelle année a été construit le premier métro du monde, à Londres ?|1863|1800|1920||Les trains roulaient à la vapeur, dans une épaisse fumée.
En quelle année le premier homme est-il allé dans l’espace ?|1961|1940|1980||Youri Gagarine a fait un tour de la Terre en 108 minutes.
En quelle année est né Napoléon ?|1769|1700|1830||La Corse n’était française que depuis un an.
En quelle année est mort Molière ?|1673|1580|1750||Il venait de jouer « Le Malade imaginaire ».
En quelle année Facebook a-t-il été créé ?|2004|1995|2012||Il était d’abord réservé aux étudiants de Harvard.
En quelle année est sorti le premier « Shrek » ?|2001|1988|2014||Il a été présenté en compétition au Festival de Cannes.
En quelle année est sorti « Les Visiteurs » ?|1993|1975|2010||Près de 14 millions de spectateurs l’ont vu en France.
En quelle année est sorti « Le Père Noël est une ordure » au cinéma ?|1982|1965|2000||La pièce avait été créée trois ans plus tôt.
En quelle année la France a-t-elle gagné l’Euro de football pour la première fois ?|1984|1960|2005||Michel Platini a marqué neuf buts en cinq matchs.
Combien de médailles a gagnées la France aux Jeux de Paris 2024 ?|64|20|130|médailles|Dont seize en or, son meilleur total depuis 1900.
Combien de points vaut le mot « jeu » au Scrabble français, sans bonus ?|10|3|30|points|J vaut 8 points, E un seul et U un seul.
Combien de zéros a un gogol, le nombre qui a inspiré Google ?|100|10|400|zéros|C’est bien plus que le nombre d’atomes dans l’univers visible.
Combien de faces a un ballon de football classique, blanc et noir ?|32|12|80|faces|Vingt hexagones blancs et douze pentagones noirs.
Combien de temps met la lumière pour aller de la Terre à la Lune, en millisecondes ?|1280|200|5000|ms|Soit un peu plus d’une seconde.
Quel est le record de pattes pour un mille-pattes ?|1306|200|3000|pattes|L’espèce, décrite en 2021 en Australie, est la première à dépasser vraiment mille.
Quelle est la longueur du Nil, environ ?|6650|2000|12000|km|Il se dispute le titre de plus long fleuve du monde avec l’Amazone.
Quelle est l’altitude de la ville de La Paz, en Bolivie, environ ?|3600|1000|6000|m|Les visiteurs y sont souvent essoufflés, car l’air est pauvre en oxygène.
Quelle hauteur fait le viaduc de Millau, au plus haut ?|343|100|700|m|C’est un peu plus que la tour Eiffel.
Combien de marches mènent à la plateforme de la cathédrale de Strasbourg ?|330|100|800|marches|La plateforme se trouve à 66 mètres de haut.
Combien de km² mesure la Corse, environ ?|8700|2000|25000|km²|C’est la quatrième plus grande île de la Méditerranée.
À quelle température l’eau bout-elle au sommet de l’Everest, environ ?|70|40|95|°C|La pression y est trois fois plus faible : impossible d’y faire un bon thé.
Combien de calories contient une banane moyenne, environ ?|100|20|400|kcal|Elle apporte aussi du potassium.
Combien de bourgeons du goût a la langue, en milliers, environ ?|10|1|40|milliers|Ils se renouvellent tous les dix jours environ.
Combien de touches a un clavier d’ordinateur français avec pavé numérique ?|105|60|160|touches|Le clavier américain en a une de moins.
Combien de boules y a-t-il sur une table de billard américain, blanche comprise ?|16|8|30|boules|Sept pleines, sept rayées, la noire et la blanche.
Combien de numéros a une roulette de casino française ?|37|20|60|numéros|De 0 à 36. L’américaine ajoute un double zéro.
Combien de numéros compte la grille principale du Loto français ?|49|20|90|numéros|Il faut en trouver cinq, plus le numéro chance entre 1 et 10.
Combien d’étages compte la tour Montparnasse ?|59|20|100|étages|Son ascenseur rapide montait au 56e en 38 secondes.
Quelle est la longueur de l’avenue des Champs-Élysées ?|1910|500|5000|m|Elle relie la place de la Concorde à l’Arc de triomphe.
Combien d’épisodes compte la série « Friends » ?|236|80|500|épisodes|Elle a duré dix saisons, de 1994 à 2004.
Combien de films compte la saga « Harry Potter » ?|8|3|15|films|Le septième livre a été coupé en deux films.
Combien de temps dure « Le Boléro » de Ravel, environ ?|15|4|60|minutes|Le même rythme de tambour y est répété 169 fois.`;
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
Réouverture de Notre-Dame de Paris|2024
Peintures de la grotte de Lascaux, environ|-19000
Invention de la roue, environ|-3500
Achèvement de la tapisserie de Bayeux, environ|1077
Fondation de l’université de la Sorbonne|1257
Début de la guerre de Cent Ans|1337
Naissance de Jeanne d’Arc, environ|1412
Sacre de François Ier|1515
Ordonnance de Villers-Cotterêts sur le français|1539
Le calendrier grégorien remplace le julien|1582
Création de l’Académie française|1635
Ouverture du premier café parisien, le Procope|1686
Publication du premier volume de l’Encyclopédie|1751
Bataille de Trafalgar|1805
Création du baccalauréat|1808
Révolution de Février à Paris|1848
Début des grands travaux d’Haussmann|1853
Ouverture du premier métro du monde, à Londres|1863
Création du Coca-Cola|1886
Fondation de Nintendo|1889
Découverte de la radioactivité par Becquerel|1896
Premier prix Nobel|1901
Einstein publie la relativité restreinte|1905
Bataille de Verdun|1916
Ouverture de la première liaison autoroutière en Italie|1924
Libération de Paris|1944
Première émission du journal télévisé français|1949
Dernière exécution en France|1977
Création du Minitel|1980
Ouverture du premier McDonald’s en Californie|1940
Première de « Plus belle la vie »|2004
Mort de Johnny Hallyday|2017
Passage de la limite à 80 km/h sur les routes secondaires|2018
Lancement de ChatGPT|2022
Lancement de TikTok hors de Chine|2017
Arrivée du premier iPad|2010
Mort d’Élisabeth II|2022
Sortie de « Barbie » au cinéma|2023
Mort de Charles Aznavour|2018`;
