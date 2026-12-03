import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/9h-k5';

export const chapterFivePractice: ChapterPart[] = [
  {
    id: 'landkarte',
    menuLabel: 'Carte',
    titleDe: 'Wo liegt das?',
    titleFr: 'Situer des villes dans les pays germanophones',
    image: `${illustrations}/landkarte.webp`,
    kursbuch: 'ex. 1 p. 45',
    arbeitsbuch: 'ex. 1 p. 45',
    objective: 'Tu relies une ville à un pays et tu dis où elle se trouve.',
    rule: {
      title: 'Situer une ville avec liegen',
      explanation: 'Utilise im avec Norden, Süden, Osten ou Westen, et in der avec Mitte. Pour nommer le pays dans la tournure du chapitre, ajoute von. Avec die Schweiz, on dit von der Schweiz.',
      examples: [{
        rows: [
          { label: 'Un point cardinal', cells: [
            'Berlin', { text: 'liegt', tone: 'verb' }, { text: 'im Osten', label: 'Position', tone: 'dative' }, 'von Deutschland.',
          ] },
          { label: 'Le centre', cells: [
            'Luzern', { text: 'liegt', tone: 'verb' }, { text: 'in der Mitte', label: 'Position', tone: 'dative' }, 'von der Schweiz.',
          ] },
        ],
        note: 'Le groupe de lieu répond à Wo? Essaie de repérer séparément le pays et la position.',
      }],
      links: [{ label: 'Les prépositions de lieu', href: '/theorie/grammaire/les-prepositions/' }],
    },
    exercise: {
      title: 'Le carnet du mini-atlas',
      instruction: 'Consulte les repères et complète les phrases.',
      context: [
        { label: 'Deutschland', text: 'Hamburg im Norden (Hafen) · Berlin im Osten (East Side Gallery) · München im Süden (Allianz Arena) · Bochum im Westen (Ruhrgebiet)' },
        { label: 'Schweiz', text: 'Luzern in der Mitte (Kapellbrücke) · Genf im Westen (Genfer See) · Lugano im Süden' },
        { label: 'Österreich', text: 'Wien im Osten (Schloss Schönbrunn) · Innsbruck im Westen' },
      ],
      items: [
        { cue: 'Situe Hambourg. Écris le point cardinal avec im, puis le pays avec von.', sentence: 'Hamburg liegt ___.', gaps: [
          { answer: 'im Norden von Deutschland', hint: 'Hambourg est la ville du nord dans la première fiche.' },
        ] },
        { cue: 'Dans quelle partie de l’Allemagne se trouve Munich ? Écris le groupe de lieu.', sentence: 'München liegt ___ von Deutschland.', gaps: [
          { answer: 'im Süden', hint: 'Cherche München, puis écris im avec le mot pour « sud ».' },
        ] },
        { cue: 'Situe Lucerne dans son pays. Complète avec le groupe de position et von.', sentence: 'Luzern liegt ___ Schweiz.', gaps: [
          { answer: 'in der Mitte von der', hint: 'Pour le centre, utilise in der Mitte. Après von, die Schweiz prend der.' },
        ] },
        { cue: 'Quelle ville du carnet se trouve dans l’ouest de l’Autriche ?', sentence: '___ liegt im Westen von Österreich.', gaps: [
          { answer: 'Innsbruck', hint: 'Dans la dernière fiche, Wien et Innsbruck ont des positions différentes.' },
        ] },
        { cue: 'Berlin et Vienne sont toutes deux à l’est. Dans quel pays se trouve Vienne ?', sentence: 'Berlin und Wien liegen im Osten. Wien liegt in ___.', gaps: [
          { answer: 'Österreich', hint: 'Cherche Wien dans les repères. Le nom du pays est en haut de sa fiche.' },
        ] },
        { cue: 'Dans le carnet, quelle ville du nord est associée au port ?', sentence: 'In ___ gibt es einen Hafen.', gaps: [
          { answer: 'Hamburg', hint: 'Cette ville se trouve au nord de l’Allemagne.' },
        ] },
        { cue: 'Dans quelle partie de la Suisse se trouve Genève ?', sentence: 'Genf liegt ___ von der Schweiz.', gaps: [
          { answer: 'im Westen', variants: ['im Südwesten'], hint: 'Genf est du côté ouest de la Suisse.' },
        ] },
        { cue: 'Bochum se trouve dans l’ouest de quel pays ?', sentence: 'Bochum liegt im Westen von ___.', gaps: [
          { answer: 'Deutschland', hint: 'Le Ruhrgebiet est associé à Bochum dans la première fiche.' },
        ] },
        { cue: 'Dans quelle ville suisse peut-on voir le pont de la Chapelle ?', sentence: 'In ___ kann man die Kapellbrücke sehen.', gaps: [
          { answer: 'Luzern', hint: 'C’est la ville située dans la partie centrale de la Suisse.' },
        ] },
        { cue: 'Pose la question sur l’emplacement de Lugano. Écris le mot interrogatif et le verbe liegen.', sentence: '___ Lugano? – Im Süden von der Schweiz.', gaps: [
          { answer: 'Wo liegt', hint: 'Tu cherches une position. Le verbe conjugué vient après le mot interrogatif.' },
        ] },
      ],
    },
  },
  {
    id: 'reiseziele',
    menuLabel: 'Trajet',
    titleDe: 'Wohin und womit?',
    titleFr: 'La destination et le moyen de transport',
    image: `${illustrations}/reiseziele.webp`,
    kursbuch: 'ex. 2 p. 46',
    arbeitsbuch: 'ex. 3 p. 46',
    objective: 'Tu dis où tu veux aller et comment tu comptes t’y rendre.',
    rule: {
      title: 'Choisir le groupe qui indique le trajet',
      explanation: 'Wohin? demande la destination et Womit? le moyen de transport. Emploie nach avec les villes et les pays sans article. Avec die Schweiz ou die Berge, utilise in die. Pour aller au bord de l’eau, utilise an avec l’article qui convient.',
      table: {
        caption: 'Quatre exemples de destination',
        columns: ['Type de lieu', 'Groupe avec wohin?'],
        rows: [
          [{ text: 'Ville ou pays sans article', lang: 'fr' }, { text: 'nach Wien · nach Italien', tone: 'preposition' }],
          [{ text: 'Pays avec die ou montagnes', lang: 'fr' }, { text: 'in die Türkei · in die Berge', tone: 'preposition' }],
          [{ text: 'Lac (der See)', lang: 'fr' }, { text: 'an den See', tone: 'preposition' }],
          [{ text: 'Mer (das Meer)', lang: 'fr' }, { text: 'ans Meer', tone: 'preposition' }],
        ],
      },
      examples: [{
        rows: [
          { label: 'Le transport', cells: [
            'Wir fahren', { text: 'mit dem Bus', label: 'Womit?', tone: 'dative' }, { text: 'nach Bern.', label: 'Wohin?', tone: 'preposition' },
          ] },
          { label: 'Le souhait', cells: ['Ich', { text: 'möchte', tone: 'verb' }, 'nach Berlin', { text: 'fahren.', tone: 'verb' }] },
        ],
        note: 'Dans ans, an et das se rejoignent. Après mit, on dit par exemple mit dem Zug ou mit dem Schiff. Avec möchte, le verbe de l’action reste à l’infinitif à la fin.',
      }],
      links: [
        { label: 'Les prépositions', href: '/theorie/grammaire/les-prepositions/' },
        { label: 'La place du modal et de l’infinitif', href: '/theorie/syntaxe/les-phrases-avec-verbe-de-modalite/' },
      ],
    },
    exercise: {
      title: 'Des billets pour les vacances',
      instruction: 'Complète les destinations, les transports ou les souhaits.',
      items: [
        { cue: 'Le train va à Hambourg. Écris la destination complète.', sentence: 'Mit dem Zug fahren wir ___.', gaps: [
          { answer: 'nach Hamburg', hint: 'Hamburg est un nom de ville. Quel mot emploies-tu avant la ville ?' },
        ] },
        { cue: 'Nuria part en Suisse. Écris la destination avec le nom allemand du pays.', sentence: 'Nuria fährt ___.', gaps: [
          { answer: 'in die Schweiz', hint: 'La Suisse se dit die Schweiz. Utilise le modèle du pays avec article.' },
        ] },
        { cue: 'Nous voulons partir dans les Alpes pour randonner.', sentence: 'Wir möchten ___ fahren und dort wandern.', gaps: [
          { answer: 'in die Alpen', hint: 'Alpen est au pluriel. Utilise le même début que pour die Berge.' },
        ] },
        { cue: 'Salma aimerait partir au bord de la mer. Utilise Meer.', sentence: 'Salma möchte ___ fahren.', gaps: [
          { answer: 'ans Meer', variants: ['an das Meer'], hint: 'Meer est neutre. Tu peux réunir an et das.' },
        ] },
        { cue: 'Yanis part au bord du lac Léman. Complète avant Genfer See.', sentence: 'Yanis fährt ___ Genfer See.', gaps: [
          { answer: 'an den', hint: 'Pour la destination au bord d’un lac, commence par an. Der See devient den See.' },
        ] },
        { cue: 'Nous partons en voiture en France. Écris le moyen de transport, puis la destination.', sentence: 'Wir fahren ___ ___.', gaps: [
          { answer: 'mit dem Auto', hint: 'Pour le moyen de transport, commence par mit. Auto est neutre.' },
          { answer: 'nach Frankreich', hint: 'Frankreich s’emploie sans article. Utilise nach.' },
        ] },
        { cue: 'Elle se rend au port en bateau. Écris le moyen de transport avec Schiff.', sentence: 'Sie fährt ___ zum Hafen.', gaps: [
          { answer: 'mit dem Schiff', hint: 'Utilise mit et l’article du datif pour das Schiff.' },
        ] },
        { cue: 'Demande la destination du vol. Écris uniquement le mot interrogatif.', sentence: '___ fliegt ihr? – In die Türkei.', gaps: [
          { answer: 'Wohin', hint: 'La réponse donne le lieu où l’on se rend.' },
        ] },
        { cue: 'Nous aimerions aller en Espagne en avion. Conjugue möchten et place fliegen.', sentence: 'Wir ___ nach Spanien ___.', gaps: [
          { answer: 'möchten', hint: 'Choisis la forme de möchten avec wir.' },
          { answer: 'fliegen', hint: 'Après möchten, écris le verbe de déplacement à l’infinitif.' },
        ] },
        { cue: 'Mira part au bord de la Baltique. Complète le groupe avant Ostsee.', sentence: 'Mira fährt ___ Ostsee.', gaps: [
          { answer: 'an die', hint: 'Die Ostsee garde die dans ce groupe de destination.' },
        ] },
        { cue: 'Le voyage mène à Vienne. Ensuite, on y passe la nuit à l’auberge. Complète avec übernachten.', sentence: 'Wir fahren nach Wien. Da ___ wir in der Jugendherberge.', gaps: [
          { answer: 'übernachten', hint: 'Pour passer la nuit, garde la forme de l’infinitif avec wir, après Da.' },
        ] },
      ],
    },
  },
  {
    id: 'jugendherberge',
    menuLabel: 'Auberge',
    titleDe: 'Eine Nacht in der Jugendherberge',
    titleFr: 'Lire les infos et réserver dans une auberge',
    image: `${illustrations}/jugendherberge.webp`,
    kursbuch: 'ex. 3–5 p. 47',
    arbeitsbuch: 'ex. 4–5 p. 47',
    objective: 'Tu regroupes les informations d’une auberge et tu les utilises dans un échange de réservation.',
    rule: {
      title: 'Ranger les informations pour mieux les retrouver',
      explanation: 'Pour préparer la réservation, regroupe les mots-clés par thème. Fais une branche pour les dates et les horaires, une pour le prix et une pour les activités ou les conditions de séjour.',
      examples: [
        { label: 'Organiser les notes', rows: [
          { label: 'Dates', cells: ['Ankunft am Dienstag · Abfahrt am Donnerstag'] },
          { label: 'Prix', cells: ['28 Franken pro Person und Nacht'] },
          { label: 'Activités', cells: ['Volleyball spielen · Musik machen'] },
        ] },
        { label: 'Transformer une note en question', rows: [
          { label: 'Arrivée', cells: ['Wann', { text: 'kommt', tone: 'verb' }, 'ihr', { text: 'an?', label: 'Particule', tone: 'verb' }] },
          { label: 'Départ', cells: ['Wann', { text: 'fahrt', tone: 'verb' }, 'ihr', { text: 'ab?', label: 'Particule', tone: 'verb' }] },
        ], note: 'Repère la différence entre ankommen, qui indique l’arrivée, et abfahren, qui indique le départ.' },
      ],
      links: [{ label: 'Poser une question', href: '/theorie/syntaxe/les-questions/' }],
    },
    exercise: {
      title: 'Réserver à l’auberge Burgblick',
      instruction: 'Consulte la fiche fictive et complète l’échange.',
      context: [
        { label: 'Ort', text: 'Jugendherberge Burgblick · in einer Burg über dem See' },
        { label: 'Termin', text: 'Ankunft Freitag, 10. Juli, ab 16 Uhr · Abfahrt Sonntag, 12. Juli, bis 10 Uhr' },
        { label: 'Zimmer', text: 'Vierbettzimmer frei für eine Familie' },
        { label: 'Preis', text: '32 Franken pro Person und Nacht · Frühstück inklusive' },
        { label: 'Freizeit', text: 'Fussball und Tischtennis · Cafeteria' },
        { label: 'Rezeption', text: 'Mitgliedskarte zeigen' },
      ],
      items: [
        { cue: 'Réserve la chambre décrite. Indique pour combien de personnes et écris le verbe de réservation.', sentence: 'Guten Tag. Ich möchte ein Zimmer für ___ Personen ___.', gaps: [
          { answer: 'vier', variants: ['4'], hint: 'Vierbettzimmer indique le nombre de lits.' },
          { answer: 'reservieren', variants: ['buchen'], hint: 'Après möchte, écris le verbe de réservation à l’infinitif.' },
        ] },
        { cue: 'L’auberge demande à quelle heure le groupe arrive. Utilise ankommen.', sentence: 'Wann ___ ihr ___? – Am Freitag ab 16 Uhr.', gaps: [
          { answer: 'kommt', hint: 'Écris le verbe kommen avec ihr.' },
          { answer: 'an', hint: 'La particule d’ankommen est à la fin.' },
        ] },
        { cue: 'La famille annonce son départ. Utilise abfahren.', sentence: 'Wir ___ am Sonntag bis 10 Uhr ___.', gaps: [
          { answer: 'fahren', hint: 'Conjugue fahren avec wir.' },
          { answer: 'ab', hint: 'Quelle particule indique le départ ?' },
        ] },
        { cue: 'Annonce le tarif. Écris le verbe kosten puis le prix pour une personne et une nuit.', sentence: 'Das Zimmer ___ ___ Franken pro Person und Nacht.', gaps: [
          { answer: 'kostet', hint: 'Le sujet Das Zimmer est au singulier.' },
          { answer: '32', variants: ['zweiunddreissig'], hint: 'Reprends le montant sous Preis.' },
        ] },
        { cue: 'Quel repas est compris dans le prix ?', sentence: 'Das ___ ist im Preis inbegriffen.', gaps: [
          { answer: 'Frühstück', hint: 'Le mot inklusive annonce ce qui est déjà compris dans le prix.' },
        ] },
        { cue: 'Dans quel type de bâtiment se trouve l’auberge ? Reprends le nom de la fiche.', sentence: 'Die Jugendherberge liegt in einer ___ über dem See.', gaps: [
          { answer: 'Burg', hint: 'La rubrique Ort donne un nom féminin pour un château fort.' },
        ] },
        { cue: 'En plus du football, à quel jeu peut-on jouer ?', sentence: 'Dort kann man Fussball und ___ spielen.', gaps: [
          { answer: 'Tischtennis', variants: ['Pingpong', 'Ping-Pong'], hint: 'Cherche la deuxième activité de la fiche.' },
        ] },
        { cue: 'Que faut-il montrer à la réception ?', sentence: 'An der Rezeption zeigt man eine ___.', gaps: [
          { answer: 'Mitgliedskarte', hint: 'Le mot contient Karte et désigne la carte de membre.' },
        ] },
        { cue: 'Pour une arrivée vendredi et un départ dimanche, combien de nuits réserve-t-on ?', sentence: 'Wir bleiben ___ Nächte.', gaps: [
          { answer: 'zwei', variants: ['2'], hint: 'Compte les nuits du vendredi au samedi et du samedi au dimanche.' },
        ] },
        { cue: 'Demande le prix pour une nuit avec petit-déjeuner.', sentence: '___ eine Nacht mit Frühstück?', gaps: [
          { answer: 'Wie viel kostet', variants: ['Wie teuer ist', 'Was kostet'], hint: 'Commence par une expression qui demande le prix, puis mets le verbe au singulier.' },
        ] },
      ],
    },
  },
  {
    id: 'imbiss',
    menuLabel: 'Snack',
    titleDe: 'Was möchten Sie, bitte?',
    titleFr: 'Commander à manger et à boire',
    image: `${illustrations}/imbiss.webp`,
    kursbuch: 'ex. 6–7 p. 48',
    arbeitsbuch: 'ex. 6 et 7a–b p. 48, ex. 7c–d p. 49',
    objective: 'Tu formules une commande polie et tu choisis l’article adapté au plat ou au récipient.',
    rule: {
      title: 'Commander une boisson, un plat ou une portion',
      explanation: 'Pour commander, tu peux dire Ich möchte, Ich nehme ou Ich hätte gern. Après ces formules, un nom masculin prend einen. Au féminin, eine reste eine. Au neutre, ein reste ein. Pour une portion, regarde le genre du nom qui précède l’aliment.',
      table: {
        caption: 'L’article du groupe commandé',
        columns: ['Nom', 'Dans la commande'],
        rows: [
          ['der Hamburger', { text: 'einen Hamburger', tone: 'accusative' }],
          ['die Currywurst', { text: 'eine Currywurst', tone: 'accusative' }],
          ['das Eis', { text: 'ein Eis', tone: 'accusative' }],
        ],
      },
      examples: [
        { label: 'Les formules de commande', rows: [
          { label: 'À un adulte', cells: ['Was', { text: 'möchten', tone: 'verb' }, 'Sie, bitte?'] },
          { label: 'La réponse', cells: ['Ich hätte gern', { text: 'einen Teller', label: 'der Teller', tone: 'accusative' }, 'Tomatensuppe.'] },
        ] },
        { label: 'Les formes de nehmen', rows: [
          { label: 'Je', cells: ['Ich', { text: 'nehme', tone: 'verb' }, 'einen Hamburger.'] },
          { label: 'Tu', cells: ['Was', { text: 'nimmst', tone: 'verb' }, 'du?'] },
          { label: 'Il ou elle', cells: ['Sami', { text: 'nimmt', tone: 'verb' }, 'eine Currywurst.'] },
        ] },
      ],
      links: [{ label: 'Les cas et les articles', href: '/theorie/grammaire/les-cas-theorie-de-base/' }],
    },
    exercise: {
      title: 'À toi de compléter la commande',
      instruction: 'Observe les produits ou lis les indications. Complète la commande.',
      supportImage: {
        src: `${illustrations}/imbiss-tafel.webp`,
        alt: 'En haut à gauche, de la soupe dans une assiette creuse. En haut à droite, de l’eau dans une bouteille. En bas à gauche, une part de gâteau. En bas à droite, du cola dans une canette.',
        caption: 'La planche sert aux quatre premières phrases. La dernière boisson illustrée est du cola.',
        width: 620,
        height: 612,
      },
      items: [
        { cue: 'Choisis la soupe en haut à gauche. Précise le récipient et son article.', sentence: 'Ich nehme ___ Suppe.', gaps: [
          { answer: 'einen Teller', hint: 'Observe le rebord de l’assiette. Der Teller prend einen dans la commande.' },
        ] },
        { cue: 'Commande l’eau en haut à droite. Précise le récipient et son article.', sentence: 'Ich möchte ___ Wasser.', gaps: [
          { answer: 'eine Flasche', hint: 'Cherche le mot féminin pour la bouteille, avec l’article indéfini.' },
        ] },
        { cue: 'Choisis le gâteau en bas à gauche. Écris le groupe qui indique une seule part.', sentence: 'Ich hätte gern ___ Kuchen.', gaps: [
          { answer: 'ein Stück', variants: ['ein Stückchen'], hint: 'Une part de gâteau se dit ein avec le mot pour « morceau ».' },
        ] },
        { cue: 'Choisis le cola en bas à droite. Précise le récipient et son article.', sentence: 'Nora möchte ___ Cola.', gaps: [
          { answer: 'eine Dose', hint: 'Le petit récipient en métal est une canette. Le nom est féminin.' },
        ] },
        { cue: 'Commande une salade et un sandwich au fromage. Écris les deux articles indéfinis.', sentence: 'Ich möchte ___ Salat und ___ Käsebrötchen.', gaps: [
          { answer: 'einen', hint: 'Der Salat est masculin. Choisis l’article qui change après möchte.' },
          { answer: 'ein', hint: 'Das Käsebrötchen est neutre. Son article indéfini garde sa forme.' },
        ] },
        { cue: 'Demande à plusieurs amis ce qu’ils aimeraient commander. Utilise möchten avec ihr.', sentence: 'Und ihr? Was ___ ihr, bitte?', gaps: [
          { answer: 'möchtet', hint: 'Avec ihr, le verbe se termine par -t.' },
        ] },
        { cue: 'Mon frère prend une glace. Conjugue nehmen.', sentence: 'Mein Bruder ___ ein Eis.', gaps: [
          { answer: 'nimmt', hint: 'Avec er, le radical de nehmen change.' },
        ] },
        { cue: 'Emma aimerait un verre de jus de pomme.', sentence: 'Emma hätte gern ___.', gaps: [
          { answer: 'ein Glas Apfelsaft', hint: 'Le verre est neutre. Ajoute ensuite le mot du chapitre pour « jus de pomme ».' },
        ] },
        { cue: 'Amir ne veut rien boire, car il n’a pas soif.', sentence: 'Ich möchte ___ trinken. Ich habe ___ Durst.', gaps: [
          { answer: 'nichts', hint: 'Écris le mot pour « rien ».' },
          { answer: 'keinen', hint: 'Der Durst est masculin. Mets kein à la forme utilisée après haben.' },
        ] },
        { cue: 'Tu prends deux portions de frites. Écris le nom de l’unité au pluriel.', sentence: 'Ich nehme zwei ___ Pommes.', gaps: [
          { answer: 'Portionen', hint: 'Pour compter plusieurs portions, ajoute -en à Portion.' },
        ] },
        { cue: 'Écris le début de la question sur le prix total.', sentence: '___ das alles zusammen?', gaps: [
          { answer: 'Was kostet', variants: ['Wie viel kostet', 'Wie teuer ist', 'Was macht'],
            hint: 'Cherche une tournure pour demander combien coûtent les produits au total.' },
        ] },
        { cue: 'Commande une tasse de thé. Complète avec le récipient et son article.', sentence: 'Ich hätte gern ___ Tee.', gaps: [
          { answer: 'eine Tasse', hint: 'Le nom du récipient est féminin, comme Flasche et Dose.' },
        ] },
      ],
    },
  },
  {
    id: 'postkarte',
    menuLabel: 'Postale',
    titleDe: 'Grüsse aus den Ferien!',
    titleFr: 'Retrouver les éléments d’une carte postale',
    image: `${illustrations}/postkarte.webp`,
    kursbuch: 'ex. 8–10 p. 49',
    arbeitsbuch: 'ex. 8–9 p. 49',
    objective: 'Tu repères quelles formules ouvrent et ferment une carte, puis tu y intègres des détails sur le séjour.',
    rule: {
      title: 'Adapter le texte au séjour et au destinataire',
      explanation: 'Repère le prénom, le lieu, la météo et les activités. Ces détails changent selon le voyage. La salutation, la manière de dire où l’on est et la formule de fin donnent à la carte son ordre.',
      examples: [
        { label: 'Le début et la fin', rows: [
          { label: 'Saluer', cells: [{ text: 'Lieber Nilas,', label: 'Destinataire' }] },
          { label: 'Situer', cells: ['Hier in', { text: 'Bern', label: 'Lieu' }, 'ist es kühl.'] },
          { label: 'Terminer', cells: ['Viele Grüsse! Deine Eda'] },
        ] },
        { label: 'Parler d’hier', rows: [
          { label: 'Où on était', cells: [{ text: 'Gestern', tone: 'time' }, { text: 'waren', tone: 'verb' }, 'wir im Kino.'] },
          { label: 'Comment c’était', cells: ['Wir', { text: 'hatten', tone: 'verb' }, 'viel Spass.'] },
        ], note: 'Pour parler d’un lieu, reprends sein au prétérit. Pour ce qu’on avait ou ce qu’on a éprouvé, reprends haben.' },
      ],
      links: [{ label: 'Le prétérit de sein et haben', href: '/theorie/conjugaison/preterit/' }],
    },
    exercise: {
      title: 'La carte de Samira au bord du lac',
      instruction: 'Lis les notes de Samira et complète les lignes de sa carte.',
      context: [
        { label: 'Adresse', text: 'an Tante Lea · von Samira' },
        { label: 'Ort und Wetter', text: 'Konstanz am Bodensee · sonnig und warm' },
        { label: 'Gestern', text: 'mit ihrer Cousine im Museum · viel Spass' },
        { label: 'Heute', text: 'im Hafen viele Schiffe sehen · das Käsebrötchen war lecker' },
        { label: 'Morgen', text: 'mit dem Schiff einen Ausflug machen' },
      ],
      items: [
        { cue: 'Choisis la formule qui convient à la tante de Samira.', sentence: '___ Tante Lea,', gaps: [
          { answer: 'Liebe', variants: ['Hallo'], hint: 'Devant le nom d’une femme, la salutation avec lieb- se termine par -e.' },
        ] },
        { cue: 'De quelle ville Samira envoie-t-elle la carte ?', sentence: 'Herzliche Grüsse aus ___!', gaps: [
          { answer: 'Konstanz', hint: 'Cherche le nom de la ville au bord du Bodensee.' },
        ] },
        { cue: 'Donne les deux adjectifs qui décrivent le temps.', sentence: 'Hier in Konstanz ist es ___.', gaps: [
          { answer: 'sonnig und warm', variants: ['warm und sonnig'], hint: 'Reprends les deux mots de la ligne Ort und Wetter et relie-les avec und.' },
        ] },
        { cue: 'Samira indique où elle était hier. Complète avec sein au passé et le nom du lieu.', sentence: 'Gestern ___ ich mit meiner Cousine im ___.', gaps: [
          { answer: 'war', hint: 'Samira parle d’elle-même au passé. Choisis la forme de sein avec ich.' },
          { answer: 'Museum', hint: 'La rubrique Gestern indique le lieu visité avec sa cousine.' },
        ] },
        { cue: 'Samira et sa cousine se sont bien amusées. Utilise haben au passé.', sentence: 'Wir ___ dort viel ___.', gaps: [
          { answer: 'hatten', hint: 'Le sujet est wir. Choisis haben au prétérit.' },
          { answer: 'Spass', variants: ['Vergnügen', 'Freude'], hint: 'L’expression Spass haben signifie bien s’amuser.' },
        ] },
        { cue: 'Où Samira voit-elle beaucoup de bateaux aujourd’hui ?', sentence: 'Heute sehe ich im ___ viele Schiffe.', gaps: [
          { answer: 'Hafen', hint: 'Le nom du lieu où arrivent les bateaux est dans les notes.' },
        ] },
        { cue: 'Samira dit que son sandwich était très bon. Utilise sein au passé.', sentence: 'Das Käsebrötchen ___ echt gut.', gaps: [
          { answer: 'war', hint: 'Le sujet est un seul sandwich. Choisis sein au prétérit.' },
        ] },
        { cue: 'Quel moyen de transport les attend demain ? Utilise le mot de la fiche.', sentence: 'Morgen möchten wir mit dem ___ einen Ausflug machen.', gaps: [
          { answer: 'Schiff', hint: 'Relis la dernière ligne pour savoir comment se fera l’excursion.' },
        ] },
        { cue: 'Samira suggère de visiter le lieu culturel d’hier. Écris le nom avec un article.', sentence: 'Hier kann man ___ besuchen.', gaps: [
          { answer: 'ein Museum', variants: ['das Museum'], hint: 'La note Gestern indique le lieu qui se visite avec sa cousine.' },
        ] },
        { cue: 'Choisis une formule de fin de carte.', sentence: '___! Deine Samira', gaps: [
          { answer: 'Viele Grüsse', variants: ['Liebe Grüsse', 'Herzliche Grüsse', 'Schöne Grüsse', 'Bis bald', 'Bis dann', 'Tschüs', 'Tschüss'],
            hint: 'Tu peux envoyer des salutations ou dire à bientôt.' },
        ] },
      ],
    },
  },
  {
    id: 'ausfluege',
    menuLabel: 'Sorties',
    titleDe: 'Wohin und warum?',
    titleFr: 'Choisir une sortie et expliquer son choix',
    image: `${illustrations}/ausfluege.webp`,
    kursbuch: 'ex. 11–12 p. 50',
    arbeitsbuch: 'ex. 10 p. 50 et ex. 11 p. 51',
    objective: 'Tu relies une activité à un lieu ou à un camp et tu expliques pourquoi il convient.',
    rule: {
      title: 'Faire correspondre une envie à une offre',
      explanation: 'Repère d’abord ce que la personne aime ou souhaite faire. Cherche ensuite une activité qui correspond dans les descriptions. Tu peux annoncer la destination dans une phrase, puis donner la raison dans une deuxième.',
      examples: [{
        rows: [
          { label: 'L’envie', cells: ['Nila wandert gern.'] },
          { label: 'L’offre', cells: ['Bergcamp', { text: 'Touren zu Fuss', label: 'Indice de randonnée' }] },
          { label: 'Le choix et sa raison', cells: ['Nila fährt in die Berge. Sie möchte dort wandern.'] },
        ],
        note: 'Un indice précis, comme un concert ou un sport, aide à justifier le choix du lieu.',
      }],
    },
    exercise: {
      title: 'Quelle sortie leur correspond ?',
      instruction: 'Compare les envies aux idées de sortie. Complète avec les lieux ou les raisons.',
      context: [
        { label: 'Elbphilharmonie', text: 'ein Konzert hören' },
        { label: 'Binnenalster', text: 'am Wasser spazieren' },
        { label: 'Speicherstadt', text: 'alte Speicher am Wasser anschauen' },
        { label: 'Fischmarkt', text: 'ein Fischbrötchen probieren' },
        { label: 'Sportcamp', text: 'am Meer surfen' },
        { label: 'Actioncamp', text: 'in den Bergen wandern und klettern' },
      ],
      items: [
        { cue: 'Ruben veut écouter un concert à Hambourg. Complète avec le nom du lieu.', sentence: 'Ruben möchte in der ___ ein Konzert hören.', gaps: [
          { answer: 'Elbphilharmonie', hint: 'Cherche le lieu dont l’offre mentionne un concert.' },
        ] },
        { cue: 'Lena veut se promener au bord de l’eau. Choisis le lieu qui propose cette activité.', sentence: 'Lena geht an die ___. Sie geht gern am Wasser spazieren.', gaps: [
          { answer: 'Binnenalster', hint: 'Repère am Wasser avec le verbe spazieren.' },
        ] },
        { cue: 'Noor veut voir les anciens entrepôts au bord de l’eau.', sentence: 'In der ___ kann Noor alte Speicher anschauen.', gaps: [
          { answer: 'Speicherstadt', hint: 'Le nom de ce quartier commence comme celui des entrepôts.' },
        ] },
        { cue: 'Aylin veut goûter un sandwich au poisson. Quel marché choisit-elle ?', sentence: 'Aylin geht auf den ___. Sie möchte ein Fischbrötchen probieren.', gaps: [
          { answer: 'Fischmarkt', hint: 'La description associe Fischbrötchen à ce marché.' },
        ] },
        { cue: 'Yara choisit le camp où elle peut faire de l’escalade. Écris le groupe de destination et le verbe qui explique son choix.', sentence: 'Yara fährt ___. Sie möchte dort ___.', gaps: [
          { answer: 'in die Berge', variants: ['ins Gebirge'], hint: 'Cherche le lieu du camp. Après fahren, écris le groupe qui répond à Wohin?' },
          { answer: 'klettern', variants: ['bergsteigen'], hint: 'Dans la description, distingue randonner et grimper.' },
        ] },
        { cue: 'Milan veut surfer au bord de la mer. Quelle offre lui convient ?', sentence: 'Milan fährt ans Meer. Das ___ passt zu ihm.', gaps: [
          { answer: 'Sportcamp', hint: 'Repère le sport qui se pratique sur les vagues.' },
        ] },
        { cue: 'Complète la raison de Milan en conjuguant möchten.', sentence: 'Er ___ dort surfen.', gaps: [
          { answer: 'möchte', hint: 'Milan correspond à er. Surfen est déjà l’infinitif de l’activité.' },
        ] },
        { cue: 'Quel camp propose l’activité que Yara souhaite faire ?', sentence: 'Yara geht in ein ___ in den Bergen.', gaps: [
          { answer: 'Actioncamp', hint: 'Relis les deux offres de vacances et cherche celle qui contient klettern.' },
        ] },
        { cue: 'Demande à un camarade pour quelle raison il va à Hambourg. Place le mot interrogatif, fahren et du.', sentence: '___ nach Hamburg?', gaps: [
          { answer: 'Warum fährst du', variants: ['Wieso fährst du', 'Weshalb fährst du'], hint: 'Commence par « pourquoi ». Mets ensuite fahren avec du, puis le sujet.' },
        ] },
        { cue: 'Indique ce qu’on peut faire dans la Speicherstadt. Place können et man après le lieu.', sentence: 'In der Speicherstadt ___ alte Speicher anschauen.', gaps: [
          { answer: 'kann man', hint: 'Le lieu est au début. Écris le modal conjugué puis man, avec l’activité à la fin.' },
        ] },
      ],
    },
  },
  {
    id: 'vorschlaege',
    menuLabel: 'Choix',
    titleDe: 'Einverstanden?',
    titleFr: 'Proposer une sortie et se mettre d’accord',
    image: `${illustrations}/vorschlaege.webp`,
    kursbuch: 'ex. 13–15 p. 51',
    arbeitsbuch: 'ex. 12–13 p. 51',
    objective: 'Tu distingues une idée, un refus, une autre proposition et un accord dans une discussion.',
    rule: {
      title: 'Repérer le rôle de chaque réplique',
      explanation: 'Une discussion commence souvent par une idée. En cas de refus, tu peux donner une raison, puis proposer une autre destination avec lieber. Quand la proposition convient, indique clairement que tu es d’accord.',
      examples: [
        { label: 'Proposer et réagir', rows: [
          { label: 'Une idée', cells: ['Ich habe eine Idee. Wir fahren nach Genf.'] },
          { label: 'Une objection', cells: ['Heute? Das finde ich nicht so gut. Die Fahrt ist zu lang.'] },
        ] },
        { label: 'Proposer autrement et accepter', rows: [
          { label: 'Une autre idée', cells: ['Ich möchte', { text: 'lieber', label: 'Préférence' }, 'nach Lausanne fahren.'] },
          { label: 'Un accord', cells: [{ text: 'Einverstanden!', label: 'Accord' }, 'Lausanne finde ich auch gut.'] },
        ] },
      ],
    },
    exercise: {
      title: 'Où ira la classe ?',
      instruction: 'Suis les avis du groupe et complète les répliques.',
      context: [
        { label: 'Ida', text: 'zuerst Zürich · Museum' },
        { label: 'Noé', text: 'Zürich zu weit · lieber Basel · Deutsch sprechen' },
        { label: 'Lina', text: 'Basel gut · mit dem Zug · nicht so teuer' },
        { label: 'Alle', text: 'zum Schluss einverstanden · nach Basel fahren' },
      ],
      items: [
        { cue: 'Ida lance sa proposition. Utilise un article et le nom « idée » ou « proposition ».', sentence: 'Ich habe ___. Wir fahren nach Zürich.', gaps: [
          { answer: 'eine Idee', variants: ['einen Vorschlag'], hint: 'Tu peux dire « j’ai une idée » ou « j’ai une proposition ».' },
        ] },
        { cue: 'Noé dit qu’il trouve cette idée peu intéressante. Complète la formule du désaccord.', sentence: 'Nach Zürich? Das finde ich ___.', gaps: [
          { answer: 'nicht gut', variants: ['nicht so gut', 'nicht besonders gut', 'langweilig', 'nicht toll', 'nicht überzeugend'],
            hint: 'Tu peux utiliser gut avec une négation pour dire que tu n’es pas d’accord.' },
        ] },
        { cue: 'Noé explique son objection. Pour lui, la distance est trop grande.', sentence: 'Zürich ist uns ___.', gaps: [
          { answer: 'zu weit', variants: ['zu weit weg', 'zu weit entfernt'], hint: 'Associe « trop » et le mot du chapitre pour « loin ».' },
        ] },
        { cue: 'Noé indique qu’il préférerait aller à Bâle. Écris le début de sa préférence.', sentence: 'Ich ___ nach Basel fahren.', gaps: [
          { answer: 'möchte lieber', variants: ['will lieber', 'würde lieber'], hint: 'Après la forme du verbe de souhait, ajoute le mot « de préférence ».' },
        ] },
        { cue: 'Noé dit qu’on peut y parler allemand. Conjugue können.', sentence: 'In Basel ___ man Deutsch sprechen.', gaps: [
          { answer: 'kann', hint: 'Le sujet est man et correspond à une troisième personne au singulier.' },
        ] },
        { cue: 'Lina propose un moyen de transport. Complète avec le groupe qui indique le train.', sentence: 'Dann können wir ___ fahren.', gaps: [
          { answer: 'mit dem Zug', variants: ['mit der Bahn'], hint: 'Utilise mit et le groupe qui convient pour « en train ».' },
        ] },
        { cue: 'Lina précise que ce trajet est abordable.', sentence: 'Die Fahrt ist nicht so ___.', gaps: [
          { answer: 'teuer', variants: ['kostspielig'], hint: 'Après nicht so, écris l’adjectif qui signifie « cher ».' },
        ] },
        { cue: 'Ida accepte le choix de Bâle. Complète pour dire que c’est une bonne idée.', sentence: 'Das ist eine ___.', gaps: [
          { answer: 'gute Idee', variants: ['tolle Idee', 'prima Idee', 'super Idee', 'sehr gute Idee'],
            hint: 'Reprends Idee après un adjectif positif adapté au féminin.' },
        ] },
        { cue: 'Tout le groupe est d’accord. Écris une formule courte pour accepter.', sentence: '___! Basel passt für uns alle.', gaps: [
          { answer: 'Einverstanden', variants: ['Abgemacht', 'Okay', 'OK', 'O. K.', 'O.K.', 'In Ordnung', 'Alles klar', 'Super'],
            hint: 'Le mot du chapitre veut dire « d’accord » quand on accepte une proposition.' },
        ] },
        { cue: 'La classe annonce son souhait commun. Conjugue möchten et indique le verbe de déplacement.', sentence: 'Also, wir ___ alle nach Basel ___.', gaps: [
          { answer: 'möchten', hint: 'Le groupe parle avec wir. Choisis la forme du modal qui exprime le souhait.' },
          { answer: 'fahren', hint: 'Le groupe fera le trajet en train. Écris l’infinitif à la fin.' },
        ] },
      ],
    },
  },
];
