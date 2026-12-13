import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/9h-k1';

export const chapterOnePractice: ChapterPart[] = [
  {
    id: 'loisirs',
    menuLabel: 'Révision',
    titleDe: 'Hobbys und Wochentage',
    titleFr: 'Loisirs et jours de la semaine',
    image: `${illustrations}/hobbys.webp`,
    kursbuch: 'ex. 1 p. 7',
    arbeitsbuch: 'ex. 1–2 p. 7',
    objective: 'Tu retrouves les mots des loisirs et tu dis quand ces activités ont lieu.',
    rule: {
      title: 'Commencer par le jour et garder le verbe en deuxième position',
      explanation: 'Pour dire quel jour tu fais une activité, utilise am. Tu peux mettre le jour en tête pour le mettre en valeur. Tout le groupe am Mittwoch compte comme une seule place. Le verbe vient ensuite, puis le sujet.',
      examples: [{
        rows: [
          { label: 'La personne d’abord', cells: [
            { text: 'Ich', label: 'Sujet', tone: 'nominative' }, { text: 'spiele', label: 'Verbe', tone: 'verb' },
            { text: 'am Mittwoch', label: 'Jour', tone: 'time' }, 'Karten.',
          ] },
          { label: 'Le jour d’abord', cells: [
            { text: 'Am Mittwoch', label: 'Jour', tone: 'time' }, { text: 'spiele', label: 'Verbe', tone: 'verb' },
            { text: 'ich', label: 'Sujet', tone: 'nominative' }, 'Karten.',
          ] },
        ],
      }],
      links: [{ label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' }],
    },
    exercise: {
      title: 'Une semaine bien remplie',
      instruction: 'Complète l’agenda d’Ari avec les mots du chapitre.',
      items: [
        { cue: 'Lundi · jouer au football', sentence: 'Am ___ spiele ich Fussball.', gaps: [
          { answer: 'Montag', hint: 'Cherche le jour entre Sonntag et Dienstag.' },
        ] },
        { cue: 'Mardi · nager. Écris le verbe et le sujet.', sentence: 'Am Dienstag ___.', gaps: [
          { answer: 'schwimme ich', hint: 'Le jour est au début. Place schwimmen conjugué avant ich.' },
        ] },
        { cue: 'Mercredi · lire', sentence: 'Am ___ lese ich ein Buch.', gaps: [
          { answer: 'Mittwoch', hint: 'Cherche le jour du milieu de la semaine de classe.' },
        ] },
        { cue: 'Jeudi · jouer du piano', sentence: 'Am Donnerstag spiele ich ___.', gaps: [
          { answer: 'Klavier', hint: 'Cherche le nom de l’instrument à touches.' },
        ] },
        { cue: 'Vendredi · écouter de la musique', sentence: 'Am Freitag ___ ich Musik.', gaps: [
          { answer: 'höre', hint: 'Le verbe de l’écoute est hören. Quelle forme va avec ich ?' },
        ] },
        { cue: 'Après l’école · retrouver des amis. Écris le verbe et le sujet.', sentence: 'Nach der Schule ___ Freunde.', gaps: [
          { answer: 'treffe ich', hint: 'Nach der Schule occupe la première place. Utilise treffen avec ich.' },
        ] },
        { cue: 'Samedi · faire du cheval', sentence: 'Am ___ reite ich.', gaps: [
          { answer: 'Samstag', variants: ['Sonnabend'], hint: 'C’est le premier des deux jours du week-end.' },
        ] },
        { cue: 'Dimanche · jouer au hockey sur glace', sentence: 'Am Sonntag spiele ich ___.', gaps: [
          { answer: 'Eishockey', hint: 'Combine le mot allemand pour glace avec Hockey.' },
        ] },
        { cue: 'Le week-end · jouer de la guitare', sentence: 'Am ___ spiele ich Gitarre.', gaps: [
          { answer: 'Wochenende', hint: 'Cherche le mot qui désigne le samedi et le dimanche ensemble.' },
        ] },
      ],
    },
  },
  {
    id: 'consignes',
    menuLabel: 'Consignes',
    titleDe: 'Klassensprache',
    titleFr: 'Langage de la classe',
    image: `${illustrations}/klassensprache.webp`,
    kursbuch: 'ex. 2 p. 8',
    arbeitsbuch: 'ex. 3–4 p. 8',
    objective: 'Tu comprends les consignes du prof et tu complètes un ordre adressé à toute la classe.',
    rule: {
      title: 'Donner une consigne à plusieurs élèves',
      explanation: 'Prends la forme du présent avec ihr et enlève ihr. Commence la consigne par le verbe. Avec aufmachen ou zuhören, place la particule à la fin.',
      examples: [
        {
          label: 'Verbe simple',
          rows: [
            { label: 'Présent avec ihr', cells: [
              { text: 'Ihr', label: 'Sujet à retirer', tone: 'nominative', omit: true },
              { text: 'schreibt', label: 'Verbe', tone: 'verb' },
              'eure Namen.',
            ] },
            { label: 'Consigne', cells: [
              { text: 'Schreibt', label: 'Verbe en tête', tone: 'verb' },
              'eure Namen!',
            ] },
          ],
        },
        {
          label: 'Verbe séparable',
          rows: [
            { label: 'Présent avec ihr', cells: [
              { text: 'Ihr', label: 'Sujet à retirer', tone: 'nominative', omit: true },
              { text: 'macht', label: 'Verbe', tone: 'verb' },
              'die Hefte',
              { text: 'auf', label: 'Particule finale', tone: 'tail' },
            ] },
            { label: 'Consigne', cells: [
              { text: 'Macht', label: 'Verbe en tête', tone: 'verb' },
              'die Hefte',
              { text: 'auf!', label: 'Particule finale', tone: 'tail' },
            ] },
          ],
          note: 'Le verbe aufmachen se partage entre le début et la fin de la consigne.',
        },
      ],
      links: [{ label: 'Les verbes à particule séparable', href: '/theorie/conjugaison/verbes-separables/' }, { label: 'L’impératif', href: '/theorie/conjugaison/imperatif/' }],
    },
    exercise: {
      title: 'Le prof donne le signal',
      instruction: 'Complète les consignes avec le verbe indiqué.',
      items: [
        { cue: 'Les manuels d’allemand sont fermés. · aufmachen', sentence: '___ eure Deutschbücher ___!', gaps: [
          { answer: 'Macht', hint: 'Commence par la forme de machen avec ihr, sans le sujet.' },
          { answer: 'auf', hint: 'Cherche la particule de aufmachen.' },
        ] },
        { cue: 'La classe regarde la photo de l’école. · ansehen', sentence: '___ das Foto der Schule ___!', gaps: [
          { answer: 'Seht', hint: 'Pars de ihr seht et enlève le sujet.' },
          { answer: 'an', hint: 'Quelle partie de ansehen est séparée du verbe ?' },
        ] },
        { cue: 'En informatique, il manque un mot dans le dialogue. · ergänzen', sentence: '___ das Wort im Dialog!', gaps: [
          { answer: 'Ergänzt', hint: 'Enlève -en à ergänzen et ajoute la terminaison de ihr.' },
        ] },
        { cue: 'En histoire, il faut cocher la bonne date. · ankreuzen', sentence: '___ das richtige Datum ___!', gaps: [
          { answer: 'Kreuzt', hint: 'Conjugue kreuzen avec ihr et enlève le sujet.' },
          { answer: 'an', hint: 'La particule de ankreuzen se place tout à la fin.' },
        ] },
        { cue: 'La classe doit répéter le nom des matières. · nachsprechen', sentence: '___ die Namen der Schulfächer ___!', gaps: [
          { answer: 'Sprecht', hint: 'Avec ihr, le e de sprechen reste un e. Pense à la terminaison du pluriel.' },
          { answer: 'nach', hint: 'Ce petit mot indique qu’on répète après quelqu’un.' },
        ] },
        { cue: 'Deux élèves jouent un dialogue pour le groupe. · vorspielen', sentence: '___ einen kurzen Dialog ___!', gaps: [
          { answer: 'Spielt', hint: 'Utilise la forme de spielen pour plusieurs élèves.' },
          { answer: 'vor', hint: 'Cherche la particule au début de vorspielen.' },
        ] },
        { cue: 'Le groupe note les jours dans le cahier. · notieren', sentence: '___ die Wochentage im Heft!', gaps: [
          { answer: 'Notiert', hint: 'La consigne s’adresse à un groupe. Pense à ihr.' },
        ] },
        { cue: 'La classe discute de l’horaire par deux. · sprechen', sentence: '___ zu zweit über den Stundenplan!', gaps: [
          { answer: 'Sprecht', hint: 'Conjugue sprechen avec ihr, puis enlève le pronom.' },
        ] },
        { cue: 'Le prof demande à la classe d’écouter attentivement. · zuhören', sentence: '___ gut ___!', gaps: [
          { answer: 'Hört', hint: 'Pars de ihr hört. Dans une consigne, enlève ihr.' },
          { answer: 'zu', hint: 'Cherche la particule de zuhören.' },
        ] },
      ],
    },
  },
  {
    id: 'se-presenter',
    menuLabel: 'Portraits',
    titleDe: 'Steckbriefe',
    titleFr: 'Fiches de présentation',
    image: `${illustrations}/steckbriefe.webp`,
    kursbuch: 'ex. 3 p. 8 et ex. 4–5 p. 9',
    arbeitsbuch: 'ex. 5–6 p. 9',
    objective: 'Tu complètes des phrases-types pour te présenter et présenter une autre personne.',
    rule: {
      title: 'Passer de ich à er ou sie',
      explanation: 'Quand tu présentes quelqu’un, change aussi la forme du verbe. Wohne se termine en -e avec ich. Avec er ou sie, wohnt prend -t. Pour sein, retiens le duo bin et ist.',
      examples: [
        { rows: [
          { label: 'Prénom', cells: [
            { text: 'Ich heisse Nora.', label: 'Je me présente' },
            { text: 'Sie heisst Nora.', label: 'Je présente Nora' },
          ] },
          { label: 'Ville', cells: [
            { text: 'Ich wohne in Bern.', label: 'Avec ich' },
            { text: 'Sie wohnt in Bern.', label: 'Avec sie' },
          ] },
          { label: 'Famille', cells: [
            { text: 'Ich habe einen Bruder.', label: 'Avec ich' },
            { text: 'Sie hat einen Bruder.', label: 'Avec sie' },
          ] },
          { label: 'Âge', cells: [{ text: 'Ich bin zwölf.', label: 'Avec ich' }, { text: 'Sie ist zwölf.', label: 'Avec sie' }] },
        ] },
      ],
      links: [{ label: 'Le présent', href: '/theorie/conjugaison/present/' }],
    },
    exercise: {
      title: 'Deux élèves font connaissance',
      instruction: 'Lis les fiches et complète les phrases.',
      context: [
        { label: 'Mina', text: '13 Jahre · aus Bern · Wohnort Lausanne · Deutsch und Französisch · lesen · eine Katze · Lieblingsfach Kunst' },
        { label: 'Noah', text: '14 Jahre · aus Thun · Wohnort Basel · Deutsch und Englisch · schwimmen und Klavier spielen · keine Geschwister' },
      ],
      items: [
        { cue: 'Mina donne son nom avec heissen et indique où elle habite.', sentence: 'Ich ___ Mina und wohne in ___.', gaps: [
          { answer: 'heisse', hint: 'Transforme heissen pour parler en disant ich.' },
          { answer: 'Lausanne', hint: 'Wohnort indique la ville où Mina habite.' },
        ] },
        { cue: 'Mina indique son âge.', sentence: 'Ich ___ 13 Jahre alt.', gaps: [
          { answer: 'bin', hint: 'Pour l’âge, l’allemand utilise sein. Cherche la forme avec ich.' },
        ] },
        { cue: 'Mina indique quelles langues elle parle.', sentence: 'Ich ___ Deutsch und Französisch.', gaps: [
          { answer: 'spreche', hint: 'Conjugue sprechen avec ich.' },
        ] },
        { cue: 'Mina dit qu’elle a un chat. Utilise l’article indéfini.', sentence: 'Ich habe ___ Katze.', gaps: [
          { answer: 'eine', hint: 'Katze est féminin. Quel article signifie « une » ?' },
        ] },
        { cue: 'Une camarade dit d’où vient Noah et où il vit maintenant.', sentence: 'Noah ___ aus Thun, aber er wohnt in ___.', gaps: [
          { answer: 'kommt', hint: 'Utilise kommen à la troisième personne.' },
          { answer: 'Basel', hint: 'Cherche la ville de résidence dans la fiche de Noah.' },
        ] },
        { cue: 'La camarade précise son âge.', sentence: 'Er ___ 14 Jahre alt.', gaps: [
          { answer: 'ist', hint: 'Écris la forme de sein avec er.' },
        ] },
        { cue: 'Elle précise quelles langues il parle.', sentence: 'Er ___ Englisch und Deutsch.', gaps: [
          { answer: 'spricht', hint: 'Dans sprechen, le e du radical change avec er.' },
        ] },
        { cue: 'Elle indique ce que Noah fait en plus de la natation.', sentence: 'Er schwimmt gern und spielt ___.', gaps: [
          { answer: 'Klavier', hint: 'Relis les deux loisirs dans la fiche de Noah.' },
        ] },
        { cue: 'La matière préférée de Mina est le dessin.', sentence: '___ Lieblingsfach ist Kunst.', gaps: [
          { answer: 'Ihr', variants: ['Minas'], hint: 'Ici, « sa matière préférée » désigne celle de Mina.' },
        ] },
        { cue: 'Noah n’a ni frère ni sœur.', sentence: 'Er hat ___ Geschwister.', gaps: [
          { answer: 'keine', hint: 'Utilise la négation de l’article pour un nom au pluriel.' },
        ] },
      ],
    },
  },
  {
    id: 'questions',
    menuLabel: 'Questions',
    titleDe: 'Fragen zum Schulstart',
    titleFr: 'Questions de rentrée',
    image: `${illustrations}/schulstart.webp`,
    kursbuch: 'ex. 6 et 7a–b p. 10',
    arbeitsbuch: 'ex. 7 p. 10',
    objective: 'Tu construis les deux types de questions utiles le premier jour d’école.',
    rule: {
      title: 'Poser une question ouverte ou une question oui/non',
      explanation: 'Pour demander une information, commence par le mot interrogatif et place le verbe juste après. Pour une réponse par ja ou nein, commence directement par le verbe.',
      examples: [
        {
          rows: [
            { label: 'Question en W', cells: [
              { text: 'Wann', label: 'Mot interrogatif', tone: 'time' },
              { text: 'hat', label: 'Verbe', tone: 'verb' },
              { text: 'Mia', label: 'Sujet', tone: 'nominative' },
              'Sport?',
            ] },
            { label: 'Question oui/non', cells: [
              { text: 'Hat', label: 'Verbe', tone: 'verb' },
              { text: 'Mia', label: 'Sujet', tone: 'nominative' },
              'heute Sport?',
            ] },
          ],
          note: 'Un groupe comme Wie viele Stunden occupe aussi la première place en entier.',
        },
      ],
      links: [{ label: 'Les questions', href: '/theorie/syntaxe/les-questions/' }],
    },
    exercise: {
      title: 'Les questions qu’il manque',
      instruction: 'Complète la question qui correspond à chaque situation.',
      items: [
        { cue: 'Combien d’élèves ? La réponse est « Wir sind 21. »', sentence: '___ Schülerinnen und Schüler sind in deiner Klasse?', gaps: [
          { answer: 'Wie viele', hint: 'Utilise le groupe interrogatif qui porte sur une quantité.' },
        ] },
        { cue: 'Dans quelle classe ? La réponse est « In die Klasse 9d. »', sentence: '___ gehst du?', gaps: [
          { answer: 'In welche Klasse', hint: 'Commence par In et fais suivre welche du nom de ce que tu cherches.' },
        ] },
        { cue: 'À quelle heure l’école commence-t-elle ? · anfangen', sentence: '___ die Schule morgens ___?', gaps: [
          { answer: 'Wann fängt', variants: ['Um wie viel Uhr fängt'], hint: 'Anfangen change de voyelle avec die Schule. Place le mot interrogatif devant le verbe.' },
          { answer: 'an', hint: 'Pense à la particule de anfangen.' },
        ] },
        { cue: 'Deux élèves te répondent « Ja, um zehn. » · haben', sentence: '___ heute Sport?', gaps: [
          { answer: 'Habt ihr', hint: 'Oui/non. Commence par la forme de haben avec ihr.' },
        ] },
        { cue: 'Tu demandes s’il y a une bibliothèque. · es gibt', sentence: '___ an eurer Schule eine Bibliothek?', gaps: [
          { answer: 'Gibt es', hint: 'Dans cette question oui/non, permute es et gibt.' },
        ] },
        { cue: 'Où se trouve la salle informatique ? · sein', sentence: '___ der Computerraum?', gaps: [
          { answer: 'Wo ist', hint: 'Interroge sur le lieu et conjugue sein pour la salle.' },
        ] },
        { cue: 'Qui enseigne l’histoire ? · unterrichten', sentence: '___ Geschichte?', gaps: [
          { answer: 'Wer unterrichtet', hint: 'Cherche le mot qui demande une personne. Le verbe le suit.' },
        ] },
        { cue: 'Que dois-tu apporter ? Tu demandes à un camarade. · müssen', sentence: '___ du am ersten Schultag mitbringen?', gaps: [
          { answer: 'Was musst', hint: 'Interroge sur une chose et conjugue müssen avec du.' },
        ] },
        { cue: 'Tu veux savoir si l’horaire est bien affiché dans la salle. · finden', sentence: '___ ich den Stundenplan im Klassenzimmer?', gaps: [
          { answer: 'Finde', hint: 'Ta réponse sera oui ou non. Quel verbe va en première place avec ich ?' },
        ] },
      ],
    },
  },
  {
    id: 'salles',
    menuLabel: 'Salles',
    titleDe: 'Räume in der Schule',
    titleFr: 'Salles et emplacements',
    image: `${illustrations}/schulraeume.webp`,
    kursbuch: 'ex. 7d et 8 p. 11',
    arbeitsbuch: 'ex. 8–9 p. 11',
    objective: 'Tu dis où sont les salles et où se passent les activités de l’école.',
    rule: {
      title: 'Dire dans quelle salle ou à côté de quelle salle',
      explanation: 'Pour répondre à Wo?, emploie in pour « dans » et neben pour « à côté de ». Devant der ou das, in dem se contracte en im. Devant un nom féminin, écris in der. Avec neben, garde dem ou der séparé.',
      table: {
        caption: 'L’article change avec la localisation',
        columns: ['Salle', 'Dans', 'À côté de'],
        rows: [
          ['der Raum', { text: 'im Raum', tone: 'dative' }, { text: 'neben dem Raum', tone: 'dative' }],
          ['das Büro', { text: 'im Büro', tone: 'dative' }, { text: 'neben dem Büro', tone: 'dative' }],
          ['die Toilette', { text: 'in der Toilette', tone: 'dative' }, { text: 'neben der Toilette', tone: 'dative' }],
        ],
      },
      links: [
        { label: 'Les prépositions', href: '/theorie/grammaire/les-prepositions/' },
        { label: 'Les cas', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
      ],
    },
    exercise: {
      title: 'Où se passe cette activité ?',
      instruction: 'Repère la salle et son étage sur le plan, puis complète.',
      supportImage: {
        src: `${illustrations}/salles-plan.webp`,
        alt: 'École vue en coupe. En haut, salle de gym et salle de classe. Au milieu, bibliothèque et salle informatique. En bas, secrétariat et atelier.',
        caption: 'Plan de l’école · les salles sont listées de gauche à droite pour chaque étage.',
        width: 900,
        height: 600,
      },
      context: [
        { label: '2. Stock', text: 'die Turnhalle · das Klassenzimmer' },
        { label: '1. Stock', text: 'die Bibliothek · der Computerraum' },
        { label: 'Erdgeschoss', text: 'das Sekretariat · der Werkraum' },
      ],
      items: [
        { cue: 'Le secrétariat est au rez-de-chaussée, près de son voisin.', sentence: 'Das Sekretariat ist ___ Erdgeschoss, neben ___ Werkraum.', gaps: [
          { answer: 'im', hint: 'Erdgeschoss prend das. Contracte in dem.' },
          { answer: 'dem', hint: 'Werkraum est masculin. Choisis l’article après neben.' },
        ] },
        { cue: 'Où utilise-t-on les ordinateurs ?', sentence: 'Wir arbeiten ___.', gaps: [
          { answer: 'im Computerraum', hint: 'Repère la salle informatique, puis écris le groupe court de localisation.' },
        ] },
        { cue: 'Où peut-on emprunter un livre ?', sentence: 'Man kann ___ ein Buch ausleihen.', gaps: [
          { answer: 'in der Bibliothek', hint: 'Cherche dans le plan le nom féminin du lieu où on emprunte des livres.' },
        ] },
        { cue: 'Indique l’étage de la salle de gym et sa position à côté de la salle de classe.', sentence: 'Die Turnhalle ist ___ zweiten Stock, ___ Klassenzimmer.', gaps: [
          { answer: 'im', hint: 'Stock est masculin. Réduis in dem à un mot.' },
          { answer: 'neben dem', hint: 'La salle voisine est das Klassenzimmer. Utilise neben et son article.' },
        ] },
        { cue: 'On fait du sport à l’intérieur, dans la salle de gym.', sentence: 'Wir machen ___ Sport.', gaps: [
          { answer: 'in der Turnhalle', variants: ['in der Sporthalle'], hint: 'Prends le nom de la salle au deuxième étage et son groupe de localisation.' },
        ] },
        { cue: 'La salle informatique est à côté de la bibliothèque.', sentence: 'Der Computerraum ist im ersten Stock, neben ___ Bibliothek.', gaps: [
          { answer: 'der', hint: 'Bibliothek est féminin. Quel article vient après neben ?' },
        ] },
        { cue: 'L’atelier est à côté du secrétariat.', sentence: 'Der Werkraum ist im Erdgeschoss, ___ Sekretariat.', gaps: [
          { answer: 'neben dem', hint: 'Utilise le mot pour « à côté de ». Sekretariat est neutre.' },
        ] },
        { cue: 'Les élèves apprennent l’anglais dans leur salle de classe.', sentence: 'Die Schüler lernen ___ Englisch.', gaps: [
          { answer: 'im Klassenzimmer', hint: 'Cherche la salle de classe sur le plan. Son article est das.' },
        ] },
        { cue: 'Où est l’atelier ? Donne l’étage en allemand.', sentence: 'Der Werkraum ist ___.', gaps: [
          { answer: 'im Erdgeschoss', hint: 'Regarde l’étage du bas. Ajoute le petit mot qui veut dire « au ».' },
        ] },
      ],
    },
  },
  {
    id: 'metiers',
    menuLabel: 'Équipe',
    titleDe: 'Wer arbeitet hier?',
    titleFr: 'Les personnes de l’école',
    image: `${illustrations}/schulteam.webp`,
    kursbuch: 'ex. 9–10 p. 12',
    arbeitsbuch: 'ex. 10–11 p. 12',
    objective: 'Tu reconnais les métiers de l’école et tu complètes les questions d’une interview.',
    rule: {
      title: 'Tutoyer ou vouvoyer dans une question',
      explanation: 'Dans les questions de ce bloc, choisis d’abord du ou Sie. Avec du, le verbe se termine généralement en -st. Avec Sie, il se termine en -en et Sie garde sa majuscule.',
      examples: [
        { rows: [
          { label: 'À un camarade', cells: [
            'Wo',
            { text: 'arbeitest', label: 'Verbe', tone: 'verb' },
            { text: 'du', label: 'Sujet', tone: 'nominative' },
            'heute?',
          ] },
          { label: 'À un adulte', cells: [
            'Wo',
            { text: 'arbeiten', label: 'Verbe', tone: 'verb' },
            { text: 'Sie', label: 'Politesse', tone: 'nominative' },
            'heute, Frau Huber?',
          ] },
        ] },
      ],
      links: [{ label: 'Le présent et les personnes', href: '/theorie/conjugaison/present/' }],
    },
    exercise: {
      title: 'Qui fait quoi à l’école ?',
      instruction: 'Complète les métiers, les activités et les questions.',
      items: [
        { cue: 'Nadja prépare le repas de midi.', sentence: 'Nadja ist die ___.', gaps: [
          { answer: 'Köchin', variants: ['Schulköchin'], hint: 'Pars du métier Koch. Au féminin, attention à la voyelle.' },
        ] },
        { cue: 'Daniel répare les portes et les tables.', sentence: 'Daniel ist der ___.', gaps: [
          { answer: 'Hauswart', variants: ['Hausmeister', 'Schulhauswart'], hint: 'Quel métier s’occupe des réparations dans l’école ?' },
        ] },
        { cue: 'Monsieur Frey dirige l’école. Utilise le masculin de Direktorin.', sentence: 'Herr Frey ist der ___.', gaps: [
          { answer: 'Direktor', hint: 'Retire la terminaison féminine -in.' },
        ] },
        { cue: 'Nora travaille au secrétariat et écrit aux parents.', sentence: 'Sie ist die ___.', gaps: [
          { answer: 'Sekretärin', variants: ['Schulsekretärin'], hint: 'Cherche le nom féminin qui ressemble à Sekretariat.' },
        ] },
        { cue: 'Monsieur Meier enseigne le sport. · unterrichten', sentence: 'Herr Meier ___ Sport.', gaps: [
          { answer: 'unterrichtet', hint: 'Remplace Herr Meier par er et conjugue le verbe.' },
        ] },
        { cue: 'Tu vouvoies la concierge. · machen', sentence: 'Was ___ im Werkraum, Frau Aebi?', gaps: [
          { answer: 'machen Sie', caseSensitive: true, hint: 'Après Was, écris le verbe puis le pronom du vouvoiement avec une majuscule.' },
        ] },
        { cue: 'Tu tutoies ton camarade Leo. · machen', sentence: 'Was ___ im Computerraum, Leo?', gaps: [
          { answer: 'machst du', hint: 'Le verbe prend ici -st. Le sujet vient après.' },
        ] },
        { cue: 'Tu demandes à la cuisinière si elle aime son travail. · mögen', sentence: '___ Ihre Arbeit, Frau Suter?', gaps: [
          { answer: 'Mögen Sie', variants: ['mögen Sie'], caseSensitive: true, hint: 'Commence par le verbe, suivi du pronom de politesse avec une majuscule.' },
        ] },
        { cue: 'Tu demandes au concierge où il travaille. · arbeiten', sentence: 'Wo ___, Herr Huber?', gaps: [
          { answer: 'arbeiten Sie', caseSensitive: true, hint: 'Après Wo, emploie la forme en -en et le pronom de politesse avec une majuscule.' },
        ] },
      ],
    },
  },
  {
    id: 'horaire',
    menuLabel: 'Horaire',
    titleDe: 'Stundenplan und Lerntricks',
    titleFr: 'Horaire et astuces de mémorisation',
    image: `${illustrations}/stundenplan.webp`,
    kursbuch: 'ex. 11 p. 13',
    arbeitsbuch: 'ex. 12–13 p. 13',
    objective: 'Tu lis un horaire de classe et tu retrouves le thème de groupes de mots.',
    rule: {
      title: 'Lire un horaire et mémoriser les mots par thème',
      explanation: 'Pour lire l’horaire, repère le jour après am et l’heure après um. Pour retenir le vocabulaire, regroupe les mots sous un titre, par exemple les matières ou les activités.',
      examples: [
        { label: 'Lire l’horaire', rows: [
          { label: 'Le jour', cells: [{ text: 'am Mittwoch', tone: 'time' }] },
          { label: '07 h 15', cells: [{ text: 'um Viertel nach sieben', tone: 'time' }] },
          { label: '07 h 30', cells: [{ text: 'um halb acht', tone: 'time' }] },
          { label: '07 h 45', cells: [{ text: 'um Viertel vor acht', tone: 'time' }] },
        ], note: 'Avec halb, annonce l’heure entière qui vient ensuite. À 07 h 30, on dit halb acht.' },
        { label: 'Regrouper le lexique', rows: [
          { label: 'Jours', cells: ['Montag', 'Mittwoch', 'Freitag'] },
          { label: 'Langues', cells: ['Deutsch', 'Französisch', 'Englisch'] },
        ], note: 'Pour trouver le titre, demande-toi ce que les mots ont en commun.' },
      ],
    },
    exercise: {
      title: 'Le défi de l’emploi du temps',
      instruction: 'Complète avec l’horaire ou le thème des mots. Écris les heures en lettres.',
      context: [
        { label: 'Montag', text: '08:15 Englisch · 10:30 Sport' },
        { label: 'Dienstag', text: '09:45 Kunst · 13:30 Mathe' },
        { label: 'Donnerstag', text: '08:15 Informatik · 10:30 Geografie' },
        { label: 'Freitag', text: '11:00 Französisch · 13:30 Geschichte' },
      ],
      items: [
        { cue: 'À quelle heure a-t-on sport le lundi ? Utilise halb.', sentence: 'Am Montag haben wir ___ Sport.', gaps: [
          { answer: 'um halb elf', hint: 'Pour halb, donne l’heure entière qui vient après la demi-heure.' },
        ] },
        { cue: 'À quelle heure a-t-on arts visuels le mardi ? Utilise Viertel vor.', sentence: 'Am Dienstag haben wir ___ Kunst.', gaps: [
          { answer: 'um Viertel vor zehn', hint: 'Il reste quinze minutes avant dix heures.' },
        ] },
        { cue: 'Quel jour a-t-on informatique à 8 h 15 ?', sentence: '___ haben wir um Viertel nach acht Informatik.', gaps: [
          { answer: 'Am Donnerstag', hint: 'Repère Informatik dans l’horaire et ajoute am devant le jour.' },
        ] },
        { cue: 'À quelle heure a-t-on français le vendredi ?', sentence: 'Am Freitag haben wir um ___ Französisch.', gaps: [
          { answer: 'elf Uhr', variants: ['elf'], hint: 'C’est une heure entière. Écris le nombre 11 en allemand.' },
        ] },
        { cue: 'Quelle est la première matière du lundi ?', sentence: 'Am Montag um Viertel nach acht haben wir ___.', gaps: [
          { answer: 'Englisch', hint: 'Viertel nach acht veut dire 8 h 15. Lis la bonne ligne.' },
        ] },
        { cue: 'À quelle heure a-t-on maths le mardi après-midi ? Utilise halb.', sentence: '___ haben wir am Dienstag Mathe.', gaps: [
          { answer: 'Um halb zwei', variants: ['Um halb zwei am Nachmittag', 'Um halb zwei nachmittags'], hint: '13 h 30, c’est une demi-heure avant deux heures de l’après-midi.' },
        ] },
        { cue: 'Nomme le thème commun à Werkraum, Turnhalle et Bibliothek.', sentence: 'Das sind ___ in der Schule.', gaps: [
          { answer: 'Räume', variants: ['Orte', 'Schulräume'], hint: 'Ce sont trois endroits à l’intérieur de l’école.' },
        ] },
        { cue: 'Nomme le thème commun à Sport, Kunst et Mathe.', sentence: 'Das sind ___.', gaps: [
          { answer: 'Schulfächer', variants: ['Fächer', 'Unterrichtsfächer'], hint: 'Pense à ce que tu lis dans l’emploi du temps.' },
        ] },
        { cue: 'Nomme le thème commun à lesen, schwimmen et Klavier spielen.', sentence: 'Das sind ___.', gaps: [
          { answer: 'Hobbys', variants: ['Freizeitaktivitäten'], hint: 'Ce sont des activités qu’on fait pendant son temps libre.' },
        ] },
      ],
    },
  },
];
