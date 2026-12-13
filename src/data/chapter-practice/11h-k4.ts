import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/11h-k4';

export const chapterElevenFourPractice: ChapterPart[] = [
  {
    id: 'aussehen',
    menuLabel: 'Portraits',
    titleDe: 'Schau dir das an!',
    titleFr: 'Décrire ce qu’on voit',
    image: `${illustrations}/aussehen.webp`,
    kursbuch: 'ex. 1 p. 31',
    arbeitsbuch: 'ex. 1–2 p. 31 et ex. 6 p. 38',
    objective: 'Tu décris des détails visibles et tu reconnais une phrase qui donne un avis ou une impression.',
    rule: {
      title: 'Reconnaître un détail visible et une impression',
      explanation: 'Pour décrire une image, nomme ce que tu peux y montrer, comme des lunettes. Pour donner une impression, annonce-la avec une expression comme Ich finde … (« je trouve… ») ou vielleicht (« peut-être »).',
      examples: [
        { label: 'Ce qu’on voit', rows: [
          { label: 'Un accessoire', cells: ['Die Person trägt', { text: 'eine Brille.', label: 'des lunettes', tone: 'accusative' }] },
          { label: 'Un geste', cells: ['Sie', { text: 'lächelt.', label: 'sourit', tone: 'verb' }] },
        ], note: 'Tu peux vérifier ces détails sur la photo. C’est une description objective.' },
        { label: 'Ce qu’on pense', rows: [
          { label: 'Un avis', cells: ['Ich finde, dass der Pullover schön', { text: 'ist.', label: 'verbe conjugué', tone: 'verb' }] },
          { label: 'Une impression', cells: [{ text: 'Vielleicht', label: 'peut-être', tone: 'time' }, 'ist sie schüchtern.'] },
        ], note: 'Ces phrases disent ce que quelqu’un pense. On les appelle des commentaires subjectifs.' },
      ],
      links: [
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
        { label: 'La place du verbe dans la phrase', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Quatre portraits à observer',
      instruction: 'Observe les portraits et complète les descriptions. Distingue ensuite les détails visibles et les avis.',
      supportImage: {
        src: `${illustrations}/aussehen-planche.webp`,
        alt: 'En haut à gauche, cheveux courts et sombres, lunettes rondes et écharpe jaune. En haut à droite, cheveux bouclés attachés, sourire et pull rayé. En bas à gauche, cheveux sombres et longs, chemise à carreaux et montre au poignet. En bas à droite, cheveux courts et blonds, sweat à capuche rouge et carnet tenu devant soi.',
        caption: 'Les portraits se lisent de gauche à droite, puis de haut en bas.',
        width: 960,
        height: 640,
      },
      items: [
        { cue: 'En haut à gauche. Nomme l’accessoire porté devant les yeux.', sentence: 'Die Person trägt eine ___.', gaps: [
          { answer: 'Brille', hint: 'La monture est ronde et posée sur le nez.', variants: ['runde Brille'] },
        ] },
        { cue: 'En haut à gauche. Nomme l’accessoire autour du cou.', sentence: 'Um den Hals trägt die Person einen ___.', gaps: [
          { answer: 'Schal', hint: 'L’accessoire est en tissu.', variants: ['gelben Schal'] },
        ] },
        { cue: 'En haut à droite. Décris la forme des cheveux avec un seul adjectif.', sentence: 'Die Person hat ___ Haare.', gaps: [
          { answer: 'lockige', hint: 'Les mèches forment des boucles.', variants: ['gelockte'] },
        ] },
        { cue: 'En haut à droite. Complète la description du pull à rayures.', sentence: 'Der Pullover ist ___.', gaps: [
          { answer: 'gestreift', hint: 'Les bandes de couleur forment des rayures. Le mot allemand commence par ge-.' },
        ] },
        { cue: 'En bas à gauche. Quel accessoire vois-tu au poignet ?', sentence: 'Am Handgelenk trägt die Person eine ___.', gaps: [
          { answer: 'Uhr', hint: 'Cet accessoire indique l’heure.', variants: ['Armbanduhr'] },
        ] },
        { cue: 'En bas à gauche. Complète avec l’adjectif qui décrit une chemise à carreaux.', sentence: 'Das Hemd ist ___.', gaps: [
          { answer: 'kariert', hint: 'Regarde les carreaux de la chemise.' },
        ] },
        { cue: 'En bas à droite. Quelle est la couleur des cheveux ?', sentence: 'Die kurzen Haare sind ___.', gaps: [
          { answer: 'blond', hint: 'Regarde la couleur de la chevelure.' },
        ] },
        { cue: 'En bas à droite. Quel objet la personne tient-elle devant elle ?', sentence: 'Die Person hält ein ___ vor der Brust.', gaps: [
          { answer: 'Heft', hint: 'C’est un objet dans lequel on peut écrire.', variants: ['Notizbuch', 'Buch', 'Schulheft'] },
        ] },
        { cue: 'On peut vérifier le sourire sur le portrait en haut à droite. Qualifie la description avec le mot du chapitre.', sentence: 'Die Person lächelt. Die Beschreibung ist ___.', gaps: [
          { answer: 'objektiv', hint: 'Une autre personne peut vérifier le détail sur la même image.' },
        ] },
        { cue: 'Une élève pense que la personne est timide. Qualifie ce commentaire avec le mot du chapitre.', sentence: 'Vielleicht ist sie schüchtern. Der Kommentar ist ___.', gaps: [
          { answer: 'subjektiv', hint: 'C’est une impression de l’élève.' },
        ] },
        { cue: 'Écris que tu as l’air fatigué sur une photo. Conjugue aussehen avec ich.', sentence: 'Ich ___ auf dem Foto müde ___.', gaps: [
          { answer: 'sehe', hint: 'Le verbe se conjugue avec ich.' },
          { answer: 'aus', hint: 'La particule de aussehen termine la phrase.' },
        ] },
        { cue: 'Donne ton avis sur le pull avec finden.', sentence: 'Ich ___, dass der Pullover schön ist.', gaps: [
          { answer: 'finde', hint: 'Conjugue finden avec ich.' },
        ] },
      ],
    },
  },
  {
    id: 'vermutungen',
    menuLabel: 'Suppositions',
    titleDe: 'Was glaubst du?',
    titleFr: 'Formuler une supposition',
    image: `${illustrations}/vermutungen.webp`,
    kursbuch: 'ex. 2a–b p. 32 et bilan p. 38',
    arbeitsbuch: 'ex. 3 p. 32 et ex. 1 p. 38',
    objective: 'Tu indiques qu’une idée est une supposition et tu la vérifies grâce à la suite d’une histoire.',
    rule: {
      title: 'Dire ce qu’on suppose',
      explanation: 'Quand tu n’es pas sûr de ton explication, dis Ich vermute, dass … (« je suppose que… »), ou commence avec Vielleicht. Quand tu apprends un nouveau détail, reprends ton idée et vérifie si elle correspond toujours à la situation.',
      examples: [
        { label: 'Présenter une hypothèse', rows: [
          { label: 'Je suppose que…', cells: ['Ich vermute,', { text: 'dass', label: 'que' }, 'er das Geräusch nicht', { text: 'hört.', label: 'verbe conjugué', tone: 'verb' }] },
          { label: 'Peut-être', cells: [{ text: 'Vielleicht', label: 'peut-être', tone: 'time' }, { text: 'arbeitet', label: 'verbe conjugué', tone: 'verb' }, 'er gerade an einem Plakat.'] },
        ], note: 'Après dass, place le verbe à la fin. Après Vielleicht au début, le verbe vient tout de suite.' },
        { label: 'Expliquer avec weil', rows: [
          { label: 'Une explication possible', cells: ['Er antwortet nicht,', { text: 'weil', label: 'parce que' }, 'er Musik', { text: 'hört.', label: 'verbe conjugué', tone: 'verb' }] },
        ], note: 'Après weil, écris le verbe conjugué à la fin du groupe qui donne la raison.' },
      ],
      links: [
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
        { label: 'Les phrases avec weil', href: '/theorie/syntaxe/weil/' },
      ],
    },
    exercise: {
      title: 'Hat Joris die Frage gehört?',
      instruction: 'Observe les deux scènes et lis la suite. Complète les indices puis les suppositions.',
      supportImage: {
        src: `${illustrations}/vermutungen-planche.webp`,
        alt: 'À gauche, Joris dessine avec son casque sur les oreilles pendant que Sana s’approche. À droite, le casque est autour du cou de Joris et les deux élèves regardent ensemble le carnet ouvert. Joris pointe le dessin.',
        caption: 'Sana et Joris préparent une affiche avec leur classe.',
        width: 960,
        height: 640,
      },
      context: [
        { label: 'Zuerst', text: 'Sana fragt Joris, ob er beim Plakat mitmachen möchte. Er schaut weiter in sein Heft. Sana denkt, dass er vielleicht lieber allein sein will.' },
        { label: 'Später', text: 'Joris sagt: «Entschuldige, ich habe dich nicht gehört. Ich zeichne Ideen für unser Plakat. Kann ich mitmachen?» Die beiden wählen zusammen ein Motiv.' },
      ],
      items: [
        { cue: 'Dans la scène de gauche, quel accessoire Joris porte-t-il sur les oreilles ?', sentence: 'Joris hat ___ auf.', gaps: [
          { answer: 'Kopfhörer', hint: 'Il peut entendre de la musique grâce à cet accessoire.', variants: ['einen Kopfhörer'] },
        ] },
        { cue: 'Dans la scène de droite, où se trouve le casque ?', sentence: 'Joris trägt die Kopfhörer jetzt um den ___.', gaps: [
          { answer: 'Hals', hint: 'Le casque a glissé des oreilles jusqu’au cou.' },
        ] },
        { cue: 'D’après Joris, que s’est-il passé quand Sana lui a parlé ? Termine avec le participe de hören.', sentence: 'Joris hat Sana nicht ___.', gaps: [
          { answer: 'gehört', hint: 'Relis ce que Joris lui explique ensuite.' },
        ] },
        { cue: 'Pour quel objet Joris dessine-t-il des idées ?', sentence: 'Joris zeichnet Ideen für ein ___.', gaps: [
          { answer: 'Plakat', hint: 'Sana lui a demandé de participer à ce travail.', variants: ['Klassenplakat'] },
        ] },
        { cue: 'Reprends la première supposition de Sana avec sein et wollen.', sentence: 'Sana denkt, dass Joris lieber allein ___.', gaps: [
          { answer: 'sein will', hint: 'Avec dass, le verbe conjugué suit l’infinitif.' },
        ] },
        { cue: 'Marque une supposition avec « peut-être ».', sentence: '___ will Joris gerade nicht sprechen.', gaps: [
          { answer: 'Vielleicht', hint: 'C’est le mot allemand pour « peut-être ».' },
        ] },
        { cue: 'Conjugue sein dans cette supposition qui commence par « probablement ».', sentence: 'Wahrscheinlich ___ er gerade konzentriert.', gaps: [
          { answer: 'ist', hint: 'Après Wahrscheinlich, place la forme de sein avec er.' },
        ] },
        { cue: 'Introduis la supposition avec « que ».', sentence: 'Ich glaube, ___ er Ideen für das Plakat sammelt.', gaps: [
          { answer: 'dass', hint: 'C’est la conjonction après Ich glaube.' },
        ] },
        { cue: 'Donne la raison pour laquelle Joris ne répond pas. Conjugue hören au présent.', sentence: 'Er antwortet nicht, weil er Sana nicht ___.', gaps: [
          { answer: 'hört', hint: 'Avec weil, la forme conjuguée de hören est à la fin.' },
        ] },
        { cue: 'Sana suppose que Joris souhaite dessiner seul. Conjugue möchten.', sentence: 'Sana denkt, dass er allein zeichnen ___.', gaps: [
          { answer: 'möchte', hint: 'Le modal conjugué se place après l’infinitif dans le groupe avec dass.' },
        ] },
        { cue: 'Quel nom désigne un jugement porté avant de bien connaître la personne ?', sentence: 'Wer schnell über jemanden urteilt, hat vielleicht ein ___.', gaps: [
          { answer: 'Vorurteil', hint: 'Le mot commence par Vor- et signifie « préjugé ».' },
        ] },
        { cue: 'Dans la deuxième scène, Joris clarifie son souhait. Utilise le verbe du dialogue.', sentence: 'In Wirklichkeit möchte Joris ___.', gaps: [
          { answer: 'mitmachen', hint: 'Il veut participer à l’affiche.', variants: ['mitarbeiten', 'dabei sein', 'helfen'] },
        ] },
      ],
    },
  },
  {
    id: 'nachfragen',
    menuLabel: 'Vérifier',
    titleDe: 'Wie meinst du das genau?',
    titleFr: 'Raconter puis poser une question',
    image: `${illustrations}/nachfragen.webp`,
    kursbuch: 'ex. 2c p. 32 et bilan p. 38',
    arbeitsbuch: 'ex. 4 p. 33 et ex. 2 p. 38',
    objective: 'Tu racontes ce que tu as vu et tu choisis une question pour clarifier le récit.',
    rule: {
      title: 'Poser la question qui aide à comprendre',
      explanation: 'Pour raconter ce que tu as vu, commence par Ich habe gesehen, dass. Si une phrase reste floue, demande Wie meinst du das genau? Pour vérifier une information précise, reformule-la avec Habe ich das richtig verstanden, dass …?',
      examples: [
        { label: 'Raconter ce qu’on a vu', rows: [
          { label: 'J’ai vu que…', cells: ['Ich habe gesehen, dass Eli keine Aufgabe', { text: 'bekommen hat.', label: 'participe puis verbe conjugué', tone: 'verb' }] },
        ] },
        { label: 'Demander un détail', rows: [
          { label: 'Préciser le sens', cells: ['«Wir haben zu spät angefangen.»', { text: 'Wie meinst du das genau?', label: 'Que veux-tu dire exactement ?' }] },
        ] },
        { label: 'Vérifier une information', rows: [
          { label: 'J’ai bien compris ?', cells: ['Habe ich das richtig verstanden, dass wir morgen', { text: 'anfangen?', label: 'verbe conjugué', tone: 'verb' }] },
          { label: 'Tu es sûr ?', cells: ['Bist du dir sicher, dass die Probe morgen', { text: 'stattfindet?', label: 'verbe conjugué', tone: 'verb' }] },
        ], note: 'Avec dass, termine la question par le verbe conjugué du groupe introduit par dass.' },
      ],
      links: [
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
        { label: 'Poser des questions', href: '/theorie/syntaxe/les-questions/' },
      ],
    },
    exercise: {
      title: 'Une tâche oubliée ?',
      instruction: 'Lis les trois messages. Complète le récit ou la question qui permet de vérifier un détail.',
      context: [
        { label: 'Lea', text: 'Am Dienstag haben wir ein Plakat geplant. Ich habe gesehen, dass Eli zuerst keine Aufgabe hatte.' },
        { label: 'Kaya', text: 'Im Klassenchat stand, dass Eli die Fotos macht. Er hat die Nachricht erst am Abend gelesen.' },
        { label: 'Lea', text: 'Am Mittwoch haben wir die Aufgaben noch einmal gemeinsam besprochen. Jetzt weiss Eli, was er machen kann.' },
      ],
      items: [
        { cue: 'Lea raconte ce qu’elle a vu. Écris le participe de sehen.', sentence: 'Lea hat ___, dass Eli zuerst keine Aufgabe hatte.', gaps: [
          { answer: 'gesehen', hint: 'Sehen a un participe en ge- et -en.' },
        ] },
        { cue: 'Quel jour le groupe a-t-il planifié son affiche ?', sentence: 'Die Gruppe hat am ___ ein Plakat geplant.', gaps: [
          { answer: 'Dienstag', hint: 'Relis le premier message de Lea.' },
        ] },
        { cue: 'Quelle tâche le groupe avait-il donnée à Eli dans le chat ?', sentence: 'Eli sollte die ___ machen.', gaps: [
          { answer: 'Fotos', hint: 'C’est la tâche que Kaya mentionne.', variants: ['Bilder', 'Aufnahmen'] },
        ] },
        { cue: 'À quel moment Eli a-t-il lu le message ?', sentence: 'Eli hat die Nachricht erst am ___ gelesen.', gaps: [
          { answer: 'Abend', hint: 'Cherche la précision de temps dans le message de Kaya.' },
        ] },
        { cue: 'Lea parle de son expérience. Complète l’expression « j’ai constaté que… » avec le nom du chapitre.', sentence: 'Ich habe die ___ gemacht, dass Nachrichten manchmal übersehen werden.', gaps: [
          { answer: 'Erfahrung', hint: 'Ce nom veut dire « expérience ».' },
        ] },
        { cue: 'Tu demandes ce que Lea veut dire exactement. Conjugue meinen.', sentence: 'Wie ___ du das genau?', gaps: [
          { answer: 'meinst', hint: 'Le sujet du impose une forme en -st.' },
        ] },
        { cue: 'Tu vérifies que Kaya a bien parlé des photos. Complète la question de reformulation.', sentence: 'Habe ich das richtig ___, dass Eli die Fotos machen sollte?', gaps: [
          { answer: 'verstanden', hint: 'Utilise le participe passé de verstehen.' },
        ] },
        { cue: 'Tu demandes à Kaya si elle est sûre du moment où Eli a lu le message.', sentence: 'Bist du dir ___, dass er die Nachricht erst am Abend gelesen hat?', gaps: [
          { answer: 'sicher', hint: 'Sicher sein veut dire « être sûr ».' },
        ] },
        { cue: 'Tu doutes qu’Eli ait lu le message dès le matin. Demande « Penses-tu vraiment que… ? » avec denken et wirklich.', sentence: '___, dass Eli die Nachricht schon am Dienstagmorgen gelesen hat?', gaps: [
          { answer: 'Denkst du wirklich', hint: 'Commence par le verbe de la question, puis le sujet.' },
        ] },
        { cue: 'Tu vérifies que le groupe a rediscuté des tâches. Écris le participe de besprechen.', sentence: 'Habe ich das richtig verstanden, dass ihr die Aufgaben am Mittwoch noch einmal ___ habt?', gaps: [
          { answer: 'besprochen', hint: 'Le participe de besprechen garde le préfixe be-.' },
        ] },
      ],
    },
  },
  {
    id: 'respekt',
    menuLabel: 'Respect',
    titleDe: 'Seitdem wir offen reden',
    titleFr: 'Dire ce qui a changé dans la classe',
    image: `${illustrations}/respekt.webp`,
    kursbuch: 'ex. 3 p. 33 et bilan p. 38',
    arbeitsbuch: 'ex. 5 p. 33, ex. 6 p. 34 et ex. 4 p. 38',
    objective: 'Tu repères ce qu’une classe a changé et tu l’expliques avec seit ou seitdem.',
    rule: {
      title: 'Dire depuis quand la situation a changé',
      explanation: 'Seit et seitdem veulent dire « depuis que ». Ils introduisent le moment où le changement a commencé. Place le verbe conjugué à la fin de ce groupe.',
      examples: [
        { label: 'Avec un verbe au présent', rows: [
          { label: 'Le point de départ', cells: [{ text: 'Seitdem wir offen', label: 'depuis que nous…', tone: 'time' }, { text: 'reden,', label: 'verbe conjugué', tone: 'verb' }] },
          { label: 'Le changement', cells: [{ text: 'verstehen', label: 'verbe conjugué', tone: 'verb' }, { text: 'wir', label: 'sujet', tone: 'nominative' }, 'uns besser.'] },
        ], note: 'Si le groupe avec seit(dem) vient en premier, le verbe de la deuxième partie vient juste après la virgule.' },
        { label: 'Avec un verbe au passé composé', rows: [
          { label: 'Le changement', cells: ['Alle können mitarbeiten,'] },
          { label: 'Le point de départ', cells: ['seit wir die Aufgaben', { text: 'verteilt', label: 'participe passé', tone: 'tail' }, { text: 'haben.', label: 'auxiliaire conjugué', tone: 'verb' }] },
        ], note: 'Dans le groupe avec seit, le participe verteilt vient avant l’auxiliaire conjugué haben.' },
      ],
      links: [
        { label: 'Les phrases avec seitdem', href: '/theorie/syntaxe/damit-wahrend-bevor-nachdem-als-obwohl/' },
        { label: 'La place du verbe dans la phrase', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Neue Regeln für die Gruppenarbeit',
      instruction: 'Lis le projet de la classe. Complète les informations ou la phrase avec seit(dem).',
      context: [
        { label: 'Vor dem Projekttag', text: 'Bei Gruppenarbeiten haben zwei Schüler mehrmals über Ivas Aussprache gelacht. Deshalb wollte Iva im Team kaum noch etwas sagen.' },
        { label: 'Am Projekttag', text: 'Die Klasse spricht mit ihrer Lehrerin. Sie vereinbart drei Regeln. Alle hören zuerst zu. Jede Person soll eine Aufgabe bekommen. Wer einen gemeinen Kommentar hört, kann Hilfe holen.' },
        { label: 'Heute', text: 'Seit die Klasse die Regeln vereinbart hat, bekommt jedes Teammitglied eine Aufgabe. Iva stellt jetzt ihre Ideen vor. Die Klasse möchte auch beim nächsten Projekt nach diesen Regeln arbeiten.' },
      ],
      items: [
        { cue: 'Sur quoi portaient les moqueries répétées dans le premier passage ?', sentence: 'Zwei Schüler haben über Ivas ___ gelacht.', gaps: [
          { answer: 'Aussprache', hint: 'Cherche la façon de prononcer qui est mentionnée.', variants: ['Akzent'] },
        ] },
        { cue: 'Dans un autre exemple, on exclut une personne à cause de ses origines. Nomme ce traitement injuste.', sentence: 'Eine Person wegen ihrer Herkunft auszuschliessen ist ___.', gaps: [
          { answer: 'Diskriminierung', hint: 'Quel nom désigne le fait de traiter quelqu’un injustement à cause d’une différence ?', variants: ['Ausgrenzung'] },
        ] },
        { cue: 'La classe s’est mise d’accord sur trois règles. Utilise le participe de vereinbaren.', sentence: 'Die Klasse hat drei Regeln ___.', gaps: [
          { answer: 'vereinbart', hint: 'Le participe de vereinbaren se forme sans ge-.' },
        ] },
        { cue: 'Que peut demander un élève s’il entend un commentaire méchant ?', sentence: 'Wer einen gemeinen Kommentar hört, kann ___ holen.', gaps: [
          { answer: 'Hilfe', hint: 'Reprends l’expression de la dernière règle.', variants: ['Unterstützung'] },
        ] },
        { cue: 'Dis « depuis que » pour introduire le moment où la classe commence à en parler.', sentence: '___ die Klasse offen darüber spricht, arbeitet Iva wieder gern mit.', gaps: [
          { answer: 'Seit', hint: 'Deux conjonctions du chapitre sont possibles.', variants: ['Seitdem'] },
        ] },
        { cue: 'Iva a une tâche dans l’équipe. Conjugue haben dans le groupe avec seit.', sentence: 'Seit Iva im Team eine Aufgabe ___, stellt sie ihre Ideen vor.', gaps: [
          { answer: 'hat', hint: 'Le verbe conjugué se place en dernier dans le groupe avec seit.' },
        ] },
        { cue: 'Utilise vereinbaren au passé composé. Place les deux mots du groupe verbal.', sentence: 'Seit die Klasse die Regeln ___, hat jede Person eine Aufgabe.', gaps: [
          { answer: 'vereinbart hat', hint: 'À la fin du groupe avec seit, écris le participe puis l’auxiliaire.' },
        ] },
        { cue: 'L’équipe s’est mise d’accord sur les tâches. Termine avec l’auxiliaire de besprochen.', sentence: 'Seit die Gruppe die Aufgaben besprochen ___, geht es besser.', gaps: [
          { answer: 'hat', hint: 'Die Gruppe est au singulier.' },
        ] },
        { cue: 'La classe travaille mieux depuis la nouvelle règle. Place arbeiten et wir après la virgule.', sentence: 'Seitdem wir diese Regel haben, ___ besser im Team.', gaps: [
          { answer: 'arbeiten wir', hint: 'Le groupe avec seitdem occupe déjà la première place.' },
        ] },
        { cue: 'La maîtresse répartit autrement les groupes. Conjugue einteilen au présent.', sentence: 'Elias meldet sich öfter, seit die Lehrerin die Gruppen anders ___.', gaps: [
          { answer: 'einteilt', hint: 'Dans le groupe avec seit, la particule reste attachée au verbe.' },
        ] },
        { cue: 'Écris le groupe verbal au passé composé avec kennenlernen et ich.', sentence: 'Ich verstehe meine Mitschülerin besser, seitdem ich sie ___.', gaps: [
          { answer: 'kennengelernt habe', hint: 'Place le participe avant habe.', variants: ['kennen gelernt habe'] },
        ] },
        { cue: 'Les élèves s’écoutent depuis la discussion. Conjugue zuhören avec wir dans le groupe avec seit.', sentence: 'Wir verstehen uns besser, seit wir einander ___.', gaps: [
          { answer: 'zuhören', hint: 'Le verbe se place à la fin. Garde la particule zu avec hören.' },
        ] },
      ],
    },
  },
  {
    id: 'lied',
    menuLabel: 'Répétition',
    titleDe: 'Wer hört wem zu?',
    titleFr: 'Suivre les différentes voix d’une scène',
    image: `${illustrations}/lied.webp`,
    kursbuch: 'ex. 4 p. 34 et ex. 6a p. 35',
    arbeitsbuch: 'ex. 7 p. 34',
    objective: 'Tu repères qui parle, comment les personnes réagissent et quels adjectifs décrivent la musique.',
    rule: {
      title: 'Repérer qui parle et à qui',
      explanation: 'Dans une scène à plusieurs voix, relève d’abord le nom de la personne qui parle. Cherche ensuite de qui elle parle et ce qu’elle propose. Zuhören veut dire « écouter quelqu’un » et zu einer Gruppe gehören signifie « faire partie d’un groupe ».',
      examples: [
        { label: 'Comprendre une réaction', rows: [
          { label: 'Écouter', cells: ['Mara hört', { text: 'ihm', label: 'à lui · datif', tone: 'dative' }, { text: 'zu.', label: 'particule', tone: 'tail' }] },
          { label: 'Faire partie du groupe', cells: ['Er gehört', { text: 'zu', label: 'à', tone: 'preposition' }, { text: 'unserer Gruppe.', label: 'notre groupe', tone: 'dative' }] },
        ], note: 'Dans le récit, observe si la personne écoute, écarte l’autre ou l’invite à rejoindre le groupe.' },
        { label: 'Décrire un morceau', rows: [
          { label: 'Calme', cells: ['Die Musik ist', { text: 'ruhig.', label: 'calme' }] },
          { label: 'Un son doux', cells: ['Die Geige spielt', { text: 'leise.', label: 'doucement' }] },
          { label: 'Dynamique', cells: ['Das zweite Lied klingt', { text: 'dynamisch.', label: 'dynamique' }] },
        ], note: 'Ruhig décrit l’ambiance. Leise indique qu’on entend peu le son.' },
      ],
      links: [
        { label: 'Les pronoms personnels', href: '/theorie/grammaire/les-pronoms-personnels/' },
        { label: 'Les verbes à particule dans la phrase', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Drei Stimmen bei einer Probe',
      instruction: 'Lis les trois voix, puis complète ce que chacun dit ou fait.',
      context: [
        { label: 'Noah', text: 'Ich mag schnelle Musik. Lara steht oft am Rand. Beim ersten Lied habe ich sie kaum gehört. Ich dachte, dass sie gar nicht mitmachen wollte.' },
        { label: 'Lara', text: 'Ich habe mitgespielt, aber mein Klavier war zu leise. Das erste Lied ist ruhig. Ich mag es und möchte gern in der Gruppe bleiben.' },
        { label: 'Selin', text: 'Lara, fang du beim zweiten Versuch an. Dann hören wir dir zuerst zu. Noah, kannst du danach den Rhythmus spielen?' },
        { label: 'Am Ende', text: 'Noah hört zuerst zu. Dann spielt die ganze Gruppe zusammen. Das zweite Lied klingt schneller und energischer. Lara lächelt.' },
      ],
      items: [
        { cue: 'Quel instrument Lara joue-t-elle ?', sentence: 'Lara spielt ___.', gaps: [
          { answer: 'Klavier', hint: 'Son instrument est mentionné dans sa réplique.' },
        ] },
        { cue: 'Pourquoi Noah entend-il à peine Lara lors du premier morceau ?', sentence: 'Das Klavier war zu ___.', gaps: [
          { answer: 'leise', hint: 'C’est l’adjectif qui s’oppose à laut.' },
        ] },
        { cue: 'Quel mot Lara utilise-t-elle pour décrire l’ambiance du premier morceau ?', sentence: 'Lara findet das erste Lied ___.', gaps: [
          { answer: 'ruhig', hint: 'Relis la phrase qui décrit ce morceau dans sa réplique.' },
        ] },
        { cue: 'Noah pensait que Lara ne voulait pas participer. Nomme cette idée à partir du vocabulaire du chapitre.', sentence: 'Das war eine ___ von Noah.', gaps: [
          { answer: 'Vermutung', hint: 'Noah a supposé quelque chose avant d’entendre l’explication.', variants: ['Annahme'] },
        ] },
        { cue: 'Qui propose à Lara de commencer le deuxième essai ?', sentence: '___ möchte, dass Lara zuerst spielt.', gaps: [
          { answer: 'Selin', hint: 'Repère la personne qui dit fang du … an.' },
        ] },
        { cue: 'Selin propose qu’on écoute d’abord Lara. Conjugue zuhören avec die Gruppe.', sentence: 'Selin schlägt vor, dass die Gruppe Lara zuerst ___.', gaps: [
          { answer: 'zuhört', hint: 'Avec dass, le verbe conjugué reste attaché à la particule.' },
        ] },
        { cue: 'Complète le verbe à particule qui signifie ici « écouter ».', sentence: 'Noah hört Lara zuerst ___.', gaps: [
          { answer: 'zu', hint: 'Il écoute avant de jouer le rythme.' },
        ] },
        { cue: 'Décris le second morceau avec le comparatif de dynamisch.', sentence: 'Das zweite Lied klingt ___ als das erste.', gaps: [
          { answer: 'dynamischer', hint: 'La musique a plus d’énergie. Ajoute la terminaison du comparatif.' },
        ] },
        { cue: 'Lara participe avec les autres. Complète l’expression qui signifie « faire partie de ».', sentence: 'Lara gehört jetzt ___ unserer Gruppe.', gaps: [
          { answer: 'zu', hint: 'Cherche la préposition qui accompagne gehören.' },
        ] },
        { cue: 'À la fin, les autres ont pris le temps de l’écouter. Utilise le participe de zuhören.', sentence: 'Lara freut sich, weil die anderen ihr ___ haben.', gaps: [
          { answer: 'zugehört', hint: 'Place ge entre zu et hört.' },
        ] },
      ],
    },
  },
  {
    id: 'gemeinsam',
    menuLabel: 'Points communs',
    titleDe: 'Wir haben dieselben Interessen',
    titleFr: 'Dire ce qu’on a en commun',
    image: `${illustrations}/gemeinsam.webp`,
    kursbuch: 'ex. 5 p. 35 et bilan p. 38',
    arbeitsbuch: 'ex. 8 p. 35 et ex. 3 p. 38',
    objective: 'Tu analyses ce que deux personnes ont en commun et tu choisis la forme de derselbe qui convient.',
    rule: {
      title: 'Choisir la forme de derselbe qui convient',
      explanation: 'Derselbe signifie « le même ». Regarde le genre et le nombre du nom. Dans les exemples, le masculin a deux formes. On écrit derselbe pour le sujet et denselben pour le complément direct.',
      examples: [
        { label: 'Un nom masculin', rows: [
          { label: 'Sujet', cells: [{ text: 'Derselbe Lehrer', label: 'nominatif', tone: 'nominative' }, { text: 'unterrichtet', label: 'verbe conjugué', tone: 'verb' }, 'beide Klassen.'] },
          { label: 'Complément direct', cells: ['Beide Klassen haben', { text: 'denselben Lehrer.', label: 'accusatif', tone: 'accusative' }] },
        ], note: 'Repère le rôle de Lehrer avant de choisir entre derselbe et denselben.' },
        { label: 'Les autres formes', rows: [
          { label: 'Neutre', cells: ['Wir haben', { text: 'dasselbe Hobby.', label: 'das Hobby', tone: 'accusative' }] },
          { label: 'Féminin', cells: ['Wir mögen', { text: 'dieselbe Musik.', label: 'die Musik', tone: 'accusative' }] },
          { label: 'Pluriel', cells: ['Wir haben', { text: 'dieselben Interessen.', label: 'die Interessen', tone: 'accusative' }] },
        ], note: 'Pour dasselbe, dieselbe et dieselben, la forme est identique au nominatif et à l’accusatif.' },
      ],
      table: {
        caption: 'Les formes dans les phrases du chapitre',
        columns: ['Article', 'Sujet', 'Avec haben'],
        rows: [
          ['der', { text: 'derselbe', tone: 'nominative' }, { text: 'denselben', tone: 'accusative' }],
          ['das', { text: 'dasselbe', tone: 'nominative' }, { text: 'dasselbe', tone: 'accusative' }],
          ['die', { text: 'dieselbe', tone: 'nominative' }, { text: 'dieselbe', tone: 'accusative' }],
          ['die (pl.)', { text: 'dieselben', tone: 'nominative' }, { text: 'dieselben', tone: 'accusative' }],
        ],
      },
      links: [
        { label: 'Les formes du nominatif et de l’accusatif', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
        { label: 'Les tableaux de déclinaisons', href: '/theorie/grammaire/tableaux-de-declinaisons/' },
      ],
    },
    exercise: {
      title: 'Qu’est-ce qui est pareil ?',
      instruction: 'Compare les profils et complète avec la forme de derselbe. Parfois, écris aussi le nom.',
      context: [
        { label: 'Jasmin', text: 'Lieblingsfach: Musik. Musiklehrer: Herr Kern. Hobbys: zeichnen und klettern. Lieblingsfarbe: Blau. Lieblingsgericht: Pizza.' },
        { label: 'Nora', text: 'Lieblingsfach: Musik. Musiklehrer: Herr Kern. Hobbys: zeichnen und klettern. Lieblingsfarbe: Rot. Lieblingsgericht: Pizza.' },
        { label: 'Mika', text: 'Musiklehrer: Herr Wolf. Lieblingsfarbe: Rot. Hobby: im Schulorchester Gitarre spielen.' },
      ],
      items: [
        { cue: 'Jasmin et Nora aiment la même matière. Complète avec la forme qui convient pour das Lieblingsfach.', sentence: 'Jasmin und Nora haben ___ Lieblingsfach.', gaps: [
          { answer: 'dasselbe', hint: 'Lieblingsfach est neutre.' },
        ] },
        { cue: 'Elles ont le même professeur de musique. Complète pour der Musiklehrer après haben.', sentence: 'Beide haben ___ Musiklehrer.', gaps: [
          { answer: 'denselben', hint: 'Le nom masculin est le complément direct de haben.' },
        ] },
        { cue: 'Regarde leurs loisirs. Complète pour die Hobbys au pluriel.', sentence: 'Jasmin und Nora haben ___ Hobbys.', gaps: [
          { answer: 'dieselben', hint: 'Ajoute la terminaison du pluriel.' },
        ] },
        { cue: 'Compare la couleur préférée de Nora et Mika. Complète pour die Lieblingsfarbe.', sentence: 'Nora und Mika haben ___ Lieblingsfarbe.', gaps: [
          { answer: 'dieselbe', hint: 'Lieblingsfarbe est féminin.' },
        ] },
        { cue: 'Cette fois, le professeur est le sujet de la phrase. Écris la forme pour der Musiklehrer.', sentence: '___ Musiklehrer unterrichtet Jasmin und Nora.', gaps: [
          { answer: 'Derselbe', hint: 'Le professeur enseigne. Il est donc le sujet au nominatif.' },
        ] },
        { cue: 'La couleur préférée est le sujet. Complète pour die Farbe.', sentence: '___ Farbe gefällt Nora und Mika am besten.', gaps: [
          { answer: 'Dieselbe', hint: 'Commence par l’article féminin au nominatif et ajoute selb- avec la terminaison -e.' },
        ] },
        { cue: 'Les deux profils mentionnent le même plat. Complète la forme pour das Lieblingsgericht.', sentence: 'In beiden Profilen steht ___ Lieblingsgericht.', gaps: [
          { answer: 'dasselbe', hint: 'Le nom est neutre, comme das Hobby.' },
        ] },
        { cue: 'Compare Jasmin et Nora. Écris « la même couleur préférée » dans la phrase négative.', sentence: 'Jasmin und Nora haben nicht ___.', gaps: [
          { answer: 'dieselbe Lieblingsfarbe', hint: 'Lieblingsfarbe est féminin. Bleu et rouge apparaissent dans deux profils.' },
        ] },
        { cue: 'Compare les préférences de Nora et Mika. Écris la couleur qui plaît aux deux.', sentence: 'Nora und Mika mögen beide ___.', gaps: [
          { answer: 'Rot', hint: 'Relis les deux lignes Lieblingsfarbe.' },
        ] },
        { cue: 'Ailleurs dans l’école, les mêmes règles s’appliquent dans deux classes. Complète pour le sujet die Regeln.', sentence: '___ Regeln gelten in beiden Klassen.', gaps: [
          { answer: 'Dieselben', hint: 'Regeln est pluriel. La forme est la même au nominatif et à l’accusatif.' },
        ] },
        { cue: 'Reprends le nom du profil et écris tout le groupe pour « le même plat préféré ».', sentence: 'Jasmin und Nora nennen ___.', gaps: [
          { answer: 'dasselbe Lieblingsgericht', hint: 'Le nom composé du profil est neutre.' },
        ] },
        { cue: 'Mia et Noah fréquentent le même cours. Écris « le même cours » avec der Kurs.', sentence: 'Sie besuchen ___.', gaps: [
          { answer: 'denselben Kurs', hint: 'Après besuchen, Kurs est un complément direct masculin.' },
        ] },
      ],
    },
  },
  {
    id: 'rat',
    menuLabel: 'Conseils',
    titleDe: 'Gefällt mir! Was meinst du?',
    titleFr: 'Dire ce qui plaît et donner un conseil',
    image: `${illustrations}/rat.webp`,
    kursbuch: 'ex. 7a–e p. 36 et bilan p. 38',
    arbeitsbuch: 'ex. 9 p. 36 et ex. 5 p. 38',
    objective: 'Tu comprends les deux avis d’un échange et tu complètes un conseil adapté à la situation.',
    rule: {
      title: 'Exprimer un goût et proposer une solution',
      explanation: 'Pour dire ce qui te plaît, utilise mir gefällt pour une chose ou mir gefallen pour plusieurs choses. Pour répondre à un problème, commence ton conseil par Du kannst doch … ou Ich schlage vor, dass … .',
      examples: [
        { label: 'Dire ce qui te plaît', rows: [
          { label: 'Un accessoire', cells: [{ text: 'Der Schal', label: 'sujet singulier', tone: 'nominative' }, { text: 'gefällt', label: 'verbe conjugué', tone: 'verb' }, { text: 'mir.', label: 'à moi', tone: 'dative' }] },
          { label: 'Plusieurs accessoires', cells: [{ text: 'Die Ringe', label: 'sujet pluriel', tone: 'nominative' }, { text: 'gefallen', label: 'verbe conjugué', tone: 'verb' }, { text: 'mir.', label: 'à moi', tone: 'dative' }] },
        ], note: 'Le verbe s’accorde avec l’objet qui plaît. Mir dit à qui il plaît.' },
        { label: 'Proposer une solution', rows: [
          { label: 'Tu pourrais…', cells: ['Du kannst doch zuerst mit deiner Mutter', { text: 'reden.', label: 'infinitif', tone: 'tail' }] },
          { label: 'Je propose que…', cells: ['Ich schlage vor, dass ihr eine Lösung', { text: 'sucht.', label: 'verbe conjugué', tone: 'verb' }] },
          { label: 'Si vous…', cells: ['Wenn ihr euch Zeit', { text: 'nehmt,', label: 'verbe avec wenn', tone: 'verb' }, 'dann', { text: 'findet', label: 'verbe de la suite', tone: 'verb' }, 'ihr vielleicht einen Kompromiss.'] },
        ], note: 'Avec kannst, le deuxième verbe est à l’infinitif. Après dass ou wenn, le verbe conjugué termine le groupe.' },
      ],
      links: [
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
        { label: 'Les phrases avec wenn', href: '/theorie/syntaxe/wenn/' },
        { label: 'Les pronoms personnels', href: '/theorie/grammaire/les-pronoms-personnels/' },
      ],
    },
    exercise: {
      title: 'Ein Rat für Nela',
      instruction: 'Lis le message et les conseils. Complète l’avis ou la réponse qui correspond.',
      context: [
        { label: 'Nela', text: 'Mir gefällt ein kleiner Ring an der Nase. Meine Mutter ist gegen ein Piercing. Ich möchte mich aber nicht mit ihr streiten. Was kann ich tun?' },
        { label: 'Kim', text: 'Ich schlage vor, dass ihr in Ruhe darüber redet. Frag deine Mutter, was ihr Sorgen macht.' },
        { label: 'Aylin', text: 'Du kannst doch zuerst einen Ring zum Anklipsen probieren. Dann seht ihr beide, wie er aussieht.' },
        { label: 'Ben', text: 'Meiner Meinung nach könnt ihr morgen weiterreden. Heute seid ihr beide genervt.' },
      ],
      items: [
        { cue: 'À quel endroit Nela aimerait-elle porter le petit anneau ?', sentence: 'Nela möchte einen Ring an der ___ tragen.', gaps: [
          { answer: 'Nase', hint: 'Relis son premier message.' },
        ] },
        { cue: 'À quoi sa mère est-elle opposée ? Reprends le nom donné par Nela.', sentence: 'Nelas Mutter ist gegen ein ___.', gaps: [
          { answer: 'Piercing', hint: 'Nela donne le mot exact dans la deuxième phrase.' },
        ] },
        { cue: 'Que conseille Kim en premier ? Utilise le verbe de son message à l’infinitif.', sentence: 'Kim rät Nela, in Ruhe mit ihrer Mutter zu ___.', gaps: [
          { answer: 'reden', hint: 'Le conseil de Kim propose de parler.', variants: ['sprechen'] },
        ] },
        { cue: 'Quelle alternative Aylin propose-t-elle ? Reprends le nom qui suit zum.', sentence: 'Aylin schlägt einen Ring zum ___ vor.', gaps: [
          { answer: 'Anklipsen', hint: 'Cherche dans son message comment l’anneau se porte.', variants: ['Anstecken'] },
        ] },
        { cue: 'Complète avec gefallen en prenant ein kleiner Ring comme sujet.', sentence: 'Ein kleiner Ring ___ Nela.', gaps: [
          { answer: 'gefällt', hint: 'Le sujet est au singulier.' },
        ] },
        { cue: 'Plusieurs anneaux plaisent à Nela. Écris la bonne forme de gefallen.', sentence: 'Mir ___ beide Ringe.', gaps: [
          { answer: 'gefallen', hint: 'Le verbe s’accorde avec beide Ringe.' },
        ] },
        { cue: 'Reformule le conseil de Kim avec « que » et le verbe reden.', sentence: 'Ich schlage vor, ___ ihr in Ruhe darüber ___.', gaps: [
          { answer: 'dass', hint: 'La conjonction introduit ce que propose Kim.' },
          { answer: 'redet', hint: 'La forme avec ihr vient à la fin du groupe.' },
        ] },
        { cue: 'Tu proposes de demander à la mère ce qui l’inquiète. Termine avec fragen.', sentence: 'Du kannst doch deine Mutter nach dem Grund ___.', gaps: [
          { answer: 'fragen', hint: 'Après kannst, utilise l’infinitif à la fin.' },
        ] },
        { cue: 'Donne le début « à mon avis » et conjugue können avec ihr.', sentence: '___ Meinung nach ___ ihr morgen weiterreden.', gaps: [
          { answer: 'Meiner', hint: 'C’est l’avis de la personne qui parle.' },
          { answer: 'könnt', hint: 'Après l’expression d’avis, place la forme conjuguée avec ihr.' },
        ] },
        { cue: 'Présente l’effet possible d’une discussion commune. Conjugue können avec ihr.', sentence: 'Wenn ihr beide zuhört, dann ___ ihr leichter eine Lösung finden.', gaps: [
          { answer: 'könnt', hint: 'Après dann, le verbe conjugué vient avant ihr.' },
        ] },
      ],
    },
  },
  {
    id: 'lassen',
    menuLabel: 'Faire faire',
    titleDe: 'Das lasse ich machen',
    titleFr: 'Faire faire quelque chose avec lassen',
    image: `${illustrations}/lassen.webp`,
    kursbuch: 'ex. 7 p. 36 et bilan p. 38',
    arbeitsbuch: 'ex. 10 p. 36',
    objective: 'Tu dis que quelqu’un d’autre fait une action pour toi et tu places correctement lassen et l’infinitif.',
    rule: {
      title: 'Employer lassen quand une autre personne fait le travail',
      explanation: 'Pour dire « je fais réparer mon vélo », utilise Ich lasse mein Fahrrad reparieren. Conjugue lassen avec le sujet. Termine la phrase par le verbe de l’action à l’infinitif, sans zu.',
      examples: [
        { label: 'Conjuguer lassen', rows: [
          { label: 'Je fais réparer', cells: ['Ich', { text: 'lasse', label: 'verbe conjugué', tone: 'verb' }, 'mein Fahrrad', { text: 'reparieren.', label: 'infinitif', tone: 'tail' }] },
          { label: 'Elle fait imprimer', cells: ['Lina', { text: 'lässt', label: 'verbe conjugué', tone: 'verb' }, 'ihr Foto', { text: 'drucken.', label: 'infinitif', tone: 'tail' }] },
        ], note: 'Avec ich, écris lasse. Avec du, er ou sie au singulier, écris lässt.' },
        { label: 'Dire pour qui', rows: [
          { label: 'Pour moi', cells: ['Ich lasse', { text: 'mir', label: 'pour moi', tone: 'dative' }, 'die Haare', { text: 'schneiden.', label: 'infinitif', tone: 'tail' }] },
          { label: 'Pour toi', cells: ['Du lässt', { text: 'dir', label: 'pour toi', tone: 'dative' }, 'beim Bäcker das Brot', { text: 'schneiden.', label: 'infinitif', tone: 'tail' }] },
          { label: 'Pour elle-même', cells: ['Lina lässt', { text: 'sich', label: 'pour elle-même', tone: 'dative' }, 'die Haare', { text: 'schneiden.', label: 'infinitif', tone: 'tail' }] },
        ], note: 'Dans ces phrases, mir, dir et sich indiquent la personne qui fait faire l’action pour elle-même.' },
        { label: 'Donner un conseil', rows: [
          { label: 'Fais réparer…', cells: [{ text: 'Lass', label: 'impératif avec du', tone: 'verb' }, 'dein Fahrrad in der Werkstatt', { text: 'reparieren.', label: 'infinitif', tone: 'tail' }] },
        ] },
      ],
      links: [
        { label: 'Les infinitifs avec et sans zu', href: '/theorie/syntaxe/les-infinitives/' },
        { label: 'Les pronoms personnels', href: '/theorie/grammaire/les-pronoms-personnels/' },
        { label: 'La place du verbe dans la phrase', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Chez le coiffeur, au magasin et à l’atelier',
      instruction: 'Complète avec la forme de lassen, le pronom ou l’infinitif demandé.',
      items: [
        { cue: 'Tu fais réparer ton vélo. Conjugue lassen avec ich.', sentence: 'Mein Fahrrad ist kaputt. Ich ___ es reparieren.', gaps: [
          { answer: 'lasse', hint: 'Avec ich, ajoute la terminaison -e au radical de lassen.' },
        ] },
        { cue: 'Lina se fait couper les cheveux. Complète avec lassen.', sentence: 'Lina will eine neue Frisur. Sie ___ sich die Haare schneiden.', gaps: [
          { answer: 'lässt', hint: 'Sie désigne ici une seule personne. Pense au changement de voyelle.' },
        ] },
        { cue: 'Tu parles au nom de ta famille. Vous faites imprimer la photo. Termine avec drucken.', sentence: 'Wir lassen unser Foto im Laden ___.', gaps: [
          { answer: 'drucken', hint: 'Après lassen, place l’infinitif à la fin.', variants: ['ausdrucken'] },
        ] },
        { cue: 'Conseil à une amie qui va à l’atelier. Utilise reparieren.', sentence: 'Lass dein Fahrrad in der Werkstatt ___.', gaps: [
          { answer: 'reparieren', hint: 'L’action se met à l’infinitif après lass.' },
        ] },
        { cue: 'C’est pour toi que le boulanger tranche le pain. Tu parles avec ich.', sentence: 'Ich lasse ___ beim Bäcker das Brot schneiden.', gaps: [
          { answer: 'mir', hint: 'Pour soi-même avec ich, écris mir.' },
        ] },
        { cue: 'Tu t’adresses à la personne qui se fait couper les cheveux. Complète avec le pronom qui correspond à du.', sentence: 'Du lässt ___ die Haare schneiden.', gaps: [
          { answer: 'dir', hint: 'Avec du, le pronom du modèle au datif est dir.' },
        ] },
        { cue: 'Sofia se fait couper les cheveux. Complète la phrase à la troisième personne.', sentence: 'Sofia lässt ___ die Haare schneiden.', gaps: [
          { answer: 'sich', hint: 'Le pronom renvoie à Sofia elle-même.' },
        ] },
        { cue: 'Jule fait corriger son texte. Écris la forme de korrigieren.', sentence: 'Jule lässt ihren Text von einer Freundin ___.', gaps: [
          { answer: 'korrigieren', hint: 'Korrigieren se place à l’infinitif, sans zu.' },
        ] },
        { cue: 'Nora fait raccourcir son pantalon. Utilise lassen et kürzen.', sentence: 'Nora ___ die Hose beim Schneider ___.', gaps: [
          { answer: 'lässt', hint: 'Conjugue lassen à la troisième personne du singulier.' },
          { answer: 'kürzen', hint: 'Cet infinitif signifie « raccourcir ».' },
        ] },
        { cue: 'Demande à un camarade s’il fait couper le pain. Utilise lassen et schneiden.', sentence: '___ du dir beim Bäcker auch das Brot ___?', gaps: [
          { answer: 'Lässt', hint: 'Dans cette question, le verbe conjugué vient en premier.' },
          { answer: 'schneiden', hint: 'L’action reste à l’infinitif.' },
        ] },
        { cue: 'Vous commandez une photo de classe. Complète avec lassen et machen.', sentence: 'Wir ___ beim Fotografen ein neues Klassenfoto ___.', gaps: [
          { answer: 'lassen', hint: 'Conjugue lassen avec wir.' },
          { answer: 'machen', hint: 'Le verbe de l’action se place à la fin.' },
        ] },
        { cue: 'Toni demande au magasin de vérifier son écran. Termine avec prüfen.', sentence: 'Der Bildschirm hat ein Problem. Toni lässt ihn im Laden ___.', gaps: [
          { answer: 'prüfen', hint: 'Laisse prüfen à l’infinitif.', variants: ['überprüfen', 'kontrollieren'] },
        ] },
      ],
    },
  },
  {
    id: 'portraets',
    menuLabel: 'Profils',
    titleDe: 'Wir sind verschieden',
    titleFr: 'Comparer deux portraits',
    image: `${illustrations}/portraets.webp`,
    kursbuch: 'ex. 8 p. 37',
    arbeitsbuch: 'ex. 11 p. 37',
    objective: 'Tu repères les langues, les intérêts, les modèles et les projets que deux personnes présentent.',
    rule: {
      title: 'Repérer la bonne rubrique d’un portrait',
      explanation: 'Pour comparer deux portraits, cherche la même rubrique dans chacun. Un Vorbild est une personne que l’on admire. Un Traumberuf est le métier que l’on aimerait exercer.',
      examples: [
        { label: 'Lire un portrait', rows: [
          { label: 'Meine Sprachen', cells: ['Ich spreche Italienisch und Deutsch.'] },
          { label: 'Mein Vorbild', cells: ['Meine Schwester ist mein Vorbild. Sie spielt in einer Band.'] },
          { label: 'Mein Traumberuf', cells: ['Ich möchte später Tontechniker', { text: 'werden.', label: 'devenir', tone: 'tail' }] },
        ], note: 'Le modèle est la sœur. Le métier souhaité est celui de technicien du son.' },
        { label: 'Comparer deux profils', rows: [
          { label: 'En commun', cells: ['Beide zeichnen gern. Das haben sie', { text: 'gemeinsam.', label: 'en commun' }] },
          { label: 'Une différence', cells: ['Jana spielt Fussball. Nele spielt lieber Tennis. Das ist ein', { text: 'Unterschied.', label: 'une différence' }] },
        ], note: 'Beide veut dire « les deux ». Utilise ce mot quand le même détail apparaît dans les deux portraits.' },
      ],
    },
    exercise: {
      title: 'Alma und Miro',
      instruction: 'Lis les deux portraits. Complète les détails et repère ce qui est commun ou différent.',
      context: [
        { label: 'Alma · Sprachen und Hobbys', text: 'Ich spreche Portugiesisch und Deutsch. Ich zeichne gern und helfe im Fahrradverein.' },
        { label: 'Alma · Vorbild und Beruf', text: 'Meine Tante ist mein Vorbild. Sie repariert Fahrräder. Später möchte ich Fahrradmechanikerin werden.' },
        { label: 'Miro · Sprachen und Hobbys', text: 'Ich spreche Deutsch und Französisch. Ich zeichne gern und spiele Schlagzeug.' },
        { label: 'Miro · Vorbild und Beruf', text: 'Mein Onkel ist mein Vorbild. Er spielt in einer Band. Ich möchte später Musiklehrer werden.' },
      ],
      items: [
        { cue: 'Quelle langue Alma et Miro ont-ils en commun ?', sentence: 'Beide sprechen ___.', gaps: [
          { answer: 'Deutsch', hint: 'Compare les deux listes de langues.' },
        ] },
        { cue: 'Quelle autre langue Alma parle-t-elle, en plus de l’allemand ?', sentence: 'Alma spricht auch ___.', gaps: [
          { answer: 'Portugiesisch', hint: 'Dans son portrait, c’est l’autre langue.' },
        ] },
        { cue: 'Qui est le modèle d’Alma ?', sentence: 'Almas ___ ist ihr Vorbild.', gaps: [
          { answer: 'Tante', hint: 'Cherche la personne qu’Alma admire.' },
        ] },
        { cue: 'Que répare cette personne ?', sentence: 'Almas Tante repariert ___.', gaps: [
          { answer: 'Fahrräder', hint: 'Ce sont les objets associés au métier dont rêve Alma.', variants: ['Velos', 'Räder'] },
        ] },
        { cue: 'Quel loisir les deux apprécient-ils ? Écris le verbe du portrait.', sentence: 'Alma und Miro ___ beide gern.', gaps: [
          { answer: 'zeichnen', hint: 'Ce verbe signifie « dessiner ».' },
        ] },
        { cue: 'À quel métier Miro aspire-t-il ?', sentence: 'Miro möchte später ___ werden.', gaps: [
          { answer: 'Musiklehrer', hint: 'Relis le souhait à la fin de son portrait.' },
        ] },
        { cue: 'Qu’est-ce qui est différent dans leurs projets professionnels ? Écris « métiers de rêve » au pluriel.', sentence: 'Die beiden haben unterschiedliche ___.', gaps: [
          { answer: 'Traumberufe', hint: 'Reprends Traumberuf au pluriel.', variants: ['Berufswünsche'] },
        ] },
        { cue: 'Complète le nom qui veut dire « point commun ».', sentence: 'Dass beide gern zeichnen, ist eine ___.', gaps: [
          { answer: 'Gemeinsamkeit', hint: 'Le nom vient de gemeinsam.' },
        ] },
        { cue: 'Quel instrument Miro joue-t-il ?', sentence: 'Miro spielt ___.', gaps: [
          { answer: 'Schlagzeug', hint: 'Cherche le nom de l’instrument dans ses loisirs.' },
        ] },
        { cue: 'Dans quel type de groupe joue son oncle ? Reprends le nom du portrait.', sentence: 'Miros Onkel spielt in einer ___.', gaps: [
          { answer: 'Band', hint: 'Regarde la rubrique du modèle.', variants: ['Musikgruppe'] },
        ] },
      ],
    },
  },
];
