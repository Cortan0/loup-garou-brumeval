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
Chanson populaire|Claude François
Dans les yeux d'Émilie|Joe Dassin
L'équipe à Jojo|Joe Dassin
Le mal aimé|Claude François
Toi et moi contre le monde entier|Claude François
J'ai oublié de vivre|Johnny Hallyday
Seul|Johnny Hallyday
Te manquer|Johnny Hallyday
Comme ils disent|Charles Aznavour
Mes emmerdes|Charles Aznavour
Hymne à l'amour|Édith Piaf
Il était là (le fauteuil)|Michel Sardou
Je le referai|Michel Sardou
Je vais t'aimer|Michel Sardou
La Valse à mille temps|Jacques Brel
Le moribond|Jacques Brel
La chanson des vieux amants|Jacques Brel
Brave Margot|Georges Brassens
Melody|Serge Gainsbourg
Valse de Melody|Serge Gainsbourg
Besoin d'amour|France Gall
Quelques mots d'amour|Michel Berger
Vivre|Michel Berger
Puisque tu pars|Jean-Jacques Goldman
Des bouts de moi|Jean-Jacques Goldman
Pas toi|Jean-Jacques Goldman
Il y a|Jean-Jacques Goldman
Encore et encore|Francis Cabrel
Je t'aimais, je t'aime, je t'aimerai|Francis Cabrel
J'ai dix ans|Alain Souchon
Le baiser|Alain Souchon
L'amour à la machine|Alain Souchon
Et si en plus y'a personne|Alain Souchon
Jeanne|Laurent Voulzy
La madrague|Laurent Voulzy
Rockollection|Laurent Voulzy
Les nuits sans Kim Wilde|Laurent Voulzy
Le pouvoir des fleurs|Laurent Voulzy
Manhattan-Kaboul|Renaud
Morgane de toi|Renaud
Docteur Renaud, Mister Renard|Renaud
Je ne suis pas un héros|Daniel Balavoine
S.O.S. d'un terrien en détresse|Daniel Balavoine
Quand on arrive en ville|Daniel Balavoine
Reviens-moi|Dalida
Mourir sur scène|Dalida
Le temps des fleurs|Dalida
Qui saura|Mike Brant
Laisse-moi t'aimer|Mike Brant
Rien qu'une larme|Mike Brant
Viens ce soir|Mike Brant
Que tu es belle|Mike Brant
Love Me, Please Love Me|Michel Polnareff
Lettre à France|Michel Polnareff
La poupée qui fait non|Michel Polnareff
Holidays|Michel Polnareff
Goodbye Marylou|Michel Polnareff
Vancouver|Véronique Sanson
Besoin de personne|Véronique Sanson
Ma révérence|Véronique Sanson
Quand je joue|Julien Clerc
Ma préférence|Julien Clerc
Souffrir par toi n'est pas souffrir|Julien Clerc
Ce n'est rien|Julien Clerc
La dernière séance|Eddy Mitchell
Tu peux préparer le café noir|Eddy Mitchell
Sur la route de Memphis|Eddy Mitchell
Pas de boogie woogie|Eddy Mitchell
J'aime les filles|Jacques Dutronc
Fais pas ci, fais pas ça|Jacques Dutronc
L'opportuniste|Jacques Dutronc
Message personnel|Françoise Hardy
Seras-tu là ?|Françoise Hardy
La Rua Madureira|Nino Ferrer
Viva la vida|Michel Fugain
Fais comme l'oiseau|Michel Fugain
Les Gentils, Les Méchants|Michel Fugain
Le chasseur (Les oies sauvages)|Michel Delpech
Quand j'étais chanteur|Michel Delpech
Le Loir & Cher|Michel Delpech
Michèle|Gérard Lenorman
Voici les clés|Gérard Lenorman
Lucie|Pascal Obispo
Les choses belles|Pascal Obispo
Rien ne dure|Pascal Obispo
Plus que tout au monde|Pascal Obispo
Savoir aimer|Florent Pagny
Ma liberté de penser|Florent Pagny
Là où je t'emmènerai|Florent Pagny
Tu Es Mon Autre (Duo with Maurane)|Lara Fabian
Je suis de toi|Lara Fabian
J'y Crois Encore|Lara Fabian
Tu T'en Vas|Lara Fabian
Je Suis Malade|Lara Fabian
Il y a trop de gens qui t'aiment|Hélène Ségara
Loin du froid de décembre|Hélène Ségara
À toi|Hélène Ségara
Dans les yeux d'Émilie|Hélène Ségara
Speed|Zazie
Zen|Zazie
Rue de la Paix|Zazie
Je suis un homme|Zazie
J'envoie valser|Zazie
Face à la mer|Calogero
En apesanteur|Calogero
Fondamental|Calogero
Le portrait|Calogero
Le dîner|Bénabar
Quatre murs et un toit|Bénabar
Tu peux compter sur moi|Bénabar
Évidemment|Vincent Delerm
On s'aimera|Vincent Delerm
La jetée|Vincent Delerm
Caravane|Raphaël
Les petits bâteaux|Raphaël
Sur la route|Raphaël
Et dans 150 ans|Raphaël
Ma môme|Jean Ferrat
Aimer à perdre la raison|Jean Ferrat
Ma plus belle histoire d'amour|Barbara
La Maritza|Sylvie Vartan
Baby c'est vous|Sylvie Vartan
L'amour c'est comme une cigarette|Sylvie Vartan
Danse ta vie|Sylvie Vartan
Spacer|Sheila
C'est le coeur|Sheila
Bang Bang|Sheila
Elle a les yeux revolver|Marc Lavoine
Le train|Marc Lavoine
Le parking des anges|Marc Lavoine
Occupé|Marc Lavoine
Le Premier jour (Du reste de ta vie)|Étienne Daho
Week-end à Rome|Étienne Daho
Comme un boomerang|Étienne Daho
Duel au soleil|Étienne Daho
Tombé pour la France|Étienne Daho
Vertige de l'amour|Alain Bashung
Sans contrefaçon|Mylène Farmer
La porte du désert|Garou
Seul|Garou
Je n'attendais que vous|Garou
L'amour|Christophe Maé
On s'attache|Christophe Maé
La lune|Christophe Maé
Une star|Christophe Maé
Il est où le bonheur|Christophe Maé
Le Graal|Kyo
Le chemin|Kyo
Dernière danse|Kyo
Dans les cordes|Kyo
Dimanche à Orly|Gilbert Bécaud
Et maintenant|Gilbert Bécaud
Je reviens te chercher|Gilbert Bécaud
Nathalie|Gilbert Bécaud
Douce France|Charles Trenet
La mer|Charles Trenet
J'ai la guitare qui me démange|Yves Duteil
Prendre un enfant|Yves Duteil
Au Parc Monceau|Yves Duteil
Tarentelle|Yves Duteil
J'Ai Perdu 25 Kilos|Enrico Macias
Le mendiant de l'amour|Enrico Macias
San Francisco|Maxime Le Forestier
Mon frère|Maxime Le Forestier
Passer ma route|Maxime Le Forestier
Né quelque part|Maxime Le Forestier
T'as beau pas être beau|Louis Chedid
Ainsi soit-il|Louis Chedid
Les battements du cœur|Louis Chedid
Je suis là|Louis Chedid
Elle est d'ailleurs|Pierre Bachelet
Les corons|Pierre Bachelet
En l'an 2001|Pierre Bachelet
Vingt ans|Pierre Bachelet
Mississippi River|Nicolas Peyrac
Et mon père|Nicolas Peyrac
Je pars|Nicolas Peyrac
Santiano|Hugues Aufray
Le port de Tacoma|Hugues Aufray
Flamme|Juliette Armanet
Le Dernier Jour du Disco|Juliette Armanet
L'amour en Solitaire|Juliette Armanet
A la Folie|Juliette Armanet
Qu'importe|Juliette Armanet
Pour oublier|Kendji Girac
Le feu|Kendji Girac
Tiago|Kendji Girac
Un homme debout|Claudio Capéo
Mamma|Claudio Capéo
Fou de toi|Claudio Capéo
Si j'avais su|Claudio Capéo
Vu du ciel|Claudio Capéo`},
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
Il tape sur des bambous|Philippe Lavil
The Sun Always Shines on T.V.|a-ha
The Edge of Heaven|Wham!
Karma Chameleon|Culture Club
Do You Really Want To Hurt Me|Culture Club
Hungry Like the Wolf|Duran Duran
Here Comes the Rain Again|Eurythmics
Time After Time|Cyndi Lauper
True Colors|Cyndi Lauper
Total Eclipse of the Heart|Bonnie Tyler
Holding Out for a Hero|Bonnie Tyler
Kids In America|Kim Wilde
You Keep Me Hangin On|Kim Wilde
Sounds Like a Melody|Alphaville
Corps à corps|Images
Maîtresse|Images
La vie la nuit|Début de Soirée
Plus près des étoiles|Gold
Ville de lumière|Gold
Capitaine abandonné|Gold
Amoureuse solo|Lio
Fallait pas commencer|Lio
Le banana split|Lio
Ding Dang Dong (Ringing at Your Bell)|Les Rita Mitsouko
Les histoires d'a|Les Rita Mitsouko
Femme que j'aime|Jean-Luc Lahaye
C'est la ouate|Caroline Loeb
Cruel Summer|Bananarama
Venus|Bananarama
Touch Me (I Want Your Body)|Samantha Fox
Nothing's Gonna Stop Me Now|Samantha Fox
Brother Louie|Modern Talking
Cheri Cheri Lady|Modern Talking
Atlantis Is Calling (S.O.S. for Love)|Modern Talking
West End girls|Pet Shop Boys
It's a Sin|Pet Shop Boys
Why ?|Bronski Beat
Head Over Heels|Tears for Fears
Gold|Spandau Ballet
True|Spandau Ballet
Only When You Leave|Spandau Ballet
Too Shy|Kajagoogoo
99 Red Balloons|Nena
99 Luftballons|Nena
Nur geträumt|Nena
Tarzan Boy|Baltimora
Self Control|Laura Branigan
Gloria|Laura Branigan
Fame|Irene Cara
Heaven Is A Place On Earth|Belinda Carlisle
Walk Like an Egyptian|The Bangles
Manic Monday|The Bangles
Here I Go Again|Whitesnake
Is This Love|Whitesnake
Still Of The Night|Whitesnake
It's My Life|Talk Talk
Life's What You Make It|Talk Talk
Dancing with Tears in My Eyes|Ultravox
Vienna|Ultravox
If You Leave|Orchestral Manoeuvres in the Dark
The Power Of Love|Frankie Goes to Hollywood
Two Tribes|Frankie Goes to Hollywood
Down Under|Men at Work
Who Can It Be Now?|Men at Work
Out of Touch|Daryl Hall & John Oates
Maneater|Daryl Hall & John Oates
The Power Of Love|Huey Lewis & The News
Footloose|Kenny Loggins
Danger Zone|Kenny Loggins
Nothing's Gonna Stop Us Now|Starship
Sara|Starship
We Built This City|Starship
Burning Heart|Survivor
Every Time You Go Away|Paul Young
Come Back and Stay|Paul Young
Smooth Operator|Sade
Maria Magdalena|Sandra
In The Heat Of The Night|Sandra
Cherchez le garçon|Taxi Girl
Dites-le fort|Taxi Girl
Chacun fait (C'qui lui plait)|Chagrin D'amour
Toi mon toit|Elli Medeiros
A Bailar Calypso|Elli Medeiros
Yaka danse|Raft
L'amour à la plage|Niagara
Quand la ville dort|Niagara
Soleil d'hiver|Niagara
Tropique|Muriel Dacq
Africa|Rose Laurens
Un enfant de toi|Phil Barney
Disparue|Jean-Pierre Mader
Les Chemins de neige|Axel Bauer
Cargo|Axel Bauer
When Your Heart Is Weak|Cock Robin
The Promise You Made|Cock Robin
Something About You|Level 42
Lessons In Love|Level 42
What's Love Got to Do with It|Tina Turner
We Don't Need Another Hero (Thunderdome)|Tina Turner
The Best|Tina Turner
Irresistible|Stéphanie
Cœur de loup|Philippe Lafontaine
Pour le plaisir|Herbert Leonard
Quand tu m'aimes|Herbert Leonard`},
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
Mambo No. 5|Lou Bega
2 Become 1|Spice Girls
Who Do You Think You Are|Spice Girls
Larger Than Life|Backstreet Boys
Everybody (Backstreet's Back)|Backstreet Boys
Bye Bye Bye|*NSYNC
Tearin' up My Heart|*NSYNC
I Want You Back|*NSYNC
Gimme More|Britney Spears
Oops!...I Did It Again|Britney Spears
Genie In a Bottle|Christina Aguilera
Fighter|Christina Aguilera
Beautiful|Christina Aguilera
Say My Name|Destiny's Child
Survivor|Destiny's Child
Bills, Bills, Bills|Destiny's Child
No Scrubs|TLC
Waterfalls|TLC
Creep|TLC
All That She Wants|Ace of Base
The Sign|Ace of Base
Don't Turn Around|Ace of Base
Happy Nation|Ace of Base
Doctor Jones|Aqua
Lollipop (Candyman)|Aqua
Turn Back Time|Aqua
It Must Have Been Love|Roxette
Listen To Your Heart|Roxette
The Look|Roxette
Fading Like A Flower (Every Time You Leave)|Roxette
I Don't Want a Lover|Texas
Inner Smile|Texas
Summer Son|Texas
You Oughta Know|Alanis Morissette
Hand in My Pocket|Alanis Morissette
Breathless|The Corrs
Runaway|The Corrs
Only When I Sleep|The Corrs
Shiver|Natalie Imbruglia
Angels|Robbie Williams
Patience|Take That
Picture Of You|Boyzone
Uptown Girl|Westlife
My Love|Westlife
If I Let You Go|Westlife
I Want You|Savage Garden
I Knew I Loved You|Savage Garden
Killing Me Softly With His Song|Fugees
Ready or Not|Fugees
Fu-Gee-La|Fugees
Doo Wop (That Thing)|Lauryn Hill
Miami|Will Smith
Gettin' Jiggy Wit It|Will Smith
Men In Black|Will Smith
Hit 'Em Up|2Pac
Ambitionz Az A Ridah|2Pac
Changes|2Pac
How Do U Want It|2Pac
Fantastic Voyage|Coolio
C U When U Get There|Coolio
Hypnotize|The Notorious B.I.G.
Big Poppa|The Notorious B.I.G.
Juicy|The Notorious B.I.G.
Still D.R.E.|Dr. Dre
Nuthin' But A "G" Thang|Dr. Dre
The Next Episode|Dr. Dre
Forgot About Dre|Dr. Dre
Without Me|Eminem
Till I Collapse|Eminem
In Da Club|50 Cent
Candy Shop|50 Cent
P.i.m.p.|50 Cent
Dilemma|Nelly
Hot In Herre|Nelly
Grillz|Nelly
Ms. Jackson|Outkast
The Way You Move|Outkast
B.o.b.|Outkast
Yeah!|Usher
My Boo|Usher
If I Ain't Got You|Alicia Keys
Fallin'|Alicia Keys
No One|Alicia Keys
If You Had My Love|Jennifer Lopez
Any Man Of Mine|Shania Twain
You're Still The One|Shania Twain
Man! I Feel Like A Woman!|Shania Twain
Fly Away|Lenny Kravitz
It Ain't Over 'Til It's Over|Lenny Kravitz
Are You Gonna Go My Way|Lenny Kravitz
American Woman|Lenny Kravitz
Hedonism (Just Because You Feel Good)|Skunk Anansie
Twisted (Everyday Hurts)|Skunk Anansie
Don't Speak|No Doubt
Just A Girl|No Doubt
It's My Life|No Doubt
Spiderwebs|No Doubt
White Flag|Dido
Thank You|Dido
Here With Me|Dido
Left Outside Alone|Anastacia
I'm Outta Love|Anastacia
Paid My Dues|Anastacia
So What|P!nk
I'm with You|Avril Lavigne
Sk8er Boi|Avril Lavigne
Girlfriend|Avril Lavigne
Maneater|Nelly Furtado
Promiscuous|Nelly Furtado
Say It Right|Nelly Furtado
J'en ai marre !|Alizée
L'Alizé|Alizée
Je serai (ta meilleure amie)|Lorie
Toute seule|Lorie
Sache|Ophélie Winter
Tu m'oublieras|Larusso
Je survivrai|Larusso
Hey Oh|Tragedie
Eternellement|Tragedie
Gentleman|Tragedie
Qu'a t'il de plus que moi?|Tragedie
Tellement je t'aime|Faudel
I Don't Care|Axelle Red
Parce que c'est toi|Axelle Red
Chanter pour elles|Axelle Red
Petite sœur|Lââm
Chanter pour ceux qui sont loin de chez eux|Lââm
Jamais loin de toi|Lââm
1er Gaou|MAGIC SYSTEM
Premier Gaou|MAGIC SYSTEM
Cassé|Nolwenn Leroy
Aller Plus Haut|Tina Arena
Aimer jusqu'à l'impossible|Tina Arena
Bad Day|Daniel Powter
You're Beautiful|James Blunt
1973|James Blunt
Pocketful of Sunshine|Natasha Bedingfield
Unwritten|Natasha Bedingfield
These Words|Natasha Bedingfield
The Sweet Escape|Gwen Stefani
Hollaback Girl|Gwen Stefani
Rich Girl|Gwen Stefani
A Medio Vivir|Ricky Martin
Vuelve|Ricky Martin
Save Tonight|Eagle-Eye Cherry
What's Up?|4 Non Blondes
Lonely|Akon
Smack That|Akon
I Wanna Love You|Akon
Right Now (Na Na Na)|Akon
All The Things She Said|t.A.T.u.
Not Gonna Get Us|t.A.T.u.
All About Us|t.A.T.u.
How Soon Is Now?|t.A.T.u.`},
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
Copines|Aya Nakamura
The Fate of Ophelia|Taylor Swift
Opalite|Taylor Swift
Perfect|Ed Sheeran
Thinking out Loud|Ed Sheeran
Photograph|Ed Sheeran
Set Fire to the Rain|Adele
Locked out of Heaven|Bruno Mars
I Just Might|Bruno Mars
Risk It All|Bruno Mars
That's What I Like|Bruno Mars
Dark Horse|Katy Perry
The One That Got Away|Katy Perry
California Gurls|Katy Perry
Die With A Smile|Lady Gaga
Abracadabra|Lady Gaga
Telephone|Lady Gaga
7 rings|Ariana Grande
thank u, next|Ariana Grande
Wildflower|Billie Eilish
Chihiro|Billie Eilish
Training Season|Dua Lipa
New Rules|Dua Lipa
Starboy|The Weeknd
The Hills|The Weeknd
Timeless|The Weeknd
Sign of the Times|Harry Styles
What Makes You Beautiful|One Direction
Drag Me Down|One Direction
Night Changes|One Direction
Steal My Girl|One Direction
Beauty And A Beat|Justin Bieber
Daisies|Justin Bieber
YUKON|Justin Bieber
Stitches|Shawn Mendes
Mercy|Shawn Mendes
I Know What You Did Last Summer|Shawn Mendes
Unholy|Sam Smith
I'm Not The Only One|Sam Smith
Dancing With A Stranger|Sam Smith
Unstoppable|Sia
We Can't Stop|Miley Cyrus
Paint The Town Red|Doja Cat
Say So|Doja Cat
Kiss Me More|Doja Cat
Snooze|SZA
Kill Bill|SZA
Saturn|SZA
Good Days|SZA
Sunflower|Post Malone
rockstar|Post Malone
I Had Some Help|Post Malone
Better Now|Post Malone
One Dance|Drake
God's Plan|Drake
Passionfruit|Drake
Not Like Us|Kendrick Lamar
luther|Kendrick Lamar
All The Stars|Kendrick Lamar
Sicko mode|Travis Scott
goosebumps|Travis Scott
I know ?|Travis Scott
Industry baby|Lil Nas X
Thats what i want|Lil Nas X
MONTERO (Call Me By Your Name)|Lil Nas X
Birds|Imagine Dragons
Natural|Imagine Dragons
Whatever It Takes|Imagine Dragons
Bad Liar|Imagine Dragons
I Ain't Worried|OneRepublic
Summertime Sadness|Lana Del Rey
Young And Beautiful|Lana Del Rey
Cinnamon Girl|Lana Del Rey
Ribs|Lorde
Team|Lorde
Buzzcut Season|Lorde
Too Sweet|Hozier
Someone You Loved|Lewis Capaldi
Before You Go|Lewis Capaldi
Bruises|Lewis Capaldi
Forget Me|Lewis Capaldi
Fly Away|Tones and I
Bad Child|Tones and I
Heat Waves|Glass Animals
Lose Control|Teddy Swims
The Door|Teddy Swims
Bad Dreams|Teddy Swims
Good Luck, Babe!|Chappell Roan
Pink Pony Club|Chappell Roan
Casual|Chappell Roan
The Subway|Chappell Roan
Mystical Magical|Benson Boone
Guess|Charli xcx
Camera|Charli xcx
party 4 u|Charli xcx
Von dutch|Charli xcx
Housewife|Tate McRae
Sports car|Tate McRae
greedy|Tate McRae
Just Keep Watching|Tate McRae
On The Ground|ROSÉ
toxic till the end|ROSÉ
JUMP|BLACKPINK
Shut Down|BLACKPINK
Pink Venom|BLACKPINK
Tchiki|Aya Nakamura
Sexy Nana|Aya Nakamura
Baddies|Aya Nakamura
J'ai menti|Vianney
Moi aimer toi|Vianney
Comment on fait|Vianney
beau-papa|Vianney
Rendez-vous avec toi|Christine and the Queens
conduire|Louane
Les étoiles|Louane
stylé|Louane
Avant toi|Vitaa
Game Over|Vitaa
Viens on essaie|Vitaa
Carrousel|Amir
Longtemps|Amir
États d'amour|Amir
À l'imparfaite|Amir
Le long de la route|ZAZ
Love Story|Indila
Ainsi bas la vida|Indila
Je prends le large|TAL
Le passé|TAL
Et alors !|Shy'm
On se fout de nous|Shy'm
Envole-moi|M. Pokora
Le monde|M. Pokora
seule dans la foule|Pomme
Ceux qui rêvent|Pomme
lumière bleue|Pomme
grandiose|Pomme
Ta marinière|Hoshi
Je vous trouve un charme fou|Hoshi
Et même après je t'aimerai|Hoshi
Ne saute pas|Hoshi
Nous|Julien Doré
Paris-Seychelles|Julien Doré
Le lac|Julien Doré
La fièvre|Julien Doré
Popcorn Salé|SANTA
Recommence-moi|SANTA
La Différence|SANTA
Dis-moi oui|SANTA
Adieu, nous deux|Pierre Garnier
L'horizon|Pierre Garnier
Ceux qu'on était|Pierre Garnier
Chaque seconde|Pierre Garnier
Mauvais Garçon|Helena
Tout a changé (Rien n'a changé)|Helena
Summer Body|Helena
Capuche|Helena
La symphonie des éclairs|Zaho de Sagazan
Dis-moi que tu m'aimes|Zaho de Sagazan
Habiba|Theodora
Something Just Like This|Coldplay
Makeba|Jain
Come|Jain
C'est comme ça la vie|Jain
Heavenbound|Marina Kaye
sous influence|Eddy de Pretto
Kid|Eddy de Pretto
personne pour l'hiver|Eddy de Pretto
Quartier des lunes|Eddy de Pretto
Want to Want Me|Jason Derulo
Swalla|Jason Derulo
Come & Get It|Selena Gomez
The Heart Wants What It Wants|Selena Gomez
Without Me|Halsey
Bad At Love|Halsey
Gasoline|Halsey
Choose Your Fighter|Ava Max
Sweet but Psycho|Ava Max
My Oh My|Camila Cabello
Never Be the Same|Camila Cabello
Me Too|Meghan Trainor
NO|Meghan Trainor
All About That Bass|Meghan Trainor
Love Me Like You Do|Ellie Goulding`},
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
Jolie nana|Aya Nakamura
C'est donc ça nos vies|IAM
L'empire du côté obscur|IAM
Pose ton Gun|Suprême NTM
Hasta la Vista|MC Solaar
Sonotone|MC Solaar
Si C'était le Dernier|Diam's
Dolce Camara|Booba
GDG|Booba
New Prime|Rohff
Hysteric love|Rohff
À bout portant|Rohff
Dirty Hous' (Classic)|Rohff
Flying Blue|La Fouine
U can't see me|La Fouine
300|La Fouine
Tranchées|La Fouine
Une époque formidable|Sinik
Si j'pouvais|Sinik
La cité des anges|Sinik
Wati House|Sexion d'Assaut
Triple S|GIMS
Soleil|GIMS
Parisienne|GIMS
Mme Pavoshko|Black M
Je suis chez moi|Black M
La légende Black|Black M
Le coach|Soprano
À nos héros du quotidien|Soprano
On se connaît|Youssoupha
Dieu est grande|Youssoupha
Nouveau karaté|Youssoupha
Entourage|Youssoupha
La pluie|Orelsan
Encore une fois|Orelsan
XXX|Orelsan
Comme pas deux|PNL
Bené|PNL
Hasta la vista|PNL
Zoulou tchaing|PNL
Elle pleut|Nekfeu
On verra|Nekfeu
Galatée|Nekfeu
Squa|Nekfeu
Ma préférée|Jul
Pour un violet|Jul
Parfum quartier|Jul
Maman ne le sait pas|Ninho
Malcolm|Ninho
Mood|Ninho
Lettre à une femme|Ninho
Romanée-Conti|SCH
Professionnels|SCH
Précipices|SCH
Autobahn|SCH
Chasse à l'homme|Niska
H&M|Niska
Tuba Life|Niska
Sur la lune|Bigflo & Oli
Picasso|Bigflo & Oli
On s'en remettra|Bigflo & Oli
Je t'aime|Vald
Abysses|Vald
Petete|Gambi
Dans l'espace|Gambi
HÉ OH|Gambi
Daddy chocolat|Koba LaD
Marie|Koba LaD
Rr 9.1|Koba LaD
Coffre plein|Koba LaD
Que des faits|Gazo
KAT|Gazo
Select|Gazo
Rappel|Gazo
Jet Lag|Tiakola
Mélo Décalé|Tiakola
La Nocturne|Tiakola
Mode de vie|Tiakola
Ça chauffe|SDM
Bantu mentalité|SDM
Bolide allemand|SDM
I.G|SDM
Triple V|Werenoi
Poney|Werenoi
Jalouse|Werenoi
WATA|Laylow
Eglise & grillz|Laylow
Une histoire étrange|Laylow
Intense|Laylow
Kyky2bondy|Hamza
God Bless|Hamza
Dragons|Hamza
Mi Amor|Hamza
Gun salute|Kaaris
Huracan|Kaaris
Chargé|Kaaris
Blanche|Maes
Criminel|Maes
Madrina|Maes
Survie|Maes
A TI|Lacrim
Joie de filles|Lacrim
No lo sé|Lacrim
Faut pas|PLK
Pocahontas|PLK
Demain|PLK
Pilote|PLK
Air Max|Rim'K
Azul|Rim'K
Run|Rim'K
Les Enfants Perdus|Rim'K
Jour de paix|113
36 quai des Orfèvres|113
Thug Life|Mafia K'1 Fry
C.b.r.|Mafia K'1 Fry
Dans ma rue (High for the Chronic !)|Doc Gynéco
Vanessa|Doc Gynéco
Hexagonal|Doc Gynéco
Nirvana|Doc Gynéco
Ne pas m'aimer|Oxmo Puccino
Toucher l'horizon|Oxmo Puccino
J'ai mal au mic|Oxmo Puccino
Soleil du nord|Oxmo Puccino
Le retour du rap français|Kery James
Je représente|Kery James
Je m'écris|Kery James
Le son des bandits|Psy 4 de la Rime
Justicier|Psy 4 de la Rime
Le Temps D'Un Instant|Psy 4 de la Rime
L'amour du risque|Fonky Family
Mystère et suspense|Fonky Family
Sans rémission|Fonky Family
Petit bordel|Fonky Family
melodrama|disiz
Oh madeleine|disiz
J'Pète Les Plombs|disiz
Rencontre|disiz
Marsellus Wallace|Heuss L'enfoiré
Mélanine|Heuss L'enfoiré
Moulaga|Heuss L'enfoiré
Savastano|L'Algérino
Va Bene|L'Algérino
Bottega|L'Algérino
Tout va bien|Alonzo
Elle t'a tué|Alonzo
Dinero|Alonzo
Bad woman|RK
Topboy|RK
VIANO|RK
No love|RK
I love you|Dadju
Compliqué|Dadju
J'ai zayé|Dadju
Reine|Dadju
Smile|Lefa
Sorry|Lefa
Mercury|Alpha Wann
Les émotions c'est comme les chiens|Alpha Wann
R.i.p.|Alpha Wann
Monday|Josman
Comme Toi|Josman
Même Si On S'aime|Josman
TENDU|Josman
S.P.S|Ziak
Kartel|Ziak
Même pas un grincement|Ziak
Raspoutine|Ziak
Monde|Luidji
Miskine|Luidji
Pour deux âmes solitaires (Part.1)|Luidji
Miss lily's|Dinos
Gaùcho|Dinos
D block afrique|Dinos
Insecure|Dinos
AMBER|Zola
Toute la journée|Zola
Temps en temps|Zola
Coeur de ice|Zola
Kiffeuse|Leto
Pineapple|Leto
Tes parents|Leto
Flash Gordon|Leto
Angela|Hatik
Éternel|Hatik
C'est quoi l'amour ?|Hatik
Adieu, mon amour|Hatik
Melrose Place|KeBlack
Mood|KeBlack
Bazardée|KeBlack
Charisme|KeBlack
Connectés|Naza
Tout donner|Naza
Loin de moi|Naza
On va|Naza
Génération impolie|Franglish
Position|Franglish
Energy|Franglish
Bolingo|Franglish
Today|Guy2Bezbar
Monaco|Guy2Bezbar
Je pense à toi|Guy2Bezbar
Jerrican|Guy2Bezbar
La fierté de mon papa|Zamdane
Les jolies filles|Zamdane
Poussière (Affamé #14)|Zamdane
Bleu demain|Zamdane
Flashback|Favé
Parle moi|Favé
BPM|Favé
Jeu|Favé
À tes côtés|Jungeli
Juste un peu|Jungeli
T'étais où ?|Jungeli
Panique celtique|Manau
Respect|Alliance Ethnik
No limites|Alliance Ethnik
Simple et funky|Alliance Ethnik
Ma té-ci va ké-kra|Ménélik
Tout baigne|Ménélik
Les flammes du mal|Passi
Je zappe et je mate|Passi
Émeutes|Passi
Le monde est à moi|Passi
La vie c'est comme ça|Stomy Bugsy
Gravé dans la roche|Sniper
Pris pour cible|Sniper
Sans (re)Pères|Sniper
Y a pas de mérite|Sniper
Le jugement|Tandem
93 Hardcore|Tandem
Vécu de poissard|Tandem
Si facile|Casseurs Flowters
Mauvais dans le fond|S-Crew
J'aurais pas dû|S-Crew
Nek O|S-Crew
À chaque ligne|1995
La source|1995
Comic sans MS|Caballero & JeanJass
Tornado|Caballero & JeanJass
Béatrice|Caballero & JeanJass
Soleil|Roméo Elvis
Maquette|Roméo Elvis
Parano|Roméo Elvis`},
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
Argent trop cher|Téléphone
Under Pressure|Queen
Golden Slumbers|The Beatles
Gimme Shelter|The Rolling Stones
Beast Of Burden|The Rolling Stones
Immigrant Song|Led Zeppelin
Kashmir|Led Zeppelin
Time|Pink Floyd
Heart-Shaped Box|Nirvana
With Or Without You|U2
One|U2
Sunday Bloody Sunday|U2
Welcome To The Jungle|Guns N' Roses
Knockin' On Heaven's Door|Guns N' Roses
You Give Love A Bad Name|Bon Jovi
It's My Life|Bon Jovi
I Don't Want to Miss a Thing|Aerosmith
Sweet Emotion|Aerosmith
Walk This Way|Aerosmith
Rock And Roll All Nite|KISS
Heaven's On Fire|KISS
Love Gun|KISS
Perfect Strangers|Deep Purple
Riders on the Storm|The Doors
Roadhouse Blues|The Doors
Break on Through (To the Other Side)|The Doors
People Are Strange|The Doors
All Along the Watchtower|Jimi Hendrix
Purple Haze|Jimi Hendrix
Hey Joe|Jimi Hendrix
Voodoo Child (Slight Return)|Jimi Hendrix
Can't Stop|Red Hot Chili Peppers
Scar Tissue|Red Hot Chili Peppers
Learn to Fly|Foo Fighters
My Hero|Foo Fighters
Good Riddance (Time of Your Life)|Green Day
You're Gonna Go Far, Kid|The Offspring
The Kids Aren't Alright|The Offspring
Self Esteem|The Offspring
Come Out and Play|The Offspring
I Miss You|blink-182
What's My Age Again?|blink-182
First Date|blink-182
What I've Done|Linkin Park
Somewhere I Belong|Linkin Park
Starlight|Muse
Hysteria|Muse
Let Down|Radiohead
All I Need|Radiohead
Jigsaw Falling Into Place|Radiohead
Yellow|Coldplay
The Scientist|Coldplay
Don't Look Back In Anger|Oasis
Champagne Supernova|Oasis
Stand By Me|Oasis
Song 2|Blur
Girls & Boys|Blur
Parklife|Blur
Beetlebum|Blur
Linger|The Cranberries
Dreams|The Cranberries
Ode To My Family|The Cranberries
Roxanne|The Police
Message In A Bottle|The Police
Every Little Thing She Does Is Magic|The Police
Wind Of Change|Scorpions
Rock You Like A Hurricane|Scorpions
Still Loving You|Scorpions
Always Somewhere|Scorpions
Carrie|Europe
Rock the Night|Europe
La Grange|ZZ Top
Gimme All Your Lovin'|ZZ Top
Sharp Dressed Man|ZZ Top
Rough Boy|ZZ Top
Fortunate Son|Creedence Clearwater Revival
Have You Ever Seen The Rain|Creedence Clearwater Revival
Bad Moon Rising|Creedence Clearwater Revival
Simple Man|Lynyrd Skynyrd
Free Bird|Lynyrd Skynyrd
Sweet Home Alabama|Lynyrd Skynyrd
Tuesday's Gone|Lynyrd Skynyrd
Baba O'Riley|The Who
Behind Blue Eyes|The Who
Pinball Wizard|The Who
Won't Get Fooled Again|The Who
Rock the Casbah|The Clash
Train in Vain (Stand by Me)|The Clash
I Wanna Be Sedated|Ramones
My Way|Sex Pistols
The Passenger|Iggy Pop
Lust For Life|Iggy Pop
Real Wild Child (Wild One)|Iggy Pop
Candy|Iggy Pop
Starman|David Bowie
Space Oddity|David Bowie
Perfect Day|Lou Reed
Vicious|Lou Reed
Dirty Blvd.|Lou Reed
Black|Pearl Jam
Even Flow|Pearl Jam
Jeremy|Pearl Jam
Daughter|Pearl Jam
Shiny Happy People|R.E.M.
The One I Love|R.E.M.
Man On The Moon|R.E.M.
Black Hole Sun|Soundgarden
Fell On Black Days|Soundgarden
Rusty Cage|Soundgarden
Spoonman|Soundgarden
Bulls On Parade|Rage Against the Machine
Guerrilla Radio|Rage Against the Machine
Testify|Rage Against the Machine
Chop Suey!|System of a Down
Toxicity|System of a Down
Aerials|System of a Down
Lonely Day|System of a Down
Bring Me To Life|Evanescence
Going Under|Evanescence
My Immortal|Evanescence
Call Me When You're Sober|Evanescence
505|Arctic Monkeys
I Wanna Be Yours|Arctic Monkeys
Why'd You Only Call Me When You're High?|Arctic Monkeys
The Adults Are Talking|The Strokes
Reptilia|The Strokes
Ode To The Mets|The Strokes
Fell In Love With a Girl|The White Stripes
Icky Thump|The White Stripes
Blue Orchid|The White Stripes
No You Girls|Franz Ferdinand
Do You Want To|Franz Ferdinand
This Fire|Franz Ferdinand
Sex on Fire|Kings of Leon
Use Somebody|Kings of Leon
Wait for Me|Kings of Leon
Pyro|Kings of Leon
Somebody Told Me|The Killers
When You Were Young|The Killers
All These Things That I've Done|The Killers
Stressed Out|Twenty One Pilots
Ride|Twenty One Pilots
Heathens|Twenty One Pilots
Misery Business|Paramore
All I Wanted|Paramore
Decode|Paramore
Still into You|Paramore
In Too Deep|Sum 41
Fat Lip|Sum 41
Pieces|Sum 41
I'm Just a Kid|Simple Plan
Perfect|Simple Plan
I'd Do Anything|Simple Plan
Ça c'est vraiment toi|Téléphone
Le Jour s'est levé|Téléphone
Victoria|Indochine
J't'emmène au vent|Louise Attaque
Les nuits parisiennes|Louise Attaque
Léa|Louise Attaque
Toute cette histoire|Louise Attaque
Lambé An Dro|Matmatah
La fille du chat noir|Matmatah
Les moutons|Matmatah
Lola|Superbus
Dis-moi|BB Brunes
Coups et blessures|BB Brunes
Lalalove You|BB Brunes
Stéréo|BB Brunes
My Name Is Stain|Shaka Ponk
I'm Picky|Shaka Ponk
Respire|Mickey 3D
Every You Every Me|Placebo
Pure Morning|Placebo
The Bitter End|Placebo
Last Resort|Papa Roach
Scars|Papa Roach
Between Angels And Insects|Papa Roach
Wake Up Calling|Papa Roach
Break Stuff|Limp Bizkit
Rollin' (Air Raid Vehicle)|Limp Bizkit
Nookie|Limp Bizkit
Du hast|Rammstein
Sonne|Rammstein
Deutschland|Rammstein
Feuer frei!|Rammstein
Don't Stop Believin'|Journey
Separate Ways (Worlds Apart)|Journey
Who's Crying Now|Journey
Faithfully|Journey
I Want to Know What Love Is|Foreigner
Waiting for a Girl like You|Foreigner
Urgent|Foreigner
Juke Box Hero|Foreigner
Give A Little Bit|Supertramp
The Logical Song|Supertramp
Breakfast In America|Supertramp
Goodbye Stranger|Supertramp
Rosanna|Toto
Georgy Porgy|Toto
I'll Be Over You|Toto
I Can't Dance|Genesis
That's All|Genesis
Invisible Touch|Genesis
Jesus He Knows Me|Genesis
House of the Rising Sun|The Animals
Lola|The Kinks
Sunny Afternoon|The Kinks
All Day And All Of The Night|The Kinks
I'm On Fire|Bruce Springsteen
Dancing In the Dark|Bruce Springsteen
Born in the U.S.A.|Bruce Springsteen
Born to Run|Bruce Springsteen
Eyes Without A Face|Billy Idol
Rebel Yell|Billy Idol
White Wedding|Billy Idol
Flesh For Fantasy|Billy Idol
School's Out|Alice Cooper
Poison|Alice Cooper
No More Mr. Nice Guy|Alice Cooper
Crazy Train|Ozzy Osbourne
No More Tears|Ozzy Osbourne
Mama, I'm Coming Home|Ozzy Osbourne
Mr. Crowley|Ozzy Osbourne
Ace of Spades|Motörhead`},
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
Les Blues Brothers|The Blues Brothers|Everybody Needs Somebody to Love
Star Wars|John Williams|The Imperial March
Star Wars|John Williams|Duel of the Fates
Star Wars|John Williams|Cantina Band
Le Seigneur des anneaux|Enya|May It Be
Le Seigneur des anneaux|Annie Lennox|Into the West
Le Hobbit|Ed Sheeran|I See Fire
Hunger Games|James Newton Howard|The Hanging Tree
Hunger Games|Lorde|Yellow Flicker Beat
Black Panther|Kendrick Lamar|All the Stars
Les Gardiens de la Galaxie|Blue Swede|Hooked on a Feeling
Les Gardiens de la Galaxie|Redbone|Come and Get Your Love
Deadpool|Juice Newton|Angel of the Morning
Deadpool 2|Céline Dion|Ashes
Batman Forever|Seal|Kiss from a Rose
Batman|Danny Elfman|The Batman Theme
The Batman|Michael Giacchino|The Batman
The Dark Knight|Hans Zimmer|Why So Serious?
Man of Steel|Hans Zimmer|Flight
Wonder Woman|Hans Zimmer|Is She with You?
Spider-Man|Danny Elfman|Main Title
Spider-Man|Chad Kroeger|Hero
Oppenheimer|Ludwig Göransson|Can You Hear the Music
Dune|Hans Zimmer|Paul's Dream
Da Vinci Code|Hans Zimmer|Chevaliers de Sangreal
The Holiday|Hans Zimmer|Maestro
Le Dernier Samouraï|Hans Zimmer|A Way of Life
Rain Man|Hans Zimmer|Leaving Wallbrook
Pearl Harbor|Hans Zimmer|Tennessee
Pearl Harbor|Faith Hill|There You'll Be
Danse avec les loups|John Barry|The John Dunbar Theme
Out of Africa|John Barry|Main Title
Moonraker|Shirley Bassey|Moonraker
Goldfinger|Shirley Bassey|Goldfinger
Les diamants sont éternels|Shirley Bassey|Diamonds Are Forever
Vivre et laisser mourir|Wings|Live and Let Die
L'Espion qui m'aimait|Carly Simon|Nobody Does It Better
Dangereusement vôtre|Duran Duran|A View to a Kill
GoldenEye|Tina Turner|GoldenEye
Casino Royale|Chris Cornell|You Know My Name
Spectre|Sam Smith|Writing's on the Wall
Mourir peut attendre|Billie Eilish|No Time to Die
Robin des Bois, prince des voleurs|Bryan Adams|(Everything I Do) I Do It for You
Ghost|The Righteous Brothers|Unchained Melody
Officier et Gentleman|Joe Cocker|Up Where We Belong
Coup de foudre à Notting Hill|Ronan Keating|When You Say Nothing at All
Coup de foudre à Notting Hill|Elvis Costello|She
Love Actually|Craig Armstrong|Glasgow Love Theme
Bridget Jones|Jamie O'Neal|All by Myself
Quatre Mariages et un enterrement|Wet Wet Wet|Love Is All Around
La Cité des anges|Goo Goo Dolls|Iris
The Breakfast Club|Simple Minds|Don't You (Forget About Me)
Karaté Kid|Joe Esposito|You're the Best
Le Flic de Beverly Hills|Harold Faltermeyer|Axel F
Le Flic de Beverly Hills|Glenn Frey|The Heat Is On
Les Goonies|Cyndi Lauper|The Goonies 'R' Good Enough
Top Gun : Maverick|Lady Gaga|Hold My Hand
Drive|College|A Real Hero
Pulp Fiction|Urge Overkill|Girl, You'll Be a Woman Soon
Reservoir Dogs|Stealers Wheel|Stuck in the Middle with You
Kill Bill|Santa Esmeralda|Don't Let Me Be Misunderstood
Django Unchained|Luis Bacalov|Django
Trainspotting|Iggy Pop|Lust for Life
Trainspotting|Underworld|Born Slippy
Requiem for a Dream|Clint Mansell|Lux Aeterna
2001, l'Odyssée de l'espace|Richard Strauss|Also sprach Zarathustra
Apocalypse Now|The Doors|The End
Terminator 2|Guns N' Roses|You Could Be Mine
Terminator|Brad Fiedel|Terminator 2 Theme
Predator|Alan Silvestri|Main Title
Blade Runner|Vangelis|Blade Runner
1492 : Christophe Colomb|Vangelis|Conquest of Paradise
Cinema Paradiso|Ennio Morricone|Love Theme
Et pour quelques dollars de plus|Ennio Morricone|For a Few Dollars More
Pour une poignée de dollars|Ennio Morricone|A Fistful of Dollars
Mon nom est Personne|Ennio Morricone|My Name Is Nobody
Peur sur la ville|Ennio Morricone|Peur sur la ville
Borsalino|Claude Bolling|Borsalino
L'Arnaque|Marvin Hamlisch|The Entertainer
New York, New York|Liza Minnelli|Theme from New York, New York
Cabaret|Liza Minnelli|Cabaret
Chantons sous la pluie|Gene Kelly|Singin' in the Rain
Le Magicien d'Oz|Judy Garland|Over the Rainbow
Diamants sur canapé|Audrey Hepburn|Moon River
La Mélodie du bonheur|Julie Andrews|Do-Re-Mi
West Side Story|Leonard Bernstein|America
Docteur Jivago|Maurice Jarre|Lara's Theme
Lawrence d'Arabie|Maurice Jarre|Overture
Love Story|Francis Lai|Love Story
Un homme et une femme|Francis Lai|Un homme et une femme
Les Parapluies de Cherbourg|Michel Legrand|Les parapluies de Cherbourg
Les Demoiselles de Rochefort|Michel Legrand|Chanson des jumelles
Peau d'âne|Michel Legrand|Recette pour un cake d'amour
L'Affaire Thomas Crown|Noel Harrison|The Windmills of Your Mind
Les Aventures de Rabbi Jacob|Vladimir Cosma|Rabbi Jacob
Le Grand Blond avec une chaussure noire|Vladimir Cosma|Le grand blond avec une chaussure noire
Diva|Vladimir Cosma|Promenade sentimentale
Les Bronzés|Serge Gainsbourg|Sea, Sex and Sun
Le Gendarme de Saint-Tropez|Raymond Lefèvre|Douliou douliou Saint-Tropez
Nikita|Éric Serra|The Dark Side of Time
Le Fabuleux Destin d'Amélie Poulain|Yann Tiersen|La valse d'Amélie
Le Pianiste|Frédéric Chopin|Nocturne No. 20
La Leçon de piano|Michael Nyman|The Heart Asks Pleasure First
La Marche de l'empereur|Émilie Simon|The Frozen World
Bienvenue chez les Ch'tis|Philippe Rombi|Bienvenue chez les Ch'tis
Podium|Claude François|Magnolias for Ever
Slumdog Millionaire|A.R. Rahman|Jai Ho
Moulin Rouge|Christina Aguilera|Lady Marmalade
Chicago|Catherine Zeta-Jones|All That Jazz
Les Misérables|Anne Hathaway|I Dreamed a Dream
Hairspray|Nikki Blonsky|Good Morning Baltimore
Dreamgirls|Beyoncé|Listen
Camp Rock|Demi Lovato|This Is Me
Le Fantôme de l'Opéra|Emmy Rossum|The Phantom of the Opera
The Rocky Horror Picture Show|Richard O'Brien|Time Warp
Flashdance|Michael Sembello|Maniac
Fast and Furious : Tokyo Drift|Teriyaki Boyz|Tokyo Drift
Cinquante Nuances de Grey|Ellie Goulding|Love Me Like You Do
Suicide Squad|Twenty One Pilots|Heathens
Gatsby le Magnifique|Lana Del Rey|Young and Beautiful
Twilight|Paramore|Decode
Gravity|Steven Price|Gravity
Avatar|Leona Lewis|I See You
Edward aux mains d'argent|Danny Elfman|Ice Dance
Beetlejuice|Danny Elfman|Main Titles
Beetlejuice|Harry Belafonte|Day-O
Charlie et la Chocolaterie|Danny Elfman|Wonka's Welcome Song
Maman, j'ai raté l'avion|John Williams|Somewhere in My Memory
Hook|John Williams|The Flight to Neverland
Arrête-moi si tu peux|John Williams|Catch Me If You Can
Dirty Dancing|The Ronettes|Be My Baby
Dirty Dancing|Patrick Swayze|She's Like the Wind
Good Morning, Vietnam|Louis Armstrong|What a Wonderful World
Le Lauréat|Simon & Garfunkel|Mrs. Robinson
Macadam Cowboy|Harry Nilsson|Everybody's Talkin'
Philadelphia|Bruce Springsteen|Streets of Philadelphia
Esprits rebelles|Coolio|Gangsta's Paradise
Emmanuelle|Pierre Bachelet|Emmanuelle
Shaft|Isaac Hayes|Theme from Shaft
Saw|Charlie Clouser|Hello Zepp
Les Dents de la mer|John Williams|Main Title (Theme from Jaws)
Fast and Furious|Don Omar|Danza Kuduro
Wayne's World|Queen|Bohemian Rhapsody
Joker|Hildur Guðnadóttir|Bathroom Dance
Tigre et Dragon|Yo-Yo Ma|The Eternal Vow
Furyo|Ryuichi Sakamoto|Merry Christmas Mr. Lawrence
Braveheart|James Horner|For the Love of a Princess
Troie|Josh Groban|Remember Me
Sexe Intentions|The Verve|Bitter Sweet Symphony
American Pie|James|Laid
Napoléon Dynamite|Jamiroquai|Canned Heat
Call Me by Your Name|Sufjan Stevens|Mystery of Love
Juno|The Moldy Peaches|Anyone Else But You
Once|Glen Hansard|Falling Slowly`},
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
Balorda nostalgia|Olly
Sempre, Sempre|Al Bano
Gli altri siamo noi|Umberto Tozzi
Innamorati|Toto Cutugno
La mia musica|Toto Cutugno
Donna, donna mia|Toto Cutugno
Svalutation|Adriano Celentano
Cosa sarà|Lucio Dalla
Ancora tu|Lucio Battisti
La collina dei ciliegi|Lucio Battisti
I giardini di marzo|Lucio Battisti
E penso a te|Lucio Battisti
Rossa Mela Della Sera|Zucchero
Città vuota|Mina
I Maschi|Gianna Nannini
Latin Lover|Gianna Nannini
Ogni volta|Vasco Rossi
La Cura|Franco Battiato
Radio Varsavia|Franco Battiato
Solo Tu|Matia Bazar
Nord sud ovest est|883
Come mai|883
O Forse Sei Tu|Elisa
Ancora Qui|Elisa
Beggin'|Måneskin
I wanna be your slave|Måneskin
Honey (are u coming?)|Måneskin
The loneliest|Måneskin
Sempre / jamais|Mahmood
Il mondo prima di te|Annalisa
Tribale|ELODIE
Un ragazzo una ragazza|The Kolors
Pronto come va|The Kolors
KARMA|The Kolors
La dolce vita|Fedez
Male necessario|Fedez
Sorry Scusa Lo Siento|Pinguini Tattici Nucleari
Amaro|Pinguini Tattici Nucleari
Non vale|Marco Mengoni
Giornate perse|Marco Mengoni
Guerriero|Marco Mengoni
Bella davvero|Ultimo
Altrove|Ultimo
Pianeti|Ultimo
Romantica|Ultimo
Nostalgia|Blanco
Notti In Bianco|Blanco
Sottogonna|Blanco
Questo piccolo grande amore|Claudio Baglioni
Che fantastica storia è la vita|Antonello Venditti
Rimmel|Francesco De Gregori
Buonanotte Fiorellino|Francesco De Gregori
Bocca di rosa|Fabrizio De André
Bambina|Pino Daniele
Sparring Partner|Paolo Conte
Max|Paolo Conte
Era già tutto previsto|Riccardo Cocciante
Margherita|Riccardo Cocciante
Un nuovo bacio|Gigi D'Alessio
Laura no està|Nek
Sei solo tu|Nek
Cosa Resterà Degli Anni 80|Raf
Sei La Piu Bella Del Mondo|Raf
Bla Bla Bla|Gigi D'Agostino
L'Amour Toujours|Gigi D'Agostino
La Passion|Gigi D'Agostino
La bambola|Patty Pravo
Pensiero stupendo|Patty Pravo
Non sono una signora|Loredana Bertè
J'adore Venise|Loredana Bertè
Sognami|Biagio Antonacci
Non vivo più senza te|Biagio Antonacci
GreyGoose|Cesare Cremonini
Ora che non ho più te|Cesare Cremonini
Amore e Capoeira|Takagi & Ketra
Shimmy shimmy|Takagi & Ketra
Tropicana|BoomDaBash
Mambo Salentino|BoomDaBash
OH MA|Rocco Hunt
Caramello|Rocco Hunt
Ti volevo dedicare|Rocco Hunt
I p' me, tu p' te|Geolier
Phantom|Geolier
081|Geolier
Canzone d'amore|Geolier
Canto d'amore (con Marco Mengoni)|Angelina Mango
Piccola e fragile|Drupi
Vado via|Drupi
Dettagli|Ornella Vanoni
L'appuntamento|Ornella Vanoni
E Così Per Non Morire|Ornella Vanoni
Non guardarmi così|Sfera Ebbasta
Sola|Sfera Ebbasta
800 cv|Sfera Ebbasta
La tua canzone|Coez
Alta marea|Coez
Lovebars|Coez
Summer Funk|Francesco Gabbani
Occidentali's Karma|Francesco Gabbani
Non mi avete fatto niente|Ermal Meta
La notte|Arisa
Parafulmini|Giorgia
Diamanti|Giorgia
Storie brevi|Tananai
Booster|Tananai
Baby goddamn|Tananai
Ovunque Sarai|Irama
Nera|Irama`},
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
Mary Poppins|Julie Andrews|Supercalifragilisticexpialidocious
Le Roi lion|Hans Zimmer|This Land
La Reine des neiges 2|Idina Menzel|Into the Unknown
La Reine des neiges|Kristen Bell|Do You Want to Build a Snowman?
La Reine des neiges|Josh Gad|In Summer
Vaiana 2|Auli'i Cravalho|Beyond
Encanto|Jessica Darrow|Surface Pressure
Mulan|Donny Osmond|I'll Make a Man Out of You
Mulan|Christina Aguilera|Reflection
Tarzan|Phil Collins|Son of Man
Hercule|Michael Bolton|Go the Distance
Hercule|Susan Egan|I Won't Say (I'm in Love)
Le Bossu de Notre-Dame|All-4-One|Someday
La Belle et la Bête|Céline Dion|Beauty and the Beast
La Belle et la Bête|Angela Lansbury|Be Our Guest
Cendrillon|Ilene Woods|A Dream Is a Wish Your Heart Makes
La Belle au bois dormant|Mary Costa|Once Upon a Dream
Robin des Bois|Roger Miller|Whistle Stop
Robin des Bois|Roger Miller|Oo-De-Lally
La Princesse et la Grenouille|Anika Noni Rose|Almost There
Raiponce|Mandy Moore|When Will My Life Begin
Wish|Ariana DeBose|This Wish
Rebelle|Julie Fowlis|Touch the Sky
Cars|Sheryl Crow|Real Gone
WALL-E|Michael Crawford|Put On Your Sunday Clothes
Shrek|Rufus Wainwright|Hallelujah
Shrek 2|Counting Crows|Accidentally in Love
Shrek|The Proclaimers|I'm on My Way
Moi, moche et méchant|Pharrell Williams|Despicable Me
Moi, moche et méchant 3|Pharrell Williams|Yellow Light
Les Trolls|Anna Kendrick|True Colors
Les Trolls 2|SZA|The Other Side
Spider-Man : New Generation|Blackway|What's Up Danger
Spider-Man : Across the Spider-Verse|Metro Boomin|Annihilate
Super Mario Bros. le film|Jack Black|Peaches
Happy Feet|Gia Farrell|Hit Me Up
Le Pôle Express|Josh Groban|Believe
Spirit, l'étalon des plaines|Bryan Adams|Here I Am
La Route d'Eldorado|Elton John|El Dorado
Fievel et le Nouveau Monde|Linda Ronstadt|Somewhere Out There
Corpse Bride|Danny Elfman|Remains of the Day
Coraline|Bruno Coulais|Exploration
Le Chant de la mer|Nolwenn Leroy|La chanson de la mer
Astérix : Le Domaine des dieux|Sabrina|Boys
KPop Demon Hunters|HUNTR/X|How It's Done
KPop Demon Hunters|Saja Boys|Soda Pop
KPop Demon Hunters|Saja Boys|Your Idol
KPop Demon Hunters|TWICE|Takedown
Arcane|Stromae|Ma Meilleure Ennemie
Arcane|Sting|What Could Have Been
Phinéas et Ferb|Bowling for Soup|Today Is Gonna Be a Great Day
Kim Possible|Christina Milian|Call Me, Beep Me!
Barbapapa|Ricet Barrier|Barbapapa
Petit Ours Brun|Petit Ours Brun|Petit Ours Brun
Trotro|Trotro|L'âne Trotro`},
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
One Piece Film Red|Ado|New Genesis
Naruto Shippuden|KANA-BOON|Silhouette
Naruto Shippuden|Ikimono Gakari|Blue Bird
Naruto|FLOW|GO!!!
L'Attaque des Titans|SiM|The Rumbling
L'Attaque des Titans|Hiroyuki Sawano|YouSeeBIGGIRL/T:T
Jujutsu Kaisen|Tatsuya Kitani|Where Our Blue Is
Jujutsu Kaisen|ALI|LOST IN PARADISE
Jujutsu Kaisen 0|King Gnu|Ichizu
Chainsaw Man|Kenshi Yonezu|IRIS OUT
Chainsaw Man|Vaundy|CHAINSAW BLOOD
My Hero Academia|Porno Graffitti|THE DAY
My Hero Academia|UVERworld|ODD FUTURE
My Hero Academia|Yuki Hayashi|You Say Run
One Piece Film Red|Ado|Tot Musica
Bleach|Aqua Timez|Alones
Bleach|Shiro Sagisu|Number One
Death Note|Maximum The Hormone|What's Up, People?!
Death Note|Nightmare|Alumina
Fullmetal Alchemist|Asian Kung-Fu Generation|Rewrite
Fullmetal Alchemist|L'Arc~en~Ciel|READY STEADY GO
Fullmetal Alchemist|Porno Graffitti|Melissa
Fullmetal Alchemist: Brotherhood|Sid|Rain
Fullmetal Alchemist: Brotherhood|Nico Touches the Walls|Hologram
Tokyo Ghoul:re|Cö shu Nie|asphyxia
Cowboy Bebop|The Seatbelts|The Real Folk Blues
Evangelion|Hikaru Utada|One Last Kiss
Evangelion|Hikaru Utada|Beautiful World
Sword Art Online|Eir Aoi|INNOCENCE
Sword Art Online|LiSA|ADAMAS
Sword Art Online|Haruka Tomatsu|courage
Hunter × Hunter|Yuzu|REASON
Haikyū!!|SPYAIR|I'm a Believer
Haikyū!!|SPYAIR|Orange
Gintama|SPYAIR|Samurai Heart
Blue Lock|UNISON SQUARE GARDEN|Chaos ga Kiwamaru
Tokyo Revengers|Official HIGE DANdism|Cry Baby
Spy × Family|Gen Hoshino|Comedy
Spy × Family|Ado|Kura Kura
Oshi no Ko|Queen Bee|Mephisto
Oshi no Ko|GEMN|Fatal
Frieren|milet|Anytime Anywhere
Dandadan|Zutomayo|TAIDADA
Dandadan|AiNA THE END|On the Way
Sakamoto Days|Vaundy|Run Sakamoto Run
Kaiju No. 8|YUNGBLUD|Abyss
Kaiju No. 8|OneRepublic|Nobody
Solo Leveling|Hiroyuki Sawano|DARK ARIA
Mob Psycho 100|MOB CHOIR|99
Cyberpunk: Edgerunners|Rosa Walton|I Really Want to Stay at Your House
Cyberpunk: Edgerunners|Franz Ferdinand|This Fffire
JoJo's Bizarre Adventure|Yes|Roundabout
JoJo's Bizarre Adventure|Yugo Kanno|Il vento d'oro
JoJo's Bizarre Adventure|Coda|BLOODY STREAM
Serial Experiments Lain|Bôa|Duvet
Noragami|THE ORAL CIGARETTES|Kyouran Hey Kids!!
Hellsing|Yasushi Ishii|Logos Naki World
Puella Magi Madoka Magica|ClariS|Connect
Anohana|Galileo Galilei|Aoi Shiori
Violet Evergarden|TRUE|Sincerely
Clannad|Lia|Toki wo Kizamu Uta
Overlord|OxT|Clattanoia
KonoSuba|Machico|fantastic dreamer
Détective Conan|Katsuo Ohno|Detective Conan Main Theme
Kenshin le vagabond|T.M.Revolution|HEART OF SWORD
Great Teacher Onizuka|L'Arc~en~Ciel|Driver's High
Beck|Beat Crusaders|HIT IN THE USA
Samurai Champloo|Nujabes|Battlecry
Samurai Champloo|Minmi|Shiki no Uta
Initial D|Dave Rodgers|Deja Vu
Initial D|m.o.v.e|Gamble Rumble
Initial D|Manuel|Gas Gas Gas
Akira|Geinoh Yamashirogumi|Kaneda
Le Garçon et le Héron|Kenshi Yonezu|Spinning Globe
Your Name.|RADWIMPS|Nandemonaiya
Your Name.|RADWIMPS|Sparkle
Arrietty, le petit monde des chapardeurs|Cécile Corbel|Arrietty's Song
Dragon Ball Z|Hironobu Kageyama|CHA-LA HEAD-CHA-LA
Dragon Ball Z|Hironobu Kageyama|We Gotta Power
Dragon Ball|Hiroki Takahashi|Makafushigi Adventure!
Dragon Ball Super|Kazuya Yoshii|Chozetsu Dynamic!
Pokémon|Jason Paige|Pokémon Theme
Ken le Survivant|Crystal King|Ai wo Torimodose!!
Nicky Larson|TM NETWORK|Get Wild
Yū Yū Hakusho|Matsuko Mawatari|Hohoemi no Bakudan
Card Captor Sakura|Maaya Sakamoto|Platinum
Nana|Anna Tsuchiya|rose
Soul Eater|T.M.Revolution|resonance`},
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
Dance to the Music|Sly & The Family Stone
The Winner Takes It All|ABBA
Lay All Your Love On Me|ABBA
Mamma Mia|ABBA
Super Trouper|ABBA
How Deep Is Your Love|Bee Gees
More Than A Woman|Bee Gees
Tragedy|Bee Gees
Sunny|Boney M.
Ma Baker|Boney M.
On The Radio|Donna Summer
MacArthur Park|Donna Summer
Never Can Say Goodbye|Gloria Gaynor
I Am What I Am|Gloria Gaynor
I Want Your Love|Chic
Dance, Dance, Dance (Yowsah, Yowsah, Yowsah)|Chic
Thinking of You|Sister Sledge
He's the Greatest Dancer|Sister Sledge
Reasons|Earth, Wind & Fire
Fantasy|Earth, Wind & Fire
Jungle Boogie|Kool & The Gang
Sexual Healing|Marvin Gaye
Distant Lover|Marvin Gaye
Don't Stop 'Til You Get Enough|Michael Jackson
I'm Coming Out|Diana Ross
The Boss|Diana Ross
You Can't Hurry Love|The Supremes
Where Did Our Love Go|The Supremes
Baby Love|The Supremes
Just My Imagination (Running Away With Me)|The Temptations
I Can't Help Myself (Sugar Pie, Honey Bunch)|Four Tops
Reach Out I'll Be There|Four Tops
(You Make Me Feel Like) A Natural Woman|Aretha Franklin
Try a Little Tenderness|Otis Redding
These Arms of Mine|Otis Redding
The Right Time|Ray Charles
Use Me|Bill Withers
Lean on Me|Bill Withers
Grandma's Hands|Bill Withers
Can't Get Enough Of Your Love, Babe|Barry White
Never Gonna Give You Up|Barry White
Let The Music Play|Barry White
You're The First, The Last, My Everything|Barry White
Let's Stay Together|Al Green
How Can You Mend a Broken Heart|Al Green
Love and Happiness|Al Green
Tired of Being Alone|Al Green
Simply Beautiful|Al Green
I'd Rather Go Blind|Etta James
At Last|Etta James
A Sunday Kind Of Love|Etta James
Something's Got A Hold On Me|Etta James
I Just Want To Make Love To You|Etta James
Feeling Good|Nina Simone
I Put A Spell On You|Nina Simone
Don't Let Me Be Misunderstood|Nina Simone
A Change Is Gonna Come|Sam Cooke
Bring It On Home to Me|Sam Cooke
Twistin' the Night Away|Sam Cooke
Cupid|Sam Cooke
Nothing Can Change This Love|Sam Cooke
Superfly|Curtis Mayfield
So in Love|Curtis Mayfield
The Makings of You|Curtis Mayfield
Freddie's Dead|Curtis Mayfield
Theme From Shaft|Isaac Hayes
Just an Illusion|Imagination
Body Talk|Imagination
Music and Lights|Imagination
In the Heat of the Night|Imagination
I'm So Excited|The Pointer Sisters
Automatic|The Pointer Sisters
Fire|The Pointer Sisters
Breezin'|George Benson
On Broadway|George Benson
Nothing's Gonna Change My Love for You|George Benson
Give It To Me Baby|Rick James
Mary Jane|Rick James
Fire And Desire|Rick James
When Doves Cry|Prince
Let's Go Crazy|Prince
Supernature|Cerrone
Give Me Love|Cerrone
Hands Up|Ottawan
T'es OK, T'es Bath, T'es In|Ottawan
Don't Let Me Be Misunderstood|Santa Esmeralda
Knock On Wood|Amii Stewart
I'm Every Woman|Chaka Khan
I Feel for You|Chaka Khan
Boogie's in My Soul|Chaka Khan
Through the Fire|Chaka Khan
Disco Inferno|The Trammps
All Night Long (All Night)|Lionel Richie
Hello|Lionel Richie
Stuck On You|Lionel Richie
Say You, Say Me|Lionel Richie
You Are|Lionel Richie
Blame It on the Boogie|The Jacksons
Can You Feel It|The Jacksons
Show You the Way to Go|The Jacksons
Give It Up|Kc & The Sunshine Band
Please Don't Go|Kc & The Sunshine Band
Keep It Comin' Love|Kc & The Sunshine Band
Every 1's a Winner|Hot Chocolate
Killing Me Softly With His Song|Roberta Flack
Where Is the Love|Roberta Flack
The First Time Ever I Saw Your Face|Roberta Flack
Feel Like Makin' Love|Roberta Flack
The Closer I Get to You|Roberta Flack
Back Stabbers|The O'Jays
Between the Sheets|The Isley Brothers
This Magic Moment|Ben E. King
Spanish Harlem|Ben E. King
Fever|Ben E. King
When a Man Loves a Woman|Percy Sledge
The Dark End of the Street|Percy Sledge
Land of 1000 Dances|Wilson Pickett
In the Midnight Hour|Wilson Pickett
Walk on By|Dionne Warwick
I Say a Little Prayer|Dionne Warwick
Deja Vu|Dionne Warwick
I Will Always Love You|Whitney Houston
I Have Nothing|Whitney Houston
Caribbean Queen (No More Love On the Run)|Billy Ocean
Love Really Hurts Without You|Billy Ocean
Get Outta My Dreams, Get Into My Car|Billy Ocean
When the Going Gets Tough, The Tough Get Going|Billy Ocean
Suddenly|Billy Ocean
You Know I'm No Good|Amy Winehouse
Love Is A Losing Game|Amy Winehouse
Tears Dry On Their Own|Amy Winehouse
Virtual Insanity|Jamiroquai
Cosmic Girl|Jamiroquai
Canned Heat|Jamiroquai
Little L|Jamiroquai
Seven Days in Sunny June|Jamiroquai
I Need A Dollar|Aloe Blacc
The Man|Aloe Blacc`},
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
Scatman|Scatman John
Memories|David Guetta
Gone Gone Gone|David Guetta
My Only Vice|Justice
Neverender|Justice
The Nights|Avicii
Waiting For Love|Avicii
This Is What You Came For|Calvin Harris
Outside|Calvin Harris
I Need Your Love|Calvin Harris
In the Name of Love|Martin Garrix
This Dream Of You|Martin Garrix
Scared to Be Lonely|Martin Garrix
Moth To A Flame|Swedish House Mafia
Happiness Is So Sad|Swedish House Mafia
Save The World|Swedish House Mafia
Hot In It|Tiësto
Ritual|Tiësto
Red Lights|Tiësto
Rock This Party (Everybody Dance Now)|Bob Sinclar
Do It Right|Martin Solveig
All Stars|Martin Solveig
Juliet & Romeo|Martin Solveig
Intoxicated|Martin Solveig
Feeling for You|Cassius
Toop Toop|Cassius
Brass Band|Etienne de Crécy
Am I Wrong|Etienne de Crécy
You|Etienne de Crécy
The Man With The Red Face|Laurent Garnier
Playground Love|Air
Extreme Ways|Moby
Breathe|The Prodigy
Omen|The Prodigy
Go|The Chemical Brothers
Piku|The Chemical Brothers
God Is a DJ|Faithless
Born Slippy (Nuxx)|Underworld
Dark And Long|Underworld
Where's Your Head At|Basement Jaxx
The Riddle|Gigi D'Agostino
Cinema|Benny Benassi
We Are Mirage|Eric Prydz
Pjanoo|Eric Prydz
Opus|Eric Prydz
Proper Education|Eric Prydz
Escape|Deadmau5
Science|Deadmau5
Make It Bun Dem|Skrillex
Bangarang|Skrillex
First of the Year (Equinox)|Skrillex
Heartbroken|Diplo
Would U Still Love Me|Diplo
Know U Don't|Diplo
Let Me Love You|DJ Snake
Turn Down for What|DJ Snake
Loco Contigo|DJ Snake
You Know You Like It|DJ Snake
Stole the Show|Kygo
Higher Love|Kygo
Alone|Alan Walker
The Spectre|Alan Walker
Darkside|Alan Walker
Lily|Alan Walker
I Want You To Know|ZEDD
365|ZEDD
Roses|The Chainsmokers
Don't Let Me Down|The Chainsmokers
The Middle|The Chainsmokers
Miles On It|Marshmello
One Thing Right|Marshmello
Silence|Marshmello
El Merengue|Marshmello
Sugar|Robin Schulz
Speechless|Robin Schulz
Eines Tages|Robin Schulz
In Your Eyes|Robin Schulz
Where Are You Now|Lost Frequencies
Are You With Me|Lost Frequencies
Reality|Lost Frequencies
Black Friday (pretty like the sun)|Lost Frequencies
Four To The Floor|Ofenbach
Set Me Free (Hangin' On)|Ofenbach
Overdrive|Ofenbach
Be Mine|Ofenbach
This Girl|Kungs
Get Away|Kungs
All Night Long|Kungs
Goodbye|Feder
Loto|Feder
Lordly|Feder
Call Me Papi|Feder
early breeze|Petit Biscuit
Sunset Lover|Petit Biscuit
Alone|Petit Biscuit
Odd Look|Kavinsky
Outro|M83
Wait|M83
Solitude|M83
Lost in the Fire|Gesaffelstein
Opr|Gesaffelstein
Aleph|Gesaffelstein
Poison Lips|Vitalic
My Friend Dario|Vitalic
Stamina|Vitalic
Poney Part 1|Vitalic
Victory Lap|Fred again..
Marea (we've lost dancing)|Fred again..
Lights Burn Dimmer|Fred again..
Staring At The Sun|Fisher
Atmosphere|Fisher
Favour|Fisher
Starry Night|Peggy Gou
Paradise|Meduza
Piece of Your Love|Meduza
Tell It To My Heart|Meduza
Bad Memories|Meduza
Cosmic Stardust Disco|Purple Disco Machine
Substitution|Purple Disco Machine
Hypnotized|Purple Disco Machine
Something On My Mind|Purple Disco Machine
U Remind Me|Joel Corry
Out out|Joel Corry
BED|Joel Corry
White Noise|Disclosure
Magnets|Disclosure
Help Me Lose My Mind|Disclosure
Never Be Like You|Flume
Drop The Game|Flume
The Difference|Flume
Jubel|Klingande
Pumped Up|Klingande
Hide Away|Synapson
All in You|Synapson
Djon maya maï|Synapson
Fireball|Synapson
Fade Out Lines|The Avener
Porque Te Vas|The Avener
Porto|Worakls
Rome Is Burning|Worakls
Salzburg|Worakls
Entrudo|Worakls
Diamond Veins|French 79
Lovin' Feeling|French 79
Colors Collide|French 79
Love Among the Sailors|French 79
The Model|Kraftwerk
The Robots|Kraftwerk
Équinoxe, Pt. 5|Jean-Michel Jarre
Here She Comes Again|Röyksopp
Eple|Röyksopp
All Night|Parov Stelar
Booty Swing|Parov Stelar
Step Two|Parov Stelar
Black Lilies|Parov Stelar
Down The Road|C2C
Happy|C2C
Delta|C2C
The Cell|C2C
Trans Boulogne Express|Birdy Nam Nam
Abbesses|Birdy Nam Nam
Que Sera|Wax Tailor
Ungodly Fruit|Wax Tailor
Seize The Day|Wax Tailor
This Train|Wax Tailor
Baby I'm Yours|Breakbot
Je t'aime encore|Yelle
Move Your Body|Eiffel 65
We Like To Party! (The Vengabus)|Vengaboys
Up & Down|Vengaboys
Mr. Vain|Culture Beat
Be My Lover|La Bouche
Sweet Dreams|La Bouche
Get Up (Before The Night Is Over)|Technotronic
The Logical Song|Scooter
Heart Attack|Scooter
Nessaja|Scooter
9Pm (Till I Come)|ATB
Your Love (9PM)|ATB
Hold You|ATB
Ecstasy|ATB
Azure|Paul Kalkbrenner
Sky and Sand|Paul Kalkbrenner
Time To Dance|Paul Kalkbrenner
No Money|Galantis
Runaway (U & I)|Galantis
Heartbreak Anthem|Galantis
Peanut Butter Jelly|Galantis
Rather Be|Clean Bandit
Symphony|Clean Bandit
Rockabye|Clean Bandit
Solo|Clean Bandit
Dracula|Tame Impala
The Less I Know The Better|Tame Impala
Anthropology|Vladimir Cauchemar
Bellatores|Vladimir Cauchemar
Aulos|Vladimir Cauchemar
EYES|The Blaze
Territory|The Blaze
DUST|The Blaze`},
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
Temperature|Sean Paul
She Wolf|Shakira
El Perdón|Enrique Iglesias
I Like It|Enrique Iglesias
Subeme la radio|Enrique Iglesias
No Me Doy Por Vencido|Luis Fonsi
Imposible|Luis Fonsi
Aqui Estoy Yo|Luis Fonsi
Rompe|Daddy Yankee
Lo Que Pasó, Pasó|Daddy Yankee
Dile|Don Omar
Salió El Sol|Don Omar
Bandoleros|Don Omar
Taboo|Don Omar
EoO|Bad Bunny
NUEVAYoL|Bad Bunny
BAILE INoLVIDABLE|Bad Bunny
La canción|J Balvin
Si Tu Novio Te Deja Sola|J Balvin
Azul|J Balvin
AGUA|Maluma
Según Quién|Maluma
Borro Cassette|Maluma
Si Antes Te Hubiera Conocido|KAROL G
TQG|KAROL G
Matadora|KAROL G
Dile Que Tu Me Quieres|Ozuna
Una Locura|Ozuna
Tú Foto|Ozuna
Malas Ideas|Ozuna
Qué Pasaría...|Rauw Alejandro
Todo De Ti|Rauw Alejandro
La Perla|ROSALÍA
BESO|ROSALÍA
Berghain|ROSALÍA
Ella Y Yo|Aventura
Volví|Aventura
Un Beso|Aventura
Imitadora|Romeo Santos
Dardos|Romeo Santos
Eres Mía|Romeo Santos
Flor Pálida|Marc Anthony
Ahora Quien|Marc Anthony
Tu Amor Me Hace Bien|Marc Anthony
Robarte un Beso|Carlos Vives
Canción Bonita|Carlos Vives
Es Por Ti|Juanes
A Dios Le Pido|Juanes
Nada Valgo Sin Tu Amor|Juanes
Oye Mi Amor|Maná
Mariposa Traicionera|Maná
Clavado en Un Bar|Maná
En El Muelle de San Blas|Maná
Bongo Bong|Manu Chao
Je ne t'aime plus|Manu Chao
La Negra Tiene Tumbao|Celia Cruz
Rie y Llora|Celia Cruz
Mil Años|Gipsy Kings
Vicenta|Buena Vista Social Club
Dos Gardenias|Buena Vista Social Club
Lágrimas Negras|Buena Vista Social Club
Guajira guantanamera|Compay Segundo
Chan chan|Compay Segundo
Black Magic Woman|Santana
Don't Wanna Lose You|Gloria Estefan
Timber|Pitbull
Give Me Everything|Pitbull
Fireball|Pitbull
Rakata|Wisin & Yandel
Noche De Sexo|Wisin & Yandel
Me Estas Tentando|Wisin & Yandel
Pam Pam|Wisin & Yandel
X|Nicky Jam
El Amante|Nicky Jam
En La Cama|Nicky Jam
Pepas|Farruko
Yapaque|Farruko
Cositas Que Haciamos|Farruko
Passion Whine|Farruko
Pareja Del Año|Sebastian Yatra
Tacones Rojos|Sebastian Yatra
Vagabundo|Sebastian Yatra
SUTRA|Sebastian Yatra
BEBÉ|Camilo
La Mitad|Camilo
El Mismo Aire|Camilo
Alaska|Camilo
LUNA|Feid
Romansexx del Ruido|Feid
La graciosa|Quevedo
Columbia|Quevedo
Vista al mar|Quevedo
Te Imagino|Myke Towers
Carita feliz|Myke Towers
LALA|Myke Towers
Tremendo Desastre|Myke Towers
Downtown|Anitta
Envolver|Anitta
Touch & Go|Anitta
Fugidinha|Michel Teló
Bala Alojada|Gusttavo Lima
Balada|Gusttavo Lima
Cep Novo|Gusttavo Lima
Mala dos Porta-Mala|Gusttavo Lima
Magalenha|Sergio Mendes
Desafinado|Antônio Carlos Jobim
Wave|Antônio Carlos Jobim
Aos Pés da Cruz|Gilberto Gil
Toda Menina Baiana|Gilberto Gil
Milagre|Gilberto Gil
Ive Brussell|Jorge Ben Jor
Mas, Que Nada!|Jorge Ben Jor
Chove Chuva|Jorge Ben Jor
Amiga da Minha Mulher|Seu Jorge
Felicidade|Seu Jorge
Burguesinha|Seu Jorge
Could You Be Loved|Bob Marley & The Wailers
Is This Love|Bob Marley & The Wailers
Three Little Birds|Bob Marley & The Wailers
Jamming|Bob Marley & The Wailers
Angel|Shaggy
Boombastic|Shaggy
Hey Sexy Lady|Shaggy
Get Busy|Sean Paul
No Lie|Sean Paul
Like Glue|Sean Paul
Bad Boys|Inner Circle
Sweat (A La La La La Long)|Inner Circle
Games People Play|Inner Circle
Red Red Wine|UB40
(I Can't Help) Falling In Love With You|UB40
Kingston Town|UB40
Reggae Night|Jimmy Cliff
You Can Get It If You Really Want|Jimmy Cliff
Legalize It|Peter Tosh
Johnny B. Goode|Peter Tosh
Reggae Mylitis|Peter Tosh
Sove lanmou|Zouk Machine
Ou Lé|Kassav'
Syé Bwa|Kassav'
A.I.E (A Moun'La)|La Compagnie Créole
Ça fait rire les oiseaux|La Compagnie Créole
Le bal masqué|La Compagnie Créole
Fruit de la passion|Francky Vincent
Vas y Francky c'est Bon|Francky Vincent
Le tourment d'amour|Francky Vincent
Ils veulent nous faire peur|Tiken Jah Fakoly
Human Race|Alpha Blondy
Brigadier Sabari|Alpha Blondy
Ya Rayah|Rachid Taha
Minouche|Rachid Taha
C'est la vie|Khaled
El Arbi|Khaled
Halili|Cheb Mami
El Mismo Sol|Alvaro Soler
La Cintura|Alvaro Soler
Volar|Alvaro Soler
Shower|Becky G
Mamiii|Becky G
Mayores|Becky G
Chanel|Becky G
Sin Sentimientos|Grupo Niche
Una Aventura|Grupo Niche
Cali Pachanguero|Grupo Niche
Busca Por Dentro|Grupo Niche
Lloraras|Oscar D'León
Detalles|Oscar D'León
Oh Qué Será?|Willie Colón
El Gran Varón|Willie Colón
Talento De Televisión|Willie Colón
Idilio|Willie Colón
Suavemente|Elvis Crespo
Tatuaje|Elvis Crespo
Burbujas de Amor|Juan Luis Guerra
Bachata En Fukuoka|Juan Luis Guerra
El Niágara en Bicicleta|Juan Luis Guerra
Las Avispas|Juan Luis Guerra
Ram Pam Pam|NATTI NATASHA
Mayor Que Usted|NATTI NATASHA
Tu Loca|NATTI NATASHA
Mala Vida|Mano Negra
Pas assez de toi|Mano Negra
Senor Matanza|Mano Negra
No Me Enseñaste|Thalia
No Me Acuerdo|Thalia
Desde Esa Noche|Thalia
Corazón Sin Cara|Prince Royce
Rechazame|Prince Royce
El Amor Que Perdimos|Prince Royce
Darte un Beso|Prince Royce
Ni Una Sola Palabra|Paulina Rubio
El Ultimo Adios|Paulina Rubio
Con la Misma Piedra|Julio Iglesias
Hasta Que Me Olvides|Luis Miguel
A Un Paso De La Luna|Ana Mena`},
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
Alerte à Malibu|Jimi Jamison|I'm Always Here
Stranger Things|Metallica|Master of Puppets
Mercredi|The Cramps|Goo Goo Muck
La Famille Addams|Vic Mizzy|The Addams Family Theme
Breaking Bad|Dave Porter|Breaking Bad Main Title Theme
Breaking Bad|Badfinger|Baby Blue
Better Call Saul|Little Barrie|Better Call Saul Main Title Theme
Prison Break|Faf Larage|Pas le temps
House of the Dragon|Ramin Djawadi|The Prince That Was Promised
Chernobyl|Hildur Guðnadóttir|Bridge of Death
Dark|Apparat|Goodbye
The Crown|Hans Zimmer|The Crown Main Title
Bridgerton|Vitamin String Quartet|thank u, next
Bridgerton|Kris Bowers|We Could Form an Attachment
Mad Men|RJD2|A Beautiful Mine
The Wire|Tom Waits|Way Down in the Hole
Boardwalk Empire|The Brian Jonestown Massacre|Straight Up and Down
Six Feet Under|Sia|Breathe Me
True Blood|Jace Everett|Bad Things
Vampire Diaries|The Fray|Never Say Never
Sons of Anarchy|Curtis Stigers|This Life
Grey's Anatomy|Snow Patrol|Chasing Cars
Grey's Anatomy|The Fray|How to Save a Life
Desperate Housewives|Danny Elfman|Desperate Housewives
Gilmore Girls|Carole King|Where You Lead
Les Frères Scott|Gavin DeGraw|I Don't Want to Be
Veronica Mars|The Dandy Warhols|We Used to Be Friends
Gossip Girl|The Pierces|Secret
Euphoria|Labrinth|Forever
Euphoria|Labrinth|Still Don't Know My Name
Euphoria|Labrinth|All for Us
Supernatural|Kansas|Carry On Wayward Son
Suits|Ima Robot|Greenback Boogie
How I Met Your Mother|The Solids|Hey Beautiful
Glee|Glee Cast|Don't Stop Believin'
Cheers|Gary Portnoy|Where Everybody Knows Your Name
Une nounou d'enfer|Ann Hampton Callaway|The Nanny Named Fran
Happy Days|Pratt & McClain|Happy Days
Ma sorcière bien-aimée|Peggy Lee|Bewitched
Batman|Neal Hefti|Batman Theme
Chapeau melon et bottes de cuir|Laurie Johnson|The Avengers
Star Trek|Alexander Courage|Theme from Star Trek
Cosmos 1999|Barry Gray|Space: 1999
Starsky et Hutch|Tom Scott|Gotcha
Starsky et Hutch|Lionel Leroy|Starsky et Hutch
Wonder Woman|Charles Fox|Wonder Woman
New York, police judiciaire|Mike Post|Law & Order
Hill Street Blues|Mike Post|Hill Street Blues
Beverly Hills 90210|John Davis|Beverly Hills 90210
Parker Lewis ne perd jamais|Dennis McCarthy|Parker Lewis
Les Feux de l'amour|Barry De Vorzon|Nadia's Theme
Lost|Michael Giacchino|Life and Death
Fringe|J.J. Abrams|Fringe
Luther|Massive Attack|Paradise Circus
Misfits|The Rapture|Echoes
Ted Lasso|Marcus Mumford|Ted Lasso Theme
Seinfeld|Jonathan Wolff|Seinfeld
Daredevil|John Paesano|Main Title
Loki|Natalie Holt|TVA
Severance|Theodore Shapiro|Main Titles
Yellowstone|Brian Tyler|Yellowstone Theme
Outlander|Bear McCreary|The Skye Boat Song
Black Sails|Bear McCreary|Theme from Black Sails
Battlestar Galactica|Bear McCreary|All Along the Watchtower
The Handmaid's Tale|Lesley Gore|You Don't Own Me
American Horror Story|Cesar Davila-Irizarry|American Horror Story Theme
Penny Dreadful|Abel Korzeniowski|Demimonde
The Leftovers|Max Richter|Dona Nobis Pacem
The Leftovers|Iris DeMent|Let the Mystery Be
Fallout|The Ink Spots|I Don't Want to Set the World on Fire
Big Little Lies|Michael Kiwanuka|Cold Little Heart
Derry Girls|The Cranberries|Dreams
Heartstopper|Baby Queen|Colours of You
Hannah Montana|Hannah Montana|The Best of Both Worlds
Soy Luna|Elenco de Soy Luna|Alas
iCarly|Miranda Cosgrove|Leave It All to Me
Les Revenants|Mogwai|Hungry Face
Kaamelott|Alexandre Astier|Kaamelott
Lupin|Mathieu Lamboley|Arsène
Lupin III|Yuji Ohno|Theme from Lupin III
Arsène Lupin|Jacques Dutronc|Gentleman cambrioleur
Thierry la Fronde|Jacques Loussier|Thierry la Fronde
Les Musclés|Les Musclés|La fête au village`},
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
Sonic Adventure 2|Crush 40|Live & Learn
Minecraft|C418|Wet Hands
Minecraft|C418|Mice on Venus
Undertale|Toby Fox|Hopes and Dreams
Deltarune|Toby Fox|Rude Buster
Deltarune|Toby Fox|BIG SHOT
Red Dead Redemption 2|D'Angelo|Unshaken
Cyberpunk 2077|Marcin Przybyłowicz|V
Cyberpunk 2077|Samurai|Never Fade Away
Cyberpunk 2077|Samurai|Chippin' In
Death Stranding|Low Roar|Don't Be So Serious
Death Stranding|CHVRCHES|Death Stranding
Metal Gear Solid V|Midge Ure|The Man Who Sold the World
Metal Gear Solid V|Donna Burke|Sins of the Father
Metal Gear Solid 3|Cynthia Harrell|Snake Eater
Assassin's Creed IV|Brian Tyler|Assassin's Creed IV Black Flag Main Theme
Far Cry 3|Skrillex|Make It Bun Dem
Far Cry 3|M.I.A.|Paper Planes
Grand Theft Auto IV|Michael Hunter|Soviet Connection
Grand Theft Auto : San Andreas|Michael Hunter|Grand Theft Auto: San Andreas Theme
Call of Duty : Zombies|Elena Siegman|115
Call of Duty : Modern Warfare 2|Hans Zimmer|Extraction Point
League of Legends|K/DA|POP/STARS
League of Legends|K/DA|MORE
League of Legends|Lil Nas X|STAR WALKIN'
Fortnite|Marshmello|Happier
Among Us|CG5|Show Yourself
Five Nights at Freddy's|The Living Tombstone|Five Nights at Freddy's
Bendy and the Ink Machine|DAGames|Build Our Machine
Geometry Dash|F-777|Deadlocked
Geometry Dash|Waterflame|Electroman Adventures
Super Meat Boy|Danny Baranowsky|Forest Funk
FTL|Ben Prunty|Space Cruise
Hades|Darren Korb|Good Riddance
Bastion|Darren Korb|Build That Wall
Transistor|Darren Korb|In Circles
Ori and the Blind Forest|Gareth Coker|Ori, Lost in the Storm
Hollow Knight|Christopher Larkin|City of Tears
Hollow Knight : Silksong|Christopher Larkin|Silksong
Cuphead|Kristofer Maddigan|Die House
Fez|Disasterpeace|Adventure
Shovel Knight|Jake Kaufman|Strike the Earth!
Beyond Good & Evil|Christophe Héral|Propaganda
Life Is Strange|Syd Matters|Obstacles
Life Is Strange|Syd Matters|To All of You
Detroit: Become Human|Philip Sheppard|Kara Main Theme
Clair Obscur: Expedition 33|Lorien Testard|Alicia
Final Fantasy VII|Nobuo Uematsu|Aerith's Theme
Final Fantasy XV|Florence + the Machine|Stand by Me
Final Fantasy X|Rikki|Suteki da ne
Kingdom Hearts III|Hikaru Utada|Face My Fears
Chrono Trigger|Yasunori Mitsuda|Corridors of Time
Chrono Cross|Yasunori Mitsuda|Scars of Time
Persona 5|Lyn|Life Will Change
Persona 5|Lyn|Beneath the Mask
Persona 4|Shihoko Hirata|Reach Out to the Truth
Persona 3|Yumi Kawamura|Burn My Dread
NieR|Keiichi Okabe|Song of the Ancients
Dark Souls|Motoi Sakuraba|Gwyn, Lord of Cinder
Resident Evil 7|Michael A. Levine|Go Tell Aunt Rhody
Silent Hill 2|Akira Yamaoka|Theme of Laura
Sonic the Hedgehog|Masato Nakamura|Green Hill Zone
Sonic Adventure|Crush 40|Open Your Heart
Sonic Heroes|Crush 40|Sonic Heroes
Sonic Forces|Hoobastank|Fist Bump
Crazy Taxi|The Offspring|All I Want
Tony Hawk's Pro Skater|Goldfinger|Superman
Tony Hawk's Pro Skater 2|Rage Against the Machine|Guerrilla Radio
FIFA 98|Blur|Song 2
FIFA 11|Martin Solveig|Hello
FIFA 13|Imagine Dragons|On Top of the World
FIFA 14|John Newman|Love Me Again
Coupe du monde de la FIFA 2010|K'naan|Wavin' Flag
Need for Speed : Underground|Lil Jon|Get Low
Burnout Paradise|Guns N' Roses|Paradise City
Guitar Hero III|DragonForce|Through the Fire and Flames
Just Dance|Kat DeLuna|Whine Up
SimCity|Chris Tilton|SimCity Theme
Plants vs. Zombies|Laura Shigihara|Zombies on Your Lawn
World of Warcraft|Jason Hayes|Legends of Azeroth
World of Warcraft|Russell Brower|Invincible
Diablo II|Matt Uelmen|Tristram
StarCraft|Glenn Stafford|Terran One
Command & Conquer : Alerte rouge|Frank Klepacki|Hell March
Fallout 3|The Ink Spots|I Don't Want to Set the World on Fire
Fallout 4|Inon Zur|Fallout 4 Main Theme
Fallout : New Vegas|Frank Sinatra|Blue Moon
BioShock|Bobby Darin|Beyond the Sea
Skyrim|Malukah|The Dragonborn Comes
Oblivion|Jeremy Soule|Reign of the Septims
The Witcher 3|Percival|Silver for Monsters
Genshin Impact|Yu-Peng Chen|Liyue
Alan Wake|Poets of the Fall|War
Alan Wake 2|Old Gods of Asgard|Herald of Darkness
Control|Old Gods of Asgard|Take Control
Max Payne 2|Poets of the Fall|Late Goodbye
God of War|Bear McCreary|Memories of Mother
The Last of Us Part II|Ashley Johnson|Through the Valley
Devil May Cry 5|Casey Edwards|Devil Trigger
Payday 2|Simon Viklund|Razormind
Hotline Miami|Perturbator|Miami Disco
Sable|Japanese Breakfast|Glider
Undertale|Toby Fox|Bonetrousle
Kerbal Space Program|Kevin MacLeod|Monkeys Spinning Monkeys
Katamari Damacy|Masayuki Tanaka|Katamari on the Rocks
Secret of Mana|Hiroki Kikuta|Fear of the Heavens
Pac-Man|Buckner & Garcia|Pac-Man Fever`},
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
2000 Miles|Pretenders
Mary, Did You Know?|Pentatonix
Hallelujah|Pentatonix
Little Drummer Boy|Pentatonix
Carol of the Bells|Pentatonix
Someday at Christmas|Stevie Wonder
What Christmas Means to Me|Stevie Wonder
This Christmas|Donny Hathaway
Please Come Home for Christmas|Eagles
Merry Christmas Baby|Otis Redding
White Christmas|Otis Redding
White Christmas|The Drifters
Run Rudolph Run|Chuck Berry
Little Saint Nick|The Beach Boys
Rockin' Around the Christmas Tree|Kim Wilde
Frosty the Snowman|The Ronettes
I Saw Mommy Kissing Santa Claus|Jackson 5
I Saw Mommy Kissing Santa Claus|The Ronettes
Give Love on Christmas Day|Jackson 5
Marshmallow World|Darlene Love
A Marshmallow World|Dean Martin
Baby, It's Cold Outside|Dean Martin
Winter Wonderland|Dean Martin
Silver Bells|Dean Martin
Have Yourself a Merry Little Christmas|Frank Sinatra
Have Yourself a Merry Little Christmas|Judy Garland
Santa Claus Is Coming to Town|Mariah Carey
Oh Santa!|Mariah Carey
Holly Jolly Christmas|Michael Bublé
Santa Baby|Michael Bublé
Here Comes Santa Claus|Elvis Presley
Santa Claus Is Back in Town|Elvis Presley
Joy to the World|Nat King Cole
O Holy Night|Céline Dion
Don't Save It All for Christmas Day|Céline Dion
Happy Xmas (War Is Over)|Céline Dion
Santa Claus Llegó a la Ciudad|Luis Miguel
Christmas Tree Farm|Taylor Swift
Merry Christmas|Ed Sheeran
Like It's Christmas|Jonas Brothers
A Nonsense Christmas|Sabrina Carpenter
Wrapped in Red|Kelly Clarkson
Christmas Tree|Lady Gaga
My Only Wish (This Year)|Britney Spears
Merry Christmas, Happy Holidays|*NSYNC
8 Days of Christmas|Destiny's Child
Candy Cane Lane|Sia
Santa's Coming for Us|Sia
Everyday Is Christmas|Sia
You Make It Feel Like Christmas|Gwen Stefani
Last Christmas|Ariana Grande
Christmas Time (Don't Let the Bells End)|The Darkness
I Wish It Could Be Christmas Everyday|Wizzard
Stop the Cavalry|Jona Lewie
Lonely This Christmas|Mud
A Spaceman Came Travelling|Chris de Burgh
I Believe in Father Christmas|Greg Lake
Mistletoe and Wine|Cliff Richard
Saviour's Day|Cliff Richard
Mary's Boy Child / Oh My Lord|Boney M.
Little Drummer Boy|Boney M.
Feliz Navidad|Boney M.
The Power of Love|Frankie Goes to Hollywood
Stay Another Day|East 17
One More Sleep|Leona Lewis
Christmas in Hollis|Run-D.M.C.
Christmas Is All Around|Billy Mack
Merry Christmas (I Don't Want to Fight Tonight)|Ramones
Linus and Lucy|Vince Guaraldi Trio
Christmas Time Is Here|Vince Guaraldi Trio
You're a Mean One, Mr. Grinch|Thurl Ravenscroft
What's This?|Danny Elfman
Where Are You Christmas?|Faith Hill
Believe|Josh Groban
O Holy Night|Josh Groban
Silent Night|Bing Crosby
I'll Be Home for Christmas|Bing Crosby
Do You Hear What I Hear?|Whitney Houston
I Want a Hippopotamus for Christmas|Gayla Peevey
Dominick the Donkey|Lou Monte
Santa Claus Is Coming to Town|Bill Evans
La Fille du Père Noël|Jacques Dutronc
Noël blanc|Dalida
Petit Papa Noël|Dalida
Petit Papa Noël|Roch Voisine
Petit Papa Noël|Les Petits Chanteurs à la Croix de Bois
Noël sans toi|Sylvie Vartan
Le Père Noël et la Petite Fille|Georges Brassens
Douce nuit, sainte nuit|Nana Mouskouri
Minuit, chrétiens|Luciano Pavarotti
Minuit, chrétiens|Tino Rossi
Noël blanc|Tino Rossi
Noël à Jérusalem|Enrico Macias
Les Rois mages|Sheila
Bons baisers de Fort-de-France|La Compagnie Créole
Mon beau sapin|Tino Rossi
Il est né le divin enfant|Annie Lennox
Tu scendi dalle stelle|Andrea Bocelli
Adeste Fideles|Andrea Bocelli
White Christmas|Andrea Bocelli
C'est Noël|Hugues Aufray
La Fille du Père Noël|Clara Luciani
Joyeux Noël|Barbara
Chanson pour Noël|Charles Trenet`}};
