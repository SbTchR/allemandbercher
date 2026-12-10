import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/9h-k7';

export const chapterSevenPractice: ChapterPart[] = [
  {
    id: 'freundschaft',
    menuLabel: 'Amitié',
    titleDe: 'Was wir zusammen machen',
    titleFr: 'Raconter une amitié',
    image: `${illustrations}/freundschaft.webp`,
    kursbuch: 'ex. 1 p. 61',
    arbeitsbuch: 'ex. 1 p. 61 et ex. 9a p. 65',
    objective: 'Tu présentes un ami ou une amie et tu dis comment vous vous êtes rencontrés et ce que vous faites ensemble.',
    rule: {
      title: 'Présenter une amitié en quelques phrases',
      explanation: 'Commence par le prénom. Dis ensuite où tu as rencontré cette personne, puis passe à wir pour parler de ce que vous faites ensemble. Avec kennengelernt, utilise ihn pour un ami et sie pour une amie.',
      examples: [
        { rows: [
          { label: 'Présenter une amie', cells: ['Meine beste Freundin heisst Aylin.'] },
          { label: 'Raconter la rencontre', cells: [
            'Ich habe', { text: 'sie', label: 'Je parle d’Aylin', tone: 'accusative' },
            'in der Schule', { text: 'kennengelernt.', label: 'Participe à la fin', tone: 'verb' },
          ] },
          { label: 'Dire ce qu’on fait ensemble', cells: ['Wir spielen zusammen Tischtennis.'] },
          { label: 'Nommer ce qu’on partage', cells: ['Unser Freundschaftssymbol ist ein Armband.'] },
        ] },
      ],
      links: [{ label: 'Les pronoms personnels', href: '/theorie/grammaire/les-pronoms-personnels/' }],
    },
    exercise: {
      title: 'Deux portraits d’amitié',
      instruction: 'Lis les portraits. Complète les phrases en te plaçant du point de vue indiqué.',
      context: [
        { label: 'Hana über Selma', text: 'Selma ist meine beste Freundin. Ich habe sie vor zwei Jahren beim Tanzen kennengelernt. Wir kennen uns seit zwei Jahren. Am Mittwoch tanzen wir zusammen. Unser Lied heisst «Sterne». Wir tragen gleiche Armbänder.' },
        { label: 'Nino über Yan', text: 'Yan ist mein bester Freund. Ich habe ihn in der Schule kennengelernt. Am Freitag spielen wir Fussball. Yan ist jetzt in Bern. Am Sonntag telefonieren wir oft. Dann erzählen wir, was wir am Wochenende machen.' },
      ],
      items: [
        { cue: 'Hana présente son amie. Complète la formule avant Freundin.', sentence: '___ Freundin heisst Selma.', gaps: [
          { answer: 'Meine beste', hint: 'Freundin est féminin. Utilise le possessif « ma » et l’adjectif « meilleure ».' },
        ] },
        { cue: 'Où les deux amies se sont-elles rencontrées ? Reprends l’activité avec beim.', sentence: 'Hana hat Selma ___ kennengelernt.', gaps: [
          { answer: 'beim Tanzen', hint: 'Hana nomme l’activité juste avant kennengelernt dans son portrait.' },
        ] },
        { cue: 'Hana raconte la rencontre. Remplace le prénom de Selma par un pronom et retrouve le participe.', sentence: 'Ich habe ___ beim Tanzen ___.', gaps: [
          { answer: 'sie', hint: 'Hana parle de son amie. Après kennenlernen, reprends Selma par le pronom féminin à l’accusatif.' },
          { answer: 'kennengelernt', variants: ['kennen gelernt'], hint: 'Reprends le participe final du portrait qui signifie « fait connaissance ».' },
        ] },
        { cue: 'Hana parle au nom des deux filles. Depuis combien de temps se connaissent-elles ?', sentence: 'Wir kennen uns seit ___.', gaps: [
          { answer: 'zwei Jahren', variants: ['2 Jahren'], hint: 'Après seit, reprends la durée indiquée dans le portrait.' },
        ] },
        { cue: 'Que font les deux amies le mercredi ? Complète le verbe puis le mot « ensemble ».', sentence: 'Am Mittwoch ___ wir ___.', gaps: [
          { answer: 'tanzen', hint: 'Cherche ce que les deux amies font le mercredi dans le portrait de Hana.' },
          { answer: 'zusammen', variants: ['gemeinsam', 'miteinander'], hint: 'Le mot indique que Selma et Hana font l’activité toutes les deux.' },
        ] },
        { cue: 'Quel est leur signe d’amitié ? Reprends le nom des objets que les deux amies portent.', sentence: 'Die beiden Freundinnen tragen gleiche ___.', gaps: [
          { answer: 'Armbänder', hint: 'Dans le portrait, cherche l’objet qu’on porte au poignet. Il est au pluriel.' },
        ] },
        { cue: 'Quel est le titre de leur chanson ? Parle comme Hana, au nom des deux amies.', sentence: '___ Lied heisst «___».', gaps: [
          { answer: 'Unser', hint: 'Le sujet désigne leur chanson commune. Emploie le possessif de wir avec das Lied.' },
          { answer: 'Sterne', hint: 'Repère le titre qui vient après heisst.' },
        ] },
        { cue: 'Nino présente Yan. Complète la formule avant Freund.', sentence: '___ Freund heisst Yan.', gaps: [
          { answer: 'Mein bester', hint: 'Freund est masculin. Emploie le possessif « mon » et l’adjectif « meilleur ».' },
        ] },
        { cue: 'Nino raconte leur rencontre. Remplace Yan par un pronom et précise le lieu.', sentence: 'Ich habe ___ ___ kennengelernt.', gaps: [
          { answer: 'ihn', hint: 'Après kennenlernen, Yan est repris par le pronom masculin à l’accusatif.' },
          { answer: 'in der Schule', variants: ['an der Schule'], hint: 'Reprends, avec son article, le lieu où Nino a fait sa connaissance.' },
        ] },
        { cue: 'C’est vendredi. Quel sport font-ils ensemble ?', sentence: 'Am Freitag spielen Nino und Yan ___.', gaps: [
          { answer: 'Fussball', hint: 'Cherche le sport cité après spielen.' },
        ] },
        { cue: 'Comment gardent-ils le contact le dimanche ? Écris le verbe qu’emploie Nino.', sentence: 'Am Sonntag ___ wir oft.', gaps: [
          { answer: 'telefonieren', hint: 'Cherche le verbe qui dit qu’ils se parlent au téléphone.' },
        ] },
      ],
    },
  },
  {
    id: 'party',
    menuLabel: 'Après la fête',
    titleDe: 'Was zeigen die Fotos?',
    titleFr: 'Vérifier le récit de la fête',
    image: `${illustrations}/party.webp`,
    kursbuch: 'ex. 2 p. 62',
    arbeitsbuch: 'ex. 2 p. 62',
    objective: 'Tu compares un message aux photos pour dire ce qui correspond, ce qui est contredit et ce qui reste à vérifier.',
    rule: {
      title: 'Comparer une affirmation à un détail visible',
      explanation: 'Dans le message, repère qui fait quoi. Dans la photo, retrouve les mêmes personnes et observe leur action. Si le détail contredit le message, tu peux dire Das stimmt nicht et corriger la phrase avec doch.',
      examples: [
        { label: 'Vérifier une affirmation', rows: [
          { label: 'Ce que dit le message', cells: ['Téo hat nicht gespielt.'] },
          { label: 'Ce que montre la photo', cells: ['Téo spielt Tischfussball.'] },
          { label: 'Ce que je peux répondre', cells: ['Das stimmt nicht. Téo hat', { text: 'doch', label: 'Mot qui contredit' }, 'gespielt.'] },
        ] },
        { label: 'Exprimer une supposition', rows: [
          { label: 'Ce qui est visible', cells: ['Zwei Schüler warten vor der Tür.'] },
          { label: 'Ce que j’imagine', cells: [{ text: 'Vielleicht', label: 'Peut-être' }, 'warten sie auf den Bus.'] },
        ], note: 'Utilise vielleicht quand le détail ne suffit pas à vérifier ton idée.' },
      ],
    },
    exercise: {
      title: 'Deux photos et deux messages',
      instruction: 'Compare les messages aux photos. Complète les phrases avec les indices.',
      supportImage: {
        src: `${illustrations}/party-planche.webp`,
        alt: 'À gauche, Nora en jaune et Malik en bleu dansent ensemble. À droite, Nora et Malik portent chacun une chaise vers une pile de chaises.',
        caption: 'Photo 1 à gauche et photo 2 à droite. Nora est en jaune et Malik en bleu.',
        width: 960,
        height: 640,
      },
      context: [
        { label: 'Maliks Nachricht', text: 'Die Party war am Freitag im Jugendzentrum. Ich habe mit Jana Karten gespielt. Nora hat nicht getanzt. Am Schluss habe ich allein aufgeräumt. Um neun war Schluss.' },
        { label: 'Janas Nachricht', text: 'Ich bin erst um acht gekommen. Da gab es noch Musik. Um neun habe ich den Bus nach Hause genommen.' },
      ],
      items: [
        { cue: 'Où la fête s’est-elle passée selon Malik ?', sentence: 'Die Party war im ___.', gaps: [
          { answer: 'Jugendzentrum', hint: 'Cherche le lieu, après im, dans la première phrase de Malik.' },
        ] },
        { cue: 'Que dit Malik sur Nora ? Reprends les mots du message avant getanzt.', sentence: 'Malik schreibt: «Nora hat ___ getanzt.»', gaps: [
          { answer: 'nicht', hint: 'Repère le petit mot qui rend l’affirmation négative.' },
        ] },
        { cue: 'La première photo contredit le message sur Nora. Quel mot allemand permet de répondre « mais si » dans cette phrase ?', sentence: 'Auf Foto 1 sieht man es: Nora hat ___ getanzt.', gaps: [
          { answer: 'doch', hint: 'L’exemple de Téo montre quel mot permet de contredire hat nicht gespielt.' },
        ] },
        { cue: 'Qui danse aux côtés de Nora ? Utilise les vêtements pour l’identifier.', sentence: 'Nora tanzt auf Foto 1 mit ___.', gaps: [
          { answer: 'Malik', hint: 'Lis la légende pour identifier la personne en bleu.' },
        ] },
        { cue: 'Reprends la version de Malik. Quel mot indique qu’il aurait rangé sans aide ?', sentence: 'Malik schreibt, er hat ___ aufgeräumt.', gaps: [
          { answer: 'allein', variants: ['alleine'], hint: 'Ce mot, placé avant aufgeräumt, signifie « seul ».' },
        ] },
        { cue: 'Que portent Nora et Malik sur la deuxième photo ? Écris le pluriel de der Stuhl.', sentence: 'Auf Foto 2 tragen Nora und Malik ___.', gaps: [
          { answer: 'Stühle', hint: 'Au pluriel, Stuhl prend un tréma sur le u et un e à la fin.' },
        ] },
        { cue: 'Quel mot signifie « ensemble » et corrige la version où Malik dit avoir rangé seul ?', sentence: 'Die beiden haben ___ aufgeräumt.', gaps: [
          { answer: 'zusammen', variants: ['gemeinsam', 'miteinander'], hint: 'Sur la deuxième photo, les deux personnes donnent un coup de main.' },
        ] },
        { cue: 'Qui dit être arrivé seulement à huit heures ?', sentence: '___ ist erst um acht gekommen.', gaps: [
          { answer: 'Jana', hint: 'Cherche la personne qui écrit Ich bin erst um acht gekommen.' },
        ] },
        { cue: 'D’après Jana, qu’entendait-on encore à son arrivée ?', sentence: 'Um acht gab es noch ___.', gaps: [
          { answer: 'Musik', hint: 'Le mot se trouve après noch dans le message de Jana.' },
        ] },
        { cue: 'Comment Jana est-elle rentrée ? Reprends le moyen de transport.', sentence: 'Sie hat um neun den ___ nach Hause genommen.', gaps: [
          { answer: 'Bus', hint: 'Après den, son message indique ce qu’elle a pris pour rentrer.' },
        ] },
        { cue: 'Les photos ne montrent pas la partie de cartes. Introduis cette idée comme une possibilité avec le mot du rappel.', sentence: '___ haben Malik und Jana auch Karten gespielt.', gaps: [
          { answer: 'Vielleicht', variants: ['Eventuell', 'Möglicherweise'], hint: 'Le mot allemand du rappel correspond à « peut-être ».' },
        ] },
      ],
    },
  },
  {
    id: 'partizipien',
    menuLabel: 'Participes',
    titleDe: 'Vom Infinitiv zum Partizip',
    titleFr: 'Retrouver les participes irréguliers',
    image: `${illustrations}/partizipien.webp`,
    kursbuch: 'ex. 3–4 p. 63',
    arbeitsbuch: 'ex. 2c p. 62 et ex. 5 p. 63, bilan ex. 5 p. 68',
    objective: 'Tu retrouves les participes irréguliers du chapitre et tu sais où placer ge- avec une particule séparable.',
    rule: {
      title: 'Apprendre le participe en même temps que le verbe',
      explanation: 'La plupart des participes irréguliers de ce bloc se terminent en -en. La voyelle peut changer, comme dans schreiben → geschrieben. Apprends le verbe et son participe ensemble pour retrouver cette forme de mémoire.',
      table: {
        caption: 'Observe ce qui change',
        columns: ['Infinitif', 'Participe'],
        rows: [
          ['schreiben', { text: 'geschrieben', tone: 'verb' }],
          ['sehen', { text: 'gesehen', tone: 'verb' }],
          ['anrufen', { text: 'angerufen', tone: 'verb' }],
          ['wegrennen', { text: 'weggerannt', tone: 'verb' }],
        ],
      },
      examples: [
        { label: 'Placer ge-', rows: [
          { label: 'Au début du verbe', cells: [{ text: 'ge + sehen → gesehen', tone: 'verb' }] },
          { label: 'Après la particule an-', cells: [{ text: 'an + ge + rufen → angerufen', tone: 'verb' }] },
          { label: 'Après la particule weg-', cells: [{ text: 'weg + ge + rannt → weggerannt', tone: 'verb' }] },
        ], note: 'Avec wegrennen, la voyelle change aussi et la forme finit en -t. Garde weggerannt en mémoire comme un mot entier.' },
        { label: 'Réviser avec une carte', rows: [
          { label: 'Recto', cells: ['essen'] },
          { label: 'Verso', cells: [{ text: 'hat gegessen', label: 'Auxiliaire et participe', tone: 'verb' }] },
          { label: 'Phrase pour se tester', cells: ['Ich habe mit Mina Pizza gegessen.'] },
        ], note: 'Cache le verso et essaie de dire les deux mots avant de vérifier. Essaie ensuite de les placer dans une phrase.' },
      ],
      links: [{ label: 'Les participes au parfait', href: '/theorie/conjugaison/passe-compose/' }],
    },
    exercise: {
      title: 'Les souvenirs de Zoé',
      instruction: 'Complète au parfait. Quand l’infinitif manque, retrouve d’abord l’action grâce au contexte.',
      context: [
        { label: 'Am Nachmittag', text: 'Zoé sieht Levin vor dem Kino. Sie spricht mit ihm. Ihr Bus kommt, und Zoé rennt schnell weg.' },
        { label: 'Zu Hause', text: 'Zoé isst mit ihrer Schwester Nudeln. Danach ruft sie Levin an. Die beiden sehen später zu Hause fern.' },
        { label: 'Am nächsten Tag', text: 'Zoé schreibt in ihr Tagebuch. Sie erzählt auch von einem Freund: Er sagt, er ist krank. Aber er ist beim Fussball. Er sagt die Wahrheit nicht.' },
      ],
      items: [
        { cue: 'L’auxiliaire est déjà écrit. Transforme schreiben.', sentence: 'Ich habe einen Brief an meine Freundin ___.', gaps: [
          { answer: 'geschrieben', hint: 'Repère dans le tableau le participe de schreiben. Il a un i suivi de e.' },
        ] },
        { cue: 'Transforme l’infinitif sehen.', sentence: 'Wir haben gestern im Kino einen lustigen Film ___.', gaps: [
          { answer: 'gesehen', hint: 'Dans le tableau, la voyelle de sehen reste la même.' },
        ] },
        { cue: 'Transforme anrufen. La particule reste attachée au participe.', sentence: 'Kim hat mich nach der Party ___.', gaps: [
          { answer: 'angerufen', hint: 'Dans ce participe, le petit ge- se place entre an- et rufen.' },
        ] },
        { cue: 'Le dîner est terminé. Forme le participe du verbe essen.', sentence: 'Ihr habt eure Pizza schon ___.', gaps: [
          { answer: 'gegessen', hint: 'Rappelle-toi le verso de la carte. Le participe commence par geg-.' },
        ] },
        { cue: 'Zoé retrouve Levin et échange quelques mots. Reprends le verbe de la note au parfait.', sentence: 'Ich habe vor dem Kino mit Levin ___.', gaps: [
          { answer: 'gesprochen', hint: 'Pars de sprechen. Dans le participe de ce verbe, le e devient o.' },
        ] },
        { cue: 'Son bus arrive. Reprends le verbe séparable de la note qui montre qu’elle s’éloigne en courant.', sentence: 'Mein Bus ist gekommen. Ich bin schnell ___.', gaps: [
          { answer: 'weggerannt', hint: 'Pars de wegrennen. Garde weg- au début et transforme rennen en gerannt.' },
        ] },
        { cue: 'Que mange Zoé avec sa sœur ? Complète l’aliment et le participe du verbe du récit.', sentence: 'Ich habe mit meiner Schwester ___ ___.', gaps: [
          { answer: 'Nudeln', hint: 'La note Zu Hause nomme le plat juste après isst.' },
          { answer: 'gegessen', hint: 'Isst est une forme de essen. Retrouve son participe.' },
        ] },
        { cue: 'Zoé et Levin regardent la télévision plus tard. Transforme le verbe séparable de la note.', sentence: 'Wir haben später zu Hause ___.', gaps: [
          { answer: 'ferngesehen', hint: 'Pars de fernsehen. Le participe retient fern- avant la forme de sehen.' },
        ] },
        { cue: 'Le lendemain, Zoé raconte ce qu’elle a fait avec son journal. Écris le participe.', sentence: 'Ich habe in mein Tagebuch ___.', gaps: [
          { answer: 'geschrieben', hint: 'Qu’est-ce que Zoé fait dans son journal ? Transforme schreibt en retrouvant son infinitif.' },
        ] },
        { cue: 'Son ami ne dit pas la vérité. Complète avec le participe de lügen.', sentence: 'Er war nicht krank. Er hat ___.', gaps: [
          { answer: 'gelogen', hint: 'Avec lügen, le ü de l’infinitif devient o dans le participe.' },
        ] },
      ],
    },
  },
  {
    id: 'hilfsverben',
    menuLabel: 'Haben ou sein',
    titleDe: 'Was ist gestern passiert?',
    titleFr: 'Choisir l’auxiliaire au parfait',
    image: `${illustrations}/hilfsverben.webp`,
    kursbuch: 'ex. 5–6 p. 63',
    arbeitsbuch: 'ex. 3–4 p. 63 et ex. 6 p. 64',
    objective: 'Tu choisis et conjugues haben ou sein pour raconter des activités et des déplacements au parfait.',
    rule: {
      title: 'Choisir entre haben et sein',
      explanation: 'La plupart des verbes de ce chapitre prennent haben. Pour les déplacements avec gehen, fahren, kommen et wegrennen, utilise sein. Retiens aussi ist geblieben, ist gewesen et ist passiert.',
      steps: [
        { label: 'Choisis l’auxiliaire.', text: 'Pars de l’infinitif. Compare spielen avec gehen, puis vérifie les formes particulières du tableau.' },
        { label: 'Accorde l’auxiliaire au sujet.', text: 'Avec ich, écris habe ou bin. Avec wir, écris haben ou sind. Le participe vient à la fin.' },
      ],
      table: {
        caption: 'Trois situations à reconnaître',
        columns: ['Situation', 'Exemples au parfait'],
        rows: [
          [{ text: 'Une activité', lang: 'fr' }, { text: 'hat gespielt · hat gegessen', tone: 'verb' }],
          [{ text: 'Un déplacement', lang: 'fr' }, { text: 'ist gegangen · ist gefahren', tone: 'verb' }],
          [{ text: 'Des formes à retenir', lang: 'fr' }, { text: 'ist geblieben · ist gewesen · ist passiert', tone: 'verb' }],
        ],
      },
      examples: [
        { rows: [
          { label: 'Une activité au parc', cells: [
            { text: 'Im Park', label: 'Lieu', tone: 'tail' },
            { text: 'haben', label: 'Auxiliaire', tone: 'verb' }, 'wir Fussball',
            { text: 'gespielt.', label: 'Participe', tone: 'verb' },
          ] },
          { label: 'Un trajet vers le parc', cells: [
            { text: 'Am Nachmittag', label: 'Moment', tone: 'time' },
            { text: 'sind', label: 'Auxiliaire', tone: 'verb' }, 'wir in den Park',
            { text: 'gegangen.', label: 'Participe', tone: 'verb' },
          ] },
        ] },
      ],
      links: [
        { label: 'Les auxiliaires au parfait', href: '/theorie/conjugaison/passe-compose/' },
        { label: 'Placer les deux verbes au parfait', href: '/theorie/syntaxe/les-phrases-au-passe-compose/' },
      ],
    },
    exercise: {
      title: 'Un samedi qui change de programme',
      instruction: 'Complète l’auxiliaire conjugué ou le participe à partir des indices.',
      context: [
        { label: '14 Uhr', text: 'Lea und Mira fahren mit dem Velo zum Sportplatz. Sie warten dort auf Amin.' },
        { label: '14.10 Uhr', text: 'Amin schreibt eine Nachricht. Er hat Kopfweh und bleibt zu Hause.' },
        { label: '14.30 Uhr', text: 'Salma kommt zum Sportplatz. Die drei spielen zusammen Fussball.' },
        { label: '17 Uhr', text: 'Amin sieht zu Hause einen Film. Lea und Mira essen in der Stadt eine Pizza. Danach gehen sie zu Fuss nach Hause.' },
      ],
      items: [
        { cue: 'Au début de l’après-midi, Lea et Mira se déplacent à vélo. Conjugue l’auxiliaire.', sentence: 'Lea und Mira ___ mit dem Velo zum Sportplatz gefahren.', gaps: [
          { answer: 'sind', hint: 'Fahren indique un déplacement ici. Conjugue sein avec elles deux.' },
        ] },
        { cue: 'Lea et Mira racontent ce qu’elles ont fait en arrivant. Complète au parfait avec warten.', sentence: 'Wir ___ dort auf Amin ___.', gaps: [
          { answer: 'haben', hint: 'Warten se construit avec haben. Le sujet est wir.' },
          { answer: 'gewartet', hint: 'C’est un participe régulier avec ge- et -et après wart-.' },
        ] },
        { cue: 'Comment Amin fait-il passer le message ? Retrouve le verbe du récit et mets-le au parfait.', sentence: 'Amin ___ eine Nachricht ___.', gaps: [
          { answer: 'hat', hint: 'Schreiben se construit avec haben. Amin correspond à er.' },
          { answer: 'geschrieben', hint: 'La note de 14 h 10 emploie schreibt. Au participe, le groupe ei devient ie.' },
        ] },
        { cue: 'Amin parle de lui. Il est resté à la maison. Utilise bleiben au parfait.', sentence: 'Ich ___ zu Hause ___.', gaps: [
          { answer: 'bin', hint: 'Bleiben se construit avec sein. Le sujet est ich.' },
          { answer: 'geblieben', hint: 'Le participe de bleiben utilise ie et se termine en -en.' },
        ] },
        { cue: 'Qui arrive ensuite ? Complète l’auxiliaire et le prénom en respectant l’ordre après le moment.', sentence: 'Um halb drei ___ gekommen.', gaps: [
          { answer: 'ist Salma', hint: 'Le groupe de temps occupe déjà la première place. Mets l’auxiliaire de kommen, puis le prénom.' },
        ] },
        { cue: 'Lea dit où elle était avec les autres. Complète la forme du parfait de sein qui manque.', sentence: 'Wir ___ um halb drei auf dem Sportplatz gewesen.', gaps: [
          { answer: 'sind', hint: 'Gewesen est le participe de sein et son auxiliaire est aussi sein.' },
        ] },
        { cue: 'Réponse des trois joueurs. Retrouve l’activité de 14 h 30 et complète avec le participe.', sentence: 'Wir haben zusammen Fussball ___.', gaps: [
          { answer: 'gespielt', hint: 'Il s’agit de spielen, un verbe régulier.' },
        ] },
        { cue: 'Amin dit à Lea ce qu’il a regardé. Mets sehen au parfait à la première personne.', sentence: 'Ich ___ zu Hause einen Film ___.', gaps: [
          { answer: 'habe', hint: 'Sehen se construit avec haben. Le sujet est ich.' },
          { answer: 'gesehen', hint: 'Le participe de sehen garde la voyelle du verbe et commence par ge-.' },
        ] },
        { cue: 'Quel auxiliaire associer à gegessen ? Conjugue-le avec le sujet.', sentence: 'In der Stadt ___ Lea und Mira eine Pizza gegessen.', gaps: [
          { answer: 'haben', hint: 'Essen se construit avec haben. Ici, le sujet est au pluriel.' },
        ] },
        { cue: 'Le trajet à pied termine l’après-midi. Mets gehen au parfait.', sentence: 'Danach ___ sie zu Fuss nach Hause ___.', gaps: [
          { answer: 'sind', hint: 'Gehen marque un déplacement. Le pronom sie reprend Lea et Mira.' },
          { answer: 'gegangen', hint: 'Le participe de gehen contient gangen après ge-.' },
        ] },
        { cue: 'Mira demande ce qui s’est passé. Écris l’auxiliaire de passieren.', sentence: 'Was ___ heute bei euch passiert?', gaps: [
          { answer: 'ist', hint: 'Passieren fait partie des formes du tableau avec sein.' },
        ] },
        { cue: 'Lea demande à ses deux amis ce qu’ils ont fait. Respecte l’ordre d’une question oui/non.', sentence: '___ ihr am Samstag auch Fussball gespielt?', gaps: [
          { answer: 'Habt', hint: 'Une question oui/non commence par l’auxiliaire. Utilise haben avec ihr.' },
        ] },
      ],
    },
  },
  {
    id: 'lied',
    menuLabel: 'Chanson',
    titleDe: 'Ein Lied über Freundschaft',
    titleFr: 'Comprendre une chanson sur l’amitié',
    image: `${illustrations}/lied.webp`,
    kursbuch: 'ex. 7 p. 64',
    arbeitsbuch: 'ex. 2 p. 68 (bilan, réemploi des activités)',
    objective: 'Tu retrouves la même idée dans deux formulations et tu réutilises les expressions du chapitre sur l’amitié.',
    rule: {
      title: 'Retrouver une idée dans un texte de chanson',
      explanation: 'Pour retrouver une idée, cherche une action, un lieu ou un sentiment qui correspond. Une reformulation peut changer le sujet ou les mots. Vérifie toujours que la personne et la situation restent les mêmes.',
      examples: [
        { label: 'Reconnaître la même idée', rows: [
          { label: 'Ce que dit la strophe', cells: ['Ich erzähle dir von meinem Tag. Du hörst mir zu.'] },
          { label: 'L’idée reformulée', cells: ['Meine Freundin hört zu, wenn ich etwas erzähle.'] },
          { label: 'L’indice commun', cells: [{ text: 'zuhören', label: 'Écouter', tone: 'verb' }] },
        ] },
        { label: 'Reprendre une expression', rows: [
          { label: 'Dire où on se retrouve', cells: ['Wir treffen uns oft im Schwimmbad.'] },
          { label: 'Dire ce qu’on aime faire à deux', cells: ['Ohne meinen Freund macht Schwimmen keinen Spass.'] },
          { label: 'Parler d’une amie', cells: ['Ohne meine Freundin macht Schwimmen keinen Spass.'] },
        ], note: 'Après ohne, utilise l’accusatif. Mein Freund devient meinen Freund. Meine Freundin garde la même forme.' },
      ],
      links: [{ label: 'Les cas et l’accusatif', href: '/theorie/grammaire/les-cas-theorie-de-base/' }],
    },
    exercise: {
      title: 'Das Lied vom leeren Platz',
      instruction: 'Lis le texte original de la chanson. Retrouve les indices et complète.',
      context: [
        { label: 'Strophe A', text: 'Im Bus sitzt du oft neben mir. Wenn du fehlst, ist der Platz leer. Ohne dich macht die Fahrt keinen Spass.' },
        { label: 'Strophe B', text: 'Nach der Schule treffen wir uns im Park. Wir hören unser Lied und lachen viel. Du hörst mir auch zu, wenn ich traurig bin.' },
        { label: 'Strophe C', text: 'Manchmal haben wir Streit. Dann sprechen wir darüber. Am nächsten Tag spielen wir wieder zusammen.' },
      ],
      items: [
        { cue: 'Dans quel véhicule la personne qui chante retrouve-t-elle son amie ?', sentence: 'Die beiden sitzen oft zusammen im ___.', gaps: [
          { answer: 'Bus', hint: 'Au début de la strophe A, le véhicule vient juste après im.' },
        ] },
        { cue: 'Comment est la place à côté de la personne qui chante quand son amie manque ?', sentence: 'Wenn die Freundin fehlt, ist der Platz ___.', gaps: [
          { answer: 'leer', variants: ['frei'], hint: 'La strophe A décrit une place où personne n’est assis.' },
        ] },
        { cue: 'Dans la strophe A, par quoi remplace-t-on « ohne meine Freundin » quand on parle directement à la personne ?', sentence: 'Ohne ___ macht die Fahrt keinen Spass.', gaps: [
          { answer: 'dich', hint: 'Après ohne, le pronom qui désigne la personne à qui tu parles est à l’accusatif.' },
        ] },
        { cue: 'À quel moment les deux amies se retrouvent-elles au parc ?', sentence: 'Sie treffen sich ___ im Park.', gaps: [
          { answer: 'nach der Schule', variants: ['nach Schulschluss', 'nach dem Unterricht'], hint: 'La strophe B situe le rendez-vous après les cours.' },
        ] },
        { cue: 'Parle au nom des deux amies. Reprends « se retrouver » avec le verbe de la strophe B et le pronom de wir.', sentence: 'Wir ___ ___ oft im Park.', gaps: [
          { answer: 'treffen', hint: 'Repère le verbe placé avant wir après le repère de temps.' },
          { answer: 'uns', hint: 'Quel petit mot du texte accompagne wir et treffen ?' },
        ] },
        { cue: 'Quel verbe à particule dit qu’une amie écoute l’autre dans la strophe B ? Réemploie-le dans une autre situation.', sentence: 'Wenn Ela traurig ist, ___ Mina ihr ___.', gaps: [
          { answer: 'hört', hint: 'Pars de zuhören. Le verbe conjugué vient après le groupe avec wenn.' },
          { answer: 'zu', hint: 'Dans zuhören, la particule se place à la fin.' },
        ] },
        { cue: 'Que font ensemble les deux amies après un désaccord ? Écris le mot allemand qui indique qu’elles recommencent à jouer.', sentence: 'Am nächsten Tag spielen sie ___ zusammen.', gaps: [
          { answer: 'wieder', hint: 'Après spielen, cherche le mot qui signifie « de nouveau ».' },
        ] },
        { cue: 'Reprends le mot de la strophe C qui désigne le désaccord.', sentence: 'Auch gute Freundinnen haben manchmal ___.', gaps: [
          { answer: 'Streit', hint: 'Le mot de la strophe C signifie « dispute ».' },
        ] },
        { cue: 'Change le modèle pour parler de « mon ami ». Écris seulement le groupe après ohne.', sentence: 'Ohne ___ macht die Reise keinen Spass.', gaps: [
          { answer: 'meinen Freund', hint: 'Après ohne, le masculin mein Freund prend -en au possessif.' },
        ] },
        { cue: 'Parle maintenant de « mon amie ». Utilise le même modèle.', sentence: 'Ohne ___ macht Fussball keinen Spass.', gaps: [
          { answer: 'meine Freundin', hint: 'Au féminin, le groupe garde la même forme après ohne.' },
        ] },
      ],
    },
  },
  {
    id: 'eigenschaften',
    menuLabel: 'Qualités',
    titleDe: 'Wie sind gute Freunde?',
    titleFr: 'Décrire une personne et ses qualités',
    image: `${illustrations}/eigenschaften.webp`,
    kursbuch: 'ex. 8–11 p. 65',
    arbeitsbuch: 'ex. 7 p. 64 et ex. 8–9 p. 65',
    objective: 'Tu identifies une qualité à partir d’un comportement, retrouves son contraire et lis les résultats d’un sondage.',
    rule: {
      title: 'Associer une qualité, un indice et son contraire',
      explanation: 'Pour choisir un adjectif, repère ce que la personne fait. Quelqu’un qui sait attendre est geduldig. Pour retenir son contraire, apprends la paire geduldig et ungeduldig. Certaines paires, comme mutig et feige, utilisent deux mots différents.',
      table: {
        caption: 'Quelques paires utiles du chapitre',
        columns: ['Adjectif', 'Contraire'],
        rows: [
          ['ehrlich', 'unehrlich'],
          ['pünktlich', 'unpünktlich'],
          ['geduldig', 'ungeduldig'],
          ['mutig', 'feige'],
          ['lustig', 'traurig'],
        ],
      },
      examples: [
        { label: 'Interpréter un comportement', rows: [
          { label: 'Ce que la personne fait', cells: ['Lina sagt immer die Wahrheit.'] },
          { label: 'La qualité', cells: ['Lina ist', { text: 'ehrlich.', label: 'Honnête' }] },
          { label: 'Dire pourquoi on l’apprécie', cells: [
            'Ich mag sie, weil sie ehrlich', { text: 'ist.', label: 'Verbe à la fin après weil', tone: 'verb' },
          ] },
        ] },
        { label: 'Lire un résultat de sondage', rows: [
          { label: 'Résultats', cells: ['ehrlich: 45 % · geduldig: 30 % · sportlich: 25 %'] },
          { label: 'La qualité la plus citée', cells: ['Die meisten sagen: «Ein Freund muss ehrlich sein.»'] },
          { label: 'Indiquer un chiffre', cells: ['30 Prozent sagen: «Ein Freund muss geduldig sein.»'] },
        ], note: 'Die meisten désigne le groupe qui a le plus de réponses. Cherche le chiffre le plus élevé.' },
      ],
      links: [{ label: 'Donner une raison avec weil', href: '/theorie/syntaxe/weil/' }],
    },
    exercise: {
      title: 'Un portrait à partir d’indices',
      instruction: 'Trouve l’adjectif de chaque situation, puis complète les phrases sur le sondage.',
      context: [
        { label: 'Wichtige Eigenschaften', text: 'In der 9B hat jede Person eine Eigenschaft gewählt.' },
        { label: 'Die Ergebnisse', text: 'ehrlich: 35 % · geduldig: 25 % · lustig: 20 % · pünktlich: 15 % · sportlich: 5 %' },
      ],
      items: [
        { cue: 'Lea a cassé un stylo et le dit. Utilise l’adjectif du chapitre pour dire qu’elle dit la vérité.', sentence: 'Lea ist ___. Sie sagt: «Das war ich.»', gaps: [
          { answer: 'ehrlich', variants: ['aufrichtig'], hint: 'Cherche le contraire de unehrlich dans le tableau.' },
        ] },
        { cue: 'Amin explique lentement le jeu trois fois. Il sait attendre, même quand ça dure.', sentence: 'Amin ist ___. Er kann ohne Stress warten.', gaps: [
          { answer: 'geduldig', hint: 'Le rappel associe l’idée de savoir attendre à cet adjectif.' },
        ] },
        { cue: 'Pour le rendez-vous de 16 h, Mira est arrivée à 16 h 20. Utilise le contraire de pünktlich.', sentence: 'Heute ist Mira ___. Sie kommt zwanzig Minuten zu spät.', gaps: [
          { answer: 'unpünktlich', hint: 'Ajoute le préfixe de sens contraire à pünktlich.' },
        ] },
        { cue: 'Nino a peur de parler devant la classe, mais il se lance. Écris le contraire de feige.', sentence: 'Nino spricht trotzdem vor der Klasse. Das ist ___.', gaps: [
          { answer: 'mutig', hint: 'Dans cette paire, le contraire se forme avec un autre mot que feige.' },
        ] },
        { cue: 'Lise fait toujours rire ses camarades. Utilise l’adjectif du chapitre.', sentence: 'Ich muss immer lachen, wenn Lise erzählt. Sie ist ___.', gaps: [
          { answer: 'lustig', variants: ['witzig'], hint: 'Le premier verbe de la phrase, lachen, t’aide à retrouver l’adjectif qui signifie « drôle ».' },
        ] },
        { cue: 'Yan explique les règles à tout le monde et les applique de la même manière. Complète avec le contraire de unfair.', sentence: 'Für alle gelten dieselben Regeln. Yan spielt ___.', gaps: [
          { answer: 'fair', hint: 'Enlève le préfixe de sens contraire de unfair.' },
        ] },
        { cue: 'Après trois minutes, Sam demande déjà plusieurs fois si son ami arrive. Emploie le contraire de geduldig.', sentence: 'Sam ist heute ___.', gaps: [
          { answer: 'ungeduldig', hint: 'Le préfixe un- change le sens de geduldig.' },
        ] },
        { cue: 'Complète la formule du rappel pour dire « le plus grand nombre », puis indique la qualité la plus citée.', sentence: '___ sagen: «Ein guter Freund muss ___ sein.»', gaps: [
          { answer: 'Die meisten', hint: 'C’est la formule du rappel pour parler du groupe qui a le plus de réponses.' },
          { answer: 'ehrlich', hint: 'Choisis la qualité dont le pourcentage est le plus élevé dans les résultats.' },
        ] },
        { cue: 'Quel pourcentage a choisi geduldig ? Donne seulement le nombre.', sentence: '___ Prozent finden es wichtig, dass Freunde geduldig sind.', gaps: [
          { answer: '25', variants: ['fünfundzwanzig'], hint: 'Repère le pourcentage à côté de geduldig.' },
        ] },
        { cue: 'Quelle qualité est la moins citée dans le sondage ?', sentence: 'Nur fünf Prozent finden es wichtig, dass ihre Freunde ___ sind.', gaps: [
          { answer: 'sportlich', hint: 'Cherche dans les résultats la qualité associée au plus petit chiffre.' },
        ] },
        { cue: 'Applique le modèle avec weil. Reprends l’adjectif qui convenait à Lea et forme la fin de la phrase.', sentence: 'Ich mag Lea, weil sie ___.', gaps: [
          { answer: 'ehrlich ist', variants: ['aufrichtig ist'], hint: 'Lea dit la vérité. Après weil, le verbe conjugué se place à la fin.' },
        ] },
      ],
    },
  },
  {
    id: 'forum',
    menuLabel: 'Conseils',
    titleDe: 'Was kann ich tun?',
    titleFr: 'Comprendre et formuler un conseil',
    image: `${illustrations}/forum.webp`,
    kursbuch: 'ex. 12 p. 66',
    arbeitsbuch: 'ex. 10 p. 66 (réemploi des répliques)',
    objective: 'Tu relies les réponses d’un forum au problème posé et tu complètes une formule de conseil adaptée.',
    rule: {
      title: 'Relier chaque conseil au problème',
      explanation: 'Lis d’abord ce que la personne cherche ou aime faire. Dans chaque réponse, relève l’action proposée et le détail qui la rend utile. Du kannst présente une possibilité. Avec l’impératif, doch mal permet de suggérer d’essayer.',
      examples: [
        { label: 'Trier les réponses', rows: [
          { label: 'Le problème', cells: ['Ich kenne hier niemanden, aber ich spiele gern Tennis.'] },
          { label: 'L’action proposée', cells: ['Du kannst am Mittwoch beim Training mitmachen.'] },
          { label: 'Pourquoi cette idée ?', cells: [
            'Beim Tennis kann ich Leute treffen.', { text: 'L’activité lui plaît déjà.', lang: 'fr' },
          ] },
        ] },
        { label: 'Formuler un conseil', rows: [
          { label: 'Donner une possibilité', cells: [
            'Du', { text: 'kannst', label: 'Modal', tone: 'verb' },
            'am Mittwoch', { text: 'mitkommen.', label: 'Infinitif', tone: 'verb' },
          ] },
          { label: 'Inviter à essayer', cells: [
            { text: 'Komm', label: 'Impératif', tone: 'verb' }, 'doch mal ins Jugendzentrum!',
          ] },
          { label: 'Donner une idée de phrase', cells: ['Mach ein Kompliment. Sag: «Dein Rucksack gefällt mir.»'] },
        ] },
      ],
      links: [
        { label: 'Construire une phrase avec können', href: '/theorie/syntaxe/les-phrases-avec-verbe-de-modalite/' },
        { label: 'Former l’impératif', href: '/theorie/conjugaison/imperatif/' },
      ],
    },
    exercise: {
      title: 'Ein neuer Start',
      instruction: 'Lis le forum. Identifie les conseils et complète les réponses.',
      context: [
        { label: 'Lio · Frage', text: 'Ich bin seit drei Wochen in einer neuen Klasse. Hier kenne ich noch niemanden. Ich klettere gern. Wie kann ich Leute kennenlernen?' },
        { label: 'Mina · Antwort', text: 'Komm doch mal in die Kletterhalle. Am Dienstag trainieren wir dort. Du kannst mitmachen.' },
        { label: 'Anis · Antwort', text: 'Mach doch deiner Sitznachbarin ein Kompliment. Sag zum Beispiel: «Dein Schal steht dir gut.» Dann könnt ihr zusammen in die Pause gehen.' },
        { label: 'Nora · Antwort', text: 'Frag die anderen, ob sie Hilfe brauchen. Vielleicht versteht jemand eine Aufgabe in Mathe. Kannst du dann helfen?' },
      ],
      items: [
        { cue: 'Depuis combien de temps Lio est-il dans sa nouvelle classe ? Reprends la durée.', sentence: 'Lio ist seit ___ in seiner neuen Klasse.', gaps: [
          { answer: 'drei Wochen', variants: ['3 Wochen'], hint: 'Lis la première phrase du message de Lio.' },
        ] },
        { cue: 'Quel loisir de Lio rend la proposition de Mina particulièrement adaptée ?', sentence: 'Der Tipp von Mina passt, weil Lio gern ___.', gaps: [
          { answer: 'klettert', hint: 'Dans la question, Lio utilise ce verbe avec ich. Conjugue-le avec er.' },
        ] },
        { cue: 'Qui suggère de proposer de l’aide ?', sentence: 'Der Tipp mit den Matheaufgaben ist von ___.', gaps: [
          { answer: 'Nora', hint: 'Cherche le prénom associé à Hilfe et Mathe.' },
        ] },
        { cue: 'Qui suggère d’engager la conversation en disant quelque chose de gentil ?', sentence: '___ schlägt ein Kompliment vor.', gaps: [
          { answer: 'Anis', hint: 'Quel message contient un exemple de compliment sur une écharpe ?' },
        ] },
        { cue: 'Quel jour le groupe de Mina s’entraîne-t-il ?', sentence: 'Mina trainiert am ___ in der Kletterhalle.', gaps: [
          { answer: 'Dienstag', hint: 'Repère le jour annoncé dans la réponse de Mina.' },
        ] },
        { cue: 'Formule la possibilité de participer avec können et mitmachen.', sentence: 'Du ___ beim Training ___.', gaps: [
          { answer: 'kannst', hint: 'Conjugue können avec du.' },
          { answer: 'mitmachen', hint: 'Après un modal, l’action reste à l’infinitif, en un seul mot.' },
        ] },
        { cue: 'Suggère à Lio d’aller essayer. Utilise gehen à l’impératif, suivi du mot qui adoucit la suggestion avant mal.', sentence: '___ mal ins Jugendzentrum!', gaps: [
          { answer: 'Geh doch', variants: ['Gehe doch'], hint: 'Reprends la structure de Komm doch mal, en remplaçant le verbe par gehen.' },
        ] },
        { cue: 'Dans la réponse d’Anis, quel vêtement donne l’occasion de faire un compliment ?', sentence: 'Im Beispiel von Anis geht es um den ___.', gaps: [
          { answer: 'Schal', hint: 'Cherche le vêtement nommé dans la phrase entre guillemets.' },
        ] },
        { cue: 'Le conseil d’Anis est de faire un compliment. Complète l’impératif du verbe machen.', sentence: '___ doch deiner Sitznachbarin ein Kompliment!', gaps: [
          { answer: 'Mach', variants: ['Mache'], hint: 'Pour la consigne à une seule personne, commence par le verbe sans du.' },
        ] },
        { cue: 'La voisine a une difficulté en maths. Formule une proposition d’aide avec können et helfen.', sentence: '___ ich dir bei der Aufgabe ___?', gaps: [
          { answer: 'Kann', hint: 'Dans une question oui/non, commence par la forme de können avec ich.' },
          { answer: 'helfen', hint: 'Le verbe de l’action se place à la fin et reste à l’infinitif.' },
        ] },
        { cue: 'Lio explique son but. Il veut faire la connaissance de personnes de sa classe. Complète l’infinitif.', sentence: 'Ich möchte die anderen in meiner Klasse ___.', gaps: [
          { answer: 'kennenlernen', variants: ['kennen lernen'], hint: 'Reprends le verbe de la question de Lio qui correspond à « faire connaissance ».' },
        ] },
      ],
    },
  },
  {
    id: 'komplimente',
    menuLabel: 'Compliments',
    titleDe: 'Das steht dir gut!',
    titleFr: 'Complimenter et répondre avec le datif',
    image: `${illustrations}/komplimente.webp`,
    kursbuch: 'ex. 13–14 p. 67',
    arbeitsbuch: 'ex. 10 p. 66 et ex. 11–14 p. 67',
    objective: 'Tu choisis le pronom au datif selon la personne et tu complètes un compliment, une offre d’aide ou une autre réplique.',
    rule: {
      title: 'Choisir le pronom au datif dans un échange',
      explanation: 'Avec stehen, gefallen, schmecken et helfen, la personne est au datif. Avec geben ou leihen, l’objet qu’on passe est à l’accusatif et la personne qui le reçoit est au datif. Pour choisir le pronom, repère qui parle et de qui on parle.',
      table: {
        caption: 'Les pronoms personnels au datif',
        columns: ['Personne', 'Pronom au datif'],
        rows: [
          ['ich', { text: 'mir', tone: 'dative' }],
          ['du', { text: 'dir', tone: 'dative' }],
          ['er · es', { text: 'ihm', tone: 'dative' }],
          [{ text: 'sie (elle)', lang: 'fr' }, { text: 'ihr', tone: 'dative' }],
          ['wir', { text: 'uns', tone: 'dative' }],
          ['ihr', { text: 'euch', tone: 'dative' }],
          [{ text: 'sie (ils ou elles)', lang: 'fr' }, { text: 'ihnen', tone: 'dative' }],
          [{ text: 'Sie (vouvoiement)', lang: 'fr' }, { text: 'Ihnen', tone: 'dative' }],
        ],
      },
      examples: [
        { label: 'Un compliment et sa réponse', rows: [
          { label: 'Je parle à une amie', cells: [
            'Deine Brille steht', { text: 'dir', label: 'À toi', tone: 'dative' }, 'gut.',
          ] },
          { label: 'Elle répond', cells: [
            'Danke, die Farbe gefällt', { text: 'mir', label: 'À moi', tone: 'dative' }, 'auch.',
          ] },
          { label: 'Je parle de mon amie', cells: [
            'Ihre neue Brille steht', { text: 'ihr', label: 'À elle', tone: 'dative' }, 'gut.',
          ] },
        ], note: 'Stehen, gefallen et schmecken s’accordent avec ce qui plaît ou va bien. Compare Die Jacke steht dir gut et Die Schuhe stehen dir gut.' },
        { label: 'Donner ou prêter', rows: [
          { label: 'La demande', cells: ['Leihst du', { text: 'mir', label: 'À moi', tone: 'dative' }, 'dein Buch?'] },
          { label: 'La réponse', cells: [
            'Ja, ich leihe', { text: 'dir', label: 'À toi', tone: 'dative' },
            { text: 'mein Buch.', label: 'Ce que je prête', tone: 'accusative' },
          ] },
        ], note: 'Dans la question mir et dans la réponse dir désignent la même personne. Le pronom change parce qu’une autre personne prend la parole.' },
        { label: 'Comparer datif et accusatif', rows: [
          { label: 'À qui j’apporte mon aide', cells: ['Ich helfe', { text: 'ihr.', label: 'Datif après helfen', tone: 'dative' }] },
          { label: 'Qui je vois', cells: ['Ich sehe', { text: 'sie.', label: 'Accusatif après sehen', tone: 'accusative' }] },
        ], note: 'Le pronom dépend du verbe même quand tu parles de la même personne dans les deux phrases.' },
      ],
      links: [
        { label: 'Tableau des pronoms personnels', href: '/theorie/grammaire/les-pronoms-personnels/' },
        { label: 'Choisir entre datif et accusatif', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
      ],
    },
    exercise: {
      title: 'Petits échanges après les cours',
      instruction: 'Complète les répliques. Repère la personne et le rôle du pronom.',
      items: [
        { cue: 'Tu complimentes Mara sur son écharpe et tu la tutoies.', sentence: 'Mara, der rote Schal steht ___ sehr gut.', gaps: [
          { answer: 'dir', hint: 'Avec stehen, la personne à qui le vêtement va est au datif. Tu parles à Mara directement.' },
        ] },
        { cue: 'Mara répond à propos de l’écharpe. Elle dit que la couleur lui plaît à elle.', sentence: 'Danke! Die Farbe gefällt ___ auch.', gaps: [
          { answer: 'mir', hint: 'La personne qui parle dit « à moi ». Gefallen demande le datif.' },
        ] },
        { cue: 'Mara parle de l’écharpe de Lea. Elle dit que ce vêtement va bien à Lea.', sentence: 'Lea hat einen roten Schal. Er steht ___ gut.', gaps: [
          { answer: 'ihr', hint: 'Lea est la personne à qui le foulard va. Choisis le datif de sie au singulier.' },
        ] },
        { cue: 'Tu prends des nouvelles de deux amis à la fois. Complète la formule avec le datif du groupe à qui tu parles.', sentence: 'Hallo, wie geht es ___ heute?', gaps: [
          { answer: 'euch', hint: 'Quand tu t’adresses à plusieurs amis, ihr devient euch au datif.' },
        ] },
        { cue: 'Noé ne comprend pas la consigne. Complète avec helfen et le pronom qui reprend Noé.', sentence: 'Mara ___ ___ bei der Aufgabe.', gaps: [
          { answer: 'hilft', hint: 'Dans helfen, la voyelle change avec er ou sie. Mara correspond à sie.' },
          { answer: 'ihm', hint: 'Le pronom remplace Noé. Helfen demande le datif.' },
        ] },
        { cue: 'Les élèves parlent en groupe à Lina. Ils lui demandent de leur prêter un jeu. Complète le verbe et le pronom.', sentence: 'Lina, ___ du ___ das Spiel bis morgen?', gaps: [
          { answer: 'leihst', hint: 'Pour demander de prêter, utilise leihen avec du. C’est une question oui/non.' },
          { answer: 'uns', hint: 'L’objet serait prêté « à nous », le groupe qui parle.' },
        ] },
        { cue: 'Lina répond au même groupe et accepte. Qui reçoit le jeu de son point de vue ?', sentence: 'Ja, klar. Ich leihe ___ das Spiel bis morgen.', gaps: [
          { answer: 'euch', hint: 'Lina s’adresse à plusieurs élèves. Le groupe reçoit le jeu et prend le datif de ihr.' },
        ] },
        { cue: 'On parle de Nora et de Karim. Mara a cuisiné pour eux. Reprends ces deux personnes au datif.', sentence: 'Die Suppe hat ___ gut geschmeckt.', gaps: [
          { answer: 'ihnen', hint: 'Schmecken demande le datif. Nora et Karim correspondent à sie au pluriel.' },
        ] },
        { cue: 'Tu offres ton aide à Frau Frei en la vouvoyant. Fais attention à la majuscule.', sentence: 'Guten Tag, Frau Frei. Kann ich ___ helfen?', gaps: [
          { answer: 'Ihnen', caseSensitive: true, hint: 'Après helfen, Sie au vouvoiement devient Ihnen avec une majuscule.' },
        ] },
        { cue: 'Mara te demande comment tu trouves sa veste. Prends gefallen et le pronom qui désigne la personne à qui elle parle.', sentence: 'Wie ___ ___ meine Jacke?', gaps: [
          { answer: 'gefällt', hint: 'Meine Jacke est au singulier et vient après le verbe. Conjugue gefallen.' },
          { answer: 'dir', hint: 'Mara s’adresse à toi. Écris le datif de du.' },
        ] },
        { cue: 'Tu parles de ton dessert à deux amis. Mets schmecken au pluriel et utilise le pronom pour le groupe.', sentence: 'Wie ___ ___ die Kekse?', gaps: [
          { answer: 'schmecken', hint: 'Le sujet die Kekse est au pluriel.' },
          { answer: 'euch', hint: 'Tu parles à deux amis. Utilise le datif du pluriel ihr.' },
        ] },
        { cue: 'Amin a oublié son stylo. Tu demandes à ton camarade de donner un stylo à Amin. Complète avec geben au présent et le pronom.', sentence: '___ du ___ bitte einen Stift?', gaps: [
          { answer: 'Gibst', hint: 'Dans geben, la voyelle change avec du. Le verbe ouvre la question.' },
          { answer: 'ihm', hint: 'Le destinataire reçoit le stylo. Remplace Amin par le datif de er.' },
        ] },
        { cue: 'Tu parles de Selma dans les deux phrases. Complète d’abord après aider, puis après voir.', sentence: 'Ich helfe ___ oft. Gestern habe ich ___ im Park gesehen.', gaps: [
          { answer: 'ihr', hint: 'Helfen demande le datif. Selma est la personne qu’on aide.' },
          { answer: 'sie', hint: 'Sehen demande ici un complément direct à l’accusatif.' },
        ] },
        { cue: 'Tu dis que ces lunettes te vont. Ensuite, tu racontes que tu les as achetées.', sentence: 'Die Brille steht ___ gut. Ich habe ___ gestern gekauft.', gaps: [
          { answer: 'mir', hint: 'La première phrase parle de ce qui « me » va. Utilise le datif de ich.' },
          { answer: 'sie', hint: 'La deuxième phrase reprend die Brille, objet direct de gekauft.' },
        ] },
      ],
    },
  },
];
