/* L’intrus : paires de mots voisins. */
const Q_INTRUS=`Café|Thé
Plage|Piscine
Chat|Tigre
Pizza|Tarte
Avion|Hélicoptère
Guitare|Violon
Boulangerie|Pâtisserie
Noël|Anniversaire
Roi|Président
Médecin|Infirmier
Cinéma|Théâtre
Moto|Vélo
Château|Palais
Vampire|Zombie
Montagne|Colline
Neige|Pluie
Croissant|Brioche
Lunettes|Jumelles
Train|Métro
Fourchette|Cuillère
Loup|Renard
Pirate|Viking
Orange|Citron
Clown|Magicien
Lit|Canapé
Sirène|Dauphin
École|Bureau
Bière|Champagne
Tennis|Badminton
Cuisinier|Serveur
Parapluie|Parasol
Livre|Journal
Fantôme|Ange
Fromage|Yaourt
Ski|Luge
Chaussette|Gant
Mariage|Baptême
Football|Rugby
Volcan|Geyser
Miel|Confiture
Dentiste|Coiffeur
Camping|Hôtel
Sorcière|Fée
Fusée|Satellite
Hamburger|Hot-dog
Lune|Soleil
Bougie|Lampe
Rivière|Lac
Espion|Détective
Poupée|Peluche
Shampoing|Dentifrice
Zoo|Cirque`;
/* Le dico des menteurs : vrais mots rares et leur vraie définition. */
const Q_DICO=`Nycthémère|Durée d’un jour et d’une nuit, soit vingt-quatre heures
Zythologie|Étude de la bière et de sa fabrication
Callipyge|Qui a de belles fesses
Coquecigrue|Créature imaginaire et burlesque
Borborygme|Gargouillis du ventre
Vexillologie|Étude des drapeaux
Immarcescible|Qui ne peut pas se faner
Sycophante|Délateur, dans la Grèce antique
Smaragdin|D’un vert émeraude
Pandiculation|Action de s’étirer en bâillant
Sternutation|Le fait d’éternuer
Horripilation|Le fait d’avoir la chair de poule
Tyrosémiophile|Collectionneur d’étiquettes de fromage
Copocléphile|Collectionneur de porte-clés
Glycophile|Collectionneur d’emballages de sucre
Fibulanomiste|Collectionneur de boutons
Conchyliologie|Étude des coquillages
Molinologie|Étude des moulins
Campanologie|Étude des cloches
Rhinotillexomanie|Manie de se mettre les doigts dans le nez
Onychophagie|Habitude de se ronger les ongles
Coulrophobie|Peur des clowns
Triskaïdékaphobie|Peur du nombre treize
Estivation|Engourdissement de certains animaux pendant l’été
Chantepleure|Entonnoir à long tuyau percé de trous
Octothorpe|Le signe #
Esperluette|Le signe &
Philtrum|Petit creux entre le nez et la lèvre supérieure
Lunule|Tache blanche en croissant à la base de l’ongle
Glabelle|Espace situé entre les deux sourcils
Ferret|Petit embout rigide au bout d’un lacet
Muselet|Armature en fil de fer d’un bouchon de champagne
Pétrichor|Odeur de la terre après la pluie
Psithurisme|Bruit du vent dans les feuilles
Phosphène|Tache lumineuse perçue les yeux fermés
Nidoreux|Qui a une odeur d’œuf pourri
Hircin|Qui sent le bouc
Zinzinuler|Chanter, pour une mésange
Blatérer|Crier, pour un chameau
Palinodie|Changement complet d’opinion
Thuriféraire|Porteur d’encensoir, et donc flatteur
Déréliction|Sentiment d’abandon total
Odonyme|Nom d’une rue ou d’une place
Pangramme|Phrase qui contient toutes les lettres de l’alphabet
Hapax|Mot que l’on ne trouve qu’une seule fois
Zain|Se dit d’un cheval sans aucun poil blanc
Pertuisane|Arme ancienne proche de la hallebarde
Abstème|Qui ne boit pas d’alcool`;
/* Croquis : à faire deviner en dessinant. */
const Q_CROQUIS=`abeille,ananas,ancre,araignée,arc-en-ciel,arrosoir,aspirateur,avion,baleine,ballon,banane,barbecue,bateau,biberon,bonhomme de neige,bougie,boussole,brosse à dents,cactus,cadenas,camion,canard,carotte,casque,castor,cerf-volant,cerise,chaise,champignon,chapeau,château,chat,chaussette,cheminée,cheval,chouette,ciseaux,citrouille,clé,cloche,clown,coccinelle,cochon,couronne,crabe,crocodile,cœur,dauphin,dentiste,diamant,dinosaure,dragon,échelle,éclair,église,éléphant,épée,escalier,escargot,étoile,extraterrestre,fantôme,fenêtre,feu d’artifice,flamant rose,fleur,forêt,fourchette,fourmi,fraise,frites,fromage,fusée,gâteau,girafe,glace,guitare,hamac,hamburger,hélicoptère,hérisson,horloge,igloo,île,jongleur,journal,kangourou,koala,lampe,lapin,licorne,lion,livre,loup,lunettes,lune,maison,manège,marteau,méduse,micro,momie,montagne,montgolfière,moto,moulin,mouton,nid,ninja,nuage,œuf,ours,palmier,panda,papillon,parachute,parapluie,parasol,peigne,perroquet,phare,piano,pieuvre,pingouin,pirate,piscine,pizza,plage,poisson,pomme,pont,poubelle,princesse,pyramide,raquette,renard,requin,réveil,robot,roi,roue,sandwich,sapin de Noël,scie,serpent,sirène,skateboard,soleil,sorcière,souris,sous-marin,squelette,stylo,sushi,tambour,tasse,téléphone,tente,thermomètre,tigre,toboggan,tortue,tour Eiffel,tracteur,train,trampoline,trompette,vache,valise,vampire,vélo,violon,volcan,voiture,zèbre`.split(',');
