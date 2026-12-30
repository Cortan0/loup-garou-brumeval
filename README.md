# La grande soirée

Des jeux entre amis (et en solo) dans le navigateur, chacun sur son écran. Aucun compte, aucune installation.

Une personne ouvre un **salon** et donne le code à 4 lettres (ou le lien). Tout le monde reste dans le salon et enchaîne les jeux, les scores s'additionnent sur la soirée.

| Jeu | Joueurs | Où |
| --- | --- | --- |
| Loup-garou, « La nuit de Brumeval » | 4 et plus | `jeux/brumeval.js` (règles, robots) et `jeux/brumeval-vues.js` (écrans) ; `un-ecran.html` est l'ancienne version autour d'un seul écran |
| Le méga quiz, plusieurs manches et une finale | 2 et plus | `jeux/mega.js`, qui réutilise le grand quiz et le blind test |
| Faites vos stands, jeu de plateau en 3D | 2 à 8, ou seul contre des robots | `jeux/foire.js` (règles, robots), `jeux/foire-3d.js` (plateau) et `jeux/foire-vues.js` (écrans), style dans `foire.css` |
| Haut en couleur, jeu de plateau à questions en 3D | 1 et plus | `jeux/couleur.js` (règles, robots, écrans) et `jeux/couleur-3d.js` (le quartier) ; questions du grand quiz et du méga quiz |
| Le grand quiz | 1 et plus | `jeux/quiz.js`, questions et explications dans `jeux/quiz-questions.js` |
| Blind test | 1 et plus | `jeux/blind-test.js`, titres dans `jeux/titres.js` |
| Les murs ont des yeux (tableaux, sculptures, visages) | 1 et plus | `jeux/musee.js`, œuvres dans `jeux/oeuvres.js` et `oeuvres/` |
| Bons baisers d'où ? (monuments et carte du monde) | 1 et plus | `jeux/musee.js`, lieux dans `jeux/oeuvres.js`, carte dans `jeux/carte-monde.js` |
| Croquis | 2 et plus | `jeux/croquis.js`, mots dans `jeux/mots-jeux.js` |
| L'intrus | 3 et plus | `jeux/bluff.js`, mots dans `jeux/mots-jeux.js` |
| Le dico des menteurs | 3 et plus | `jeux/bluff.js`, définitions dans `jeux/mots-jeux.js` |
| Tu me connais ? | 2 et plus | `jeux/complicite.js`, questions dans `jeux/questions.js` |
| Qui de nous ? | 3 et plus | `jeux/complicite.js`, questions dans `jeux/questions.js` |
| À mots couverts (deux équipes, un indice pour plusieurs mots) | 4 et plus | `jeux/couverts.js`, mots dans `jeux/mots-couverts.js` |
| Petit bac | 2 et plus | `jeux/ambiance.js`, contenu dans `jeux/mots-ambiance.js` |
| Qui a écrit ça ? | 3 et plus | `jeux/ambiance.js`, contenu dans `jeux/mots-ambiance.js` |
| Télépathie | 2 et plus | `jeux/ambiance.js`, contenu dans `jeux/mots-ambiance.js` |
| Entre les deux | 2 et plus | `jeux/ambiance.js`, contenu dans `jeux/mots-ambiance.js` |
| Tête d'affiche | 2 et plus, robots compris | `jeux/tete-affiche.js` |
| Le fin mot de l’affaire (une enquête à résoudre ensemble) | 1 et plus | `jeux/enquete.js` (règles, écrans) et `jeux/affaires.js` (lieux, suspects, fabrique d’affaires) |
| Cap ou pas cap (défis dans la pièce) | 3 et plus | `jeux/ambiance.js`, contenu dans `jeux/mots-ambiance.js` |
| Mimes (dans la pièce) | 3 et plus | `jeux/ambiance.js`, contenu dans `jeux/mots-ambiance.js` |
| Le mot interdit (à voix haute) | 3 et plus | `jeux/ambiance.js`, contenu dans `jeux/mots-ambiance.js` |
| Pince-sans-rire (qui rit, tombe) | 2 et plus | `jeux/rire.js`, contenu dans `jeux/mots-rire.js` |
| Tout, un mot, rien (deux équipes) | 4 et plus | `jeux/trois.js`, cartes dans `jeux/mots-trois.js` |
| Une case en moins (phrases à trous) | 3 et plus, robots admis | `jeux/trous.js`, phrases et cartes dans `jeux/mots-trous.js` |
| Échecs, dames, reversi, quatre à la suite, le moulin, la bataille navale | 2 (les autres attendent leur tour), ou seul contre l'ordinateur | `jeux/classiques-regles.js` (règles, ordinateur), `jeux/classiques.js` (partie, pendule, tournoi), `jeux/classiques-dessins.js` (plateaux, pièces) et `jeux/classiques-vues.js` (écrans), style dans `classiques.css` |
| Le mot du soir | seul | `jeux/mot.js`, mots dans `jeux/mots.js` |
| La frise | seul | `jeux/frise.js`, dates dans `jeux/quiz-questions.js` |

## Organisation

- `index.html` + `accueil.js` : l'accueil et le rendu. `salon.js` : le salon, tenu par l'hôte. `commun.js` : profil, portraits, musique et connexion.
- Style « affiche imprimée » : encres plates, grain (`grain.png`), disques superposés. Les couleurs de chaque jeu sont dans `jeux.css` sous `[data-monde]`, les animations à la fin du même fichier et dans `mouvement()` (`accueil.js`).
- `tetes.js` et `tetes.css` : les personnages de profil et l'atelier qui les compose. Un personnage est une liste de nombres (`av.n`), dans l'ordre de `PIECES` : ajouter une pièce ou un choix **toujours à la fin** de sa liste, sinon les personnages déjà créés changent. Les têtes d'avant l'atelier sont traduites par `ANCIENNES`.
- Style : `jeux.css` pour l'accueil et les jeux, `brumeval.css` pour le loup-garou. `affiches.js` dessine les affiches, `sons.js` joue les bruitages et les voix.
- Midi et Minuit, les deux présentateurs : dessin et réactions dans `presentateurs.js`, textes dans `repliques.js`. Leurs têtes servent de chrono pendant les jeux.
- `voix/` : une piste par réplique et par question, faite par `outils/voix.py`. **Après avoir changé une réplique ou une question du quiz, relancer ce script**, sinon le texte s'affiche mais reste muet.
- Loup-garou : `LG` (`jeux/brumeval.js`) tient la partie. `LG.voir` décide de ce que chaque joueur reçoit : **un secret ne doit jamais partir vers un écran qui ne doit pas le voir**. Les cartes conseillées par nombre de joueurs sont dans `PAR_NOMBRE`. Après un changement de règle ou de carte, `node outils/equilibre.mjs` joue des centaines de parties entre robots et donne les victoires de chaque camp.
- `brumeval/` : le village, les cartes et les petits films, calculés en 3D par `outils/brumeval3d.py` (Blender). Les joueurs restent des personnages en papier découpé, posés sur la place.
- `outils/fins3d.py` tourne les deux cinématiques de fin (`brumeval/fin-loups`, `brumeval/fin-village`) dans ce village. `CINE`, dans `jeux/brumeval-vues.js`, les joue avant l’écran de fin ; `BANDE` cale leurs sons.
- **Faites vos stands** : le plateau est un huit, décrit une fois pour toutes par `FOIRE.CASES`. Les prix et les loyers se règlent en tête de `jeux/foire.js`, puis `node outils/equilibre-foire.mjs` joue des centaines de parties entre robots et montre les écarts. Le jeu doit garder un nom, un plateau, des cases, des textes et des dessins à lui : ne rien reprendre d’un jeu du commerce.
- Les stands sont modelés dans `STAND` (`jeux/foire-3d.js`) avec des formes simples, fondues en un seul maillage coloré. La base 3D commune aux jeux de plateau est `plateau3d.js` (mode d’emploi en tête du fichier) ; sans WebGL, ou avec `?plat` dans l’adresse, la foire se joue sur un plateau à plat.
- **Les grands classiques** : `REGLES` contient, pour chaque jeu, les coups permis, la fin de partie et la note d'une position ; l'ordinateur (`REGLES.penser`, trois niveaux) tourne dans un Worker. L'hôte refuse tout coup qui n'est pas dans `coups()`. `CLASSIQUE(cle, …)` ajoute un jeu à deux sans réécrire la partie commune (pendule, nulle, abandon, forfait après une minute d'absence, le gagnant reste). Après un changement de règle ou de note, `node outils/equilibre-classiques.mjs` fait jouer les niveaux entre eux. Dames : règles françaises, cent cases, prise majoritaire. Aucun nom de marque (Othello, Puissance 4 et Touché-coulé sont évités), dessins originaux.
- `loup-garou.html` ne fait que renvoyer vers le salon, pour les anciens liens.
- Loup-garou : le Conteur, la Veilleuse et les loups racontent la partie. Leurs phrases sont dans `conteur.js` (même règle : relancer `outils/voix.py` après un changement), les sons du village dans `sons/brumeval/`, montés par `outils/bruits-brumeval.py`.
- Croquis : la feuille fait toujours 800 unités de large. Sa hauteur suit l'écran du téléphone qui dessine, tant qu'elle est blanche, et les autres écrans prennent le même format.
- `sons/` : de vrais instruments et un vrai public (CC0), montés par `outils/bruitages.py`. Sources dans `sons/CREDITS.txt` et `voix/CREDITS.txt`.
- **Mode télé** : `tv.html` ouvre le salon, affiche les jeux et un QR code. La télé tient la partie sans y jouer, le premier téléphone connecté commande, et passe la main s'il s'en va. Les écrans de la télé et de la manette sont dans `tele.js`, le style de la manette dans `jeux.css` (`[data-tele=manette]`), celui de la télé dans `tele/source.css`.
- `tele/tele.js` et `tele/tele.css` sont **fabriqués** par `outils/tele.mjs`, pour des navigateurs de télé de 2017 et plus. **À refaire après tout changement d'un script ou d'un style**, sinon la télé et les téléphones n'ont plus la même version.
- Connexion : relais MQTT public d'abord, puis connexion directe (PeerJS).
- Chiffrement (`CHIF` dans `commun.js`) : tout ce que s'envoient l'hôte et les joueurs est chiffré de bout en bout, et le code n'apparaît pas sur le relais. Il faut donc une page en https (ou localhost). Une personne qui connaît le code peut toujours rejoindre, elle apparaît alors dans la liste des joueurs.
- **Parties publiques** (`public.js`, mode d’emploi en tête du fichier) : jouer avec des inconnus. Les parties ouvertes s’annoncent sur les relais publics (code, jeu, nombre de joueurs, rien d’autre). Leur code fait 6 caractères, celui d’un salon privé 4, et c’est lui qui met en place les protections : pseudo tiré au sort, ni photo, ni surnom, ni prénom, pas de connexion directe (elle montrerait l’adresse internet), et relecture de tout ce que l’hôte envoie. Un salon privé n’est jamais annoncé.
- Pour proposer un jeu aux inconnus : `inconnus:true` dans `JEUX`, **seulement si les joueurs ne peuvent s’y envoyer ni texte, ni dessin, ni voix**. `inconnusMax` limite le nombre de joueurs, `optsInconnus` impose des options.
- Limites des parties publiques : pas de serveur, donc ni modération, ni signalement, ni classement. Une exclusion ne vaut que pour la partie, et quelqu’un qui modifierait l’appli pourrait tenir une partie avec de fausses questions. Les deux relais sont des serveurs d’essai gratuits, sans garantie : à remplacer avant de monétiser.
- Tout ce qui arrive du réseau passe par `propre()` (`commun.js`), qui retire de quoi fabriquer du HTML. Ne pas envoyer de HTML entre joueurs.
- **Pas de répétitions** : `VUS` (`salon.js`) retient sur chaque appareil, joueur ou hôte, ce qu'il a déjà vu passer. `VUS.trier` sert d'abord ce qui n'a jamais été vu, puis le plus ancien. Un jeu qui tire un contenu déclare `vu(g)`, la liste `[clé, texte…]` de ce qui est à l'écran.
- **Ajouter des questions ou des mots** : une ligne de plus dans le bon fichier, au format indiqué en tête. Les questions à quatre réponses sont rangées par thème (`QZ_THEMES`), et une partie pioche dans le plus de thèmes possible. Dans `jeux/mots.js`, ajouter les nouveaux mots à la fin, sinon le mot du jour change pour tout le monde.
- **Ajouter un jeu à plusieurs** : l'inscrire dans `JEUX` (voir le haut de `salon.js`), avec son affiche dans `affiches.js`, ses couleurs dans `jeux.css` et sa place dans `ORDRE` (`salon.js`) et `vAccueil` (`accueil.js`).
- Un jeu qui s'arrête faute de joueurs déclare `seuil:true` : entre deux tours, il attend alors une minute ceux qui ont décroché. Un jeu qui attend une réponse du réseau déclare `reprise(h)`, appelée quand la partie est relue (page rechargée, joueur revenu avec un autre appareil).
- **Jeux en équipes** : `equipes.js` tient les Soleils et les Lunes, voir le haut du fichier. `EQ.fin` donne `gagne` et `titre`, que l'écran de fin, la manette et les présentateurs utilisent.
- **À mots couverts** : la clé (`g.K`) ne part que vers les écrans des souffleurs, jamais vers la télé ni les équipiers. Le nom, les règles et les mots sont à nous : ne rien recopier d'un jeu du commerce.
- **Chrono** : `plateau()` affiche le temps restant en chiffres dès que la phase a une durée (`phase(nom, ms)`), sauf pendant l'annonce et le résultat. Rien à ajouter dans un nouveau jeu.
- Un jeu peut décrire lui-même son écran de manette, son commentaire et ce que lisent les présentateurs : voir le haut de `jeux/ambiance.js`.
- **Le méga quiz** enchaîne des manches. Pour le grand quiz et le blind test, il laisse la main au vrai jeu : `vue()` envoie alors le nom de ce jeu aux écrans, avec `v.mega` pour le numéro de la manche, et `finJeu()` revient au méga quiz. Pour ajouter une manche : la décrire dans `MANCHES`, la placer dans `start()`, et écrire ses points dans `corrige()`.
- **La tour**, le décor du méga quiz : les salles et les portes de `mega/` sont des images et de courts films fabriqués avec Blender par `outils/mega3d.py`. `TOUR`, à la fin de `jeux/mega.js`, les pose sous l'écran de jeu et choisit la musique de chaque salle (`musique/mega/`). Une nouvelle manche demande donc aussi une salle.
- **Le niveau** (Nul, Lambda, Génie) est voté au début. `jeux/mega-questions.js` contient trente thèmes de plus, rangés par niveau, et `QZ_RANG`, qui classe les questions du grand quiz par numéro de ligne : une nouvelle question s'ajoute à la fin de son thème.
- **Plateaux en 3D** : `plateau3d.js` (`P3D`) est la base commune des jeux de plateau : caméra, lumière du jour et de la nuit, pions, dés, clic sur une case. Son mode d'emploi est en haut du fichier. `lib/three.js` est three.js (licence MIT), réduit à ce qui sert et traduit pour les vieilles télés par `outils/lib3d.mjs` ; il ne se charge qu'à l'ouverture d'un jeu de plateau. Si l'appareil ne sait pas faire de 3D, le jeu montre un plan à plat : l'essayer avec `?plat`.
- **Haut en couleur** : `FAMILLES` range tous les thèmes de questions en six encres (un nouveau thème doit y être ajouté), `PLAN` est le plateau. Après un changement de règle, `node outils/couleur.mjs` joue des centaines de parties entre robots et donne leur durée.
- **Le fin mot de l’affaire** : aucune enquête n’est écrite d’avance. `AFFAIRE.creer()` tire une soirée, puis garde des indices qui ne laissent qu’une solution (qui, quand, où). Après un changement de phrase ou de règle, `node outils/affaires.mjs` relit les indices tels qu’ils s’affichent et recherche les solutions avec un second calcul : une phrase nouvelle doit y être ajoutée dans `comprendre()`. Un indice ne part que vers la personne qui le tient, tant qu’il n’est pas épinglé ; la solution ne part vers personne avant la révélation. Les noms, les lieux et les textes sont à nous : ne rien reprendre d’un jeu du commerce.
- Les défis de « Cap ou pas cap » doivent rester faisables dans un salon : sans danger, sans alcool, sans contact imposé.
- **Tête d'affiche** : `TETE.mur()` tire 24 têtes avec les pièces de `tetes.js`, équilibrées pour que chaque question coupe le mur et que deux têtes diffèrent toujours. Pour ajouter une question : une ligne dans `TETE.Q`, avec un trait visible en tout petit. Ni la couleur de peau ni le genre ne sont des questions. La tête d'un joueur ne part que vers son écran.
- **Les équipes** : `equipes.js`, la base commune des jeux en deux camps (Soleils et Lunes). Mode d'emploi en haut du fichier.
- **Pince-sans-rire** : cinq numéros, choisis dans `start()`. Les blagues du spectacle de Midi et Minuit (`Q_SPECTACLE`) sont enregistrées : relancer `outils/voix.py` après un changement. Une carte ne part que vers l'écran de la personne qui la lit. Le contenu reste écrit pour nous : ne rien recopier d'un jeu du commerce, ni son nom.
- **Une case en moins** : une carte est un groupe nominal avec son article, et une phrase doit accepter le masculin, le féminin et le pluriel. `TROU.coller` contracte « de », « à », « que », « sans » et « en » juste avant un trou. Tout est écrit pour nous : ne rien recopier d’un jeu du commerce. Les listes `_A` ne servent que dans le mode « Entre adultes ».
- **Les jeux de culture en images** : les deux jeux partagent `MUSEE` (`jeux/musee.js`). Une épreuve est une entrée de `T` : les œuvres qui conviennent (`ok`) et la question (`fait`). L'hôte n'envoie que des numéros d'œuvre, jamais une adresse d'image.
- **Thèmes en attente** : `outils/oeuvres.py` laisse de côté les visages (moins de 24 images) et les monuments (moins de 40), pour ne pas se répéter. Tant qu'il n'y a pas de monument, « Bons baisers d'où ? » n'apparaît nulle part dans l'appli ; il revient tout seul dès que les images sont là.
- **Ajouter une œuvre, un visage ou un monument** : une ligne dans `outils/oeuvres-liste.txt` (avec son explication), le fichier retenu et sa licence dans `outils/oeuvres-sources.json`, l'image dans un dossier à part, puis `python3 outils/oeuvres.py <dossier>`. Le script refuse tout ce qui n'est pas du domaine public, CC0 ou CC BY. Une photo de sculpture ou de monument a ses propres droits, en plus de ceux de l'œuvre : l'artiste ou l'architecte doit être mort depuis plus de 70 ans. L'option `i` signale une œuvre d'un musée public italien, dont l'usage commercial peut demander une autorisation en Italie.
- **Fluidité** : trois règles. 1) Une animation permanente ne touche qu'à `transform` ou `opacity` (l'appareil la joue seul) ; une seule qui anime `translate:`, un pointillé, une couleur ou une taille oblige à recalculer tout l'écran 60 fois par seconde, et avec elle toutes les autres. Sur un élément SVG qui a déjà un attribut `transform`, mettre l'animation sur un `<g>` à l'intérieur. 2) Pour mettre à jour un morceau d'écran, `RACCORD(z, html)` ou `RACCORD.tout(z, html)` (`commun.js`) au lieu de `innerHTML` et `outerHTML` : ce qui n'a pas changé reste en place. `render()` s'en sert tant qu'on ne change pas d'écran. 3) Dans un plateau 3D, appeler `M.fondre()` à la fin de `construire`.
- `polices/` : les deux polices, servies par le site.
- À chaque mise en ligne, augmenter le numéro `?v=` partout (`grep -rn "v=48" --include=*.js --include=*.html .` montre où il est écrit). **Obligatoire dès qu'un fichier change** : `sw.js` sert les fichiers numérotés depuis la copie gardée sur l'appareil, sans interroger le réseau. Un nouveau fichier du jeu se demande donc avec `?v=` et s'ajoute à la liste de `sw.js`.

## Blind test

L'appli ne contient que des titres. Les extraits de 30 secondes viennent de l'API publique de Deezer au moment de jouer, pour un usage non commercial. Dans `jeux/titres.js`, un thème dont la réponse est une œuvre (film, série, dessin animé, animé, jeu vidéo) porte `film:[nom, question posée]`. L'hôte garde en mémoire les morceaux déjà entendus (`bt-vus`) pour servir d'abord les nouveaux.

Avant d'ajouter un titre, vérifier que la recherche Deezer renvoie la bonne version.

## Tester

Servir le dossier (`python3 -m http.server`) et ouvrir `?local` dans plusieurs onglets : ils jouent ensemble sans réseau.
