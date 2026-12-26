/* Les cartes de « Tout, un mot, rien » (jeux/trois.js). Une ligne = une carte : le nom, puis une aide pour qui ne connaît pas.
   Des figures de l'histoire, des contes et des légendes, et des personnages à nous : aucun héros de film, de jeu ou de bande dessinée
   encore protégé, aucune personne vivante. */
const Q_TROIS=`Cléopâtre|reine d’Égypte
Jules César|général romain, assassiné par ses amis
Napoléon|empereur français
Jeanne d’Arc|elle a délivré Orléans en armure
Louis XIV|le Roi-Soleil, à Versailles
Marie-Antoinette|reine de France, guillotinée
Léonard de Vinci|il a peint la Joconde
La Joconde|le sourire le plus célèbre du Louvre
Albert Einstein|physicien, la théorie de la relativité
Marie Curie|elle a découvert le radium
Christophe Colomb|navigateur, arrivé en Amérique en 1492
Vincent van Gogh|peintre des tournesols, une oreille en moins
Mozart|compositeur, enfant prodige
Beethoven|compositeur devenu sourd
Molière|auteur du Malade imaginaire
Victor Hugo|auteur des Misérables
Charlemagne|empereur à la barbe fleurie, et l’école
Vercingétorix|chef gaulois, à Alésia
Toutânkhamon|jeune pharaon au masque d’or
Néron|empereur romain, Rome en feu
Attila|roi des Huns, l’herbe ne repousse pas
Gengis Khan|conquérant mongol
Isaac Newton|la pomme et la gravité
Galilée|et pourtant, elle tourne
Gustave Eiffel|il a construit une tour à Paris
Louis Pasteur|le vaccin contre la rage
Les frères Lumière|inventeurs du cinéma
Gutenberg|il a imprimé des livres
Archimède|Eurêka, dans son bain
Socrate|philosophe grec, il a bu la ciguë
Robin des Bois|il vole aux riches pour donner aux pauvres
Le roi Arthur|la Table ronde et Excalibur
Merlin l’Enchanteur|magicien du roi Arthur
D’Artagnan|mousquetaire
Cyrano de Bergerac|un très grand nez
Don Quichotte|il se bat contre des moulins
Roméo et Juliette|amoureux à Vérone
Hamlet|être ou ne pas être
Dracula|vampire de Transylvanie
Le monstre de Frankenstein|créature faite de morceaux
Sherlock Holmes|détective à la loupe
Quasimodo|le sonneur de Notre-Dame
Le comte de Monte-Cristo|il s’évade et se venge
Le capitaine Nemo|à bord du Nautilus
Robinson Crusoé|naufragé sur une île
Gulliver|géant chez les tout petits
Pinocchio|son nez s’allonge quand il ment
Cendrillon|elle perd sa chaussure à minuit
Blanche-Neige|une pomme et sept nains
La Belle au bois dormant|elle dort cent ans
Le Petit Chaperon rouge|elle apporte une galette à sa grand-mère
Le Grand Méchant Loup|il souffle sur les maisons
Les trois petits cochons|paille, bois et briques
Le Chat botté|un chat très bien chaussé
Barbe-Bleue|ne pas ouvrir la petite porte
Le Petit Poucet|il sème des cailloux
Boucle d’or|elle dort dans le lit des ours
Hansel et Gretel|une maison en pain d’épices
Raiponce|une princesse aux cheveux très longs
La Petite Sirène|elle veut des jambes
Aladdin|un génie dans une lampe
Ali Baba|Sésame, ouvre-toi
Shéhérazade|mille et une nuits d’histoires
Alice au pays des merveilles|elle suit un lapin en retard
Le Père Noël|il passe par la cheminée
Le Père Fouettard|il accompagne saint Nicolas
La petite souris|elle échange les dents contre une pièce
Les cloches de Pâques|elles laissent tomber des œufs
Le marchand de sable|il endort les enfants
La fée Carabosse|la méchante fée des contes
Zeus|dieu de la foudre
Poséidon|dieu de la mer, avec un trident
Méduse|elle a des serpents pour cheveux
Le Minotaure|mi-homme, mi-taureau, dans un labyrinthe
Hercule|douze travaux
Ulysse|dix ans pour rentrer chez lui
Le cheval de Troie|un cadeau rempli de soldats
Icare|il a volé trop près du soleil
Achille|attention au talon
Cupidon|il tire des flèches d’amour
Le Sphinx|il pose des énigmes
Un cyclope|un géant avec un seul œil
Thor|dieu nordique au marteau
Anubis|dieu égyptien à tête de chacal
Adam et Ève|une pomme, un serpent
Noé|une arche pleine d’animaux
Moïse|il ouvre la mer en deux
David et Goliath|le petit contre le géant
Le yéti|l’abominable homme des neiges
Le monstre du Loch Ness|il se cache dans un lac écossais
Le comte de Saint-Germain|il se disait immortel
Barbe-Noire|un pirate terrifiant
Calamity Jane|une aventurière du Far West
Billy the Kid|un jeune hors-la-loi
Buffalo Bill|il montrait le Far West dans un cirque
Houdini|le roi de l’évasion
Mata Hari|danseuse et espionne
Raspoutine|un moine barbu à la cour du tsar
Jack l’Éventreur|un mystère de Londres
Arsène Lupin|gentleman cambrioleur
Le fantôme de l’Opéra|un masque dans les coulisses
Le joueur de flûte de Hamelin|les rats le suivent
Guillaume Tell|une flèche dans une pomme
Lady Godiva|à cheval, vêtue de ses cheveux
Le bossu|si tu ne viens pas à lui, il ira à toi
Nostradamus|il prédisait l’avenir
Confucius|un sage chinois plein de proverbes
Marco Polo|un Vénitien parti en Chine
Magellan|le premier tour du monde
Neil Armstrong|le premier homme sur la Lune
Laïka|la première chienne dans l’espace
Dolly|une brebis clonée
Joséphine Baker|danseuse, résistante, ceinture de bananes
Édith Piaf|elle ne regrette rien
Charlie Chaplin|moustache, canne et chapeau melon
Néfertiti|une reine d’Égypte à la haute coiffe
La Vénus de Milo|une statue sans bras
Le Penseur|une statue très concentrée
La statue de la Liberté|elle tient une torche à New York
L’homme de Cro-Magnon|il peignait dans les grottes
Lucy|une très, très lointaine cousine
Un mammouth|un éléphant en manteau
Un tyrannosaure|grandes dents, petits bras
Le Soldat inconnu|sous l’Arc de triomphe
Jean de La Fontaine|le corbeau, le renard et les autres
La Cigale et la Fourmi|l’une chante, l’autre travaille
Le lièvre et la tortue|rien ne sert de courir
Le roi Dagobert|il a mis sa culotte à l’envers
Cadet Rousselle|il a trois maisons
La mère Michel|elle a perdu son chat
Frère Jacques|dormez-vous ?
Pierrot|ma chandelle est morte
Arlequin|un costume en losanges
Guignol|une marionnette de Lyon
Polichinelle|deux bosses et un secret
Un vampire végétarien|il mord dans des betteraves
Un pirate qui a le mal de mer|très pâle, sous son chapeau
Un fantôme qui a peur du noir|il dort avec une veilleuse
Une sorcière en trottinette|son balai est en panne
Un chevalier coincé dans son armure|il faut un ouvre-boîte
Un cow-boy allergique aux chevaux|atchoum, et la bête s’en va
Un ninja très bruyant|on l’entend de loin
Un dragon enrhumé|attention quand il éternue
Un roi en pyjama|sa couronne et ses pantoufles
Une momie qui se déroule|elle perd ses bandelettes
Un robot amoureux|bip, bip, je t’aime
Un clown triste|même son nez est gris
Un magicien qui rate ses tours|le lapin est parti
Un dompteur de puces|elles sautent, on ne voit rien
Une licorne en colère|gare à la corne
Un loup-garou chez le coiffeur|une coupe, toutes les pleines lunes
Un sumo en tutu|gracieux, à sa façon
Une danseuse étoile qui louche|elle tourne dans le mauvais sens
Un gladiateur en vacances|sandales et serviette
Un pingouin en maillot de bain|il a mis de la crème
Un facteur poursuivi par un chien|il court avec ses lettres
Un pêcheur qui attrape une botte|encore raté
Un astronaute qui cherche ses clés|elles flottent quelque part
Un plongeur dans une baignoire|avec palmes et tuba
Un chef d’orchestre piqué par une guêpe|quel mouvement
Un bébé qui conduit un camion|il ne voit pas la route
Une grand-mère qui fait du skate|casque et chignon
Un juge qui s’endort|la séance est levée
Un policier déguisé en buisson|il surveille
Un cambrioleur très poli|il laisse un mot de remerciement
Un vendeur de glaces au pôle Nord|les affaires vont mal
Un crocodile chez le dentiste|qui a le plus peur ?
Une girafe dans un ascenseur|elle doit se plier
Un éléphant sur la pointe des pieds|il ne veut réveiller personne
Une poule qui passe son permis|elle traverse mieux que personne
Un cochon à la salle de sport|il transpire
Un paresseux en retard|il se dépêche, lentement
Un hibou en réunion le matin|il ne tient plus
Un caniche karatéka|ceinture noire et brushing
Un canard inspecteur des impôts|coin, coin, vos papiers
Une mouette voleuse de frites|la terreur de la plage
Un escargot en excès de vitesse|une amende bien méritée
Un ours chez le fleuriste|il cherche le miel
Un chat qui fait une visioconférence|il montre surtout sa queue
Un lama qui crache sur son avocat|il aggrave son cas
Une vache qui fait du yoga|la posture du chien, ratée
Le voisin qui perce à huit heures|un dimanche, en plus
Le monsieur qui dort dans le train|bouche ouverte
La dame qui raconte tout au téléphone|tout le bus écoute
L’ami qui ne rembourse jamais|demain, promis
Le tonton qui danse au mariage|cravate sur le front
La cousine qui filme tout|on ne verra jamais la vidéo
Le serveur qui oublie la commande|il avait dit : pas besoin de noter
Le joueur de foot qui se roule par terre|personne ne l’a touché
L’arbitre qui a perdu son sifflet|il crie « tuuut »
Le touriste perdu avec sa carte|elle est à l’envers
Le campeur sous la pluie|la tente fuit
Le skieur débutant|il descend sur les fesses
Le bricoleur qui se tape sur les doigts|aïe, le marteau
Le cuisinier qui pleure sur ses oignons|c’est l’émotion
Le professeur d’aérobic|et un, et deux
Le maître-nageur|il ne sait peut-être pas nager
Le contrôleur du train|billets, s’il vous plaît
Le gardien de musée|ne touchez à rien
Le dentiste|ouvrez grand
La voyante|elle voit… une facture
Le ventriloque|ce n’est pas lui, c’est la marionnette
Le jongleur|trois balles, puis deux
Le funambule|il marche sur un fil
L’homme-canon|boum, dans le filet
Le cracheur de feu|ne pas éternuer
Le contorsionniste|il range ses pieds derrière sa tête
Le mime|dans une boîte invisible
Le coiffeur bavard|et sinon, les vacances ?
Le détective en imperméable|il lit un journal troué
Le savant fou|ça marche ! Ça marche !
Le roi des moustiques|il vit dans ta chambre
Le dernier de la classe|près du radiateur
La star qui fuit les photographes|lunettes noires
Le DJ de mariage|la chenille qui redémarre
Le commentateur sportif|quel match, mes amis
La mariée en retard|elle court avec sa traîne
Le bonhomme de neige|carotte et écharpe
L’épouvantail|il fait peur aux corbeaux
Le nain de jardin|barbe, bonnet et brouette
L’extraterrestre|il vient en paix
Le génie de la lampe|trois vœux, pas un de plus
Le farfadet|un trésor au pied de l’arc-en-ciel
L’ogre|il aime beaucoup les enfants
La fée des dents|elle fait des heures supplémentaires
Le troll sous le pont|il faut payer pour passer
Un centaure|moitié homme, moitié cheval
Le kraken|une pieuvre géante qui coule les bateaux
Un phénix|il renaît de ses cendres
Le lapin de Pâques|il cache des œufs
Une gargouille|elle crache l’eau de la cathédrale
Un samouraï|sabre et honneur
Un viking|un casque et un drakkar
Un druide|il cueille du gui
Un troubadour|il chante sous les fenêtres
Un bouffon du roi|grelots et moqueries
Un mousquetaire|un pour tous, tous pour un
Un gaulois|il craint que le ciel lui tombe sur la tête
Un pharaon|il se fait construire une pyramide
Un homme des cavernes|gourdin et peau de bête
Un inspecteur des travaux finis|il arrive quand tout est fait`;
