/* Fabriqué par outils/oeuvres.py, à partir de outils/oeuvres-liste.txt : ne pas modifier ici. */
/* clé|nom|naissance|mort */
const ARTISTES=`leonard|Léonard de Vinci|1452|1519
vermeer|Johannes Vermeer|1632|1675
vangogh|Vincent van Gogh|1853|1890
munch|Edvard Munch|1863|1944
botticelli|Sandro Botticelli|1445|1510
klimt|Gustav Klimt|1862|1918
manet|Édouard Manet|1832|1883
renoir|Pierre-Auguste Renoir|1841|1919
gauguin|Paul Gauguin|1848|1903
seurat|Georges Seurat|1859|1891
david|Jacques-Louis David|1748|1825
ingres|Jean-Auguste-Dominique Ingres|1780|1867
fragonard|Jean-Honoré Fragonard|1732|1806
boucher|François Boucher|1703|1770
chardin|Jean Siméon Chardin|1699|1779
latour|Georges de La Tour|1593|1652
poussin|Nicolas Poussin|1594|1665
bonheur|Rosa Bonheur|1822|1899
rembrandt|Rembrandt|1606|1669
bruegel|Pieter Bruegel l’Ancien|1525|1569
titien|Titien|1488|1576
caravage|Le Caravage|1571|1610
velazquez|Diego Vélasquez|1599|1660
goya|Francisco de Goya|1746|1828
greco|Le Greco|1541|1614
hokusai|Katsushika Hokusai|1760|1849
sargent|John Singer Sargent|1856|1925
homer|Winslow Homer|1836|1910
leutze|Emanuel Leutze|1816|1868
carpeaux|Jean-Baptiste Carpeaux|1827|1875
cole|Thomas Cole|1801|1848
bastien|Jules Bastien-Lepage|1848|1884
labille|Adélaïde Labille-Guiard|1749|1803
cot|Pierre-Auguste Cot|1837|1883
cranach|Lucas Cranach l’Ancien|1472|1553
duccio|Duccio di Buoninsegna|1255|1319
bouguereau|William Bouguereau|1825|1905
peale|Raphaelle Peale|1774|1825`;
/* image|p peinture ou s sculpture|titre|artiste|date affichée|année|lieu|largeur/hauteur|niveau|gros plan|options|explication|crédit */
const OEUVRES=`75b00a9|p|La Joconde|leonard|vers 1503-1519|1503|Musée du Louvre, Paris|0.671|1|62.0,80.0||Volée en 1911 par un ouvrier italien, elle a disparu pendant plus de deux ans. Ce vol l’a rendue célèbre dans le monde entier.|
7971e3d|p|La Cène|leonard|1495-1498|1495|Couvent Santa Maria delle Grazie, Milan|1.776|1|36.0,57.0||Léonard a peint sur un mur sec, et non sur un enduit frais. La peinture a commencé à s’abîmer de son vivant.|
6313a98|p|La Dame à l’hermine|leonard|vers 1489-1491|1489|Musée Czartoryski, Cracovie|0.744|2|58.0,60.0|t|Le modèle serait Cecilia Gallerani, une jeune femme de la cour du duc de Milan.|
da92857|p|La Jeune Fille à la perle|vermeer|vers 1665|1665|Mauritshuis, La Haye|0.844|1|61.0,55.0|t|Ce n’est pas un portrait mais une « tronie », une tête imaginée. Personne ne sait qui a posé.|
38e3fe4|p|La Laitière|vermeer|vers 1660|1660|Rijksmuseum, Amsterdam|0.892|1|36.0,57.0||Vermeer a peu produit : on ne connaît de lui qu’environ trente-cinq tableaux.|
5d97f65|p|La Dentellière|vermeer|vers 1669-1670|1669|Musée du Louvre, Paris|0.872|2|62.0,63.0|t|C’est l’un des plus petits tableaux de Vermeer : environ 24 centimètres sur 21.|
14a08d6|p|L’Art de la peinture|vermeer|vers 1666-1668|1666|Kunsthistorisches Museum, Vienne|0.842|3|70.0,20.0||Le peintre nous tourne le dos. Vermeer semble avoir gardé ce tableau chez lui toute sa vie.|
83828bc|p|La Nuit étoilée|vangogh|1889|1889|Museum of Modern Art, New York|1.263|1|62.0,84.0|t|Van Gogh a peint cette vue depuis l’asile de Saint-Rémy-de-Provence, en y ajoutant un village imaginaire.|
bb31de9|p|Les Tournesols|vangogh|1888|1888|National Gallery, Londres|0.793|1|58.0,8.0|t|Il en a peint plusieurs versions à Arles, pour décorer la chambre de son ami Gauguin.|
9b9a633|p|La Chambre à Arles|vangogh|1889|1889|Art Institute of Chicago|1.274|1|88.0,24.0||Il existe trois versions de cette chambre. Celle-ci est la deuxième, peinte un an après la première.|
b873de4|p|Terrasse du café le soir|vangogh|1888|1888|Musée Kröller-Müller, Otterlo|0.798|1|42.0,70.0||C’est à Arles, place du Forum. Van Gogh a peint ce ciel de nuit sans utiliser de noir.|
ad46d88|p|L’Église d’Auvers-sur-Oise|vangogh|1890|1890|Musée d’Orsay, Paris|0.775|2|63.0,22.0|t|Peinte en juin 1890, quelques semaines avant sa mort. L’église existe toujours.|
0b429ef|p|Champ de blé aux corbeaux|vangogh|1890|1890|Musée Van Gogh, Amsterdam|2.101|2|72.0,32.0|t|On dit souvent que c’est son dernier tableau. C’est une légende : il en a peint d’autres après.|
ae9a3b3|p|Les Mangeurs de pommes de terre|vangogh|1885|1885|Musée Van Gogh, Amsterdam|1.418|2|43.0,18.0|t|Avant les couleurs vives du Midi, Van Gogh peignait la vie des paysans dans des tons de terre.|
ee706e7|p|Amandier en fleurs|vangogh|1890|1890|Musée Van Gogh, Amsterdam|1.266|2|40.0,20.0|t|Un cadeau pour la naissance de son neveu, qui portait le même prénom que lui : Vincent.|
134166a|p|Le Cri|munch|1893|1893|Musée national, Oslo|0.806|1|12.0,48.0|t|Munch raconte avoir senti un grand cri traverser la nature. Le personnage se bouche les oreilles pour ne pas l’entendre.|
374cbce|p|La Naissance de Vénus|botticelli|vers 1485|1485|Galerie des Offices, Florence|1.592|1|86.0,48.0|i|La déesse n’est pas en train de naître : elle arrive au rivage, poussée par le souffle des vents.|
0a27b8c|p|Le Printemps|botticelli|vers 1480|1480|Galerie des Offices, Florence|1.522|1|50.0,9.0|i|Les botanistes ont reconnu dans cette prairie des dizaines d’espèces de fleurs réelles.|
ed0fb5a|p|Le Baiser|klimt|1907-1908|1908|Palais du Belvédère, Vienne|0.997|1|68.0,75.0|t|Klimt, fils d’un graveur sur or, a posé de vraies feuilles d’or sur la toile.|
2bcd1eb|p|Portrait d’Adele Bloch-Bauer I|klimt|1907|1907|Neue Galerie, New York|0.999|2|63.0,34.0||Volé par les nazis, il a été rendu à la nièce du modèle en 2006, après une longue bataille judiciaire.|
fe38127|p|Vue de Tolède|greco|vers 1599-1600|1599|Metropolitan Museum of Art, New York|0.885|2|68.0,38.0|t|Le Greco a déplacé des monuments pour mieux composer son paysage. Le ciel d’orage est célèbre.|
836e3a7|p|La Grande Vague de Kanagawa|hokusai|vers 1830-1831|1831|Metropolitan Museum of Art, New York|1.488|1|62.0,70.0|t|Le petit sommet blanc, au creux de la vague, est le mont Fuji. C’est une estampe, tirée en milliers d’exemplaires.|
a5b4b1f|p|Madame X|sargent|1883-1884|1884|Metropolitan Museum of Art, New York|0.528|1|||Une bretelle tombée de l’épaule a fait scandale au Salon de 1884. Sargent l’a ensuite repeinte.|
698a663|p|Le Gulf Stream|homer|1899|1899|Metropolitan Museum of Art, New York|1.637|3|48.0,57.0||Requins, tempête au loin : le marin semble perdu. Mais un voilier passe à l’horizon.|
f293637|p|Washington traversant le Delaware|leutze|1851|1851|Metropolitan Museum of Art, New York|1.706|2|58.0,33.0|t|Le drapeau est un anachronisme : il n’existait pas encore lors de la traversée, en décembre 1776.|
1bcca8e|p|La Mort de Socrate|david|1787|1787|Metropolitan Museum of Art, New York|1.508|1|54.0,50.0|t|Condamné à boire la ciguë, le philosophe continue sa leçon jusqu’au bout, un doigt levé.|
ba76369|p|Champ de blé avec cyprès|vangogh|1889|1889|Metropolitan Museum of Art, New York|1.264|2|28.0,70.0|t|Van Gogh comparait la forme des cyprès à celle des obélisques égyptiens.|
e0046ad|p|La Jeune Femme à l’aiguière|vermeer|vers 1662|1662|Metropolitan Museum of Art, New York|0.889|2|60.0,72.0|t|C’est le premier Vermeer entré dans un musée américain, en 1889.|
f4c2be5|p|Les Moissonneurs|bruegel|1565|1565|Metropolitan Museum of Art, New York|1.357|2|66.0,88.0|t|Pause déjeuner sous le poirier : ce tableau fait partie de la même série que Chasseurs dans la neige.|
1c48dd9|p|Aristote contemplant le buste d’Homère|rembrandt|1653|1653|Metropolitan Museum of Art, New York|0.950|2||t|Un philosophe, un poète et, sur la chaîne d’or, le portrait d’Alexandre le Grand.|
d459237|p|Le Marché aux chevaux|bonheur|1852-1855|1853|Metropolitan Museum of Art, New York|2.008|2|52.0,45.0|t|Pour étudier le marché sans être dérangée, Rosa Bonheur s’habillait en homme, avec une autorisation de la police.|
9b19538|p|Portrait de Juan de Pareja|velazquez|1650|1650|Metropolitan Museum of Art, New York|0.859|2|40.0,55.0|t|Juan de Pareja était l’esclave de Vélasquez. Affranchi la même année, il est devenu peintre à son tour.|
78ec431|p|Ia Orana Maria|gauguin|1891|1891|Metropolitan Museum of Art, New York|0.787|3|45.0,90.0||Le titre veut dire « Je vous salue Marie » en tahitien. Les auréoles sont bien là, cherche-les.|
e5fa6a7|p|Parade de cirque|seurat|1887-1888|1888|Metropolitan Museum of Art, New York|1.495|2|85.0,45.0|t|C’est la première scène de nuit de Seurat, à la lumière du gaz.|
eef06b2|p|Madame Georges Charpentier et ses enfants|renoir|1878|1878|Metropolitan Museum of Art, New York|1.239|2|38.0,90.0|t|Assis au milieu, l’enfant aux longs cheveux est un garçon : Paul, trois ans.|
5108133|p|Les Musiciens|caravage|1597|1597|Metropolitan Museum of Art, New York|1.289|2|30.0,72.0|t|Le deuxième musicien en partant de la droite pourrait être le Caravage lui-même.|
712c283|p|La Diseuse de bonne aventure|latour|années 1630|1635|Metropolitan Museum of Art, New York|1.209|1|56.0,58.0|t|Le jeune élégant écoute son avenir. Pendant ce temps, trois voleuses vident ses poches.|
08ab525|p|En bateau|manet|1874|1874|Metropolitan Museum of Art, New York|1.325|2|85.0,70.0|t|Un été à Gennevilliers, près de Paris, où Manet retrouvait Monet et Renoir.|
8b97858|p|Portrait de Manuel Osorio|goya|1787-1788|1788|Metropolitan Museum of Art, New York|0.737|2|17.0,78.0|t|Trois chats fixent la pie que l’enfant tient au bout d’une ficelle. L’oiseau porte la carte de visite de Goya dans son bec.|
7513aa5|p|La Princesse de Broglie|ingres|1851-1853|1852|Metropolitan Museum of Art, New York|0.752|2|60.0,60.0|t|Regarde le satin bleu : c’est l’un des derniers portraits de femme peints par Ingres.|
8fcb27c|p|Autoportrait au chapeau de paille|vangogh|1887|1887|Metropolitan Museum of Art, New York|0.794|1||t|Trop pauvre pour acheter des toiles, il a peint au dos d’un autre tableau, une éplucheuse de pommes de terre.|
c142b33|p|Iris|vangogh|1890|1890|Metropolitan Museum of Art, New York|1.261|2|47.0,82.0|t|Le fond blanc était rose à l’origine : le pigment rouge a disparu avec le temps.|
cb8733e|p|La Berceuse|vangogh|1889|1889|Metropolitan Museum of Art, New York|0.797|3|45.0,77.0||C’est Augustine Roulin, la femme du facteur d’Arles. Elle tient la corde d’un berceau que l’on ne voit pas.|
262c5bf|p|Les Cyprès|vangogh|1889|1889|Metropolitan Museum of Art, New York|0.793|2|76.0,17.0|t|La peinture est posée si épaisse qu’elle fait des reliefs sur la toile.|
273e316|p|Vue du mont Holyoke, ou le Méandre|cole|1836|1836|Metropolitan Museum of Art, New York|1.468|3|72.0,88.0||Le peintre s’est glissé dans le paysage : cherche un petit homme et son chevalet, en bas.|
24a74af|p|Les Bulles de savon|chardin|vers 1733-1734|1733|Metropolitan Museum of Art, New York|1.034|2|74.0,78.0|t|À l’époque, une bulle évoquait la vie, belle, légère et vite finie.|
d9cea15|p|La Lettre d’amour|fragonard|début des années 1770|1771|Metropolitan Museum of Art, New York|0.811|3|85.0,70.0|t|Un bouquet, un billet et un petit chien blanc : tout Fragonard est là.|
1f86a65|p|Jeanne d’Arc|bastien|1879|1879|Metropolitan Museum of Art, New York|1.111|2|38.0,38.0|t|Jeanne entend ses voix dans le jardin de ses parents. Trois saints flottent derrière elle.|
450756f|p|Autoportrait avec deux élèves|labille|1785|1785|Metropolitan Museum of Art, New York|0.741|3||t|Un manifeste : l’Académie royale n’admettait alors que quatre femmes à la fois.|
f661276|p|Le Printemps|cot|1873|1873|Metropolitan Museum of Art, New York|0.591|3||t|Un immense succès du Salon de 1873, copié sur des éventails et de la porcelaine.|
25e96c3|p|Le Jugement de Pâris|cranach|vers 1528|1528|Metropolitan Museum of Art, New York|0.714|3|22.0,58.0||Cranach a habillé ce mythe grec à la mode allemande : Pâris porte une armure.|
19b629f|p|Vierge à l’Enfant|duccio|vers 1290-1300|1295|Metropolitan Museum of Art, New York|0.754|3|62.0,48.0|xt|À peine plus grand qu’une feuille de papier. Les brûlures du cadre viennent sans doute de cierges.|
3ec3b88|p|Portrait des époux Lavoisier|david|1788|1788|Metropolitan Museum of Art, New York|0.758|2|76.0,52.0|t|Lui, père de la chimie moderne, a été guillotiné six ans plus tard. Elle dessinait ses expériences.|
4d8e187|p|La Demande en mariage|bouguereau|1872|1872|Metropolitan Museum of Art, New York|0.680|3|65.0,44.0|t|Bouguereau était l’un des peintres les plus célèbres de son temps. Les impressionnistes, eux, le détestaient.|
691c88e|p|Vénus et Adonis|titien|années 1550|1555|Metropolitan Museum of Art, New York|1.250|3|86.0,48.0|t|La déesse tente de retenir Adonis, qui part à la chasse. Il n’en reviendra pas.|
2ed1106|p|La Toilette de Vénus|boucher|1751|1751|Metropolitan Museum of Art, New York|0.789|3||t|Peinte pour la salle de bains de Madame de Pompadour, au château de Bellevue.|
6d6b33f|p|Le Vétéran dans un nouveau champ|homer|1865|1865|Metropolitan Museum of Art, New York|1.577|3||t|La guerre de Sécession vient de finir : un soldat a posé sa veste et reprend sa faux.|
4f21c96|p|L’Enlèvement des Sabines|poussin|vers 1633-1634|1634|Metropolitan Museum of Art, New York|1.353|3|53.0,90.0|t|À gauche, Romulus lève son manteau : c’est le signal de l’enlèvement.|
576b0a3|p|Nature morte au gâteau|peale|1818|1818|Metropolitan Museum of Art, New York|1.420|3|32.0,74.0|t|Raphaelle Peale a été l’un des premiers Américains à se consacrer à la nature morte.|
49ed694|s|Ugolin et ses enfants|carpeaux|1865-1867|1867|Metropolitan Museum of Art, New York|0.750|3|||Enfermé dans une tour et condamné à mourir de faim avec ses enfants : une scène de Dante.|`;
/* image|nom|dates|qui|f ou h|largeur/hauteur|niveau|explication|crédit */
const VISAGES=``;
/* image|nom|ville|pays|latitude|longitude|largeur/hauteur|niveau|gros plan|explication|crédit */
const LIEUX=``;
