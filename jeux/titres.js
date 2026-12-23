/* Titres du blind test. « Titre|Artiste » ; un troisième champ remplace le titre dans la recherche (obligatoire quand la réponse est une œuvre : film, dessin animé, animé ; « film » donne alors son nom et la question posée).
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
Il est cinq heures, Paris s'éveille|Jacques Dutronc
Hier encore|Charles Aznavour
Milord|Édith Piaf
Et si tu n'existais pas|Joe Dassin
Magnolias for Ever|Claude François
Petite Marie|Francis Cabrel
La Corrida|Francis Cabrel
Que je t'aime|Johnny Hallyday
Gabrielle|Johnny Hallyday
Ella, elle l'a|France Gall
Poupée de cire, poupée de son|France Gall
La Groupie du pianiste|Michel Berger
Envole-moi|Jean-Jacques Goldman
Il suffira d'un signe|Jean-Jacques Goldman
Il venait d'avoir 18 ans|Dalida
Tous les garçons et les filles|Françoise Hardy
Le Poinçonneur des Lilas|Serge Gainsbourg
La Javanaise|Serge Gainsbourg
Les Copains d'abord|Georges Brassens
Les Lacs du Connemara|Michel Sardou
La Maladie d'amour|Michel Sardou
En chantant|Michel Sardou
Vivre pour le meilleur|Johnny Hallyday
Une belle histoire|Michel Fugain
Les Mots bleus|Christophe
Aline|Christophe
Belle-Île-en-Mer|Laurent Voulzy
Allô maman bobo|Alain Souchon
S'il suffisait d'aimer|Céline Dion
Si maman si|France Gall
Le Lac majeur|Mort Shuman
Capri c'est fini|Hervé Vilard
Pour un flirt|Michel Delpech
Dis, quand reviendras-tu ?|Barbara
L'Aigle noir|Barbara
Siffler sur la colline|Joe Dassin
Quand on n'a que l'amour|Jacques Brel
Ces gens-là|Jacques Brel
La Foule|Édith Piaf
Les Cornichons|Nino Ferrer
Et moi, et moi, et moi|Jacques Dutronc
Le Chanteur|Daniel Balavoine
L'Aziza|Daniel Balavoine
Tous les cris les S.O.S.|Daniel Balavoine
Quelque chose de Tennessee|Johnny Hallyday
Le Pénitencier|Johnny Hallyday
Laisse tomber les filles|France Gall
Le Jazz et la Java|Claude Nougaro
Toulouse|Claude Nougaro
Le temps de l'amour|Françoise Hardy
Comment te dire adieu|Françoise Hardy
Gigi l'amoroso|Dalida
Les Divas du dancing|Philippe Cataldo
Mon fils ma bataille|Daniel Balavoine
Couleur café|Serge Gainsbourg
Le Téléphone pleure|Claude François
Cette année-là|Claude François
J'ai encore rêvé d'elle|Il était une fois
Mon vieux|Daniel Guichard
Chanson sur ma drôle de vie|Véronique Sanson
Amoureuse|Véronique Sanson
Chanson populaire|Claude François`},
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
Just Can't Get Enough|Depeche Mode
Smalltown Boy|Bronski Beat
Forever Young|Alphaville
Blue Monday|New Order
Maniac|Michael Sembello
Material Girl|Madonna
Thriller|Michael Jackson
Purple Rain|Prince
Kiss|Prince
Let's Dance|David Bowie
Careless Whisper|George Michael
Relax|Frankie Goes to Hollywood
You Spin Me Round|Dead or Alive
Enjoy the Silence|Depeche Mode
Such a Shame|Talk Talk
Shout|Tears for Fears
Everybody Wants to Rule the World|Tears for Fears
Video Killed the Radio Star|The Buggles
Ça plane pour moi|Plastic Bertrand
Femme libérée|Cookie Dingler
Macumba|Jean-Pierre Mader
Toute première fois|Jeanne Mas
En rouge et noir|Jeanne Mas
Ouragan|Stéphanie
Mise au point|Jakie Quartz
Libertine|Mylène Farmer
Embrasse-moi idiot|Bill Baxter
Etienne|Guesch Patti
Kolé séré|Jocelyne Béroard
3e sexe|Indochine
Il tape sur des bambous|Philippe Lavil`},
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
Alors on danse|Stromae
Gangsta's Paradise|Coolio
Rhythm Is a Dancer|Snap!
No Limit|2 Unlimited
Blue (Da Ba Dee)|Eiffel 65
Torn|Natalie Imbruglia
My Heart Will Go On|Céline Dion
Smooth|Santana
Livin' la Vida Loca|Ricky Martin
La Tribu de Dana|Manau
Sensualité|Axelle Red
Lemon Tree|Fool's Garden
Ironic|Alanis Morissette
Losing My Religion|R.E.M.
Lady (Hear Me Tonight)|Modjo
Murder on the Dancefloor|Sophie Ellis-Bextor
Complicated|Avril Lavigne
Family Affair|Mary J. Blige
Clocks|Coldplay
Mr. Brightside|The Killers
Feel Good Inc.|Gorillaz
Hung Up|Madonna
SexyBack|Justin Timberlake
Rehab|Amy Winehouse
Back to Black|Amy Winehouse
Dieu m'a donné la foi|Ophélie Winter
Les Rois du monde|Damien Sargue
J'ai demandé à la lune|Indochine
Parce qu'on vient de loin|Corneille
Dragostea din tei|O-Zone
Mambo No. 5|Lou Bega`},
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
La Grenade|Clara Luciani
Call Me Maybe|Carly Rae Jepsen
Counting Stars|OneRepublic
Radioactive|Imagine Dragons
Believer|Imagine Dragons
Somebody That I Used to Know|Gotye
Party Rock Anthem|LMFAO
Firework|Katy Perry
Roar|Katy Perry
Chandelier|Sia
Cheap Thrills|Sia
Take Me to Church|Hozier
Stay with Me|Sam Smith
Hello|Adele
Sorry|Justin Bieber
Havana|Camila Cabello
bad idea right?|Olivia Rodrigo
good 4 u|Olivia Rodrigo
drivers license|Olivia Rodrigo
Cruel Summer|Taylor Swift
Anti-Hero|Taylor Swift
Birds of a Feather|Billie Eilish
Houdini|Dua Lipa
Beautiful Things|Benson Boone
APT.|ROSÉ
Lean On|Major Lazer
Gangnam Style|PSY
Bruxelles je t'aime|Angèle
Saiyan|Heuss L'enfoiré
Ta fête|Stromae
Santé|Stromae
L'enfer|Stromae
Sur ma route|Black M
Si jamais j'oublie|Zaz
Color Gitano|Kendji Girac
Tourner dans le vide|Indila
Saint-Claude|Christine and the Queens
Respire encore|Clara Luciani
Le Reste|Clara Luciani
Mon amour|Slimane
Évidemment|La Zarra
Pookie|Aya Nakamura
Copines|Aya Nakamura`},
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
Cosmo|Soprano
L'École du micro d'argent|IAM
Mon papa à moi est un gangster|Stomy Bugsy
Seine-Saint-Denis Style|Suprême NTM
That's My People|Suprême NTM
Nouveau Western|MC Solaar
Solaar pleure|MC Solaar
DJ|Diam's
Pour ceux|Mafia K'1 Fry
Le Combat continue|Ideal J
Qu'est-ce qu'on attend|Suprême NTM
Wati by Night|Sexion d'Assaut
Casquette à l'envers|Sexion d'Assaut
J'me tire|Gims
Est-ce que tu m'aimes ?|Gims
Le monde ou rien|PNL
À l'ammoniaque|PNL
Naha|PNL
Tout va bien|Orelsan
L'odeur de l'essence|Orelsan
DKR|Booba
92i Veyron|Booba
Boulbi|Booba
Validée|Booba
On m'appelle l'ovni|Jul
Wesh alors|Jul
Médicament|Niska
Dans ma paranoïa|Jul
Comme d'hab|Bigflo & Oli
Demain|Bigflo & Oli
Alors alors|Bigflo & Oli
Clown|Soprano
Fresh Prince|Soprano
En feu|Soprano
Cœurdonnier|Soprano
Bye bye|Ménélik
Trop beau|Lomepal
La Kiffance|Naps
Popopop|Gambi
Petit génie|Jungeli
Jolie nana|Aya Nakamura`},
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
Eye of the Tiger|Survivor
Another One Bites the Dust|Queen
I Want to Break Free|Queen
Lithium|Nirvana
You Shook Me All Night Long|AC/DC
T.N.T.|AC/DC
Stairway to Heaven|Led Zeppelin
Whole Lotta Love|Led Zeppelin
Wish You Were Here|Pink Floyd
Money|Pink Floyd
November Rain|Guns N' Roses
Let It Be|The Beatles
Hey Jude|The Beatles
Twist and Shout|The Beatles
Angie|The Rolling Stones
Start Me Up|The Rolling Stones
Heroes|David Bowie
London Calling|The Clash
Should I Stay or Should I Go|The Clash
Blitzkrieg Bop|Ramones
Numb|Linkin Park
American Idiot|Green Day
The Pretender|Foo Fighters
Everlong|Foo Fighters
Do I Wanna Know?|Arctic Monkeys
Supermassive Black Hole|Muse
Uprising|Muse
Sultans of Swing|Dire Straits
Money for Nothing|Dire Straits
Jump|Van Halen
Born to Be Wild|Steppenwolf
All the Small Things|blink-182
Killing in the Name|Rage Against the Machine
Take Me Out|Franz Ferdinand
Dream On|Aerosmith
I Was Made for Lovin' You|KISS
Black Betty|Ram Jam
La Bombe humaine|Téléphone
Ça (c'est vraiment toi)|Téléphone
New York avec toi|Téléphone
L'homme pressé|Noir Désir
Tostaky|Noir Désir
Argent trop cher|Téléphone`},
films:{n:'Films',film:['film','De quel film vient cette musique ?'],l:`Star Wars|John Williams|Star Wars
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
8 Mile|Eminem|Lose Yourself
Le Grand Bleu|Éric Serra|The Big Blue Overture
E.T., l'extra-terrestre|John Williams|Flying Theme
La Liste de Schindler|John Williams|Theme from Schindler's List
Superman|John Williams|Theme from Superman
Mission : Impossible|Lalo Schifrin|Mission: Impossible
James Bond|Monty Norman|James Bond Theme
Skyfall|Adele|Skyfall
Forrest Gump|Alan Silvestri|I'm Forrest... Forrest Gump
Avengers|Alan Silvestri|The Avengers
Le Parrain|Nino Rota|The Godfather Waltz
Il était une fois dans l'Ouest|Ennio Morricone|Once Upon a Time in the West
Mission|Ennio Morricone|Gabriel's Oboe
Le Professionnel|Ennio Morricone|Chi Mai
Les Chariots de feu|Vangelis|Chariots of Fire
Saturday Night Fever|Bee Gees|Stayin' Alive
Mamma Mia !|Meryl Streep|Mamma Mia
Pretty Woman|Roy Orbison|Oh, Pretty Woman
Men in Black|Will Smith|Men In Black
Armageddon|Aerosmith|I Don't Want to Miss a Thing
Rocky III|Survivor|Eye of the Tiger
Twilight|Christina Perri|A Thousand Years
Fast and Furious 7|Wiz Khalifa|See You Again
A Star Is Born|Lady Gaga|Shallow
Barbie|Billie Eilish|What Was I Made For?
The Greatest Showman|Hugh Jackman|The Greatest Show
Psychose|Bernard Herrmann|The Murder
Halloween|John Carpenter|Halloween Theme
L'Exorciste|Mike Oldfield|Tubular Bells
La Boum|Richard Sanderson|Reality
Kill Bill|Nancy Sinatra|Bang Bang
Matrix|Rage Against the Machine|Wake Up
Le Cinquième Élément|Éric Serra|The Diva Dance
Le Dernier des Mohicans|Trevor Jones|Main Title
Footloose|Kenny Loggins|Footloose
Fame|Irene Cara|Fame
Les Blues Brothers|The Blues Brothers|Everybody Needs Somebody to Love`},
italie:{n:'Musique italienne',l:`L'italiano|Toto Cutugno
Felicità|Al Bano
Ci sarà|Al Bano
Sarà perché ti amo|Ricchi e Poveri
Mamma Maria|Ricchi e Poveri
Che sarà|Ricchi e Poveri
Ti amo|Umberto Tozzi
Gloria|Umberto Tozzi
Tu|Umberto Tozzi
Volare|Domenico Modugno|Nel blu dipinto di blu
Azzurro|Adriano Celentano
Prisencolinensinainciusol|Adriano Celentano
Con te partirò|Andrea Bocelli
Vivo per lei|Andrea Bocelli
Caruso|Lucio Dalla
Senza una donna|Zucchero
Baila (Sexy Thing)|Zucchero|Baila
Più bella cosa|Eros Ramazzotti
Adesso tu|Eros Ramazzotti
Se bastasse una canzone|Eros Ramazzotti
Cose della vita|Eros Ramazzotti
La solitudine|Laura Pausini
Strani amori|Laura Pausini
Il mondo|Jimmy Fontana
Sapore di sale|Gino Paoli
Tu vuò fà l'americano|Renato Carosone
Via con me|Paolo Conte
Parole parole|Mina
Se telefonando|Mina
Il cielo in una stanza|Mina
Tanti auguri|Raffaella Carrà
A far l'amore comincia tu|Raffaella Carrà
Vamos a la playa|Righeira
L'estate sta finendo|Righeira
Bello e impossibile|Gianna Nannini
Un'estate italiana|Gianna Nannini
Marina|Rocco Granata
La canzone del sole|Lucio Battisti
Centro di gravità permanente|Franco Battiato
Voglio vederti danzare|Franco Battiato
Perdere l'amore|Massimo Ranieri
Albachiara|Vasco Rossi
50 Special|Lùnapop
Ma che freddo fa|Nada
Storie di tutti i giorni|Riccardo Fogli
Sereno è|Drupi
Self Control|Raf
Soldi|Mahmood
Tuta Gold|Mahmood
Brividi|Mahmood
Zitti e buoni|Måneskin
Torna a casa|Måneskin
La noia|Angelina Mango
Sinceramente|Annalisa
Bellissima|Annalisa
Italodisco|The Kolors
Cuoricini|Coma_Cose
Bella ciao|Modena City Ramblers
Laura non c'è|Nek
Ancora|Eduardo De Crescenzo
Gelato al cioccolato|Pupo
Su di noi|Pupo
Ma quale idea|Pino D'Angiò
Easy Lady|Spagna
Figli delle stelle|Alan Sorrenti
Tu sei l'unica donna per me|Alan Sorrenti
Maledetta primavera|Loretta Goggi
Non ho l'età|Gigliola Cinquetti
Una lacrima sul viso|Bobby Solo
Io che amo solo te|Sergio Endrigo
Senza fine|Ornella Vanoni
Quando quando quando|Tony Renis
Guarda che luna|Fred Buscaglione
Non succederà più|Claudia Mori
Terra promessa|Eros Ramazzotti
Un'emozione per sempre|Eros Ramazzotti
Diamante|Zucchero
Il mare calmo della sera|Andrea Bocelli
Vita spericolata|Vasco Rossi
Certe notti|Ligabue
L'ombelico del mondo|Jovanotti
Serenata rap|Jovanotti
L'emozione non ha voce|Adriano Celentano
Il ragazzo della via Gluck|Adriano Celentano
Ti sento|Matia Bazar
Vacanze romane|Matia Bazar
Hanno ucciso l'uomo ragno|883
Roma-Bangkok|Baby K
Andiamo a comandare|Fabio Rovazzi
Mille|Fedez
Rolls Royce|Achille Lauro
Supereroi|Mr. Rain
Due vite|Marco Mengoni
Balorda nostalgia|Olly`},
dessins:{n:'Dessins animés',film:['dessin animé','De quel dessin animé vient cette musique ?'],l:`La Reine des neiges|Anaïs Delva|Libérée, Délivrée
Le Roi lion|Debbie Davis|L'histoire de la vie
La Petite Sirène|Henri Salvador|Sous l'océan
Aladdin|Robin Williams|Prince Ali
Mulan|Patrick Fiori|Comme un homme
Pocahontas|Judy Kuhn|Colors of the Wind
Vaiana|Cerise Calixte|Le bleu lumière
La Belle et la Bête|Daniel Beretta|C'est la Fête
Les Aristochats|José Germain|Tout le monde veut devenir un cat
Blanche-Neige|Bruno Magne|Heigh-Ho
Encanto|Sharon Laloum|Ne parlons pas de Bruno
Coco|Anthony Gonzalez|Un Poco Loco
Raiponce|Maéva Méline|Je veux y croire
Hercule|Chorus - Hercules|Zero To Hero
Toy Story|Charlélie Couture|Je suis ton ami
Le Livre de la jungle|Phil Harris|The Bare Necessities
Shrek|Smash Mouth|All Star
Moi, moche et méchant|Pharrell Williams|Happy
Les Trolls|Justin Timberlake|Can't Stop the Feeling!
Spider-Man : New Generation|Post Malone|Sunflower
Là-haut|Michael Giacchino|Married Life
Les Indestructibles|Michael Giacchino|The Incredits
Ratatouille|Camille|Le Festin
Monstres & Cie|Randy Newman|Monsters, Inc.
Tarzan|Phil Collins|You'll Be in My Heart
Frère des ours|Phil Collins|On My Way
Anastasia|Liz Callaway|Once Upon a December
Les Triplettes de Belleville|Béatrice Bonifassi|Belleville Rendez-Vous
KPop Demon Hunters|HUNTR/X|Golden
Le Prince d'Égypte|Whitney Houston|When You Believe
Madagascar|will.i.am|I Like to Move It
Lilo & Stitch|Mark Keali'i Ho'omalu|Hawaiian Roller Coaster Ride
Zootopie|Shakira|Try Everything
Arcane|Imagine Dragons|Enemy
L'Étrange Noël de monsieur Jack|Danny Elfman|This Is Halloween
Pinocchio|Cliff Edwards|When You Wish Upon a Star
Inspecteur Gadget|Jacques Cardona|Inspecteur Gadget
Les Mystérieuses Cités d'or|Le Groupe Apollo|Les cités d'or
Il était une fois la vie|Michel Legrand|Générique Hymne à la vie
Ulysse 31|Lionel Leroy|Ulysse 31
La Panthère rose|Henry Mancini|The Pink Panther Theme
Miraculous|Lou|Miraculous
Code Lyoko|Justine Sainte|Un monde sans danger
Oggy et les cafards|Hugues Le Bars|Générique
Totally Spies!|Totally Spies! les histoires audio|Générique Totally Spies!
Denver, le dernier dinosaure|Peter Lorne|Denver le dernier dinosaure
Peppa Pig|Peppa Pig (Français)|C'est Peppa Pig
Pat' Patrouille|Pups Superstars|Pat' Patrouille Générique
Les Schtroumpfs|Dorothée|Schtroumpf Lala
Babar|Top TV 80|La Chanson De Babar
Dora l'exploratrice|Dora the Explorer|Dora the Explorer Theme
Les Simpson|Green Day|The Simpsons Theme
Futurama|Christopher Tyng|Futurama
Vaiana|Dwayne Johnson|You're Welcome
Le Roi lion|Elton John|Can You Feel the Love Tonight
Le Roi lion|Nathan Lane|Hakuna Matata
La Petite Sirène|Jodi Benson|Part of Your World
Aladdin|Lea Salonga|A Whole New World
Les Mondes de Ralph|Owl City|When Can I See You Again?
La Grande Aventure Lego|Tegan and Sara|Everything Is AWESOME!!!
Dragons|John Powell|Test Drive
Kung Fu Panda|Hans Zimmer|Oogway Ascends
Cars|Rascal Flatts|Life Is a Highway
Le Monde de Nemo|Thomas Newman|Nemo Egg
Rio|Taio Cruz|Telling the World
Vice-versa|Michael Giacchino|Bundle of Joy
Les Minions|The Turtles|Happy Together
South Park|Primus|South Park Theme
Tous en scène|Stevie Wonder|Faith
Mary Poppins|Julie Andrews|Supercalifragilisticexpialidocious`},
animes:{n:'Animés japonais',film:['animé','De quel animé vient cette musique ?'],l:`Neon Genesis Evangelion|Yoko Takahashi|The Cruel Angel's Thesis
Demon Slayer|LiSA|Gurenge
Demon Slayer|Aimer|Zankyosanka
Tokyo Ghoul|TK from Ling tosite sigure|Unravel
Naruto|Ikimonogakari|Blue Bird
Naruto|KANA-BOON|Silhouette
Naruto|Asian Kung-Fu Generation|Haruka Kanata
L'Attaque des Titans|Linked Horizon|Guren no Yumiya
L'Attaque des Titans|Linked Horizon|Shinzo wo Sasageyo !
L'Attaque des Titans|Ai Higuchi|Akuma no Ko
My Hero Academia|Kenshi Yonezu|Peace Sign
Chainsaw Man|Kenshi Yonezu|KICK BACK
Jujutsu Kaisen|Eve|Kaikai Kitan
Jujutsu Kaisen|King Gnu|SPECIALZ
Cowboy Bebop|Seatbelts|Tank!
One Piece|Hiroshi Kitadani|We Are!
Fullmetal Alchemist: Brotherhood|YUI|Again
Your Lie in April|Goose house|Hikarunara
Death Note|Nightmare|the WORLD
Bleach|Orange Range|*Asterisk
Oshi no Ko|YOASOBI|Idol
Frieren|YOASOBI|The Brave
Beastars|YOASOBI|Monster
Sword Art Online|LiSA|Crossing Field
Hunter × Hunter|Masatoshi Ono|departure!
Bakemonogatari|MONOGATARI Series|Renai Circulation
Your Name.|RADWIMPS|Zenzenzense
Le Château ambulant|Joe Hisaishi|Merry-Go-Round of Life
Le Voyage de Chihiro|Joe Hisaishi|One Summer's Day
Mon voisin Totoro|Joe Hisaishi|Totoro
Princesse Mononoké|Joe Hisaishi|The Legend of Ashitaka
Spy × Family|OFFICIAL HIGE DANDISM|Mixed Nuts
Fire Force|Mrs. GREEN APPLE|Inferno
Black Clover|VK Blanka|Black Catcher
Mashle|Creepy Nuts|Bling-Bang-Bang-Born
Code Geass|FLOW|Colors
Kenshin le vagabond|Judy & Mary|Sobakasu
Angel Beats!|lia|My Soul, Your Beats!
Pokémon|Jason Paige|Pokémon Theme-New Studio Recording
Dragon Ball Z|Ariane|Dragon Ball Z
Les Chevaliers du Zodiaque|Bernard Minet|Les chevaliers du zodiaque
Nicky Larson|Jean-Paul Césari|Nicky Larson
Goldorak|Noam|Goldorak
Albator|Éric Charden|Albator, le corsaire de l'espace
Candy|Dominique Poulain|Au Pays de Candy
Sailor Moon|Bernard Minet|Sailor Moon
Cat's Eyes|Isabelle Guillard|Signé Cat's Eyes
Juliette je t'aime|Bernard Minet|Juliette je t'aime
Olive et Tom|Top TV 80|Olive Et Tom
Princesse Sarah|Top TV 80|Princesse Sarah
Jeanne et Serge|Bernard Minet|Jeanne et Serge
Naruto Shippuden|FLOW|Sign
Fairy Tail|FUNKIST|Snow fairy
Demon Slayer|LiSA|Homura
Solo Leveling|LiSA|ReawakeR
Dandadan|Creepy Nuts|Otonoke
Haikyū!!|BURNOUT SYNDROMES|FLY HIGH!!
Dr. Stone|BURNOUT SYNDROMES|Good Morning World!
Bleach|UVERworld|D-tecnoLife
Blue Exorcist|UVERworld|CORE PRIDE
Seven Deadly Sins|Ikimonogakari|Netsujo No Spectrum
Eden of the East|Oasis|Falling Down
Vinland Saga|MAN WITH A MISSION|Dark Crow
Demon Slayer|MAN WITH A MISSION|Kizuna no Kiseki
Fate/Zero|LiSA|Oath Sign
Re:Zero|Konomi Suzuki|Redo
No Game No Life|Konomi Suzuki|This Game
Kaguya-sama|Masayuki Suzuki|Love Dramatic
Parasite|Fear, and Loathing in Las Vegas|Let Me Hear
One Punch Man|JAM Project|THE HERO !!
Ranking of Kings|King Gnu|BOY
Les Enfants du temps|RADWIMPS|Is There Still Anything That Love Can Do?
Suzume|RADWIMPS|Suzume
Kiki la petite sorcière|Joe Hisaishi|A Town with an Ocean View
Le Château dans le ciel|Joe Hisaishi|Carrying You
Ponyo sur la falaise|Joe Hisaishi|Ponyo on the Cliff by the Sea
Porco Rosso|Joe Hisaishi|Bygone Days
Nausicaä|Joe Hisaishi|Nausicaä of the Valley of the Wind
One Piece Film Red|Ado|New Genesis`},
disco:{n:'Soul, funk et disco',l:`I Will Survive|Gloria Gaynor
Le Freak|CHIC
Good Times|CHIC
September|Earth, Wind & Fire
Boogie Wonderland|Earth, Wind & Fire
Dancing Queen|ABBA
Gimme! Gimme! Gimme!|ABBA
Voulez-Vous|ABBA
I Feel Love|Donna Summer
Hot Stuff|Donna Summer
Born to Be Alive|Patrick Hernandez
Y.M.C.A.|Village People
Night Fever|Bee Gees
You Should Be Dancing|Bee Gees
We Are Family|Sister Sledge
Lost in Music|Sister Sledge
Rasputin|Boney M.
Daddy Cool|Boney M.
Superstition|Stevie Wonder
Sir Duke|Stevie Wonder
Isn't She Lovely|Stevie Wonder
Respect|Aretha Franklin
I Say a Little Prayer|Aretha Franklin
I Got You (I Feel Good)|James Brown
Sex Machine|James Brown
What's Going On|Marvin Gaye
Let's Get It On|Marvin Gaye
Ain't No Mountain High Enough|Marvin Gaye
I Want You Back|Jackson 5
ABC|Jackson 5
My Girl|The Temptations
Ain't No Sunshine|Bill Withers
Lovely Day|Bill Withers
Stand by Me|Ben E. King
(Sittin' On) The Dock of the Bay|Otis Redding|the Dock of the Bay
Hit the Road Jack|Ray Charles
What'd I Say|Ray Charles
Proud Mary|Tina Turner
Celebration|Kool & The Gang
Get Down on It|Kool & The Gang
Ladies' Night|Kool & The Gang
Funkytown|Lipps Inc.
Play That Funky Music|Wild Cherry
Car Wash|Rose Royce
Never Too Much|Luther Vandross
Give Me the Night|George Benson
Ain't Nobody|Chaka Khan
Let's Groove|Earth, Wind & Fire
Ring My Bell|Anita Ward
Upside Down|Diana Ross
Got to Be Real|Cheryl Lynn
Cuba|Gibson Brothers
D.I.S.C.O.|Ottawan
Yes Sir, I Can Boogie|Baccara
Super Freak|Rick James
Dance to the Music|Sly & The Family Stone`},
electro:{n:'Électro et dance',l:`Around the World|Daft Punk
Harder, Better, Faster, Stronger|Daft Punk
Da Funk|Daft Punk
Titanium|David Guetta
Love Is Gone|David Guetta
When Love Takes Over|David Guetta
Wake Me Up|Avicii
Levels|Avicii
Hey Brother|Avicii
Animals|Martin Garrix
D.A.N.C.E.|Justice
We Are Your Friends|Justice
Genesis|Justice
Insomnia|Faithless
Children|Robert Miles
Sandstorm|Darude
Freed from Desire|Gala
What Is Love|Haddaway
The Rhythm of the Night|Corona
Barbra Streisand|Duck Sauce
Satisfaction|Benny Benassi
World, Hold On|Bob Sinclar
Love Generation|Bob Sinclar
Call on Me|Eric Prydz
Pump Up the Jam|Technotronic
Smack My Bitch Up|The Prodigy
Firestarter|The Prodigy
Galvanize|The Chemical Brothers
Hey Boy Hey Girl|The Chemical Brothers
Praise You|Fatboy Slim
Right Here, Right Now|Fatboy Slim
Porcelain|Moby
Natural Blues|Moby
La Ritournelle|Sébastien Tellier
Sexy Boy|Air
Oxygène, Pt. 4|Jean-Michel Jarre
Midnight City|M83
Nightcall|Kavinsky
Sun Is Shining|Bob Marley
Prayer in C|Lilly Wood & The Prick
Waves|Mr. Probz
Firestone|Kygo
Faded|Alan Walker
Clarity|Zedd
Don't You Worry Child|Swedish House Mafia
One|Swedish House Mafia
Summer|Calvin Harris
Feel So Close|Calvin Harris
Latch|Disclosure
Losing It|FISHER
Cola|CamelPhat
Head & Heart|Joel Corry
Adagio for Strings|Tiësto
The Business|Tiësto
9 PM (Till I Come)|ATB
Better Off Alone|Alice Deejay
Flat Beat|Mr. Oizo
Lady|Modjo
Starlight|The Supermen Lovers
Voyage voyage|Desireless
Popcorn|Hot Butter
Everybody's Free|Rozalla
Scatman|Scatman John`},
latino:{n:'Latino et soleil',l:`Despacito|Luis Fonsi
Gasolina|Daddy Yankee
Limbo|Daddy Yankee
Dura|Daddy Yankee
Con Calma|Daddy Yankee
Danza Kuduro|Don Omar
Bailando|Enrique Iglesias
Hips Don't Lie|Shakira
Waka Waka|Shakira
La Tortura|Shakira
Suerte|Shakira
La Bicicleta|Carlos Vives
Obsesión|Aventura
Propuesta Indecente|Romeo Santos
Mi Gente|J Balvin
Vivir Mi Vida|Marc Anthony
Oye Como Va|Santana
Maria Maria|Santana
María|Ricky Martin
La Mordidita|Ricky Martin
Tití Me Preguntó|Bad Bunny
Dákiti|Bad Bunny
MONACO|Bad Bunny
DtMF|Bad Bunny
Provenza|KAROL G
Tusa|KAROL G
DESPECHÁ|ROSALÍA
Malamente|ROSALÍA
Bzrp Music Sessions, Vol. 53|Bizarrap
Quevedo: Bzrp Music Sessions, Vol. 52|Bizarrap
La Camisa Negra|Juanes
Me gustas tú|Manu Chao
Clandestino|Manu Chao
Desaparecido|Manu Chao
Bamboleo|Gipsy Kings
Djobi Djoba|Gipsy Kings
Volare|Gipsy Kings
Macarena|Los del Río
Aserejé|Las Ketchup|The Ketchup Song
Chan Chan|Buena Vista Social Club
La Bamba|Los Lobos
Lambada|Kaoma
Ai Se Eu Te Pego|Michel Teló
Mas que nada|Sérgio Mendes
Garota de Ipanema|João Gilberto
Conga|Miami Sound Machine
La Vida Es Un Carnaval|Celia Cruz
Quimbara|Celia Cruz
Pedro Navaja|Rubén Blades
El Cantante|Héctor Lavoe
Felices los 4|Maluma
Hawái|Maluma
Calma|Pedro Capó
Eva María|Fórmula V
Porque te vas|Jeanette
Eres tú|Mocedades
Bailar pegados|Sergio Dalma
Zouk la sé sèl médikaman nou ni|Kassav'
Sweet Mother|Prince Nico Mbarga
Is This Love|Bob Marley
Could You Be Loved|Bob Marley
Three Little Birds|Bob Marley
Mr. Boombastic|Shaggy|Boombastic
It Wasn't Me|Shaggy
Temperature|Sean Paul`},
series:{n:'Séries télé',film:['série','De quelle série vient cette musique ?'],l:`Game of Thrones|Ramin Djawadi|Main Title
Westworld|Ramin Djawadi|Main Title Theme - Westworld
Stranger Things|Kyle Dixon & Michael Stein|Stranger Things
Stranger Things|Kate Bush|Running Up That Hill
Friends|The Rembrandts|I'll Be There for You
Peaky Blinders|Nick Cave & The Bad Seeds|Red Right Hand
La Casa de Papel|Cecilia Krull|My Life Is Going On
The Walking Dead|L'Orchestra Cinematique|The Walking Dead Theme
Mercredi|Danny Elfman|Wednesday Main Titles
X-Files|Mark Snow|The X-Files
Twin Peaks|Angelo Badalamenti|Twin Peaks Theme
Dr House|Massive Attack|Teardrop
Les Experts|The Who|Who Are You
Les Experts : Miami|The Who|Won't Get Fooled Again
The Big Bang Theory|Barenaked Ladies|Big Bang Theory Theme
Malcolm|They Might Be Giants|Boss of Me
Les Soprano|Alabama 3|Woke Up This Morning
Dexter|Rolfe Kent|Dexter Main Title
Squid Game|Jung Jae Il|Way Back Then
Succession|Nicholas Britell|Succession
The White Lotus|Cristobal Tapia De Veer|Aloha!
Newport Beach|Phantom Planet|California
Smallville|Remy Zero|Save Me
Charmed|TV Sounds Unlimited|How Soon Is Now?
Dawson|Paula Cole|I Don't Want to Wait
Le Prince de Bel-Air|DJ Jazzy Jeff & The Fresh Prince|The Fresh Prince of Bel-Air
Mission : Impossible|Lalo Schifrin|Mission: Impossible
Mannix|Lalo Schifrin|Mannix
Deux flics à Miami|Jan Hammer|Miami Vice Theme
Magnum|London Music Works|Theme (From "Magnum P.I.")
L'Agence tous risques|Mike Post|The A-Team
K 2000|Stu Phillips|Knight Rider
La Petite Maison dans la prairie|David Rose|Little House On The Prairie
Dallas|TV Theme Kings|Dallas Theme
Hawaï police d'État|The Ventures|Hawaii Five-O
Ally McBeal|Vonda Shepard|Searchin' My Soul
Orange Is the New Black|Regina Spektor|You've Got Time
Narcos|Rodrigo Amarante|Tuyo
True Detective|The Handsome Family|Far From Any Road
Vikings|Fever Ray|If I Had a Heart
The Mandalorian|Ludwig Göransson|The Mandalorian
Downton Abbey|John Lunn|Downton Abbey
Sherlock|David Arnold|Opening Titles
Doctor Who|Murray Gold|Doctor Who Theme
Scrubs|Lazlo Bane|Superman
The Last of Us|Gustavo Santaolalla|The Last of Us
Hélène et les garçons|Hélène|Pour l'amour d'un garçon
The Witcher|Sonya Belousova|Toss A Coin To Your Witcher
Alerte à Malibu|Jimi Jamison|I'm Always Here`},
jeuxvideo:{n:'Jeux vidéo',film:['jeu vidéo','De quel jeu vidéo vient cette musique ?'],l:`The Last of Us|Gustavo Santaolalla|The Last of Us
Minecraft|C418|Sweden
Halo|Martin O'Donnell|Halo
Skyrim|Jeremy Soule|Dragonborn
Assassin's Creed II|Jesper Kyd|Ezio's Family
Undertale|Toby Fox|MEGALOVANIA
Portal|Jonathan Coulton|Still Alive
Red Dead Redemption|José González|Far Away
Final Fantasy VII|Nobuo Uematsu|One-Winged Angel
Final Fantasy X|Nobuo Uematsu|To Zanarkand
Super Mario Bros.|Geek Music|Super Mario Bros. Main Theme
The Legend of Zelda|L'Orchestra Cinematique|The Legend of Zelda - Main Theme
Tetris|Andrew Skeet|Tetris Theme (Korobeiniki)
DOOM|Mick Gordon|BFG Division
Hollow Knight|Christopher Larkin|Hollow Knight
Celeste|Lena Raine|Resurrections
Hotline Miami|M.O.O.N.|Hydrogen
Cuphead|Kristofer Maddigan|Floral Fury
NieR: Automata|Keiichi Okabe|Weight of the World
Clair Obscur: Expedition 33|Lorien Testard|Lumière
League of Legends|Imagine Dragons|Warriors
Baldur's Gate 3|Borislav Slavov|Down by the River
The Witcher 3|Marcin Przybyłowicz|The Trail
Stardew Valley|ConcernedApe|Stardew Valley Overture
Angry Birds|Ari Pulkkinen|Angry Birds Theme
God of War|Bear McCreary|God of War
Kingdom Hearts|Hikaru Utada|Simple And Clean
Mortal Kombat|The Immortals|Techno Syndrome
Silent Hill|Akira Yamaoka|Silent Hill
Civilization IV|Christopher Tin|Baba Yetu
Journey|Austin Wintory|Nascence
Elden Ring|Tsukasa Saitoh|Elden Ring
Uncharted|Greg Edmonson|Nate's Theme
Mass Effect 2|Jack Wall|Suicide Mission
Castlevania|Michiru Yamane|Lost Painting
Persona 5|Lyn|Last Surprise
Outer Wilds|Andrew Prahlow|Timber Hearth
Sonic Adventure 2|Crush 40|Live & Learn`},
noel:{n:'Chansons de Noël',l:`All I Want for Christmas Is You|Mariah Carey
Last Christmas|Wham!
Petit Papa Noël|Tino Rossi
Jingle Bell Rock|Bobby Helms
Rockin' Around the Christmas Tree|Brenda Lee
White Christmas|Bing Crosby
Let It Snow! Let It Snow! Let It Snow!|Dean Martin
It's Beginning to Look a Lot Like Christmas|Michael Bublé
Feliz Navidad|José Feliciano
Driving Home for Christmas|Chris Rea
Do They Know It's Christmas?|Band Aid
Happy Xmas (War Is Over)|John Lennon
Wonderful Christmastime|Paul McCartney
Santa Tell Me|Ariana Grande
Underneath the Tree|Kelly Clarkson
Santa Baby|Eartha Kitt
Santa Claus Is Coming to Town|Jackson 5
Blue Christmas|Elvis Presley
Jingle Bells|Frank Sinatra
The Christmas Song|Nat King Cole
It's the Most Wonderful Time of the Year|Andy Williams
Merry Christmas Everyone|Shakin' Stevens
Merry Xmas Everybody|Slade
Thank God It's Christmas|Queen
Christmas Lights|Coldplay
Mistletoe|Justin Bieber
Winter Wonderland|Ella Fitzgerald
A Holly Jolly Christmas|Burl Ives
Rudolph the Red-Nosed Reindeer|Gene Autry
Vive le vent|Dalida
Mon beau sapin|Nana Mouskouri
Christmas (Baby Please Come Home)|Darlene Love
Sleigh Ride|The Ronettes
Fairytale of New York|The Pogues
Carol of the Bells|Lindsey Stirling
Il est né le divin enfant|Les Petits Chanteurs à la Croix de Bois
Père Noël noir|Renaud
Cozy Little Christmas|Katy Perry
Snowman|Sia
Step Into Christmas|Elton John
2000 Miles|Pretenders`}};
