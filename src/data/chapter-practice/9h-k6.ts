import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/9h-k6';

export const chapterSixPractice: ChapterPart[] = [
  {
    id: 'fotos',
    menuLabel: 'Photos',
    titleDe: 'Vier Bilder von der Klassenfahrt',
    titleFr: 'Retrouver la légende de chaque photo',
    image: `${illustrations}/fotos.webp`,
    kursbuch: 'ex. 1 p. 53',
    arbeitsbuch: 'ex. 1 p. 53',
    objective: 'Tu relies un détail de l’image à un témoignage et tu retrouves qui a fait quoi pendant le voyage.',
    rule: {
      title: 'Croiser un détail de l’image avec le texte',
      explanation: 'Repère un objet, un lieu ou une action dans l’image. Cherche ensuite les mots qui racontent le même moment. Un sac peut apparaître sur plusieurs photos. Un siège et une fenêtre de train aident à reconnaître la scène.',
      examples: [
        { label: 'Relier image et légende', rows: [
          { label: 'Ce que je vois', cells: [{ text: 'Des élèves ouvrent le plan d’une ville', lang: 'fr' }] },
          { label: 'L’indice dans la légende', cells: ['Wir suchen das Museum auf dem Stadtplan.'] },
          { label: 'Ce que j’apprends', cells: ['Die Schüler suchen das Museum.'] },
        ], note: 'Le plan permet de choisir la légende. Le texte précise ce que cherchent les élèves.' },
        { label: 'Comprendre une expression', rows: [
          { label: 'Le détail du texte', cells: ['Lina möchte bezahlen, aber sie hat kein Geld mehr.'] },
          { label: 'La même idée en un mot', cells: ['Lina ist pleite.'] },
        ], note: 'Quand un mot est nouveau, cherche à côté une action ou une phrase qui te permet de l’expliquer.' },
      ],
    },
    exercise: {
      title: 'Le carnet de voyage de la classe',
      instruction: 'Observe la planche et lis les messages. Complète les légendes.',
      supportImage: {
        src: `${illustrations}/fotos-planche.webp`,
        alt: 'En haut à gauche, un train et une valise sur le quai. En haut à droite, un élève dort dans un siège de train. En bas à gauche, deux sacs de courses et un portefeuille vide. En bas à droite, un pied dans un plâtre et une peau de banane.',
        caption: 'Les scènes 1 et 2 sont en haut. Les scènes 3 et 4 sont en bas, toujours de gauche à droite.',
        width: 840,
        height: 560,
      },
      context: [
        { label: 'Lina', text: 'Um halb sieben sind wir schon am Bahnhof. Unser Zug fährt erst um sieben.' },
        { label: 'Noé', text: 'Im Zug bin ich sehr müde. Ich schlafe am Fenster.' },
        { label: 'Mila', text: 'In der Altstadt kaufe ich zwei Souvenirs. Jetzt ist mein Portemonnaie leer.' },
        { label: 'Jan', text: 'Auf der Strasse war eine Bananenschale. Jetzt habe ich ein Gipsbein. Auf der Party kann ich nur zuschauen.' },
      ],
      items: [
        { cue: 'Le quai et la valise illustrent le rendez-vous. Où la classe attend-elle d’après Lina ?', sentence: 'Die Klasse wartet am ___.', gaps: [
          { answer: 'Bahnhof', hint: 'Le lieu figure à la fin de la première phrase de Lina.' },
        ] },
        { cue: 'Qui parle de la scène 2 ? Écris le prénom de l’élève qui dort près de la fenêtre.', sentence: '___ schläft im Zug.', gaps: [
          { answer: 'Noé', variants: ['Noe'], hint: 'Cherche le message qui parle de dormir près de la fenêtre.' },
        ] },
        { cue: 'Pourquoi l’élève s’endort-il ? Reprends l’adjectif de son message.', sentence: 'Noé ist im Zug sehr ___.', gaps: [
          { answer: 'müde', hint: 'Le mot signifie « fatigué ». Il explique le lien avec schlafen.' },
        ] },
        { cue: 'Que montre le portefeuille vide de la scène 3 ? Complète le nom de ce qui manque.', sentence: 'Mila hat kein ___ mehr.', gaps: [
          { answer: 'Geld', variants: ['Taschengeld'], hint: 'Son portefeuille est vide après les achats. Cherche le mot allemand pour « argent ».' },
        ] },
        { cue: 'Quelle expression du rappel donne la même information en un mot ?', sentence: 'Nach dem Einkauf ist Mila ___.', gaps: [
          { answer: 'pleite', hint: 'Elle n’a plus d’argent. Le mot utilisé dans le rappel commence par pl-.' },
        ] },
        { cue: 'Dans quel quartier Mila a-t-elle fait ses achats ? Reprends le nom de son message.', sentence: 'Mila kauft die Souvenirs in der ___.', gaps: [
          { answer: 'Altstadt', hint: 'L’endroit est le premier lieu nommé par Mila. C’est la vieille ville.' },
        ] },
        { cue: 'Quel détail de la scène 4 permet de retrouver le message de Jan ? Écris le nom du plâtre à la jambe.', sentence: 'Jan hat jetzt ein ___.', gaps: [
          { answer: 'Gipsbein', hint: 'Le mot est composé de Gips et de Bein.' },
        ] },
        { cue: 'Que voyait-on dans la rue avant que Jan ait un plâtre ? Donne le nom composé.', sentence: 'Auf der Strasse lag eine ___.', gaps: [
          { answer: 'Bananenschale', hint: 'Relis la première phrase de Jan. C’est la peau du fruit.' },
        ] },
        { cue: 'Qui se retrouve avec un portefeuille vide après avoir acheté les souvenirs ?', sentence: 'Das leere Portemonnaie gehört ___.', gaps: [
          { answer: 'Mila', hint: 'Associe les sacs de la scène 3 à la personne qui achète deux souvenirs.' },
        ] },
        { cue: 'À la fête, Jan reste spectateur. Quel verbe du chapitre veut dire « danser » ?', sentence: 'Jan kann auf der Party nicht ___.', gaps: [
          { answer: 'tanzen', hint: 'Après kann, garde le verbe à l’infinitif.' },
        ] },
      ],
    },
  },
  {
    id: 'reiseplan',
    menuLabel: 'Départ',
    titleDe: 'Treffpunkt am Bahnhof',
    titleFr: 'Lire le programme et les règles du voyage',
    image: `${illustrations}/reiseplan.webp`,
    kursbuch: 'ex. 2 p. 54',
    arbeitsbuch: 'ex. 2–3 p. 54',
    objective: 'Tu distingues l’heure du rendez-vous et celle du départ, puis tu repères ce qui est permis, interdit ou obligatoire.',
    rule: {
      title: 'Reconnaître le bon horaire et la bonne règle',
      explanation: 'Dans le programme, Treffpunkt indique où et quand on se retrouve. Abfahrt donne l’heure à laquelle le train part. Dans les règles, dürfen indique ce qui est permis, nicht dürfen ce qui est interdit, et müssen ce qui est obligatoire.',
      examples: [
        { label: 'Lire un horaire', rows: [
          { label: 'On se retrouve', cells: ['Treffpunkt: um 8.10 Uhr am Bahnhof.'] },
          { label: 'Le train part', cells: ['Abfahrt: um 8.32 Uhr.'] },
          { label: 'On rentre', cells: ['Rückreise: Donnerstag.', 'Ankunft: um 17.25 Uhr.'] },
        ], note: 'Rückreise donne le moment du retour. Ankunft indique à quelle heure on arrive.' },
        { label: 'Ce qui est permis ou demandé', rows: [
          { label: 'On a le droit', cells: ['Wir', { text: 'dürfen', tone: 'verb' }, 'Wasser', { text: 'mitnehmen.', tone: 'tail' }] },
          { label: 'C’est interdit', cells: ['Wir', { text: 'dürfen', tone: 'verb' }, 'im Zimmer nicht', { text: 'kochen.', tone: 'tail' }] },
          { label: 'C’est obligatoire', cells: [{ text: 'Ab 22 Uhr', tone: 'time' }, { text: 'müssen', tone: 'verb' }, 'wir leise', { text: 'sein.', tone: 'tail' }] },
        ], note: 'Dans ces phrases, le modal conjugué occupe la deuxième place. Le verbe de l’action reste à l’infinitif et va à la fin.' },
        { label: 'Préparer le sac', rows: [
          { label: 'der Pullover', cells: ['Ich nehme', { text: 'einen Pullover', tone: 'accusative' }, 'mit.'] },
          { label: 'die Flasche', cells: ['Ich nehme', { text: 'eine Flasche', tone: 'accusative' }, 'mit.'] },
        ], note: 'L’objet qu’on emporte est à l’accusatif. Ein devient einen au masculin. Eine garde sa forme au féminin.' },
      ],
      links: [
        { label: 'Dürfen et müssen au présent', href: '/theorie/conjugaison/verbes-de-modalite/#les-verbes-de-modalité-au-présent' },
        { label: 'Placer les deux verbes', href: '/theorie/syntaxe/les-phrases-avec-verbe-de-modalite/' },
      ],
    },
    exercise: {
      title: 'Le programme de la 9A',
      instruction: 'Lis le programme et les règles. Complète les notes de la classe.',
      context: [
        { label: 'Klassenfahrt der 9A', text: 'Mittwoch, 19. Mai. Treffpunkt um 6.30 Uhr am Bahnhof. Abfahrt um 7.00 Uhr. Die Reise kostet 96 Franken. Rückreise am Freitag, 21. Mai. Ankunft um 17.35 Uhr.' },
        { label: 'Regeln der Klasse', text: 'Seid pünktlich am Treffpunkt. Nach dem Essen dürft ihr zu zweit in die Stadt gehen. Allein ist es verboten. Im Zimmer darf man nicht essen. Ab 21.30 Uhr muss es ruhig sein. Für Souvenirs dürft ihr höchstens 25 Franken mitnehmen.' },
        { label: 'Für den Koffer', text: 'der Regenschirm · die Jacke' },
      ],
      items: [
        { cue: 'À 7 heures, le train se met en route. Quel nom désigne ce moment dans le programme ?', sentence: 'Die ___ ist um sieben Uhr.', gaps: [
          { answer: 'Abfahrt', hint: 'Cherche le mot associé à l’heure du train, après l’heure du rendez-vous.' },
        ] },
        { cue: 'À quelle heure faut-il être à la gare ? Écris l’heure du rendez-vous en chiffres.', sentence: 'Die Klasse trifft sich um ___ Uhr.', gaps: [
          { answer: '6.30', variants: ['6:30', '06.30', '06:30'], hint: 'Regarde l’heure après Treffpunkt. La classe doit être à la gare avant le départ.' },
        ] },
        { cue: 'Combien coûte le voyage ? Écris le prix en chiffres.', sentence: 'Die Reise kostet ___ Franken.', gaps: [
          { answer: '96', hint: 'Le prix suit le verbe kostet.' },
        ] },
        { cue: 'Le train du retour arrive à 17 h 35. Quel nom désigne ce moment ?', sentence: 'Die ___ ist um 17.35 Uhr.', gaps: [
          { answer: 'Ankunft', hint: 'Cherche le mot qui veut dire « arrivée ».' },
        ] },
        { cue: 'Quel nom du programme désigne le retour fixé au vendredi ?', sentence: 'Die ___ ist am 21. Mai.', gaps: [
          { answer: 'Rückreise', variants: ['Rückfahrt'], hint: 'Le mot du programme commence par rück-, qui évoque le retour.' },
        ] },
        { cue: 'Les chambres sont réservées au repos. Exprime l’interdiction de manger avec le modal et sa négation.', sentence: 'Wir ___ im Zimmer essen.', gaps: [
          { answer: 'dürfen nicht', hint: 'Pour une interdiction avec wir, ajoute nicht après la forme plurielle de dürfen.' },
        ] },
        { cue: 'Le groupe doit être à l’heure. Quel modal exprime cette obligation ?', sentence: 'Wir ___ pünktlich sein.', gaps: [
          { answer: 'müssen', hint: 'Seid pünktlich signifie que c’est obligatoire. Conjugue müssen avec wir.' },
        ] },
        { cue: 'La sortie à deux est autorisée après le repas. Complète avec le modal de permission.', sentence: 'Wir ___ nach dem Essen zu zweit in die Stadt gehen.', gaps: [
          { answer: 'dürfen', hint: 'Choisis le modal qui signifie « avoir le droit » et conjugue-le avec wir.' },
        ] },
        { cue: 'À 21 h 30, le calme devient obligatoire. Écris le modal et le sujet wir dans le bon ordre.', sentence: 'Ab 21.30 Uhr ___ ruhig sein.', gaps: [
          { answer: 'müssen wir', hint: 'Le groupe de temps vient en premier, puis le modal conjugué et le sujet.' },
        ] },
        { cue: 'Quel montant maximal est prévu pour les souvenirs ? Écris le nombre.', sentence: 'Wir dürfen höchstens ___ Franken für Souvenirs mitnehmen.', gaps: [
          { answer: '25', hint: 'Höchstens signifie « au maximum ». Repère la somme dans les règles.' },
        ] },
        { cue: 'Lina ne peut pas aller seule en ville. Écris le modal de permission avec sa négation.', sentence: 'Lina ___ alleine in die Stadt gehen.', gaps: [
          { answer: 'darf nicht', hint: 'Lina est une seule personne. Utilise darf et ajoute nicht.' },
        ] },
        { cue: 'Tu emportes les deux objets de la liste. Accorde leurs articles indéfinis.', sentence: 'Ich nehme ___ Regenschirm und ___ Jacke mit.', gaps: [
          { answer: 'einen', hint: 'Der Regenschirm est masculin et désigne ce que tu emportes.' },
          { answer: 'eine', hint: 'Die Jacke est féminin. L’article indéfini garde -e à l’accusatif.' },
        ] },
      ],
    },
  },
  {
    id: 'hostel',
    menuLabel: 'Hostel',
    titleDe: 'Gibt es im Hostel WLAN?',
    titleFr: 'Demander quelles activités et quels services sont proposés',
    image: `${illustrations}/hostel.webp`,
    kursbuch: 'ex. 3 p. 54',
    arbeitsbuch: 'ex. 4 p. 54',
    objective: 'Tu choisis une formule pour demander si un service existe, si une activité est possible ou combien elle coûte.',
    rule: {
      title: 'Choisir la question d’après l’information cherchée',
      explanation: 'Utilise Gibt es …? pour demander si un service ou un équipement existe. Pour demander si on peut faire une activité, utilise Kann man …? et place le verbe de l’action à la fin. Pour le prix, commence par Wie viel kostet …?',
      examples: [
        { label: 'Existence ou activité ?', rows: [
          { label: 'Il y a une machine ?', cells: [{ text: 'Gibt', tone: 'verb' }, 'es hier eine Waschmaschine?'] },
          { label: 'On peut laver du linge ?', cells: [{ text: 'Kann', tone: 'verb' }, 'man hier Wäsche', { text: 'waschen?', tone: 'tail' }] },
        ], note: 'Ces deux questions portent sur le même service. La première cherche l’objet. La seconde parle d’une action.' },
        { label: 'Vérifier le prix', rows: [
          { label: 'Ma question', cells: ['Wie viel kostet ein Frühstück?'] },
          { label: 'Si c’est compris', cells: ['Das Frühstück ist im Preis inbegriffen.'] },
          { label: 'Si c’est gratuit', cells: ['Das WLAN ist gratis.'] },
        ], note: 'Inbegriffen veut dire que c’est déjà payé dans le prix principal. Gratis indique qu’il n’y a rien à payer pour ce service.' },
      ],
      links: [{ label: 'Construire une question', href: '/theorie/syntaxe/les-questions/' }],
    },
    exercise: {
      title: 'Bienvenue à l’auberge du fleuve',
      instruction: 'Lis les services de cette auberge fictive. Complète les questions et les réponses.',
      context: [
        { label: 'Im Hostel', text: 'Gratis WLAN. In der Gästeküche kann man bis 20 Uhr kochen. Am Abreisetag kann man die Koffer bis 16 Uhr im Gepäckraum lassen.' },
        { label: 'Preise', text: 'Ein Fahrrad kostet 12 Franken pro Tag. Die Tageskarte für Bus und Tram ist im Preis inbegriffen. Waschen in der Waschmaschine kostet 4 Franken.' },
        { label: 'Partyraum', text: 'Hier kann die Klasse feiern und Tischfussball spielen. Um 21 Uhr ist Schluss.' },
      ],
      items: [
        { cue: 'Demande si l’auberge propose du Wi-Fi gratuit. Écris le début de la question.', sentence: '___ hier gratis WLAN?', gaps: [
          { answer: 'Gibt es', hint: 'Tu vérifies qu’un service existe. La question commence par le verbe puis es.' },
        ] },
        { cue: 'À quoi sert la cuisine des hôtes ? Écris l’action à l’infinitif.', sentence: 'Kann man hier selbst ___?', gaps: [
          { answer: 'kochen', hint: 'Le verbe est dans le texte près de Gästeküche. Il signifie « cuisiner ».' },
        ] },
        { cue: 'Demande si on peut louer un vélo. Écris le modal et man au bon endroit.', sentence: '___ hier ein Fahrrad leihen?', gaps: [
          { answer: 'Kann man', hint: 'Dans cette question sur une activité, commence par la forme de können avec man.' },
        ] },
        { cue: 'Tu veux le prix du vélo pour une journée. Quel groupe interrogatif introduit la question ?', sentence: '___ kostet ein Fahrrad pro Tag?', gaps: [
          { answer: 'Wie viel', hint: 'C’est le groupe qui veut dire « combien » lorsqu’on demande un prix.' },
        ] },
        { cue: 'Réponds à la question sur le vélo. Donne le montant en chiffres.', sentence: 'Ein Fahrrad kostet am Tag ___ Franken.', gaps: [
          { answer: '12', hint: 'Cherche le nombre indiqué pro Tag à la ligne des prix.' },
        ] },
        { cue: 'Le jour du départ, jusqu’à quelle heure peut-on laisser les bagages ? Écris l’heure en chiffres.', sentence: 'Man kann das Gepäck bis ___ Uhr im Gepäckraum lassen.', gaps: [
          { answer: '16', variants: ['16.00', '16:00'], hint: 'Le groupe bis … Uhr près de Gepäckraum indique l’heure limite.' },
        ] },
        { cue: 'Demande si on peut déposer les bagages ici. Complète avec le verbe « déposer ».', sentence: 'Kann man das Gepäck hier ___?', gaps: [
          { answer: 'abgeben', variants: ['abstellen', 'lassen'], hint: 'Le verbe du chapitre associe ab- et geben. Après kann, il s’écrit en un mot.' },
        ] },
        { cue: 'Quel autre transport est compris avec le bus ? Écris son nom en allemand de Suisse.', sentence: 'Die Tageskarte gilt für den Bus und das ___.', gaps: [
          { answer: 'Tram', hint: 'Le mot se trouve juste après Bus und dans la liste des prix.' },
        ] },
        { cue: 'Le billet de la journée est déjà compris. Reprends le mot utilisé dans la liste.', sentence: 'Die Tageskarte ist im Preis ___.', gaps: [
          { answer: 'inbegriffen', variants: ['inklusive', 'enthalten'], hint: 'C’est le mot après im Preis. Aucun supplément ne s’ajoute au prix principal.' },
        ] },
        { cue: 'Que peut-on faire pour quatre francs ? Écris l’action à l’infinitif.', sentence: 'Für vier Franken kann man im Hostel ___.', gaps: [
          { answer: 'waschen', variants: ['Wäsche waschen', 'seine Wäsche waschen'], hint: 'Regarde l’appareil de la liste qui coûte quatre francs à chaque utilisation.' },
        ] },
        { cue: 'À quelle heure la fête doit-elle s’arrêter ? Écris le nombre en chiffres.', sentence: 'Im Partyraum ist um ___ Uhr Schluss.', gaps: [
          { answer: '21', variants: ['21.00', '21:00'], hint: 'La dernière phrase de la carte Partyraum donne l’heure de fin.' },
        ] },
      ],
    },
  },
  {
    id: 'basel',
    menuLabel: 'Bâle',
    titleDe: 'Was möchtet ihr in Basel sehen?',
    titleFr: 'Associer un lieu à une envie de visite',
    image: `${illustrations}/basel.webp`,
    kursbuch: 'ex. 4–6 p. 55',
    arbeitsbuch: 'ex. 5 p. 55',
    objective: 'Tu retrouves un lieu grâce à ses caractéristiques et tu proposes une visite à quelqu’un.',
    rule: {
      title: 'Du détail observé à la proposition de visite',
      explanation: 'Dans une fiche, cherche un mot qui distingue le lieu des autres. Fussball oriente vers un stade, Türme vers un bâtiment avec des tours. Compare ensuite ce détail avec les envies exprimées. Pour proposer la visite, dis Ich möchte … et invite l’autre avec Kommst du mit?',
      examples: [
        { label: 'Associer un lieu et un projet', rows: [
          { label: 'Une envie', cells: ['Ich möchte Kunst sehen.'] },
          { label: 'L’indice de la fiche', cells: ['Im Museum gibt es Bilder.'] },
          { label: 'La proposition', cells: ['Ich möchte ins Kunstmuseum gehen.'] },
        ], note: 'Le mot Bilder dans la fiche relie le lieu à l’envie de voir des œuvres.' },
        { label: 'Inviter et répondre', rows: [
          { label: 'L’invitation', cells: [{ text: 'Kommst', tone: 'verb' }, 'du', { text: 'mit?', tone: 'tail' }] },
          { label: 'J’accepte', cells: ['Ja, gern. Ich komme mit.'] },
          { label: 'J’ai une autre idée', cells: ['Ich möchte lieber in den Zoo gehen.'] },
        ], note: 'Avec mitkommen, le début mit- se place à la fin de Kommst du mit? et de Ich komme mit.' },
      ],
      links: [{ label: 'Indiquer la direction avec une préposition', href: '/theorie/grammaire/les-prepositions/' }],
    },
    exercise: {
      title: 'Quatre idées pour la sortie',
      instruction: 'Observe les lieux, lis les fiches, puis complète les propositions.',
      supportImage: {
        src: `${illustrations}/basel-planche.webp`,
        alt: 'En haut à gauche, une église rouge à deux tours. En haut à droite, un stade avec un terrain de football. En bas à gauche, un pont blanc au-dessus d’un fleuve. En bas à droite, les ruines d’un amphithéâtre romain.',
        caption: 'Les lieux 1 et 2 sont en haut. Les lieux 3 et 4 sont en bas, de gauche à droite.',
        width: 840,
        height: 560,
      },
      context: [
        { label: 'St. Jakob-Park', text: 'Das ist ein grosses Fussballstadion in Basel.' },
        { label: 'Augusta Raurica', text: 'Hier sieht man die Reste einer römischen Stadt bei Basel. Es gibt auch ein Amphitheater.' },
        { label: 'Dreiländerbrücke', text: 'Die Brücke führt über den Rhein. Sie verbindet Frankreich und Deutschland.' },
        { label: 'Basler Münster', text: 'Die Kirche hat zwei Türme. Von oben sieht man die Stadt. Das Münster ist ein Wahrzeichen von Basel.' },
        { label: 'Unsere Wünsche', text: 'Lina möchte die Stadt von oben sehen. Noé mag Fussball. Jan findet die Römer interessant. Mila möchte zu Fuss über den Rhein gehen.' },
      ],
      items: [
        { cue: 'Dans le lieu 1, quel détail permet de reconnaître le Münster ? Donne le nom au pluriel.', sentence: 'Das Münster hat zwei ___.', gaps: [
          { answer: 'Türme', hint: 'Ce sont les deux tours pointues du bâtiment.' },
        ] },
        { cue: 'Que représente le Münster pour Bâle ? Écris le nom qui signifie « emblème ».', sentence: 'Das Münster ist ein ___ von Basel.', gaps: [
          { answer: 'Wahrzeichen', variants: ['Symbol'], hint: 'La fiche le présente comme un symbole de la ville.' },
        ] },
        { cue: 'Quel lieu de la planche intéresse Noé ? Donne le nom du stade.', sentence: 'Für Noé ist der ___ interessant.', gaps: [
          { answer: 'St. Jakob-Park', variants: ['St Jakob-Park', 'Sankt Jakob-Park'], hint: 'Noé s’intéresse au football. Cherche la fiche qui contient Fussballstadion.' },
        ] },
        { cue: 'Quel fleuve coule sous le pont illustré ? Donne son nom en allemand.', sentence: 'Die Dreiländerbrücke führt über den ___.', gaps: [
          { answer: 'Rhein', hint: 'Le nom du fleuve suit über den dans la fiche du pont.' },
        ] },
        { cue: 'Jan s’intéresse à un peuple de l’Antiquité. Reprends son nom au pluriel.', sentence: 'Jan möchte die alte Stadt der ___ besuchen.', gaps: [
          { answer: 'Römer', hint: 'Römisch parle des Romains. Relis l’envie de Jan pour retrouver le nom.' },
        ] },
        { cue: 'Quel est le nom du site avec les ruines illustrées ?', sentence: 'Die römische Stadt heisst ___.', gaps: [
          { answer: 'Augusta Raurica', hint: 'Repère la fiche dont le texte contient Amphitheater.' },
        ] },
        { cue: 'Mila propose de passer par le pont à pied. Écris le groupe « par le pont » avec über et Brücke.', sentence: 'Ich möchte ___ gehen.', gaps: [
          { answer: 'über die Brücke', variants: ['über die Dreiländerbrücke'], hint: 'Dans la fiche, über indique ce que l’on traverse. Brücke est féminin.' },
        ] },
        { cue: 'Lina aimerait voir le Münster. Écris le verbe qui exprime ce souhait.', sentence: 'Ich ___ das Münster sehen.', gaps: [
          { answer: 'möchte', hint: 'Amorce la proposition avec la formule du rappel qui veut dire « j’aimerais ».' },
        ] },
        { cue: 'Lina invite Mila. Écris la question courte avec mitkommen.', sentence: '___?', gaps: [
          { answer: 'Kommst du mit', hint: 'Commence par la forme de kommen avec du. Mets mit à la fin.' },
        ] },
        { cue: 'Mila accepte de venir. Complète sa réponse avec le verbe conjugué.', sentence: 'Ja, ich ___ mit.', gaps: [
          { answer: 'komme', hint: 'Mila parle à la première personne. Mit se trouve déjà en fin de phrase.' },
        ] },
        { cue: 'Noé propose plutôt de se rendre au stade. Écris le groupe de direction avec in et Stadion.', sentence: 'Ich möchte lieber ___ gehen.', gaps: [
          { answer: 'ins Stadion', variants: ['in das Stadion'], hint: 'Stadion est neutre. Pour aller dans ce lieu, on dit in das ou sa contraction.' },
        ] },
      ],
    },
  },
  {
    id: 'perfekt',
    menuLabel: 'Parfait',
    titleDe: 'Was habt ihr gemacht?',
    titleFr: 'Former le parfait des verbes réguliers',
    image: `${illustrations}/perfekt.webp`,
    kursbuch: 'ex. 7–8 p. 56 et ex. 9–10 p. 57',
    arbeitsbuch: 'ex. 6–7 p. 56 et ex. 8–9 p. 57',
    objective: 'Tu formes un participe régulier et tu places les deux verbes pour raconter un événement passé.',
    rule: {
      title: 'Conjuguer haben et former le participe',
      explanation: 'Pour raconter la fête, conjugue haben avec le sujet. Dans une phrase affirmative, haben occupe la deuxième position et le participe termine la phrase. Pour former le participe, vérifie si le verbe a une particule séparable, s’il finit en -ieren ou s’il commence par le préfixe be- ou er-.',
      table: {
        caption: 'Les modèles réguliers du chapitre',
        columns: ['Infinitif', 'Participe'],
        rows: [
          ['kaufen', { text: 'gekauft', tone: 'tail' }],
          ['auspacken', { text: 'ausgepackt', tone: 'tail' }],
          ['probieren', { text: 'probiert', tone: 'tail' }],
          ['besuchen', { text: 'besucht', tone: 'tail' }],
          ['erzählen', { text: 'erzählt', tone: 'tail' }],
        ],
      },
      examples: [
        { label: 'Où mettre ge- ?', rows: [
          { label: 'Verbe simple', cells: ['kaufen', { text: 'ge + kauf + t', tone: 'tail' }] },
          { label: 'Particule séparable', cells: ['auspacken', { text: 'aus + ge + pack + t', tone: 'tail' }] },
          { label: 'Avec -ieren, be- ou er-', cells: [{ text: 'probiert, besucht, erzählt', tone: 'tail' }] },
        ], note: 'Avec auspacken, ge- se glisse après aus-. Les verbes en -ieren et ceux qui commencent par le préfixe be- ou er- gardent leur participe sans ge-.' },
        { label: 'Où mettre les deux verbes ?', rows: [
          { label: 'Le sujet d’abord', cells: [{ text: 'Wir', tone: 'nominative' }, { text: 'haben', tone: 'verb' }, 'Karten', { text: 'gespielt.', tone: 'tail' }] },
          { label: 'Le moment d’abord', cells: [{ text: 'Am Abend', tone: 'time' }, { text: 'haben', tone: 'verb' }, 'wir Karten', { text: 'gespielt.', tone: 'tail' }] },
          { label: 'Une question oui/non', cells: [{ text: 'Habt', tone: 'verb' }, 'ihr Karten', { text: 'gespielt?', tone: 'tail' }] },
        ], note: 'Le participe reste à la fin dans les trois cas. Dans une question qui appelle oui ou non, l’auxiliaire vient en premier.' },
      ],
      links: [
        { label: 'Former le participe passé', href: '/theorie/conjugaison/passe-compose/' },
        { label: 'Placer les verbes au parfait', href: '/theorie/syntaxe/les-phrases-au-passe-compose/' },
      ],
    },
    exercise: {
      title: 'L’anniversaire à l’auberge',
      instruction: 'Lis les notes de la soirée. Complète les phrases au parfait.',
      context: [
        { label: '18 Uhr', text: 'Noé packt die Geschenke aus. Danach kocht die Klasse Nudeln. Mila probiert die Tomatensauce.' },
        { label: '19.15 Uhr', text: 'Alle hören Musik. Lina und Noé tanzen. Jan fotografiert seine Klasse.' },
        { label: '20.45 Uhr', text: 'Jan und Mila räumen den Partyraum auf.' },
      ],
      items: [
        { cue: 'Qu’a fait Noé à 18 heures ? Écris le participe de auspacken.', sentence: 'Noé hat die Geschenke ___.', gaps: [
          { answer: 'ausgepackt', hint: 'Pour ce verbe séparable, insère ge- entre aus- et la base pack-.' },
        ] },
        { cue: 'La classe raconte la soirée avec wir. Complète l’auxiliaire.', sentence: 'Am Abend ___ wir Musik gehört.', gaps: [
          { answer: 'haben', hint: 'Le moment vient en premier. Place haben ensuite et conjugue-le avec wir.' },
        ] },
        { cue: 'Que fait la classe après les cadeaux ? Transforme kochen en participe.', sentence: 'Die Klasse hat Nudeln ___.', gaps: [
          { answer: 'gekocht', hint: 'Pour ce verbe simple, ajoute ge- au début et -t à la base.' },
        ] },
        { cue: 'Mila a goûté la sauce. Écris le participe de probieren.', sentence: 'Mila hat die Tomatensauce ___.', gaps: [
          { answer: 'probiert', hint: 'Probieren finit en -ieren. Son participe se forme sans ge-.' },
        ] },
        { cue: 'Rapporte ce que Noé a écouté. Complète avec haben et le participe de hören.', sentence: 'Noé ___ Musik ___.', gaps: [
          { answer: 'hat', hint: 'Noé est au singulier. Écris la forme de haben qui accompagne er.' },
          { answer: 'gehört', hint: 'Le participe de hören suit le modèle ge- + base + -t.' },
        ] },
        { cue: 'Que fait Jan avec l’appareil photo ? Reprends fotografieren au participe.', sentence: 'Jan hat seine Klasse ___.', gaps: [
          { answer: 'fotografiert', hint: 'Le verbe se termine en -ieren, comme probieren.' },
        ] },
        { cue: 'Lina et Noé sont sur la piste. Quelle action leur note indique-t-elle ? Écris le participe.', sentence: 'Lina und Noé haben ___.', gaps: [
          { answer: 'getanzt', hint: 'Cherche tanzen à la ligne de 19 h 15. Il s’agit d’un verbe simple.' },
        ] },
        { cue: 'Que font Jan et Mila juste avant la fin ? Transforme aufräumen en participe.', sentence: 'Zum Schluss haben Jan und Mila den Partyraum ___.', gaps: [
          { answer: 'aufgeräumt', hint: 'Le verbe se sépare dans räumen … auf. Au participe, ge- suit auf-.' },
        ] },
        { cue: 'On s’adresse à plusieurs élèves avec ihr. Choisis leur forme de haben.', sentence: 'Am Nachmittag ___ ihr Souvenirs gekauft.', gaps: [
          { answer: 'habt', hint: 'Conjugue haben au présent avec ihr, la deuxième personne du pluriel.' },
        ] },
        { cue: 'Le professeur a raconté une histoire. Forme le participe de erzählen.', sentence: 'Unser Lehrer hat eine Geschichte ___.', gaps: [
          { answer: 'erzählt', hint: 'Er- est un préfixe qui ne se sépare pas. Garde-le sans ajouter ge-.' },
        ] },
        { cue: 'La classe a visité le Münster. Forme le participe de besuchen.', sentence: 'Die Klasse hat das Münster ___.', gaps: [
          { answer: 'besucht', hint: 'Be- est un préfixe qui ne se sépare pas. Le participe se termine en -t.' },
        ] },
        { cue: 'Demande à une personne si elle a dansé. Choisis la forme de haben qui commence la question.', sentence: '___ du auf der Party auch getanzt?', gaps: [
          { answer: 'Hast', hint: 'Dans cette question oui/non, place en premier la forme de haben avec du.' },
        ] },
      ],
    },
  },
  {
    id: 'schritt-fuer-schritt',
    menuLabel: 'Entraînement',
    titleDe: 'Schritt für Schritt zum Perfekt',
    titleFr: 'Mémoriser les participes et les retrouver en contexte',
    image: `${illustrations}/schritt-fuer-schritt.webp`,
    kursbuch: 'ex. 11 p. 58',
    arbeitsbuch: 'ex. 10 p. 58 et ex. 4 p. 60 (bilan)',
    objective: 'Tu passes d’un infinitif donné à une phrase où tu dois retrouver le verbe à partir du contexte.',
    rule: {
      title: 'S’entraîner avec un exemple, puis s’en détacher',
      explanation: 'Commence avec l’infinitif donné. Repère la famille du verbe et forme le participe. Passe ensuite à l’onglet « Retrouver le verbe » pour masquer le modèle. Dans les phrases suivantes, les détails du récit t’aident à choisir le verbe avant de le transformer.',
      examples: [
        { label: 'Avec le modèle', rows: [
          { label: 'Un verbe en -ieren', cells: ['telefonieren', { text: 'telefoniert', tone: 'tail' }] },
          { label: 'Une base qui finit par -t', cells: ['warten', { text: 'gewartet', tone: 'tail' }] },
          { label: 'Une base qui finit par -d', cells: ['reden', { text: 'geredet', tone: 'tail' }] },
        ], note: 'Avec wart- et red-, on ajoute -et. Le e rend la fin du mot plus facile à prononcer.' },
        { label: 'Retrouver le verbe', rows: [
          { label: 'Le détail', cells: ['Am Abend liegt das Telefon auf dem Tisch. Lina spricht mit ihrer Mutter.'] },
          { label: 'Le verbe à retrouver', cells: [{ text: 'Qu’est-ce que Lina fait avec le téléphone ?', lang: 'fr' }] },
          { label: 'À compléter de mémoire', cells: ['Lina hat mit ihrer Mutter …'] },
        ], note: 'Dis-toi d’abord le verbe à l’infinitif. Fais ensuite le participe et contrôle-le avec le premier onglet si tu en as besoin.' },
      ],
      links: [{ label: 'Retrouver les familles de participes', href: '/theorie/conjugaison/passe-compose/' }],
    },
    exercise: {
      title: 'Le lendemain de la fête',
      instruction: 'Utilise les infinitifs au début. Ensuite, retrouve le verbe dans les indices du récit.',
      context: [
        { label: 'Am Morgen', text: 'Lina isst Brot und trinkt Apfelsaft. Danach geht die Klasse ins Kunstmuseum.' },
        { label: 'Am Nachmittag', text: 'Noé macht Fotos von der Brücke. Mila bezahlt einen Stift im Souvenirladen.' },
        { label: 'Am Abend', text: 'Im Hostel sitzt die Klasse mit Spielkarten um den Tisch. Jan zeigt seiner Familie Fotos auf dem Handy.' },
      ],
      items: [
        { cue: 'Écris le participe de warten.', sentence: 'Wir haben vor dem Museum ___.', gaps: [
          { answer: 'gewartet', hint: 'La base wart- finit en -t. Consulte le modèle avec -et si besoin.' },
        ] },
        { cue: 'Écris le participe de reden.', sentence: 'In der Jugendherberge haben wir lange ___.', gaps: [
          { answer: 'geredet', hint: 'La base red- finit en -d. Ajoute la même fin que pour warten.' },
        ] },
        { cue: 'Écris le participe de regnen.', sentence: 'Am Nachmittag hat es draussen ___.', gaps: [
          { answer: 'geregnet', hint: 'Ce participe prend ge- et se termine en -et. Le verbe signifie « pleuvoir ».' },
        ] },
        { cue: 'Observe ce que Lina mange et boit le matin. Retrouve le verbe qui signifie « prendre le petit-déjeuner ».', sentence: 'Am Morgen hat Lina ___.', gaps: [
          { answer: 'gefrühstückt', hint: 'Le nom Frühstück donne le verbe frühstücken. C’est un verbe régulier.' },
        ] },
        { cue: 'Où va la classe après le petit-déjeuner ? Termine le récit avec le participe de « visiter ».', sentence: 'Danach hat die Klasse das Kunstmuseum ___.', gaps: [
          { answer: 'besucht', variants: ['besichtigt'], hint: 'Le verbe commence par le préfixe be-. Le participe se forme sans ge-.' },
        ] },
        { cue: 'Noé a pris la photo du pont. Retrouve le verbe en -ieren et forme son participe.', sentence: 'Noé hat die Brücke ___.', gaps: [
          { answer: 'fotografiert', hint: 'Le verbe vient de Foto. Comme avec telefonieren, son participe se forme sans ge-.' },
        ] },
        { cue: 'Mila repart avec un stylo qu’elle a acheté. Retrouve le participe de « acheter ».', sentence: 'Mila hat einen Stift ___.', gaps: [
          { answer: 'gekauft', hint: 'Le verbe simple kauf- prend ge- devant et -t à la fin.' },
        ] },
        { cue: 'Demande si la classe a rangé la cuisine après la sortie. Complète le début de la question.', sentence: '___ die Klasse nach dem Ausflug die Küche aufgeräumt?', gaps: [
          { answer: 'Hat', hint: 'Une question oui/non commence ici par haben. Le sujet est die Klasse, au singulier.' },
        ] },
        { cue: 'Raconte ce que le groupe fait avec les cartes. Écris l’auxiliaire et le participe.', sentence: 'Am Abend ___ wir Karten ___.', gaps: [
          { answer: 'haben', hint: 'Après Am Abend, place la forme de haben qui s’accorde avec wir.' },
          { answer: 'gespielt', hint: 'Retrouve le verbe qui signifie « jouer ». Le participe se termine en -t.' },
        ] },
        { cue: 'Qu’a fait Jan avec le téléphone et les photos ? Forme le participe de « montrer ».', sentence: 'Jan hat seiner Familie die Fotos ___.', gaps: [
          { answer: 'gezeigt', hint: 'Retrouve zeigen dans la note du soir. C’est un verbe simple et régulier.' },
        ] },
      ],
    },
  },
  {
    id: 'pronomen',
    menuLabel: 'Pronoms',
    titleDe: 'Hast du es fotografiert?',
    titleFr: 'Remplacer un nom par un pronom à l’accusatif',
    image: `${illustrations}/pronomen.webp`,
    kursbuch: 'ex. 12 p. 58',
    arbeitsbuch: 'ex. 11–12 p. 58 et ex. 13 p. 59',
    objective: 'Tu choisis le pronom qui reprend ce qu’on cherche, visite ou photographie, en tenant compte de la personne qui parle.',
    rule: {
      title: 'Repérer qui ou quoi le verbe vise',
      explanation: 'Pour reprendre un nom, repère le genre et le nombre. Le plan de la ville, der Stadtplan, devient ihn dans Ich suche ihn. Dans un dialogue, demande-toi aussi qui parle et à qui. Pour « nous » on utilise uns, et pour le groupe à qui on parle, euch.',
      table: {
        caption: 'Les pronoms personnels à l’accusatif',
        columns: ['Nom ou sujet', 'Accusatif'],
        rows: [
          ['der Koffer', { text: 'ihn', tone: 'accusative' }],
          ['das Museum', { text: 'es', tone: 'accusative' }],
          ['die Brücke', { text: 'sie', tone: 'accusative' }],
          ['die Fahrkarten', { text: 'sie', tone: 'accusative' }],
          ['ich / du', { text: 'mich / dich', tone: 'accusative' }],
          ['wir / ihr', { text: 'uns / euch', tone: 'accusative' }],
          ['Sie', { text: 'Sie', tone: 'accusative' }],
        ],
      },
      examples: [
        { label: 'Remplacer le nom', rows: [
          { label: 'De quoi parle la question ?', cells: ['Hast du', { text: 'den Koffer', tone: 'accusative' }, 'geholt?'] },
          { label: 'Le nom est masculin', cells: ['Ja, ich habe', { text: 'ihn', tone: 'accusative' }, 'geholt.'] },
          { label: 'Avec une réponse négative', cells: ['Nein, ich habe', { text: 'ihn', tone: 'accusative' }, 'nicht geholt.'] },
        ], note: 'Le pronom reprend le même objet. Dans ces réponses au parfait, place-le entre l’auxiliaire et le participe.' },
        { label: 'Repérer qui parle', rows: [
          { label: 'Deux élèves demandent', cells: ['Kannst du', { text: 'uns', tone: 'accusative', label: 'Les deux élèves' }, 'fotografieren?'] },
          { label: 'On leur répond', cells: ['Ja, ich fotografiere', { text: 'euch.', tone: 'accusative', label: 'Toujours les deux élèves' }] },
        ], note: 'Le groupe dit uns en parlant de lui-même. La personne qui s’adresse au groupe dit euch. Pour vouvoyer, écris Sie avec une majuscule.' },
      ],
      links: [{ label: 'Les pronoms personnels à l’accusatif', href: '/theorie/grammaire/les-pronoms-personnels/' }],
    },
    exercise: {
      title: 'Dernières photos et derniers préparatifs',
      instruction: 'Lis qui parle de quoi. Remplace le nom ou la personne par le bon pronom.',
      context: [
        { label: 'Vor der Abreise', text: 'Noé sucht den Stadtplan. Lina hat das Kunstmuseum fotografiert. Die Klasse hat die Brücke besucht. Jan hat die Fahrkarten am Bahnhof gekauft.' },
        { label: 'Für das Gruppenfoto', text: 'Jan hat die Kamera. Lina und Mila stehen vor der Kamera.' },
      ],
      items: [
        { cue: 'Noé cherche der Stadtplan. Reprends le plan par un pronom.', sentence: 'Ich suche ___ schon lange.', gaps: [
          { answer: 'ihn', hint: 'Stadtplan est masculin et désigne ce qu’on cherche.' },
        ] },
        { cue: 'Lina confirme qu’elle a photographié das Kunstmuseum. Remplace le musée.', sentence: 'Ja, ich habe ___ fotografiert.', gaps: [
          { answer: 'es', hint: 'Kunstmuseum est neutre. Utilise le pronom du neutre à l’accusatif.' },
        ] },
        { cue: 'La classe confirme qu’elle a visité die Brücke. Remplace le pont.', sentence: 'Wir haben ___ besucht.', gaps: [
          { answer: 'sie', hint: 'Brücke est féminin même si « pont » est masculin en français.' },
        ] },
        { cue: 'Jan a acheté die Fahrkarten à la gare. Remplace les billets.', sentence: 'Jan hat ___ am Bahnhof gekauft.', gaps: [
          { answer: 'sie', hint: 'Fahrkarten est au pluriel. Cherche la ligne du pluriel dans le tableau.' },
        ] },
        { cue: 'Avant le rangement, le local est en désordre. Reprends der Partyraum et dis qu’on ne l’a pas encore rangé.', sentence: 'Die Klasse hat ___.', gaps: [
          { answer: 'ihn noch nicht aufgeräumt', variants: ['ihn nicht aufgeräumt'], hint: 'Commence par le pronom masculin, ajoute la négation et place aufgeräumt à la fin.' },
        ] },
        { cue: 'Lina demande à Jan de la photographier seule. Écris « me ».', sentence: 'Kannst du ___ fotografieren?', gaps: [
          { answer: 'mich', hint: 'Lina parle d’elle-même à la première personne du singulier.' },
        ] },
        { cue: 'Jan répond directement à Lina. Complète « je te photographie d’abord ».', sentence: 'Ja, ich fotografiere ___ zuerst.', gaps: [
          { answer: 'dich', hint: 'Jan parle à une seule personne qu’il tutoie.' },
        ] },
        { cue: 'Lina et Mila demandent une photo d’elles deux. Écris « nous ».', sentence: 'Kannst du ___ zusammen fotografieren?', gaps: [
          { answer: 'uns', hint: 'Les deux élèves parlent d’elles-mêmes. Le pronom reprend wir à l’accusatif.' },
        ] },
        { cue: 'Jan répond aux deux élèves en même temps. Écris « vous » au pluriel familier.', sentence: 'Ja, ich fotografiere ___ später zusammen.', gaps: [
          { answer: 'euch', hint: 'Jan s’adresse aux deux élèves. À l’accusatif, ihr devient euch.' },
        ] },
        { cue: 'Tu vouvoies une personne à l’accueil. Écris le pronom avec sa majuscule.', sentence: 'Entschuldigung, ich verstehe ___ nicht.', gaps: [
          { answer: 'Sie', caseSensitive: true, hint: 'Le pronom de politesse garde sa majuscule, même au milieu de la phrase.' },
        ] },
        { cue: 'Noé n’a pas vu Jan. Complète sa réponse avec un pronom.', sentence: 'Ich habe ___ noch nicht gesehen.', gaps: [
          { answer: 'ihn', hint: 'Le prénom Jan désigne ici le garçon dont on parle.' },
        ] },
      ],
    },
  },
  {
    id: 'unterwegs',
    menuLabel: 'En ville',
    titleDe: 'Wie komme ich zum Bahnhof?',
    titleFr: 'Poser les questions qui servent en voyage',
    image: `${illustrations}/unterwegs.webp`,
    kursbuch: 'ex. 13–14 p. 59',
    arbeitsbuch: 'ex. 14–15 p. 59',
    objective: 'Tu choisis une formule pour demander un lieu, un chemin, un horaire, un prix ou un service.',
    rule: {
      title: 'Choisir sa question et former zum ou zur',
      explanation: 'Demande-toi de quoi tu as besoin. Wo ist …? demande où se trouve un lieu. Wie komme ich …? demande le chemin pour y aller. Dans cette formule, zu demande le datif. Au masculin et au neutre, zu dem devient zum. Au féminin, zu der devient zur.',
      table: {
        caption: 'Demander le chemin avec zu',
        columns: ['Destination', 'Dans la question'],
        rows: [
          ['der Marktplatz', { text: 'zum Marktplatz', tone: 'dative' }],
          ['das Museum', { text: 'zum Museum', tone: 'dative' }],
          ['die Post', { text: 'zur Post', tone: 'dative' }],
        ],
      },
      examples: [
        { label: 'Un lieu ou un trajet', rows: [
          { label: 'Où est le musée ?', cells: ['Wo ist das Museum, bitte?'] },
          { label: 'Comment y aller ?', cells: ['Wie komme ich', { text: 'zum Museum?', tone: 'dative' }] },
          { label: 'L’itinéraire', cells: ['Geh zuerst geradeaus und dann nach links.'] },
        ] },
        { label: 'Le bus, l’heure et le prix', rows: [
          { label: 'Quel bus ?', cells: ['Welcher Bus fährt ins Zentrum?'] },
          { label: 'À quelle heure part-il ?', cells: ['Wann fährt der nächste Bus?'] },
          { label: 'Quelle heure est-il ?', cells: ['Wie spät ist es?'] },
          { label: 'Combien coûte le billet ?', cells: ['Wie viel kostet eine Fahrkarte?'] },
        ], note: 'Choisis l’amorce d’après la réponse attendue. Pour un numéro de bus, commence par Welcher Bus. Pour son heure de départ, commence par Wann.' },
      ],
      links: [
        { label: 'Poser une question en allemand', href: '/theorie/syntaxe/les-questions/' },
        { label: 'Les prépositions et le datif', href: '/theorie/grammaire/les-prepositions/' },
      ],
    },
    exercise: {
      title: 'Au point d’information et au mini-quiz',
      instruction: 'Lis la fiche du guichet fictif et du mini-quiz. Complète les échanges.',
      context: [
        { label: 'An der Infostelle', text: 'Zum Platz geht man zuerst geradeaus. Dort ist die Polizei links und das Kino rechts. Die Toilette ist hinten in der Infostelle.' },
        { label: 'Bus zum Bahnhof', text: 'Linie 5. Nächste Abfahrt um 14.12 Uhr. Eine Fahrkarte kostet 3 Franken. Man kann die Fahrkarten an der Infostelle kaufen.' },
        { label: 'Am Kiosk', text: 'Hier gibt es Tee, kleine Snacks und Flaschen mit Wasser.' },
        { label: 'Basel-Quiz', text: 'Zolli ist der Basler Name für den Zoo. Dort kann man Pinguine sehen. Der Waggis ist eine Figur der Basler Fasnacht. Seine Maske hat eine grosse Nase.' },
      ],
      items: [
        { cue: 'Tu veux aller à la gare. Écris le groupe avec la contraction de zu et l’article de der Bahnhof.', sentence: 'Entschuldigung, wie komme ich ___?', gaps: [
          { answer: 'zum Bahnhof', hint: 'Bahnhof est masculin. Zu et dem se contractent.' },
        ] },
        { cue: 'Ton portefeuille a disparu. Demande le chemin du poste de police avec zu et l’article contracté.', sentence: 'Mein Portemonnaie ist weg. Wie komme ich ___?', gaps: [
          { answer: 'zur Polizei', hint: 'Polizei est féminin. Après zu, die devient der, et les deux mots se contractent.' },
        ] },
        { cue: 'Vous voulez voir un film. Écris le groupe de direction avec zu et das Kino.', sentence: 'Wie kommen wir ___?', gaps: [
          { answer: 'zum Kino', hint: 'Avec un nom neutre au datif, zu et dem donnent la même forme qu’au masculin.' },
        ] },
        { cue: 'Tu veux savoir où se trouvent les toilettes. Écris la question avant bitte.', sentence: '___, bitte?', gaps: [
          { answer: 'Wo ist die Toilette', variants: ['Wo sind die Toiletten'], hint: 'Commence par le mot interrogatif du lieu. Puis écris le verbe et le nom.' },
        ] },
        { cue: 'Tu veux savoir quel bus va à la gare. Écris le groupe interrogatif au début.', sentence: '___ fährt zum Bahnhof?', gaps: [
          { answer: 'Welcher Bus', hint: 'Bus est masculin et sujet de fährt. Commence par Welcher.' },
        ] },
        { cue: 'À quelle heure part le prochain bus pour la gare ? Écris l’heure en chiffres.', sentence: 'Der nächste Bus zum Bahnhof fährt um ___ Uhr.', gaps: [
          { answer: '14.12', variants: ['14:12'], hint: 'Regarde l’heure après Nächste Abfahrt sur la fiche du bus.' },
        ] },
        { cue: 'Tu vois le prix d’un billet sur la fiche. Quel groupe te permet de demander ce prix ?', sentence: '___ kostet eine Fahrkarte?', gaps: [
          { answer: 'Wie viel', hint: 'Commence par les deux mots qui signifient « combien » dans une question de prix.' },
        ] },
        { cue: 'Tu demandes au guichet s’il vend des billets de bus. Donne le nom au pluriel.', sentence: 'Gibt es hier ___ für den Bus?', gaps: [
          { answer: 'Fahrkarten', variants: ['Billette', 'Tickets'], hint: 'Repère dans la fiche du bus l’objet que l’on peut acheter à l’Infostelle.' },
        ] },
        { cue: 'Au kiosque, tu aimerais encore une bouteille d’eau. Écris « une bouteille ».', sentence: 'Kann ich bitte noch ___ Wasser haben?', gaps: [
          { answer: 'eine Flasche', hint: 'La fiche du kiosque emploie Flaschen au pluriel. Utilise le singulier avec une.' },
        ] },
        { cue: 'Quel est le premier mouvement à faire pour atteindre la place ?', sentence: 'Von der Infostelle geht man zuerst ___ bis zum Platz.', gaps: [
          { answer: 'geradeaus', hint: 'Cherche le mot différent de links et rechts au début de l’itinéraire.' },
        ] },
        { cue: 'Tu n’as pas de montre et tu veux simplement connaître l’heure. Écris la question après Entschuldigung.', sentence: 'Entschuldigung, ___?', gaps: [
          { answer: 'wie spät ist es', variants: ['wie viel Uhr ist es', 'wie viel Uhr haben wir'], hint: 'Cherche dans le rappel la question sur l’heure qu’il est en ce moment.' },
        ] },
        { cue: 'Quel nom bâlois désigne le zoo où voir des manchots ?', sentence: 'Pinguine kann man im ___ sehen.', gaps: [
          { answer: 'Zolli', hint: 'Relis la première phrase de la fiche Basel-Quiz.' },
        ] },
        { cue: 'À quelle fête peut-on voir la figure du Waggis ?', sentence: 'Den Waggis sieht man an der ___.', gaps: [
          { answer: 'Fasnacht', variants: ['Basler Fasnacht', 'Fastnacht'], hint: 'Cherche le nom de la fête dont la fiche précise qu’elle a lieu à Bâle.' },
        ] },
      ],
    },
  },
];
