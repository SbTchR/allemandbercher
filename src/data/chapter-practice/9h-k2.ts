import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/9h-k2';

export const chapterTwoPractice: ChapterPart[] = [
  {
    id: 'stadtorte',
    menuLabel: 'En ville',
    titleDe: 'Orte in der Stadt',
    titleFr: 'Les lieux de la ville',
    image: `${illustrations}/stadtorte.webp`,
    kursbuch: 'ex. 1–2 p. 15',
    arbeitsbuch: 'ex. 1–2 p. 15',
    objective: 'Tu reconnais les lieux de la ville et tu dis ce qu’on y trouve ou ce qu’on peut y faire.',
    rule: {
      title: 'Mettre le lieu en premier',
      explanation: 'Dans une phrase qui commence par un lieu, le verbe conjugué vient juste après le lieu, puis le sujet. Pour dire ce qu’on peut faire, utilise kann man et mets l’activité à la fin. Pour dire ce qu’il y a, utilise gibt es.',
      examples: [
        { label: 'Ce qu’on peut faire', rows: [
          { label: 'Une activité', cells: [
            { text: 'Im Schwimmbad', label: '1 · Lieu', tone: 'tail' },
            { text: 'kann', label: '2 · Verbe', tone: 'verb' },
            { text: 'man', label: 'Sujet', tone: 'nominative' },
            { text: 'schwimmen.', label: 'Infinitif', tone: 'verb' },
          ] },
        ] },
        { label: 'Ce qu’il y a', rows: [
          { label: 'Un commerce', cells: [
            { text: 'In dieser Strasse', label: '1 · Lieu', tone: 'tail' },
            { text: 'gibt', label: '2 · Verbe', tone: 'verb' },
            { text: 'es', label: 'Sujet', tone: 'nominative' },
            'eine Apotheke.',
          ] },
        ] },
      ],
      links: [{ label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' }],
    },
    exercise: {
      title: 'Une liste de courses et de détours',
      instruction: 'Complète les scènes avec les mots qui conviennent.',
      items: [
        { cue: 'Sami fait ses courses au supermarché.', sentence: 'Sami braucht Shampoo und Käse. Er kauft beides im ___.', gaps: [
          { answer: 'Supermarkt', hint: 'Quel mot du chapitre désigne un magasin de produits alimentaires et de tous les jours ?' },
        ] },
        { cue: 'Il faut un billet pour prendre le train.', sentence: 'Am Bahnhof kauft Sami eine ___ für den Zug.', gaps: [
          { answer: 'Fahrkarte', variants: ['Zugfahrkarte', 'Bahnfahrkarte'], hint: 'Pense aux deux mots fahren et Karte. L’article eine annonce un nom féminin.' },
        ] },
        { cue: 'Nora attend le bus en ville.', sentence: 'Nora wartet an der ___ auf den Bus.', gaps: [
          { answer: 'Haltestelle', variants: ['Bushaltestelle', 'Busstation'], hint: 'Où le bus s’arrête-t-il pour prendre des passagers ?' },
        ] },
        { cue: 'Une sortie pour voir un film.', sentence: 'Das ___ zeigt heute einen Film für Kinder.', gaps: [
          { answer: 'Kino', variants: ['Filmtheater'], hint: 'Cherche le lieu consacré aux films en ville.' },
        ] },
        { cue: 'L’ordonnance de Sami est prête.', sentence: 'Die Medikamente bekommt er in der ___.', gaps: [
          { answer: 'Apotheke', hint: 'Quel commerce prépare et vend les médicaments prescrits ?' },
        ] },
        { cue: 'Un petit commerce avec des journaux en vitrine.', sentence: 'Am ___ kauft Nora eine Zeitung für ihren Vater.', gaps: [
          { answer: 'Kiosk', variants: ['Zeitungskiosk'], hint: 'Pense au petit point de vente de journaux et de magazines.' },
        ] },
        { cue: 'Un bâtiment avec des médecins et des chambres de patients.', sentence: 'Die Ärztin arbeitet im ___.', gaps: [
          { answer: 'Krankenhaus', variants: ['Spital'], hint: 'Ce mot du chapitre réunit les idées de malade et de maison.' },
        ] },
        { cue: 'L’équipe a rendez-vous dehors sur son terrain.', sentence: 'Am Nachmittag trainiert Sami auf dem ___. Da spielt er Fussball.', gaps: [
          { answer: 'Sportplatz', variants: ['Fussballplatz'], hint: 'Le nom du lieu se termine par Platz.' },
        ] },
        { cue: 'Nora s’assied à une table et commande un plat.', sentence: 'Im ___ isst Nora ein Schnitzel und trinkt einen Tee.', gaps: [
          { answer: 'Restaurant', variants: ['Gasthaus', 'Lokal'], hint: 'Cherche le mot du chapitre pour un lieu où on peut commander un repas.' },
        ] },
        { cue: 'Deux petits pains, plutôt qu’un grand.', sentence: 'Sami holt zwei ___ in der Bäckerei.', gaps: [
          { answer: 'Brötchen', variants: ['Brötli', 'Semmeln'], hint: 'Le mot du chapitre est formé à partir de Brot, avec une petite terminaison.' },
        ] },
        { cue: 'Au kiosque, on peut acheter un journal. Utilise können et man.', sentence: 'Am Kiosk ___ eine Zeitung kaufen.', gaps: [
          { answer: 'kann man', hint: 'Le lieu occupe la première place. Écris le verbe conjugué puis man.' },
        ] },
        { cue: 'Il y a un cinéma au centre-ville. Utilise geben et es.', sentence: 'Im Stadtzentrum ___ ein Kino.', gaps: [
          { answer: 'gibt es', hint: 'Réutilise la tournure es gibt, en plaçant le verbe juste après le lieu.' },
        ] },
      ],
    },
  },
  {
    id: 'geschichte',
    menuLabel: 'Histoire',
    titleDe: 'Eine Geschichte in der Stadt',
    titleFr: 'Comprendre une histoire en ville',
    image: `${illustrations}/geschichte.webp`,
    kursbuch: 'ex. 3 p. 16–17',
    arbeitsbuch: 'ex. 3–9 p. 16–17',
    objective: 'Tu relies les personnages, les lieux et les moments d’une histoire, et tu déduis le sens d’un mot grâce au contexte.',
    rule: {
      title: 'Chercher les indices dans le récit',
      explanation: 'À la première lecture, repère les noms, les lieux et les moments. Si un mot te bloque ou peut avoir deux sens, relis les mots voisins pour voir ce qui colle avec la scène.',
      examples: [
        { label: 'Qui ? Où ? Quand ? Quoi ?', rows: [
          { label: 'Phrase', cells: ['Am Montag wartet Amir an der Haltestelle.'] },
          { label: 'Indices', cells: [
            { text: 'Amir', label: 'Wer?' },
            { text: 'an der Haltestelle', label: 'Wo?' },
            { text: 'am Montag', label: 'Wann?', tone: 'time' },
            { text: 'wartet', label: 'Was macht Amir?', tone: 'verb' },
          ] },
        ] },
        { label: 'Un mot, deux sens', rows: [
          { label: 'Des touristes', cells: [
            'Vor dem Schloss warten viele Touristen.', { text: 'un château', label: 'Schloss', lang: 'fr' },
          ] },
          { label: 'Une clé', cells: [
            'Der Schlüssel passt ins Schloss.', { text: 'une serrure', label: 'Schloss', lang: 'fr' },
          ] },
        ], note: 'Touristen suggère un bâtiment à visiter. Schlüssel indique qu’il s’agit de la serrure.' },
      ],
    },
    exercise: {
      title: 'Das Portemonnaie im Park',
      instruction: 'Lis le récit. Repère qui, où, quand et quoi, puis complète les phrases.',
      context: [
        { label: 'Im Park', text: 'Am Samstag um zwei Uhr findet Elif im Park ein Portemonnaie. Es liegt auf einer Bank. Im Portemonnaie sind eine Fahrkarte und eine Karte mit Maras Telefonnummer. Elif will anrufen, aber ihr Akku ist leer.' },
        { label: 'Am Kiosk', text: 'Elif geht zum Kiosk. Dort ist Ben. Er ruft Mara an. Mara arbeitet heute in der Bank am Marktplatz. Um halb drei kommt sie zum Kiosk. Da bekommt sie ihr Portemonnaie zurück.' },
      ],
      items: [
        { cue: 'Qui trouve l’objet et quel jour ?', sentence: '___ findet das Portemonnaie am ___.', gaps: [
          { answer: 'Elif', hint: 'Quel prénom accompagne le verbe findet dans la première phrase ?' },
          { answer: 'Samstag', variants: ['Sonnabend'], hint: 'Repère Am… au tout début du récit.' },
        ] },
        { cue: 'Où est l’objet au début ?', sentence: 'Das Portemonnaie liegt auf einer Bank im ___.', gaps: [
          { answer: 'Park', hint: 'Cherche le premier lieu, celui de la découverte.' },
        ] },
        { cue: 'Quel document sert à prendre le train ?', sentence: 'Im Portemonnaie ist eine ___.', gaps: [
          { answer: 'Fahrkarte', variants: ['Zugfahrkarte', 'Bahnfahrkarte'], hint: 'Le récit mentionne deux cartes. Cherche celle qui sert à voyager.' },
        ] },
        { cue: 'Quel renseignement permet de joindre Mara ?', sentence: 'Auf der anderen Karte steht ihre ___.', gaps: [
          { answer: 'Telefonnummer', variants: ['Nummer', 'Handynummer'], hint: 'Pense à ce que Ben doit composer sur son téléphone.' },
        ] },
        { cue: 'Pourquoi Elif ne peut-elle pas appeler ?', sentence: 'Ihr ___ ist ___.', gaps: [
          { answer: 'Akku', hint: 'Repère le mot qui désigne la batterie du portable.' },
          { answer: 'leer', variants: ['entladen'], hint: 'Quel mot du récit signifie qu’il n’y a plus de charge ?' },
        ] },
        { cue: 'Quel mot interrogatif t’aide à retrouver le prénom de la personne qui appelle ?', sentence: '___ ruft Mara an?', gaps: [
          { answer: 'Wer', hint: 'Demande quelle personne fait l’action.' },
        ] },
        { cue: 'Relis la scène du parc. Que fait-on quand on prend place sur cette Bank ?', sentence: 'Auf der Bank im Park kann man ___.', gaps: [
          { answer: 'sitzen', variants: ['sich setzen', 'sich hinsetzen', 'Platz nehmen'], hint: 'Les indices Park et auf einer Bank évoquent un siège. Quel verbe dit qu’on y est assis ?' },
        ] },
        { cue: 'Repère le verbe du récit qui montre que l’autre Bank est le lieu de travail de Mara.', sentence: 'Mara ___ in der Bank am Marktplatz.', gaps: [
          { answer: 'arbeitet', hint: 'Relis la phrase avec heute dans la deuxième scène.' },
        ] },
        { cue: 'Que peut-on y faire dans l’autre sens de Bank ? Complète avec le mot du chapitre pour « argent ».', sentence: 'In der Bank am Marktplatz bekommt man ___.', gaps: [
          { answer: 'Geld', variants: ['Bargeld'], hint: 'Mara travaille dans un établissement bancaire. Qu’est-ce qu’on y retire ?' },
        ] },
        { cue: 'À quelle heure Mara arrive-t-elle au kiosque ?', sentence: 'Mara kommt um ___ zum Kiosk.', gaps: [
          { answer: 'halb drei', variants: ['zwei Uhr dreissig', 'vierzehn Uhr dreissig', '14:30 Uhr', '14:30'], hint: 'Cherche l’heure à la dernière étape du récit, après l’appel.' },
        ] },
        { cue: 'Écris le mot interrogatif qui invite à chercher une heure dans le récit.', sentence: '___ kommt Mara zum Kiosk? Um halb drei.', gaps: [
          { answer: 'Wann', hint: 'Choisis le mot qui demande quand un événement a lieu.' },
        ] },
      ],
    },
  },
  {
    id: 'positionen',
    menuLabel: 'Positions',
    titleDe: 'Wo ist das?',
    titleFr: 'Situer un lieu ou un objet',
    image: `${illustrations}/positionen.webp`,
    kursbuch: 'ex. 4 p. 18 et ex. 5–6 p. 19',
    arbeitsbuch: 'ex. 10–11 p. 18 et ex. 12–14 p. 19',
    objective: 'Tu localises les bâtiments et les objets avec une préposition de lieu et l’article au datif.',
    rule: {
      title: 'Wo? Les prépositions de lieu au datif',
      explanation: 'Choisis la préposition qui indique la position. Dans les groupes travaillés ici, der et das deviennent dem, et die devient der. Les formes courtes sont im pour in dem et am pour an dem.',
      table: {
        caption: 'Du nom au groupe de lieu',
        columns: ['Nom', 'Groupe qui répond à wo?'],
        rows: [
          ['der Bahnhof', { text: 'neben dem Bahnhof', tone: 'dative' }],
          ['das Rathaus', { text: 'vor dem Rathaus', tone: 'dative' }],
          ['die Bank', { text: 'hinter der Bank', tone: 'dative' }],
        ],
      },
      links: [
        { label: 'Les prépositions', href: '/theorie/grammaire/les-prepositions/' },
        { label: 'Les cas', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
      ],
    },
    exercise: {
      title: 'En ville et sur le bureau',
      instruction: 'Complète les phrases pour situer chaque lieu ou objet.',
      items: [
        { cue: 'Le kiosque est devant le supermarché.', sentence: 'Der Kiosk ist ___.', gaps: [
          { answer: 'vor dem Supermarkt', hint: 'Pour « devant », emploie vor. Supermarkt est masculin.' },
        ] },
        { cue: 'Nora habite au-dessus de la pharmacie.', sentence: 'Nora wohnt ___ Apotheke.', gaps: [
          { answer: 'über der', hint: 'Pense à la préposition pour « au-dessus ». Apotheke est féminin.' },
        ] },
        { cue: 'La gare est derrière le cinéma.', sentence: 'Der Bahnhof ist ___.', gaps: [
          { answer: 'hinter dem Kino', hint: 'Kino est neutre. Dans une localisation, quel article vient après hinter ?' },
        ] },
        { cue: 'On attend le bus à l’arrêt. Utilise an.', sentence: 'Wir warten ___ Haltestelle.', gaps: [
          { answer: 'an der', hint: 'An reste devant le mot. Haltestelle est féminin.' },
        ] },
        { cue: 'On achète les billets à la gare. Utilise la forme courte de an dem.', sentence: 'Die Fahrkarten kaufen wir ___.', gaps: [
          { answer: 'am Bahnhof', hint: 'An dem se contracte en un mot. Gare se dit Bahnhof.' },
        ] },
        { cue: 'Nora est dans le grand magasin. Utilise la forme courte de in dem.', sentence: 'Nora ist ___ Kaufhaus.', gaps: [
          { answer: 'im', hint: 'Réunis in et dem.' },
        ] },
        { cue: 'Le crayon est entre la règle et les ciseaux.', sentence: 'Der Bleistift liegt ___.', gaps: [
          { answer: 'zwischen dem Lineal und der Schere', variants: ['zwischen der Schere und dem Lineal'], hint: 'Entre se dit zwischen. Lineal est neutre et Schere est féminin.' },
        ] },
        { cue: 'La gomme est sous le cahier.', sentence: 'Der Radiergummi liegt ___.', gaps: [
          { answer: 'unter dem Heft', hint: 'Unter indique ce qui est en dessous. Heft est neutre.' },
        ] },
        { cue: 'Le portable est dans le sac.', sentence: 'Das Handy ist ___ Tasche.', gaps: [
          { answer: 'in der', hint: 'Tasche est féminin. Choisis l’article qui va avec in dans une localisation.' },
        ] },
        { cue: 'Le stylo est posé sur le livre.', sentence: 'Der Kuli liegt ___.', gaps: [
          { answer: 'auf dem Buch', hint: 'Le stylo touche le dessus du livre. Buch est neutre.' },
        ] },
        { cue: 'Le porte-monnaie est à côté de la gomme.', sentence: 'Das Portemonnaie liegt ___ Radiergummi.', gaps: [
          { answer: 'neben dem', hint: 'À côté de se dit neben. Radiergummi est masculin.' },
        ] },
      ],
    },
  },
  {
    id: 'schulweg',
    menuLabel: 'Chemins',
    titleDe: 'Mein Schulweg',
    titleFr: 'Indiquer un chemin',
    image: `${illustrations}/schulweg.webp`,
    kursbuch: 'ex. 7 p. 20',
    arbeitsbuch: 'ex. 15–16 p. 20 et ex. 17 p. 21',
    objective: 'Tu suis un itinéraire sur un plan et tu complètes les indications données à une personne.',
    rule: {
      title: 'Donner une indication à une personne',
      explanation: 'Pour donner une consigne à une personne que tu tutoies, retire du. Dans les verbes du trajet, gehst donne geh, fährst donne fahr sans tréma, et biegst ab donne bieg … ab.',
      examples: [
        {
          label: 'gehen',
          rows: [
            { label: 'Présent', cells: [
              { text: 'Du', label: 'Sujet à retirer', tone: 'nominative', omit: true },
              { text: 'gehst', label: 'Forme avec du', tone: 'verb' }, 'zum Rathaus.',
            ] },
            { label: 'Indication', cells: [{ text: 'Geh', label: 'Impératif', tone: 'verb' }, 'zum Rathaus!'] },
          ],
        },
        {
          label: 'fahren',
          rows: [
            { label: 'Présent', cells: [
              { text: 'Du', label: 'Sujet à retirer', tone: 'nominative', omit: true },
              { text: 'fährst', label: 'Avec tréma', tone: 'verb' }, 'zum Sportplatz.',
            ] },
            { label: 'Indication', cells: [{ text: 'Fahr', label: 'Sans tréma', tone: 'verb' }, 'zum Sportplatz!'] },
          ],
        },
        {
          label: 'abbiegen',
          rows: [
            { label: 'Présent', cells: [
              { text: 'Du', label: 'Sujet à retirer', tone: 'nominative', omit: true },
              { text: 'biegst', label: 'Verbe', tone: 'verb' }, 'an der Kreuzung',
              { text: 'ab', label: 'Particule finale', tone: 'tail' },
            ] },
            { label: 'Indication', cells: [
              { text: 'Bieg', label: 'Impératif', tone: 'verb' }, 'an der Kreuzung',
              { text: 'ab!', label: 'Particule finale', tone: 'tail' },
            ] },
          ],
        },
      ],
      links: [{ label: 'L’impératif', href: '/theorie/conjugaison/imperatif/' }],
    },
    exercise: {
      title: 'Trouve ton chemin dans Lindenfeld',
      instruction: 'Suis les étapes sur le plan et complète les indications.',
      map: {
        name: 'Plan de Lindenfeld',
        note: 'Suis les rues de case en case. Pour tourner, imagine le sens dans lequel tu arrives au carrefour.',
        columns: ['A', 'B', 'C'],
        rows: [
          ['das Kino', 'die Apotheke', 'die Schule'],
          ['die Post', 'die Ampel', 'der Bahnhof'],
          ['der Kiosk', 'der Marktplatz', 'das Rathaus'],
        ],
      },
      items: [
        { cue: 'A3 → A2. Tu fais face à la poste, à pied. · gehen', sentence: '___ zuerst ___.', gaps: [
          { answer: 'Geh', variants: ['Gehe'], hint: 'Pars de du gehst. Retire le sujet et la terminaison -st.' },
          { answer: 'geradeaus', hint: 'Tu avances vers le lieu qui est droit devant toi.' },
        ] },
        { cue: 'A3 → A2 → B2. Où tourner à la poste ? · abbiegen', sentence: 'An der Post ___ ___!', gaps: [
          { answer: 'bieg', variants: ['biege'], hint: 'Écris la forme de biegen pour une seule personne.' },
          { answer: 'rechts ab', variants: ['nach rechts ab'], hint: 'Tu regardes vers le haut du plan. Tourne vers la colonne B et garde ab à la fin.' },
        ] },
        { cue: 'A2 → B2 → B1. Où tourner au feu ? · abbiegen', sentence: 'An der Ampel ___ ___!', gaps: [
          { answer: 'bieg', variants: ['biege'], hint: 'Du biegst ab devient une consigne sans du.' },
          { answer: 'links ab', variants: ['nach links ab'], hint: 'Au feu, tu arrives depuis la gauche de la grille et tu tournes vers le haut.' },
        ] },
        { cue: 'Tu arrives au feu depuis la poste et tu tournes à gauche. Donne le lieu atteint.', sentence: 'Das Ziel ist die ___.', gaps: [
          { answer: 'Apotheke', hint: 'Tu pars de B2 et tournes vers la ligne 1.' },
        ] },
        { cue: 'C3 → C2 → B2. Tu es à vélo. · fahren', sentence: '___ vom Rathaus zuerst geradeaus. Am Bahnhof fahr nach ___.', gaps: [
          { answer: 'Fahr', variants: ['Fahre'], hint: 'À l’impératif, le a de fahren ne prend pas de tréma.' },
          { answer: 'links', hint: 'À la gare, tu fais face au haut de la grille. La colonne B est de quel côté ?' },
        ] },
        { cue: 'A2 → B2 → C2. Au feu, continue tout droit à pied. · gehen', sentence: '___ an der Ampel ___.', gaps: [
          { answer: 'Geh', variants: ['Gehe'], hint: 'Cherche la forme courte de l’impératif de gehen.' },
          { answer: 'weiter geradeaus', variants: ['geradeaus', 'geradeaus weiter'], hint: 'Tu restes sur la ligne 2. Pense à la direction « tout droit ».' },
        ] },
        { cue: 'C2 → B2 → B3. Tu viens de la gare. Où tourner au feu ?', sentence: 'An der Ampel bieg ___ ab.', gaps: [
          { answer: 'links', variants: ['nach links'], hint: 'Tu regardes vers la gauche de la grille. Tourner vers la ligne 3 revient à tourner de quel côté ?' },
        ] },
        { cue: 'Depuis la place du marché, va tout droit jusqu’au feu puis tourne à droite.', sentence: 'Du kommst am ___ an.', gaps: [
          { answer: 'Bahnhof', hint: 'En arrivant de B3, une fois au feu, tourne vers la colonne C.' },
        ] },
        { cue: 'Le feu est rouge. Demande à ton camarade d’attendre. · warten', sentence: '___ an der ___.', gaps: [
          { answer: 'Warte', hint: 'Warten garde un e dans cette consigne.' },
          { answer: 'Ampel', variants: ['Verkehrsampel'], hint: 'Quel mot désigne le feu qui règle la circulation ?' },
        ] },
        { cue: 'B1 → B2 → A2. Tu viens de la pharmacie à vélo. · fahren', sentence: '___ an der Ampel nach ___.', gaps: [
          { answer: 'Fahr', variants: ['Fahre'], hint: 'Prends la forme de fahren employée pour une personne.' },
          { answer: 'rechts', hint: 'Tu regardes vers le bas. De quel côté se trouve la colonne A ?' },
        ] },
      ],
    },
  },
  {
    id: 'wohnort',
    menuLabel: 'Lieu de vie',
    titleDe: 'Hier wohne ich',
    titleFr: 'Parler de son lieu de vie',
    image: `${illustrations}/wohnort.webp`,
    kursbuch: 'ex. 8–9 p. 21',
    arbeitsbuch: 'ex. 18 p. 21',
    objective: 'Tu complètes une description de lieu de vie en indiquant ce qu’on y trouve et ce qu’on peut y faire.',
    rule: {
      title: 'Trois débuts pour décrire son lieu de vie',
      explanation: 'Commence par Ich wohne in pour nommer le lieu où tu vis. Pour présenter un endroit, commence par Hier ou par un lieu précis, puis utilise gibt es ou kann man.',
      examples: [{
        rows: [
          { label: 'Où j’habite', cells: [
            { text: 'Ich', tone: 'nominative' }, { text: 'wohne', tone: 'verb' }, 'in Bercher.',
          ] },
          { label: 'Ce qu’il y a', cells: [
            { text: 'Hier', tone: 'tail' }, { text: 'gibt', tone: 'verb' }, { text: 'es', tone: 'nominative' }, 'eine Bäckerei.',
          ] },
          { label: 'Ce qu’on y fait', cells: [
            { text: 'Im Park', tone: 'tail' }, { text: 'kann', tone: 'verb' }, { text: 'man', tone: 'nominative' },
            'Freunde', { text: 'treffen.', tone: 'verb' },
          ] },
        ],
      }],
      links: [{ label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' }],
    },
    exercise: {
      title: 'La carte de visite d’Auenwil',
      instruction: 'Utilise la fiche pour compléter la description de Noor.',
      context: [
        { label: 'Wohnort', text: 'Noor wohnt in Auenwil. · klein · alles ganz nah' },
        { label: 'Zentrum', text: 'ein Rathaus · ein Kiosk vor dem Rathaus · zwei Restaurants · kein Kino · kein Supermarkt' },
        { label: 'Freizeit', text: 'Jugendzentrum (Freunde treffen) · Sportplatz (Fussball spielen) · Spielplatz (für kleine Kinder)' },
      ],
      items: [
        { cue: 'Noor dit où elle habite.', sentence: 'Ich ___ in Auenwil.', gaps: [
          { answer: 'wohne', variants: ['lebe'], hint: 'Passe de Noor à ich et choisis la forme du verbe correspondant.' },
        ] },
        { cue: 'Elle décrit la taille de son lieu de vie.', sentence: 'Der Ort ist ___ und alles ist ganz nah.', gaps: [
          { answer: 'klein', hint: 'Cherche l’adjectif de la première ligne de la fiche.' },
        ] },
        { cue: 'Elle annonce un bâtiment du centre. Utilise geben et es.', sentence: 'Im Zentrum ___ ein Rathaus.', gaps: [
          { answer: 'gibt es', hint: 'Dans la tournure « il y a », le verbe se place avant es après Im Zentrum.' },
        ] },
        { cue: 'Elle indique où se trouve le kiosque.', sentence: 'Der Kiosk ist ___ Rathaus.', gaps: [
          { answer: 'vor dem', hint: 'Repère l’emplacement du kiosque. Rathaus est neutre.' },
        ] },
        { cue: 'Elle cite les deux endroits où on peut manger.', sentence: 'Im Zentrum gibt es zwei ___.', gaps: [
          { answer: 'Restaurants', hint: 'Compte les lieux où on peut commander un repas.' },
        ] },
        { cue: 'Elle mentionne les deux endroits qui manquent.', sentence: 'Leider gibt es ___ Kino und ___ Supermarkt.', gaps: [
          { answer: 'kein', hint: 'Kino est neutre. Son article dans es gibt est ein au positif.' },
          { answer: 'keinen', hint: 'Dans es gibt, der Supermarkt prend einen au positif. Passe à la négation.' },
        ] },
        { cue: 'Où se retrouve-t-elle avec ses amis ?', sentence: 'Im ___ kann ich Freunde treffen.', gaps: [
          { answer: 'Jugendzentrum', hint: 'Relis la ligne Freizeit. Quel lieu pour les jeunes est associé à Freunde treffen ?' },
        ] },
        { cue: 'Quel sport est proposé sur le terrain ?', sentence: 'Auf dem Sportplatz kann man ___.', gaps: [
          { answer: 'Fussball spielen', hint: 'Après kann man, mets l’activité complète avec le verbe à l’infinitif.' },
        ] },
        { cue: 'Elle indique le lieu prévu pour les petits enfants.', sentence: 'Auf dem ___ spielen kleine Kinder.', gaps: [
          { answer: 'Spielplatz', hint: 'Choisis l’endroit réservé aux jeux des enfants dans les notes de Noor.' },
        ] },
      ],
    },
  },
];
