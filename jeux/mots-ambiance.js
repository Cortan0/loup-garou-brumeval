/* Le contenu des jeux d'ambiance (jeux/ambiance.js). Une ligne = une carte.
   Le mot interdit : le mot à faire deviner, puis les quatre mots qu'on n'a pas le droit de dire. */
const Q_INTERDIT=`Plage|Sable|Mer|Vacances|Serviette
Parapluie|Pluie|Mouillé|Ouvrir|Protéger
Girafe|Cou|Animal|Afrique|Grand
Boulanger|Pain|Baguette|Farine|Magasin
Anniversaire|Gâteau|Bougies|Âge|Cadeau
Volcan|Lave|Éruption|Montagne|Feu
Dentiste|Dents|Bouche|Carie|Fauteuil
Fantôme|Drap|Hanter|Mort|Peur
Piano|Touches|Musique|Noir|Blanc
Bibliothèque|Livres|Lire|Silence|Étagère
Pompier|Feu|Camion|Rouge|Échelle
Escargot|Lent|Coquille|Baver|Pluie
Ascenseur|Monter|Étage|Bouton|Immeuble
Moustique|Piquer|Insecte|Été|Sang
Réveil|Matin|Sonner|Dormir|Heure
Pirate|Bateau|Trésor|Œil|Drapeau
Chaussette|Pied|Tiroir|Paire|Trou
Sorcière|Balai|Chapeau|Magie|Potion
Fromage|Lait|Raclette|Souris|Trou
Mariage|Robe|Église|Bague|Couple
Pyramide|Égypte|Triangle|Pharaon|Désert
Aspirateur|Ménage|Poussière|Bruit|Sol
Pingouin|Banquise|Froid|Noir|Oiseau
Espion|Secret|Agent|Mission|James Bond
Croissant|Beurre|Matin|Lune|Boulangerie
Tatouage|Encre|Peau|Aiguille|Dessin
Cauchemar|Rêve|Nuit|Peur|Dormir
Kangourou|Australie|Poche|Sauter|Bébé
Embouteillage|Voiture|Route|Bouchon|Klaxon
Coiffeur|Cheveux|Ciseaux|Couper|Salon
Cactus|Désert|Piquer|Plante|Épine
Vampire|Sang|Dents|Dracula|Ail
Lessive|Linge|Machine|Laver|Propre
Allergie|Pollen|Éternuer|Printemps|Réaction
Miroir|Reflet|Regarder|Salle de bains|Glace
Bronzer|Soleil|Peau|Plage|Crème
Fourmi|Insecte|Petit|Travailler|Colonie
Trottinette|Rouler|Roues|Électrique|Debout
Clown|Nez|Cirque|Rire|Maquillage
Chewing-gum|Mâcher|Bulle|Coller|Menthe
Astronaute|Espace|Fusée|Lune|Combinaison
Pyjama|Dormir|Lit|Nuit|Vêtement
Champagne|Bulles|Fête|Bouchon|Bouteille
Grenouille|Vert|Sauter|Mare|Cuisses
Passeport|Voyage|Photo|Frontière|Papiers
Bûcheron|Arbre|Hache|Forêt|Chemise
Selfie|Photo|Téléphone|Soi-même|Perche
Barbecue|Viande|Grillade|Été|Charbon
Loterie|Gagner|Numéros|Argent|Ticket
Caméléon|Couleur|Changer|Langue|Animal
Dictionnaire|Mots|Définition|Livre|Alphabet
Autruche|Oiseau|Courir|Sable|Œuf
Skieur|Neige|Montagne|Piste|Bâtons
Raclette|Fromage|Pommes de terre|Fondre|Hiver
Phare|Mer|Lumière|Bateau|Breton
Hoquet|Respirer|Boire|Peur|Bruit
Labyrinthe|Perdu|Sortie|Chemin|Minotaure
Boomerang|Lancer|Revenir|Australie|Bois
Déménagement|Cartons|Maison|Camion|Meubles
Licorne|Corne|Cheval|Arc-en-ciel|Magique
Taupe|Terre|Jardin|Aveugle|Trou
Ballerine|Danse|Chaussons|Tutu|Opéra
Igloo|Neige|Glace|Inuit|Maison
Perroquet|Oiseau|Répéter|Parler|Plumes
Horoscope|Signe|Astrologie|Avenir|Zodiaque
Tracteur|Ferme|Agriculteur|Champ|Roues
Karaoké|Chanter|Micro|Paroles|Écran
Hamac|Arbre|Dormir|Se balancer|Sieste
Momie|Bandelettes|Égypte|Mort|Pyramide
Éclipse|Soleil|Lune|Cacher|Lunettes
Somnambule|Dormir|Marcher|Nuit|Réveiller
Valise|Voyage|Vêtements|Roulettes|Aéroport
Harpe|Cordes|Instrument|Ange|Musique
Fondue|Fromage|Pain|Suisse|Savoie
Méduse|Mer|Piquer|Plage|Transparent
Magicien|Lapin|Chapeau|Tour|Baguette
Canapé|Salon|S’asseoir|Télévision|Coussin
Judo|Kimono|Ceinture|Japon|Tatami
Escalier|Marche|Monter|Descendre|Étage
Hérisson|Piquant|Boule|Animal|Jardin
Régime|Manger|Maigrir|Poids|Bananes
Tournesol|Fleur|Jaune|Huile|Van Gogh
Fossile|Dinosaure|Pierre|Os|Ancien
Sirène|Poisson|Queue|Mer|Pompier
Bowling|Quilles|Boule|Strike|Piste
Parachute|Avion|Sauter|Tomber|Toile
Nid|Oiseau|Œufs|Arbre|Branches
Télécommande|Télévision|Bouton|Chaîne|Piles
Garagiste|Voiture|Réparer|Moteur|Panne
Avalanche|Neige|Montagne|Ski|Danger
Koala|Australie|Arbre|Eucalyptus|Animal
Judas|Traître|Porte|Jésus|Regarder
Chef d’orchestre|Musique|Baguette|Concert|Diriger
Cadenas|Clé|Fermer|Vélo|Code
Marathon|Courir|Kilomètres|Grèce|Longtemps
Épouvantail|Champ|Oiseaux|Paille|Corbeau
Poubelle|Déchets|Jeter|Sac|Odeur
Sauna|Chaud|Transpirer|Finlande|Vapeur
Tortue|Lent|Carapace|Lièvre|Animal
Puzzle|Pièces|Assembler|Image|Morceaux
Moulin|Vent|Farine|Ailes|Eau
Dromadaire|Bosse|Désert|Chameau|Animal
Sous-marin|Eau|Profond|Bateau|Jaune
Jumeaux|Frères|Pareil|Naissance|Deux
Coccinelle|Rouge|Points|Insecte|Voiture
Requin|Dents|Mer|Dangereux|Aileron
Sushi|Japon|Poisson|Riz|Baguettes
Tango|Danse|Argentine|Couple|Rose
Détective|Enquête|Loupe|Sherlock|Privé
Bretelles|Pantalon|Tenir|Ceinture|Élastique
Aquarium|Poisson|Eau|Verre|Bocal
Mime|Parler|Gestes|Silence|Blanc
Trampoline|Sauter|Rebondir|Toile|Haut
Mayonnaise|Sauce|Œuf|Frites|Moutarde
Facteur|Lettre|Courrier|Vélo|Boîte
Feu d’artifice|Ciel|14 juillet|Exploser|Couleurs
Kidnapping|Enlever|Rançon|Otage|Police
Cascade|Eau|Tomber|Rivière|Film
Paresseux|Lent|Travailler|Arbre|Dormir
Sac à dos|Porter|Randonnée|École|Épaules
Tondeuse|Herbe|Jardin|Couper|Pelouse
Podium|Premier|Médaille|Marches|Gagner
Spaghettis|Pâtes|Italie|Bolognaise|Long
Gondole|Venise|Bateau|Italie|Canal
Cimetière|Mort|Tombe|Fleurs|Enterrer
Zèbre|Rayures|Cheval|Noir|Blanc
Imprimante|Papier|Encre|Ordinateur|Bureau
Camouflage|Militaire|Cacher|Couleurs|Vert
Échecs|Roi|Pion|Plateau|Mat
Taxi|Voiture|Payer|Chauffeur|Jaune
Bisou|Joue|Lèvres|Embrasser|Amour
Guirlande|Sapin|Noël|Lumières|Décorer
Rhume|Nez|Mouchoir|Malade|Éternuer
Funambule|Fil|Équilibre|Cirque|Marcher
Glaçon|Froid|Eau|Verre|Fondre
Bulldozer|Chantier|Engin|Pousser|Jaune
Majordome|Servir|Maison|Riche|Gants
Yoga|Tapis|Posture|Respirer|Souplesse
Popcorn|Maïs|Cinéma|Éclater|Sucré
Arc|Flèche|Robin des Bois|Tirer|Cible
Chauve-souris|Nuit|Voler|Grotte|Batman
Banquier|Argent|Compte|Prêt|Guichet
Menottes|Police|Poignets|Arrêter|Prison
Bonhomme de neige|Hiver|Carotte|Froid|Boule
Tsunami|Vague|Mer|Catastrophe|Japon
Stylo|Écrire|Encre|Papier|Bille
Punaise|Mur|Piquer|Lit|Affiche
Rollers|Patins|Roues|Pieds|Glisser
Orage|Éclair|Tonnerre|Pluie|Foudre
Bouée|Nager|Flotter|Gonfler|Eau
Castor|Barrage|Dents|Bois|Queue
Tour Eiffel|Paris|Fer|Monument|Haut
Interview|Questions|Journaliste|Micro|Répondre
Pickpocket|Voler|Poche|Métro|Portefeuille
Ventriloque|Marionnette|Voix|Bouche|Parler
Tarte Tatin|Pommes|Dessert|Envers|Sœurs
Crampe|Muscle|Mal|Jambe|Sport
Grasse matinée|Dormir|Dimanche|Lit|Tard
Cour de récréation|École|Enfants|Jouer|Pause
Coup de foudre|Amour|Tomber|Regard|Orage
Poisson d’avril|Blague|Papier|Dos|Premier
Belle-mère|Famille|Mari|Femme|Parents
Coup de soleil|Rouge|Brûler|Plage|Crème
Gueule de bois|Alcool|Lendemain|Tête|Soirée
Pique-nique|Manger|Panier|Herbe|Nappe
Salle d’attente|Médecin|Magazine|Chaise|Patient
Marchand de glaces|Cornet|Boule|Été|Parfum
Contrôleur|Ticket|Train|Amende|Billet
Mot de passe|Code|Ordinateur|Secret|Oublier
Heures de pointe|Métro|Travail|Monde|Bouchon
Chasse au trésor|Carte|Indice|Chercher|Pirate
Bataille navale|Bateau|Couler|Toucher|Jeu
Cache-cache|Compter|Trouver|Jeu|Enfants
Feu rouge|Voiture|Arrêter|Vert|Couleur
Permis de conduire|Voiture|Examen|Code|Auto-école
Machine à café|Tasse|Bureau|Expresso|Boire
Nain de jardin|Barbe|Bonnet|Pelouse|Petit
Boîte de nuit|Danser|Musique|Soirée|DJ
Bande dessinée|Bulles|Tintin|Lire|Images
Fer à repasser|Vêtements|Chaud|Plis|Vapeur
Maître-nageur|Piscine|Sauver|Eau|Sifflet
Chien-guide|Aveugle|Animal|Aider|Labrador
Montagnes russes|Manège|Parc|Vitesse|Wagon
Crème solaire|Peau|Plage|Indice|Protéger
Pâte à modeler|Enfant|Couleurs|Mains|Forme
Fauteuil roulant|Handicap|Pousser|Assis|Roues
Jour férié|Travail|Congé|Repos|Mai
Brosse à dents|Dentifrice|Matin|Bouche|Laver
Hôtesse de l’air|Avion|Ceinture|Uniforme|Vol
Homme-grenouille|Plongée|Palmes|Eau|Bouteille
Fermeture éclair|Pantalon|Braguette|Bouton|Remonter
Lune de miel|Mariage|Voyage|Couple|Amoureux
Sac de couchage|Camping|Tente|Dormir|Duvet
Œuf à la coque|Mouillettes|Cuire|Jaune|Minutes
Abeille|Miel|Ruche|Piquer|Insecte
Accordéon|Musette|Musique|Bretelles|Souffler
Aéroport|Avion|Valise|Voyage|Décoller
Aimant|Métal|Attirer|Frigo|Pôle
Ampoule|Lumière|Électricité|Pied|Lampe
Ancre|Bateau|Port|Mer|Lourd
Araignée|Toile|Pattes|Peur|Insecte
Arbitre|Match|Sifflet|Carton|Football
Armoire|Vêtements|Ranger|Meuble|Porte
Artichaut|Légume|Feuilles|Cœur|Breton
Autographe|Signature|Star|Écrire|Fan
Avocat|Tribunal|Fruit|Défendre|Vert
Bagarre|Coups|Poings|Violence|Se battre
Baignoire|Eau|Bain|Laver|Douche
Balançoire|Enfant|Pousser|Jardin|Corde
Baleine|Mer|Gros|Mammifère|Jet
Banc|S’asseoir|Parc|Bois|Public
Barbe|Poils|Raser|Menton|Homme
Béret|Tête|Français|Chapeau|Basque
Biberon|Bébé|Lait|Boire|Tétine
Bikini|Maillot|Plage|Femme|Deux pièces
Billard|Boules|Queue|Table|Trou
Biscotte|Pain|Petit-déjeuner|Casser|Beurre
Boxe|Gants|Ring|Frapper|Combat
Brocoli|Légume|Vert|Chou|Arbre
Brouillard|Voir|Route|Blanc|Nuage
Cafard|Insecte|Triste|Cuisine|Noir
Calendrier|Jour|Mois|Date|Avent
Camembert|Fromage|Normandie|Odeur|Rond
Canard|Mare|Oiseau|Magret|Coin-coin
Caravane|Camping|Vacances|Voiture|Remorque
Casque|Tête|Moto|Protéger|Écouter
Cavalier|Cheval|Selle|Monter|Seul
Cercueil|Mort|Bois|Enterrement|Boîte
Cerf-volant|Vent|Ficelle|Ciel|Plage
Chapelle|Église|Prier|Petit|Religion
Charades|Premier|Tout|Deviner|Syllabe
Cheminée|Feu|Bois|Toit|Père Noël
Chirurgien|Opérer|Hôpital|Bistouri|Médecin
Choucroute|Alsace|Chou|Saucisse|Plat
Cicatrice|Peau|Blessure|Marque|Couture
Cigale|Fourmi|Chanter|Provence|Insecte
Cigogne|Bébé|Oiseau|Alsace|Nid
Cirque|Clown|Chapiteau|Acrobate|Lion
Citrouille|Halloween|Orange|Soupe|Carrosse
Cocktail|Alcool|Bar|Mélanger|Verre
Coffre-fort|Argent|Banque|Code|Voler
Colle|Attacher|Papier|Tube|Punition
Concierge|Immeuble|Loge|Clés|Gardien
Confettis|Papier|Lancer|Fête|Carnaval
Corbeau|Oiseau|Noir|Renard|Fromage
Corde à sauter|Bondir|Tourner|Boxeur|Récréation
Cravate|Costume|Cou|Nœud|Homme
Crêpe|Bretagne|Poêle|Sucre|Chandeleur
Crocodile|Dents|Mâchoire|Nil|Sac
Cupidon|Amour|Flèche|Ange|Valentin
Cyclope|Œil|Géant|Ulysse|Un
Déguisement|Costume|Carnaval|Halloween|Masque
Dentifrice|Dents|Brosse|Tube|Menthe
Dinosaure|Disparu|Jurassique|Préhistoire|Géant
Diplôme|École|Études|Examen|Papier
Divorce|Mariage|Séparer|Avocat|Couple
Dragon|Feu|Voler|Chevalier|Créature
Drone|Voler|Télécommande|Caméra|Hélices
Écharpe|Cou|Hiver|Laine|Froid
Éléphant|Trompe|Gros|Défenses|Mémoire
Élection|Voter|Président|Urne|Politique
Éponge|Vaisselle|Eau|Absorber|Bob
Escalade|Grimper|Mur|Corde|Montagne
Escrime|Épée|Masque|Combat|Touché
Évier|Cuisine|Vaisselle|Robinet|Eau
Farine|Moulin|Blé|Pain|Blanc
Fée|Baguette|Ailes|Magie|Clochette
Fermier|Vache|Campagne|Animaux|Tracteur
Flamant rose|Oiseau|Patte|Camargue|Couleur
Flûte|Instrument|Souffler|École|Champagne
Fou rire|S’arrêter|Pleurer|Drôle|Nerveux
Frisson|Froid|Peur|Trembler|Peau
Frites|Pommes de terre|Belgique|Huile|Ketchup
Galaxie|Étoiles|Voie lactée|Espace|Univers
Gant|Main|Froid|Doigts|Hiver
Gaufre|Belgique|Sucre|Pâte|Carrés
Gendarme|Police|Voleur|Uniforme|Contrôle
Gorille|Singe|Poils|Gros|King Kong
Grève|Travail|Manifester|Train|Syndicat
Grue|Chantier|Oiseau|Soulever|Haut
Guitare|Cordes|Musique|Instrument|Gratter
Hélicoptère|Voler|Tourner|Pilote|Avion
Hibou|Nuit|Oiseau|Yeux|Chouette
Hippopotame|Gros|Afrique|Rivière|Animal
Huître|Perle|Coquille|Noël|Citron
Hypnose|Dormir|Pendule|Esprit|Yeux
Île déserte|Palmier|Naufragé|Seul|Mer
Infirmière|Hôpital|Piqûre|Soigner|Blouse
Jardinier|Fleurs|Plantes|Arroser|Pelouse
Jongleur|Balles|Lancer|Cirque|Mains
Jumelles|Voir|Loin|Sœurs|Yeux
Kiwi|Fruit|Vert|Oiseau|Nouvelle-Zélande
Klaxon|Voiture|Bruit|Volant|Énervé
Lasagnes|Pâtes|Italie|Four|Couches
Limace|Lent|Baver|Salade|Escargot
Loup-garou|Pleine lune|Village|Poils|Transformer
Lunettes|Voir|Nez|Yeux|Opticien
Lustre|Plafond|Lumière|Cristal|Salon
Marionnette|Fils|Main|Guignol|Spectacle
Marmotte|Dormir|Montagne|Chocolat|Hiver
Marteau|Clou|Taper|Outil|Requin
Masque|Visage|Cacher|Carnaval|Zorro
Météo|Temps|Pluie|Soleil|Prévoir
Métro|Paris|Train|Souterrain|Station
Microscope|Voir|Petit|Laboratoire|Cellule
Millionnaire|Riche|Argent|Loto|Euros
Minijupe|Court|Jambes|Femme|Vêtement
Moine|Religion|Prier|Abbaye|Bière
Mouton|Laine|Compter|Berger|Animal
Moutarde|Dijon|Piquer|Jaune|Sauce
Mouche|Insecte|Voler|Bateau|Vinaigre
Moustache|Poils|Nez|Lèvre|Homme
Narine|Nez|Trou|Respirer|Deux
Naufrage|Bateau|Couler|Titanic|Mer
Ninja|Japon|Noir|Tortue|Combattant
Nombril|Ventre|Trou|Corps|Piercing
Notaire|Maison|Héritage|Signer|Testament
Oignon|Pleurer|Couper|Légume|Cuisine
Olive|Huile|Popeye|Pizza|Provence
Oreiller|Tête|Lit|Dormir|Plumes
Orthographe|Écrire|Faute|Dictée|Mots
Panda|Chine|Bambou|Noir|Blanc
Pansement|Blessure|Coller|Sang|Plaie
Paon|Plumes|Roue|Oiseau|Fier
Papillon|Chenille|Ailes|Voler|Fleur
Paparazzi|Photo|Star|Célèbre|Magazine
Parfum|Odeur|Sentir|Flacon|Grasse
Patinoire|Glace|Glisser|Froid|Hockey
Péage|Autoroute|Payer|Voiture|Barrière
Pêcheur|Poisson|Canne|Hameçon|Rivière
Perruque|Cheveux|Faux|Chauve|Tête
Pharmacie|Médicament|Croix|Ordonnance|Vert
Pieuvre|Bras|Tentacules|Mer|Encre
Pigeon|Oiseau|Ville|Voyageur|Fiente
Pissenlit|Fleur|Souffler|Racine|Jaune
Piscine|Nager|Eau|Chlore|Bassin
Plombier|Tuyau|Fuite|Mario|Eau
Pomme de pin|Arbre|Forêt|Écureuil|Résine
Poney|Cheval|Petit|Monter|Enfant
Poussette|Bébé|Roues|Promener|Enfant
Prison|Barreaux|Voleur|Cellule|Enfermer
Puce|Chien|Gratter|Téléphone|Sauter
Pull|Laine|Hiver|Chaud|Tricoter
Radar|Vitesse|Voiture|Amende|Flash
Ratatouille|Légumes|Rat|Courgette|Provence
Renard|Rusé|Roux|Animal|Corbeau
Robinson Crusoé|Île|Vendredi|Naufragé|Seul
Robot|Machine|Métal|Humain|Programme
Ronfler|Dormir|Bruit|Nuit|Nez
Rugby|Ballon|Ovale|Essai|Mêlée
Sandwich|Pain|Jambon|Manger|Midi
Sapin|Noël|Arbre|Vert|Boules
Scorpion|Queue|Piquer|Désert|Signe
Serpent|Venin|Ramper|Langue|Siffler
Sieste|Dormir|Après-midi|Canapé|Repos
Sifflet|Arbitre|Souffler|Bruit|Bouche
Skateboard|Planche|Roues|Figure|Rampe
Squelette|Os|Corps|Mort|Crâne
Statue|Pierre|Immobile|Liberté|Sculpteur
Surf|Vague|Planche|Mer|Hawaï
Tambour|Taper|Baguettes|Bruit|Lessive
Taureau|Corrida|Cornes|Rouge|Vache
Télescope|Étoiles|Voir|Loin|Espace
Tennis|Raquette|Balle|Filet|Roland-Garros
Thermomètre|Température|Fièvre|Mercure|Mesurer
Tire-bouchon|Vin|Bouteille|Ouvrir|Cochon
Tiramisu|Dessert|Café|Italie|Mascarpone
Toilettes|Papier|Besoin|Chasse|Pipi
Tornade|Vent|Tourner|Tempête|Détruire
Tour de magie|Lapin|Carte|Truc|Disparaître
Toast|Pain|Griller|Beurre|Verre
Trombone|Papier|Instrument|Attacher|Coulisse
Tunnel|Trou|Montagne|Train|Manche
Vacciner|Piqûre|Médecin|Virus|Maladie
Vache|Lait|Pré|Meuh|Animal
Ventilateur|Air|Chaud|Tourner|Été
Vernis|Ongles|Couleur|Pinceau|Mains
Vétérinaire|Animaux|Soigner|Chien|Médecin
Violon|Archet|Cordes|Musique|Instrument
Voisin|Habiter|Bruit|Côté|Immeuble
Wagon|Train|Rails|Voyageur|Locomotive
Yaourt|Lait|Pot|Dessert|Cuillère
Zombie|Mort|Vivant|Manger|Cerveau`;
/* Petit bac : les catégories. Chaque manche en tire cinq, avec une lettre. */
const Q_BAC=`Un prénom
Un animal
Un métier
Un pays
Une ville
Un fruit ou un légume
Un plat
Une boisson
Un vêtement ou un accessoire
Une partie du corps
Un sport
Un objet de la cuisine
Un objet de la salle de bains
Un film ou une série
Une chanson
Un chanteur ou une chanteuse
Un acteur ou une actrice
Un personnage de fiction
Un personnage de dessin animé
Une marque
Un gros mot acceptable
Un compliment
Une insulte démodée
Un défaut
Une qualité
Un cadeau raté
Un objet qui fait du bruit
Quelque chose qui sent mauvais
Quelque chose qui colle
Quelque chose de rond
Quelque chose de froid
Quelque chose qui fait peur
Quelque chose qui coûte cher
Quelque chose de minuscule
Quelque chose qu’on perd tout le temps
Quelque chose qu’on cache aux invités
Quelque chose qu’on trouve à la plage
Quelque chose qu’on trouve dans un sac
Quelque chose qu’on trouve sous un lit
Quelque chose qu’on trouve à l’école
Quelque chose qu’on trouve dans une voiture
Quelque chose qu’on trouve dans le ciel
Quelque chose qu’on trouve dans un grenier
Quelque chose qu’on trouve à la ferme
Quelque chose qu’on emporte en vacances
Quelque chose qu’on fait le dimanche
Quelque chose qu’on fait en cachette
Quelque chose qu’on dit à un bébé
Quelque chose qu’on dit au téléphone
Quelque chose qui se casse
Quelque chose qui se plie
Quelque chose qui roule
Quelque chose qui vole
Quelque chose qui flotte
Quelque chose qui brille
Quelque chose qui pique
Quelque chose qui rend heureux
Quelque chose qui énerve
Quelque chose qui se mange avec les doigts
Une excuse pour arriver en retard
Une raison de se disputer
Une raison de quitter une soirée
Une phobie, vraie ou inventée
Un super-pouvoir
Un nom de chien
Un nom de chat
Un nom de groupe de rock inventé
Un surnom d’amoureux
Une garniture de pizza
Un parfum de glace
Un dessert
Un fromage
Un ingrédient de potion magique
Un instrument de musique
Un outil
Un meuble
Un jouet
Un moyen de transport
Une couleur ou une nuance
Une fleur ou un arbre
Un insecte ou une petite bête
Un animal marin
Un oiseau
Un monument ou un lieu célèbre
Un personnage historique
Un héros ou une héroïne
Un méchant célèbre
Un jeu
Une danse
Un loisir
Une matière qu’on étudie
Une maladie ou un bobo
Un mot anglais utilisé en français
Un mot qu’on entend à la télé
Un mot de la mer
Un mot de l’hiver
Un mot de l’été
Un mot de Noël
Un mot de l’amour
Un mot du travail
Un verbe
Un adjectif pour décrire un ami
Un titre de livre
Un magasin ou une enseigne
Un objet qu’on offre à sa grand-mère
Un objet d’il y a cent ans
Un objet qui n’existe pas encore
Une bêtise d’enfant
Une chose à ne pas faire au restaurant
Une chose à ne pas dire à son patron
Une chose qu’on ferait si on était invisible`;
/* les lettres, plus ou moins fréquentes selon ce qu'elles permettent */
const L_BAC='AABBCCDDEEFFGGHIJLLMMNOPPRRSSTTV';
/* Qui a écrit ça ? : la phrase à compléter, puis la réponse que Minuit glisse au milieu des vôtres. */
const Q_ECRIT=`La pire phrase à dire à un premier rendez-vous|Ma mère nous rejoint pour le dessert
Le titre de mon autobiographie|J’avais dit cinq minutes
Ce que je ferais avec une journée d’invisibilité|Déplacer les clés de tout le monde
La chose la plus inutile que j’ai achetée|Un appareil à couper les bananes
Mon excuse préférée pour annuler une soirée|Je dois attendre un colis
Ce que mon chien dirait de moi s’il parlait|Il fait semblant de lancer la balle
La règle que j’imposerais si j’étais président|La sieste obligatoire à quatorze heures
Le nom de mon groupe de rock|Les Chaussettes Orphelines
La pire idée de cadeau pour un anniversaire|Une balance qui parle
Ce que je crie quand je me cogne l’orteil|Un mot que ma grand-mère ne connaît pas
Mon talent caché|Retrouver la télécommande à l’oreille
La dernière chose que j’ai cherchée sur Internet|Comment enlever une tache de tomate
Ce qu’on trouverait au fond de mon sac|Un ticket de caisse illisible et de l’espoir
Un sport qui devrait être olympique|Le portage de courses en un seul trajet
Ce que j’emporterais sur une île déserte|Un bateau
La phrase que je dis trop souvent|J’arrive, je suis en route
Le pire surnom qu’on pourrait me donner|Wi-Fi faible
Ce que je pense vraiment du lundi|Il devrait s’excuser
La raison pour laquelle je serais arrêté|Vol de frites dans l’assiette d’autrui
Mon plan en cas d’invasion de zombies|Leur proposer un café et négocier
Ce que je dirais à un extraterrestre|Vous êtes garé en double file
Le nom d’un parfum à mon image|Lessive oubliée, pour homme et femme
La chose que je ne sais toujours pas faire|Plier un drap-housse
Un musée que j’aimerais ouvrir|Le musée des couvercles sans boîte
Ma devise dans la vie|On verra demain
Ce que je mange quand personne ne regarde|Du fromage râpé, à la main, dans le sachet
La pire phrase à entendre chez le dentiste|Tiens, je n’avais jamais vu ça
La pire phrase à entendre dans un avion|Quelqu’un a déjà piloté ?
La pire phrase à entendre chez le coiffeur|Oups. Vous aimez les chapeaux ?
La pire phrase à entendre au réveil|Tu as vu l’heure ?
Ce que je ferais avec un million d’euros|Racheter la cantine de mon école
Un nouveau jour férié, et pourquoi|Le jour des miettes, pour ne pas les ramasser
Le sujet sur lequel je peux parler une heure|La bonne façon de remplir un lave-vaisselle
Ce que cache vraiment la Joconde|Un fou rire
La vraie raison de la disparition des dinosaures|Ils ont cliqué sur le lien
Ce que font mes plantes quand je pars|Elles rédigent leur testament
Une nouvelle excuse pour un devoir non rendu|Il était trop bon, on me l’a pris
Le nom de mon bateau|Le Coule-Doucement
Le message que je laisserais dans une bouteille|Pensez au tri sélectif
Mon épitaphe|Je vous avais dit que j’avais mal au ventre
Un service que je rendrais seulement à mon meilleur ami|L’aider à déménager, sans ascenseur
Le plat que je rate à chaque fois|Le riz, avec une régularité admirable
Ce que je raconte à un policier qui m’arrête|Je suivais l’odeur du pain
Ma plus grande victoire inutile|Avoir fini un rouleau de scotch
Un métier que je ferais très mal|Goûteur de piments
Un métier qui n’existe pas mais qui devrait|Presseur de gens lents sur les trottoirs
Ce que je ferais si je devenais roi ou reine|Nommer un ministre du goûter
La chanson que j’ai honte d’aimer|Celle du supermarché, rayon surgelés
Le film de ma vie s’appellerait|Presque à l’heure
L’acteur ou l’actrice qui jouerait mon rôle|Un pigeon, bien coiffé
Ce que je dirais au moi de dix ans|Garde ces cartes, ça vaudra cher
Ce que me dirait le moi de quatre-vingts ans|Assieds-toi droit
Un nouveau commandement|Tu ne parleras point pendant le film
Mon dernier mensonge|J’ai lu les conditions d’utilisation
La chose la plus courageuse que j’ai faite|Répondre à un numéro inconnu
La chose la plus bête que j’ai faite|Tester si le plat était chaud
Une loi de la nature que j’ai découverte|La file d’à côté avance toujours plus vite
Un remède de grand-mère inventé|Une rondelle d’oignon dans chaque chaussette
Un slogan pour vendre du brocoli|Mangez un arbre, sentez-vous géant
Un slogan pour vendre de l’eau du robinet|Elle vient à vous
Un slogan pour ma ville|Vous alliez ailleurs, mais bon
Une question à poser pour finir un rendez-vous|Et tes impôts, ça va ?
La pire chose à dire à un mariage|Moi, je le trouvais mieux que celui-ci, l’autre
La pire chose à dire en entretien d’embauche|Je serai honnête : j’avais faim et il y avait de la lumière
La pire chose à crier dans une bibliothèque|Le coupable, c’est le majordome !
La pire chose à oublier en voyage|L’enfant
La pire musique pour un mariage|La sonnerie de mon réveil
La pire tenue pour un entretien|Un peignoir, mais avec une cravate
Le pire endroit pour s’endormir|Le premier rang, au théâtre
Le pire moment pour éternuer|En portant un château de cartes
Ce que je ferais pendant une panne mondiale d’Internet|Rencontrer ma famille. Des gens bien, paraît-il
Ce que je regarde en premier chez quelqu’un|S’il tient la porte
Ce qui me fait rire à coup sûr|Quelqu’un qui pousse une porte à tirer
Ce qui me rend fou en moins de dix secondes|Un sachet qui dit « ouverture facile »
Une odeur que j’adore sans oser le dire|La station-service
Mon rituel secret|Dire merci à l’ascenseur
Ce que je ferais si je restais bloqué dans un ascenseur|Fonder une petite société
Ce que je mettrais dans une capsule temporelle|Un câble dont personne ne connaît l’usage
Le nom d’une appli que je pourrais inventer|Où-Est-Mon-Autre-Chaussette
Une recette avec seulement ce que j’ai dans mon frigo|Moutarde en croûte de moutarde
Un conseil que je donne mais que je ne suis pas|Couche-toi tôt
Ce que je dirais si je gagnais un Oscar|Je remercie la sieste
Un défi que je lancerais à mes amis|Une soirée sans dire « du coup »
Ce que je ferais avec une machine à remonter le temps|Relire le message avant de l’envoyer
La vérité sur le Père Noël|Il sous-traite
Ce que pense le chat en nous regardant|Celui-là ouvre les boîtes, on le garde
Un nom pour une nouvelle couleur|Gris rendez-vous administratif
Un nom pour une nouvelle planète|Dimanche
Une chose que je ferais mieux que tout le monde ici|Ne rien faire, avec style
La première chose que je sauverais d’un incendie|Le chargeur
La dernière chose que je prêterais|Mon oreiller
Le mot que je prononce toujours mal|Anticonstitutionnel quelque chose
Un mot qui devrait exister|La frustrite : attendre qu’un plat refroidisse
Un proverbe complètement inventé|Qui dort à midi dîne en pyjama
Un conseil de survie en forêt|Suivez l’écureuil, il a l’air sûr de lui
Un conseil de séduction catastrophique|Apportez vos relevés de compte
Ce qu’on ne devrait jamais dire à sa belle-mère|C’est le chien qui a tout mangé, il a adoré
Une raison valable de réveiller quelqu’un la nuit|Il reste du gâteau
Mon pouvoir de super-héros raté|Voler, mais à dix centimètres du sol
Mon point faible de super-héros|Les soldes
Le nom de mon personnage de méchant|Docteur Courant d’Air
Mon plan pour devenir célèbre|Tomber très élégamment, une seule fois
Ce que disent les gens quand je quitte la pièce|Il a encore oublié sa veste
Une chose que mes parents ignorent encore|Le vase n’est pas tombé tout seul
Ce que je faisais pendant les cours ennuyeux|Compter les carreaux du plafond
Le cours que je pourrais donner à l’université|Introduction à la mauvaise foi
Mon record personnel|Onze sacs de courses en un voyage
Ce que je commanderais pour mon dernier repas|Quelque chose de très long à cuire
Ce que je chante sous la douche|Uniquement les refrains, et faux
Le pire colocataire possible|Un trompettiste débutant et matinal
La règle numéro un de ma colocation idéale|Qui finit le café en refait
Le titre d’un article de presse sur moi|Il affirme avoir vu un parking gratuit
Le commentaire que laisserait un client déçu de moi|Très joli, mais ne démarre pas le matin
Une bonne raison de partir vivre dans une cabane|Les groupes de discussion
Ce que je ferais si j’étais très, très riche|Payer quelqu’un pour choisir le film
Un achat que je referais sans hésiter|Le grand modèle de couverture à manches
La phrase qui me met tout de suite de bonne humeur|C’est la maison qui offre
La phrase qui me met tout de suite de mauvaise humeur|Il faut qu’on parle
Une chose à faire avant de mourir|Finir un tube de baume à lèvres
Une chose à ne surtout pas faire avant de mourir|L’inventaire du grenier
Ce que je vois dans une boule de cristal|Des traces de doigts
Le secret d’une amitié qui dure|Ne jamais partir en camping ensemble
Le secret d’un couple qui dure|Deux couettes
La vraie utilité des belles-sœurs|Confirmer que la famille est bizarre
Une activité à éviter le premier jour des vacances|Comparer les coups de soleil
Un souvenir de vacances dont je me serais passé|Le coquillage encore habité
Un nouvel emoji indispensable|Le sourire poli de celui qui n’a pas compris
Un message à ne jamais envoyer après minuit|Tu dors ?
Le pire groupe de discussion possible|Copropriété, bâtiment B, urgent
Un cri de guerre pour notre bande|À table !
Ce que nous ferons tous dans trente ans|La même chose, avec des lunettes
La première loi de notre futur pays|Le dernier levé fait le café
Le surnom que mérite cette soirée|La nuit des mauvais perdants
Ce que Midi fait quand Minuit travaille|Il ronfle. Très fort
Ce que je dirais pour vendre ma voiture|Le bruit est d’origine
Ce que je dirais pour vendre mon lit|Très peu servi avant dix heures
La chose la plus étrange que j’ai mangée|Un biscuit pour chien, par politesse
Ma pire coupe de cheveux, en quelques mots|Un champignon, après l’orage
Mon pire souvenir de sport|Le ballon, et mon nez qui l’attendait
Un cadeau que j’ai fait semblant d’aimer|Un pull avec mon propre visage
Ce que je fais quand je m’ennuie en réunion|Je hoche la tête en pensant au goûter
Le bruit le plus agaçant du monde|Une chips, dans le silence
Le bruit le plus rassurant du monde|La pluie quand on n’a pas à sortir
Un nouveau goût de chips|Cantine du jeudi
Le nom d’un cocktail à mon image|Le Dernier Métro
Ce que je ferais si je pouvais parler aux animaux|M’excuser auprès des moustiques, puis non
Une croyance que j’avais enfant|Le petit bonhomme vert vivait dans le feu
Ce que je voulais devenir à cinq ans|Camion
Ce que je réponds à « ça va ? » quand ça ne va pas|Ça va, et toi ?`;
/* Télépathie : on gagne en écrivant la même chose que les autres. */
const Q_TELEPATHIE=`Un fruit rouge
Un animal de la ferme
Une chose qu’on trouve dans un frigo
Une ville d’Italie
Un superhéros
Un prénom de grand-père
Un prénom de grand-mère
Une couleur de voiture
Un légume que les enfants détestent
Une garniture de pizza
Un parfum de glace
Un sport avec un ballon
Un instrument de musique
Une chose jaune
Une chose qu’on emporte à la plage
Un film que tout le monde a vu
Une chanson de mariage
Un métier dangereux
Un métier en uniforme
Une excuse pour arriver en retard
Un animal qui fait peur
Un animal d’Afrique
Un nom de chien
Un nom de chat
Un pays où il fait chaud
Un pays où il fait froid
Un monument de Paris
Une ville au bord de la mer
Un dessert au chocolat
Un fromage qui sent fort
Une boisson du matin
Une boisson de fête
Un objet qu’on perd tout le temps
Une chose qu’on fait le dimanche
Une chose qu’on fait avant de dormir
Une chose qu’on fait en se levant
Un cadeau de Noël pour un enfant
Un cadeau pour la fête des mères
Un personnage de conte
Un méchant de dessin animé
Une princesse
Un roi de France
Un président français
Un peintre célèbre
Un chanteur français
Une chanteuse internationale
Un acteur américain
Un footballeur
Une marque de voiture
Une marque de vêtements
Un jeu de société
Un jeu de cour de récréation
Un jeu vidéo
Une chose ronde
Une chose qui pique
Une chose qui brille
Une chose qui sent bon
Une chose qui sent mauvais
Une chose qui coûte cher
Une chose qu’on trouve dans une trousse
Une chose qu’on trouve dans une salle de bains
Une chose qu’on trouve dans un jardin
Une chose qu’on trouve dans la mer
Une chose qu’on trouve dans le ciel
Une chose qu’on trouve à l’hôpital
Une chose qu’on trouve au cirque
Une chose qu’on trouve sur un bureau
Une chose qu’on trouve dans une boîte à gants
Un mot qui rime avec « maison »
Un mot qui rime avec « chapeau »
Un mot qui rime avec « amour »
Un mot qui rime avec « soirée »
Un mot associé à « lune »
Un mot associé à « rouge »
Un mot associé à « pirate »
Un mot associé à « vacances »
Un mot associé à « sorcière »
Un mot associé à « Japon »
Un mot associé à « bébé »
Un mot associé à « neige »
Un mot associé à « camping »
Un mot associé à « détective »
Un mot associé à « cinéma »
Un mot associé à « Bretagne »
Un mot associé à « école »
Un mot associé à « forêt »
Un mot associé à « musique »
Un mot associé à « désert »
Un mot associé à « lundi »
Un mot associé à « château »
Un chiffre entre 1 et 10
Un nombre entre 1 et 20
Une lettre de l’alphabet
Un mois de l’année
Un jour de la semaine
Une saison
Un signe du zodiaque
Une planète
Un doigt de la main
Une partie du visage
Un vêtement d’hiver
Un vêtement d’été
Un accessoire de magicien
Un accessoire de cow-boy
Un outil de bricolage
Un meuble du salon
Un appareil de la cuisine
Un plat italien
Un plat japonais
Un plat de fête
Un plat d’hiver
Un sandwich
Un petit-déjeuner
Une épice
Une sauce
Un bonbon
Un biscuit
Une fleur
Un arbre
Un insecte
Un oiseau
Un poisson
Un dinosaure
Un animal disparu ou imaginaire
Un animal domestique
Le bruit d’un animal
Un sport d’hiver
Un sport olympique
Un sport de combat
Une danse
Une phobie
Un superpouvoir
Un gros mot acceptable
Une insulte démodée
Un compliment
Un mot doux
Un mot pour dire bonjour
Un mot anglais que tout le monde connaît
Un mot espagnol que tout le monde connaît
Un mot italien que tout le monde connaît
Une langue étrangère
Une capitale
Une île
Un fleuve ou une rivière
Une montagne
Un désert
Une région de France
Une ville où il pleut
Une ville de fête
Une chose à faire à New York
Une chose à voir à Londres
Un moyen de transport
Un endroit où l’on fait la queue
Un endroit où il faut se taire
Un endroit pour un premier rendez-vous
Un endroit qui fait peur
Un endroit où l’on s’ennuie
Une raison de pleurer
Une raison de faire la fête
Une raison de se disputer en couple
Une chose qui énerve en voiture
Une chose qui énerve au restaurant
Une chose qui énerve au cinéma
Une chose qui énerve chez les voisins
Une chose à ne pas oublier en voyage
Une chose qu’on demande au Père Noël
Une chose qu’on dit quand on se cogne
Une chose qu’on dit à un bébé
Une chose qu’on dit en décrochant le téléphone
Une chose qu’on dit pour ne pas venir
Une chose que font tous les chats
Une chose que font tous les parents
Une chose que font tous les touristes
Une chose qui n’existait pas en 1950
Une chose qu’on trouve chez une grand-mère
Une chose qu’on ne prête pas
Une chose qu’on achète trop souvent
Une chose qu’on trouve dans une soirée
Une chose qui se casse facilement
Une chose qui fait du bruit la nuit
Une chose qu’on collectionne
Une chose qu’on fait à deux
Une chose qu’on fait mieux seul
Un inventeur ou un savant
Un écrivain
Un personnage de bande dessinée
Un héros de série
Un détective célèbre
Un couple célèbre
Un robot célèbre
Un chien célèbre
Un vampire, un monstre ou une créature
Un film qui fait pleurer
Un film qui fait peur
Un film d’animation
Une série que tout le monde connaît
Une émission de télévision
Une chanson pour enfants
Une chanson de Noël
Un groupe de musique
Un titre de livre
Un réseau social
Une appli de téléphone
Un objet rouge
Un objet vert
Un objet qui tient dans la poche
Un objet plus grand qu’une voiture
Une matière à l’école
Un souvenir d’école
Un bobo d’enfant
Un légume vert
Un ingrédient des crêpes
Ce qu’on met dans une salade
Ce qu’on fait un jour de pluie
Ce qu’on fait un 31 décembre
Ce qu’on emporterait sur une île déserte
Ce qu’on ferait en gagnant au loto`;
/* Entre les deux : les deux bouts de l'échelle. */
const Q_ENTRE=`Froid|Brûlant
Petit|Gigantesque
Inutile|Indispensable
Triste|Joyeux
Ringard|À la mode
Facile à faire|Impossible à faire
Bon marché|Hors de prix
Mou|Dur
Silencieux|Assourdissant
Pas dangereux|Mortel
Moche|Magnifique
Mauvais pour la santé|Bon pour la santé
Sent mauvais|Sent très bon
Lent|Rapide
Léger|Lourd
Pour les enfants|Pour les adultes
Ennuyeux|Passionnant
Inconnu|Célèbre dans le monde entier
Rare|Partout
Ancien|Moderne
Sec|Trempé
Pas romantique|Très romantique
Se mange sans faim|Il faut vraiment avoir faim
Sous-estimé|Surestimé
Méchant|Gentil
Plat|Pointu
Pas drôle|Hilarant
Normal|Bizarre
Mauvais film|Chef-d’œuvre
Mauvaise habitude|Bonne habitude
Mauvais cadeau|Cadeau parfait
Animal mignon|Animal effrayant
Métier tranquille|Métier stressant
Métier mal payé|Métier très bien payé
Sport de canapé|Sport extrême
Repas de pauvre|Repas de luxe
Un peu sucré|Beaucoup trop sucré
Doux|Très épicé
Fragile|Incassable
Se fait seul|Se fait à plusieurs
Se fait le matin|Se fait la nuit
Dure une seconde|Dure toute une vie
Honteux|Glorieux
Petit mensonge|Trahison
Simple bêtise|Crime
Politesse|Grossièreté
Besoin|Caprice
Raisonnable|Complètement fou
Naturel|Artificiel
Banal|Extraordinaire
Calme|Énervant
Rassurant|Terrifiant
Sale|Propre
Superhéros faible|Superhéros surpuissant
Méchant raté|Méchant légendaire
Plat de tous les jours|Plat de fête
Pour la ville|Pour la campagne
Pour l’été|Pour l’hiver
Vacances ratées|Vacances de rêve
Musique pour dormir|Musique pour danser
Chanson oubliée|Tube éternel
Chanson triste|Chanson de fête
Série à éviter|Série à voir absolument
Se dit à son patron|Se dit à son meilleur ami
Se dit tout bas|Se crie très fort
Tenue de canapé|Tenue de gala
Ne sert qu’une fois|Sert tous les jours
Tient dans la poche|Ne rentre pas dans une maison
Ami d’un soir|Ami pour la vie
Petit chagrin|Drame absolu
Premier rendez-vous raté|Premier rendez-vous parfait
Vieux jeu|Futuriste
Pas intelligent|Génial
Paresseux|Hyperactif
Timide|Extraverti
Avare|Généreux
Prudent|Tête brûlée
Désordonné|Maniaque
Naïf|Rusé
Laid mais pratique|Beau mais inutile
Se refuse poliment|Ne se refuse jamais
Pas bruyant à manger|Très bruyant à manger
Facile à dessiner|Impossible à dessiner
Facile à perdre|Impossible à perdre
Facile à cacher|Impossible à cacher
Facile à pardonner|Impardonnable
Facile à apprendre|Une vie pour le maîtriser
Vite oublié|Inoubliable
Collant|Glissant
Rugueux|Lisse
Transparent|Opaque
Terne|Éclatant
Fade|Plein de goût
Liquide|Solide
Très loin d’ici|Tout près d’ici
Pas confortable|Très confortable
Mal vu en public|Bien vu en public
Permis|Interdit
Plaisir coupable|Plaisir assumé
Mauvaise excuse|Excellente excuse
Mauvais conseil|Sage conseil
Mauvais surnom|Surnom parfait
Pire superpouvoir|Meilleur superpouvoir
Pire invention|Meilleure invention
Pire endroit pour dormir|Meilleur endroit pour dormir
Pire endroit pour un mariage|Meilleur endroit pour un mariage
Pire moment pour rire|Meilleur moment pour rire
Pire animal de compagnie|Meilleur animal de compagnie
Pire colocataire célèbre|Meilleur colocataire célèbre
Pire garniture de pizza|Meilleure garniture de pizza
Pire compagnon sur une île|Meilleur compagnon sur une île
Pire matière à l’école|Meilleure matière à l’école
Pas utile contre des zombies|Très utile contre des zombies
Fait maigrir|Fait grossir
Fait dormir|Réveille d’un coup
Fait pleurer|Fait rire
Fait plaisir à un enfant|Fait plaisir à une grand-mère
Plutôt chat|Plutôt chien
Plutôt mer|Plutôt montagne
Plutôt salé|Plutôt sucré
Plutôt science|Plutôt magie
Plutôt film|Plutôt livre
Plutôt pyjama|Plutôt cravate
Plutôt Midi, le soleil|Plutôt Minuit, la lune
Tradition à oublier|Tradition à garder
On s’en lasse vite|On ne s’en lasse jamais
Légal mais louche|Tout à fait honnête
Se prête sans problème|Ne se prête jamais
Bruit agréable|Bruit insupportable
Petit bobo|Direction l’hôpital
Pas français du tout|Très français
Existait déjà au Moyen Âge|N’existe pas encore
Un robot le ferait mieux|Seul un humain sait le faire
Coûte du temps|Coûte de l’argent
Discret|Tape-à-l’œil
Bon à dire à sa mère|À ne jamais dire à sa mère
Pour amateurs|Pour professionnels`;

/* Mimes : à faire deviner avec le corps, sans un mot ni un bruit. */
const Q_MIMES=`Un kangourou
Un gorille
Une poule
Un flamant rose
Un crabe
Un serpent
Un pingouin
Un chat qui se lave
Un chien qui attend sa balle
Un paresseux
Un taureau furieux
Une girafe qui mange
Un éléphant
Une autruche
Un moustique
Un poisson rouge
Un escargot
Une abeille
Un singe qui s’épouille
Un ours qui se gratte le dos
Un papillon
Un requin
Un coq au lever du soleil
Un cheval au galop
Une araignée
Un caméléon
Une tortue sur le dos
Un écureuil
Un dinosaure
Un aigle
Faire du ski
Jouer au tennis
Nager le crawl
Jouer au golf
Faire du surf
Jouer au bowling
Faire de l’escrime
Tirer à l’arc
Faire du vélo en montée
Soulever des poids
Monter à cheval
Ramer
Jouer au basket
Faire du patin à glace
Tirer un penalty
Faire du karaté
Sauter à la corde
Courir un marathon
Faire du parachute
Escalader une montagne
Faire du yoga
Jouer au ping-pong
Lancer le poids
Arbitrer un match de foot
Danser le tango
Danser le rock
Danser la valse
Danser un ballet
Jouer de la batterie
Jouer du violon
Jouer du piano
Jouer de la guitare électrique
Jouer de l’accordéon
Jouer de la trompette
Diriger un orchestre
Mixer dans une boîte de nuit
Un pompier
Un dentiste
Un coiffeur
Un chirurgien
Un policier qui fait la circulation
Un serveur trop chargé
Un peintre devant son modèle
Un jardinier
Un pilote d’avion
Un magicien
Un funambule
Un jongleur
Un mannequin qui défile
Un astronaute sur la Lune
Un photographe de mariage
Un cow-boy
Un ninja
Un pirate
Un vampire
Un zombie
Une momie
Un robot
Un fantôme
Un super-héros qui s’envole
Une sirène
Une sorcière qui prépare une potion
Un chevalier
Un détective qui cherche des indices
Un cambrioleur
Un roi capricieux
Un bébé qui apprend à marcher
Une personne très âgée qui traverse
Un touriste
Une star et ses fans
Un clown triste
Une statue qui prend vie
Changer une couche
Faire une crêpe
Éplucher un oignon
Manger des spaghettis
Manger une pizza trop chaude
Manger quelque chose de trop épicé
Boire un café brûlant
Ouvrir un bocal impossible
Déboucher une bouteille
Pétrir une pâte à pain
Décorer un gâteau
Manger un artichaut
Manger une glace qui fond
Casser un œuf
Faire la vaisselle
Passer l’aspirateur
Repasser une chemise
Plier un drap-housse
Étendre le linge
Nettoyer les vitres
Changer une ampoule
Planter un clou et se taper le doigt
Monter un meuble en kit
Peindre un plafond
Déboucher des toilettes
Tondre la pelouse
Sortir les poubelles
Chasser une mouche
Chercher ses clés
Se brosser les dents
Prendre une douche trop froide
Se raser
Se maquiller
Mettre des lentilles
Enfiler un jean trop serré
Enfiler un collant
Nouer une cravate
Lacer ses chaussures
Se réveiller en retard
Ne pas arriver à dormir
Ronfler
Rêver qu’on tombe
Avoir un fou rire en silence
Se cogner l’orteil
Marcher sur une brique de construction
Avoir le hoquet
Éternuer
Avoir le mal de mer
Avoir un coup de soleil
Avoir peur d’une araignée
Marcher sous la pluie avec un parapluie retourné
Marcher sur la glace
Marcher contre le vent
Marcher dans la boue
Marcher sur du sable brûlant
Porter un sac de courses qui craque
Porter un canapé dans un escalier
Rester coincé dans un ascenseur
Prendre le métro aux heures de pointe
Passer le contrôle de sécurité à l’aéroport
Se garer en créneau
Passer son permis de conduire
Changer une roue
Faire du stop
Pousser une voiture en panne
Rater son train
Conduire une moto
Conduire un tracteur
Conduire un bus
Promener un chien trop fort
Donner un bain à un chat
Traire une vache
Pêcher un énorme poisson
Monter une tente
Allumer un feu de camp
Gonfler un matelas
Construire un château de sable
Faire un bonhomme de neige
Lancer une boule de neige
Bronzer
Mettre de la crème solaire dans son dos
Plonger d’un très haut plongeoir
Faire de la plongée
Regarder un feu d’artifice
Regarder un film d’horreur
Regarder un match et perdre
Chanter sous la douche
Prendre un selfie
Téléphoner sans réseau
Faire une demande en mariage
Lancer le bouquet de la mariée
Couper un gâteau de mariage
Souffler ses bougies
Ouvrir un cadeau décevant
Emballer un cadeau
Décorer le sapin
Descendre par la cheminée
Porter un toast
Danser tout seul dans sa cuisine
Embrasser une vieille tante
Faire la bise à toute une famille
Dire au revoir sans réussir à partir
Bercer un enfant qui ne dort pas
Faire la queue très longtemps
Payer et ne pas trouver sa carte
Essayer des vêtements
Marchander au marché
Voter
Faire un discours
Passer un examen sans avoir révisé
Tricher en classe
Dormir en réunion
Faire des photocopies
Se faire tatouer
Donner son sang
Passer chez le kiné
Avoir une crampe
Marcher avec des béquilles
Jouer aux échecs
Jouer aux fléchettes
Jouer à la pétanque
Jouer au baby-foot
Jouer à cache-cache
Jouer à la marelle
Jouer aux cartes et bluffer
Jouer à un jeu vidéo
Gagner au loto
Gratter un ticket perdant
Hypnotiser quelqu’un
Lire dans une boule de cristal
Sortir un lapin d’un chapeau
Dompter un lion
Marcher sur la Lune
Être poursuivi par un essaim
S’échapper de prison
Désamorcer une bombe
Trouver un trésor
Être invisible
Se transformer en loup-garou
La tour Eiffel
La statue de la Liberté
La Joconde
Le Père Noël
Cupidon
Tarzan
Charlie Chaplin
Un grille-pain
Une machine à laver
Une cafetière
Un réveil
Un distributeur de billets
Une porte automatique
Un essuie-glace
Un ventilateur
Une fontaine
Un pop-corn qui éclate
Une bougie qui fond
Une plante qui pousse
Un ballon qui se dégonfle
Une tempête`;
/* Défis dans la vraie vie : qui | le défi | le chrono en secondes.
   s : une personne, les autres jugent. d : deux personnes, les autres jugent. t : tout le monde, puis on vote pour le meilleur.
   Tout doit pouvoir se faire dans un salon, sans danger, sans alcool et sans contact imposé. On peut toujours passer. */
const Q_DEFIS=`s|Tiens en équilibre sur une jambe, les yeux fermés, jusqu’à la fin du chrono.|20
s|Raconte ta journée comme un commentateur de match.|30
s|Fais rire quelqu’un sans prononcer un mot.|40
s|Cite dix fruits avant la fin du chrono.|20
s|Cite douze pays sans te tromper.|25
s|Cite huit choses rouges visibles dans cette pièce ou celle d’à côté.|30
s|Récite l’alphabet à l’envers, au moins jusqu’à M.|40
s|Vends-nous l’objet le plus proche de toi comme si c’était le dernier au monde.|40
s|Dis trois fois, vite et sans faute : « Les chaussettes de l’archiduchesse sont-elles sèches ? »|20
s|Dis trois fois, vite et sans faute : « Un chasseur sachant chasser doit savoir chasser sans son chien. »|25
s|Dis cinq fois, vite et sans faute : « Panier, piano. »|15
s|Dis trois fois, vite et sans faute : « Je veux et j’exige d’exquises excuses. »|20
s|Dis trois fois, vite et sans faute : « Trois tortues trottaient sur un trottoir très étroit. »|25
s|Chante le refrain d’une chanson en remplaçant tous les mots par « miaou ». Quelqu’un doit la reconnaître.|40
s|Fredonne une chanson, bouche fermée. Quelqu’un doit la reconnaître.|40
s|Imite un animal choisi par la personne à ta gauche.|20
s|Imite quelqu’un présent dans la pièce. Les autres doivent trouver qui.|40
s|Imite une célébrité. Quelqu’un doit la reconnaître.|40
s|Garde ton sérieux pendant que tout le monde essaie de te faire rire, sans te toucher.|30
s|Parle sans jamais dire « oui » ni « non » pendant que les autres te posent des questions.|45
s|Réponds à toutes les questions en chantant.|40
s|Invente un poème de quatre vers sur la personne en face de toi.|60
s|Fais un compliment sincère et différent à chaque personne présente.|60
s|Empile six objets de la pièce et fais tenir ta tour cinq secondes.|45
s|Fais tenir une cuillère sur ton nez pendant cinq secondes.|45
s|Lance une boule de papier dans un récipient placé à trois grands pas. Tu as cinq essais.|45
s|Fais un avion en papier qui traverse la pièce.|60
s|Dessine un cochon les yeux fermés. Les autres doivent le reconnaître.|30
s|Écris ton prénom avec ta mauvaise main. Il doit être lisible.|20
s|Dessine le portrait de ton voisin de droite, sans regarder ta feuille.|40
s|Marche comme un mannequin jusqu’à la porte, puis reviens avec une pose finale.|30
s|Annonce la météo de demain avec beaucoup trop d’émotion.|40
s|Fais le résumé d’un film célèbre en trois phrases. Quelqu’un doit trouver le titre.|45
s|Raconte un conte pour enfants comme un film d’horreur.|45
s|Explique Internet à un chevalier du Moyen Âge.|45
s|Explique les règles d’un sport que tu ne connais pas du tout.|45
s|Convaincs tout le monde que la Terre est en forme de croissant.|45
s|Fais un discours de remerciement pour le prix du meilleur dormeur.|45
s|Joue une scène où tu viens de perdre une chaussette. C’est une tragédie.|40
s|Fais deviner ton plat préféré sans parler.|30
s|Fais deviner ce que tu as mangé hier en trois questions fermées.|40
s|Trouve un mot qui rime avec chaque prénom présent.|60
s|Dis le prénom de chaque joueur à l’envers.|40
s|Compte de trente à zéro, de trois en trois, sans te tromper.|20
s|Récite la table de sept à l’envers.|30
s|Épelle « chrysanthème » sans te tromper.|20
s|Nomme les sept jours de la semaine dans l’ordre alphabétique.|45
s|Nomme sept nains, sept merveilles ou sept péchés, au choix.|45
s|Trouve quelque chose de bleu, de rond et de mou. Trois objets, pas un seul.|45
s|Rapporte un objet plus vieux que toi.|60
s|Rapporte l’objet le plus inutile de la maison et défends-le.|60
s|Mets et enlève ta veste ou ton pull d’une seule main.|45
s|Applaudis avec les pieds pendant tout le chrono.|15
s|Fais dix pas en arrière en ligne droite, sans regarder. Quelqu’un te guide à la voix.|30
s|Tiens une feuille de papier contre un mur, rien qu’avec ton souffle, pendant trois secondes.|40
s|Fais cinq grimaces différentes, sans t’arrêter.|15
s|Lève un seul sourcil, bouge les oreilles ou touche ton nez avec la langue. Au choix.|20
s|Danse sans musique jusqu’à la fin du chrono.|20
s|Danse assis, uniquement avec les bras.|20
s|Joue de la batterie avec ce qui se trouve autour de toi.|30
s|Prends la voix d’un répondeur et annonce le menu de la soirée.|40
s|Fais la visite guidée de cette pièce comme dans un musée.|45
s|Commente en direct ce que fait ton voisin, comme dans un documentaire animalier.|45
s|Fais une demande en mariage à un coussin.|40
s|Dispute-toi avec une plante ou un meuble. Il a tort.|40
s|Chante « Joyeux anniversaire » comme un opéra.|30
s|Chante « Frère Jacques » en changeant une voyelle à chaque ligne.|40
s|Parle avec l’accent d’un robot jusqu’à la fin du chrono.|30
s|Raconte ton dernier repas en langue inventée. Les autres traduisent.|40
s|Raconte une blague. Au moins une personne doit rire.|45
s|Dis ce que tu as fait hier en commençant chaque phrase par « Malheureusement ».|40
s|Trouve cinq qualités à un caillou.|30
s|Invente un proverbe et explique son sens profond.|40
s|Fais dix gestes de la vie quotidienne au ralenti.|40
s|Reste totalement immobile, sans sourire, pendant qu’on te regarde.|30
s|Trouve les yeux fermés qui parle, trois fois de suite. Les autres déguisent leur voix.|60
s|Devine trois objets au toucher, les yeux fermés.|60
s|Devine l’heure à cinq minutes près, sans regarder.|15
d|Asseyez-vous dos à dos, puis relevez-vous sans les mains.|40
d|Tenez une conversation en ne disant qu’un mot chacun à votre tour.|40
d|Racontez votre rencontre, une phrase chacun. Tout est faux.|45
d|Faites le miroir : l’un bouge lentement, l’autre copie exactement.|30
d|Regardez-vous dans les yeux sans rire.|30
d|Transportez un coussin à travers la pièce sans les mains.|40
d|Transportez une feuille de papier entre vos deux index, aller et retour.|30
d|Dites le même mot en même temps. Partez de deux mots au hasard et rapprochez-vous.|60
d|Comptez jusqu’à vingt à tour de rôle, en remplaçant les multiples de trois par « hop ».|40
d|Doublez deux personnes de la pièce : elles bougent les lèvres, vous parlez.|40
d|Jouez un vendeur et un client. Le client veut rendre un fantôme.|45
d|Jouez un couple qui se dispute à cause d’une cuillère.|45
d|Jouez un entretien d’embauche pour devenir Père Noël.|45
d|Jouez une scène d’adieu sur un quai de gare. L’un des deux a juste oublié son sandwich.|45
d|Jouez une scène de film d’action au ralenti.|40
d|Jouez un journal télévisé : l’un présente, l’autre traduit en gestes.|45
d|Faites une statue à deux. Les autres doivent trouver le titre.|30
d|Mimez une machine avec vos deux corps. Les autres doivent la reconnaître.|45
d|Inventez une poignée de main secrète en cinq gestes, puis refaites-la sans erreur.|60
d|Inventez une danse de quatre pas et faites-la en même temps.|60
d|Chantez une chanson, un mot chacun.|45
d|Trouvez cinq points communs que personne ici ne connaît.|60
d|L’un dessine les yeux fermés, l’autre le guide : une maison avec une cheminée.|60
d|L’un décrit un objet de la pièce sans dire à quoi il sert, l’autre le trouve.|40
d|L’un pose sa question en chantant, l’autre répond en rimes. Trois questions.|45
d|Pliez une feuille en avion, une main chacun.|60
d|Nouez un lacet à deux, une main chacun.|45
d|Construisez un château de cartes de deux étages, ou une tour de huit objets.|75
d|Lancez-vous un objet mou dix fois de suite sans le faire tomber, en reculant d’un pas à chaque fois.|45
d|Lancez-vous un objet mou cinq fois, chacun sur une jambe.|30
d|Répondez en même temps à trois questions des autres sur vos goûts. Deux réponses identiques suffisent.|60
d|L’un compte les doigts levés par l’autre dans son dos, d’après ses indices sonores. Trois réussites.|45
d|Faites le bruit d’une forêt la nuit, à deux. On doit y croire.|30
d|Faites l’éloge l’un de l’autre comme pour une élection.|45
d|Marchez côte à côte jusqu’à la porte, chevilles collées, au même pas.|30
d|Complétez les phrases l’un de l’autre pour raconter vos prochaines vacances.|45
d|Faites deviner un film aux autres, sans parler.|60
d|Faites deviner un métier aux autres : l’un fait les gestes, l’autre les bruits.|45
t|Rapportez l’objet le plus étrange de la pièce. Le plus surprenant l’emporte.|45
t|Rapportez l’objet le plus doux que vous trouvez.|40
t|Rapportez quelque chose qui commence par la première lettre de votre prénom.|40
t|Rapportez l’objet qui vous ressemble le plus, et dites pourquoi.|60
t|Prenez la pose d’une statue célèbre et ne bougez plus.|20
t|Faites la grimace la plus laide.|15
t|Faites la plus belle chute au ralenti.|30
t|Tenez le plus longtemps possible sur une jambe.|60
t|Tenez le plus longtemps possible sans cligner des yeux.|45
t|Faites le « aaah » le plus long, d’un seul souffle.|30
t|Dessinez un chat avec votre mauvaise main. Le plus beau gagne.|40
t|Dessinez Midi et Minuit de mémoire, sans regarder l’écran.|60
t|Dessinez votre voisin de gauche en un seul trait.|45
t|Fabriquez un chapeau avec ce que vous avez sous la main.|75
t|Fabriquez un avion en papier. Le plus long vol gagne.|90
t|Pliez une feuille pour en faire un animal. Le plus reconnaissable gagne.|90
t|Construisez la plus haute tour avec des objets de la pièce, rien de fragile.|75
t|Lancez une boule de papier dans un récipient, à trois pas. Le plus de réussites gagne.|60
t|Faites tourner une pièce ou un bouchon sur la table. La rotation la plus longue gagne.|45
t|Trouvez le meilleur slogan pour vendre une chaussette seule.|45
t|Trouvez le nom d’équipe le plus ridicule.|30
t|Racontez votre pire honte en deux phrases, ou inventez-la.|75
t|Imitez le même animal, à tour de rôle : un dindon.|40
t|Imitez un bébé qui goûte un citron, tous ensemble.|15
t|Riez comme un méchant de film, à tour de rôle.|45
t|Dites « Je t’avais prévenu » de la façon la plus dramatique, à tour de rôle.|45
t|Dites « Passe-moi le sel » comme une déclaration d’amour, à tour de rôle.|45
t|Éternuez de la façon la plus originale, à tour de rôle.|40
t|Inventez un pas de danse et montrez-le, à tour de rôle.|60
t|Dansez tous ensemble. Au dernier coup du chrono, plus personne ne bouge.|25
t|Marchez comme sur la Lune, tous ensemble.|20
t|Chuchotez une phrase de voisin en voisin. Le vote récompense la meilleure oreille.|60
t|Donnez chacun un mot pour écrire une histoire, en faisant deux tours. Le meilleur mot gagne.|60
t|Trouvez l’ombre chinoise la plus réussie, à la lampe d’un téléphone.|75
t|Prenez une photo de groupe où chacun joue une émotion différente. La plus réussie gagne.|60
t|Trouvez le plus de mots qui riment avec « soirée ». Comptez-les.|45
t|Écrivez la plus belle signature de star.|30
t|Coiffez-vous de la façon la plus folle, sans accessoire.|40
t|Faites la meilleure imitation d’un présentateur télé, à tour de rôle.|60
t|Présentez-vous comme un super-héros : un nom, un pouvoir, une pose.|75
t|Faites le bruit d’un orage tous ensemble. Le meilleur éclair gagne.|30`;
