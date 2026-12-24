/* Questions du méga quiz. Même format que le grand quiz : « question|bonne|fausse|fausse|fausse|explication ».
   Dans chaque thème, trois groupes séparés par une ligne vide : Nul, Lambda, Génie. */
const QZ_PLUS={
crimes:{n:'Crimes et mystères',l:`Quel détective habite au 221B Baker Street ?|Sherlock Holmes|Hercule Poirot|Columbo|Maigret|L’adresse n’existait pas encore quand Conan Doyle l’a inventée.
Que relève la police sur les objets touchés ?|Les empreintes digitales|Les empreintes de pas|Les cheveux blancs|Les parfums|Leur dessin est différent chez chacun de nous, même chez de vrais jumeaux.
Comment appelle-t-on quelqu’un qui a tout vu ?|Un témoin|Un complice|Un receleur|Un otage|S’il a vu la scène de ses propres yeux, on parle de témoin oculaire.
Avec quel objet la police attache-t-elle les mains d’un suspect ?|Des menottes|Des moufles|Une laisse|Un cadenas de vélo|Le mot veut dire « petites mains ».

Quel tueur jamais identifié a semé la terreur à Londres en 1888 ?|Jack l’Éventreur|Landru|Al Capone|Le Zodiaque|Il frappait dans le quartier de Whitechapel.
Pour quel motif Al Capone a-t-il fini en prison ?|Fraude fiscale|Meurtre|Vol de banque|Évasion|Faute de pouvoir prouver ses autres crimes, la justice l’a eu par ses impôts, en 1931.
Quelle prison se trouvait sur une île dans la baie de San Francisco ?|Alcatraz|Sing Sing|Rikers Island|Guantánamo|Elle a fermé en 1963. On la visite aujourd’hui.
Dans quel musée la Joconde a-t-elle été volée en 1911 ?|Le Louvre|Le Prado|Les Offices|L’Ermitage|Vincenzo Peruggia, un vitrier italien, l’a gardée deux ans chez lui.

Quel gentleman a sauté d’un avion avec 200 000 dollars de rançon en 1971 ?|D. B. Cooper|Frank Abagnale|Ronnie Biggs|Butch Cassidy|On ne l’a jamais retrouvé. Seule une partie des billets a refait surface.
Qui a créé à Paris l’identification des suspects par leurs mensurations ?|Alphonse Bertillon|Edmond Locard|Eugène-François Vidocq|Georges Clemenceau|Le « bertillonnage » date des années 1880, avant l’usage des empreintes.
Quel ancien bagnard est devenu chef de la Sûreté à Paris ?|Vidocq|Cartouche|Mandrin|Lacenaire|Il a inspiré Vautrin à Balzac.
Quel escroc a « vendu » la tour Eiffel à un ferrailleur en 1925 ?|Victor Lustig|Bernard Madoff|Charles Ponzi|Christophe Rocancourt|Il se faisait passer pour un haut fonctionnaire chargé de la démolir.`},
mode:{n:'Mode et parfums',l:`Quel vêtement en toile bleue porte-t-on partout dans le monde ?|Le jean|Le kilt|Le smoking|Le poncho|Il a d’abord habillé les ouvriers et les mineurs américains.
Que porte-t-on aux pieds pour danser classique ?|Des chaussons|Des bottes|Des sabots|Des palmes|Ceux de pointe ont un bout durci pour tenir sur les orteils.
Que met-on autour du cou quand il fait froid ?|Une écharpe|Une ceinture|Un bracelet|Un gilet|Fermée en boucle, on l’appelle un snood.
Quel accessoire protège les yeux du soleil ?|Des lunettes teintées|Un bandana|Un nœud papillon|Des mitaines|Leurs verres doivent filtrer les ultraviolets, la couleur ne suffit pas.

Quel couturier a lancé le « New Look » en 1947 ?|Christian Dior|Yves Saint Laurent|Karl Lagerfeld|Paul Poiret|Taille fine et jupe ample : le tissu revenait en force après les privations de la guerre.
Quelle marque a pour emblème un crocodile ?|Lacoste|Ralph Lauren|Fred Perry|Le Coq sportif|C’était le surnom du joueur de tennis René Lacoste.
Quelle ville française est la capitale du parfum ?|Grasse|Nice|Lyon|Aubagne|Ses gantiers parfumaient le cuir pour en cacher l’odeur.
Quel maillot deux pièces doit son nom à un atoll ?|Le bikini|Le tankini|Le trikini|Le burkini|Présenté en 1946, quelques jours après un essai nucléaire sur l’atoll de Bikini.

Quel Français a présenté le bikini en 1946 ?|Louis Réard|Jacques Heim|André Courrèges|Pierre Cardin|C’était un ingénieur automobile. Une danseuse de cabaret l’a porté, faute de mannequin volontaire.
Quelle créatrice britannique a popularisé la minijupe ?|Mary Quant|Vivienne Westwood|Stella McCartney|Twiggy|Elle lui aurait donné le nom de sa voiture préférée, la Mini.
Quel couturier a créé le smoking pour femme en 1966 ?|Yves Saint Laurent|Hubert de Givenchy|Cristóbal Balenciaga|Jean Paul Gaultier|Il a repris ce modèle dans presque toutes ses collections.
Comment appelle-t-on les senteurs qu’on perçoit en premier dans un parfum ?|Les notes de tête|Les notes de cœur|Les notes de fond|Les notes de peau|Elles s’envolent en quelques minutes et laissent place aux notes de cœur.`},
transports:{n:'Trains, avions, bateaux',l:`Combien de roues a une bicyclette ?|Deux|Trois|Quatre|Une|C’est ce que dit son nom : « bi » veut dire deux.
Qui pilote un avion ?|Le commandant de bord|Le contrôleur aérien|Le steward|Le bagagiste|Il est assis à gauche dans le cockpit, le copilote à droite.
Sur quoi roule un train ?|Des rails|Des chenilles|Des skis|Un tapis|En France, ils sont écartés de 1,435 mètre.
Quel bateau navigue sous l’eau ?|Le sous-marin|Le catamaran|Le paquebot|La péniche|Il remplit ses réservoirs d’eau pour descendre et les vide pour remonter.

Quel pays a mis en service le premier train à grande vitesse, en 1964 ?|Le Japon|La France|L’Allemagne|L’Italie|Le Shinkansen reliait Tokyo à Osaka.
Comment s’appelle le train de luxe qui reliait Paris à Istanbul ?|L’Orient-Express|Le Transsibérien|Le Train bleu|Le Glacier Express|Agatha Christie y a situé l’un de ses crimes les plus célèbres.
Quel côté d’un bateau est bâbord ?|La gauche|La droite|L’avant|L’arrière|En regardant vers l’avant. Dans « batterie », on lit « ba » puis « tri » : la gauche, puis la droite.
Quel dirigeable a pris feu en 1937 dans le New Jersey ?|Le Hindenburg|Le Graf Zeppelin|Le Norge|L’Italia|Il était gonflé à l’hydrogène, un gaz très inflammable.

Quelles villes le Transsibérien relie-t-il ?|Moscou et Vladivostok|Moscou et Pékin|Saint-Pétersbourg et Irkoutsk|Kiev et Omsk|Plus de 9 200 kilomètres, soit environ une semaine de voyage.
Quel aviateur a traversé l’Atlantique en solitaire et sans escale en 1927 ?|Charles Lindbergh|Jean Mermoz|Roland Garros|Charles Nungesser|Il a volé plus de 33 heures, de New York au Bourget, sur le Spirit of St. Louis.
Quelle aviatrice a traversé l’Atlantique en solitaire en 1932 ?|Amelia Earhart|Hélène Boucher|Bessie Coleman|Jacqueline Auriol|Elle a disparu dans le Pacifique en 1937, pendant un tour du monde.
Combien de kilomètres par heure vaut un nœud, environ ?|1,85|1|1,6|3,6|C’est un mille marin par heure, soit 1 852 mètres.`},
marques:{n:'Marques et logos',l:`Quelle marque a pour logo une pomme croquée ?|Apple|Samsung|Windows|Orange|La morsure évite de la confondre avec une cerise, selon son créateur.
Quelle marque de sport a pour logo une virgule ?|Nike|Adidas|Puma|Reebok|Une étudiante, Carolyn Davidson, l’a dessinée pour 35 dollars.
Quel fast-food a pour logo un grand M jaune ?|McDonald’s|KFC|Burger King|Subway|Les deux arches décoraient les premiers restaurants.
Quelle marque vend des meubles à monter soi-même ?|Ikea|Lego|Castorama|Darty|Son nom reprend les initiales de son fondateur, de sa ferme et de son village.

Quelle marque de voiture a pour logo quatre anneaux ?|Audi|BMW|Toyota|Opel|Ils représentent les quatre constructeurs réunis en 1932.
De quel pays vient la marque Samsung ?|La Corée du Sud|Le Japon|La Chine|Taïwan|Elle vendait des produits alimentaires à ses débuts, en 1938.
Quel animal figure sur le logo de Ferrari ?|Un cheval|Un taureau|Un lion|Un jaguar|Il décorait l’avion d’un as italien de la Première Guerre mondiale, Francesco Baracca.
Quelle marque se cache derrière le slogan « Parce que je le vaux bien » ?|L’Oréal|Nivea|Dior|Garnier|Une jeune rédactrice américaine, Ilon Specht, l’a écrit au début des années 1970.

Quel était le premier nom du moteur de recherche Google ?|BackRub|Googol|PageRank|Yahoo|Il analysait les liens qui pointent « dans le dos » de chaque page.
De quoi le nom Adidas est-il tiré ?|Du nom de son fondateur|D’un dieu grec|D’une ville allemande|D’un slogan|Adi Dassler. Son frère Rudolf a fondé Puma dans la même ville.
Que fabriquait Nintendo à ses débuts, en 1889 ?|Des cartes à jouer|Des peluches|Des radios|Des vélos|Les hanafuda, ornées de fleurs, étaient faites à la main à Kyoto.
Quelle entreprise a été fondée sous le nom de Blue Ribbon Sports ?|Nike|Reebok|Asics|New Balance|Elle importait des chaussures japonaises avant de créer les siennes en 1971.`},
dinos:{n:'Dinosaures et préhistoire',l:`Quel dinosaure géant avait de tout petits bras ?|Le tyrannosaure|Le diplodocus|Le tricératops|Le stégosaure|Ils mesuraient environ un mètre, pour un corps de douze mètres.
Combien de cornes a un tricératops ?|Trois|Une|Deux|Cinq|C’est ce que veut dire son nom : « tête à trois cornes ».
Quel animal poilu à défenses vivait à l’âge de glace ?|Le mammouth|Le rhinocéros blanc|Le morse|Le bison|On en a retrouvé des corps entiers, congelés en Sibérie.
Où les humains préhistoriques peignaient-ils des animaux ?|Sur les parois des grottes|Sur des tapis|Sur du papier|Sur des vitraux|Leurs couleurs venaient surtout de l’ocre et du charbon.

Quelle grotte de Dordogne est célèbre pour ses peintures ?|Lascaux|Chauvet|Altamira|Cosquer|Découverte en 1940 par quatre garçons, elle est fermée au public depuis 1963.
Quel petit nom porte la plus célèbre des australopithèques ?|Lucy|Eva|Toumaï|Daisy|Ses découvreurs écoutaient « Lucy in the Sky with Diamonds », des Beatles.
Quel événement aurait fait disparaître les dinosaures, il y a 66 millions d’années ?|La chute d’un astéroïde|Une épidémie|Un déluge|L’arrivée des humains|Son cratère, large d’environ 180 kilomètres, se trouve au Mexique.
Quels animaux d’aujourd’hui descendent directement des dinosaures ?|Les oiseaux|Les lézards|Les crocodiles|Les tortues|Une poule est donc une cousine lointaine du tyrannosaure.

À quelle période vivait le tyrannosaure ?|Le Crétacé|Le Jurassique|Le Trias|Le Permien|Malgré le titre du film « Jurassic Park », il n’a jamais connu le Jurassique.
Dans quel pays a-t-on découvert Lucy en 1974 ?|L’Éthiopie|Le Kenya|La Tanzanie|Le Tchad|Elle a environ 3,2 millions d’années.
Quelle taille avait en réalité le vélociraptor ?|Celle d’un dindon|Celle d’un cheval|Celle d’un homme|Celle d’un chat|Il portait aussi des plumes, contrairement à ce que montre le cinéma.
Que veut dire « Néandertal », à l’origine ?|La vallée de Neander|L’homme nouveau|La caverne noire|La pierre taillée|C’est une vallée près de Düsseldorf, où des os ont été trouvés en 1856.`},
pirates:{n:'Pirates et explorateurs',l:`Que cherche un pirate avec une carte marquée d’une croix ?|Un trésor|Un hôpital|Une école|Un phare|La croix sur la carte vient surtout du roman « L’Île au trésor ».
Quel oiseau imagine-t-on sur l’épaule d’un pirate ?|Un perroquet|Un pigeon|Un aigle|Une mouette|L’image vient de Long John Silver et de son perroquet, Capitaine Flint.
Quel instrument indique le nord ?|La boussole|La longue-vue|Le baromètre|Le sablier|Son aiguille aimantée suit le champ magnétique terrestre.
Quel dessin orne le drapeau noir des pirates ?|Une tête de mort|Une ancre|Un poisson|Une couronne|On l’appelle le Jolly Roger.

Quel pirate anglais, mort en 1718, portait une longue barbe tressée ?|Barbe Noire|Barberousse|Henry Morgan|Francis Drake|Edward Teach glissait des mèches allumées sous son chapeau pour effrayer l’ennemi.
En quelle année Christophe Colomb a-t-il atteint l’Amérique ?|1492|1515|1453|1789|Il croyait être arrivé près de l’Inde, d’où le mot « Indiens ».
Quel navigateur français a exploré le Saint-Laurent en 1534 et 1535 ?|Jacques Cartier|Samuel de Champlain|La Pérouse|Bougainville|Ce Malouin cherchait un passage vers l’Asie.
Quelle différence y a-t-il entre un corsaire et un pirate ?|Le corsaire a l’accord d’un roi|Le corsaire n’a pas de bateau|Le pirate vit sur terre|Le pirate ne vole rien|La « lettre de course » l’autorisait à attaquer les navires ennemis.

Qui a atteint le pôle Sud le premier, en 1911 ?|Roald Amundsen|Robert Falcon Scott|Ernest Shackleton|Fridtjof Nansen|Le Norvégien a devancé Scott d’environ cinq semaines.
Quelles femmes pirates naviguaient avec Calico Jack ?|Anne Bonny et Mary Read|Grace O’Malley et Ching Shih|Jeanne de Clisson et Anne Dieu-le-Veut|Mary Read et Grace O’Malley|Elles ont été capturées avec lui en 1720.
Quel navire l’expédition de Shackleton a-t-elle perdu dans les glaces ?|L’Endurance|Le Discovery|Le Fram|Le Terra Nova|Son épave a été retrouvée en 2022, à 3 000 mètres de fond.
Quel journaliste a retrouvé le docteur Livingstone en Afrique en 1871 ?|Henry Stanley|Richard Burton|John Speke|Joseph Kessel|Il l’aurait salué par « Docteur Livingstone, je présume ? ».`},
internet:{n:'Internet et réseaux',l:`Quel réseau social est célèbre pour ses vidéos courtes et ses danses ?|TikTok|LinkedIn|Wikipédia|Spotify|Il appartient au groupe chinois ByteDance.
Sur quel site regarde-t-on surtout des vidéos ?|YouTube|Google Maps|Gmail|Doctolib|Il a été créé en 2005 et racheté par Google l’année suivante.
Quel signe met-on devant un mot-clé sur les réseaux ?|Le dièse #|Le point d’exclamation|L’étoile *|Le pour cent %|En français, un hashtag peut s’appeler un « mot-dièse ».
Comment appelle-t-on une photo de soi prise à bout de bras ?|Un selfie|Un gif|Un mème|Un post|Le dictionnaire d’Oxford l’a élu mot de l’année 2013.

Quelle encyclopédie en ligne tout le monde peut-il modifier ?|Wikipédia|Larousse|Universalis|Britannica|Elle a été lancée en janvier 2001.
Quel était l’ancien nom du réseau X ?|Twitter|Myspace|Snapchat|Skyblog|Elon Musk l’a rebaptisé en 2023, après l’avoir racheté.
Que désigne le mot « phishing » ?|Un message piégé pour voler des données|Une partie de pêche en ligne|Un virus qui efface tout|Un filtre photo|En français, on dit « hameçonnage ».
Quel animal est la mascotte du navigateur Firefox ?|Un renard|Un chat|Un ours|Un loup|« Firefox » est aussi un surnom anglais du panda roux.

Quel sujet montre la première vidéo mise sur YouTube ?|Un visiteur devant des éléphants|Un chat au piano|Un bébé qui rit|Un discours|« Me at the zoo », dix-neuf secondes, tournée au zoo de San Diego.
Quel réseau, ancêtre d’Internet, a relié ses premiers ordinateurs en 1969 ?|Arpanet|Minitel|Usenet|Ethernet|Le premier message devait être « login ». Le système a planté après « lo ».
Que veut dire le sigle HTML ?|HyperText Markup Language|High Transfer Machine Link|Home Tool for Mail and Links|Hyper Terminal Main Loop|C’est le langage qui structure les pages web.
Quel service français par téléphone précédait le Web dans les foyers ?|Le Minitel|Le Bi-Bop|Le Tatoo|Le Télétel 5|Il a fonctionné jusqu’en juin 2012.`},
magie:{n:'Magie et cirque',l:`Quel animal le magicien sort-il de son chapeau ?|Un lapin|Un chien|Une poule|Un hérisson|Le tour était déjà célèbre au XIXe siècle.
Quel artiste de cirque porte un nez rouge ?|Le clown|Le jongleur|Le dompteur|Le funambule|Celui au nez rouge s’appelle l’auguste. Son complice au visage blanc est le clown blanc.
Sur quoi marche un funambule ?|Un fil|Des échasses|Un ballon|Des braises|Son balancier l’aide à garder l’équilibre.
Quelle formule prononce le magicien ?|Abracadabra|Hakuna matata|Cocorico|Eurêka|On l’écrivait autrefois sur des amulettes contre la fièvre.

Quel magicien était le roi de l’évasion ?|Harry Houdini|David Copperfield|Jean-Eugène Robert-Houdin|Merlin|Il se libérait de menottes, de camisoles et de malles jetées à l’eau.
Comment appelle-t-on la piste ronde et la tente d’un cirque ?|Le chapiteau|Le préau|Le kiosque|Le velum|Celui des grands cirques peut accueillir plusieurs milliers de personnes.
Quel art consiste à faire parler une marionnette sans bouger les lèvres ?|La ventriloquie|Le mime|L’hypnose|La télépathie|Le mot veut dire « parler du ventre ».
Qu’est-ce que le bonneteau ?|Un jeu d’arnaque à trois cartes|Un chapeau de clown|Un tour avec des pièces|Un numéro de trapèze|Il faut suivre une carte des yeux, et l’on perd à coup sûr.

Quel horloger de Blois est le père de la magie moderne ?|Robert-Houdin|Georges Méliès|Cagliostro|Philippe Petit|Le jeune Erik Weisz lui a emprunté son nom pour devenir Houdini.
Quel funambule a marché entre les tours du World Trade Center en 1974 ?|Philippe Petit|Charles Blondin|Nik Wallenda|Henri Rechatin|Il a fait plusieurs allers-retours, sans aucune autorisation.
Quel cinéaste, inventeur de trucages, était d’abord magicien ?|Georges Méliès|Louis Lumière|Abel Gance|Jean Cocteau|Il dirigeait le théâtre Robert-Houdin avant de tourner « Le Voyage dans la Lune ».
Quel monument David Copperfield a-t-il fait « disparaître » en 1983 ?|La statue de la Liberté|La tour Eiffel|Big Ben|Le Golden Gate|Le tour a été filmé devant un public, pour la télévision.`},
meteo:{n:'Volcans et tempêtes',l:`Que faut-il ouvrir quand il pleut ?|Un parapluie|Un éventail|Un parasol|Un hamac|Pour se protéger du soleil, c’est l’ombrelle ou le parasol.
Quel phénomène fait trembler le sol ?|Un séisme|Un orage|Une éclipse|Une marée|Il naît du mouvement des plaques de la croûte terrestre.
Quelle montagne peut cracher de la lave ?|Un volcan|Un glacier|Une dune|Une falaise|La lave peut dépasser 1 000 °C.
De quoi est faite la neige ?|De cristaux de glace|De sel|De coton|De poussière blanche|Chaque flocon en rassemble souvent des dizaines.

Quel volcan italien domine la Sicile ?|L’Etna|Le Vésuve|Le Stromboli|Le Vulcano|C’est l’un des volcans les plus actifs du monde.
Comment appelle-t-on un ouragan dans l’océan Indien ?|Un cyclone|Un typhon|Une tornade|Un blizzard|Ouragan, typhon et cyclone désignent le même phénomène selon la région.
Quel volcan islandais a bloqué le trafic aérien européen en 2010 ?|L’Eyjafjallajökull|L’Etna|Le Hekla|Le Krakatoa|Ses cendres ont cloué au sol des dizaines de milliers de vols.
Comment compter la distance d’un orage ?|Compter les secondes après l’éclair|Mesurer la pluie|Regarder les oiseaux|Compter les éclairs|Trois secondes entre l’éclair et le tonnerre font environ un kilomètre.

Quel volcan de Martinique a détruit Saint-Pierre en 1902 ?|La montagne Pelée|La Soufrière|Le piton de la Fournaise|Le Maïdo|Près de 30 000 personnes sont mortes en quelques minutes.
Quelle échelle classe les tornades ?|L’échelle de Fujita|L’échelle de Beaufort|L’échelle de Mercalli|L’échelle de Mohs|Elle va de 0 à 5, selon les dégâts.
Quelle éruption de 1815 a causé une « année sans été » ?|Le Tambora|Le Krakatoa|Le Pinatubo|Le Vésuve|En 1816, le froid a retenu Mary Shelley à l’intérieur : elle y a imaginé « Frankenstein ».
Quelle ceinture réunit la plupart des volcans du monde ?|La ceinture de feu du Pacifique|La dorsale atlantique|Le rift africain|L’arc alpin|Elle fait le tour de l’océan sur environ 40 000 kilomètres.`},
bati:{n:'Tours, ponts et gratte-ciel',l:`Quel monument métallique se dresse à Paris ?|La tour Eiffel|Big Ben|Le Kremlin|Le Parthénon|Elle est repeinte environ tous les sept ans.
Quelle tour italienne penche ?|La tour de Pise|La tour de Londres|La tour Montparnasse|La tour de Babel|Des travaux l’ont redressée d’une quarantaine de centimètres.
À quoi sert un pont ?|Passer au-dessus d’un obstacle|Stocker de l’eau|Éclairer les bateaux|Garder un trésor|Les plus longs font plus de cent kilomètres, pour des trains en Chine.
Qui dessine les plans d’une maison ?|L’architecte|Le notaire|Le facteur|Le plombier|En France, il est obligatoire au-delà de 150 mètres carrés.

Dans quelle ville se trouve la plus haute tour du monde, la Burj Khalifa ?|Dubaï|Abou Dhabi|Doha|Shanghai|Elle mesure 828 mètres et a ouvert en 2010.
Quel pont rouge enjambe la baie de San Francisco ?|Le Golden Gate|Le pont de Brooklyn|Tower Bridge|Le Rialto|Sa couleur s’appelle « orange international ».
Quel viaduc français est plus haut que la tour Eiffel ?|Le viaduc de Millau|Le viaduc de Garabit|Le pont du Gard|Le pont de Normandie|Son mât le plus élevé culmine à 343 mètres.
Quel bâtiment de Sydney ressemble à des voiles ?|L’opéra|L’hôtel de ville|La gare centrale|L’aquarium|Le Danois Jørn Utzon l’a dessiné. Il est entré au patrimoine mondial en 2007.

Quel gratte-ciel a été le plus haut du monde de 1931 aux années 1970 ?|L’Empire State Building|Le Chrysler Building|Le Flatiron|La tour Sears|Il a été construit en un peu plus de 400 jours.
Quel architecte a conçu la Cité radieuse de Marseille ?|Le Corbusier|Jean Nouvel|Auguste Perret|Oscar Niemeyer|Il appelait ses immeubles des « machines à habiter ».
Quel ingénieur a construit le viaduc de Garabit ?|Gustave Eiffel|Ferdinand de Lesseps|Paul Séjourné|Eugène Freyssinet|Terminé en 1884, il a servi d’entraînement avant la tour.
Quelle est la hauteur de la tour Eiffel, antennes comprises ?|330 mètres|300 mètres|412 mètres|276 mètres|Une nouvelle antenne lui a fait gagner six mètres en 2022.`},
heros:{n:'Super-héros',l:`Quel héros se déguise en chauve-souris ?|Batman|Superman|Hulk|Flash|Il n’a aucun super-pouvoir, seulement des moyens et beaucoup d’entraînement.
De quelle couleur est Hulk ?|Vert|Bleu|Rouge|Violet|Dans son tout premier numéro, il était gris.
Quel héros lance des toiles d’araignée ?|Spider-Man|Iron Man|Thor|Aquaman|Dans les bandes dessinées, c’est lui qui a fabriqué ses lance-toiles.
Quelle lettre porte Superman sur la poitrine ?|S|B|M|W|Sur Krypton, ce serait le blason de sa famille.

Quel milliardaire se cache sous l’armure d’Iron Man ?|Tony Stark|Bruce Wayne|Steve Rogers|Reed Richards|Robert Downey Jr. l’a joué de 2008 à 2019.
Quel métal compose les griffes de Wolverine ?|L’adamantium|Le vibranium|Le titane|Le mithril|Il est réputé indestructible.
Quel minéral affaiblit Superman ?|La kryptonite|Le vibranium|L’ambre|Le graphène|Elle vient des débris de sa planète d’origine.
Dans quel pays imaginaire règne Black Panther ?|Le Wakanda|La Latvérie|Le Genosha|La Sokovie|Ce royaume africain cache sa technologie au reste du monde.

En quelle année Superman est-il apparu en kiosque ?|1938|1929|1945|1962|C’était dans « Action Comics » numéro 1.
Quels auteurs ont créé Spider-Man ?|Stan Lee et Steve Ditko|Bob Kane et Bill Finger|Jerry Siegel et Joe Shuster|Jack Kirby et Joe Simon|Il est né en 1962, dans « Amazing Fantasy » numéro 15.
Quel est le vrai nom de Wonder Woman ?|Diana Prince|Carol Danvers|Selina Kyle|Natasha Romanoff|Son créateur, le psychologue William Marston, a aussi travaillé sur le détecteur de mensonges.
Combien y a-t-il de pierres d’infinité dans les films Marvel ?|Six|Cinq|Sept|Huit|Espace, réalité, pouvoir, esprit, temps et âme.`},
nostalgie:{n:'Nostalgie des années 80 à 2000',l:`Quel petit animal électronique fallait-il nourrir à la fin des années 1990 ?|Le Tamagotchi|Le Furby|Le Pokédex|Le Beyblade|Le Japon l’a lancé en 1996.
Sur quel support écoutait-on de la musique avant le CD ?|La cassette|La clé USB|Le MP3|La carte SD|On la rembobinait parfois avec un crayon.
Quel jouet monte et descend au bout d’une ficelle ?|Le yo-yo|Le hula hoop|La toupie|Le diabolo|On en voit déjà sur des vases de la Grèce antique.
Que louait-on au vidéoclub ?|Des films|Des voitures|Des vélos|Des costumes|Il fallait les rendre rembobinés.

Quel baladeur Sony a-t-il lancé en 1979 ?|Le Walkman|Le Discman|L’iPod|Le Minidisc|Il a permis d’écouter sa musique en marchant.
Quel téléphone de 2000 était réputé incassable et proposait « Snake » ?|Le Nokia 3310|Le Motorola Razr|Le BlackBerry|L’iPhone|Il s’en est vendu plus de 120 millions.
Quelle émission jeunesse présentait Dorothée sur TF1 ?|Club Dorothée|Les Minikeums|L’Île aux enfants|Récré A2|Elle a fait connaître en France « Dragon Ball » et « Les Chevaliers du Zodiaque ».
Quel réseau de blogs était le roi des adolescents français dans les années 2000 ?|Skyblog|Myspace|Copains d’avant|Caramail|Il a fermé en août 2023.

Que veut dire « Tamagotchi », à peu près ?|Œuf et montre|Petit ami|Poche magique|Animal perdu|Le nom mélange « tamago », l’œuf, et « watch », la montre.
Quel format a perdu la guerre des cassettes vidéo contre la VHS ?|Le Betamax|Le LaserDisc|Le Super 8|Le DVD|Sony a pourtant continué à vendre ses cassettes jusqu’en 2016.
En quelle année l’euro est-il arrivé dans nos porte-monnaie ?|2002|1999|2000|2001|Un euro valait 6,55957 francs.
Quel est le nom de l’ordinateur français des écoles dans les années 1980 ?|Le Thomson MO5|L’Amstrad CPC|Le Commodore 64|L’Atari ST|Il était au cœur du plan « Informatique pour tous », lancé en 1985.`},
drapeaux:{n:'Drapeaux et emblèmes',l:`Quelles sont les couleurs du drapeau français ?|Bleu, blanc, rouge|Vert, blanc, rouge|Noir, jaune, rouge|Bleu, jaune, rouge|Le bleu et le rouge sont les couleurs de Paris, le blanc celle du roi.
Quel pays a des étoiles et des bandes rouges et blanches sur son drapeau ?|Les États-Unis|Le Mexique|L’Inde|Le Brésil|Cinquante étoiles pour les États, treize bandes pour les premières colonies.
Quel pays a un drapeau vert, blanc et rouge, bandes verticales ?|L’Italie|L’Espagne|La Belgique|La Suisse|Le Mexique a les mêmes couleurs, avec un aigle au centre.
Quel symbole voit-on sur le drapeau suisse ?|Une croix blanche|Une étoile|Un ours|Un sapin|Les couleurs inversées ont donné l’emblème de la Croix-Rouge.

Combien d’étoiles compte le drapeau de l’Union européenne ?|Douze|Quinze|Vingt-sept|Neuf|Leur nombre ne dépend pas de celui des pays membres.
Quel pays a un cercle rouge sur fond vert ?|Le Bangladesh|Le Japon|Le Pakistan|Les Palaos|Le cercle est légèrement décalé du côté du mât.
Quel animal figure sur le drapeau du pays de Galles ?|Un dragon|Un lion|Une licorne|Un cerf|Il est rouge, sur un fond blanc et vert.
De quelles couleurs est le drapeau de l’Ukraine ?|Bleu et jaune|Rouge et blanc|Vert et jaune|Bleu et rouge|On y lit souvent le ciel au-dessus d’un champ de blé.

Quel pays a une arme moderne, un fusil d’assaut, sur son drapeau ?|Le Mozambique|L’Angola|Le Zimbabwe|Le Kenya|Une kalachnikov y croise une houe, au-dessus d’un livre.
Quels pays ont presque le même drapeau bleu, jaune et rouge ?|Le Tchad et la Roumanie|Le Mali et la Guinée|L’Irlande et l’Italie|La Pologne et Monaco|Seule la nuance du bleu les distingue.
Comment appelle-t-on l’étude des drapeaux ?|La vexillologie|L’héraldique|La numismatique|La sigillographie|Le mot vient du latin « vexillum », l’étendard.
Quel pays a un temple sur son drapeau ?|Le Cambodge|Le Laos|Le Népal|La Birmanie|C’est Angkor Vat.`},
fetes:{n:'Fêtes et Noël',l:`Quel jour fête-t-on Noël ?|Le 25 décembre|Le 31 décembre|Le 1er janvier|Le 6 décembre|La fête a été fixée à cette date à Rome, au IVe siècle.
Quels animaux tirent le traîneau du père Noël ?|Des rennes|Des chevaux|Des loups|Des lamas|Le plus célèbre, Rudolphe, a le nez rouge.
Que souffle-t-on sur un gâteau d’anniversaire ?|Des bougies|Des plumes|Des confettis|Des bulles|Il faut faire un vœu en silence.
Que crie-t-on à minuit le 31 décembre ?|Bonne année !|Joyeux Noël !|Poisson d’avril !|À vos marques !|Samoa et Kiribati sont parmi les premiers à le crier.

Sous quelle plante s’embrasse-t-on au Nouvel An ?|Le gui|Le houx|Le lierre|Le sapin|Les Gaulois le tenaient pour une plante sacrée.
Quelle fête juive dure huit jours, avec un chandelier ?|Hanoucca|Pessah|Yom Kippour|Pourim|On allume une bougie de plus chaque soir.
Quelle boisson pétillante ouvre-t-on au réveillon ?|Le champagne|Le porto|Le cidre doux|Le saké|Le bouchon peut partir à plus de 40 km/h.
Quel jour mange-t-on des crêpes, le 2 février ?|La Chandeleur|Mardi gras|L’Épiphanie|La Toussaint|La tradition veut qu’on les fasse sauter avec une pièce dans la main.

Combien de grains de raisin mange-t-on à minuit en Espagne au Nouvel An ?|Douze|Sept|Vingt-quatre|Un|Un à chaque coup de l’horloge.
Combien de desserts compte le Noël provençal ?|Treize|Sept|Douze|Dix|Ils rappellent Jésus et ses douze apôtres.
Dans quelle région trouve-t-on la plus ancienne trace du sapin de Noël en France ?|L’Alsace|La Provence|La Bretagne|L’Auvergne|Une archive de Sélestat le mentionne dès 1521.
Quelle fête américaine a lieu le quatrième jeudi de novembre ?|Thanksgiving|Labor Day|Memorial Day|Independence Day|Le « Black Friday » tombe le lendemain.`},
justice:{n:'Police, lois et justice',l:`Que porte un juge ou un avocat au tribunal ?|Une robe|Un maillot|Une blouse blanche|Une cape rouge|La robe noire cache les différences entre les avocats.
Quel objet tient la Justice dans ses statues ?|Une balance|Une horloge|Un parapluie|Une lyre|Elle a aussi une épée, et souvent un bandeau sur les yeux.
Où enferme-t-on les personnes condamnées ?|En prison|À la mairie|Au musée|À l’hôtel|En France, il en existe plus de 180.
Qui défend un accusé au tribunal ?|L’avocat|Le greffier|Le procureur|Le maire|S’il ne peut pas en payer un, l’État l’aide.

À quel âge est-on majeur en France ?|18 ans|16 ans|21 ans|20 ans|C’était 21 ans avant 1974.
Qui célèbre un mariage civil en France ?|Le maire|Le notaire|Le préfet|Le juge|Ou l’un de ses adjoints, avec une écharpe tricolore.
Quelle peine a été abolie en France en 1981 ?|La peine de mort|Le bagne|L’exil|Les travaux forcés|Robert Badinter a porté la loi, au début du mandat de François Mitterrand.
Quel est le service de police d’élite français, avec le GIGN pour la gendarmerie ?|Le RAID|Le SWAT|Le FBI|La DGSE|Il a été créé en 1985.

Quel tribunal juge les crimes les plus graves avec un jury de citoyens ?|La cour d’assises|Le tribunal correctionnel|La cour de cassation|Le conseil de prud’hommes|Les jurés sont tirés au sort sur les listes électorales.
Quel texte Napoléon a-t-il fait adopter en 1804 ?|Le Code civil|Le Code pénal|La Constitution|Le Code du travail|Une partie de ses articles est encore en vigueur.
Quel article du Code civil dit que chacun a droit au respect de sa vie privée ?|L’article 9|L’article 1|L’article 49.3|L’article 212|Il date de 1970.
Combien de membres nommés siègent au Conseil constitutionnel ?|Neuf|Sept|Douze|Quinze|Leur mandat dure neuf ans et ne peut pas être renouvelé.`},
tele:{n:'La télévision',l:`Quel objet sert à changer de chaîne depuis le canapé ?|La télécommande|La manette|Le grille-pain|L’interphone|Les premiers modèles étaient reliés à la télé par un fil.
Dans quelle émission des candidats survivent-ils sur une île ?|Koh-Lanta|The Voice|Top Chef|Questions pour un champion|La version française existe depuis 2001.
Dans quelle émission les jurés se retournent-ils dans leur fauteuil ?|The Voice|Star Academy|Danse avec les stars|Nouvelle Star|Ils écoutent d’abord sans voir le candidat.
Que fait-on dans « Top Chef » ?|On cuisine|On chante|On danse|On court|Il faut rendre son tablier quand on est éliminé.

Quel présentateur a longtemps animé « Questions pour un champion » ?|Julien Lepers|Jean-Pierre Foucault|Nagui|Laurent Romejko|Il l’a présentée de 1988 à 2016.
Dans quelle émission demande-t-on « C’est votre dernier mot ? »|Qui veut gagner des millions ?|Le Juste Prix|Motus|Pyramide|Les candidats pouvaient appeler un ami.
Dans quel jeu les chiffres doivent-ils mener au « compte est bon » ?|Des chiffres et des lettres|Motus|Le Maillon faible|Intervilles|Il est né en 1965, sous le nom « Le mot le plus long ».
Quel jeu envoie des équipes chercher des clés dans un fort en mer ?|Fort Boyard|Intervilles|La Carte aux trésors|Pékin Express|Le père Fouras y pose ses énigmes.

En quelle année la télévision française est-elle passée à la couleur ?|1967|1954|1975|1981|C’était le 1er octobre, sur la deuxième chaîne.
Quel procédé de télévision en couleur a été inventé en France ?|Le SECAM|Le PAL|Le NTSC|Le HDMI|Henri de France l’a mis au point.
Quelle série se passe à Dallas, au ranch de Southfork ?|Dallas|Dynastie|Santa Barbara|Côte Ouest|« Qui a tiré sur J.R. ? » a tenu le monde en haleine en 1980.
Quel feuilleton américain, diffusé en France dès 1989, suit les Newman et les Abbott ?|Les Feux de l’amour|Amour, gloire et beauté|Santa Barbara|Top Models|Il existe depuis 1973 aux États-Unis.`},
danse:{n:'La danse',l:`Quelle jupe porte la danseuse classique ?|Le tutu|Le kilt|Le paréo|Le sari|Le plus court et rigide s’appelle « tutu plateau ».
Quelle danse fait bouger les hanches, à Hawaï ?|Le hula|Le tango|La valse|La bourrée|Les gestes des mains racontent une histoire.
Que fait un danseur de hip-hop sur le dos ou la tête ?|Il tourne|Il dort|Il nage|Il jongle|La figure sur le dos s’appelle le « windmill », le moulin à vent.
Combien de personnes dansent une valse ensemble ?|Deux|Une|Quatre|Dix|On la trouvait scandaleuse à ses débuts, car les danseurs se tenaient de près.

Quelle danse, menée en ligne, vient des saloons ?|La country|Le flamenco|Le menuet|La polka|La « line dance » se danse sans partenaire.
Quel danseur glisse en arrière en semblant marcher en avant ?|Michael Jackson|Fred Astaire|James Brown|John Travolta|Il a montré son « moonwalk » en 1983, sur « Billie Jean ».
Quelle danse à froufrous et grands battements est née à Paris ?|Le french cancan|Le charleston|Le madison|Le menuet|Le Moulin-Rouge en a fait sa spécialité.
De quel pays vient la samba ?|Le Brésil|Cuba|L’Argentine|La Colombie|Ses racines sont africaines, à Bahia.

Combien de positions de base des pieds compte la danse classique ?|Cinq|Trois|Sept|Neuf|Pierre Beauchamp les a fixées à l’époque de Louis XIV. Serge Lifar en a ajouté deux.
Quel chorégraphe a créé « Le Sacre du printemps » en 1913 ?|Vaslav Nijinski|Marius Petipa|Maurice Béjart|Serge Lifar|La première, à Paris, a tourné au vacarme dans la salle.
Quelle discipline de danse est entrée aux Jeux de Paris en 2024 ?|Le breaking|La salsa|Le tango|Les claquettes|Elle n’est pas au programme de Los Angeles 2028.
De quelle île vient le merengue ?|Hispaniola|Cuba|La Jamaïque|Porto Rico|Il est né en République dominicaine, qui partage l’île avec Haïti.`},
superstitions:{n:'Superstitions et voyance',l:`Quel animal noir porterait malheur en croisant ta route ?|Le chat|Le chien|Le cheval|Le lapin|En Grande-Bretagne, il porte plutôt bonheur.
Quel jour est réputé porter malheur, ou chance ?|Le vendredi 13|Le lundi 1er|Le mardi 12|Le dimanche 7|En Espagne et en Grèce, on craint plutôt le mardi 13.
Sous quel objet évite-t-on de passer ?|Une échelle|Un pont|Un arbre|Un lampadaire|Et c’est aussi plus prudent pour la tête.
Que lit une voyante dans la main ?|Les lignes|Les ongles|Les veines|Les bagues|L’art de lire les mains s’appelle la chiromancie.

Que faut-il toucher pour éloigner le mauvais sort ?|Du bois|Du fer blanc|De la laine|Du verre|En Italie, on touche plutôt du fer.
Quel fer accroche-t-on pour porter chance ?|Un fer à cheval|Un fer à repasser|Un fer à friser|Un fer à souder|Les deux bouts vers le haut, pour que la chance ne s’échappe pas.
Combien d’arcanes majeurs compte le tarot divinatoire ?|22|13|52|78|Le Mat, c’est-à-dire le fou, n’a en général pas de numéro.
Quelle couleur évite-t-on au théâtre en France ?|Le vert|Le bleu|Le rouge|Le blanc|Des teintures vertes contenaient autrefois des produits toxiques.

Quel nombre est redouté au Japon et en Chine, car il se prononce comme « mort » ?|4|7|9|13|Certains immeubles n’ont pas de quatrième étage.
Comment appelle-t-on la peur du nombre 13 ?|La triskaïdékaphobie|L’hexaphobie|La numérophobie|La tétraphobie|Du grec « treiskaideka », treize.
Avec quoi pratique-t-on la cartomancie ?|Des cartes|Des os|Des feuilles de thé|Des miroirs|Avec les feuilles de thé, on parle de tasséographie.
Qui prédisait l’avenir au temple d’Apollon, à Delphes ?|La Pythie|La Sibylle de Cumes|Cassandre|Circé|Ses réponses, obscures, étaient interprétées par des prêtres.`},
nombres:{n:'Chiffres et logique',l:`Combien font deux douzaines ?|24|12|20|22|Une douzaine de douzaines s’appelle une grosse.
Quelle est la moitié de 50 ?|25|20|30|15|Et le quart fait 12,5.
Combien y a-t-il de minutes dans une heure ?|60|100|50|90|Compter par soixante nous vient des Babyloniens.
Quel nombre vient après 999 ?|1 000|9 910|1 999|9 999|C’est le plus petit nombre à quatre chiffres.

Un escargot monte de 3 mètres le jour et glisse de 2 la nuit. En combien de jours sort-il d’un puits de 5 mètres ?|3|5|2|4|Le troisième jour, il part de 2 mètres, monte à 5 et sort sans glisser.
Quel nombre continue la suite 1, 1, 2, 3, 5, 8… ?|13|11|12|16|C’est la suite de Fibonacci : on additionne les deux derniers.
Combien vaut 2 puissance 10 ?|1 024|512|1 000|2 048|C’est pourquoi un kilooctet a longtemps valu 1 024 octets.
Une batte et une balle coûtent 1,10 €. La batte coûte 1 € de plus. Combien coûte la balle ?|5 centimes|10 centimes|1 centime|15 centimes|La batte coûte alors 1,05 €, soit bien 1 € de plus.

Comment appelle-t-on un nombre égal à la somme de ses diviseurs, comme 6 ou 28 ?|Un nombre parfait|Un nombre premier|Un nombre d’or|Un nombre amical|6 = 1 + 2 + 3. Le suivant après 28 est 496.
Combien vaut le nombre d’or, à peu près ?|1,618|1,414|2,718|3,142|1,414 est la racine de 2 et 2,718 le nombre e.
Combien de poignées de main échangent 10 personnes qui se saluent toutes ?|45|90|100|50|Dix fois neuf, divisé par deux, car chaque poignée en compte deux.
Qui a démontré le grand théorème de Fermat en 1994 ?|Andrew Wiles|Grigori Perelman|Cédric Villani|Henri Poincaré|Le problème résistait depuis plus de 350 ans.`},
robots:{n:'Robots et intelligence artificielle',l:`Comment appelle-t-on une machine qui passe l’aspirateur toute seule ?|Un robot aspirateur|Un drone|Un ascenseur|Un automate bancaire|Le Roomba, l’un des plus connus, est sorti en 2002.
Quel robot du cinéma compacte des déchets sur une Terre déserte ?|WALL-E|Terminator|R2-D2|Goldorak|Il tombe amoureux d’Ève, une sonde venue chercher une plante.
Quel engin vole grâce à plusieurs petites hélices ?|Un drone|Un sous-marin|Un robot mixeur|Un planeur|Beaucoup en ont quatre, d’où le nom de quadricoptère.
Que faut-il recharger pour qu’un robot fonctionne ?|Sa batterie|Son moteur à eau|Ses pneus|Son écran|Certains retournent seuls à leur base.

Quelle entreprise a lancé ChatGPT en 2022 ?|OpenAI|Google|Apple|IBM|Il a dépassé cent millions d’utilisateurs en environ deux mois.
Quel champion d’échecs a perdu contre l’ordinateur Deep Blue en 1997 ?|Garry Kasparov|Bobby Fischer|Anatoli Karpov|Magnus Carlsen|Il avait battu une première version l’année précédente.
Que cherche à savoir le test de Turing ?|Si une machine passe pour un humain|Si un robot sait marcher|La vitesse d’un calcul|La force d’un bras|Alan Turing l’a imaginé en 1950, comme un « jeu de l’imitation ».
Combien de lois de la robotique Isaac Asimov a-t-il d’abord imaginées ?|Trois|Une|Cinq|Dix|La première interdit de blesser un être humain.

Quel écrivain tchèque a fait connaître le mot « robot » en 1920 ?|Karel Čapek|Franz Kafka|Isaac Asimov|Milan Kundera|C’est son frère Josef qui lui a soufflé le mot, tiré de « robota », la corvée.
Quel jeu le programme AlphaGo a-t-il gagné contre Lee Sedol en 2016 ?|Le go|Les échecs|Le poker|Le shogi|Il a remporté quatre parties sur cinq.
Quel Français a construit un canard mécanique au XVIIIe siècle ?|Jacques de Vaucanson|Blaise Pascal|Robert-Houdin|Denis Papin|Le canard semblait manger et digérer du grain.
Comment s’appelle l’ordinateur de « 2001, l’Odyssée de l’espace » ?|HAL 9000|Skynet|Mother|Deep Thought|Chaque lettre de HAL précède d’un rang celles d’IBM.`},
imaginaires:{n:'Mondes imaginaires',l:`Dans quelle école Harry Potter apprend-il la magie ?|Poudlard|Beauxbâtons|Durmstrang|Serpentard|On y arrive en train depuis Londres.
Quel petit être aux pieds poilus est Frodon ?|Un hobbit|Un elfe|Un nain|Un gobelin|Il vit dans la Comté, au milieu des collines.
Quelle arme lumineuse manient les Jedi ?|Le sabre laser|L’arc|Le marteau|Le fouet|Son bruit mélange un projecteur de cinéma et un téléviseur.
Quel garçon ne veut pas grandir et vit au Pays imaginaire ?|Peter Pan|Pinocchio|Mowgli|Tom Pouce|Il a perdu son ombre dans la chambre de Wendy.

Par quel meuble entre-t-on dans le monde de Narnia ?|Une armoire|Un miroir|Un lit|Une horloge|Lucy la découvre en jouant à cache-cache.
Comment s’appelle l’elfe de maison libéré par une chaussette ?|Dobby|Kreattur|Winky|Hedwige|Harry a caché la chaussette dans un journal.
Quel peuple bleu vit sur la lune Pandora ?|Les Na’vi|Les Wookiees|Les Vulcains|Les Ewoks|Ils mesurent environ trois mètres.
Quelle famille a pour devise « L’hiver vient » ?|Les Stark|Les Lannister|Les Targaryen|Les Baratheon|Leur emblème est un loup géant du Nord.

Sur quoi repose le Disque-monde de Terry Pratchett ?|Quatre éléphants sur une tortue|Un arbre géant|Un serpent|Trois baleines|La tortue s’appelle la Grande A’Tuin.
Quelle substance récolte-t-on sur la planète Arrakis, dans « Dune » ?|L’épice|Le mithril|Le tylium|La carbonite|Les vers des sables géants jouent un rôle dans sa formation.
Quel est le vrai prénom de Voldemort ?|Tom|Severus|Lucius|Albus|Tom Elvis Jedusor en version française, pour que l’anagramme fonctionne.
Quel auteur a imaginé Cthulhu ?|H. P. Lovecraft|Edgar Allan Poe|Stephen King|Robert E. Howard|La nouvelle « L’Appel de Cthulhu » date de 1928.`},
celebrites:{n:'Célébrités',l:`Quel footballeur français porte le nom de Kylian ?|Mbappé|Griezmann|Zidane|Giroud|Il a marqué trois buts en finale du Mondial 2022.
Quelle chanteuse interprète « Dernière danse », sortie en 2013 ?|Indila|Angèle|Aya Nakamura|Zaz|Son clip a dépassé le milliard de vues.
Quelle princesse britannique, mère de William et Harry, est morte à Paris ?|Diana|Kate|Anne|Margaret|L’accident a eu lieu en août 1997, sous le pont de l’Alma.
Quel astronaute français a photographié la Terre depuis l’ISS ?|Thomas Pesquet|Nicolas Hulot|Cyril Lignac|Michel Drucker|Il y a séjourné deux fois, en 2016 et en 2021.

Quel était le vrai prénom de Marilyn Monroe ?|Norma Jeane|Mary Ann|Betty|Grace|Elle a pris le nom de jeune fille de sa mère, Monroe.
Quelle actrice est devenue princesse de Monaco en 1956 ?|Grace Kelly|Audrey Hepburn|Brigitte Bardot|Sophia Loren|Elle avait tourné trois films avec Alfred Hitchcock.
Quel acteur français a joué dans « À bout de souffle » et « L’As des as » ?|Jean-Paul Belmondo|Alain Delon|Lino Ventura|Jean Gabin|Il faisait beaucoup de ses cascades lui-même.
Quel humoriste a fondé les Restos du Cœur ?|Coluche|Pierre Desproges|Thierry Le Luron|Raymond Devos|Il a lancé l’idée à la radio en septembre 1985.

Quel était le vrai nom de Molière ?|Jean-Baptiste Poquelin|François-Marie Arouet|Henri Beyle|Aurore Dupin|François-Marie Arouet est Voltaire, Henri Beyle est Stendhal, Aurore Dupin est George Sand.
Sous quel nom connaît-on Reginald Dwight ?|Elton John|Sting|David Bowie|Freddie Mercury|Il a emprunté ses noms à deux musiciens de son premier groupe.
Quelle chanteuse a été naturalisée française en 1937 et est entrée au Panthéon en 2021 ?|Joséphine Baker|Dalida|Mistinguett|Édith Piaf|Elle a aussi été agente de renseignement dans la Résistance.
Quelle actrice de Hollywood a co-inventé un système de transmission radio ?|Hedy Lamarr|Ava Gardner|Ingrid Bergman|Rita Hayworth|Son brevet de 1942 utilise le saut de fréquence, une idée reprise plus tard par le Bluetooth.`},
psycho:{n:'Phobies et psychologie',l:`De quoi a-t-on peur quand on est arachnophobe ?|Des araignées|Des serpents|Du noir|Des clowns|C’est l’une des phobies les plus répandues.
Que fait-on quand on est somnambule ?|On marche en dormant|On parle au téléphone|On dort debout|On rêve éveillé|Le réveiller n’est pas dangereux, mais il peut être désorienté.
Comment appelle-t-on un mauvais rêve ?|Un cauchemar|Un mirage|Un vertige|Un sortilège|Dans le folklore, c’était un démon qui pesait sur le dormeur.
Quelle peur ressent-on enfermé dans un ascenseur ?|La claustrophobie|L’agoraphobie|L’aquaphobie|Le trac|Elle concerne tous les espaces fermés.

Quel médecin viennois a fondé la psychanalyse ?|Sigmund Freud|Carl Jung|Ivan Pavlov|Jacques Lacan|Ses patients s’allongeaient sur un divan, offert par l’une d’elles.
Avec quels animaux Pavlov a-t-il étudié les réflexes ?|Des chiens|Des rats|Des pigeons|Des singes|Ils finissaient par saliver avant même de voir la nourriture.
Que craint-on quand on est coulrophobe ?|Les clowns|Les couleuvres|La couleur|Les foules|Le film « Ça » n’a rien arrangé.
Comment appelle-t-on l’attachement d’un otage à son ravisseur ?|Le syndrome de Stockholm|Le syndrome de Paris|Le complexe d’Œdipe|L’effet Mandela|Il doit son nom à une prise d’otages dans une banque suédoise en 1973.

Quel effet rend les moins compétents trop sûrs d’eux ?|L’effet Dunning-Kruger|L’effet Barnum|L’effet Pygmalion|L’effet Streisand|Deux psychologues l’ont décrit en 1999.
Qu’est-ce que la paréidolie ?|Voir des visages dans des objets|Oublier les prénoms|Avoir peur du vide|Entendre des couleurs|Un nuage ou une prise électrique suffisent.
Que perçoit une personne synesthète ?|Des sens mélangés|Les ultrasons|Le futur|La musique seulement|Elle peut, par exemple, voir une couleur pour chaque lettre.
Quel psychologue a testé l’obéissance avec de faux chocs électriques ?|Stanley Milgram|Philip Zimbardo|Solomon Asch|Jean Piaget|Environ deux personnes sur trois sont allées jusqu’au bout dans la version la plus connue.`},
metiers:{n:'Métiers d’hier et d’aujourd’hui',l:`Qui fabrique le pain ?|Le boulanger|Le boucher|Le cordonnier|Le fleuriste|Il commence souvent sa journée avant quatre heures du matin.
Qui éteint les incendies ?|Le pompier|Le plombier|Le facteur|Le postier|En France, la plupart sont volontaires.
Qui coupe les cheveux ?|Le coiffeur|Le cuisinier|Le couvreur|Le tailleur|Autrefois, le barbier faisait aussi de petites opérations.
Qui s’occupe des animaux malades ?|Le vétérinaire|Le dresseur|Le berger|Le pharmacien|La première école vétérinaire du monde a ouvert à Lyon en 1761.

Que répare un cordonnier ?|Des chaussures|Des cordes|Des violons|Des serrures|Son nom vient de Cordoue, ville réputée pour son cuir.
Que fabrique un ébéniste ?|Des meubles|Des bijoux|Des bougies|Des tonneaux|L’ébène est un bois noir très dur.
Qui entretient et répare les cheminées et leurs conduits ?|Le ramoneur|Le rémouleur|Le chaudronnier|Le charbonnier|Au XIXe siècle, on y envoyait souvent des enfants venus de Savoie.
Que fait un apiculteur ?|Il élève des abeilles|Il cultive des pommes|Il dresse des aigles|Il soigne les arbres|La fumée calme la ruche quand il l’ouvre.

Que faisait un rémouleur ?|Il aiguisait les couteaux|Il réparait les moulins|Il vendait du beurre|Il moulait des statues|Il passait de rue en rue avec sa meule.
Que fabrique un facteur d’orgues ?|Des instruments|Des lettres|Des grilles|Des vitraux|« Facteur » vient du latin et veut dire « celui qui fait ».
Que dirige un chef de rang ?|Quelques tables d’un restaurant|Un orchestre|Une troupe de théâtre|Une file de soldats|Au-dessus de lui, on trouve le maître d’hôtel.
Que faisait un allumeur de réverbères au XIXe siècle ?|Il éclairait les rues le soir|Il vendait des allumettes|Il gardait les phares|Il chauffait les usines|Le Petit Prince en rencontre un sur sa cinquième planète.`},
codes:{n:'Codes secrets et espions',l:`Quel agent secret britannique aime son cocktail au shaker ?|James Bond|Sherlock Holmes|Mr Bean|Jason Bourne|Ian Fleming lui a donné le nom d’un ornithologue.
Avec quelle encre écrit-on un message caché ?|L’encre invisible|L’encre de Chine|L’encre rouge|L’encre dorée|Le jus de citron marche très bien : la chaleur le fait brunir.
Que protège un mot de passe ?|Un compte|Une plante|Un gâteau|Une chanson|Le plus utilisé reste « 123456 », et c’est une très mauvaise idée.
Quel message envoie-t-on en Morse pour appeler à l’aide ?|SOS|OK|FIN|STOP|Trois points, trois traits, trois points.

Quel code décale chaque lettre d’un même nombre de rangs ?|Le code de César|Le code Morse|Le code-barres|Le code QR|Jules César décalait les lettres de trois rangs.
Quelle machine de chiffrement les Allemands utilisaient-ils pendant la guerre ?|Enigma|Colossus|Ultra|Magic|Les Britanniques l’ont percée à Bletchley Park, après des travaux polonais décisifs.
Quel service secret américain a son siège à Langley ?|La CIA|Le FBI|La NSA|Le KGB|Elle a été créée en 1947.
Quelle danseuse a été fusillée pour espionnage en France en 1917 ?|Mata Hari|Joséphine Baker|Isadora Duncan|La Goulue|Elle était née aux Pays-Bas sous le nom de Margaretha Zelle.

Quel peuple amérindien a prêté sa langue aux codes américains dans le Pacifique ?|Les Navajos|Les Sioux|Les Apaches|Les Iroquois|Leur code n’a jamais été percé par le Japon.
Comment appelle-t-on l’art de cacher un message dans une image ou un texte ?|La stéganographie|La cryptanalyse|La sténographie|La calligraphie|Une lettre anodine peut ainsi en contenir une autre.
Quel système de chiffrement porte les initiales de Rivest, Shamir et Adleman ?|RSA|AES|DES|SHA|Publié en 1977, il repose sur la difficulté de décomposer de très grands nombres.
Quel manuscrit illustré du XVe siècle n’a jamais été déchiffré ?|Le manuscrit de Voynich|Le livre de Kells|Le codex Gigas|Le codex de Leicester|Il montre des plantes que personne n’a pu identifier avec certitude.`},
farwest:{n:'Far West',l:`Comment appelle-t-on un gardien de vaches américain ?|Un cow-boy|Un shérif|Un trappeur|Un pionnier|Beaucoup étaient noirs ou mexicains.
Que cherchaient les prospecteurs dans les rivières ?|De l’or|Du pétrole|Des perles|Du sel|Ils secouaient le sable dans une large assiette, la batée.
Dans quelle tente vivaient les Indiens des Plaines ?|Le tipi|L’igloo|La yourte|La case|Les perches étaient recouvertes de peaux de bison.
Quel insigne porte le shérif ?|Une étoile|Une lune|Une couronne|Un cœur|Elle a cinq, six ou sept branches selon les comtés.

Quel spectacle Buffalo Bill a-t-il emmené jusqu’en Europe ?|Le Wild West Show|Le Moulin-Rouge|Le cirque Barnum|Le rodéo de Calgary|Sitting Bull y a participé une saison, en 1885.
Quel hors-la-loi a été abattu par Pat Garrett en 1881 ?|Billy the Kid|Jesse James|Butch Cassidy|Doc Holliday|Il avait une vingtaine d’années.
Quelle ruée a peuplé la Californie à partir de 1848 ?|La ruée vers l’or|La ruée vers le pétrole|La ruée vers les terres|La ruée vers le sel|Les arrivants de 1849 ont donné leur surnom à l’équipe de football des 49ers.
Qui a réalisé « Le Bon, la Brute et le Truand » ?|Sergio Leone|John Ford|Clint Eastwood|Howard Hawks|Il a surtout été tourné en Espagne.

Quel chef lakota était présent à la bataille de Little Bighorn ?|Sitting Bull|Geronimo|Cochise|Pontiac|Le régiment du général Custer y a été écrasé en juin 1876.
Dans quelle ville a eu lieu la fusillade d’O.K. Corral ?|Tombstone|Dodge City|Deadwood|Abilene|En 1881, elle a duré environ trente secondes.
Quel courrier à cheval a relié le Missouri à la Californie en 1860 ?|Le Pony Express|La Wells Fargo|L’Overland Mail|L’Union Pacific|Il n’a duré que dix-huit mois : le télégraphe l’a remplacé.
De quel peuple était Geronimo ?|Apache|Sioux|Cheyenne|Comanche|Il s’est rendu en 1886, après des années de fuite.`},
mangas:{n:'Mangas et Japon',l:`Dans quel sens lit-on un manga japonais ?|De droite à gauche|De gauche à droite|De bas en haut|En diagonale|La couverture se trouve donc là où nous mettons le dos.
Quel héros de manga a une queue de singe et cherche des boules de cristal ?|Son Goku|Naruto|Luffy|Conan|Il est inspiré du Roi-Singe, un héros de légende chinoise.
Quel poisson cru mange-t-on sur du riz au Japon ?|Le sushi|Le ramen|Le mochi|Le tempura|Sans riz, les tranches de poisson s’appellent des sashimis.
Quel guerrier japonais portait un katana ?|Le samouraï|Le sumo|La geisha|Le bonze|Il en portait deux : un long et un court.

Quel fruit mange Luffy dans « One Piece » ?|Un fruit du démon|Une pomme d’or|Une pêche magique|Un senzu|Son corps devient élastique, mais il ne peut plus nager.
Quel carnet tue la personne dont on écrit le nom ?|Le Death Note|Le Grimoire|Le Nen|Le Codex|Light Yagami le ramasse dans la cour de son lycée.
Que veut dire « karaoké » ?|Orchestre vide|Chanson folle|Voix du soir|Micro d’or|« Kara » veut dire vide, comme dans karaté, la « main vide ».
Quelle montagne est la plus haute du Japon ?|Le mont Fuji|Le mont Aso|Le mont Hakone|Le mont Koya|Il culmine à 3 776 mètres.

Quel auteur est surnommé le « dieu du manga » ?|Osamu Tezuka|Akira Toriyama|Eiichiro Oda|Hayao Miyazaki|Il a créé « Astro Boy » et « Black Jack ».
Quel mangaka a dessiné « Dr Slump » avant « Dragon Ball » ?|Akira Toriyama|Masashi Kishimoto|Rumiko Takahashi|Naoki Urasawa|Il a aussi dessiné les personnages du jeu vidéo « Dragon Quest ».
Dans quel manga l’humanité vit-elle derrière trois murs géants ?|L’Attaque des Titans|Fullmetal Alchemist|Tokyo Ghoul|Berserk|Ils s’appellent Maria, Rose et Sina.
Quel art japonais répare la céramique avec de l’or ?|Le kintsugi|L’ikebana|Le raku|Le sumi-e|Les fissures sont soulignées au lieu d’être cachées.`},
tresors:{n:'Bijoux et trésors',l:`Quelle pierre transparente orne souvent une bague de fiançailles ?|Le diamant|Le charbon|Le granit|L’ardoise|Il est fait de carbone, comme la mine d’un crayon.
Quel métal jaune sert à faire des bijoux ?|L’or|Le fer|Le plomb|L’étain|Il est si malléable qu’on peut l’aplatir en feuilles presque transparentes.
Dans quel animal trouve-t-on une perle ?|L’huître|Le crabe|Le homard|L’oursin|Elle recouvre de nacre un intrus entré dans sa coquille.
Que porte un roi sur la tête lors de son sacre ?|Une couronne|Un casque|Un béret|Un turban|Celles d’Angleterre sont gardées à la tour de Londres.

De quelle couleur est un saphir, le plus souvent ?|Bleu|Rouge|Vert|Noir|Rubis et saphir sont le même minéral, le corindon.
Combien de carats a l’or pur ?|24|18|100|12|L’or de 18 carats en contient donc 75 %.
Quel orfèvre faisait des œufs précieux pour le tsar ?|Fabergé|Cartier|Boucheron|Lalique|Le premier œuf impérial date de 1885.
Quelle pierre violette est une variété de quartz ?|L’améthyste|La topaze|Le grenat|La turquoise|Les Grecs pensaient qu’elle protégeait de l’ivresse.

Quel est le plus gros diamant brut de joaillerie jamais trouvé ?|Le Cullinan|Le Koh-i-Noor|Le Régent|Le Hope|Trouvé en Afrique du Sud en 1905, il pesait plus de 3 100 carats.
Dans quel musée voit-on le diamant bleu Hope ?|Le Smithsonian de Washington|Le Louvre|Le British Museum|L’Ermitage|Il a été taillé dans le diamant bleu de Louis XIV, volé en 1792.
Combien pèse un carat de diamant ?|0,2 gramme|1 gramme|2 grammes|0,02 gramme|Le mot vient de la graine de caroubier, qui servait de poids.
Quelle pierre fossile a été extraite près de Whitby pour les bijoux de deuil ?|Le jais|L’onyx|L’obsidienne|L’ambre|La reine Victoria l’a mise à la mode après la mort du prince Albert.`},
frissons:{n:'Monstres et frissons',l:`Que craint un vampire ?|L’ail|Le chocolat|La neige|Les fleurs|Et aussi la lumière, les croix et les pieux.
En quoi se change le loup-garou à la pleine lune ?|En loup|En ours|En chat|En corbeau|On l’appelle aussi lycanthrope.
Que porte un fantôme de dessin animé ?|Un drap blanc|Une armure rose|Un pyjama rayé|Un maillot de bain|L’image vient du linceul qui enveloppait les morts.
Quel mort-vivant avance lentement en grognant ?|Le zombie|Le lutin|Le troll|Le gnome|Le mot vient d’Haïti et des croyances vaudoues.

Quel clown terrifie la ville de Derry dans « Ça » ?|Grippe-Sou|Le Joker|Bozo|Ronald|Pennywise, dans la version originale.
Dans quel hôtel se déroule « Shining » ?|L’Overlook|Le Bates Motel|Le Grand Budapest|Le Ritz|Stephen King en a eu l’idée au Stanley Hotel, dans le Colorado.
Quel tueur de cinéma attaque dans les rêves ?|Freddy Krueger|Jason Voorhees|Michael Myers|Ghostface|Son gant à lames et son pull rayé datent de 1984.
Quel prince a inspiré le nom de Dracula ?|Vlad l’Empaleur|Ivan le Terrible|Gilles de Rais|Barbe-Bleue|Ce prince de Valachie signait « Drăculea », le fils du dragon.

Quel film muet de 1922 met en scène le comte Orlok ?|Nosferatu|Le Cabinet du docteur Caligari|Metropolis|Vampyr|La veuve de Bram Stoker a fait condamner le film, et presque toutes les copies ont été détruites.
Quel masque porte Michael Myers dans « Halloween » ?|Un masque du capitaine Kirk repeint|Un masque de hockey|Un crâne|Un masque de clown|L’équipe l’avait acheté moins de deux dollars.
Quel réalisateur a tourné « La Nuit des morts-vivants » en 1968 ?|George A. Romero|John Carpenter|Wes Craven|Dario Argento|Le mot « zombie » n’est jamais prononcé dans le film.
De quelle région vient la Bête qui a terrorisé la Lozère de 1764 à 1767 ?|Le Gévaudan|Le Berry|Le Vercors|La Sologne|On lui attribue une centaine de morts.`},
scene:{n:'Théâtre et opéra',l:`Combien de coups frappe-t-on avant le lever du rideau ?|Trois|Un|Cinq|Dix|Avec un bâton appelé brigadier.
Que fait le public à la fin d’un bon spectacle ?|Il applaudit|Il ronfle|Il s’enfuit|Il chante l’hymne|S’il se lève, on parle d’ovation debout.
Qui souffle son texte au comédien qui l’a oublié ?|Le souffleur|Le concierge|Le placeur|Le chef d’orchestre|Il se cachait dans un trou, au bord de la scène.
Quel mot dit-on aux artistes pour leur porter chance ?|Merde|Merci|Pardon|Santé|Beaucoup de crottin devant le théâtre voulait dire beaucoup de spectateurs en calèche.

Dans quelle pièce Harpagon cherche-t-il sa cassette ?|L’Avare|Tartuffe|Le Bourgeois gentilhomme|Les Fourberies de Scapin|« Au voleur ! Au voleur ! À l’assassin ! »
Quel héros au grand nez Edmond Rostand a-t-il créé ?|Cyrano de Bergerac|Ruy Blas|Lorenzaccio|Figaro|La pièce a triomphé dès sa première, en décembre 1897.
Quel opéra raconte l’histoire d’une princesse égyptienne captive ?|Aïda|Tosca|Nabucco|La Bohème|Aïda est éthiopienne, prisonnière en Égypte. Verdi l’a créée au Caire en 1871.
Quel comédien français est célèbre pour ses mimes et son personnage de Bip ?|Marcel Marceau|Jacques Tati|Jean-Louis Barrault|Coluche|Pendant la guerre, il a aidé des enfants juifs à fuir vers la Suisse.

Qui a composé « Tosca » et « Madame Butterfly » ?|Giacomo Puccini|Giuseppe Verdi|Gioachino Rossini|Vincenzo Bellini|Il est mort avant d’avoir achevé « Turandot ».
Quel petit théâtre parisien joue « La Cantatrice chauve » depuis 1957 ?|La Huchette|L’Odéon|Le Châtelet|La Comédie-Française|La salle compte moins de cent places.
Comment appelle-t-on, au théâtre, le côté droit de la scène vu de la salle ?|Le côté cour|Le côté jardin|Le côté rue|Le côté loge|Pour s’en souvenir : « J.-C. », jardin à gauche et cour à droite.
Quelle pièce de Beckett met en scène Vladimir et Estragon ?|En attendant Godot|Fin de partie|Oh les beaux jours|La Dernière Bande|Godot n’arrive jamais.`}
};
/* Pour les vingt thèmes du grand quiz, des questions du niveau Génie en plus */
const QZ_GENIE={
geo:`Quelle est la capitale du Bhoutan ?|Thimphou|Katmandou|Dacca|Naypyidaw|Aucun feu tricolore n’y règle la circulation : un policier s’en charge.
Quel pays s’étend sur plus de 17 000 îles, dont Java et Sumatra ?|L’Indonésie|Les Philippines|La Malaisie|Les Maldives|Quelques milliers seulement sont habitées.
Quelle est la capitale du Kazakhstan ?|Astana|Almaty|Tachkent|Bichkek|Elle s’est appelée Noursoultan de 2019 à 2022.
Quel fleuve traverse Budapest, Vienne et Belgrade ?|Le Danube|L’Elbe|La Vistule|Le Dniestr|Il traverse ou longe dix pays, un record.
Quels sont les deux pays du monde entourés uniquement de pays sans accès à la mer ?|Liechtenstein et Ouzbékistan|Suisse et Népal|Laos et Tchad|Andorre et Bhoutan|On dit qu’ils sont doublement enclavés.`,
monde:`Quelle est la monnaie du Vietnam ?|Le dong|Le baht|Le won|Le kip|Un euro en vaut plus de 25 000.
Dans quel pays parle-t-on l’amharique ?|L’Éthiopie|Le Kenya|Le Maroc|Madagascar|Il s’écrit avec un alphabet de plus de deux cents signes.
Combien de langues officielles compte l’Afrique du Sud depuis 2023 ?|Douze|Trois|Sept|Onze|La langue des signes sud-africaine s’est ajoutée aux onze autres.
Quel pays suit un calendrier de treize mois ?|L’Éthiopie|L’Iran|Le Népal|La Thaïlande|Il a sept ou huit ans de retard sur le nôtre.
Comment dit-on « merci » en finnois ?|Kiitos|Tack|Takk|Aitäh|« Tack » est suédois et « aitäh » est estonien.`,
histoire:`Quel traité a mis fin à la guerre de Trente Ans en 1648 ?|Les traités de Westphalie|Le traité d’Utrecht|Le traité de Verdun|La paix d’Augsbourg|On y voit souvent la naissance des États modernes en Europe.
Quelle bataille Guillaume le Conquérant a-t-il gagnée en 1066 ?|Hastings|Bouvines|Azincourt|Poitiers|La tapisserie de Bayeux la raconte sur près de 70 mètres.
Quel petit-fils de Charlemagne a reçu la Francie occidentale en 843 ?|Charles le Chauve|Lothaire|Louis le Germanique|Pépin le Bref|Le traité de Verdun a partagé l’empire en trois.
Quelle dynastie régnait en Chine quand l’empire est tombé en 1912 ?|Les Qing|Les Ming|Les Tang|Les Han|Le dernier empereur, Puyi, avait six ans.
Quel tsar a aboli le servage en Russie en 1861 ?|Alexandre II|Nicolas II|Pierre le Grand|Ivan IV|Il est mort dans un attentat vingt ans plus tard.`,
espace:`Quelle planète tourne le plus lentement sur elle-même ?|Vénus|Mercure|Mars|Neptune|Il lui faut environ 243 jours terrestres pour un tour, et elle tourne à l’envers des autres.
Autour de quelle planète tourne Triton ?|Neptune|Uranus|Saturne|Jupiter|Il tourne dans le sens contraire de sa planète.
Quelle sonde a survolé Pluton en 2015 ?|New Horizons|Voyager 2|Cassini|Juno|Son voyage a duré neuf ans et demi.
Comment appelle-t-on le bord d’un trou noir, d’où rien ne revient ?|L’horizon des événements|La couronne|La chromosphère|Le périhélie|La première image d’un trou noir date de 2019.
Combien d’hommes ont marché sur la Lune ?|Douze|Deux|Six|Vingt-quatre|Le dernier, Eugene Cernan, l’a quittée en décembre 1972.`,
arts:`Qui a peint « Le Jardin des délices » ?|Jérôme Bosch|Pieter Brueghel|Jan van Eyck|Albrecht Dürer|Le triptyque est au musée du Prado, à Madrid.
Quel peintre a réalisé « Les Ménines » ?|Diego Vélasquez|Francisco de Goya|Le Greco|Murillo|Il s’y est représenté en train de peindre.
Quelle artiste italienne a peint « Judith décapitant Holopherne » ?|Artemisia Gentileschi|Sofonisba Anguissola|Lavinia Fontana|Rosalba Carriera|Elle a été la première femme admise à l’académie de dessin de Florence.
Quel mouvement Marcel Duchamp a-t-il marqué avec un urinoir ?|Le dadaïsme|Le fauvisme|Le futurisme|Le pop art|« Fontaine », signée « R. Mutt », date de 1917.
Dans quel musée se trouve « La Jeune Fille à la perle » ?|Le Mauritshuis de La Haye|Le Rijksmuseum|Le Louvre|La National Gallery|Vermeer l’a peinte vers 1665.`,
musique:`Quel compositeur a écrit « L’Art de la fugue » ?|Jean-Sébastien Bach|Georg Friedrich Haendel|Joseph Haydn|Antonio Vivaldi|La dernière fugue s’interrompt en plein milieu.
Combien de symphonies Beethoven a-t-il achevées ?|Neuf|Cinq|Quarante et une|Cent quatre|Quarante et une, c’est Mozart. Cent quatre, c’est Haydn.
Qui a composé « L’Oiseau de feu » ?|Igor Stravinsky|Serge Prokofiev|Dmitri Chostakovitch|Maurice Ravel|Le ballet a été créé à l’Opéra de Paris en 1910.
Quel jazzman a enregistré « Kind of Blue » en 1959 ?|Miles Davis|John Coltrane|Charlie Parker|Dizzy Gillespie|John Coltrane y joue du saxophone ténor.
Que veut dire « sforzando » sur une partition ?|Avec un accent soudain|De plus en plus lent|Très doucement|En liant les notes|On l’abrège « sfz ».`,
livres:`Qui a écrit « Ulysse », paru en 1922 ?|James Joyce|Virginia Woolf|T. S. Eliot|Samuel Beckett|Tout le roman se passe à Dublin, le 16 juin 1904.
Qui a écrit « Le Maître et Marguerite » ?|Mikhaïl Boulgakov|Léon Tolstoï|Boris Pasternak|Anton Tchekhov|Le diable y visite Moscou avec un chat géant.
Quel auteur a refusé le prix Nobel de littérature en 1964 ?|Jean-Paul Sartre|Albert Camus|André Gide|François Mauriac|Il refusait toutes les distinctions officielles.
Quel roman de Georges Perec n’utilise jamais la lettre « e » ?|La Disparition|Les Choses|Je me souviens|W ou le Souvenir d’enfance|Il fait environ 300 pages.
Quelle autrice a reçu le prix Nobel de littérature en 2022 ?|Annie Ernaux|Leïla Slimani|Marguerite Duras|Amélie Nothomb|C’est la première Française à l’avoir reçu.`,
animaux:`Quel animal a les crottes en forme de cubes ?|Le wombat|Le castor|Le lama|Le tatou|C’est la paroi inégale de son intestin qui leur donne cette forme.
Comment appelle-t-on le petit du cygne ?|Le cygneau|Le cygnon|L’oison|Le caneton|Il est gris, comme le vilain petit canard.
Quel mammifère marin porte une longue dent torsadée sur le front ?|Le narval|Le béluga|Le dugong|Le morse|Cette dent peut dépasser 2,50 mètres.
Quel oiseau fait le plus long voyage migratoire, d’un pôle à l’autre ?|La sterne arctique|La cigogne blanche|L’oie sauvage|L’hirondelle|Elle parcourt plus de 70 000 kilomètres par an.
Quel cri pousse la cigogne ?|Elle claquette|Elle cacarde|Elle glapit|Elle zinzinule|Elle fait claquer son bec. L’oie cacarde et la mésange zinzinule.`,
sciences:`Quel est le symbole chimique du tungstène ?|W|T|Tu|Tg|Il vient de son autre nom, le wolfram.
Quelle particule porte une charge négative ?|L’électron|Le proton|Le neutron|Le photon|J. J. Thomson l’a découverte en 1897.
Quelle est la température du zéro absolu, environ ?|−273 °C|−100 °C|−459 °C|0 °C|−459, c’est en degrés Fahrenheit.
Quel savant a formulé le principe d’incertitude en 1927 ?|Werner Heisenberg|Niels Bohr|Max Planck|Paul Dirac|On ne peut pas connaître parfaitement à la fois la position et la vitesse d’une particule.
Quel est le minéral le plus tendre de l’échelle de Mohs ?|Le talc|Le gypse|La calcite|Le quartz|On le raye facilement avec l’ongle.`,
corps:`Combien d’os compte le squelette d’un adulte ?|206|106|306|186|Un bébé en a près de 300, dont certains se soudent.
Quelle glande est surnommée la glande maîtresse ?|L’hypophyse|La thyroïde|Le thymus|Le pancréas|Elle a la taille d’un petit pois, à la base du cerveau.
Où se trouve l’os hyoïde ?|Dans le cou|Dans la main|Dans le pied|Dans le bassin|Il n’est relié directement à aucun autre os.
Quel nerf est le plus long et le plus gros du corps ?|Le nerf sciatique|Le nerf optique|Le nerf radial|Le nerf vague|Il part du bas du dos et descend dans la jambe.
Quel est le nom savant du hoquet ?|Le singultus|Le pruritus|L’épistaxis|La syncope|L’épistaxis est le saignement de nez.`,
cuisine:`Quel est l’ingrédient de base du miso ?|Le soja fermenté|Le poisson séché|L’algue|Le sésame|La pâte peut vieillir plusieurs mois, voire plusieurs années.
Quelle sauce est une béchamel au fromage râpé ?|La sauce Mornay|La sauce Soubise|La sauce Nantua|La sauce Périgueux|La Soubise est aux oignons, la Nantua aux écrevisses.
Quel cuisinier a créé la pêche Melba ?|Auguste Escoffier|Antonin Carême|Paul Bocuse|François Vatel|Il l’a imaginée à Londres pour la cantatrice Nellie Melba.
Quelle plante donne le goût des vraies bières depuis le Moyen Âge ?|Le houblon|L’anis|Le genièvre|La gentiane|C’est lui qui apporte l’amertume.
De quel pays vient l’injera, une grande galette spongieuse ?|L’Éthiopie|Le Sénégal|L’Inde|Le Yémen|Elle est faite de teff et sert d’assiette et de couverts.`,
cinema:`Qui a réalisé « Citizen Kane » ?|Orson Welles|John Ford|Billy Wilder|Frank Capra|Il avait 25 ans pendant le tournage.
Quel film a reçu la première Palme d’or d’une réalisatrice, en 1993 ?|La Leçon de piano|Titane|Anatomie d’une chute|Lost in Translation|Jane Campion l’a partagée avec le Chinois Chen Kaige.
Qui a réalisé « Les Sept Samouraïs » ?|Akira Kurosawa|Yasujirō Ozu|Kenji Mizoguchi|Takeshi Kitano|Le western « Les Sept Mercenaires » en est l’adaptation.
Quel film coréen a gagné l’Oscar du meilleur film en 2020 ?|Parasite|Old Boy|Dernier train pour Busan|Decision to Leave|C’était la première fois pour un film qui n’est pas en anglais.
Quel acteur a gagné trois Oscars du meilleur acteur, dont un pour « Lincoln » ?|Daniel Day-Lewis|Tom Hanks|Jack Nicholson|Marlon Brando|Les deux autres : « My Left Foot » et « There Will Be Blood ».`,
dessins:`Quel dessinateur a créé Corto Maltese ?|Hugo Pratt|Milo Manara|Jacques Tardi|Enki Bilal|Le marin apparaît en 1967 dans « La Ballade de la mer salée ».
Quel est le vrai nom d’Hergé ?|Georges Remi|André Franquin|Pierre Culliford|Maurice De Bevere|Ses initiales inversées, R. G., se lisent « Hergé ».
Quel dessinateur signe Peyo et a créé les Schtroumpfs ?|Pierre Culliford|Maurice De Bevere|Jean Roba|Albert Uderzo|Maurice De Bevere signait Morris et dessinait Lucky Luke.
Quel est le premier long métrage d’animation de Disney ?|Blanche-Neige|Pinocchio|Cendrillon|Fantasia|Il est sorti en décembre 1937.
Quel album de Tintin est resté inachevé ?|Tintin et l’Alph-Art|Tintin au Tibet|Vol 714 pour Sydney|L’Île Noire|Hergé est mort en 1983 en y travaillant.`,
sport:`Quel est le seul pays à avoir participé à toutes les Coupes du monde de football jusqu’en 2022 ?|Le Brésil|L’Allemagne|L’Italie|L’Argentine|Il en a gagné cinq.
En quelle année ont eu lieu les premiers Jeux d’hiver, à Chamonix ?|1924|1896|1936|1948|On parlait alors de « Semaine internationale des sports d’hiver ».
Combien de points rapporte un drop au rugby à XV ?|Trois|Deux|Cinq|Un|Autant qu’une pénalité réussie.
Quelle gymnaste a obtenu le premier 10 olympique, en 1976 ?|Nadia Comăneci|Simone Biles|Olga Korbut|Larissa Latynina|Le tableau d’affichage n’étant pas prévu pour, il a montré « 1.00 ».
Quelle joueuse a gagné 23 titres du Grand Chelem en simple ?|Serena Williams|Steffi Graf|Martina Navrátilová|Chris Evert|Steffi Graf en compte 22, Margaret Court 24.`,
jeux:`Comment appelle-t-on, aux échecs, le déplacement du roi et de la tour en un seul coup ?|Le roque|Le gambit|La fourchette|Le pat|Aucune des deux pièces ne doit avoir bougé avant.
Qui a créé le jeu vidéo Tetris en 1984 ?|Alekseï Pajitnov|Shigeru Miyamoto|Hideo Kojima|Sid Meier|Il travaillait à l’Académie des sciences de Moscou.
Combien d’intersections compte un grand plateau de go ?|361|324|400|256|Le plateau a 19 lignes sur 19.
Quel jeu de société a remporté le Spiel des Jahres en 1995 ?|Catan|Carcassonne|Dixit|Les Aventuriers du rail|Klaus Teuber était prothésiste dentaire.
Combien de tuiles compte un jeu de dominos classique, du double zéro au double six ?|28|21|36|49|Chaque combinaison n’y figure qu’une seule fois.`,
langue:`Quel nom savant porte le « mot sur le bout de la langue » ?|La léthologie|La logorrhée|L’anacoluthe|La glossolalie|C’est l’incapacité passagère de retrouver un mot que l’on connaît.
Quelle figure répète un mot au début de plusieurs phrases ?|L’anaphore|L’allitération|La litote|Le chiasme|« Moi président… » en est un exemple célèbre.
Que veut dire « abscons » ?|Difficile à comprendre|Absent|Très bavard|Coupé net|« Abstrus » a presque le même sens.
Quel pluriel est correct ?|Des chevaux-vapeur|Des cheval-vapeurs|Des chevals-vapeur|Des chevaux-vapeurs|Ce sont des chevaux de vapeur, et « vapeur » reste au singulier.
Que désigne une litote ?|Dire moins pour suggérer plus|Exagérer|Répéter un son|Se contredire|« Va, je ne te hais point », dit Chimène au Cid.`,
mythes:`Quelle Muse préside à l’histoire ?|Clio|Thalie|Terpsichore|Calliope|Thalie est celle de la comédie, Terpsichore celle de la danse.
Comment s’appelle le navire de Jason ?|L’Argo|Le Pégase|Le Triton|L’Ithaque|Il a donné leur nom aux Argonautes.
Quel loup géant doit dévorer Odin au Ragnarök ?|Fenrir|Sleipnir|Jörmungand|Garm|Sleipnir est le cheval d’Odin, et il a huit pattes.
Qui est la mère d’Achille ?|Thétis|Héra|Léto|Hécube|Elle l’aurait trempé dans le Styx en le tenant par le talon.
Quel passeur fait traverser le fleuve des enfers aux morts ?|Charon|Minos|Hypnos|Thanatos|On glissait une pièce dans la bouche des morts pour le payer.`,
quotidien:`Combien d’années de mariage fêtent les noces de porcelaine ?|20|15|30|40|Trente ans, ce sont les noces de perle.
Quelle est la limite d’alcool au volant pour un jeune conducteur en France ?|0,2 gramme par litre|0,5 gramme par litre|0,8 gramme par litre|0,3 gramme par litre|Un seul verre suffit à la dépasser. Pour les autres, c’est 0,5.
Quel format de papier est deux fois plus grand qu’une feuille A4 ?|A3|A5|A2|B4|Plus le chiffre est petit, plus la feuille est grande.
Que mesure un index UV ?|La force des rayons du soleil|La chaleur|L’humidité|La qualité de l’air|À partir de 3, il est conseillé de se protéger.
Quel numéro joint les secours par SMS pour les personnes sourdes en France ?|114|115|119|116|Le 115 est celui du SAMU social et le 119 celui de l’enfance en danger.`,
inventions:`Qui a construit la première machine à calculer connue en France, en 1642 ?|Blaise Pascal|René Descartes|Denis Papin|Pierre de Fermat|Il voulait aider son père, chargé des impôts.
Quel Français a réalisé la plus ancienne photographie conservée ?|Nicéphore Niépce|Louis Daguerre|Félix Nadar|Étienne-Jules Marey|Il l’a prise depuis sa fenêtre, vers 1827.
Qui a inventé le parachute à la fin du XVIIIe siècle et sauté au-dessus de Paris ?|André-Jacques Garnerin|Clément Ader|Jean-Pierre Blanchard|Santos-Dumont|Il s’est élancé d’un ballon en 1797, au-dessus du parc Monceau.
Quelle inventrice a déposé le brevet de l’essuie-glace en 1903 ?|Mary Anderson|Marie Curie|Ada Lovelace|Josephine Cochrane|Josephine Cochrane a inventé un lave-vaisselle.
Quel ingénieur suisse a inventé le Velcro ?|George de Mestral|Auguste Piccard|Jean Tinguely|Louis Chevrolet|Il avait observé les fleurs de bardane accrochées à son chien.`,
nature:`Quel arbre, contemporain des dinosaures, est surnommé l’arbre aux quarante écus ?|Le ginkgo|Le séquoia|L’araucaria|Le cycas|Ses feuilles deviennent d’un jaune d’or en automne.
Quelle fleur géante, sans tige ni feuilles, sent la viande pourrie ?|La rafflésie|Le lotus|Le nénuphar géant|La strelitzia|Elle peut mesurer près d’un mètre de large.
Quelle couche d’air contient l’essentiel de l’ozone ?|La stratosphère|La troposphère|La mésosphère|La thermosphère|Elle nous protège d’une grande partie des ultraviolets.
De quoi est composé un lichen ?|D’une algue et d’un champignon|D’une mousse et d’une fougère|D’un minéral|D’une racine|L’algue nourrit le champignon, qui l’abrite. Certaines espèces s’associent à des bactéries.
Quel est le point le plus profond des océans ?|La fosse des Mariannes|La fosse de Porto Rico|La dorsale atlantique|La fosse du Japon|Elle descend à près de 11 000 mètres.`
};
const NIVEAUX=[{n:'Nul',d:'Des questions faciles, pour rire et tout trouver.'},{n:'Lambda',d:'Un peu de tout, comme dans la vie.'},{n:'Génie',d:'Corsé. Et au blind test, il faut taper le titre.'}];
/* La difficulté des questions du grand quiz, jugée à la lecture : pour chaque thème, les numéros de ligne (à partir de 0) des faciles, puis des dures.
   Le reste est du niveau Lambda. Une nouvelle question s'ajoute donc à la fin de son thème, sinon les numéros se décalent. */
const QZ_RANG={
geo:['0,3,4,6,9,10,11,25,27,35,36,46,60','12,21,23,26,30,38,41,44,48,51,57,59,61,66'],
monde:['0,1,4,6,9,10,12,16,17,18,19,25,28,31,37,38,44,45,47,48,51,52','5,8,21,23,26,41,43,49'],
histoire:['0,2,3,4,8,13,14,15,17,18,20,22,25,29,37,38,46','10,12,31,32,35,43,45,49,52'],
espace:['0,1,3,4,5,9,10,13,14,20,27,34,38','22,30,32,33,35,37,39,40,41,42,44,45,47'],
arts:['0,2,3,5,21,26,27,28,40','6,19,30,36,42,43,45,46,47,49,50,51,52'],
musique:['3,4,5,12,13,14,17,18,22,23,30,31,37,38,43,53','6,26,27,32,39,46,47,51,52'],
livres:['0,1,2,11,15,27,31,37,51,53,54','10,23,24,26,28,38,40,43,46,49,50'],
animaux:['0,2,4,5,6,7,10,12,20,23,25,26,33,36,40,45,47,49,51','1,13,14,15,22,42,43,53,54,57,58'],
sciences:['4,7,8,13,21,26,27,28,34,38,51,54,57','6,11,18,24,29,31,43,45,47,49,56,59'],
corps:['3,6,7,15,17,18,19,27,29,30,32,35,37,39,45,47','1,5,22,31,33,38,40,41,43,49'],
cuisine:['1,18,21,33,39,41,44,46,47,48,49,52,55','7,16,19,27,32,37,40,53,54,57'],
cinema:['1,2,3,12,18,21,23,24,26,29,31,46,47','15,16,28,34,36,41,42,50'],
dessins:['0,1,2,4,6,9,10,12,24,25,27,30,37,38,40,46,47,49,50,52','5,11,34,36,41,43,44,53,54'],
sport:['0,3,4,5,10,11,15,34,36,37,43,44,48,54','12,20,24,28,31,33,42,46,51,56'],
jeux:['2,8,12,14,15,17,19,26,29,30,34,54','10,11,20,22,25,31,33,49,50'],
langue:['2,9,16,19,20,22,24,25,33,37,43,44,48,50,51,53','5,8,11,28,30,31,35,38,41,47,55,56'],
mythes:['1,2,13,16,17,23,25,26,32,33,36,51,52','18,30,34,38,41,42,43,45,46,47,48,50'],
quotidien:['0,3,7,12,13,14,15,21,22,24,25,31,33,34,36,37,38,43,45','2,4,6,26,27,30,35,41,42,47'],
inventions:['6,15,18,24,26,29,34,35,43,45,47,48','10,13,14,16,17,20,37,40,42,46'],
nature:['0,8,10,14,17,22,37,38,39,41,42,43,44,45,46,48','3,13,15,16,18,21,25,28,34'],
eclair:['4,6,9,19,32,41,42,44,45,46,48,51,56,60,64,68,79,84,86,92,94,96,99,100,110,112,113,114,122,125,128,131,134,138,143,145,146,149,155,157,158,161,165,167,175,176,182,185,189,190,191,192,194,200,201,202,204,207,210,212,218,219,221,228,229,230,232,236,239,242,246,250,251,253,257,258,261,263,264,266,270,273,276,280,282,285,292,297,298,301,307,327,345','5,12,16,26,33,37,39,40,67,73,74,75,81,85,87,91,93,98,107,111,120,123,126,142,150,153,156,163,186,193,195,197,203,206,209,227,235,254,259,267,268,269,275,277,278,279,284,286,288,289,291,293,302,303,304,305,306,312,318,321,322,324,325,326,328,330,332,335,337,339,340,341,342,343']
};
