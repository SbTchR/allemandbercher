import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/11h-k7';

export const chapterElevenSevenPractice: ChapterPart[] = [
  {
    id: 'fotos',
    menuLabel: 'Images',
    titleDe: 'Was hat sich verändert?',
    titleFr: 'Comparer deux époques en images',
    image: `${illustrations}/fotos.webp`,
    kursbuch: 'ex. 1 p. 61',
    arbeitsbuch: 'ex. 1 p. 61',
    objective: 'Tu repères des détails sur deux images et tu décris ce qui a changé en utilisant früher et heute.',
    rule: {
      title: 'Comment dire ce qui a changé ?',
      explanation: 'Commence par ce que tu vois. Pour décrire ensuite le même objet à deux époques, garde le sujet et change le temps du verbe. Si tu commences par früher ou heute, place le verbe conjugué avant le sujet.',
      examples: [
        {
          label: 'Décrire un détail',
          rows: [
            { label: 'Autrefois', cells: [{ text: 'Früher', label: 'autrefois', tone: 'time' }, { text: 'hatte', label: 'prétérit', tone: 'verb' }, 'das Radio eine Antenne.'] },
            { label: 'Aujourd’hui', cells: [{ text: 'Heute', label: 'aujourd’hui', tone: 'time' }, { text: 'hat', label: 'présent', tone: 'verb' }, 'das Radio einen Bildschirm.'] },
          ],
          note: 'Pour plusieurs objets, passe à hatten et haben.',
        },
        {
          label: 'Dire « il y avait »',
          rows: [
            { label: 'Avant', cells: [{ text: 'Früher', label: 'autrefois', tone: 'time' }, { text: 'gab', label: 'prétérit', tone: 'verb' }, 'es nur wenige Programme.'] },
            { label: 'Maintenant', cells: [{ text: 'Heute', label: 'aujourd’hui', tone: 'time' }, { text: 'gibt', label: 'présent', tone: 'verb' }, 'es viele Programme.'] },
          ],
          note: 'Avec es gibt et es gab, le verbe reste au singulier, même devant plusieurs objets.',
        },
      ],
      links: [
        { label: 'Le prétérit', href: '/theorie/conjugaison/preterit/' },
        { label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Des appareils de deux générations',
      instruction: 'Compare les deux images de chaque ligne et complète les légendes.',
      supportImage: {
        src: `${illustrations}/fotos-planche.webp`,
        alt: 'En haut, un ancien téléphone portable à touches et antenne à gauche et un smartphone à écran tactile à droite. En bas, un téléviseur épais à gauche et un téléviseur à écran plat avec télécommande à droite.',
        caption: 'À gauche, les anciens modèles. À droite, les appareils plus récents.',
        width: 960,
        height: 640,
      },
      items: [
        { cue: 'En haut à gauche. Nomme l’appareil portable avec l’article indéfini. Utilise le mot du chapitre.', sentence: 'Auf dem ersten Bild sieht man ___.', gaps: [
          { answer: 'ein Handy', hint: 'Le mot du chapitre commence par H. Le nom est neutre.', variants: ['ein Mobiltelefon', 'ein Natel', 'ein altes Handy', 'ein altes Mobiltelefon', 'ein altes Natel'] },
        ] },
        { cue: 'En haut à gauche. Qu’est-ce qui dépasse du téléphone et sert à capter le signal ?', sentence: 'Oben am Handy sieht man eine ___.', gaps: [
          { answer: 'Antenne', hint: 'Ce nom ressemble beaucoup au mot français.' },
        ] },
        { cue: 'Comment appelle-t-on les touches sur lesquelles on appuyait ? Donne le pluriel.', sentence: 'Das alte Handy hat viele ___.', gaps: [
          { answer: 'Tasten', hint: 'Le mot du chapitre pour « touche » est féminin et prend -n au pluriel.', variants: ['Knöpfe'] },
        ] },
        { cue: 'En haut à droite. Nomme le téléphone moderne avec le mot anglais qui commence par Smart-.', sentence: 'Rechts sieht man ein ___.', gaps: [
          { answer: 'Smartphone', hint: 'Le mot se termine comme le mot anglais qui signifie « téléphone ».' },
        ] },
        { cue: 'Utilise haben pour comparer les deux modèles de téléphone.', sentence: 'Früher ___ das Handy viele Tasten. Heute ___ es einen grossen Bildschirm.', gaps: [
          { answer: 'hatte', hint: 'Au singulier, passe de hat à la forme du passé.' },
          { answer: 'hat', hint: 'Es remplace le téléphone. Il est au singulier.' },
        ] },
        { cue: 'En bas à gauche. Nomme l’appareil qui diffuse les émissions.', sentence: 'Links steht ein alter ___.', gaps: [
          { answer: 'Fernseher', hint: 'Pense au verbe fernsehen. Le nom de l’appareil finit par -er.', variants: ['Fernsehapparat', 'Röhrenfernseher'] },
        ] },
        { cue: 'En bas à droite. Utilise le mot composé qui signifie « télécommande ».', sentence: 'Vor dem Fernseher liegt eine ___.', gaps: [
          { answer: 'Fernbedienung', hint: 'Le premier élément du nom signifie « à distance ». Le second vient de bedienen.' },
        ] },
        { cue: 'Compare l’épaisseur des deux téléviseurs avec sein.', sentence: 'Früher ___ der Fernseher dick. Heute ___ er flach.', gaps: [
          { answer: 'war', hint: 'Il s’agit d’un seul appareil dans le passé.' },
          { answer: 'ist', hint: 'Le pronom er reprend der Fernseher au présent.' },
        ] },
        { cue: 'Cette fois, parle de plusieurs appareils. Utilise haben.', sentence: 'Früher ___ viele Handys Tasten. Heute ___ viele Handys einen Touchscreen.', gaps: [
          { answer: 'hatten', hint: 'Le sujet vient après le verbe. Handys est un pluriel.' },
          { answer: 'haben', hint: 'Conjugue haben au présent avec plusieurs appareils.' },
        ] },
        { cue: 'Chez nous, il y avait trois chaînes. Complète sans changer l’ordre.', sentence: 'Früher ___ bei uns drei Programme.', gaps: [
          { answer: 'gab es', hint: 'Avec früher en tête, inverse les deux mots de es gab.' },
        ] },
        { cue: 'Aujourd’hui, il y en a beaucoup plus. Reprends la même expression au présent.', sentence: 'Heute ___ bei uns viel mehr Programme.', gaps: [
          { answer: 'gibt es', hint: 'L’expression allemande pour « il y a » se place après heute.' },
        ] },
        { cue: 'Mein erstes Handy hatte eine Antenne. Commence par Früher et conserve le sujet entier.', sentence: 'Früher ___ eine Antenne.', gaps: [
          { answer: 'hatte mein erstes Handy', hint: 'Place le verbe conjugué juste après le mot qui indique l’époque.' },
        ] },
      ],
    },
  },
  {
    id: 'frueher',
    menuLabel: 'Avant et maintenant',
    titleDe: 'Was hat sich verändert?',
    titleFr: 'Comparer ses souvenirs avec sa vie actuelle',
    image: `${illustrations}/frueher.webp`,
    kursbuch: 'ex. 2–3 p. 62',
    arbeitsbuch: 'ex. 2 p. 61 et ex. 3–4 p. 62',
    objective: 'Tu utilises les formes courantes du prétérit pour raconter ce qui a changé dans tes goûts, tes rêves ou tes habitudes.',
    rule: {
      title: 'Comment passer de « je trouve » à « je trouvais » ?',
      explanation: 'Pour comparer deux époques, tu peux mettre le premier verbe au prétérit et le second au présent. Quand tu commences par früher ou heute, place le verbe conjugué juste après, puis le sujet.',
      examples: [
        {
          label: 'Mes goûts',
          rows: [
            { label: 'Autrefois', cells: [{ text: 'Früher', label: 'avant', tone: 'time' }, { text: 'fand', label: 'prétérit', tone: 'verb' }, { text: 'ich', label: 'sujet', tone: 'nominative' }, 'Krimis langweilig.'] },
            { label: 'Aujourd’hui', cells: [{ text: 'Heute', label: 'maintenant', tone: 'time' }, { text: 'finde', label: 'présent', tone: 'verb' }, { text: 'ich', label: 'sujet', tone: 'nominative' }, 'Krimis spannend.'] },
          ],
          note: 'Certaines formes se mémorisent par paires. Pour ich, apprends finde → fand, denke → dachte et weiss → wusste.',
        },
        {
          label: 'Mon quotidien',
          rows: [
            { label: 'Il y avait', cells: ['Früher', { text: 'gab', label: 'prétérit', tone: 'verb' }, 'es hier ein Kino.'] },
            { label: 'Il y a', cells: ['Heute', { text: 'gibt', label: 'présent', tone: 'verb' }, 'es hier zwei Kinos.'] },
          ],
          note: 'Dans es gibt, le verbe reste au singulier, même avec deux cinémas. Retiens aussi ich bin → ich war, habe → hatte, komme → kam et nehme → nahm.',
        },
        {
          label: 'Ce que je pouvais faire',
          rows: [
            { label: 'Avant', cells: ['Früher', { text: 'konnte', label: 'prétérit', tone: 'verb' }, 'ich nicht allein ins Kino', { text: 'gehen.', label: 'infinitif', tone: 'tail' }] },
            { label: 'Maintenant', cells: ['Heute', { text: 'kann', label: 'présent', tone: 'verb' }, 'ich allein ins Kino', { text: 'gehen.', label: 'infinitif', tone: 'tail' }] },
          ],
          note: 'Avec un verbe de modalité, seul le verbe conjugué change de temps. Au prétérit, écris ich konnte, durfte, musste, wollte. Avec du, ajoute -st, comme dans du wolltest.',
        },
      ],
      links: [
        { label: 'Le prétérit', href: '/theorie/conjugaison/preterit/' },
        { label: 'Les verbes de modalité', href: '/theorie/conjugaison/verbes-de-modalite/' },
        { label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Les goûts changent, les habitudes aussi',
      instruction: 'Utilise le verbe indiqué au prétérit pour le passé et au présent pour aujourd’hui. Ajoute le sujet quand la consigne le demande.',
      items: [
        { cue: 'Une série que j’aimais. Emploie finden aux deux temps.', sentence: 'Früher ___ ich die Serie lustig. Heute ___ ich sie langweilig.', gaps: [
          { answer: 'fand', hint: 'Avec ich au prétérit, le i de finden devient a.' },
          { answer: 'finde', hint: 'Après heute, conjugue finden au présent avec ich.' },
        ] },
        { cue: 'Ma peur du noir. Utilise haben.', sentence: 'Früher ___ ich Angst im Dunkeln. Heute schlafe ich ohne Licht.', gaps: [
          { answer: 'hatte', hint: 'Il s’agit d’une peur passée. Le prétérit de haben avec ich comporte deux t.' },
        ] },
        { cue: 'Mon rêve de devenir célèbre. Utilise denken.', sentence: 'Früher ___ ich, dass alle Stars glücklich sind. Heute bin ich mir nicht mehr sicher.', gaps: [
          { answer: 'dachte', hint: 'La forme de denken au prétérit se termine par -chte.' },
        ] },
        { cue: 'Mes projets. Utilise wissen aux deux temps.', sentence: 'Früher ___ ich nicht, was ich werden will. Heute ___ ich es genau.', gaps: [
          { answer: 'wusste', hint: 'Le prétérit de wissen commence par wu-.' },
          { answer: 'weiss', hint: 'Au présent avec ich, pense au changement de voyelle i → ei.' },
        ] },
        { cue: 'Les programmes de télévision. Emploie es gibt avec le verbe avant es dans chaque trou.', sentence: 'Früher ___ bei uns nur einen Kinderkanal. Heute ___ fünf.', gaps: [
          { answer: 'gab es', hint: 'Früher est en première position. Commence par le prétérit de geben, puis ajoute le pronom.' },
          { answer: 'gibt es', hint: 'Le sujet es reste au singulier et suit le verbe au présent.' },
        ] },
        { cue: 'Mes trajets scolaires. Utilise nehmen.', sentence: 'Früher ___ ich den Bus zur Schule. Heute fahre ich mit dem Rad.', gaps: [
          { answer: 'nahm', hint: 'Au prétérit, la voyelle de nehmen devient a. Garde le h.' },
        ] },
        { cue: 'Nos jeux après l’école. Utilise kommen.', sentence: 'Früher ___ meine Freunde oft zu mir. Heute treffen wir uns im Park.', gaps: [
          { answer: 'kamen', hint: 'Le sujet meine Freunde est au pluriel. Ajoute -en à la forme du singulier au prétérit.' },
        ] },
        { cue: 'Nos habits. Utilise sein aux deux temps.', sentence: 'Früher ___ wir immer gleich angezogen. Heute ___ wir ganz verschieden gekleidet.', gaps: [
          { answer: 'waren', hint: 'Avec wir au prétérit, pars de war et ajoute la terminaison du pluriel.' },
          { answer: 'sind', hint: 'Tu parles de votre style actuel. Conjugue sein au présent avec wir.' },
        ] },
        { cue: 'Mon premier téléphone. Emploie können.', sentence: 'Früher ___ ich mit meinem Handy nur telefonieren. Heute mache ich damit auch Filme.', gaps: [
          { answer: 'konnte', hint: 'Le prétérit de können perd le tréma. L’infinitif telefonieren reste à la fin.' },
        ] },
        { cue: 'Une permission qui a changé. Utilise dürfen avec wir.', sentence: 'Früher ___ wir abends nicht ausgehen. Heute dürfen wir bis zehn draussen bleiben.', gaps: [
          { answer: 'durften', hint: 'Au prétérit, enlève le tréma de dürfen. Le sujet wir appelle une forme en -ten.' },
        ] },
        { cue: 'Les devoirs avant la télévision. Utilise müssen et ajoute le sujet ich dans le trou.', sentence: 'Früher ___ vor dem Fernsehen alle Hausaufgaben machen. Heute entscheide ich selbst.', gaps: [
          { answer: 'musste ich', hint: 'Après früher, place d’abord le verbe de modalité au prétérit sans tréma, puis le sujet.' },
        ] },
        { cue: 'Le métier dont tu rêvais. Utilise wollen dans les deux questions.', sentence: 'Was ___ du früher werden? Und was ___ du heute werden?', gaps: [
          { answer: 'wolltest', hint: 'Avec du, ajoute -st à la forme du prétérit en -te.' },
          { answer: 'willst', hint: 'Au présent, le o de wollen devient i avec du.' },
        ] },
      ],
    },
  },
  {
    id: 'als',
    menuLabel: 'Avec als',
    titleDe: 'Als ich zehn war …',
    titleFr: 'Raconter un moment de sa vie',
    image: `${illustrations}/als.webp`,
    kursbuch: 'ex. 4 p. 63',
    arbeitsbuch: 'ex. 5–6 p. 63',
    objective: 'Tu relies un événement à un âge ou à un moment du passé en plaçant les deux verbes conjugués de part et d’autre de la virgule.',
    rule: {
      title: 'Où placer les verbes quand la phrase commence par als ?',
      explanation: 'Utilise als (« quand ») pour parler d’un événement unique ou d’une période précise du passé. Le verbe conjugué de la partie avec als vient juste avant la virgule. Commence la suite par le deuxième verbe conjugué, puis écris le sujet.',
      examples: [
        {
          label: 'Donner son âge',
          rows: [
            { label: 'Quand j’avais dix ans', cells: [{ text: 'Als', label: 'quand', tone: 'time' }, 'ich zehn Jahre alt', { text: 'war,', label: 'fin de la subordonnée', tone: 'verb' }] },
            { label: 'j’ai eu un chien.', cells: [{ text: 'habe', label: 'début de la principale', tone: 'verb' }, { text: 'ich', label: 'sujet', tone: 'nominative' }, 'einen Hund', { text: 'bekommen.', label: 'participe passé', tone: 'tail' }] },
          ],
          note: 'Pour dire ton âge en allemand, utilise sein. « Quand j’avais dix ans » se dit aussi Als ich zehn war.',
        },
        {
          label: 'Au passé composé',
          rows: [
            { label: 'Quand je suis arrivé à Berne,', cells: [{ text: 'Als', label: 'quand', tone: 'time' }, 'ich in Bern', { text: 'angekommen', label: 'participe passé', tone: 'tail' }, { text: 'bin,', label: 'auxiliaire', tone: 'verb' }] },
            { label: 'j’ai vu Mia.', cells: [{ text: 'habe', label: 'auxiliaire', tone: 'verb' }, { text: 'ich', label: 'sujet', tone: 'nominative' }, 'Mia', { text: 'gesehen.', label: 'participe passé', tone: 'tail' }] },
          ],
          note: 'Avec als, le participe passé se met juste avant l’auxiliaire conjugué. Dans la suite de la phrase, le participe se place à la fin.',
        },
      ],
      links: [
        { label: 'Les subordonnées avec als', href: '/theorie/syntaxe/damit-wahrend-bevor-nachdem-als-obwohl/' },
        { label: 'Les phrases au passé composé', href: '/theorie/syntaxe/les-phrases-au-passe-compose/' },
        { label: 'Le prétérit', href: '/theorie/conjugaison/preterit/' },
      ],
    },
    exercise: {
      title: 'Cinq moments dans la vie de Liv',
      instruction: 'Suis la frise de Liv et complète les phrases. Écris les âges en chiffres et respecte la place des verbes.',
      context: [
        { label: 'Mit 5', text: 'erster Schwimmkurs · schwimmen gelernt' },
        { label: 'Mit 8', text: 'mit der Familie nach Basel gezogen · Ben kennengelernt' },
        { label: 'Mit 10', text: 'erste Gitarre bekommen · Gitarrenunterricht bei Frau Roth' },
        { label: 'Mit 12', text: 'mit Ben eine Band gegründet · erster Auftritt in der Schule' },
        { label: 'Mit 15', text: 'Sprachreise nach Hamburg · zum ersten Mal allein gereist' },
      ],
      items: [
        { cue: 'Liv raconte son premier cours de natation. Écris « quand », puis l’âge suivi de war.', sentence: '___ ich ___, habe ich schwimmen gelernt.', gaps: [
          { answer: 'Als', hint: 'Il s’agit d’un moment précis du passé.' },
          { answer: '5 war', hint: 'Cherche le cours de natation. Le verbe de l’âge doit précéder la virgule.', variants: ['fünf war', '5 Jahre alt war', 'fünf Jahre alt war'] },
        ] },
        { cue: 'Quel âge avait Liv lors de son déménagement ? Ajoute l’âge et le verbe sein au prétérit.', sentence: 'Als Liv ___, ist sie nach Basel gezogen.', gaps: [
          { answer: '8 war', hint: 'Le déménagement est sur la même ligne que la rencontre avec Ben.', variants: ['acht war', '8 Jahre alt war', 'acht Jahre alt war'] },
        ] },
        { cue: 'Liv parle de sa première guitare. Place ich et habe après la virgule.', sentence: 'Als ich zehn war, ___ meine erste Gitarre bekommen.', gaps: [
          { answer: 'habe ich', hint: 'La partie avec als occupe la première place. L’auxiliaire vient avant le sujet.' },
        ] },
        { cue: 'Liv parle du groupe qu’elle a créé avec Ben. Ajoute sein au prétérit, puis place wir et haben.', sentence: 'Als ich zwölf ___, ___ eine Band gegründet.', gaps: [
          { answer: 'war', hint: 'Liv parle de son âge. Conjugue sein au prétérit avec ich.' },
          { answer: 'haben wir', hint: 'Le verbe conjugué vient juste après la virgule. Le sujet le suit.' },
        ] },
        { cue: 'Liv parle de son séjour linguistique. Complète avec son âge et war, puis avec bin et ich.', sentence: 'Als ich ___, ___ zum ersten Mal allein gereist.', gaps: [
          { answer: '15 war', hint: 'Cherche l’âge du voyage à Hambourg. Termine la première partie par war.', variants: ['fünfzehn war', '15 Jahre alt war', 'fünfzehn Jahre alt war'] },
          { answer: 'bin ich', hint: 'Reisen se construit ici avec sein. L’auxiliaire précède ich après la virgule.' },
        ] },
        { cue: 'Liv est arrivée à Bâle. Remets ist et gezogen dans l’ordre après als.', sentence: 'Als Liv nach Basel ___, hat sie Ben kennengelernt.', gaps: [
          { answer: 'gezogen ist', hint: 'Dans la partie avec als, termine par l’auxiliaire conjugué.' },
        ] },
        { cue: 'Liv a reçu sa première guitare. Place hat et bekommen, puis donne son âge.', sentence: 'Als Liv ihre erste Gitarre ___, war sie ___ Jahre alt.', gaps: [
          { answer: 'bekommen hat', hint: 'Le participe de bekommen reste identique à l’infinitif. Il précède l’auxiliaire.' },
          { answer: '10', hint: 'Repère la première guitare dans la frise.', variants: ['zehn'] },
        ] },
        { cue: 'Liv et Ben donnent leur premier concert. Mets gründen au passé composé dans la partie avec als.', sentence: 'Als Liv und Ben ihre Band ___, sind sie in der Schule aufgetreten.', gaps: [
          { answer: 'gegründet haben', hint: 'Liv et Ben forment un sujet au pluriel. L’auxiliaire termine la subordonnée.' },
        ] },
        { cue: 'Liv raconte sa rencontre avec Ben. Place bin et gezogen, puis l’auxiliaire et le sujet ich.', sentence: 'Als ich nach Basel ___, ___ Ben kennengelernt.', gaps: [
          { answer: 'gezogen bin', hint: 'Déplace bin derrière le participe passé.' },
          { answer: 'habe ich', hint: 'Kennengelernt se construit avec haben. Après la virgule, écris l’auxiliaire, puis le pronom.' },
        ] },
        { cue: 'Tu rappelles à Liv ses cours de musique. Conjugue sein au prétérit, puis écris hat et le nom de son enseignante avec son titre.', sentence: 'Als du zehn ___, ___ dir Gitarrenunterricht gegeben.', gaps: [
          { answer: 'warst', hint: 'Tu t’adresses directement à Liv. Avec du, la forme de sein prend -st.' },
          { answer: 'hat Frau Roth', hint: 'Écris d’abord l’auxiliaire, puis le titre et le nom de l’enseignante.' },
        ] },
        { cue: 'Liv évoque son premier concert. Utilise le pronom ich et haben au prétérit après la virgule.', sentence: 'Als ich zum ersten Mal auf der Bühne war, ___ grosse Angst.', gaps: [
          { answer: 'hatte ich', hint: 'Place le prétérit de haben avant le sujet.' },
        ] },
        { cue: 'Liv raconte son voyage. Place gereist et bin, puis indique son âge avec le pronom ich et sein au prétérit.', sentence: 'Als ich allein nach Hamburg ___, ___ Jahre alt.', gaps: [
          { answer: 'gereist bin', hint: 'Le premier trou se termine par l’auxiliaire de reisen.' },
          { answer: 'war ich 15', hint: 'Après la virgule, place le verbe de l’âge, le sujet, puis l’âge du séjour linguistique.', variants: ['war ich fünfzehn'] },
        ] },
      ],
    },
  },
  {
    id: 'gegenstand',
    menuLabel: 'Objet souvenir',
    titleDe: 'Meine erste Konzertkarte',
    titleFr: 'Raconter le souvenir lié à un objet',
    image: `${illustrations}/gegenstand.webp`,
    kursbuch: 'ex. 5 p. 63',
    arbeitsbuch: 'ex. 5–6 p. 63',
    objective: 'Tu expliques qui a offert un objet, à quelle occasion et pourquoi il compte encore aujourd’hui.',
    rule: {
      title: 'Comment dire « je me souviens » et « ça me rappelle » ?',
      explanation: 'Pour dire « je me souviens », commence par ich erinnere mich. Si c’est une photo qui te rappelle un moment, la photo devient le sujet. Dans les deux cas, le souvenir vient après an et se met à l’accusatif.',
      examples: [
        {
          label: 'Qui se souvient ?',
          rows: [
            { label: 'Je me souviens du jour.', cells: [{ text: 'Ich', label: 'sujet', tone: 'nominative' }, { text: 'erinnere', label: 'verbe conjugué', tone: 'verb' }, { text: 'mich', label: 'pronom réfléchi', tone: 'accusative' }, { text: 'an', label: 'préposition', tone: 'preposition' }, { text: 'den Tag.', label: 'accusatif', tone: 'accusative' }] },
            { label: 'La photo me rappelle ce jour.', cells: [{ text: 'Das Foto', label: 'sujet', tone: 'nominative' }, { text: 'erinnert', label: 'verbe conjugué', tone: 'verb' }, { text: 'mich', label: 'la personne', tone: 'accusative' }, { text: 'an', label: 'préposition', tone: 'preposition' }, { text: 'den Tag.', label: 'accusatif', tone: 'accusative' }] },
          ],
          note: 'Dans la première phrase, le pronom change avec le sujet. Dis du erinnerst dich ou wir erinnern uns. Dans la seconde, mich désigne la personne à qui la photo rappelle ce jour.',
        },
        {
          label: 'Interroger sur l’objet',
          rows: [
            { label: 'À quel moment ?', cells: [{ text: 'Wann', label: 'quand' }, 'hast du das Foto bekommen?'] },
            { label: 'Quelle personne te l’a donné ?', cells: [{ text: 'Von', label: 'préposition', tone: 'preposition' }, { text: 'wem', label: 'qui, au datif', tone: 'dative' }, 'hast du es bekommen?'] },
            { label: 'Quel détail le rend unique ?', cells: [{ text: 'Was', label: 'qu’est-ce qui' }, 'ist an dem Foto besonders?'] },
            { label: 'Pourquoi le garder ?', cells: [{ text: 'Warum', label: 'pourquoi' }, 'ist es dir wichtig?'] },
          ],
          note: 'Pour répondre à von wem, garde von et mets la personne au datif. Par exemple, mein Vater devient von meinem Vater.',
        },
      ],
      links: [
        { label: 'Les verbes réfléchis', href: '/theorie/conjugaison/les-verbes-reflexifs/' },
        { label: 'Les questions', href: '/theorie/syntaxe/les-questions/' },
        { label: 'Les phrases avec als', href: '/theorie/syntaxe/damit-wahrend-bevor-nachdem-als-obwohl/' },
      ],
    },
    exercise: {
      title: 'Pourquoi Lina garde-t-elle son billet ?',
      instruction: 'Lis le témoignage de Lina. Complète les questions, puis les réponses à partir du récit.',
      context: [
        { label: 'Lina, 15', text: 'Vor drei Jahren hat mir mein Bruder zum Geburtstag eine Konzertkarte geschenkt. Es war mein erstes Konzert.' },
        { label: 'An diesem Abend', text: 'Meine Lieblingsband hat gespielt. Beim letzten Lied haben mein Bruder und ich zusammen gesungen. Nach dem Konzert hat die Sängerin hinten auf der Karte unterschrieben.' },
        { label: 'Heute', text: 'Mein Bruder lebt jetzt in Wien. Wenn ich die Karte sehe, höre ich noch seine Stimme. Deshalb ist die Karte für mich so wichtig.' },
      ],
      items: [
        { cue: 'Interroge Lina sur le moment où elle a reçu le billet.', sentence: '___ hast du die Konzertkarte bekommen?', gaps: [
          { answer: 'Wann', hint: 'Cherche le mot interrogatif qui appelle une réponse comme « il y a trois ans ».', variants: ['Wann genau'] },
        ] },
        { cue: 'Lina répond. Calcule son âge à l’époque et écris-le en lettres. Utilise sein au prétérit.', sentence: 'Als ich ___ Jahre alt ___, habe ich die Karte bekommen.', gaps: [
          { answer: 'zwölf', hint: 'Pars de son âge actuel et retire les années écoulées depuis le concert.' },
          { answer: 'war', hint: 'Le sujet est ich. Le verbe de la partie en als arrive juste avant la virgule.' },
        ] },
        { cue: 'Demande à Lina de qui elle a reçu le billet. Utilise deux mots.', sentence: '___ hast du die Karte bekommen?', gaps: [
          { answer: 'Von wem', hint: 'Commence par von. Le mot interrogatif pour une personne prend alors la forme du datif.' },
        ] },
        { cue: 'Réponds comme Lina. Reprends le lien de famille avec von et un possessif.', sentence: 'Ich habe sie ___ bekommen.', gaps: [
          { answer: 'von meinem Bruder', hint: 'Retrouve qui a fait le cadeau. Après von, mein prend la terminaison -em au masculin.' },
        ] },
        { cue: 'Quel détail rend le billet unique ? Reprends le nom de la personne avec l’article défini et le participe du récit.', sentence: '___ hat auf der Karte ___.', gaps: [
          { answer: 'Die Sängerin', hint: 'Cherche qui a laissé sa signature après le concert.' },
          { answer: 'unterschrieben', hint: 'Il s’agit du participe passé de unterschreiben. Ce verbe ne prend pas ge-.' },
        ] },
        { cue: 'Au moment du dernier morceau, que se passe-t-il ? Place gespielt et hat dans l’ordre, puis ajoute l’auxiliaire de wir.', sentence: 'Als die Band das letzte Lied ___, ___ wir zusammen gesungen.', gaps: [
          { answer: 'gespielt hat', hint: 'Dans la partie en als, l’auxiliaire conjugué suit le participe passé.' },
          { answer: 'haben', hint: 'Après la virgule, place l’auxiliaire de singen avant le sujet wir.' },
        ] },
        { cue: 'Pourquoi Lina tient-elle au billet ? Reprends les deux mots du récit qui indiquent ce qu’elle entend.', sentence: 'Linas Bruder lebt jetzt in Wien. Wenn Lina die Karte sieht, hört sie noch ___.', gaps: [
          { answer: 'seine Stimme', hint: 'Lina entend la voix de son frère. Le possessif se rapporte à lui et s’accorde avec le nom féminin.' },
        ] },
        { cue: 'Lina dit « je me souviens ». Utilise sich erinnern au présent.', sentence: 'Ich ___ ___ noch gut an das letzte Lied.', gaps: [
          { answer: 'erinnere', hint: 'Conjugue erinnern à la première personne du singulier.' },
          { answer: 'mich', hint: 'Le pronom réfléchi renvoie à ich et se met à l’accusatif.' },
        ] },
        { cue: 'Lina interroge son frère. Utilise sich erinnern avec du.', sentence: '___ du ___ noch an die Sängerin?', gaps: [
          { answer: 'Erinnerst', hint: 'Dans cette question, la forme de du commence la phrase.' },
          { answer: 'dich', hint: 'Avec du, le pronom réfléchi à l’accusatif commence par d.' },
        ] },
        { cue: 'Les deux se souviennent de la soirée. Utilise le pronom réfléchi de wir, puis an et der Abend au bon cas.', sentence: 'Wir erinnern ___ gern ___.', gaps: [
          { answer: 'uns', hint: 'Choisis le pronom réfléchi de wir.' },
          { answer: 'an den Abend', hint: 'Après sich erinnern an, le nom masculin passe à l’accusatif.' },
        ] },
        { cue: 'Lina dit « Le billet me rappelle… ». Complète avec erinnern au présent et le pronom qui désigne Lina.', sentence: 'Die Karte ___ ___ an meinen Bruder.', gaps: [
          { answer: 'erinnert', hint: 'Le sujet est die Karte. Mets donc le verbe à la troisième personne du singulier.' },
          { answer: 'mich', hint: 'C’est Lina qui parle. Remplace son nom par le pronom de la première personne à l’accusatif.' },
        ] },
        { cue: 'Lina regarde son billet. Emploie dieser Abend avec la préposition qui convient et adapte le déterminant.', sentence: 'Diese Karte erinnert mich immer ___.', gaps: [
          { answer: 'an diesen Abend', hint: 'Pour dire ce que rappelle l’objet, utilise an. Au masculin, le déterminant prend la terminaison -en à l’accusatif.' },
        ] },
      ],
    },
  },
  {
    id: 'geschichte',
    menuLabel: 'BRD et DDR',
    titleDe: 'Vom geteilten Deutschland zur Einheit',
    titleFr: 'De la division à la réunification de l’Allemagne',
    image: `${illustrations}/geschichte.webp`,
    kursbuch: 'ex. 6 p. 64',
    arbeitsbuch: 'ex. 7–8 p. 64 et ex. 9–10 p. 65',
    objective: 'Tu retrouves les grandes étapes de l’histoire allemande de 1945 à 1990 et tu reconnais les mots d’une même famille.',
    rule: {
      title: 'Comment passer du nom de l’événement à l’action ?',
      explanation: 'Dans die Gründung (« la fondation »), tu reconnais gründen (« fonder »). Cherche la partie commune aux deux mots. Regarde ensuite la phrase pour choisir entre un nom, un verbe ou un adjectif.',
      examples: [
        {
          label: 'Nom ou verbe ?',
          rows: [
            { label: 'Un nom après die', cells: ['Die', { text: 'Gründung', label: 'fondation' }, 'der beiden Staaten war 1949.'] },
            { label: 'Un verbe au prétérit', cells: ['1949', { text: 'gründete', label: 'a fondé', tone: 'verb' }, 'man zwei deutsche Staaten.'] },
            { label: 'Une autre famille', cells: [{ text: 'Die Wahl', label: 'l’élection', tone: 'nominative' }, 'ist frei. Alle dürfen', { text: 'wählen.', label: 'voter', tone: 'tail' }] },
          ],
          note: 'Le nom commence par une majuscule. La voyelle change parfois, comme dans Wahl et wählen.',
        },
        {
          label: 'Nom ou adjectif ?',
          rows: [
            { label: 'La liberté', cells: [{ text: 'Freiheit', label: 'nom', tone: 'nominative' }, 'ist wichtig.'] },
            { label: 'Libre', cells: ['Wir wollen', { text: 'frei', label: 'adjectif' }, 'sein.'] },
            { label: 'Le danger', cells: ['Die', { text: 'Gefahr', label: 'nom' }, 'ist gross.'] },
            { label: 'Dangereux', cells: ['Das ist', { text: 'gefährlich.', label: 'adjectif' }] },
          ],
          note: 'Les mots en -heit sont des noms. Dans gefährlich, tu retrouves Gefahr avec un ä et la terminaison -lich.',
        },
      ],
      links: [
        { label: 'Le prétérit dans un récit', href: '/theorie/conjugaison/preterit/' },
      ],
    },
    exercise: {
      title: 'L’Allemagne de 1945 à 1990',
      instruction: 'Lis les trois étapes. Retrouve les faits ou forme le mot de la même famille.',
      context: [
        { label: '1945–1949', text: 'Am 8. Mai 1945 endete in Europa der Zweite Weltkrieg. Die vier Siegermächte teilten Deutschland in vier Zonen. 1949 entstanden zwei Staaten. Im Westen lag die Bundesrepublik Deutschland (BRD), im Osten die Deutsche Demokratische Republik (DDR).' },
        { label: '1961', text: 'Viele Menschen verliessen die DDR. Am 13. August begann die DDR mit dem Bau der Berliner Mauer. Die Mauer trennte Familien. Wer nach West-Berlin fliehen wollte, war in grosser Gefahr.' },
        { label: '1989–1990', text: 'In Leipzig gingen im Herbst 1989 immer mehr Menschen auf die Strasse. Sie wollten Freiheit und Demokratie. Am 9. November 1989 fiel die Berliner Mauer. Am 3. Oktober 1990 wurde Deutschland wieder ein Land.' },
      ],
      items: [
        { cue: 'Le 8 mai 1945 en Europe. Forme le nom de la famille de enden.', sentence: 'Der 8. Mai 1945 markiert das ___ des Zweiten Weltkriegs in Europa.', gaps: [
          { answer: 'Ende', hint: 'Cherche le nom neutre qui signifie « fin ». Retire le dernier n de enden.' },
        ] },
        { cue: 'Qui a partagé l’Allemagne en zones ? Reprends le nom du texte.', sentence: 'Nach dem Krieg teilten die vier ___ Deutschland in vier Zonen.', gaps: [
          { answer: 'Siegermächte', hint: 'Repère le sujet du verbe teilten. Le début du mot signifie « victoire ».' },
        ] },
        { cue: 'Écris le sigle allemand de chaque État, d’abord à l’est puis à l’ouest.', sentence: 'Im Osten lag die ___, im Westen die ___.', gaps: [
          { answer: 'DDR', hint: 'Cherche le nom qui contient Demokratische.' },
          { answer: 'BRD', hint: 'Ce sigle commence par la première lettre de Bundesrepublik.' },
        ] },
        { cue: 'Forme le nom de la famille de gründen et le pluriel de Staat.', sentence: '1949 war das Jahr der ___ der beiden deutschen ___.', gaps: [
          { answer: 'Gründung', hint: 'À la base gründ-, ajoute la terminaison du nom qui signifie « fondation ».' },
          { answer: 'Staaten', hint: 'Ce nom masculin prend -en au pluriel.' },
        ] },
        { cue: 'Forme le nom de la famille de bauen. De quel ouvrage s’agit-il ?', sentence: 'Im August 1961 begann der ___ der Berliner ___.', gaps: [
          { answer: 'Bau', hint: 'Garde la partie de bauen qui précède -en.' },
          { answer: 'Mauer', hint: 'Cet ouvrage séparait des familles à Berlin.' },
        ] },
        { cue: 'Décris la fuite avec l’adjectif de la famille de Gefahr.', sentence: 'Die Flucht nach West-Berlin war ___.', gaps: [
          { answer: 'gefährlich', hint: 'Pense au changement de voyelle et à la terminaison -lich.' },
        ] },
        { cue: 'Que voulaient faire certaines personnes malgré le danger ? Donne le verbe de la famille de Flucht.', sentence: 'Sie wollten aus der DDR ___.', gaps: [
          { answer: 'fliehen', hint: 'Cherche dans le texte de 1961 l’infinitif qui signifie « fuir ».' },
        ] },
        { cue: 'Les manifestants voulaient être libres. Forme le nom de la famille de frei.', sentence: 'In Leipzig demonstrierten viele Menschen für mehr ___.', gaps: [
          { answer: 'Freiheit', hint: 'Ajoute à frei la terminaison qui permet de former un nom féminin.' },
        ] },
        { cue: 'Transforme le nom Demonstration en verbe au prétérit.', sentence: 'Viele Menschen ___ im Herbst 1989 für Demokratie.', gaps: [
          { answer: 'demonstrierten', hint: 'Avec viele Menschen, ajoute -ten au radical en -ier.' },
        ] },
        { cue: 'Un témoin fictif raconte le 9 novembre 1989. Assemble Mauer et le nom de la famille de fallen.', sentence: 'Im Fernsehen sah ich Bilder vom ___.', gaps: [
          { answer: 'Mauerfall', hint: 'Commence par Mauer et ajoute le nom qui signifie « chute ».' },
        ] },
        { cue: 'Le témoin parle de la joie de ses parents. Utilise le verbe de la famille de Freude au passé composé.', sentence: 'Meine Eltern haben ___ sehr ___, als sie die Bilder sahen.', gaps: [
          { answer: 'sich', hint: 'Quel pronom réfléchi accompagne meine Eltern ?' },
          { answer: 'gefreut', hint: 'Le participe du verbe freuen commence par ge-.' },
        ] },
        { cue: 'Comment s’appelle l’événement du 3 octobre 1990 ? Forme le nom à partir de wiedervereinigen.', sentence: 'Am 3. Oktober 1990 fand die deutsche ___ statt.', gaps: [
          { answer: 'Wiedervereinigung', hint: 'Remplace le -en final par la terminaison de Gründung.' },
        ] },
      ],
    },
  },
  {
    id: 'datum',
    menuLabel: 'Dates',
    titleDe: 'Wann war das?',
    titleFr: 'Dire une date et lire une année',
    image: `${illustrations}/datum.webp`,
    kursbuch: 'ex. 6d–e p. 64 et bilan p. 68',
    arbeitsbuch: 'ex. 11 p. 65 et ex. 3 p. 68',
    objective: 'Tu adaptes la terminaison du jour à la phrase et tu écris les années en lettres.',
    rule: {
      title: 'Pourquoi dit-on der vierte, mais am vierten ?',
      explanation: 'Dans 4. April, le point indique un nombre ordinal (« quatrième »). Pour choisir la terminaison, regarde ce qui précède le jour. On dit der vierte, mais am vierten, seit dem vierten et an den vierten.',
      examples: [
        {
          label: 'Le même jour dans trois phrases',
          rows: [
            { label: 'Nommer la date', cells: ['Heute ist', { text: 'der vierte April.', label: 'nominatif · -e', tone: 'nominative' }] },
            { label: 'Dire quand', cells: ['Wir feiern', { text: 'am vierten April.', label: 'am = an dem · datif · -en', tone: 'dative' }] },
            { label: 'Penser à une date', cells: ['Ich denke', { text: 'an', label: 'préposition', tone: 'preposition' }, { text: 'den vierten April.', label: 'accusatif · -en', tone: 'accusative' }] },
          ],
          note: 'Pour dire « depuis le 4 avril », utilise seit dem vierten April.',
        },
        {
          label: 'Former le jour',
          rows: [
            { label: 'Du 1er au 19', cells: ['der zwölfte Mai → am zwölften Mai'] },
            { label: 'Dès le 20', cells: ['der zwanzigste Mai → am zwanzigsten Mai'] },
          ],
          note: 'En général, ajoute -te ou -ten jusqu’à 19, puis -ste ou -sten dès 20. Mémorise der erste (1er), der dritte (3e) et der achte (8e).',
        },
        {
          label: 'Lire les années',
          rows: [
            { label: '1975', cells: ['neunzehnhundert­fünfundsiebzig'] },
            { label: '2024', cells: ['zweitausend­vierundzwanzig'] },
          ],
          note: 'Pour les années de 1900 à 1999, commence par neunzehnhundert. De 2000 à 2099, commence par zweitausend. Lis ensuite les deux derniers chiffres comme un nombre. Écris toute l’année en un seul mot.',
        },
      ],
      links: [
        { label: 'Les dates et les rangs', href: '/theorie/grammaire/dates-et-rangs/' },
        { label: 'Les cas en allemand', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
        { label: 'Les prépositions et les cas', href: '/theorie/grammaire/les-prepositions/' },
      ],
    },
    exercise: {
      title: 'Les dates de notre exposition',
      instruction: 'Pour les dates, écris les mots manquants en toutes lettres. Pour les années, suis la consigne de chaque phrase.',
      items: [
        { cue: '1.8. Écris le jour et le mois.', sentence: 'Der ___ ___ ist der Schweizer Nationalfeiertag.', gaps: [
          { answer: 'erste', hint: 'Après der, utilise la forme de « premier » qui se termine par -e.' },
          { answer: 'August', hint: 'C’est le huitième mois de l’année. Il commence par Au-.' },
        ] },
        { cue: '1.8. Écris le jour et le mois après am.', sentence: 'Am ___ ___ feiern wir in der Schweiz.', gaps: [
          { answer: 'ersten', hint: 'Le mot am demande le datif. Termine le jour par -en.' },
          { answer: 'August', hint: 'C’est le huitième mois de l’année. Il commence par Au-.' },
        ] },
        { cue: '3.10. Écris le jour et le mois.', sentence: 'Der ___ ___ ist der Tag der Deutschen Einheit.', gaps: [
          { answer: 'dritte', hint: 'Avec der, le jour se termine par -e. Le mot pour « troisième » commence par dritt-.' },
          { answer: 'Oktober', hint: 'Le dixième mois s’écrit avec un k en allemand.' },
        ] },
        { cue: '3.10. Complète avec le jour et le mois.', sentence: 'Viele Menschen erinnern sich an den ___ ___ 1990.', gaps: [
          { answer: 'dritten', hint: 'Après an den, complète dritt- avec -en.' },
          { answer: 'Oktober', hint: 'Le dixième mois s’écrit avec un k en allemand.' },
        ] },
        { cue: '8.5. Écris am et le jour dans le premier trou, puis le mois dans le second.', sentence: '___ ___ 1945 endete der Zweite Weltkrieg in Europa.', gaps: [
          { answer: 'Am achten', hint: 'Le nombre huit se termine déjà par t en allemand. Ajoute seulement -en.' },
          { answer: 'Mai', hint: 'En allemand, le cinquième mois s’écrit comme en français avec une majuscule.' },
        ] },
        { cue: '13.8. Écris la préposition contractée et le jour.', sentence: '___ August 1961 begann der Bau der Berliner Mauer.', gaps: [
          { answer: 'Am dreizehnten', hint: 'Après am, ajoute -ten à dreizehn.' },
        ] },
        { cue: '12.9. Complète avec l’article et le jour après seit.', sentence: 'Seit ___ September 1848 ist die Schweiz ein Bundesstaat.', gaps: [
          { answer: 'dem zwölften', hint: 'Après seit dem, ajoute -ten à zwölf.' },
        ] },
        { cue: '20.11. Écris l’article et le jour après an.', sentence: 'Wir denken an ___ November, den Tag unseres Besuchs in Berlin.', gaps: [
          { answer: 'den zwanzigsten', hint: 'Après an den, les jours à partir du 20 prennent -sten.' },
        ] },
        { cue: 'Écris cette année en chiffres. neunzehnhundert­neunundvierzig', sentence: 'Im Jahr ___ entstanden zwei deutsche Staaten.', gaps: [
          { answer: '1949', hint: 'Neunzehnhundert correspond à 1900. Ajoute le nombre indiqué à la fin.' },
        ] },
        { cue: '1989. Complète la fin de l’année en lettres. Écris seulement la suite de neunzehnhundert.', sentence: 'Am 9. November neunzehnhundert___ fiel die Berliner Mauer.', gaps: [
          { answer: 'neunundachtzig', hint: 'Écris 89 en partant de 9, puis ajoute und et la dizaine.' },
        ] },
        { cue: '1990. Complète la fin de l’année en lettres. Écris seulement la suite de neunzehnhundert.', sentence: 'Die deutsche Wiedervereinigung fand im Jahr neunzehnhundert___ statt.', gaps: [
          { answer: 'neunzig', hint: 'Seule la dizaine 90 reste à écrire.' },
        ] },
        { cue: '2012. Écris en lettres la suite de zweitausend.', sentence: 'Das Foto von Berlin ist aus dem Jahr zweitausend___.', gaps: [
          { answer: 'zwölf', hint: 'Il reste le nombre 12 à ajouter après 2000.' },
        ] },
      ],
    },
  },
  {
    id: 'referat',
    menuLabel: 'Exposé',
    titleDe: 'Berlin früher und heute',
    titleFr: 'Organiser un exposé et faire un retour utile',
    image: `${illustrations}/referat.webp`,
    kursbuch: 'ex. 7–8 p. 65 et bilan p. 68',
    arbeitsbuch: 'ex. 12–13 p. 66 et ex. 4 p. 68',
    objective: 'Tu annonces les étapes d’un exposé, tu commentes une image et tu donnes un conseil précis à un camarade.',
    rule: {
      title: 'Comment guider ceux qui t’écoutent ?',
      explanation: 'Sur chaque fiche, note une idée et les mots qui annoncent la suite. Tu pourras regarder la classe au lieu de tout lire. Enregistre un essai pour vérifier si on comprend bien chaque mot.',
      examples: [
        {
          label: 'Annoncer le plan',
          rows: [
            { label: 'Le sujet', cells: ['Ich möchte', { text: 'über die Schweiz', label: 'à propos de…' }, { text: 'sprechen.', label: 'infinitif', tone: 'tail' }] },
            { label: 'Au début', cells: [{ text: 'Zuerst', label: 'd’abord', tone: 'time' }, { text: 'spreche', label: 'verbe conjugué', tone: 'verb' }, { text: 'ich', label: 'sujet', tone: 'nominative' }, 'über die Berge.'] },
            { label: 'La suite', cells: [{ text: 'Dann', label: 'ensuite', tone: 'time' }, { text: 'zeige', label: 'verbe conjugué', tone: 'verb' }, { text: 'ich', label: 'sujet', tone: 'nominative' }, 'euch eine Karte.'] },
            { label: 'La fin du plan', cells: [{ text: 'Zum Schluss', label: 'pour finir', tone: 'time' }, { text: 'stelle', label: 'verbe conjugué', tone: 'verb' }, { text: 'ich', label: 'sujet', tone: 'nominative' }, 'euch Bern', { text: 'vor.', label: 'particule', tone: 'tail' }] },
          ],
          note: 'Zuerst, dann et zum Schluss occupent la première place. Le verbe conjugué précède donc le sujet.',
        },
        {
          label: 'Montrer et conclure',
          rows: [
            { label: 'Attirer le regard', cells: ['Hier', { text: 'könnt', label: 'verbe conjugué', tone: 'verb' }, 'ihr die Altstadt', { text: 'sehen.', label: 'infinitif', tone: 'tail' }] },
            { label: 'Remercier', cells: ['Vielen Dank', { text: 'fürs Zuhören!', label: 'pour votre attention' }] },
            { label: 'Inviter à réagir', cells: [{ text: 'Habt', label: 'verbe en tête', tone: 'verb' }, 'ihr noch Fragen?'] },
          ],
          note: 'Pour signaler un détail, utilise hier et nomme ce qu’on voit. À la fin, laisse le temps à la classe de poser une question.',
        },
        {
          label: 'Faire un retour',
          rows: [
            { label: 'Un point réussi', cells: ['Es war gut, dass du die Karte', { text: 'erklärt', label: 'participe passé', tone: 'tail' }, { text: 'hast.', label: 'après le participe', tone: 'verb' }] },
            { label: 'Une suggestion', cells: ['Vielleicht', { text: 'könntest', label: 'tu pourrais', tone: 'verb' }, 'du beim nächsten Mal etwas lauter', { text: 'sprechen.', label: 'infinitif', tone: 'tail' }] },
          ],
          note: 'Dis ce qui t’a aidé à comprendre. Puis propose une action précise. Pour conseiller sans donner d’ordre, emploie du könntest et garde l’infinitif pour la fin.',
        },
      ],
      links: [
        { label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
        { label: 'Le Konjunktiv II', href: '/theorie/conjugaison/konjunktiv-ii/' },
      ],
    },
    exercise: {
      title: 'De la répétition au retour de la classe',
      instruction: 'Suis les notes de Mila. Complète sa préparation, son exposé et les remarques de ses camarades.',
      context: [
        { label: 'Meine Notizen', text: '1. Der Bau der Mauer · 2. Berlin im Sommer 1989 (Foto) · 3. Berlin heute' },
        { label: 'Bei der Probe', text: 'Ich lese den ganzen Text vor. Mein Freund versteht nicht alles, weil ich zu schnell spreche.' },
        { label: 'In der Klasse', text: 'Heute spreche ich frei. Alle können das Foto gut sehen. Hinten hören mich einige aber nicht gut.' },
      ],
      items: [
        { cue: 'Mila veut regarder le public. Sur ses fiches, elle écrit des mots-clés. Donne le pluriel de Stichwort et de Karteikarte.', sentence: 'Ich schreibe nur ___ auf meine ___.', gaps: [
          { answer: 'Stichwörter', hint: 'Pour des mots-clés, forme le pluriel comme dans Wörter.', variants: ['Stichworte'] },
          { answer: 'Karteikarten', hint: 'Le nom de ces fiches se termine par Karte. Au pluriel, ajoute un n.' },
        ] },
        { cue: 'Elle veut contrôler son débit avec son téléphone. Conjugue aufnehmen au présent.', sentence: 'Ich ___ meine Präsentation mit dem Handy ___.', gaps: [
          { answer: 'nehme', hint: 'Conjugue le verbe de base nehmen avec ich.' },
          { answer: 'auf', hint: 'Retrouve la particule qui se sépare de nehmen.' },
        ] },
        { cue: 'Mila annonce le sujet. Traduis « Mon sujet » et conjugue lauten au présent.', sentence: '___ ___ „Berlin früher und heute“.', gaps: [
          { answer: 'Mein Thema', hint: 'Utilise le possessif de ich avec le nom neutre Thema.' },
          { answer: 'lautet', hint: 'Le sujet est au singulier. Ajoute un e entre les deux t.' },
        ] },
        { cue: 'Compte les points du plan. Donne le nombre en lettres, suivi du pluriel de Teil.', sentence: 'Meine Präsentation hat ___.', gaps: [
          { answer: 'drei Teile', hint: 'Chaque numéro correspond à une partie. Le pluriel de Teil se termine en -e.' },
        ] },
        { cue: 'Écris « je parle » dans le bon ordre. Reprends ensuite der Bau du premier point et adapte son article.', sentence: 'Zuerst ___ über ___ der Mauer.', gaps: [
          { answer: 'spreche ich', hint: 'Zuerst est déjà en première position. Place le verbe avant le sujet.' },
          { answer: 'den Bau', hint: 'Au premier point, le nom masculin Bau est au nominatif. Après sprechen über, utilise l’accusatif.' },
        ] },
        { cue: 'Mila passe au deuxième point. Commence par dann, puis place ich et le verbe zeigen conjugué dans le bon ordre.', sentence: '___ euch ein Foto von Berlin aus dem Sommer 1989.', gaps: [
          { answer: 'Dann zeige ich', hint: 'Commence par « ensuite », puis place le verbe avant le sujet.' },
        ] },
        { cue: 'Dirige l’attention vers la photo. Utilise können et sehen en t’adressant à la classe avec ihr.', sentence: 'Hier ___ ihr noch die Mauer ___.', gaps: [
          { answer: 'könnt', hint: 'Conjugue können avec ihr. Le verbe suit hier.' },
          { answer: 'sehen', hint: 'Après un verbe de modalité, l’autre verbe reste à l’infinitif en fin de phrase.' },
        ] },
        { cue: 'Annonce le dernier point. Écris « pour finir » avec Schluss, puis reprends le dernier titre du plan.', sentence: '___ spreche ich über ___.', gaps: [
          { answer: 'Zum Schluss', hint: 'Commence par la contraction de zu et dem.' },
          { answer: 'Berlin heute', hint: 'Relis le troisième point de la fiche. Quel mot l’oppose à früher ?' },
        ] },
        { cue: 'Remercie la classe pour son écoute. Utilise für, l’article défini et le nom formé à partir de zuhören.', sentence: 'Vielen Dank ___!', gaps: [
          { answer: 'fürs Zuhören', hint: 'Utilise für et das, qui peuvent se contracter. Le verbe devenu nom prend une majuscule.', variants: ['für das Zuhören'] },
        ] },
        { cue: 'Invite la classe à réagir. Traduis « Avez-vous » avec ihr, puis ajoute le pluriel de Frage.', sentence: '___ noch ___?', gaps: [
          { answer: 'Habt ihr', hint: 'Pour une question à laquelle on répond par oui ou non, commence par le verbe conjugué.' },
          { answer: 'Fragen', hint: 'Le nom féminin Frage prend un n au pluriel.' },
        ] },
        { cue: 'Un camarade félicite Mila d’avoir parlé sans lire. Place hast, frei et gesprochen dans l’ordre.', sentence: 'Ich fand es super, dass du ___.', gaps: [
          { answer: 'frei gesprochen hast', hint: 'Après dass, mets l’auxiliaire à la fin. Frei décrit ici la façon de parler.' },
        ] },
        { cue: 'Au fond, on entend mal. Fais une suggestion avec « tu pourrais » et « parler plus fort ».', sentence: 'Vielleicht ___ beim nächsten Mal etwas ___.', gaps: [
          { answer: 'könntest du', hint: 'Utilise können au Konjunktiv II. Après vielleicht, place le verbe avant du.' },
          { answer: 'lauter sprechen', hint: 'Il s’agit du volume de la voix. Forme le comparatif de laut et ajoute l’infinitif.' },
        ] },
      ],
    },
  },
  {
    id: 'tell',
    menuLabel: 'La légende',
    titleDe: 'Wilhelm Tell und der Hut',
    titleFr: 'Suivre le fil de la légende de Guillaume Tell',
    image: `${illustrations}/tell.webp`,
    kursbuch: 'ex. 9 p. 66–67',
    arbeitsbuch: 'ex. 14c p. 67 (qualités d’un héros)',
    objective: 'Tu relies les actions de la légende grâce aux personnages, aux verbes et aux mots qui marquent leur ordre.',
    rule: {
      title: 'Qui fait quoi à chaque étape ?',
      explanation: 'Dans une histoire, repère le personnage qui agit avant de remplacer son nom par er. Pour raconter les étapes au présent, place zuerst, dann ou danach en tête et fais suivre directement le verbe conjugué.',
      examples: [
        {
          label: 'Le même personnage',
          rows: [
            { label: 'Au début', cells: ['Zuerst', { text: 'kommt', label: 'verbe conjugué', tone: 'verb' }, { text: 'der Mann', label: 'qui ?', tone: 'nominative' }, 'auf den Platz.'] },
            { label: 'Ensuite', cells: ['Dann', { text: 'sieht', label: 'verbe conjugué', tone: 'verb' }, { text: 'er', label: 'der Mann', tone: 'nominative' }, 'den Hut.'] },
          ],
          note: 'Si er peut désigner deux personnages, répète le nom pour éviter la confusion.',
        },
        {
          label: 'Une promesse',
          rows: [
            { label: 'Le verbe', cells: ['Der Mann', { text: 'verspricht', label: 'promet', tone: 'verb' }, 'Hilfe.'] },
            { label: 'Le nom', cells: ['Später hält er', { text: 'sein Versprechen.', label: 'sa promesse', tone: 'accusative' }] },
          ],
          note: 'Halten signifie ici « tenir ». Er hält sein Versprechen nicht signifie qu’il ne tient pas sa promesse.',
        },
      ],
      links: [
        { label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Une histoire en quatre scènes',
      instruction: 'Lis la légende, puis complète le récit au présent avec les mots des scènes.',
      context: [
        { label: 'Auf dem Rütli', text: 'Einige Schweizer treffen sich auf dem Rütli. Sie wollen für die Freiheit kämpfen.' },
        { label: 'Auf dem Marktplatz', text: 'Der Landvogt Gessler verlangt, dass alle seinen Hut grüssen. Tell geht mit seinem Sohn über den Platz und grüsst den Hut nicht. Gessler wird wütend.' },
        { label: 'Die Prüfung', text: 'Gessler verspricht Tell die Freiheit, wenn er die Prüfung besteht. Tell trifft den Apfel auf dem Kopf seines Sohnes.' },
        { label: 'Danach', text: 'Gessler hält sein Versprechen nicht. Tell soll trotzdem ins Gefängnis. Doch Tell kann fliehen.' },
      ],
      items: [
        { cue: 'Qui se réunit sur le Grütli ? Reprends les deux mots du récit.', sentence: 'Auf dem Rütli treffen sich ___.', gaps: [
          { answer: 'einige Schweizer', hint: 'Cherche le groupe qui veut être libre.' },
        ] },
        { cue: 'Reprends le nom de la liberté, avec son article défini.', sentence: 'Die Schweizer kämpfen für ___.', gaps: [
          { answer: 'die Freiheit', hint: 'Le nom se forme avec frei et le suffixe -heit.' },
        ] },
        { cue: 'Quel est le titre de Gessler ?', sentence: 'Gessler ist der ___.', gaps: [
          { answer: 'Landvogt', hint: 'Cherche le titre qui figure juste avant le nom du personnage.' },
        ] },
        { cue: 'Que doit-on saluer ? Reprends l’objet avec l’article défini.', sentence: 'Alle sollen ___ grüssen.', gaps: [
          { answer: 'den Hut', hint: 'Le nom est masculin. L’objet à saluer est à l’accusatif.' },
        ] },
        { cue: 'Avec qui Tell traverse-t-il la place ? Écris « avec son fils ».', sentence: 'Tell geht ___ über den Marktplatz.', gaps: [
          { answer: 'mit seinem Sohn', hint: 'Après mit, mets le possessif au datif masculin.' },
        ] },
        { cue: 'Tell refuse de saluer. Conjugue grüssen après le sujet.', sentence: 'Tell ___ den Hut nicht.', gaps: [
          { answer: 'grüsst', hint: 'La dernière lettre du radical est déjà un s. Ajoute -t.' },
        ] },
        { cue: 'Gessler se met en colère. Reprends werden et l’adjectif du texte après Dann.', sentence: 'Dann ___ Gessler ___.', gaps: [
          { answer: 'wird', hint: 'À la troisième personne, le e de werden devient i.' },
          { answer: 'wütend', hint: 'Cherche l’adjectif qui indique la colère.' },
        ] },
        { cue: 'Quel fruit est au centre de l’épreuve ? Utilise l’article indéfini.', sentence: 'Bei der Prüfung geht es um ___.', gaps: [
          { answer: 'einen Apfel', hint: 'Après um, choisis l’accusatif masculin.' },
        ] },
        { cue: 'Quel nom de la famille de versprechen désigne ce que Gessler ne tient pas ?', sentence: 'Gessler hält sein ___ nicht.', gaps: [
          { answer: 'Versprechen', hint: 'Le nom neutre ressemble à l’infinitif.' },
        ] },
        { cue: 'Où Gessler veut-il envoyer Tell ? Reprends le groupe de direction complet.', sentence: 'Tell soll ___.', gaps: [
          { answer: 'ins Gefängnis', hint: 'Utilise in et le nom neutre qui désigne la prison.', variants: ['in das Gefängnis'] },
        ] },
        { cue: 'Raconte la fuite. Place können puis le nom du héros et termine avec fliehen.', sentence: 'Am Ende ___ aber ___.', gaps: [
          { answer: 'kann Tell', hint: 'Après le groupe de temps, mets le verbe conjugué avant Tell.' },
          { answer: 'fliehen', hint: 'Le verbe de modalité appelle un infinitif à la fin.' },
        ] },
        { cue: 'Quelle qualité les lecteurs reconnaissent-ils au héros ? Forme l’adjectif allemand « courageux » à partir de Mut.', sentence: 'Für viele ist Tell ein Held, weil er ___ ist.', gaps: [
          { answer: 'mutig', hint: 'Ajoute au nom Mut le suffixe -ig pour former l’adjectif.' },
        ] },
      ],
    },
  },
  {
    id: 'dunant',
    menuLabel: 'Biographie',
    titleDe: 'Wer war Henry Dunant?',
    titleFr: 'Reconstituer le portrait d’une personnalité',
    image: `${illustrations}/dunant.webp`,
    kursbuch: 'ex. 10 p. 67',
    arbeitsbuch: 'ex. 14 p. 67',
    objective: 'Tu utilises des dates et des mots-clés pour reconstituer les étapes de la vie d’Henry Dunant.',
    rule: {
      title: 'Comment transformer une fiche en récit ?',
      explanation: 'Cherche ce qui correspond à chaque date. Pour raconter une naissance, utilise wurde … geboren. Pour une action, retrouve le verbe à partir du mot-clé. Après une année en début de phrase, place le verbe avant le nom de la personne.',
      examples: [
        {
          label: 'Une naissance',
          rows: [
            { label: 'Fiche', cells: [{ text: 'Geburt', label: 'naissance' }, '· 2008 · Bern'] },
            { label: 'Récit', cells: [{ text: '2008', label: 'année', tone: 'time' }, { text: 'wurde', label: 'verbe conjugué', tone: 'verb' }, 'Mia in Bern', { text: 'geboren.', label: 'est née', tone: 'tail' }] },
          ],
          note: 'Pour donner l’année, écris 2008 ou im Jahr 2008. Avec une date complète, utilise am.',
        },
        {
          label: 'Une action',
          rows: [
            { label: 'Fiche', cells: [{ text: 'Gründung', label: 'fondation' }, '· 2022 · ein Verein'] },
            { label: 'Récit', cells: [{ text: '2022', label: 'année', tone: 'time' }, { text: 'gründete', label: 'gründen au prétérit', tone: 'verb' }, 'Mia einen Verein.'] },
          ],
          note: 'Une fiche donne souvent un nom. Pour en faire une phrase au passé, retrouve le verbe et sa forme au prétérit. Retiens aussi helfen → half, schreiben → schrieb et bekommen → bekam.',
        },
      ],
      links: [
        { label: 'Le prétérit', href: '/theorie/conjugaison/preterit/' },
        { label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Des notes au récit',
      instruction: 'Lis la fiche. Complète le portrait au prétérit à partir des mots-clés.',
      context: [
        { label: 'Geburt und Familie', text: '8. Mai 1828 · Genf · Vater Kaufmann · Ausbildung Banklehre' },
        { label: 'Solferino, Italien', text: '1859 · Hilfe für verletzte Soldaten · danach ein Buch über die Reise · Ziel des Autors – schnelle Hilfe für Verletzte' },
        { label: 'Gründung', text: '1863 · Dunant und vier weitere Männer · ein Komitee in Genf · später das Internationale Komitee vom Roten Kreuz (IKRK)' },
        { label: 'Preis', text: '1901 · Friedensnobelpreis gemeinsam mit Frédéric Passy' },
      ],
      items: [
        { cue: 'Où et quand est-il né ? Indique la date complète et la ville en allemand.', sentence: 'Henry Dunant wurde am ___ in ___ geboren.', gaps: [
          { answer: '8. Mai 1828', hint: 'Le mois de mai s’écrit comme en français, avec une majuscule en allemand.', variants: ['achten Mai 1828', '8.5.1828', '08.05.1828', '8.05.1828', '08.5.1828', '08. Mai 1828'] },
          { answer: 'Genf', hint: 'Reprends le nom allemand de Genève dans la fiche.' },
        ] },
        { cue: 'Reprends la naissance en commençant par le lieu. Écris les deux parties du verbe.', sentence: 'In Genf ___ Henry Dunant 1828 ___.', gaps: [
          { answer: 'wurde', hint: 'Le premier verbe est le prétérit de werden.' },
          { answer: 'geboren', hint: 'Quel mot de la famille de Geburt termine la phrase ?' },
        ] },
        { cue: 'Quel métier exerçait le père ?', sentence: 'Sein Vater war ___.', gaps: [
          { answer: 'Kaufmann', hint: 'Lis la rubrique Familie.' },
        ] },
        { cue: 'Quelle formation Dunant a-t-il suivie ? Reprends le mot composé.', sentence: 'Er machte eine ___.', gaps: [
          { answer: 'Banklehre', hint: 'La première partie du mot indique où il a fait son apprentissage.' },
        ] },
        { cue: 'Reprends l’année où il a aidé les blessés et conjugue helfen au prétérit.', sentence: 'Im Jahr ___ ___ er verletzten Soldaten.', gaps: [
          { answer: '1859', hint: 'Cherche la ligne sur Solferino.' },
          { answer: 'half', hint: 'Au prétérit, le e de helfen devient a.' },
        ] },
        { cue: 'Précise le pays avec la préposition de lieu.', sentence: 'Solferino liegt ___.', gaps: [
          { answer: 'in Italien', hint: 'Italien s’utilise ici sans article.' },
        ] },
        { cue: 'Transforme schreiben au prétérit et nomme ce qu’il a écrit.', sentence: 'Nach der Reise ___ Dunant ein ___ über seine Erlebnisse.', gaps: [
          { answer: 'schrieb', hint: 'Reprends la forme irrégulière du rappel.' },
          { answer: 'Buch', hint: 'La fiche désigne un ouvrage entier.' },
        ] },
        { cue: 'Retrouve le but de Dunant. Reprends l’adjectif et le nom de la fiche.', sentence: 'Dunant wollte ___ für die Verletzten.', gaps: [
          { answer: 'schnelle Hilfe', hint: 'Quel secours souhaitait-il pour les blessés ?' },
        ] },
        { cue: 'Reprends l’année de fondation et conjugue gründen au prétérit.', sentence: '___ ___ Dunant mit vier anderen Männern ein Komitee.', gaps: [
          { answer: '1863', hint: 'Cherche le mot-clé Gründung.' },
          { answer: 'gründete', hint: 'Ajoute -ete au radical gründ-.' },
        ] },
        { cue: 'Quelle organisation est issue du comité ? Écris le nom complet avec l’article ou utilise le sigle avec l’article.', sentence: 'Aus diesem Komitee entstand ___.', gaps: [
          { answer: 'das Internationale Komitee vom Roten Kreuz', hint: 'Relis la ligne de 1863. Le sigle est aussi accepté.', variants: ['das IKRK'] },
        ] },
        { cue: 'Complète avec bekommen au prétérit et le nom allemand du prix.', sentence: '1901 ___ Dunant den ___.', gaps: [
          { answer: 'bekam', hint: 'Prends la forme irrégulière donnée dans le rappel.' },
          { answer: 'Friedensnobelpreis', hint: 'Le mot composé commence par Frieden.' },
        ] },
        { cue: 'Avec qui partage-t-il le prix ? Écris le prénom et le nom.', sentence: 'Dunant teilte den Preis mit ___.', gaps: [
          { answer: 'Frédéric Passy', hint: 'Lis la fin de la dernière ligne de la fiche.', variants: ['Frederic Passy'] },
        ] },
      ],
    },
  },
];
