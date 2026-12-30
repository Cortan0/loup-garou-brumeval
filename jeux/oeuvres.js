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
degas|Edgar Degas|1834|1917
cezanne|Paul Cézanne|1839|1906
gauguin|Paul Gauguin|1848|1903
seurat|Georges Seurat|1859|1891
lautrec|Henri de Toulouse-Lautrec|1864|1901
morisot|Berthe Morisot|1841|1895
pissarro|Camille Pissarro|1830|1903
sisley|Alfred Sisley|1839|1899
rousseau|Henri Rousseau, dit le Douanier|1844|1910
delacroix|Eugène Delacroix|1798|1863
david|Jacques-Louis David|1748|1825
ingres|Jean-Auguste-Dominique Ingres|1780|1867
courbet|Gustave Courbet|1819|1877
millet|Jean-François Millet|1814|1875
fragonard|Jean-Honoré Fragonard|1732|1806
watteau|Antoine Watteau|1684|1721
boucher|François Boucher|1703|1770
chardin|Jean Siméon Chardin|1699|1779
latour|Georges de La Tour|1593|1652
poussin|Nicolas Poussin|1594|1665
bonheur|Rosa Bonheur|1822|1899
rembrandt|Rembrandt|1606|1669
hals|Frans Hals|1582|1666
bruegel|Pieter Bruegel l’Ancien|1525|1569
rubens|Pierre Paul Rubens|1577|1640
durer|Albrecht Dürer|1471|1528
titien|Titien|1488|1576
veronese|Véronèse|1528|1588
caravage|Le Caravage|1571|1610
gentileschi|Artemisia Gentileschi|1593|1656
velazquez|Diego Vélasquez|1599|1660
goya|Francisco de Goya|1746|1828
greco|Le Greco|1541|1614
turner|William Turner|1775|1851
constable|John Constable|1776|1837
friedrich|Caspar David Friedrich|1774|1840
hokusai|Katsushika Hokusai|1760|1849
sargent|John Singer Sargent|1856|1925
homer|Winslow Homer|1836|1910
leutze|Emanuel Leutze|1816|1868
bocklin|Arnold Böcklin|1827|1901
rodin|Auguste Rodin|1840|1917
bernin|Le Bernin|1598|1680
canova|Antonio Canova|1757|1822
carpeaux|Jean-Baptiste Carpeaux|1827|1875
bartholdi|Frédéric Auguste Bartholdi|1834|1904
houdon|Jean-Antoine Houdon|1741|1828
barye|Antoine-Louis Barye|1795|1875
cole|Thomas Cole|1801|1848
bastien|Jules Bastien-Lepage|1848|1884
labille|Adélaïde Labille-Guiard|1749|1803
cot|Pierre-Auguste Cot|1837|1883
cranach|Lucas Cranach l’Ancien|1472|1553
duccio|Duccio di Buoninsegna|1255|1319
bouguereau|William Bouguereau|1825|1905
peale|Raphaelle Peale|1774|1825
daumier|Honoré Daumier|1808|1879
canaletto|Canaletto|1697|1768
moreau|Gustave Moreau|1826|1898
hooch|Pieter de Hooch|1629|1684
steen|Jan Steen|1626|1679
weyden|Rogier van der Weyden|1399|1464
memling|Hans Memling|1433|1494
robbia|Andrea della Robbia|1435|1525
saintgaudens|Augustus Saint-Gaudens|1848|1907
remington|Frederic Remington|1861|1909`;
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
09c816a|p|Judith I|klimt|1901|1901|Palais du Belvédère, Vienne|0.489|3|||En bas à droite, à moitié hors du cadre, on devine la tête coupée d’Holopherne.|
07ff206|p|La Classe de danse|degas|1874|1874|Metropolitan Museum of Art, New York|0.925|1|88.0,20.0|t|Le vieux maître au bâton est Jules Perrot, ancien danseur vedette de l’Opéra.|
9922fb0|p|Les Joueurs de cartes|cezanne|1890-1892|1891|Metropolitan Museum of Art, New York|1.256|1|50.0,60.0|t|Cézanne en a peint cinq versions. L’une d’elles est parmi les tableaux les plus chers jamais vendus.|
fe38127|p|Vue de Tolède|greco|vers 1599-1600|1599|Metropolitan Museum of Art, New York|0.885|2|68.0,38.0|t|Le Greco a déplacé des monuments pour mieux composer son paysage. Le ciel d’orage est célèbre.|
836e3a7|p|La Grande Vague de Kanagawa|hokusai|vers 1830-1831|1831|Metropolitan Museum of Art, New York|1.488|1|62.0,70.0|t|Le petit sommet blanc, au creux de la vague, est le mont Fuji. C’est une estampe, tirée en milliers d’exemplaires.|
a5b4b1f|p|Madame X|sargent|1883-1884|1884|Metropolitan Museum of Art, New York|0.528|1|||Une bretelle tombée de l’épaule a fait scandale au Salon de 1884. Sargent l’a ensuite repeinte.|
698a663|p|Le Gulf Stream|homer|1899|1899|Metropolitan Museum of Art, New York|1.637|3|48.0,57.0||Requins, tempête au loin : le marin semble perdu. Mais un voilier passe à l’horizon.|
f293637|p|Washington traversant le Delaware|leutze|1851|1851|Metropolitan Museum of Art, New York|1.706|2|58.0,33.0|t|Le drapeau est un anachronisme : il n’existait pas encore lors de la traversée, en décembre 1776.|
7739c7d|p|L’Île des morts|bocklin|1880|1880|Metropolitan Museum of Art, New York|1.647|2|43.0,84.0|t|Böcklin en a peint cinq versions. Rachmaninov en a tiré un poème symphonique.|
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
8fcb27c|p|Autoportrait au chapeau de paille|vangogh|1887|1887|Metropolitan Museum of Art, New York|0.774|1||t|Trop pauvre pour acheter des toiles, il a peint au dos d’un autre tableau, une éplucheuse de pommes de terre.|
c142b33|p|Iris|vangogh|1890|1890|Metropolitan Museum of Art, New York|1.261|2|47.0,82.0|t|Le fond blanc était rose à l’origine : le pigment rouge a disparu avec le temps.|
cb8733e|p|La Berceuse|vangogh|1889|1889|Metropolitan Museum of Art, New York|0.797|3|45.0,77.0||C’est Augustine Roulin, la femme du facteur d’Arles. Elle tient la corde d’un berceau que l’on ne voit pas.|
262c5bf|p|Les Cyprès|vangogh|1889|1889|Metropolitan Museum of Art, New York|0.793|2|76.0,17.0|t|La peinture est posée si épaisse qu’elle fait des reliefs sur la toile.|
273e316|p|Vue du mont Holyoke, ou le Méandre|cole|1836|1836|Metropolitan Museum of Art, New York|1.468|3|72.0,88.0||Le peintre s’est glissé dans le paysage : cherche un petit homme et son chevalet, en bas.|
24a74af|p|Les Bulles de savon|chardin|vers 1733-1734|1733|Metropolitan Museum of Art, New York|1.034|2|74.0,78.0|t|À l’époque, une bulle évoquait la vie, belle, légère et vite finie.|
d9cea15|p|La Lettre d’amour|fragonard|début des années 1770|1771|Metropolitan Museum of Art, New York|0.811|3|85.0,70.0|t|Un bouquet, un billet et un petit chien blanc : tout Fragonard est là.|
1f86a65|p|Jeanne d’Arc|bastien|1879|1879|Metropolitan Museum of Art, New York|1.111|2|38.0,38.0|t|Jeanne entend ses voix dans le jardin de ses parents. Trois saints flottent derrière elle.|
450756f|p|Autoportrait avec deux élèves|labille|1785|1785|Metropolitan Museum of Art, New York|0.694|3||t|Un manifeste : l’Académie royale n’admettait alors que quatre femmes à la fois.|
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
23c27ec|p|La Madeleine pénitente|latour|vers 1640|1640|Metropolitan Museum of Art, New York|0.702|2|70.0,32.0||La flamme se reflète dans le miroir : une seule bougie éclaire toute la scène.|
bbb84cd|p|Mezzetin|watteau|vers 1718-1720|1719|Metropolitan Museum of Art, New York|0.787|3|55.0,38.0||Mezzetin est un valet de comédie amoureux. Derrière lui, même la statue lui tourne le dos.|
88cb6f6|p|Esther devant Assuérus|gentileschi|années 1620|1625|Metropolitan Museum of Art, New York|1.307|3|73.0,65.0||Esther s’évanouit devant le roi, qu’elle vient supplier de sauver son peuple.|
879d045|p|La Cathédrale de Salisbury vue du jardin de l’évêque|constable|vers 1825|1825|Metropolitan Museum of Art, New York|1.269|3|13.0,88.0||L’évêque avait trouvé le ciel de la première version trop sombre. Celle-ci est plus claire.|
f82be8a|p|Deux hommes contemplant la lune|friedrich|vers 1825-1830|1828|Metropolitan Museum of Art, New York|1.247|2|23.0,42.0||Une autre version de ce tableau aurait inspiré à Samuel Beckett « En attendant Godot ».|
2edbafa|p|Venise, vue du porche de la Salute|turner|vers 1835|1835|Metropolitan Museum of Art, New York|1.342|2|20.0,40.0||Turner est allé trois fois à Venise, toujours avec ses carnets de croquis.|
9a05d2b|p|Baleiniers|turner|vers 1845|1845|Metropolitan Museum of Art, New York|1.332|3|||L’écrivain Thackeray s’en amusait : ce que l’on prend pour une tache est en fait une baleine.|
9d31643|p|Mars et Vénus unis par l’Amour|veronese|années 1570|1575|Metropolitan Museum of Art, New York|0.778|3|22.0,78.0||Regarde en bas : Cupidon noue leurs jambes avec un ruban.|
4fa04aa|p|La Femme au perroquet|courbet|1866|1866|Metropolitan Museum of Art, New York|1.506|2|28.0,13.0||La critique lui a reproché sa pose abandonnée et ses cheveux défaits.|
e10ff4a|p|Jo, la belle Irlandaise|courbet|1865-1866|1866|Metropolitan Museum of Art, New York|1.175|3|60.0,78.0||Joanna Hiffernan était aussi le modèle et la compagne du peintre Whistler.|
ce878ad|p|Le Chanteur espagnol|manet|1860|1860|Metropolitan Museum of Art, New York|0.786|2|88.0,92.0||Le premier succès de Manet au Salon, en 1861.|
a914c6a|p|Mademoiselle V. en costume d’espada|manet|1862|1862|Metropolitan Museum of Art, New York|0.775|3|80.0,30.0|t|Le modèle est Victorine Meurent, que l’on retrouve dans « Olympia ».|
d8f6870|p|Jeune dame en 1866|manet|1866|1866|Metropolitan Museum of Art, New York|0.687|2|87.0,38.0||Encore Victorine Meurent, le modèle d’« Olympia », avec un perroquet pour confident.|
fd0ba0d|p|Chez la modiste|degas|1882|1882|Metropolitan Museum of Art, New York|1.122|2|60.0,38.0||L’artiste Mary Cassatt, une amie de Degas, a posé pour cette cliente devant le miroir.|
9372ac5|p|Femme assise près d’un vase de fleurs|degas|1865|1865|Metropolitan Museum of Art, New York|1.250|2|85.0,35.0||Les fleurs prennent la vedette. Le modèle, poussé sur le côté, regarde ailleurs.|
0b3eed2|p|Nature morte aux pommes et au pot de primevères|cezanne|vers 1890|1890|Metropolitan Museum of Art, New York|1.259|2|70.0,20.0||Ce tableau a appartenu à Claude Monet.|
e98a03a|p|Madame Cézanne en robe rouge|cezanne|1888-1890|1889|Metropolitan Museum of Art, New York|0.768|2|48.0,72.0|t|Hortense Fiquet a posé près d’une trentaine de fois pour son mari.|
054f37e|p|Deux Tahitiennes|gauguin|1899|1899|Metropolitan Museum of Art, New York|0.775|1|62.0,57.0||Gauguin a passé ses dernières années en Polynésie. Il est mort aux îles Marquises en 1903.|
0fd1d5d|p|Mäda Primavesi|klimt|1912-1913|1913|Metropolitan Museum of Art, New York|0.742|2|58.0,8.0|t|Elle avait environ neuf ans. Klimt a fait de nombreux dessins avant de choisir la pose.|
f20237c|p|L’Anglais au Moulin Rouge|lautrec|1892|1892|Metropolitan Museum of Art, New York|0.752|2|78.0,82.0||Cet Anglais est William Warrener, un peintre ami de Lautrec.|
12dea60|p|Premiers pas, d’après Millet|vangogh|1890|1890|Metropolitan Museum of Art, New York|1.261|2|78.0,47.0||À l’asile de Saint-Rémy, Van Gogh peignait en couleurs d’après des images de Millet en noir et blanc.|
ad25f8b|p|L’Arlésienne|vangogh|1888-1889|1889|Metropolitan Museum of Art, New York|0.795|2|45.0,90.0||Madame Ginoux tenait à Arles le café de la Gare, où Van Gogh a logé.|
f846e20|p|Lauriers-roses|vangogh|1888|1888|Metropolitan Museum of Art, New York|1.218|2|18.0,78.0||Sur la table, un roman d’Émile Zola : « La Joie de vivre ».|
023c730|p|Roses|vangogh|1890|1890|Metropolitan Museum of Art, New York|0.791|2|50.0,80.0||Ces fleurs étaient vraiment roses. Le pigment a pâli, elles sont devenues presque blanches.|
b301dfd|p|Étude d’une jeune femme|vermeer|vers 1665-1667|1666|Metropolitan Museum of Art, New York|0.893|2|38.0,38.0||Une cousine discrète de « La Jeune Fille à la perle ». Elle aussi porte une perle.|
3caa153|p|Jeune femme au luth|vermeer|vers 1662-1663|1662|Metropolitan Museum of Art, New York|0.872|2|40.0,45.0||Elle accorde son instrument, mais c’est la fenêtre qu’elle regarde.|
0516adc|p|Une jeune fille assoupie|vermeer|vers 1656-1657|1656|Metropolitan Museum of Art, New York|0.872|3|25.0,72.0||Les rayons X ont révélé un homme dans l’embrasure. Vermeer l’a effacé.|
ba91329|p|Le Christ endormi pendant la tempête|delacroix|vers 1853|1853|Metropolitan Museum of Art, New York|1.214|3|25.0,35.0||Van Gogh admirait ce tableau : pour lui, ses couleurs parlaient toutes seules.|
6aa3542|p|Joyeux convives à Mardi gras|hals|vers 1616-1617|1616|Metropolitan Museum of Art, New York|0.767|3|45.0,85.0||C’est carnaval : l’un porte une saucisse au bonnet, l’autre un collier de harengs et d’œufs.|
e289282|p|Portrait d’un cardinal|greco|vers 1600|1600|Metropolitan Museum of Art, New York|0.639|2|50.0,20.0|t|Ce cardinal dirigeait l’Inquisition espagnole. Ses lunettes rondes ne le rendent pas plus doux.|
fab7275|p|La Vision de saint Jean|greco|vers 1608-1614|1611|Metropolitan Museum of Art, New York|0.888|3|88.0,25.0||Picasso connaissait ce tableau quand il a peint « Les Demoiselles d’Avignon ».|
2a316f9|p|Le Wagon de troisième classe|daumier|vers 1862-1864|1863|Metropolitan Museum of Art, New York|1.383|2|45.0,45.0||Daumier était surtout célèbre pour ses caricatures. L’une d’elles l’a mené en prison.|
84c3a24|p|La Place Saint-Marc|canaletto|fin des années 1720|1728|Metropolitan Museum of Art, New York|1.626|2|50.0,62.0||Les voyageurs anglais rapportaient ses vues de Venise comme des cartes postales de luxe.|
8e56edd|p|L’Orage|cot|1880|1880|Metropolitan Museum of Art, New York|0.669|2|45.0,12.0||Le couple pourrait être Paul et Virginie, les héros d’un roman très populaire.|
36adb3c|p|Le Pont de Villeneuve-la-Garenne|sisley|1872|1872|Metropolitan Museum of Art, New York|1.309|2|30.0,70.0||Né à Paris de parents anglais, Sisley est resté britannique toute sa vie.|
abdeb15|p|La Robe rose|morisot|vers 1870|1870|Metropolitan Museum of Art, New York|1.230|3|85.0,66.0||Berthe Morisot est devenue la belle-sœur d’Édouard Manet en 1874.|
e68e654|p|Le Sauveur du monde|durer|vers 1505|1505|Metropolitan Museum of Art, New York|0.812|3|68.0,76.0||Le visage et les mains sont restés à l’état de dessin : Dürer ne l’a jamais terminé.|
115e327|p|Boulevard Montmartre, matin d’hiver|pissarro|1897|1897|Metropolitan Museum of Art, New York|1.250|2|60.0,88.0||Pissarro l’a peint depuis sa chambre d’hôtel. Il en a fait toute une série, à différentes heures.|
72ab358|p|Œdipe et le Sphinx|moreau|1864|1864|Metropolitan Museum of Art, New York|0.509|2|85.0,60.0||Le Sphinx tue ceux qui ratent son énigme. En bas, on aperçoit un pied et une main.|
60f2cad|p|Le Repas du lion|rousseau|vers 1907|1907|Metropolitan Museum of Art, New York|1.420|2|47.0,82.0||Le Douanier Rousseau n’a jamais quitté la France : sa jungle vient du Jardin des Plantes.|
7b36b96|p|Les Meules, automne|millet|vers 1874|1874|Metropolitan Museum of Art, New York|1.280|3|50.0,65.0||Ce tableau fait partie d’une série sur les quatre saisons.|
1b3af1c|p|Autoportrait|rembrandt|1660|1660|Metropolitan Museum of Art, New York|0.833|1|55.0,38.0|t|Rembrandt a 54 ans et n’embellit rien. Il a fait faillite quatre ans plus tôt.|
fd2791c|p|Au bord de la mer|renoir|1883|1883|Metropolitan Museum of Art, New York|0.797|2|80.0,25.0||Le modèle est sans doute Aline Charigot, la future femme de Renoir.|
e717688|p|Rubens, son épouse et leur fils|rubens|vers 1635|1635|Metropolitan Museum of Art, New York|0.783|2|18.0,62.0|t|Rubens avait 53 ans quand il a épousé Helena Fourment, qui en avait 16.|
2140567|p|Femme à la cruche|hooch|vers 1667-1670|1668|Metropolitan Museum of Art, New York|0.846|3|48.0,48.0|t|Pieter de Hooch a peint à Delft en même temps que Vermeer.|
f14cbb8|p|Le Ménage déréglé|steen|vers 1663-1664|1664|Metropolitan Museum of Art, New York|0.847|3|80.0,88.0||En néerlandais, « un ménage à la Jan Steen » veut encore dire une maison en pagaille.|
fbe71b9|p|Portrait de Francesco d’Este|weyden|vers 1460|1460|Metropolitan Museum of Art, New York|0.694|3|20.0,80.0|t|Le marteau et la bague qu’il tient gardent leur mystère : prix de tournoi ou signe de pouvoir ?|
bcbc07e|p|L’Annonciation|memling|vers 1465-1470|1467|Metropolitan Museum of Art, New York|0.625|3|85.0,82.0||L’ange porte des vêtements de prêtre, comme s’il allait dire la messe.|
60e8031|s|Le Penseur|rodin|modèle de 1880|1880|Musée Rodin, Paris, et fontes dans le monde|0.788|1|||Il devait d’abord trôner, en plus petit, au-dessus de La Porte de l’Enfer. Il représentait le poète Dante.|
4a16495|s|Les Bourgeois de Calais|rodin|1889|1889|Calais, et plusieurs fontes dans le monde|1.312|1|25.0,25.0||En 1347, six hommes se livrent au roi d’Angleterre, la corde au cou, pour sauver leur ville.|
d8e3334|s|Apollon et Daphné|bernin|1622-1625|1625|Galerie Borghèse, Rome|0.667|1|60.0,15.0|i|Au moment où le dieu la rattrape, la nymphe se change en laurier : ses doigts deviennent des feuilles.|
49ed694|s|Ugolin et ses enfants|carpeaux|1865-1867|1867|Metropolitan Museum of Art, New York|0.750|3|40.0,45.0||Enfermé dans une tour et condamné à mourir de faim avec ses enfants : une scène de Dante.|
deeffb9|s|Persée tenant la tête de Méduse|canova|1804-1806|1805|Metropolitan Museum of Art, New York|0.753|2|82.0,35.0|t|Canova s’est inspiré de l’Apollon du Belvédère. Une première version est au Vatican.|
1feeca4|s|Le Génie de la danse|carpeaux|1864|1864|Metropolitan Museum of Art, New York|0.733|3|42.0,14.0||C’est la figure centrale du grand groupe que Carpeaux a sculpté pour l’Opéra de Paris.|
fe46f92|s|Buste de Voltaire|houdon|1778|1778|Metropolitan Museum of Art, New York|0.654|2||t|Voltaire a posé quelques semaines avant sa mort, à 83 ans.|
98ce6ed|s|Naïade couchée|canova|1819-1824|1822|Metropolitan Museum of Art, New York|1.277|3|22.0,35.0||Canova est mort en 1822. Son atelier a terminé cette statue.|
e4a7d1c|s|L’Âge d’airain|rodin|modèle de 1876|1876|Metropolitan Museum of Art, New York|0.639|2||t|La figure semblait si vraie qu’on a accusé Rodin de l’avoir moulée sur le modèle vivant.|
52d02c6|s|Adam|rodin|modèle de 1880-1881, fonte de 1910|1881|Metropolitan Museum of Art, New York|0.750|2|||Rodin admirait Michel-Ange. Ce doigt tendu vient de la chapelle Sixtine.|
9f9a8ff|s|Ève|rodin|modèle de 1881, fonte de 1910|1881|Metropolitan Museum of Art, New York|0.563|2||t|Elle se cache le visage et se serre dans ses bras, chassée du paradis.|
65ae414|s|Orphée et Eurydice|rodin|taillé en 1893|1893|Metropolitan Museum of Art, New York|0.750|2|||Orphée ne doit pas se retourner avant d’être sorti des Enfers. Il se couvre les yeux.|
e887318|s|Pygmalion et Galatée|rodin|modèle de 1889, marbre de 1908-1909|1889|Metropolitan Museum of Art, New York|0.795|2|68.0,20.0|t|Un sculpteur tombe amoureux de sa statue, et la déesse Vénus lui donne vie.|
f79390f|s|Portrait de Victor Hugo|rodin|modèle de 1883|1883|Metropolitan Museum of Art, New York|0.646|2||t|L’écrivain refusait de poser. Rodin a dû le dessiner à la dérobée, chez lui.|
a59a1ac|s|Bacchanale : un faune taquiné par des enfants|bernin|vers 1616-1617|1617|Metropolitan Museum of Art, New York|0.744|3|72.0,22.0|t|Le Bernin avait moins de vingt ans. Il travaillait encore avec son père, Pietro, lui aussi sculpteur.|
dd99b77|s|Buste de Diderot|houdon|1773|1773|Metropolitan Museum of Art, New York|0.884|2||t|Diderot, l’un des pères de l’Encyclopédie, est montré sans perruque, à l’antique.|
08955ca|s|La Madone Lehman|robbia|vers 1470-1475|1472|Metropolitan Museum of Art, New York|0.800|3|45.0,35.0|t|La famille della Robbia gardait le secret de cette terre cuite émaillée, blanche et bleue.|
1d485a1|s|Tigre surprenant une antilope|barye|modèle des années 1830|1835|Metropolitan Museum of Art, New York|1.333|3|25.0,50.0|t|Barye est le plus célèbre des sculpteurs « animaliers ». Il a appris l’anatomie au Jardin des Plantes.|
b48d6d4|s|Brebis tondue|bonheur|modèle de 1842 environ|1842|Metropolitan Museum of Art, New York|1.488|3||t|Rosa Bonheur, connue pour ses tableaux d’animaux, était aussi sculptrice.|
d0657f3|s|Diane|saintgaudens|1893-1894|1894|Metropolitan Museum of Art, New York|0.800|2|45.0,15.0|t|C’est une réduction de la girouette dorée qui coiffait le Madison Square Garden de New York.|
693d7aa|s|Le Dresseur de mustang|remington|1895|1895|Metropolitan Museum of Art, New York|0.750|2|25.0,28.0|t|C’est le premier bronze de Remington, peintre du Far West. Un exemplaire a longtemps orné le Bureau ovale.|
15def4f|s|La Liberté, étude|bartholdi|1875|1875|Metropolitan Museum of Art, New York|0.898|1|50.0,27.0|t|Une étude en terre cuite de la future statue de New York, onze ans avant son inauguration.|
d43ff75|s|William l’hippopotame||vers 1961-1878 av. J.-C.|-1900|Metropolitan Museum of Art, New York|0.749|1|82.0,55.0|t|Cette petite faïence égyptienne est devenue la mascotte du musée. Des plantes du Nil sont peintes sur son corps.|
3745bc5|s|Le Sphinx d’Hatchepsout||vers 1473-1458 av. J.-C.|-1465|Metropolitan Museum of Art, New York|1.196|2|52.0,20.0|t|Hatchepsout était une femme pharaon. Elle porte ici la fausse barbe des rois.|
748f93c|s|Visage d’une reine d’Égypte||vers 1386-1330 av. J.-C.|-1350|Metropolitan Museum of Art, New York|0.884|2|58.0,60.0|t|Il est taillé dans du jaspe jaune. On ne sait pas de quelle reine il s’agit.|
b70b6df|s|Le Kouros de New York||vers 590-580 av. J.-C.|-585|Metropolitan Museum of Art, New York|0.635|2||t|C’est l’une des plus anciennes statues grecques en marbre de cette taille. Sa pose vient d’Égypte.|
835e133|s|Éros endormi||IIIe-IIe siècle av. J.-C.|-200|Metropolitan Museum of Art, New York|1.333|2|75.0,33.0|t|Le terrible petit dieu de l’amour est montré en simple bébé, épuisé.|
e55ef87|s|Le Joueur de harpe||vers 2800-2700 av. J.-C.|-2750|Metropolitan Museum of Art, New York|0.757|2|60.0,35.0|t|Il vient des Cyclades, en Grèce. C’est l’une des plus anciennes images de musicien.|
eec8d91|s|Le Diadumène||copie romaine d’un bronze grec, vers 430 av. J.-C.|-430|Metropolitan Museum of Art, New York|0.734|3|||Un athlète noue le ruban de sa victoire. L’original en bronze était de Polyclète.|
60b8ff5|s|Le Lion ailé à tête humaine||vers 883-859 av. J.-C.|-870|Metropolitan Museum of Art, New York|0.581|2|38.0,20.0|t|Il gardait une porte du palais de Nimroud, en Assyrie. Il a cinq pattes, pour être complet de face et de côté.|
98773e2|s|Shiva, seigneur de la danse||fin du XIe siècle|1090|Metropolitan Museum of Art, New York|0.750|1|47.0,28.0|t|Dans un cercle de flammes, le dieu hindou détruit et recrée le monde en dansant.|
ec4aad5|s|Le Masque de la reine mère Idia||XVIe siècle|1520|Metropolitan Museum of Art, New York|0.742|2|50.0,12.0|t|Ce masque en ivoire vient du royaume du Bénin, dans l’actuel Nigeria. Le roi le portait en pendentif.|`;
/* image|nom|dates|qui|f ou h|largeur/hauteur|niveau|explication|crédit */
const VISAGES=``;
/* image|nom|ville|pays|latitude|longitude|largeur/hauteur|niveau|gros plan|explication|crédit */
const MONUMENTS=`7743160|La tour Eiffel|Paris, France|France|48.858|2.294|1.546|1|28.0,45.0|Construite pour l’Exposition de 1889, elle devait être démontée au bout de vingt ans.|années 1890
27040e7|Notre-Dame de Paris|Paris, France|France|48.853|2.35|0.763|1|50.0,54.0|Ravagée par un incendie en avril 2019, elle a rouvert en décembre 2024.|Edouard Baldus, années 1860
d676100|L’Arc de triomphe|Paris, France|France|48.874|2.295|1.282|1|76.0,62.0|Napoléon l’a commandé après Austerlitz, mais il est mort avant de le voir achevé.|Edouard Baldus, années 1860
a1f069f|Le pont du Gard|Vers-Pont-du-Gard, France|France|43.947|4.535|1.686|1|60.0,38.0|Cet aqueduc romain apportait l’eau à Nîmes depuis une source près d’Uzès.|Edouard Baldus, vers 1861
19729d2|La cité de Carcassonne|Carcassonne, France|France|43.206|2.364|1.404|1|38.0,50.0|Viollet-le-Duc allait commencer sa grande restauration : voici les remparts juste avant, en 1851.|Gustave Le Gray, 1851
53d6d83|Le Colisée|Rome, Italie|Italie|41.89|12.492|1.164|1|55.0,35.0|Il pouvait accueillir environ cinquante mille spectateurs.|Jane Martha St. John, 1856
5a1fe0c|La fontaine de Trevi|Rome, Italie|Italie|41.901|12.483|0.775|1|50.0,62.0|Les pièces jetées dans le bassin sont récoltées et données à une œuvre caritative.|Eugène Constant, vers 1848
44c8607|La basilique Saint-Pierre|Vatican|Vatican|41.902|12.453|1.272|1|47.0,42.0|C’est la plus grande église du monde. Michel-Ange a dessiné sa coupole.|années 1850
394dc94|L’Alhambra|Grenade, Espagne|Espagne|37.176|-3.588|1.529|1|70.0,75.0|Ce palais des sultans a été pris par les Rois catholiques en 1492.|John Gregory Crace, 1855
78b129e|Le Parthénon|Athènes, Grèce|Grèce|37.971|23.727|1.256|1|50.0,80.0|Il servait de poudrière quand un tir vénitien l’a fait exploser, en 1687.|Félix Bonfils, vers 1870
ed75a9b|Les pyramides de Gizeh|Gizeh, Égypte|Égypte|29.977|31.132|1.391|1|45.0,20.0|La grande pyramide est la seule des Sept Merveilles du monde encore debout.|Francis Frith, 1857
92f759d|Le Sphinx de Gizeh|Gizeh, Égypte|Égypte|29.975|31.138|1.350|1|32.0,42.0|Ce n’est pas un boulet de Napoléon qui lui a cassé le nez : il manquait déjà bien avant.|Félix Bonfils, XIXe siècle
1e1d167|Abou Simbel|Nubie, Égypte|Égypte|22.337|31.626|0.813|2|66.0,32.0|Dans les années 1960, on a découpé et remonté le temple plus haut pour le sauver des eaux.|Félix Teynard, vers 1851
c47c865|Le dôme du Rocher|Jérusalem|Jérusalem|31.778|35.235|1.272|2|33.0,27.0|Achevé vers 691, c’est l’un des plus anciens monuments de l’islam.|Felice Beato, vers 1856
0fe944f|Persépolis|Chiraz, Iran|Iran|29.935|52.891|1.242|2|85.0,60.0|Alexandre le Grand a incendié cette capitale perse en 330 avant J.-C.|Luigi Pesce, XIXe siècle
6018989|Le Taj Mahal|Agra, Inde|Inde|27.175|78.042|1.259|1|48.0,35.0|L’empereur Shah Jahan l’a fait bâtir en mémoire de son épouse, Mumtaz Mahal.|XIXe siècle
8a516ea|Angkor Vat|Siem Reap, Cambodge|Cambodge|13.412|103.867|1.221|1|48.0,32.0|Le plus grand monument religieux du monde figure sur le drapeau du pays.|Emile Gsell, 1866
4a7967c|Le Grand Canyon|Arizona, États-Unis|États-Unis|36.106|-112.113|0.815|1||Le Colorado l’a creusé sur plus d’un kilomètre et demi de profondeur.|William H. Bell, 1872
180b970|Les chutes du Niagara|Canada et États-Unis|Canada|43.079|-79.075|1.427|1|38.0,65.0|En 1901, une institutrice de 63 ans les a descendues dans un tonneau. Elle a survécu.|Silas A. Holmes, vers 1855
96f6960|Chichén Itzá|Yucatán, Mexique|Mexique|20.683|-88.569|1.292|2|50.0,38.0|La cité maya était encore envahie par la jungle quand le Français Désiré Charnay l’a photographiée.|Désiré Charnay, XIXe siècle
51ae0d9|La tour Saint-Jacques|Paris, France|France|48.858|2.349|0.760|2|46.0,22.0|C’est tout ce qui reste d’une église démolie pendant la Révolution. Des pèlerins en partaient pour Compostelle.|Charles Soulier, vers 1867
dc51590|Le pont d’Avignon|Avignon, France|France|43.954|4.805|1.412|1|44.0,32.0|La chanson dit qu’on y danse. Les crues du Rhône ont fini par en emporter la plus grande partie.|Edouard Baldus, vers 1864
a974460|Le palais des Papes|Avignon, France|France|43.951|4.807|1.271|2|32.0,38.0|Au XIVe siècle, les papes ont quitté Rome et vécu ici pendant près de soixante-dix ans.|Edouard Baldus, 1859
130495e|Les arènes d’Arles|Arles, France|France|43.678|4.631|1.253|2|35.0,25.0|Au Moyen Âge, tout un quartier, avec ses maisons et ses chapelles, s’était installé à l’intérieur.|Edouard Baldus, 1860
7ba6846|La Maison carrée|Nîmes, France|France|43.838|4.356|1.292|2|15.0,15.0|Ce temple romain a servi de modèle à Thomas Jefferson pour le capitole de Virginie.|Edouard Baldus, 1853
ac73632|L’arc de triomphe d’Orange|Orange, France|France|44.142|4.805|1.264|3|50.0,20.0|Cet arc romain a servi de tour fortifiée au Moyen Âge.|Edouard Baldus, vers 1864
1f918d4|La cathédrale de Rouen|Rouen, France|France|49.44|1.095|0.750|2|47.0,30.0|Sa flèche en fonte était encore en chantier. Une fois achevée, elle a été la plus haute du monde pendant quatre ans.|Edmond Bacot, vers 1852
698cfce|Le fort Saint-Jean|Marseille, France|France|43.295|5.362|1.546|2|28.0,40.0|Il garde l’entrée du Vieux-Port. Une passerelle le relie aujourd’hui au Mucem.|Edouard Baldus, vers 1861
d69aca6|La mer de Glace|Chamonix, France|France|45.92|6.93|1.025|3|35.0,72.0|Le glacier a beaucoup fondu depuis. Il faut maintenant descendre des centaines de marches pour l’atteindre.|William Henry Fox Talbot, 1852
12b1ef8|Le mont Blanc|Chamonix, France|France|45.833|6.865|0.597|2|25.0,55.0|En 1861, le photographe Auguste-Rosalie Bisson a suivi cette ascension avec un matériel si lourd qu’il lui fallait une équipe de porteurs.|Auguste-Rosalie Bisson, 1861
6b39b6b|Le Forum romain|Rome, Italie|Italie|41.892|12.485|2.353|2|58.0,20.0|Abandonné, le cœur de la Rome antique a servi de pâturage. On l’appelait « le champ aux vaches ».|Félix Bonfils, vers 1870
469d3e1|L’arc de Titus|Rome, Italie|Italie|41.891|12.489|1.304|2|32.0,45.0|Un relief y montre le chandelier à sept branches rapporté du temple de Jérusalem.|Jane Martha St. John, vers 1853
807d53b|La piazza del Popolo|Rome, Italie|Italie|41.911|12.476|1.289|2|32.0,45.0|Ses deux églises semblent jumelles, mais l’une a un dôme ovale et l’autre un dôme rond.|Eugène Constant, vers 1848
75f3b49|La place du Capitole|Rome, Italie|Italie|41.893|12.483|1.323|3|48.0,18.0|Michel-Ange a dessiné cette place, et le grand escalier en pente douce qui y monte.|Eugène Constant, vers 1848
b039ccb|Pompéi|Près de Naples, Italie|Italie|40.749|14.485|1.362|1|55.0,42.0|L’éruption du Vésuve a enseveli la ville en l’an 79. On la fouille encore aujourd’hui.|Firmin-Eugène Le Dien, vers 1853
c2f73f9|La cathédrale de Milan|Milan, Italie|Italie|45.464|9.192|0.803|2|25.0,55.0|Il a fallu près de six siècles pour l’achever. Elle porte plus de trois mille statues.|Calvert Richard Jones, 1846
3e7a929|La mosquée-cathédrale de Cordoue|Cordoue, Espagne|Espagne|37.879|-4.779|1.414|2|28.0,25.0|Plus de huit cents colonnes portent ses arcs rayés. Une cathédrale a été bâtie en plein milieu.|XIXe siècle
bd69e56|La cathédrale Saint-Paul|Londres, Royaume-Uni|Royaume-Uni|51.514|-0.098|0.993|2||Christopher Wren l’a rebâtie après le grand incendie de Londres de 1666.|E. Ryder, XIXe siècle
10dd927|Trafalgar Square|Londres, Royaume-Uni|Royaume-Uni|51.508|-0.128|1.215|3|24.0,35.0|En 1844, la colonne de l’amiral Nelson était encore en chantier. Les quatre lions sont arrivés en 1867.|William Henry Fox Talbot, 1844
3d740ed|Le château de Windsor|Windsor, Royaume-Uni|Royaume-Uni|51.484|-0.604|1.182|2|42.0,48.0|Rois et reines d’Angleterre y résident depuis plus de neuf cents ans.|William Henry Fox Talbot, 1841
28197ce|L’abbaye de Fountains|Yorkshire, Royaume-Uni|Royaume-Uni|54.11|-1.581|1.238|3|24.0,38.0|Le roi Henri VIII l’a fermée en 1539, comme tous les monastères du pays.|Joseph Cundall, années 1850
68984c0|Le château de Heidelberg|Heidelberg, Allemagne|Allemagne|49.411|8.715|1.248|2|38.0,45.0|Sa cave abrite un tonneau géant de plus de deux cent mille litres.|John Joscelyn Coghill, vers 1855
fcc2cf4|La cathédrale Saint-Étienne|Vienne, Autriche|Autriche|48.208|16.373|0.815|2|45.0,40.0|Sa flèche dépasse cent trente mètres. Les Viennois la surnomment « Steffl ».|Alois Auer, vers 1853
67448b1|L’église Saint-Léger de Lucerne|Lucerne, Suisse|Suisse|47.055|8.314|1.244|3|48.0,35.0|Ses deux clochers ont survécu à l’incendie qui a détruit l’église en 1633.|James Knight, vers 1853
2956745|Le Kremlin|Moscou, Russie|Russie|55.752|37.617|1.222|1|38.0,40.0|Cette photo date de 1852. Tout à gauche, on devine les bulbes de Saint-Basile.|Roger Fenton, 1852
551ad45|Le temple de Louxor|Louxor, Égypte|Égypte|25.7|32.639|1.258|2|56.0,38.0|L’obélisque de gauche avait un jumeau. Il se dresse depuis 1836 place de la Concorde, à Paris.|Félix Teynard, vers 1851
9f1d803|La porte sud de Karnak|Karnak, Égypte|Égypte|25.716|32.656|1.266|3|48.0,25.0|Les pharaons ont agrandi le temple de Karnak pendant près de deux mille ans.|Félix Teynard, vers 1851
0ef4f89|Les colosses de Memnon|Louxor, Égypte|Égypte|25.72|32.61|1.433|2|37.0,25.0|Dans l’Antiquité, l’un des deux « chantait » au lever du soleil, et les voyageurs venaient l’écouter.|Francis Frith, 1857
c2638a6|Le kiosque de Philae|Assouan, Égypte|Égypte|24.025|32.884|1.497|2|58.0,45.0|Pour l’arracher aux eaux du barrage, on a démonté tout le site et on l’a rebâti sur une île voisine.|Félix Teynard, vers 1851
d2ee8aa|Le temple d’Edfou|Edfou, Égypte|Égypte|24.978|32.873|1.289|3||Consacré au dieu faucon Horus, c’est l’un des temples les mieux conservés du pays.|Félix Teynard, vers 1851
8db026e|La citadelle du Caire|Le Caire, Égypte|Égypte|30.029|31.26|1.355|2|50.0,30.0|Dans la cour de la mosquée, une horloge offerte par la France, en remerciement de l’obélisque de la Concorde.|Félix Bonfils, années 1870
3632028|Le Saint-Sépulcre|Jérusalem|Jérusalem|31.778|35.23|1.232|3|30.0,40.0|Six Églises chrétiennes se partagent le lieu. Deux familles musulmanes en gardent la porte.|John Anthony, années 1860
9405fde|Baalbek|Plaine de la Bekaa, Liban|Liban|34.007|36.204|1.266|3|50.0,25.0|Ces six colonnes romaines, hautes d’une vingtaine de mètres, sont tout ce qui reste debout du temple de Jupiter.|Maxime Du Camp, 1850
5a224d5|Les cèdres du Liban|Mont Liban|Liban|34.243|36.048|1.439|2|52.0,62.0|Cet arbre figure sur le drapeau du pays. Les Égyptiens en faisaient venir le bois pour leurs bateaux.|Francis Frith, 1857
ba19e2a|Le fort d’Agra|Agra, Inde|Inde|27.18|78.021|1.155|3|48.0,32.0|Shah Jahan, le bâtisseur du Taj Mahal, y a fini sa vie prisonnier de son propre fils.|John Murray, années 1850
62e0eb8|Le mausolée d’Itimad-ud-Daula|Agra, Inde|Inde|27.193|78.031|1.305|3|50.0,40.0|On le surnomme « le petit Taj ». Il est pourtant plus ancien que le grand.|XIXe siècle
e558666|Le Qutb Minar|Delhi, Inde|Inde|28.524|77.185|0.698|2|50.0,45.0|Ce minaret dépasse soixante-dix mètres. Sa construction a commencé vers l’an 1200.|vers 1858
be62ab0|La porte Rumi Darwaza|Lucknow, Inde|Inde|26.861|80.916|1.406|3|55.0,30.0|On la surnomme « la porte turque » : elle s’inspirerait d’une porte d’Istanbul.|XIXe siècle
8bde460|Les grottes d’Elephanta|Près de Bombay, Inde|Inde|18.963|72.931|1.297|3|52.0,20.0|Ces temples dédiés à Shiva sont creusés dans la roche d’une île. On y va en bateau.|XIXe siècle
b30749b|Darjeeling et l’Himalaya|Darjeeling, Inde|Inde|27.041|88.266|1.366|3|45.0,14.0|Au-dessus des nuages, le Kangchenjunga, troisième plus haut sommet du monde.|XIXe siècle
65d3523|Le temple de Minakshi|Madurai, Inde|Inde|9.92|78.119|1.224|3|44.0,30.0|Ses tours sont couvertes de milliers de statues peintes de couleurs vives.|Linnaeus Tripe, 1858
4addd18|La pagode Shwedagon|Rangoun, Birmanie|Birmanie|16.798|96.15|1.330|3|40.0,35.0|Selon la tradition, son grand dôme doré abrite des cheveux du Bouddha.|Linnaeus Tripe, 1855
49b895f|Le palais royal d’Amarapura|Amarapura, Birmanie|Birmanie|21.9|96.05|1.401|3|57.0,25.0|Peu après cette photo, le roi a déplacé sa capitale à Mandalay, à quelques kilomètres.|Linnaeus Tripe, 1855
85b349c|La baie de Hong Kong|Hong Kong, Chine|Chine|22.28|114.16|2.427|2||Cette photo a été prise vers 1869. Territoire britannique depuis 1842, la ville est revenue à la Chine en 1997.|John Thomson, vers 1869
5f784ad|El Capitan|Yosemite, États-Unis|États-Unis|37.734|-119.638|0.772|2||En 2017, Alex Honnold a grimpé seul et sans corde cette paroi de neuf cents mètres.|Carleton E. Watkins, vers 1865
8ac2377|La vallée de Yosemite|Californie, États-Unis|États-Unis|37.72|-119.65|1.387|2|50.0,30.0|Le président Lincoln l’a protégée dès 1864, avant la création du premier parc national.|Carleton E. Watkins, vers 1872
17db926|Alcatraz|San Francisco, États-Unis|États-Unis|37.827|-122.423|1.493|2|72.0,48.0|Sur cette photo, c’est encore un fort militaire. La fameuse prison fédérale a ouvert en 1934.|Carleton E. Watkins, 1863`;
