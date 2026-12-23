# Les veillées de Brumeval

Des jeux entre amis (et en solo) dans le navigateur, chacun sur son écran. Aucun compte, aucune installation.

Une personne ouvre un **salon** et donne le code à 4 lettres (ou le lien). Tout le monde reste dans le salon et enchaîne les jeux, les scores s'additionnent sur la soirée.

| Jeu | Joueurs | Où |
| --- | --- | --- |
| Loup-garou, « La nuit de Brumeval » | 4 et plus | `loup-garou.html` (et `un-ecran.html` autour d'un seul écran) |
| Blind test | 1 et plus | `jeux/blind-test.js`, titres dans `jeux/titres.js` |
| Tu me connais ? | 2 et plus | `jeux/complicite.js`, questions dans `jeux/questions.js` |
| Qui de nous ? | 3 et plus | `jeux/complicite.js`, questions dans `jeux/questions.js` |
| Le mot du soir | seul | `jeux/mot.js`, mots dans `jeux/mots.js` |

## Organisation

- `index.html` + `accueil.js` : l'accueil et le rendu. `salon.js` : le salon, tenu par l'hôte. `commun.js` / `commun.css` : profil, portraits, musique, connexion et décor, partagés avec le loup-garou.
- Connexion : relais MQTT public d'abord, puis connexion directe (PeerJS).
- **Ajouter un jeu à plusieurs** : l'inscrire dans `JEUX` (voir le haut de `salon.js`), avec son emblème dans `accueil.js`.
- À chaque mise en ligne, augmenter le numéro `?v=` dans les pages et dans `sw.js`.

## Blind test

L'appli ne contient que des titres. Les extraits de 30 secondes viennent de l'API publique de Deezer au moment de jouer, pour un usage non commercial.

## Tester

Servir le dossier (`python3 -m http.server`) et ouvrir `?local` dans plusieurs onglets : ils jouent ensemble sans réseau.
