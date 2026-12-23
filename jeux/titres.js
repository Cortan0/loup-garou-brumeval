/* Titres du blind test. « Titre|Artiste » ; un troisième champ remplace le titre dans la recherche (obligatoire au cinéma, où la réponse est le film).
   Seuls ces textes sont dans l'appli : les extraits de 30 secondes viennent de Deezer au moment de jouer. */
const TITRES={
variete:{n:'Chanson française',l:`La Bohème|Charles Aznavour
Emmenez-moi|Charles Aznavour
Ne me quitte pas|Jacques Brel
Amsterdam|Jacques Brel
Non, je ne regrette rien|Édith Piaf
La Vie en rose|Édith Piaf
Les Champs-Élysées|Joe Dassin
L'Été indien|Joe Dassin
Comme d'habitude|Claude François
Alexandrie Alexandra|Claude François
Je l'aime à mourir|Francis Cabrel
L'encre de tes yeux|Francis Cabrel
Je te promets|Johnny Hallyday
Allumer le feu|Johnny Hallyday
Il jouait du piano debout|France Gall
Résiste|France Gall
Le Paradis blanc|Michel Berger
Quand la musique est bonne|Jean-Jacques Goldman
Je te donne|Jean-Jacques Goldman
Mistral gagnant|Renaud
Paroles, paroles|Dalida
Laissez-moi danser|Dalida
Le Sud|Nino Ferrer
Foule sentimentale|Alain Souchon
La Ballade des gens heureux|Gérard Lenorman
Pour que tu m'aimes encore|Céline Dion
Dès que le vent soufflera|Renaud
Là-bas|Jean-Jacques Goldman
Le chanteur|Daniel Balavoine
Il est cinq heures, Paris s'éveille|Jacques Dutronc`},
annees80:{n:'Années 80',l:`Take On Me|a-ha
Billie Jean|Michael Jackson
Beat It|Michael Jackson
Like a Prayer|Madonna
Girls Just Want to Have Fun|Cyndi Lauper
Wake Me Up Before You Go-Go|Wham!
Sweet Dreams|Eurythmics
Africa|Toto
Every Breath You Take|The Police
The Final Countdown|Europe
Never Gonna Give You Up|Rick Astley
I Wanna Dance with Somebody|Whitney Houston
Don't You Forget About Me|Simple Minds
Livin' on a Prayer|Bon Jovi
Tainted Love|Soft Cell
Enola Gay|Orchestral Manoeuvres in the Dark
Voyage Voyage|Desireless
Les Démons de minuit|Images
Partenaire particulier|Partenaire Particulier
Nuit de folie|Début de Soirée
L'Aventurier|Indochine
Marcia Baïla|Les Rita Mitsouko
Joe le taxi|Vanessa Paradis
Big in Japan|Alphaville
Just Can't Get Enough|Depeche Mode`},
annees90:{n:'Années 90 et 2000',l:`Wannabe|Spice Girls
Barbie Girl|Aqua
What Is Love|Haddaway
Freed from Desire|Gala
Wonderwall|Oasis
Zombie|The Cranberries
...Baby One More Time|Britney Spears
Toxic|Britney Spears
I Want It That Way|Backstreet Boys
Believe|Cher
One More Time|Daft Punk
Around the World|Daft Punk
Music Sounds Better with You|Stardust
Crazy in Love|Beyoncé
Umbrella|Rihanna
Hips Don't Lie|Shakira
Hey Ya!|OutKast
Can't Get You Out of My Head|Kylie Minogue
Lose Yourself|Eminem
Bitter Sweet Symphony|The Verve
Poker Face|Lady Gaga
I Gotta Feeling|The Black Eyed Peas
Viva la Vida|Coldplay
Femme like U|K.Maro
Moi... Lolita|Alizée
L'Envie d'aimer|Daniel Lévi
Désenchantée|Mylène Farmer
Con te partirò|Andrea Bocelli
Alors on danse|Stromae`},
recent:{n:'De 2010 à aujourd’hui',l:`Blinding Lights|The Weeknd
Shape of You|Ed Sheeran
Uptown Funk|Mark Ronson
Get Lucky|Daft Punk
Rolling in the Deep|Adele
Someone Like You|Adele
Bad Guy|Billie Eilish
Royals|Lorde
Shake It Off|Taylor Swift
Levitating|Dua Lipa
Don't Start Now|Dua Lipa
Happy|Pharrell Williams
Watermelon Sugar|Harry Styles
As It Was|Harry Styles
Flowers|Miley Cyrus
Dance Monkey|Tones and I
Titanium|David Guetta
Wake Me Up|Avicii
Despacito|Luis Fonsi
Papaoutai|Stromae
Formidable|Stromae
Balance ton quoi|Angèle
Tout oublier|Angèle
Djadja|Aya Nakamura
Je veux|Zaz
Andalouse|Kendji Girac
Dernière danse|Indila
Christine|Christine and the Queens
Espresso|Sabrina Carpenter
On ira|Zaz
La Grenade|Clara Luciani`},
rap:{n:'Rap français',l:`Demain, c'est loin|IAM
Je danse le mia|IAM
Petit frère|IAM
Ma Benz|Suprême NTM
Laisse pas traîner ton fils|Suprême NTM
Caroline|MC Solaar
Bouge de là|MC Solaar
Tonton du bled|113
Au summum|113
Confessions nocturnes|Diam's
La Boulette|Diam's
Jeune demoiselle|Diam's
Désolé|Sexion d'Assaut
Avant qu'elle parte|Sexion d'Assaut
Bella|Gims
Sapés comme jamais|Gims
Au DD|PNL
Basique|Orelsan
La Terre est ronde|Orelsan
La quête|Orelsan
Macarena|Damso
Réseaux|Niska
Bande organisée|13 Organisé
Tchikita|Jul
Ramenez la coupe à la maison|Vegedream
Dommage|Bigflo & Oli
Ma direction|Sexion d'Assaut
Suicide social|Orelsan
Nés sous la même étoile|IAM
Cosmo|Soprano`},
rock:{n:'Rock',l:`Bohemian Rhapsody|Queen
We Will Rock You|Queen
Don't Stop Me Now|Queen
Smells Like Teen Spirit|Nirvana
Come as You Are|Nirvana
Back in Black|AC/DC
Highway to Hell|AC/DC
Thunderstruck|AC/DC
Hotel California|Eagles
Seven Nation Army|The White Stripes
Smoke on the Water|Deep Purple
Sweet Child o' Mine|Guns N' Roses
Another Brick in the Wall|Pink Floyd|Another Brick in the Wall, Pt. 2
Come Together|The Beatles
Here Comes the Sun|The Beatles
Paint It, Black|The Rolling Stones
Satisfaction|The Rolling Stones
Californication|Red Hot Chili Peppers
Under the Bridge|Red Hot Chili Peppers
Nothing Else Matters|Metallica
Enter Sandman|Metallica
Creep|Radiohead
In the End|Linkin Park
Boulevard of Broken Dreams|Green Day
Basket Case|Green Day
Un autre monde|Téléphone
Cendrillon|Téléphone
Le vent nous portera|Noir Désir
Antisocial|Trust
Eye of the Tiger|Survivor`},
films:{n:'Films et dessins animés',film:true,l:`Star Wars|John Williams|Star Wars
Harry Potter|John Williams|Hedwig's Theme
Jurassic Park|John Williams|Theme from Jurassic Park
Indiana Jones|John Williams|Raiders March
Les Dents de la mer|John Williams|Jaws Main Title
Pirates des Caraïbes|Klaus Badelt|He's a Pirate
Le Seigneur des anneaux|Howard Shore|Concerning Hobbits
Titanic|Céline Dion|My Heart Will Go On
Rocky|Bill Conti|Gonna Fly Now
S.O.S. Fantômes|Ray Parker Jr.|Ghostbusters
Grease|John Travolta|You're the One That I Want
Dirty Dancing|Bill Medley|The Time of My Life
Pulp Fiction|Dick Dale|Misirlou
La La Land|Ryan Gosling|City of Stars
Interstellar|Hans Zimmer|Cornfield Chase
Gladiator|Hans Zimmer|Now We Are Free
Inception|Hans Zimmer|Time
Le Bon, la Brute et le Truand|Ennio Morricone|The Good, the Bad and the Ugly
Amélie Poulain|Yann Tiersen|Comptine d'un autre été
Intouchables|Ludovico Einaudi|Una mattina
Les Choristes|Bruno Coulais|Vois sur ton chemin
Retour vers le futur|Huey Lewis|The Power of Love
Top Gun|Kenny Loggins|Danger Zone
Bodyguard|Whitney Houston|I Will Always Love You
Flashdance|Irene Cara|What a Feeling
Shrek|Smash Mouth|All Star
8 Mile|Eminem|Lose Yourself
Le Grand Bleu|Éric Serra|The Big Blue Overture
La Reine des neiges|Idina Menzel|Let It Go
Toy Story|Randy Newman|You've Got a Friend in Me`}};
