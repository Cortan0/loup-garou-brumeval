/* Questions des jeux de complicité.
   « Tu me connais ? » : {n} = prénom, {de} = « de Marcello » ou « d’Elsa ». Puis quatre réponses. */
const Q_CONNAIS=`Un dimanche parfait pour {n}, c’est…|Au lit jusqu’à midi|Dehors, à marcher|À table avec du monde|Devant un écran
Le petit défaut {de}, c’est plutôt…|Le retard|La mauvaise foi|L’impatience|La distraction
Au restaurant, {n}…|Prend toujours la même chose|Goûte le plat le plus étrange|Hésite pendant vingt minutes|Pique dans l’assiette des autres
Si {n} gagnait au loto, la première dépense serait…|Une maison|Un tour du monde|Un cadeau à ses proches|Rien, tout à la banque
La plus grande peur {de}…|Les araignées et compagnie|Le vide|Parler en public|La solitude
En vacances, {n} choisit…|La plage|La montagne|Une grande ville|Rester à la maison
Le super-pouvoir {de} serait…|Voler|Devenir invisible|Lire dans les pensées|Remonter le temps
Au réveil, {n}…|Se lève d’un bond|Repousse l’alarme cinq fois|Ne parle à personne avant une heure|Regarde son téléphone
Ce qui énerve le plus {n}…|Les gens en retard|Le bruit|Le mensonge|Perdre au jeu
Le plat réconfort {de}…|Des pâtes|Une pizza|Quelque chose de sucré|Le plat de ses parents
En soirée, on trouve {n}…|Sur la piste de danse|Dans la cuisine à refaire le monde|Aux commandes de la musique|Déjà sur le départ
Si {n} était un animal…|Un chat|Un chien|Un oiseau|Un ours
Pour {n}, un secret, c’est…|Sacré, une tombe|Répété à une seule personne|Oublié dans l’heure|Connu de tout le monde le lendemain
La saison préférée {de}…|Le printemps|L’été|L’automne|L’hiver
Quand {n} s’énerve…|Ça crie|Ça boude|Ça ironise|Ça passe en deux minutes
Le message type {de}…|Un pavé|« ok »|Un message vocal de trois minutes|Des émojis et rien d’autre
Sur une île déserte, {n} emporte…|Un couteau|De la musique|Un livre|Un ami
Le métier rêvé {de} enfant…|Vétérinaire|Artiste ou star|Astronaute|Sportif de haut niveau
Un film avec {n}, ce sera…|Une comédie|Un film d’horreur|Une histoire d’amour|De la science-fiction
Le plus dur à supporter pour {n}…|Le froid|La chaleur|La faim|Le manque de sommeil
Face à un problème, {n}…|Fait une liste|Appelle quelqu’un|Attend que ça passe|Fonce sans réfléchir
La cuisine {de}…|Un vrai talent|Trois plats, toujours les mêmes|Le micro-ondes|Dangereuse pour la santé
Le cadeau qui ferait plaisir à {n}…|Quelque chose fait main|De l’argent|Un voyage|Une surprise totale
Au karaoké, {n}…|Prend le micro et ne le rend plus|Chante en groupe seulement|Filme les autres|Disparaît mystérieusement
Le trajet en voiture avec {n}…|Conduit et peste|Choisit la musique|S’endort au bout de dix minutes|Demande quand on arrive
La dernière chose que {n} fait avant de dormir…|Regarder son téléphone|Lire|Repenser à toute sa journée|S’endormir devant une série
{n} pourrait se passer pendant un mois…|De son téléphone|De sucre|De sorties|De musique
Ce que {n} regarde en premier chez quelqu’un…|Le sourire|Le regard|Le style|La façon de parler
Au jeu, {n}…|Joue pour gagner|Joue pour rire|Triche un peu|Refait les règles
Si {n} pouvait dîner avec quelqu’un…|Une star|Un personnage historique|Un proche disparu|Soi-même à 80 ans
La valise {de}…|Prête une semaine avant|Faite dix minutes avant le départ|Trois fois trop pleine|Il manque toujours l’essentiel
Le péché mignon {de}…|Le chocolat|Le fromage|Les achats inutiles|Les potins
Pour {n}, le pire serait de perdre…|Son téléphone|Ses clés|Ses photos|Son sang-froid
{n} pleure devant…|Les films tristes|Les vidéos d’animaux|Les mariages|Rien, jamais
La maison de rêve {de}…|Au bord de la mer|Un chalet|Un loft en ville|Une ferme avec des animaux
Quand on propose une idée folle, {n} dit…|« On y va ! »|« Ça coûte combien ? »|« Je vais réfléchir »|« Sans moi »
{n} à l’école, c’était…|Au premier rang|Au fond près du radiateur|Le clown de la classe|Dans la lune
La boisson {de}…|Le café|Le thé|L’eau, très sagement|Quelque chose de pétillant
Le sport et {n}…|Une passion|Une bonne résolution chaque janvier|À la télé uniquement|Une vieille rancune
Si {n} écrivait un livre…|Un polar|Une autobiographie|Un livre de cuisine|Un roman d’amour
La plus grande qualité {de}…|L’humour|La générosité|Le calme|Le courage
En cas d’invasion de zombies, {n}…|Prend la tête du groupe|Se cache très bien|Se fait mordre en premier|Négocie avec les zombies
Les photos {de}…|Triées par dossier|Quinze mille, jamais regardées|Surtout des selfies|Surtout de la nourriture
{n} et les surprises…|Adore|Déteste|Devine toujours avant|Fait semblant d’être surpris
Le style {de}…|Le confort avant tout|Toujours impeccable|Le même pull depuis dix ans|Ça dépend de l’humeur`;
/* « Qui de nous ? » : tout le monde vote pour un joueur. */
const Q_QUI=`arriverait en retard à son propre mariage ?
survivrait le plus longtemps sur une île déserte ?
finirait célèbre sans l’avoir cherché ?
garderait le mieux un très gros secret ?
adopterait dix animaux sur un coup de tête ?
pleurerait devant une publicité ?
se perdrait avec un GPS allumé ?
oublierait l’anniversaire de tout le monde ?
serait le meilleur complice pour un braquage ?
craquerait en premier pendant l’interrogatoire ?
parlerait à une plante verte ?
répondrait à un message trois semaines plus tard ?
deviendrait président par accident ?
mangerait la dernière part sans demander ?
dépenserait tout le jour de la paie ?
s’endormirait en plein film ?
gagnerait un concours de mauvaise foi ?
partirait vivre à l’autre bout du monde demain ?
connaît les paroles de toutes les chansons ?
se ferait mordre en premier par un zombie ?
rirait au pire moment ?
écrirait le message à la mauvaise personne ?
garderait un ticket de caisse de 2014 ?
deviendrait ami avec un inconnu dans le train ?
relancerait la soirée à trois heures du matin ?
partirait de la soirée sans dire au revoir ?
croirait à la blague la plus grosse ?
inventerait une excuse incroyable ?
gagnerait à cache-cache aujourd’hui encore ?
mettrait le feu en faisant cuire des pâtes ?
passerait un mois sans téléphone ?
serait insupportable avec un million en poche ?
donnerait sa chemise à un ami ?
appellerait pour raconter un rêve ?
se vexerait en perdant à ce jeu ?
a le rire le plus reconnaissable ?
donne les meilleurs conseils ?
ne suit jamais ses propres conseils ?
serait le méchant dans un film ?
mourrait en premier dans un film d’horreur ?
ferait le tour du monde à vélo ?
se réconcilierait en premier après une dispute ?
achèterait un objet inutile à minuit ?
tient le moins bien debout sur des patins ?
raconte toujours la même histoire ?
aurait le plus de choses à cacher ?
lirait les conditions générales jusqu’au bout ?
pourrait animer une émission de télé ?
négocierait le prix d’une baguette ?
se lèverait à cinq heures pour voir le soleil ?
imite le mieux les autres ?
garderait son calme dans un ascenseur en panne ?
casserait un verre ce soir ?
survivrait à une semaine sans café ni sucre ?
tomberait dans le piège d’un faux héritage ?
ferait le meilleur loup-garou ?`;
