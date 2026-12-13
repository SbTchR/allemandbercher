import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/9h-k8';

export const chapterEightPractice: ChapterPart[] = [
  {
    id: 'lieblingsplatz',
    menuLabel: 'Lieu préféré',
    titleDe: 'Wo bin ich am liebsten?',
    titleFr: 'Présenter son endroit préféré',
    image: `${illustrations}/lieblingsplatz.webp`,
    kursbuch: 'ex. 1 p. 69',
    arbeitsbuch: 'ex. 1–2 p. 69',
    objective: 'Tu retrouves le lieu préféré d’une personne, ce qu’elle y fait et la raison pour laquelle elle s’y plaît.',
    rule: {
      title: 'Nommer le lieu, puis le reprendre avec da',
      explanation: 'Commence par Mein Lieblingsplatz ist … pour dire quel endroit tu préfères. Une fois le lieu nommé, da veut dire « là ». Tu peux continuer avec Da kann ich … pour dire ce que tu peux y faire. Place l’action à l’infinitif à la fin.',
      examples: [
        { rows: [
          { label: 'Quel endroit ?', cells: ['Mein Lieblingsplatz ist die Hängematte.'] },
          { label: 'Où est-elle ?', cells: ['Sie ist auf dem Balkon.'] },
          { label: 'Que puis-je y faire ?', cells: [
            { text: 'Da', label: 'Le lieu déjà nommé', tone: 'tail' },
            { text: 'kann', label: 'Modal', tone: 'verb' },
            'ich Musik',
            { text: 'hören.', label: 'Infinitif', tone: 'tail' },
          ] },
          { label: 'Pourquoi j’aime ce lieu ?', cells: ['Da ist es gemütlich.'] },
        ] },
      ],
      links: [{ label: 'Placer les deux verbes avec können', href: '/theorie/syntaxe/les-phrases-avec-verbe-de-modalite/' }],
    },
    exercise: {
      title: 'Zwei Lieblingsplätze',
      instruction: 'Lis les deux portraits et complète les phrases. Respecte le point de vue indiqué.',
      context: [
        { label: 'Jasmin', text: 'Mein Lieblingsplatz ist unser Baumhaus. Es ist im Garten hinter dem Haus. Nach der Schule lese ich da Comics. Ich bin manchmal gern allein. Im Baumhaus ist es schön ruhig.' },
        { label: 'Mika', text: 'Mein Lieblingsplatz ist der rote Sessel auf dem Balkon. Da höre ich am Abend oft Musik. Im Sommer telefoniere ich dort auch mit meinen Freunden. Wenn es kalt ist, bin ich lieber in meinem Zimmer.' },
      ],
      items: [
        { cue: 'Quel type d’endroit Jasmin préfère-t-elle ? Complète avec le nom seul.', sentence: 'Jasmins Lieblingsplatz ist das ___.', gaps: [
          { answer: 'Baumhaus', hint: 'Cherche le mot qui désigne la cabane dans l’arbre.' },
        ] },
        { cue: 'Dans quelle partie de la propriété est la cabane de Jasmin ? Écris le groupe avec in.', sentence: 'Das Baumhaus ist ___.', gaps: [
          { answer: 'im Garten', hint: 'Le texte place la cabane dans le jardin situé derrière la maison.', variants: ['in dem Garten', 'im Garten hinter dem Haus', 'in dem Garten hinter dem Haus'] },
        ] },
        { cue: 'Quand Jasmin lit-elle dans sa cabane ? Reprends le moment du portrait.', sentence: '___ liest Jasmin da Comics.', gaps: [
          { answer: 'Nach der Schule', hint: 'Repère le groupe de temps placé avant lese.', variants: ['Nach dem Unterricht', 'Nach Schulschluss'] },
        ] },
        { cue: 'Parle comme Jasmin. Dans la cabane, elle peut lire des BD. Écris le verbe conjugué et l’activité.', sentence: 'Da ___ ich Comics ___.', gaps: [
          { answer: 'kann', hint: 'Avec ich, utilise la forme de können pour dire « je peux ».' },
          { answer: 'lesen', hint: 'Le verbe de l’activité se place à la fin et reste à l’infinitif.' },
        ] },
        { cue: 'Quel adjectif du texte décrit l’ambiance que Jasmin apprécie dans la cabane ?', sentence: 'Da ist es schön ___.', gaps: [
          { answer: 'ruhig', hint: 'Jasmin apprécie le calme. Reprends le mot après schön.' },
        ] },
        { cue: 'Mika présente son endroit préféré en une phrase. Écris les trois mots qui le nomment et précisent sa couleur.', sentence: 'Mein Lieblingsplatz ist ___.', gaps: [
          { answer: 'der rote Sessel', hint: 'Reprends l’article, la couleur et le nom du meuble dans la première phrase de Mika.' },
        ] },
        { cue: 'Où est le fauteuil ? Reprends le groupe de lieu entier.', sentence: 'Der rote Sessel steht ___.', gaps: [
          { answer: 'auf dem Balkon', hint: 'Le portrait précise le lieu à la fin de la première phrase.' },
        ] },
        { cue: 'Imagine que tu es Mika. Complète par le verbe du portrait et le moment de la journée.', sentence: 'Da ___ ich ___ oft Musik.', gaps: [
          { answer: 'höre', hint: 'En allemand, « écouter de la musique » se dit Musik hören.' },
          { answer: 'am Abend', hint: 'Mika écoute de la musique le soir. Reprends son repère de temps.', variants: ['abends'] },
        ] },
        { cue: 'Quelle autre activité Mika fait-il sur le balcon en été ? Reprends le verbe au présent avec er.', sentence: 'Im Sommer ___ Mika dort auch mit seinen Freunden.', gaps: [
          { answer: 'telefoniert', hint: 'Mika emploie telefonieren avec ich. Change la terminaison pour parler de lui.' },
        ] },
        { cue: 'Parle comme Mika. Où préfères-tu être lorsqu’il fait froid ?', sentence: 'Wenn es kalt ist, bin ich lieber ___.', gaps: [
          { answer: 'in meinem Zimmer', hint: 'Le portrait dit « dans ma chambre ». Garde le possessif de la première personne.' },
        ] },
        { cue: 'Jasmin a déjà nommé son endroit préféré. Reprends ce lieu sans le répéter avec le mot du rappel.', sentence: 'Mein Lieblingsplatz ist das Baumhaus. ___ bin ich manchmal gern allein.', gaps: [
          { answer: 'Da', hint: 'Il faut reprendre la cabane avec le petit mot qui veut dire « là ».', variants: ['Dort'] },
        ] },
      ],
    },
  },
  {
    id: 'zimmer',
    menuLabel: 'Ma chambre',
    titleDe: 'Was steht, liegt oder hängt?',
    titleFr: 'Observer et décrire une chambre',
    image: `${illustrations}/zimmer.webp`,
    kursbuch: 'ex. 2 p. 70',
    arbeitsbuch: 'ex. 3 p. 70',
    objective: 'Tu identifies les objets dans une chambre et tu choisis le verbe qui décrit leur position.',
    rule: {
      title: 'Choisir le verbe selon la position de l’objet',
      explanation: 'Dans une description, utilise stehen pour un meuble en place ou un objet debout, liegen pour un objet posé à plat et hängen pour un objet suspendu ou accroché.',
      examples: [
        { rows: [
          { label: 'Un meuble en place', cells: ['Der Sessel', { text: 'steht', label: 'Meuble en place', tone: 'verb' }, 'neben der Tür.'] },
          { label: 'Des objets à plat', cells: ['Die Hefte', { text: 'liegen', label: 'À plat', tone: 'verb' }, 'auf dem Tisch.'] },
          { label: 'Un objet accroché', cells: ['Die Jacke', { text: 'hängt', label: 'Accroché', tone: 'verb' }, 'an der Garderobe.'] },
        ], note: 'Regarde comment l’objet est placé. Un livre peut stehen s’il est rangé debout et liegen s’il est posé à plat.' },
      ],
      links: [{ label: 'Les prépositions mixtes', href: '/theorie/grammaire/les-prepositions/' }],
    },
    exercise: {
      title: 'Die Zimmerdetektive',
      instruction: 'Observe la chambre. Complète les descriptions et vérifie les notes de Nora.',
      supportImage: {
        src: `${illustrations}/zimmer-planche.webp`,
        alt: 'À gauche, un lit à couvre-lit bleu et coussin rouge. Un poster étoilé est accroché au mur. Au centre, un tapis jaune est posé par terre sous une lampe suspendue au plafond. À droite, un cahier est posé à plat sur le bureau devant la fenêtre. Une chaise est devant le bureau et des livres sont rangés debout dans l’étagère juste à côté.',
        caption: 'La chambre de Nino. Cherche les objets, puis vérifie leur position.',
        width: 960,
        height: 640,
      },
      context: [
        { label: 'Noras Notizen', text: 'Die Lampe steht auf dem Schreibtisch. Auf dem Bett liegt ein blaues Kissen. Der Schreibtisch steht vor dem Fenster.' },
      ],
      items: [
        { cue: 'À gauche, quel meuble reconnais-tu sous la couverture bleue ? Écris le nom et l’article définis.', sentence: 'Links steht ___.', gaps: [
          { answer: 'das Bett', hint: 'Le chapitre utilise le nom neutre Bett pour le meuble où on dort.' },
        ] },
        { cue: 'La première note dit que la lampe est sur le bureau. Corrige-la en complétant le verbe et le nom qui signifie « plafond ».', sentence: 'Die Lampe ___ an der ___.', gaps: [
          { answer: 'hängt', hint: 'Regarde le câble qui tient la lampe. Utilise hängen au singulier.' },
          { answer: 'Decke', hint: 'Le nom féminin qui désigne le plafond commence par D et rime avec Ecke.' },
        ] },
        { cue: 'La note parle d’un coussin bleu. Observe le coussin et écris sa vraie couleur.', sentence: 'Das Kissen auf dem Bett ist ___.', gaps: [
          { answer: 'rot', hint: 'Cherche le coussin posé sur la couverture bleue et indique sa couleur.' },
        ] },
        { cue: 'Vérifie la troisième note. Où se trouve le bureau par rapport à la fenêtre ? Écris le groupe de lieu entier.', sentence: 'Der Schreibtisch steht ___.', gaps: [
          { answer: 'vor dem Fenster', hint: 'Le bureau est devant la fenêtre. Pour Wo?, utilise vor et le datif.' },
        ] },
        { cue: 'Quel objet est posé à plat sur le bureau ? Écris le nom allemand de cahier.', sentence: 'Auf dem Schreibtisch liegt ein ___.', gaps: [
          { answer: 'Heft', hint: 'Le petit objet clair sur le bureau est un cahier.', variants: ['Notizheft', 'Schulheft'] },
        ] },
        { cue: 'Choisis et conjugue le verbe qui décrit la position de ce cahier fermé.', sentence: 'Das Heft ___ auf dem Schreibtisch.', gaps: [
          { answer: 'liegt', hint: 'Le cahier est à plat, ce qui correspond au verbe liegen.' },
        ] },
        { cue: 'À gauche, un objet avec une étoile est fixé au mur. Donne son article défini et son nom.', sentence: 'An der Wand hängt ___.', gaps: [
          { answer: 'das Poster', hint: 'Le mot du chapitre pour ce type d’affiche est neutre.', variants: ['das Plakat'] },
        ] },
        { cue: 'Au sol, que reconnais-tu à sa forme jaune rectangulaire ? Complète avec le nom allemand.', sentence: 'Auf dem Boden liegt ein ___.', gaps: [
          { answer: 'Teppich', hint: 'Cherche le nom masculin du tapis. Il commence par T et contient deux p.' },
        ] },
        { cue: 'Complète avec le verbe qui dit que les livres sont rangés debout.', sentence: 'Im Regal ___ die Bücher.', gaps: [
          { answer: 'stehen', hint: 'Choisis dans le rappel le verbe pour un objet debout. Le sujet die Bücher est au pluriel.' },
        ] },
        { cue: 'Où est la chaise par rapport au bureau ? Écris la préposition et l’article.', sentence: 'Der Stuhl steht ___ Schreibtisch.', gaps: [
          { answer: 'vor dem', hint: 'Sur l’image, la chaise est devant le bureau. Der devient dem au datif.' },
        ] },
        { cue: 'Le meuble à droite du bureau contient des livres. Écris le groupe de lieu contracté.', sentence: 'Die Bücher stehen ___.', gaps: [
          { answer: 'im Regal', hint: 'Utilise le nom neutre Regal pour l’étagère et contracte in dem.' },
        ] },
        { cue: 'Choisis le verbe de position pour décrire le tapis au sol.', sentence: 'Der Teppich ___ zwischen dem Bett und dem Schreibtisch.', gaps: [
          { answer: 'liegt', hint: 'Le tapis est étendu sur le sol. Utilise liegen avec der Teppich.' },
        ] },
      ],
    },
  },
  {
    id: 'diamant',
    menuLabel: 'Cachettes',
    titleDe: 'Wo ist der Diamant?',
    titleFr: 'Trouver une cachette avec le datif',
    image: `${illustrations}/diamant.webp`,
    kursbuch: 'ex. 3–4 p. 71',
    arbeitsbuch: 'ex. 4–6 p. 71',
    objective: 'Tu relies deux indices pour trouver une cachette et tu construis le groupe de lieu au datif.',
    rule: {
      title: 'Choisir la préposition, puis l’article',
      explanation: 'Pour répondre à Wo?, situe l’objet par rapport à un repère. Unter signifie « sous », hinter « derrière » et zwischen « entre ». Dans ces groupes de position, le repère est au datif.',
      table: {
        caption: 'Le genre ou le pluriel du repère change l’article',
        columns: ['Nom de départ', 'Avec Wo?'],
        rows: [
          ['der Sessel', { text: 'hinter dem Sessel', tone: 'dative' }],
          ['das Fenster', { text: 'vor dem Fenster', tone: 'dative' }],
          ['die Tür', { text: 'neben der Tür', tone: 'dative' }],
          ['die Stühle (Pl.)', { text: 'zwischen den Stühlen', tone: 'dative' }],
        ],
      },
      examples: [
        { rows: [
          { label: 'Au singulier', cells: ['Die Uhr liegt', { text: 'in der Schachtel.', label: 'Datif féminin', tone: 'dative' }] },
          { label: 'Au pluriel', cells: ['Die Schachtel steht', { text: 'zwischen den Büchern.', label: 'den + Büchern', tone: 'dative' }] },
        ], note: 'Au datif pluriel, ajoute souvent -n au nom. Compare Stühle et den Stühlen. Retiens aussi im = in dem et am = an dem.' },
      ],
      links: [
        { label: 'Les prépositions mixtes', href: '/theorie/grammaire/les-prepositions/' },
        { label: 'Choisir le datif ou l’accusatif', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
      ],
    },
    exercise: {
      title: 'Die Suche im Spielezimmer',
      instruction: 'Lis les indices. Retrouve les cachettes et complète les groupes de lieu.',
      context: [
        { label: 'Beim Fenster', text: 'Am Fenster stehen zwei Stühle. Zwischen den Stühlen steht eine rote Dose. Über den Stühlen hängt ein Bild.' },
        { label: 'Am Schreibtisch', text: 'Unter dem Schreibtisch steht eine Schachtel. Auf dem Schreibtisch liegen drei Hefte. Neben dem Schreibtisch steht der Papierkorb.' },
        { label: 'An der Tür', text: 'Vor der Tür liegt ein kleiner Teppich. Hinter dem Sessel steht ein Korb. In der Ecke neben der Tür steht eine Lampe.' },
        { label: 'Zwei Hinweise', text: 'Der Diamant ist im Korb. Die Uhr ist in der roten Dose. In der Schachtel liegt ein Schlüssel.' },
      ],
      items: [
        { cue: 'Identifie d’abord le récipient qui contient le diamant. Choisis la forme courte du groupe.', sentence: 'Der Diamant ist ___.', gaps: [
          { answer: 'im Korb', hint: 'L’indice indique que le diamant est dans le panier. Contracte in dem.' },
        ] },
        { cue: 'Où peut-on trouver le panier ? Écris la préposition et l’article avant Sessel.', sentence: 'Der Korb steht ___ Sessel.', gaps: [
          { answer: 'hinter dem', hint: 'Le panier se trouve derrière le fauteuil. Le mot der Sessel est masculin.' },
        ] },
        { cue: 'La montre est dans la boîte rouge. Où est cette boîte par rapport aux deux chaises ?', sentence: 'Die Dose steht ___.', gaps: [
          { answer: 'zwischen den Stühlen', hint: 'Il s’agit du pluriel de der Stuhl. Après Wo?, utilise den et ajoute -n à Stühle.', variants: ['zwischen den zwei Stühlen', 'zwischen den beiden Stühlen', 'zwischen zwei Stühlen'] },
        ] },
        { cue: 'En partant des deux chaises, où doit-on lever les yeux pour voir le tableau ? Complète le groupe.', sentence: 'Das Bild hängt ___.', gaps: [
          { answer: 'über den Stühlen', hint: 'Choisis « au-dessus des chaises ». L’article et le nom sont au datif pluriel.', variants: ['über den zwei Stühlen', 'über den beiden Stühlen'] },
        ] },
        { cue: 'On cherche la clé. Où se trouve la boîte qui la contient ?', sentence: 'Die Schachtel mit dem Schlüssel steht ___.', gaps: [
          { answer: 'unter dem Schreibtisch', hint: 'Repère la position de la boîte dans la description du bureau.' },
        ] },
        { cue: 'Complète la préposition et l’article de « sur le bureau ».', sentence: 'Drei Hefte liegen ___ Schreibtisch.', gaps: [
          { answer: 'auf dem', hint: 'Un objet est posé sur la surface du bureau. Schreibtisch est masculin.' },
        ] },
        { cue: 'Qu’est-ce qui est à côté du bureau ? Complète seulement le nom.', sentence: 'Neben dem Schreibtisch steht der ___.', gaps: [
          { answer: 'Papierkorb', hint: 'La description nomme une petite corbeille à papier.' },
        ] },
        { cue: 'Où est le petit tapis par rapport à la porte ? Écris le groupe entier.', sentence: 'Der kleine Teppich liegt ___.', gaps: [
          { answer: 'vor der Tür', hint: 'Le tapis est devant la porte. Die Tür devient der Tür au datif.' },
        ] },
        { cue: 'Où se trouve la lampe par rapport au coin de la pièce ? Écris « dans le coin ».', sentence: 'Die Lampe steht ___ des Zimmers.', gaps: [
          { answer: 'in der Ecke', hint: 'Ecke est féminin. Après in, l’article devient der pour une position.' },
        ] },
        { cue: 'Utilise en un mot la forme courte de an dem pour indiquer où sont les deux chaises.', sentence: 'Die zwei Stühle stehen ___ Fenster.', gaps: [
          { answer: 'am', hint: 'An et dem se contractent quand on dit « près de la fenêtre ».' },
        ] },
        { cue: 'Vérifie les indices avant de répondre. Écris où se trouve la montre, dans la boîte rouge.', sentence: 'Die Uhr liegt in ___ roten Dose.', gaps: [
          { answer: 'der', hint: 'Dose est féminin. L’objet se trouve déjà à l’intérieur de la boîte.' },
        ] },
        { cue: 'Nouvelle cachette. La clé est maintenant sous les livres. Écris le groupe entier au datif pluriel.', sentence: 'Der Schlüssel liegt ___.', gaps: [
          { answer: 'unter den Büchern', hint: 'Sous se dit unter. Au datif pluriel, utilise den et ajoute -n à Bücher.' },
        ] },
      ],
    },
  },
  {
    id: 'aufraeumen',
    menuLabel: 'Rangement',
    titleDe: 'Ordentlich oder chaotisch?',
    titleFr: 'Décrire le désordre et comprendre un conseil',
    image: `${illustrations}/aufraeumen.webp`,
    kursbuch: 'ex. 5–6 p. 72',
    arbeitsbuch: 'ex. 7 p. 72',
    objective: 'Tu distingues ce qui pose problème et tu retrouves le moment, la méthode ou l’astuce de rangement proposés.',
    rule: {
      title: 'Lire un conseil et dire comment on range',
      explanation: 'Dans une réponse sur le rangement, repère si la personne donne une heure régulière, propose de mettre de la musique ou explique où chaque objet va. Les mots qui indiquent quand, avec quoi ou où permettent de distinguer les conseils.',
      examples: [
        { label: 'Classer les conseils', rows: [
          { label: 'Quand ?', cells: ['Ich räume jeden Morgen fünf Minuten auf.', { text: 'Un moment régulier', lang: 'fr' }] },
          { label: 'Avec quoi ?', cells: ['Ich mache Musik an. So macht es mehr Spass.', { text: 'Une activité plus agréable', lang: 'fr' }] },
          { label: 'Où mettre les affaires ?', cells: ['Meine Bücher kommen immer ins Regal.', { text: 'Une place fixe', lang: 'fr' }] },
        ] },
        { label: 'Placer la particule auf', rows: [
          { label: 'Une habitude', cells: [
            { text: 'Am Abend', label: 'Moment', tone: 'time' },
            { text: 'räume', label: 'Verbe', tone: 'verb' },
            'ich mein Zimmer',
            { text: 'auf.', label: 'Particule', tone: 'tail' },
          ] },
          { label: 'Un conseil', cells: [
            'Du',
            { text: 'kannst', label: 'Modal', tone: 'verb' },
            'am Abend',
            { text: 'aufräumen.', label: 'Infinitif', tone: 'tail' },
          ] },
        ], note: 'Dans la première phrase, auf se sépare du verbe. Après kannst, l’infinitif aufräumen reste en un mot.' },
      ],
      links: [{ label: 'Les verbes à particule séparable', href: '/theorie/conjugaison/verbes-separables/' }, { label: 'Placer les deux verbes avec können', href: '/theorie/syntaxe/les-phrases-avec-verbe-de-modalite/' }],
    },
    exercise: {
      title: 'Drei Tipps für Aylin',
      instruction: 'Lis les réponses, puis complète les phrases sur le problème et les solutions.',
      context: [
        { label: 'Aylin · Frage', text: 'Mein Schreibtisch sieht chaotisch aus. Morgens suche ich oft meine Hefte. Wie kann ich schneller aufräumen?' },
        { label: 'Lino · Antwort', text: 'Ich räume jeden Abend nach dem Essen fünf Minuten auf. Am Morgen habe ich dann mehr Zeit.' },
        { label: 'Maja · Antwort', text: 'Beim Aufräumen höre ich Musik. Das macht mehr Spass.' },
        { label: 'Sam · Antwort', text: 'Ich habe ein System. Meine Hefte kommen immer ins Regal. Alle Stifte kommen in die Schublade. So finde ich sie schnell wieder.' },
      ],
      items: [
        { cue: 'Quel adjectif montre qu’Aylin trouve son bureau en désordre ?', sentence: 'Aylins Schreibtisch sieht ___ aus.', gaps: [
          { answer: 'chaotisch', hint: 'L’adjectif se trouve entre sieht et aus dans son message.', variants: ['unordentlich'] },
        ] },
        { cue: 'Quel problème rencontre-t-elle le matin ? Reprends le nom de ce qu’elle doit chercher.', sentence: 'Aylin sucht am Morgen oft ihre ___.', gaps: [
          { answer: 'Hefte', hint: 'Repère l’objet que Aylin nomme après suche.' },
        ] },
        { cue: 'Qui conseille de ranger à un moment régulier ?', sentence: 'Der Tipp mit der festen Zeit ist von ___.', gaps: [
          { answer: 'Lino', hint: 'Cherche la personne qui dit jeden Abend.' },
        ] },
        { cue: 'Quand Lino commence-t-il à ranger ? Écris le groupe qui veut dire « après le repas ».', sentence: 'Lino räumt jeden Abend ___ auf.', gaps: [
          { answer: 'nach dem Essen', hint: 'Reprends les mots du message juste après jeden Abend.', variants: ['nach dem Abendessen'] },
        ] },
        { cue: 'Combien de temps consacre-t-il au rangement chaque soir ? Écris le nombre.', sentence: 'Lino räumt ___ Minuten auf.', gaps: [
          { answer: 'fünf', hint: 'Cherche la durée avant Minuten.', variants: ['5'] },
        ] },
        { cue: 'Qu’est-ce qui rend le rangement plus agréable pour Maja ?', sentence: 'Maja hört beim Aufräumen ___.', gaps: [
          { answer: 'Musik', hint: 'Lis ce qu’elle écoute pendant qu’elle range.' },
        ] },
        { cue: 'Quel mot de la réponse indique que Maja trouve cela plus agréable ?', sentence: 'Mit Musik macht das Aufräumen mehr ___.', gaps: [
          { answer: 'Spass', hint: 'Dans sa deuxième phrase, mehr est suivi d’un mot qui signifie « plaisir ».' },
        ] },
        { cue: 'Chez Sam, quelles affaires ont une place dans le tiroir ?', sentence: 'In die Schublade kommen alle ___.', gaps: [
          { answer: 'Stifte', hint: 'Sam sépare ses cahiers et ses crayons. Relis le groupe sujet avant kommen.' },
        ] },
        { cue: 'Dans le système de Sam, où vont toujours les cahiers ?', sentence: 'Sams Hefte kommen immer ___.', gaps: [
          { answer: 'ins Regal', hint: 'Leur destination est l’étagère. Contracte in das si tu utilises un seul mot pour la préposition et l’article.', variants: ['in das Regal'] },
        ] },
        { cue: 'Lino décrit son habitude. Conjugue aufräumen et place sa particule.', sentence: 'Nach dem Essen ___ ich fünf Minuten ___.', gaps: [
          { answer: 'räume', hint: 'Le repère de temps est déjà au début. Conjugue räumen avec ich.' },
          { answer: 'auf', hint: 'Dans une phrase simple, auf quitte le verbe conjugué et se place à la fin.' },
        ] },
        { cue: 'Conseil directement adressé à Aylin. Utilise können et aufräumen.', sentence: 'Du ___ auch mit Musik ___.', gaps: [
          { answer: 'kannst', hint: 'Conjugue können avec du pour proposer une possibilité.' },
          { answer: 'aufräumen', hint: 'Avec können, l’action reste à l’infinitif, en un seul mot.' },
        ] },
        { cue: 'Après le rangement, on peut dire que la chambre est rangée. Utilise le mot de la même famille que aufräumen.', sentence: 'Das Zimmer ist jetzt ___.', gaps: [
          { answer: 'aufgeräumt', hint: 'Pour décrire le résultat, utilise le participe de aufräumen.' },
        ] },
      ],
    },
  },
  {
    id: 'wohin',
    menuLabel: 'Wo? Wohin?',
    titleDe: 'Wo ist es? Wohin kommt es?',
    titleFr: 'Distinguer la position et la destination',
    image: `${illustrations}/wohin.webp`,
    kursbuch: 'ex. 7 p. 73',
    arbeitsbuch: 'ex. 8–9 p. 73',
    objective: 'Tu choisis le verbe et le cas après une préposition mixte selon que l’objet est déjà en place ou qu’on le place quelque part.',
    rule: {
      title: 'Même objet, deux questions et deux articles',
      explanation: 'Avec les prépositions mixtes du chapitre, Wo? demande le lieu où se trouve l’objet. Le repère est alors au datif. Wohin? demande la destination quand on place l’objet. Le repère est alors à l’accusatif.',
      table: {
        caption: 'Observe le même repère dans les deux colonnes',
        columns: ['Repère', 'Wo? · datif', 'Wohin? · accusatif'],
        rows: [
          ['der Tisch', { text: 'auf dem Tisch', tone: 'dative' }, { text: 'auf den Tisch', tone: 'accusative' }],
          ['das Regal', { text: 'im Regal', tone: 'dative' }, { text: 'ins Regal', tone: 'accusative' }],
          ['die Wand', { text: 'an der Wand', tone: 'dative' }, { text: 'an die Wand', tone: 'accusative' }],
          ['die Stühle (Pl.)', { text: 'zwischen den Stühlen', tone: 'dative' }, { text: 'zwischen die Stühle', tone: 'accusative' }],
        ],
      },
      examples: [
        { label: 'Liegen et legen', rows: [
          { label: 'Wo? · Le cahier est déjà là', cells: [
            'Das Heft',
            { text: 'liegt', label: 'Position', tone: 'verb' },
            { text: 'neben dem Bett.', label: 'Datif', tone: 'dative' },
          ] },
          { label: 'Wohin? · Nora le place', cells: [
            'Nora',
            { text: 'legt', label: 'Action', tone: 'verb' },
            'das Heft',
            { text: 'neben das Bett.', label: 'Accusatif', tone: 'accusative' },
          ] },
        ], note: 'Im signifie in dem. Ins signifie in das.' },
        { label: 'Stehen, stellen et hängen', rows: [
          { label: 'Wo? · La chaise est là', cells: ['Der Stuhl steht', { text: 'vor dem Schreibtisch.', label: 'Datif', tone: 'dative' }] },
          { label: 'Wohin? · Je place la chaise', cells: [
            'Ich stelle den Stuhl',
            { text: 'vor den Schreibtisch.', label: 'Accusatif', tone: 'accusative' },
          ] },
          { label: 'Wo? · L’affiche est accrochée', cells: ['Das Poster hängt', { text: 'an der Wand.', label: 'Datif', tone: 'dative' }] },
          { label: 'Wohin? · J’accroche l’affiche', cells: [
            'Ich hänge das Poster',
            { text: 'an die Wand.', label: 'Accusatif', tone: 'accusative' },
          ] },
        ], note: 'Hängen s’emploie pour la position et pour l’action. C’est le sens de la phrase qui indique le cas.' },
      ],
      links: [
        { label: 'Les prépositions mixtes', href: '/theorie/grammaire/les-prepositions/' },
        { label: 'Choisir le datif ou l’accusatif', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
      ],
    },
    exercise: {
      title: 'Avant et après le rangement',
      instruction: 'Repère la position ou la destination. Complète le verbe ou le groupe de lieu.',
      items: [
        { cue: 'Le pull est déjà posé sur le lit. Écris le groupe de lieu entier.', sentence: 'Der Pullover liegt ___.', gaps: [
          { answer: 'auf dem Bett', hint: 'La question est Wo? Bett est neutre. Utilise auf et l’article au datif.' },
        ] },
        { cue: 'Aylin pose le pull à plat sur le lit. Complète le verbe et la destination.', sentence: 'Aylin ___ den Pullover ___.', gaps: [
          { answer: 'legt', hint: 'Quand on pose un objet à plat, utilise legen. Conjugue-le avec sie.' },
          { answer: 'auf das Bett', hint: 'Ici, le lit est la destination de l’objet. Das reste das à l’accusatif.', variants: ['aufs Bett'] },
        ] },
        { cue: 'La lampe est déjà posée à côté de l’armoire. Quel verbe indique sa position ?', sentence: 'Die Lampe ___ neben dem Schrank.', gaps: [
          { answer: 'steht', hint: 'Pour un objet posé debout, utilise stehen et conjugue-le avec sie.' },
        ] },
        { cue: 'Sam pose la lampe debout à côté de l’armoire. Complète le verbe et le groupe.', sentence: 'Sam ___ die Lampe ___.', gaps: [
          { answer: 'stellt', hint: 'Stellen indique qu’on place un objet debout.' },
          { answer: 'neben den Schrank', hint: 'La question est Wohin? Schrank est masculin. der devient den.' },
        ] },
        { cue: 'L’affiche est déjà attachée au mur. Complète seulement l’article.', sentence: 'Das Poster hängt an ___ Wand.', gaps: [
          { answer: 'der', hint: 'La question est Wo? Wand est féminin et prend der au datif.' },
        ] },
        { cue: 'Lina accroche l’affiche au mur. Complète seulement l’article.', sentence: 'Lina hängt das Poster an ___ Wand.', gaps: [
          { answer: 'die', hint: 'La phrase donne la destination. Le féminin garde die à l’accusatif.' },
        ] },
        { cue: 'Les livres sont déjà rangés dans l’étagère. Utilise la forme courte de in dem.', sentence: 'Die Bücher stehen ___ Regal.', gaps: [
          { answer: 'im', hint: 'Pour une position, in dem se contracte en im.' },
        ] },
        { cue: 'Les livres sont maintenant sur la table. Quel groupe de destination court indique où Kim les range ?', sentence: 'Kim stellt die Bücher ___ Regal.', gaps: [
          { answer: 'ins', hint: 'Ici, il faut répondre à Wohin? La forme courte de in das est ins.' },
        ] },
        { cue: 'Le sac est devant la porte. Il y était déjà. Complète le groupe de lieu.', sentence: 'Die Schultasche steht ___.', gaps: [
          { answer: 'vor der Tür', hint: 'Devant se dit vor. Utilise le datif féminin pour la position.' },
        ] },
        { cue: 'Les chaises sont déjà côte à côte et la caisse est entre elles. Écris le groupe entier.', sentence: 'Die Kiste steht ___.', gaps: [
          { answer: 'zwischen den Stühlen', hint: 'Wo? demande le datif, avec den et -n au pluriel.', variants: ['zwischen den beiden Stühlen', 'zwischen zwei Stühlen'] },
        ] },
        { cue: 'Noah déplace la caisse pour la mettre entre les chaises. Écris la destination.', sentence: 'Noah stellt die Kiste ___.', gaps: [
          { answer: 'zwischen die Stühle', hint: 'Wohin? demande l’accusatif. Au pluriel, écris die Stühle.', variants: ['zwischen die beiden Stühle'] },
        ] },
        { cue: 'La lampe est suspendue au-dessus de la table. Complète la préposition et l’article.', sentence: 'Die Lampe hängt ___ Tisch.', gaps: [
          { answer: 'über dem', hint: 'La lampe est déjà à sa place. Utilise « au-dessus de » et l’article masculin au datif.' },
        ] },
      ],
    },
  },
  {
    id: 'roboter',
    menuLabel: 'Robot',
    titleDe: 'Robo, räum bitte auf!',
    titleFr: 'Donner un ordre puis vérifier le résultat',
    image: `${illustrations}/roboter.webp`,
    kursbuch: 'ex. 8 p. 73',
    arbeitsbuch: 'ex. 9–10 p. 73 et ex. 5 p. 76 (bilan)',
    objective: 'Tu donnes au robot une consigne de rangement et tu décris la nouvelle position de l’objet.',
    rule: {
      title: 'Passer de l’ordre au résultat',
      explanation: 'Dans l’ordre, commence par Stell, Leg ou Häng et indique la destination. Une fois le rangement terminé, l’objet devient le sujet de la phrase. Indique sa position avec steht, liegt ou hängt.',
      examples: [
        { label: 'Poser à plat', rows: [
          { label: 'L’ordre · Wohin?', cells: [
            { text: 'Leg', label: 'Impératif', tone: 'verb' },
            'das Heft',
            { text: 'auf das Bett.', label: 'Accusatif', tone: 'accusative' },
          ] },
          { label: 'Le résultat · Wo?', cells: [
            'Das Heft',
            { text: 'liegt', label: 'Verbe de position', tone: 'verb' },
            { text: 'auf dem Bett.', label: 'Datif', tone: 'dative' },
          ] },
        ] },
        { label: 'Mettre debout', rows: [
          { label: 'L’ordre · Wohin?', cells: [
            { text: 'Stell', label: 'Impératif', tone: 'verb' },
            'die Lampe',
            { text: 'neben das Sofa.', label: 'Accusatif', tone: 'accusative' },
          ] },
          { label: 'Le résultat · Wo?', cells: [
            'Die Lampe',
            { text: 'steht', label: 'Verbe de position', tone: 'verb' },
            { text: 'neben dem Sofa.', label: 'Datif', tone: 'dative' },
          ] },
        ] },
        { label: 'Accrocher', rows: [
          { label: 'L’ordre · Wohin?', cells: [
            { text: 'Häng', label: 'Impératif', tone: 'verb' },
            'die Jacke',
            { text: 'an die Garderobe.', label: 'Accusatif', tone: 'accusative' },
          ] },
          { label: 'Le résultat · Wo?', cells: [
            'Die Jacke',
            { text: 'hängt', label: 'Verbe de position', tone: 'verb' },
            { text: 'an der Garderobe.', label: 'Datif', tone: 'dative' },
          ] },
        ] },
      ],
      links: [
        { label: 'Former l’impératif', href: '/theorie/conjugaison/imperatif/' },
        { label: 'Les prépositions mixtes', href: '/theorie/grammaire/les-prepositions/' },
      ],
    },
    exercise: {
      title: 'Robos Aufgabenliste',
      instruction: 'Lis la liste. Complète les ordres au robot et les phrases qui vérifient le résultat.',
      context: [
        { label: 'Das Deutschheft', text: 'Auf dem Schreibtisch ist noch Platz. Das Deutschheft soll dort flach liegen.' },
        { label: 'Die Bücher', text: 'Es gibt ein Regal neben der Tür. Dort sollen die Bücher stehen.' },
        { label: 'Das Fussballposter', text: 'Die Wand neben der Tür ist leer. Dort soll das Fussballposter hängen.' },
        { label: 'Der kleine Sessel', text: 'Vor dem Fenster ist genug Platz für den kleinen Sessel.' },
        { label: 'Die Schultasche', text: 'Neben dem Bett ist noch Platz auf dem Boden. Da soll die Schultasche stehen.' },
        { label: 'Die Pullover', text: 'Im Schrank ist das obere Fach frei. Da ist Platz für alle Pullover.' },
      ],
      items: [
        { cue: 'Donne l’ordre de poser le cahier à plat sur le bureau.', sentence: '___ das Deutschheft bitte ___!', gaps: [
          { answer: 'Leg', hint: 'Utilise l’impératif de legen pour une personne.', variants: ['Lege'] },
          { answer: 'auf den Schreibtisch', hint: 'La destination est la surface du bureau. Der Schreibtisch devient den Schreibtisch.' },
        ] },
        { cue: 'Le cahier est rangé. Dis où il se trouve.', sentence: 'Das Deutschheft ___ jetzt ___.', gaps: [
          { answer: 'liegt', hint: 'Pour dire qu’il est posé à plat, conjugue liegen avec es.' },
          { answer: 'auf dem Schreibtisch', hint: 'Après Wo?, le repère est au datif masculin.' },
        ] },
        { cue: 'Demande au robot de ranger les livres debout dans l’étagère. Écris l’ordre et le groupe avec in.', sentence: '___ die Bücher bitte ___!', gaps: [
          { answer: 'Stell', hint: 'Pour poser quelque chose debout, prends l’impératif de stellen.', variants: ['Stelle'] },
          { answer: 'ins Regal', hint: 'In das peut se contracter. Le groupe répond à Wohin?', variants: ['in das Regal'] },
        ] },
        { cue: 'Les livres sont rangés. Écris le verbe de position et la forme courte du lieu.', sentence: 'Die Bücher ___ jetzt ___ Regal.', gaps: [
          { answer: 'stehen', hint: 'Les livres sont debout. Die Bücher est au pluriel.' },
          { answer: 'im', hint: 'Le groupe de position est in dem Regal. Contracte in dem.' },
        ] },
        { cue: 'Demande au robot d’accrocher l’affiche au mur.', sentence: '___ das Fussballposter bitte ___!', gaps: [
          { answer: 'Häng', hint: 'Former l’impératif de hängen donne Häng ou Hänge.', variants: ['Hänge'] },
          { answer: 'an die Wand', hint: 'Le mur est la destination de l’affiche et Wand est féminin.' },
        ] },
        { cue: 'L’affiche est en place. Conjugue le verbe et complète l’article.', sentence: 'Das Fussballposter ___ jetzt an ___ Wand.', gaps: [
          { answer: 'hängt', hint: 'L’objet est suspendu. Conjugue hängen avec es.' },
          { answer: 'der', hint: 'Le mur répond à Wo? Utilise le datif féminin.' },
        ] },
        { cue: 'Termine l’ordre du robot avec la destination du fauteuil.', sentence: 'Stell den kleinen Sessel ___.', gaps: [
          { answer: 'vor das Fenster', hint: 'La liste indique devant la fenêtre. Fenster est neutre et le groupe répond à Wohin?' },
        ] },
        { cue: 'Le fauteuil est devant la fenêtre. Écris le groupe de position entier.', sentence: 'Der kleine Sessel steht jetzt ___.', gaps: [
          { answer: 'vor dem Fenster', hint: 'Écris « devant » et le groupe au datif neutre.' },
        ] },
        { cue: 'Le sac doit être posé à côté du lit. Termine l’ordre.', sentence: 'Stell die Schultasche bitte ___.', gaps: [
          { answer: 'neben das Bett', hint: 'Bett est neutre. Le groupe indique la destination.' },
        ] },
        { cue: 'Le sac est rangé. Écris le verbe de position et le groupe au datif.', sentence: 'Die Schultasche ___ jetzt ___.', gaps: [
          { answer: 'steht', hint: 'Le sac est posé debout, comme le précise la liste.' },
          { answer: 'neben dem Bett', hint: 'Le groupe répond à Wo? Le neutre prend dem.' },
        ] },
        { cue: 'Complète l’ordre de déposer les pulls dans l’armoire.', sentence: '___ die Pullover bitte ___!', gaps: [
          { answer: 'Leg', hint: 'Utilise legen à l’impératif. Les pulls doivent être posés à plat.', variants: ['Lege'] },
          { answer: 'in den Schrank', hint: 'L’armoire est la destination. Après in, l’article masculin devient den.' },
        ] },
        { cue: 'Le robot a rangé les pulls. Écris la position avec la forme courte.', sentence: 'Die Pullover liegen jetzt ___.', gaps: [
          { answer: 'im Schrank', hint: 'Réponds à Wo? en contractant in dem Schrank.' },
        ] },
      ],
    },
  },
  {
    id: 'wohnen',
    menuLabel: 'Logements',
    titleDe: 'Hier wohnen wir',
    titleFr: 'Décrire son logement et son quartier',
    image: `${illustrations}/wohnen.webp`,
    kursbuch: 'ex. 9–10 p. 74',
    arbeitsbuch: 'ex. 11 p. 74–75 et ex. 1 p. 76 (bilan)',
    objective: 'Tu repères le type de logement, ses avantages et ses inconvénients, puis tu reformules les informations utiles.',
    rule: {
      title: 'Organiser une description en trois repères',
      explanation: 'Dans un portrait, relève d’abord le lieu et le type de logement. Note ensuite un avantage et une difficulté. Leider signifie « malheureusement » et introduit souvent ce qui plaît moins.',
      table: {
        caption: 'Nommer son type de logement',
        columns: ['Logement', 'Dire où j’habite'],
        rows: [
          ['das Hochhaus', 'in einem Hochhaus'],
          ['der Altbau', 'in einem Altbau'],
          ['das Reihenhaus', 'in einem Reihenhaus'],
          ['der Bauernhof', 'auf einem Bauernhof'],
          ['die Wohnung', 'in einer Wohnung'],
        ],
      },
      examples: [
        { rows: [
          { label: 'Où ?', cells: ['Wir wohnen in einer Wohnung im Stadtzentrum.'] },
          { label: 'Point positif', cells: ['Ich kann zu Fuss zur Schule gehen.'] },
          { label: 'Point négatif', cells: [{ text: 'Leider', label: 'Malheureusement' }, 'haben wir keinen Balkon.'] },
        ], note: 'Distingue l’endroit général, comme in der Stadt ou auf dem Land, du bâtiment, comme in einem Reihenhaus.' },
      ],
      links: [
        { label: 'Les prépositions mixtes', href: '/theorie/grammaire/les-prepositions/' },
        { label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Wo machen wir die Plakate?',
      instruction: 'La classe prépare des affiches. Lis les quatre propositions. Complète les phrases pour comparer les lieux et choisir où travailler.',
      context: [
        { label: 'Nora', text: 'Wir wohnen auf einem Bauernhof. In der Küche steht ein grosser Tisch. Da haben wir alle Platz. Leider muss ich nach der Schule bis fünf Uhr im Stall helfen.' },
        { label: 'Jan', text: 'Ich wohne in einem Hochhaus in Biel. Auf dem Balkon sehe ich den See. Wir können den See malen! Leider ist mein Schreibtisch zu klein für die Plakate.' },
        { label: 'Eva', text: 'Hinter unserem Reihenhaus ist ein Garten. Da stehen zwei Tische. Leider regnet es heute. Im Haus haben wir keinen Platz.' },
        { label: 'Milan', text: 'Wir wohnen in einem Altbau. Im Keller haben wir einen grossen Tisch und vier Stühle. Leider ist es dort sehr chaotisch. Wir müssen zuerst aufräumen.' },
      ],
      items: [
        { cue: 'Où habite Nora ? Écris la préposition, l’article et le type de logement.', sentence: 'Nora wohnt ___.', gaps: [
          { answer: 'auf einem Bauernhof', hint: 'Pour une ferme, le groupe de lieu commence par auf. Choisis le datif.' },
        ] },
        { cue: 'Dans quelle pièce le groupe peut-il travailler chez Nora ? Complète avec l’article et le nom.', sentence: 'Der grosse Tisch steht in ___.', gaps: [
          { answer: 'der Küche', hint: 'Repère la pièce où on prépare les repas. Le nom est féminin et répond à Wo ?' },
        ] },
        { cue: 'Pourquoi Nora n’est-elle pas libre dès la sortie de l’école ? Commence sa phrase par « malheureusement », puis ajoute le modal et le sujet.', sentence: '___ bis fünf Uhr im Stall helfen.', gaps: [
          { answer: 'Leider muss ich', hint: 'Après le premier mot, place la forme de müssen qui va avec la personne qui parle.' },
        ] },
        { cue: 'Quel est le type de bâtiment de Jan ? Écris l’article et le nom.', sentence: 'Jan wohnt in ___ in Biel.', gaps: [
          { answer: 'einem Hochhaus', hint: 'Jan habite dans une tour. Le nom est neutre. Après in, réponds à Wo ?' },
        ] },
        { cue: 'Que propose Jan de dessiner ? Reprends le nom avec son article défini.', sentence: 'Die Gruppe kann ___ malen.', gaps: [
          { answer: 'den See', hint: 'Jan le voit depuis son balcon. Le nom est masculin et complément direct de malen.' },
        ] },
        { cue: 'Quel meuble pose problème chez Jan ? Donne son nom précis.', sentence: 'Leider ist sein ___ zu klein.', gaps: [
          { answer: 'Schreibtisch', hint: 'Cherche dans la dernière phrase le meuble sur lequel Jan peut écrire.' },
        ] },
        { cue: 'Dans quel type de maison Eva habite-t-elle ? Écris le groupe de lieu en trois mots.', sentence: 'Eva wohnt ___.', gaps: [
          { answer: 'in einem Reihenhaus', hint: 'Reprends le nom neutre de la maison mitoyenne et ajoute in avec le datif.' },
        ] },
        { cue: 'Où se trouvent les deux tables chez Eva ? Utilise une forme contractée et le nom du lieu.', sentence: 'Die beiden Tische stehen ___.', gaps: [
          { answer: 'im Garten', hint: 'Cherche le lieu en plein air. Contracte in et l’article masculin au datif.' },
        ] },
        { cue: 'Pourquoi le groupe ne peut-il pas travailler dehors ? Reprends le verbe du message d’Eva.', sentence: 'Heute ___ es leider.', gaps: [
          { answer: 'regnet', hint: 'Le verbe décrit la pluie. Avec es, pense à la terminaison de regnen.' },
        ] },
        { cue: 'Dans quel genre d’immeuble habite Milan ? Complète le groupe après in.', sentence: 'Milans Familie wohnt in ___.', gaps: [
          { answer: 'einem Altbau', hint: 'Cherche le mot masculin pour un immeuble ancien. Mets l’article indéfini au datif.' },
        ] },
        { cue: 'Dans quelle pièce Milan propose-t-il de travailler ? Donne le lieu avec la forme contractée de in.', sentence: '___ stehen ein grosser Tisch und vier Stühle.', gaps: [
          { answer: 'Im Keller', hint: 'La pièce est sous la maison. Contracte in et l’article masculin au datif.' },
        ] },
        { cue: 'Il est 16 h et il pleut. Qui a de la place à l’intérieur et peut accueillir le groupe maintenant ? Donne le prénom, puis dis ce qu’il faut faire avant de commencer.', sentence: 'Wir treffen uns bei ___. Wir müssen zuerst ___.', gaps: [
          { answer: 'Milan', hint: 'Écarte la ferme avant 17 h, le petit bureau et le jardin sous la pluie.' },
          { answer: 'aufräumen', hint: 'La pièce est en désordre. Après müssen, garde la particule attachée à l’infinitif.' },
        ] },
      ],
    },
  },
  {
    id: 'fenster',
    menuLabel: 'À la fenêtre',
    titleDe: 'Blick aus dem Fenster',
    titleFr: 'Décrire ce qu’on voit ou ce qui manque',
    image: `${illustrations}/fenster.webp`,
    kursbuch: 'ex. 11 p. 75',
    arbeitsbuch: 'ex. 12 p. 75',
    objective: 'Tu relies chaque texte à une vue grâce à un détail et tu nommes ce que tu vois avec l’accusatif.',
    rule: {
      title: 'Chercher le détail qui distingue la vue',
      explanation: 'Repère un détail présent dans une seule image, comme un commerce ou des animaux. Pour dire ce que tu vois, utilise Ich sehe … avec l’accusatif. Au masculin, ein devient einen et kein devient keinen.',
      table: {
        caption: 'Exemples avec Ich sehe …',
        columns: ['Nom', 'Ce que je vois', 'Ce que je ne vois pas'],
        rows: [
          ['der Hund', { text: 'einen Hund', tone: 'accusative' }, { text: 'keinen Hund', tone: 'accusative' }],
          ['die Blume', { text: 'eine Blume', tone: 'accusative' }, { text: 'keine Blume', tone: 'accusative' }],
          ['das Haus', { text: 'ein Haus', tone: 'accusative' }, { text: 'kein Haus', tone: 'accusative' }],
          ['die Bäume (Pl.)', { text: 'Bäume', tone: 'accusative' }, { text: 'keine Bäume', tone: 'accusative' }],
        ],
      },
      examples: [
        { rows: [
          { label: 'Le détail du texte', cells: ['Vor dem Fenster stehen zwei Pferde.'] },
          { label: 'Ce que je cherche', cells: ['Ich sehe', { text: 'zwei Pferde.', label: 'Ce que je vois', tone: 'accusative' }] },
          { label: 'Ce que j’en déduis', cells: ['Das passt zum Bauernhof.'] },
        ] },
      ],
      links: [{ label: 'Choisir le datif ou l’accusatif', href: '/theorie/grammaire/les-cas-theorie-de-base/' }],
    },
    exercise: {
      title: 'Zwei Fenster, zwei Ansichten',
      instruction: 'Relie chaque texte à sa vue. Complète ce qu’on y voit ou ce qu’on n’y voit pas.',
      supportImage: {
        src: `${illustrations}/fenster-planche.webp`,
        alt: 'Vue A à gauche. Dans une rue, un vélo rouge est devant une boulangerie reconnaissable à son enseigne en forme de bretzel. Il y a un lampadaire noir et des maisons. Vue B à droite. Un arbre se dresse à côté d’une grange en bois. Deux vaches sont dans le pré derrière une clôture. Aucun vélo dans la vue B.',
        caption: 'Vue A à gauche. Vue B à droite.',
        width: 960,
        height: 640,
      },
      context: [
        { label: 'Elif', text: 'Am Morgen sehe ich rote Blumen und Berge. Vor einem Geschäft steht ein rotes Velo. Dort riecht es nach frischem Brot.' },
        { label: 'Yan', text: 'Bei mir blühen auch Blumen am Fenster. Draussen sehe ich einen Stall und zwei Kühe. Die Kühe stehen auf der Wiese.' },
      ],
      items: [
        { cue: 'Quelle vue correspond au texte d’Elif ? Donne la lettre et le moyen de transport visible.', sentence: 'Elifs Text passt zu Bild ___. Vor dem Geschäft steht ein rotes ___.', gaps: [
          { answer: 'A', hint: 'Cherche la vue où l’on peut reconnaître le commerce devant le vélo rouge.' },
          { answer: 'Velo', hint: 'Cherche dans le texte d’Elif son moyen de transport à deux roues.', variants: ['Fahrrad', 'Rad'] },
        ] },
        { cue: 'Quelle vue correspond au texte de Yan ? Associe la lettre et les animaux visibles.', sentence: 'Yans Text passt zu Bild ___. Auf der Wiese stehen zwei ___.', gaps: [
          { answer: 'B', hint: 'Yan parle d’un bâtiment de ferme et d’animaux dans un pré.' },
          { answer: 'Kühe', hint: 'Les deux animaux du pré sont des vaches.' },
        ] },
        { cue: 'Dans la vue A, un commerce vend du pain. Écris « une boulangerie » après Ich sehe.', sentence: 'Ich sehe ___.', gaps: [
          { answer: 'eine Bäckerei', hint: 'Le nom de ce commerce est féminin. Son article indéfini ne change pas à l’accusatif.' },
        ] },
        { cue: 'Le vélo rouge est devant la boulangerie. Complète son article indéfini après sehen.', sentence: 'Vor der Bäckerei sehe ich ___ rotes Velo.', gaps: [
          { answer: 'ein', hint: 'Velo est neutre. Son article indéfini reste ein à l’accusatif.' },
        ] },
        { cue: 'Nomme le bâtiment de la ferme dans la vue B avec son article indéfini. Reprends le nom de Yan.', sentence: 'Auf Bild B sehe ich ___.', gaps: [
          { answer: 'einen Stall', hint: 'Stall est masculin. Après sehen, mets einen devant le nom.' },
        ] },
        { cue: 'Dans la vue B, nomme l’arbre avec son article indéfini.', sentence: 'Neben dem Stall sehe ich ___.', gaps: [
          { answer: 'einen Baum', hint: 'Le mot Baum est masculin. Après sehen, ein devient einen.' },
        ] },
        { cue: 'D’après la vue B, dis que tu ne vois pas de vélo devant le bâtiment. Écris le groupe avec kein.', sentence: 'Vor dem Stall sehe ich ___.', gaps: [
          { answer: 'kein Velo', hint: 'À l’accusatif, le neutre das Velo s’emploie avec kein.', variants: ['kein Fahrrad', 'kein Rad'] },
        ] },
        { cue: 'D’après la vue A, dis que tu ne vois pas de vaches. Écris le groupe au pluriel.', sentence: 'Auf Bild A sehe ich ___.', gaps: [
          { answer: 'keine Kühe', hint: 'Pour nier un pluriel après sehen, utilise keine.' },
        ] },
        { cue: 'Nomme le lampadaire noir de la vue A avec le mot du chapitre pour « lampe » et son article indéfini.', sentence: 'Auf der Strasse sehe ich auch ___.', gaps: [
          { answer: 'eine Lampe', hint: 'Lampe est féminin. Après sehen, l’article reste eine.', variants: ['eine Strassenlampe', 'eine Strassenlaterne', 'eine Laterne'] },
        ] },
        { cue: 'Les deux fenêtres ont des fleurs. Complète avec le pluriel de Blume, sans article.', sentence: 'Auf beiden Bildern sehe ich ___ am Fenster.', gaps: [
          { answer: 'Blumen', hint: 'Les pots rouges des deux vues portent plusieurs fleurs.' },
        ] },
        { cue: 'Décris le type d’endroit qui correspond à la vue de Yan. Utilise les mots du chapitre pour dire « à la campagne ».', sentence: 'Yan wohnt wahrscheinlich ___.', gaps: [
          { answer: 'auf dem Land', hint: 'Le pré et les vaches indiquent une habitation à la campagne.' },
        ] },
        { cue: 'Il y a deux vaches dans la vue de Yan. Reprends les animaux avec le verbe sehen au parfait.', sentence: 'Ich habe auf Bild B zwei Kühe ___.', gaps: [
          { answer: 'gesehen', hint: 'Rappelle-toi le chapitre 7. Le participe de sehen se place à la fin.' },
        ] },
      ],
    },
  },
];
