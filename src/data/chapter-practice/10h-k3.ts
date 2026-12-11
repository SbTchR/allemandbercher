import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/10h-k3';

export const chapterTenThreePractice: ChapterPart[] = [
  {
    id: 'emotionen',
    menuLabel: 'Émotions',
    titleDe: 'Bilder und Emotionen',
    titleFr: 'Relier une réaction à la situation',
    image: `${illustrations}/emotionen.webp`,
    kursbuch: 'ex. 1–2 p. 27',
    arbeitsbuch: 'ex. 1–2 p. 23',
    objective: 'Tu relies les mots, les gestes et les exclamations pour comprendre comment une personne réagit.',
    rule: {
      title: 'Observer la réaction pour comprendre le message',
      explanation: 'Cherche un indice dans les mots et un autre dans la scène. Une exclamation indique déjà le ton. Wow! annonce souvent l’enthousiasme, Oh nein! une mauvaise surprise et Na ja… un avis réservé.',
      examples: [
        { label: 'Réagir à une scène', rows: [
          { label: 'Plutôt positif', cells: ['Wow, das Lied ist toll!'] },
          { label: 'Plutôt négatif', cells: ['Oh nein, die Musik ist so laut! Das ist nervig.'] },
          { label: 'Avis partagé', cells: ['Na ja, der Anfang gefällt mir. Das Ende finde ich langweilig.'] },
        ] },
        { label: 'Nommer une émotion', rows: [
          { label: 'Trop de bruit', cells: ['Ich bin genervt.'] },
          { label: 'Une scène qui fait peur', cells: ['Ich habe Angst. Ich bin ängstlich.'] },
          { label: 'Une fin malheureuse', cells: ['Ich bin traurig.'] },
        ], note: 'Nervig décrit la chose qui énerve. Genervt décrit la personne agacée.' },
      ],
    },
    exercise: {
      title: 'Vier Bilder, vier Reaktionen',
      instruction: 'Observe les scènes et lis les réactions. Complète les phrases en allemand.',
      supportImage: {
        src: `${illustrations}/emotionen-planche.webp`,
        alt: 'A, en haut à gauche, un garçon lève les mains et ouvre grand les yeux devant une carte qui flotte. B, en haut à droite, une fille à un arrêt de bus penche la tête sur sa main. C, en bas à gauche, deux jeunes regardent un film et une fille se couvre les yeux. D, en bas à droite, une jeune fille lit un livre et essuie une larme.',
        caption: 'En haut, A et B de gauche à droite. En bas, C et D.',
        width: 960,
        height: 640,
      },
      context: [
        { label: 'A', text: 'Wie geht das? Die Karte schwebt in der Luft. Was für ein Trick!' },
        { label: 'B', text: 'Der Bus kommt einfach nicht. Ich warte schon vierzig Minuten. Hier passiert gar nichts.' },
        { label: 'C', text: 'Ich sitze mit meinem Bruder auf dem Sofa. Ich will gar nicht hinschauen. Hilfe!' },
        { label: 'D', text: 'Am Ende der Geschichte muss die beste Freundin weg. Jetzt kommen mir die Tränen.' },
      ],
      items: [
        { cue: 'A s’émerveille devant le tour. Fais commencer sa réaction par une exclamation d’enthousiasme.', sentence: '___, der Trick ist ja toll!', gaps: [
          { answer: 'Wow', hint: 'Le garçon est agréablement surpris. Reprends l’exclamation du rappel.', variants: ['Wahnsinn'] },
        ] },
        { cue: 'A approuve avec enthousiasme. Écris « fantastique » en allemand.', sentence: 'Ich finde den Trick ___.', gaps: [
          { answer: 'fantastisch', hint: 'L’adjectif ressemble au français et se termine par -isch.' },
        ] },
        { cue: 'Que regarde le garçon dans A ? Complète avec le nom « carte ».', sentence: 'Der Junge sieht, wie die ___ in der Luft schwebt.', gaps: [
          { answer: 'Karte', hint: 'Regarde l’objet au-dessus de la main.', variants: ['Spielkarte'] },
        ] },
        { cue: 'Dans B, rien ne se passe. Elle trouve l’attente ennuyeuse. Écris le contraire de interessant.', sentence: 'Vierzig Minuten warten? Das finde ich ___.', gaps: [
          { answer: 'langweilig', hint: 'Elle ne trouve rien d’intéressant à faire pendant l’attente.' },
        ] },
        { cue: 'L’attente est énervante et la personne est agacée. Utilise les deux adjectifs de la famille de nerven.', sentence: 'Das Warten ist ___. Das Mädchen ist ___.', gaps: [
          { answer: 'nervig', hint: 'Décris ce qui provoque l’agacement.' },
          { answer: 'genervt', hint: 'Décris ce que ressent la fille.' },
        ] },
        { cue: 'Avis partagé sur le film. Écris l’exclamation en deux mots qui marque une réserve.', sentence: '___, der Film ist spannend, aber die Musik gefällt mir nicht.', gaps: [
          { answer: 'Na ja', hint: 'Commence par l’équivalent de « bof, disons… ».', variants: ['Naja'] },
        ] },
        { cue: 'Dans C, le geste de la fille et son message donnent un indice. Complète l’expression « avoir peur ».', sentence: 'Das Mädchen hält sich die Hände vor die Augen. Sie hat ___.', gaps: [
          { answer: 'Angst', hint: 'Elle ne veut pas regarder la scène. Le nom prend une majuscule.' },
        ] },
        { cue: 'La fille de C dit que la scène est affreuse. Quel adjectif du chapitre utilise-t-elle ?', sentence: 'Hilfe, diese Szene ist ___!', gaps: [
          { answer: 'furchtbar', hint: 'Elle décrit la scène avec un mot fort qui vient de Furcht.', variants: ['schrecklich'] },
        ] },
        { cue: 'Quel geste montre l’émotion de D ? Écris le verbe conjugué qui veut dire « pleurer ».', sentence: 'Das Mädchen liest ein Buch und ___.', gaps: [
          { answer: 'weint', hint: 'Une larme est visible. Le verbe au présent se termine par -t.' },
        ] },
        { cue: 'D est triste à la fin de l’histoire. Écris l’adjectif qui décrit son émotion.', sentence: 'Das Buch hat kein Happy End. Die Leserin ist ___.', gaps: [
          { answer: 'traurig', hint: 'Le mot qui signifie « triste » commence par trau-.' },
        ] },
        { cue: 'D espère une autre fin et apprend le départ de l’amie. Écris une exclamation de mauvaise surprise.', sentence: '___! Die beste Freundin muss weg.', gaps: [
          { answer: 'Oh nein', hint: 'L’exclamation du rappel annonce une mauvaise surprise.', variants: ['Ach nein', 'Oh je'] },
        ] },
        { cue: 'Après la scène tendue, la musique redevient calme. Écris l’adjectif « calme » du chapitre.', sentence: 'Nach der Szene ist die Musik wieder ___.', gaps: [
          { answer: 'ruhig', hint: 'L’adjectif appartient à la même famille que die Ruhe.' },
        ] },
      ],
    },
  },
  {
    id: 'wie-gehts',
    menuLabel: 'Ça va ?',
    titleDe: 'Na, wie geht’s?',
    titleFr: 'Demander et dire comment on va',
    image: `${illustrations}/wie-gehts.webp`,
    kursbuch: 'ex. 3–5 p. 28',
    arbeitsbuch: 'ex. 3 p. 23, ex. 4–5 p. 24 et ex. 6 p. 25',
    objective: 'Tu adaptes la question à ton interlocuteur et tu dis comment tu te sens ou pourquoi.',
    rule: {
      title: 'Choisir dir, Ihnen ou mir pour parler de l’état de quelqu’un',
      explanation: 'La tournure Wie geht es …? contient le pronom de la personne concernée. Pour répondre de ton point de vue, utilise mir. Tu peux préciser l’humeur avec Ich habe … Laune ou le sentiment avec Ich bin …',
      examples: [
        { label: 'Poser la question', rows: [
          { label: 'Tu', cells: ['Wie geht es', { text: 'dir?', label: 'une personne tutoyée', tone: 'dative' }] },
          { label: 'Vous', cells: ['Wie geht es', { text: 'Ihnen?', label: 'une personne vouvoyée', tone: 'dative' }] },
          { label: 'Vous deux', cells: ['Wie geht es', { text: 'euch?', label: 'plusieurs proches', tone: 'dative' }] },
        ], note: 'Le pronom de politesse Ihnen s’écrit avec une majuscule.' },
        { label: 'Dire comment ça va', rows: [
          { label: 'Mon état', cells: ['Es geht', { text: 'mir', label: 'pronom', tone: 'dative' }, 'ganz gut.'] },
          { label: 'Mon humeur', cells: ['Ich habe schlechte Laune.'] },
          { label: 'Mon sentiment', cells: ['Ich bin froh.'] },
        ] },
        { label: 'Demander pourquoi', rows: [
          { label: 'Un souci', cells: ['Hey, was ist los?'] },
          { label: 'Une raison', cells: ['Ich bin genervt, weil es hier so laut', { text: 'ist.', label: 'verbe à la fin', tone: 'verb' }] },
        ] },
      ],
      links: [
        { label: 'Les pronoms personnels et les cas', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
        { label: 'Les phrases avec weil', href: '/theorie/syntaxe/weil/' },
      ],
    },
    exercise: {
      title: 'In der Pause',
      instruction: 'Complète chaque réplique d’après la personne et la situation.',
      items: [
        { cue: 'Meri demande à une amie qu’elle tutoie comment elle va.', sentence: 'Hallo, Enya, wie geht es ___?', gaps: [
          { answer: 'dir', hint: 'Choisis le pronom de la personne à qui Meri dit du.' },
        ] },
        { cue: 'Meri pose la même question à sa professeure, qu’elle vouvoie.', sentence: 'Guten Morgen, Frau Roth. Wie geht es ___?', gaps: [
          { answer: 'Ihnen', hint: 'On vouvoie Frau Roth. Le pronom de politesse s’écrit avec une majuscule.', caseSensitive: true },
        ] },
        { cue: 'La professeure va bien, puis retourne la question à Meri qu’elle tutoie.', sentence: 'Danke, ganz gut. Und ___, Meri?', gaps: [
          { answer: 'dir', hint: 'Pour retourner la question, garde le pronom du tutoiement.' },
        ] },
        { cue: 'Tu salues deux amis qui viennent d’arriver. Quel pronom convient ?', sentence: 'Hallo, ihr zwei! Wie geht es ___?', gaps: [
          { answer: 'euch', hint: 'Tu parles aux deux amis à la fois. C’est la forme qui correspond à ihr.' },
        ] },
        { cue: 'Les deux amis répondent ensemble qu’ils vont bien. Complète avec le pronom.', sentence: 'Danke, ___ geht es gut.', gaps: [
          { answer: 'uns', hint: 'Ils parlent de leur propre état à deux. Utilise le pronom lié à wir.' },
        ] },
        { cue: 'Noé répond « Je ne vais pas bien ». Complète la tournure en deux parties.', sentence: 'Es geht ___ ___.', gaps: [
          { answer: 'mir', hint: 'Noé parle de son propre état. Le pronom commence par m.' },
          { answer: 'nicht gut', hint: 'Place la négation avant gut.', variants: ['nicht so gut', 'schlecht', 'nicht besonders gut'] },
        ] },
        { cue: 'Tu vois que Noé a un souci. Termine la question « Qu’est-ce qu’il se passe ? ».', sentence: 'Hey, was ___?', gaps: [
          { answer: 'ist los', hint: 'Cherche le verbe sein puis le petit mot qui clôt cette question.', variants: ['ist denn los'] },
        ] },
        { cue: 'Enya vient d’apprendre une bonne nouvelle. Elle dit « Je suis de bonne humeur ».', sentence: 'Ich habe ___.', gaps: [
          { answer: 'gute Laune', hint: 'Après habe, utilise le groupe de deux mots qui décrit l’humeur.' },
        ] },
        { cue: 'Aujourd’hui, Noé est de mauvaise humeur. Il le dit avec le nom Laune.', sentence: 'Ich habe seit heute Morgen ___.', gaps: [
          { answer: 'schlechte Laune', hint: 'Choisis l’adjectif opposé à gute devant Laune.' },
        ] },
        { cue: 'Le bruit agace Noé. Écris l’adjectif de la famille de nerven qui dit ce qu’il ressent.', sentence: 'Ich bin ___, weil alle so laut reden.', gaps: [
          { answer: 'genervt', hint: 'Le mot décrit Noé, qui subit le bruit. Il commence par ge-.' },
        ] },
        { cue: 'La classe apprend qu’elle aura congé demain. Enya est contente. Écris un adjectif court pour le dire.', sentence: 'Ich bin ___, weil wir morgen frei haben.', gaps: [
          { answer: 'froh', hint: 'Un mot allemand de quatre lettres veut dire « content », « heureux ».', variants: ['glücklich'] },
        ] },
        { cue: 'Tu échanges avec Noé. Il te dit la raison de sa colère. Termine la raison avec sein.', sentence: 'Ich bin sauer, weil mein Handy kaputt ___.', gaps: [
          { answer: 'ist', hint: 'Le sujet de la raison est mein Handy. Après weil, termine avec le verbe conjugué.' },
        ] },
      ],
    },
  },
  {
    id: 'wenn',
    menuLabel: 'Quand…',
    titleDe: 'Was stört dich? Was magst du?',
    titleFr: 'Dire dans quelle situation on réagit',
    image: `${illustrations}/wenn.webp`,
    kursbuch: 'ex. 6–7 p. 29',
    arbeitsbuch: 'ex. 7–8 p. 25 et ex. 9 p. 26',
    objective: 'Tu relies un sentiment ou une action à la situation qui les déclenche, en plaçant les verbes correctement.',
    rule: {
      title: 'Placer les verbes de chaque côté de la virgule',
      explanation: 'Wenn introduit le moment ou la condition (« quand », « si »). Dans le groupe avec wenn, le verbe conjugué se place à la fin. Si ce groupe ouvre la phrase, place le verbe de la phrase principale juste après la virgule.',
      examples: [
        { label: 'La situation à la fin', rows: [
          { label: 'Ce que j’aime', cells: ['Ich mag es,'] },
          { label: 'Dans quel cas ?', cells: ['wenn wir zusammen Musik', { text: 'hören.', label: 'verbe conjugué', tone: 'verb' }] },
        ] },
        { label: 'La situation au début', rows: [
          { label: 'Dans quel cas ?', cells: ['Wenn die Schule vorbei', { text: 'ist,', label: 'verbe à la fin', tone: 'verb' }] },
          { label: 'Ce que je fais', cells: [{ text: 'treffe', label: 'verbe juste après la virgule', tone: 'verb' }, 'ich meine Freunde.'] },
        ], note: 'Le groupe avec wenn occupe la première place de toute la phrase.' },
        { label: 'Avec deux verbes', rows: [
          { label: 'Avec un modal', cells: ['wenn ich länger', { text: 'schlafen', label: 'infinitif' }, { text: 'kann', label: 'verbe conjugué', tone: 'verb' }] },
          { label: 'Au parfait', cells: ['wenn ich eine gute Note', { text: 'bekommen', label: 'participe' }, { text: 'habe', label: 'auxiliaire conjugué', tone: 'verb' }] },
        ], note: 'L’infinitif ou le participe vient juste avant le verbe conjugué.' },
      ],
      links: [
        { label: 'Les phrases avec wenn', href: '/theorie/syntaxe/wenn/' },
        { label: 'La place du verbe principal', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Wenn das passiert …',
      instruction: 'Complète les phrases. Repère d’abord le groupe qui commence par wenn.',
      items: [
        { cue: 'Lila aime les journées où il y a du soleil. Conjugue scheinen.', sentence: 'Ich mag es, wenn die Sonne ___.', gaps: [
          { answer: 'scheint', hint: 'Le sujet est die Sonne, au singulier. Place le verbe à la fin.' },
        ] },
        { cue: 'Sam est gêné quand ses voisins parlent fort. Termine avec le verbe reden.', sentence: 'Es stört mich, wenn meine Nachbarn so laut ___.', gaps: [
          { answer: 'reden', hint: 'Meine Nachbarn est au pluriel. Le verbe termine la situation.' },
        ] },
        { cue: 'Lila aime avoir congé le mercredi. Écris « quand » puis le verbe haben.', sentence: 'Es gefällt mir, ___ ich am Mittwoch frei ___.', gaps: [
          { answer: 'wenn', hint: 'Ce mot introduit la situation qui lui plaît.' },
          { answer: 'habe', hint: 'Dans la tournure am Mittwoch frei haben, conjugue haben à la première personne.' },
        ] },
        { cue: 'Tu es fatigué quand tu dois te lever tôt. Mets aufstehen et müssen à la bonne place.', sentence: 'Ich bin müde, wenn ich früh ___.', gaps: [
          { answer: 'aufstehen muss', hint: 'Laisse aufstehen à l’infinitif et termine par le modal conjugué.' },
        ] },
        { cue: 'La pluie ne dérange pas Lila. Termine avec regnen.', sentence: 'Es stört mich nicht, wenn es ___.', gaps: [
          { answer: 'regnet', hint: 'Le sujet de la météo est es. Le verbe prend -t.' },
        ] },
        { cue: 'Quand j’ai reçu une mauvaise note, je suis triste. Termine la situation en mettant bekommen au parfait.', sentence: 'Ich bin traurig, wenn ich eine schlechte Note ___.', gaps: [
          { answer: 'bekommen habe', hint: 'Dans le groupe avec wenn, le participe bekommen précède l’auxiliaire.' },
        ] },
        { cue: 'Quand je suis seul, j’écoute de la musique. Conjugue sein puis hören.', sentence: 'Wenn ich allein ___, ___ ich Musik.', gaps: [
          { answer: 'bin', hint: 'Avec ich, termine le groupe avec la première personne de sein.' },
          { answer: 'höre', hint: 'Après la virgule, le verbe hören se place avant le sujet ich.' },
        ] },
        { cue: 'Quand nous avons congé le samedi, nous nous retrouvons au parc. Conjugue haben et treffen.', sentence: 'Wenn wir am Samstag frei ___, ___ wir uns im Park.', gaps: [
          { answer: 'haben', hint: 'Fais accorder haben avec wir. Le verbe vient avant la virgule.' },
          { answer: 'treffen', hint: 'Au début de la deuxième partie, place le verbe avant wir.' },
        ] },
        { cue: 'Quand ma mère a besoin d’aide, je l’aide. Complète avec Hilfe, brauchen et helfen.', sentence: 'Wenn meine Mutter ___, ___ ich ihr.', gaps: [
          { answer: 'Hilfe braucht', hint: 'Utilise le nom Hilfe en premier, puis le verbe brauchen au singulier.' },
          { answer: 'helfe', hint: 'Conjugue helfen avec ich et place-le juste après la virgule.' },
        ] },
        { cue: 'J’aime quand on ne doit pas faire de devoirs. Mets machen et müssen dans l’ordre.', sentence: 'Ich mag es, wenn wir keine Hausaufgaben ___.', gaps: [
          { answer: 'machen müssen', hint: 'Termine avec müssen conjugué à la première personne du pluriel.' },
        ] },
        { cue: 'Quand je suis de mauvaise humeur, je lis un livre drôle. Complète avec sein et lesen.', sentence: 'Wenn ich schlecht drauf ___, ___ ich ein lustiges Buch.', gaps: [
          { answer: 'bin', hint: 'Termine la condition avec sein conjugué à ich.' },
          { answer: 'lese', hint: 'Après la virgule, commence par le verbe de l’action. La forme de ich se termine par -e.' },
        ] },
        { cue: 'Le réveil sonne trop tôt et ça m’agace. Conjugue klingeln à la fin de la phrase.', sentence: 'Es nervt mich, wenn der Wecker so früh ___.', gaps: [
          { answer: 'klingelt', hint: 'Fais accorder klingeln avec der Wecker, au singulier.' },
        ] },
      ],
    },
  },
  {
    id: 'schulhof',
    menuLabel: 'Cour',
    titleDe: 'Streit auf dem Schulhof',
    titleFr: 'Comprendre une dispute dans un scénario',
    image: `${illustrations}/schulhof.webp`,
    kursbuch: 'ex. 8 p. 30',
    arbeitsbuch: 'ex. 10–11 p. 26–27 (lexique et verbes de la scène)',
    objective: 'Tu suis une scène dialoguée en repérant le décor, les réactions et le détail qui explique le malentendu.',
    rule: {
      title: 'Se représenter la scène comme un film',
      explanation: 'Commence par les indications de lieu, de moment et de personnages. Lis aussi les mots entre parenthèses, comme leise ou laut. Imagine ce que la caméra verrait à chaque étape, puis vérifie dans les répliques qui sait quoi.',
      examples: [
        { rows: [
          { label: 'Le décor', cells: ['Vor der Turnhalle, nach dem Training.'] },
          { label: 'Le geste', cells: ['Ari sucht in seiner Sporttasche.'] },
          { label: 'Le ton', cells: ['Ari (nervös): Mein Schlüssel ist weg!'] },
        ], note: 'La recherche du sac donne un premier indice. La réplique indique exactement ce qu’Ari a perdu.' },
      ],
    },
    exercise: {
      title: 'Das Handy auf dem Schulhof',
      instruction: 'Lis la scène, puis complète la fiche sur le malentendu.',
      context: [
        { label: 'Szene', text: '10 Uhr, grosse Pause. Vor dem Musikraum. Raya, Cem und Kim.' },
        { label: 'Raya (leise)', text: 'Wo ist mein Handy? Ich habe es auf die Bank gelegt.' },
        { label: 'Cem', text: 'Ich habe es in meine Tasche gelegt. Es hat angefangen zu regnen. Ich wollte dir helfen.' },
        { label: 'Raya (laut)', text: 'Aber du hast mich nicht gefragt! Ich habe das Handy überall gesucht!' },
        { label: 'Kim (öffnet die Tür)', text: 'Kommt in den Musikraum. Hier ist es ruhiger. Cem, hast du Rayas Handy noch?' },
        { label: 'Cem', text: 'Ja, hier ist es. Entschuldigung, Raya. Beim nächsten Mal frage ich dich zuerst.' },
        { label: 'Raya (wieder leise)', text: 'Danke. Jetzt können wir zur Probe gehen.' },
      ],
      items: [
        { cue: 'À quel moment l’action commence-t-elle ? Reprends le nom de la récréation et son adjectif.', sentence: 'Die Szene beginnt in der ___.', gaps: [
          { answer: 'grossen Pause', hint: 'Lis l’indication de temps juste après l’heure.' },
        ] },
        { cue: 'Devant quelle salle les élèves se trouvent-ils ? Écris le nom de la salle.', sentence: 'Die Szene beginnt vor dem ___.', gaps: [
          { answer: 'Musikraum', hint: 'Le lieu est indiqué dans la première ligne.' },
        ] },
        { cue: 'Quel objet Raya ne retrouve-t-elle plus ? Écris son nom allemand.', sentence: 'Raya sucht ihr ___.', gaps: [
          { answer: 'Handy', hint: 'Raya nomme l’objet dans sa première question.' },
        ] },
        { cue: 'Où Raya avait-elle mis son téléphone ? Ajoute le nom du meuble.', sentence: 'Das Handy liegt zuerst auf der ___.', gaps: [
          { answer: 'Bank', hint: 'Repère le lieu juste après auf die dans la réplique de Raya.' },
        ] },
        { cue: 'Qui a déplacé le téléphone et où l’a-t-il mis ? Écris le prénom puis le nom du contenant.', sentence: '___ legt das Handy in seine ___.', gaps: [
          { answer: 'Cem', hint: 'Lis la réplique de la personne qui explique ce qu’elle vient de faire.' },
          { answer: 'Tasche', hint: 'Cherche le nom après in meine dans sa réponse.' },
        ] },
        { cue: 'Quel changement de météo explique son geste ? Conjugue regnen au présent.', sentence: 'Cem nimmt das Handy, weil es ___.', gaps: [
          { answer: 'regnet', hint: 'Cem dit qu’il a commencé à pleuvoir. Ici on raconte la scène au présent.' },
        ] },
        { cue: 'Pourquoi Raya élève-t-elle la voix ? Termine avec fragen au parfait.', sentence: 'Raya wird laut, weil Cem sie nicht ___.', gaps: [
          { answer: 'gefragt hat', hint: 'Il a agi sans lui poser la question. Après weil, le participe précède hat.' },
        ] },
        { cue: 'Quel geste de Kim est indiqué entre parenthèses ? Conjugue öffnen.', sentence: 'Kim ___ die Tür und spricht mit ihnen.', gaps: [
          { answer: 'öffnet', hint: 'Kim ouvre la porte. Le verbe prend -t avec un sujet singulier.' },
        ] },
        { cue: 'Quel mot dans la réplique de Kim indique qu’il y a moins de bruit dans la salle ?', sentence: 'Im Musikraum ist es ___.', gaps: [
          { answer: 'ruhiger', hint: 'Kim dit qu’on y est plus au calme. C’est une comparaison.' },
        ] },
        { cue: 'Reprends le mot par lequel Cem présente ses excuses.', sentence: 'Cem sagt: «___, Raya.»', gaps: [
          { answer: 'Entschuldigung', hint: 'Le mot vient juste avant le prénom de Raya dans sa réponse.' },
        ] },
        { cue: 'Que promet Cem pour la prochaine fois ? Utilise l’infinitif de frage.', sentence: 'Beim nächsten Mal will Cem zuerst ___.', gaps: [
          { answer: 'fragen', hint: 'Will est suivi du verbe à l’infinitif.', variants: ['Raya fragen', 'sie fragen'] },
        ] },
        { cue: 'Qu’est-ce que les élèves peuvent faire une fois le malentendu réglé ?', sentence: 'Zum Schluss können sie zur ___ gehen.', gaps: [
          { answer: 'Probe', hint: 'La dernière réplique de Raya indique qu’ils peuvent rejoindre la répétition.' },
        ] },
      ],
    },
  },
  {
    id: 'reflexive-verben',
    menuLabel: 'Réflexifs',
    titleDe: 'Ich freue mich, du ärgerst dich',
    titleFr: 'Choisir le pronom qui revient au sujet',
    image: `${illustrations}/reflexive-verben.webp`,
    kursbuch: 'ex. 9–11 p. 31',
    arbeitsbuch: 'ex. 10–11 p. 26–27',
    objective: 'Tu choisis le pronom des verbes réflexifs du chapitre, au présent, au parfait et avec un verbe modal.',
    rule: {
      title: 'Faire correspondre le pronom au sujet',
      explanation: 'Dans sich freuen, sich ärgern et les autres verbes de ce bloc, le pronom désigne la même personne que le sujet. Remplace sich par la forme qui correspond à ich, du, wir, ihr ou à la troisième personne. Au parfait, ces verbes se construisent avec haben.',
      table: {
        caption: 'Les pronoms réflexifs de ce chapitre',
        columns: ['Sujet', 'Pronom réflexif'],
        rows: [
          ['ich', { text: 'mich', tone: 'accusative' }],
          ['du', { text: 'dich', tone: 'accusative' }],
          ['er, sie, es', { text: 'sich', tone: 'accusative' }],
          ['wir', { text: 'uns', tone: 'accusative' }],
          ['ihr', { text: 'euch', tone: 'accusative' }],
          ['sie, Sie', { text: 'sich', tone: 'accusative' }],
        ],
      },
      examples: [
        { label: 'Au présent', rows: [
          { label: 'Une question', cells: [{ text: 'Freust', label: 'verbe', tone: 'verb' }, 'du', { text: 'dich', label: 'pronom de du', tone: 'accusative' }, 'auf die Ferien?'] },
          { label: 'Un verbe séparable', cells: ['Ihr', { text: 'regt', label: 'verbe', tone: 'verb' }, { text: 'euch', label: 'pronom de ihr', tone: 'accusative' }, 'über den Lärm', { text: 'auf.', label: 'particule', tone: 'verb' }] },
        ] },
        { label: 'Avec deux verbes', rows: [
          { label: 'Au parfait', cells: ['Wir', { text: 'haben', label: 'auxiliaire', tone: 'verb' }, { text: 'uns', label: 'pronom de wir', tone: 'accusative' }, 'für morgen verabredet.'] },
          { label: 'Avec un modal', cells: ['Du', { text: 'musst', label: 'modal', tone: 'verb' }, { text: 'dich', label: 'pronom de du', tone: 'accusative' }, 'entschuldigen.'] },
        ] },
      ],
      links: [
        { label: 'Les verbes réflexifs', href: '/theorie/conjugaison/les-verbes-reflexifs/' },
        { label: 'Les phrases avec un verbe de modalité', href: '/theorie/syntaxe/les-phrases-avec-verbe-de-modalite/' },
      ],
    },
    exercise: {
      title: 'Wer freut sich? Wer ärgert sich?',
      instruction: 'Complète le pronom, le verbe ou les deux selon la phrase.',
      items: [
        { cue: 'Tu te réjouis des vacances. Choisis le pronom qui va avec ich.', sentence: 'Ich freue ___ auf die Ferien.', gaps: [
          { answer: 'mich', hint: 'Le sujet est ich et le pronom renvoie à la même personne.' },
        ] },
        { cue: 'Tu demandes à un ami s’il se fâche à cause de sa note.', sentence: 'Ärgerst du ___ über die Note?', gaps: [
          { answer: 'dich', hint: 'Le sujet de la question est du. Choisis la forme réflexive correspondante.' },
        ] },
        { cue: 'Le bruit fâche Mika. Conjugue sich ärgern avec ce sujet.', sentence: 'Mika ___ sich über den Lärm.', gaps: [
          { answer: 'ärgert', hint: 'Mika est à la troisième personne du singulier. Le pronom sich est déjà donné.' },
        ] },
        { cue: 'Tu demandes à deux élèves s’ils se réjouissent du concert. Conjugue freuen et ajoute le pronom.', sentence: '___ ihr ___ auf das Konzert?', gaps: [
          { answer: 'Freut', hint: 'Le verbe ouvre la question. Avec ihr, il prend -t.' },
          { answer: 'euch', hint: 'Le pronom réflexif qui va avec ihr commence par eu-.' },
        ] },
        { cue: 'Vous avez pris rendez-vous pour demain. Mets sich verabreden au parfait avec wir.', sentence: 'Wir ___ ___ für morgen ___.', gaps: [
          { answer: 'haben', hint: 'Les verbes réflexifs du bloc prennent haben au parfait.' },
          { answer: 'uns', hint: 'Le pronom correspond au sujet wir.' },
          { answer: 'verabredet', hint: 'Le verbe commence par ver-. Son participe se termine par -et.' },
        ] },
        { cue: 'Nele et Ivo se sont disputés hier. Ajoute l’auxiliaire et le pronom.', sentence: 'Nele und Ivo ___ ___ gestern gestritten.', gaps: [
          { answer: 'haben', hint: 'Choisis haben au pluriel, puisque deux personnes se sont disputées.' },
          { answer: 'sich', hint: 'Avec les sujets er, sie, es ou sie au pluriel, la forme est identique.' },
        ] },
        { cue: 'Tu vouvoies une personne qui vient d’arriver. Demande si elle se sent à l’aise.', sentence: 'Frau Koch, fühlen Sie ___ hier wohl?', gaps: [
          { answer: 'sich', hint: 'Avec Sie de politesse, le pronom réflexif reste le même qu’avec sie au pluriel.' },
        ] },
        { cue: 'Inès se sent bien dans sa nouvelle classe. Écris le groupe conjugué fühlen + pronom et sa particule.', sentence: 'Inès ___ in unserer Klasse ___.', gaps: [
          { answer: 'fühlt sich', hint: 'Conjugue fühlen à la troisième personne et ajoute le pronom qui reprend Inès.' },
          { answer: 'wohl', hint: 'Dans une phrase simple, cette partie de wohlfühlen est séparée.' },
        ] },
        { cue: 'Dis à Liv de ne pas s’énerver. Écris le pronom d’une personne que tu tutoies et la particule de aufregen.', sentence: 'Reg ___ bitte nicht ___, Liv!', gaps: [
          { answer: 'dich', hint: 'L’ordre commence par Reg. Tu t’adresses à une seule personne que tu tutoies.' },
          { answer: 'auf', hint: 'La particule au début de aufregen se retrouve à la fin de l’ordre.' },
        ] },
        { cue: 'Deux amis s’énervent à cause de la musique. Conjugue aufregen avec ihr.', sentence: 'Ihr ___ euch über die Musik ___.', gaps: [
          { answer: 'regt', hint: 'La partie conjuguée prend -t avec ihr.' },
          { answer: 'auf', hint: 'Sépare la particule et écris-la à la fin.' },
        ] },
        { cue: 'Tu reconnais ta responsabilité. Complète « Je dois m’excuser auprès de toi ».', sentence: 'Ich muss ___ bei dir ___.', gaps: [
          { answer: 'mich', hint: 'Le pronom réflexif dépend du sujet ich, qui présente ses excuses.' },
          { answer: 'entschuldigen', hint: 'Après muss, l’action s’écrit à l’infinitif à la fin.' },
        ] },
        { cue: 'Tu demandes à un ami s’il se rappelle de Nora. Conjugue erinnern.', sentence: '___ du dich an Nora?', gaps: [
          { answer: 'Erinnerst', hint: 'Le verbe est en première position dans cette question et prend -st avec du.' },
        ] },
      ],
    },
  },
  {
    id: 'reaktionen',
    menuLabel: 'Répliques',
    titleDe: 'Tut mir leid! Stimmt nicht!',
    titleFr: 'S’excuser ou corriger une affirmation',
    image: `${illustrations}/reaktionen.webp`,
    kursbuch: 'ex. 12–13 p. 32',
    arbeitsbuch: 'ex. 12–13 p. 27 et ex. 3 p. 30 (bilan)',
    objective: 'Tu identifies ce qui s’est passé et tu choisis une réplique qui convient à la situation.',
    rule: {
      title: 'Reconnaître un problème ou remettre un fait au clair',
      explanation: 'Une excuse reconnaît un oubli ou un tort. Commence par Entschuldigung ou Tut mir leid, puis précise ce qui s’est passé. Pour corriger une affirmation, tu peux commencer par Stimmt nicht ou Wie bitte? et donner le fait qui montre le désaccord.',
      examples: [
        { label: 'Une excuse', rows: [
          { label: 'Oubli', cells: ['Entschuldige bitte. Ich habe dein Notenheft zu Hause vergessen.'] },
          { label: 'Engagement', cells: ['Beim nächsten Mal bringe ich es mit.'] },
        ] },
        { label: 'Une contradiction', rows: [
          { label: 'Affirmation', cells: ['Du hast die Tür offen gelassen.'] },
          { label: 'Réponse et fait', cells: ['Stimmt nicht. Ich habe sie vor der Pause zugemacht.'] },
        ], note: 'Wie bitte? marque la surprise. La phrase suivante explique ce que tu contestes.' },
      ],
    },
    exercise: {
      title: 'Nachrichten nach dem Training',
      instruction: 'Suis les trois moments et complète les réponses.',
      context: [
        { label: 'Vor dem Training', text: 'Mia wartet vor der Halle. Das Training beginnt um 15.30 Uhr. Leo kommt um 15.45 Uhr, weil er den Bus verpasst hat.' },
        { label: 'In der Pause', text: 'Mia glaubt, Leo hat sie gestern nicht angerufen. Leo hat aber zweimal angerufen, um 18 Uhr.' },
        { label: 'Nach dem Training', text: 'Leo nimmt Almas Sportschuhe aus seiner Tasche und lässt sie im Clubraum. Alma sucht sie am nächsten Morgen.' },
      ],
      items: [
        { cue: 'Compare l’heure du début de l’entraînement et celle de l’arrivée de Leo. Écris « en retard ».', sentence: 'Leo kommt heute zum Training ___.', gaps: [
          { answer: 'zu spät', hint: 'L’entraînement commence à 15 h 30. Leo arrive quinze minutes après.' },
        ] },
        { cue: 'Leo commence par s’excuser pour son retard. Donne une formule d’excuse.', sentence: '___, ich habe den Bus verpasst.', gaps: [
          { answer: 'Entschuldigung', hint: 'La réplique doit reconnaître son retard. Commence par « Pardon ».', variants: ['Entschuldige', 'Entschuldige bitte', 'Tut mir leid', 'Es tut mir leid', 'Sorry'] },
        ] },
        { cue: 'Leo utilise la formule « Je suis désolé ». Quel pronom lui faut-il ?', sentence: 'Tut ___ leid. Ich war noch an der Bushaltestelle.', gaps: [
          { answer: 'mir', hint: 'C’est Leo qui est désolé. La tournure est tut … leid.' },
        ] },
        { cue: 'Leo promet d’arriver plus tôt la prochaine fois. Complète la formule après Beim.', sentence: 'Beim ___ Mal komme ich früher.', gaps: [
          { answer: 'nächsten', hint: 'Après beim, le mot « prochain » prend -en.' },
        ] },
        { cue: 'Mia lui demande pourquoi il ne l’a pas appelée. Mets anrufen au participe.', sentence: 'Warum hast du nicht ___?', gaps: [
          { answer: 'angerufen', hint: 'Avec anrufen, le participe combine an- et gerufen.' },
        ] },
        { cue: 'Leo conteste l’affirmation. Complète « Ce n’est pas vrai ».', sentence: '___ nicht. Ich habe zweimal angerufen.', gaps: [
          { answer: 'Stimmt', hint: 'Le verbe de la formule est stimmen.', variants: ['Das stimmt'] },
        ] },
        { cue: 'Leo marque sa surprise avant d’expliquer. Termine la question de réaction.', sentence: 'Wie ___? Ich habe dich gestern angerufen!', gaps: [
          { answer: 'bitte', hint: 'La petite question signifie ici « Comment ça ? ».' },
        ] },
        { cue: 'Leo s’appuie sur un fait. Écris en toutes lettres l’heure de ses deux appels.', sentence: 'Ich habe dich um ___ Uhr angerufen.', gaps: [
          { answer: 'achtzehn', hint: 'Repère l’heure dans le récit. C’est 18 h.' },
        ] },
        { cue: 'Alma cherche ses chaussures de sport. Où Leo les a-t-il oubliées ?', sentence: 'Entschuldige, deine Sportschuhe liegen noch im ___.', gaps: [
          { answer: 'Clubraum', hint: 'Le dernier moment précise la salle où Leo a laissé les chaussures.', variants: ['Klubraum'] },
        ] },
        { cue: 'Leo reconnaît l’oubli. Conjugue vergessen au parfait en complétant le dernier mot.', sentence: 'Tut mir leid, ich habe sie dort ___.', gaps: [
          { answer: 'vergessen', hint: 'Le participe de vergessen conserve sa forme. Il ne commence pas par ge-.' },
        ] },
        { cue: 'Autre situation. À la fin de la répétition, tu assures avoir rangé la salle. Écris le participe de aufräumen.', sentence: 'Stimmt nicht! Ich habe den Musikraum nach der Probe ___.', gaps: [
          { answer: 'aufgeräumt', hint: 'Avec ce verbe séparable, insère ge- entre auf- et räumt.' },
        ] },
        { cue: 'Leo pense que Mia est fâchée. Elle rectifie et précise qu’elle est seulement fatiguée.', sentence: 'Ich bin gar nicht ___. Ich bin nur müde.', gaps: [
          { answer: 'sauer', hint: 'Mia conteste l’idée qu’elle est fâchée. L’adjectif est celui de la formule Ich bin sauer.', variants: ['wütend'] },
        ] },
      ],
    },
  },
  {
    id: 'sollen',
    menuLabel: 'Demandes',
    titleDe: 'Ich soll, aber ich will nicht!',
    titleFr: 'Rapporter une demande ou un conseil',
    image: `${illustrations}/sollen.webp`,
    kursbuch: 'ex. 14 p. 33',
    arbeitsbuch: 'ex. 14 p. 27 et ex. 15–16 p. 28',
    objective: 'Tu rapportes une demande en conjuguant sollen et en gardant l’action à l’infinitif.',
    rule: {
      title: 'Conjuguer sollen et garder l’action à l’infinitif',
      explanation: 'Sollen sert ici à transmettre ce que quelqu’un te demande ou te recommande de faire. Choisis la forme du modal selon le sujet, puis termine la proposition avec l’action à l’infinitif. En rapportant une demande, adapte les pronoms à la personne qui parle.',
      examples: [
        { label: 'De l’ordre au récit', rows: [
          { label: 'Ce qu’on me dit', cells: ['Ruf bitte deinen Bruder an!'] },
          { label: 'Ce que je rapporte', cells: ['Mein Vater sagt, ich', { text: 'soll', label: 'modal conjugué', tone: 'verb' }, 'meinen Bruder', { text: 'anrufen.', label: 'infinitif', tone: 'verb' }] },
        ], note: 'Dans l’ordre Ruf … an, le verbe se sépare. Après sollen, il reste entier à l’infinitif.' },
        { label: 'Formes de sollen', rows: [
          { label: 'ich, er, sie, es', cells: [{ text: 'soll', label: 'singulier', tone: 'verb' }] },
          { label: 'du', cells: [{ text: 'sollst', label: 'singulier', tone: 'verb' }] },
          { label: 'wir, sie, Sie', cells: [{ text: 'sollen', label: 'pluriel et politesse', tone: 'verb' }] },
          { label: 'ihr', cells: [{ text: 'sollt', label: 'pluriel', tone: 'verb' }] },
        ] },
        { label: 'Choisir le modal', rows: [
          { label: 'Demande reçue', cells: ['Ich soll draussen warten.'] },
          { label: 'Envie', cells: ['Ich will draussen bleiben.'] },
          { label: 'Permission', cells: ['Ich darf draussen spielen.'] },
          { label: 'Nécessité', cells: ['Ich muss jetzt nach Hause gehen.'] },
          { label: 'Capacité', cells: ['Ich kann Klavier spielen.'] },
        ] },
      ],
      links: [
        { label: 'La conjugaison des verbes modaux', href: '/theorie/conjugaison/verbes-de-modalite/' },
        { label: 'Les phrases avec un verbe de modalité', href: '/theorie/syntaxe/les-phrases-avec-verbe-de-modalite/' },
      ],
    },
    exercise: {
      title: 'Was sollen Kaya und Elin tun?',
      instruction: 'Rapporte chaque message. Dans les dernières phrases, choisis le modal qui convient.',
      context: [
        { label: 'Frau Meier an Kaya', text: 'Komm bitte morgen um acht in den Musikraum! Schreib die Uhrzeit in dein Heft!' },
        { label: 'Tarek an Kaya und Elin', text: 'Räumt bitte nach der Probe den Musikraum auf!' },
        { label: 'Kaya an Elin', text: 'Ruf mich heute Abend bitte an!' },
        { label: 'Leiterin an die Gruppe', text: 'Streitet euch bitte nicht vor der Probe!' },
      ],
      items: [
        { cue: 'Kaya rapporte la demande de Mme Meier. Ajoute sollen et l’infinitif de komm.', sentence: 'Frau Meier sagt, ich ___ morgen um acht in den Musikraum ___.', gaps: [
          { answer: 'soll', hint: 'Kaya rapporte la demande avec ich.' },
          { answer: 'kommen', hint: 'Après sollen, l’action demandée se place à l’infinitif à la fin.' },
        ] },
        { cue: 'Cette fois, tu rappelles la consigne directement à Kaya. Conjugue sollen avec du.', sentence: 'Frau Meier sagt, du ___ morgen um acht dort sein.', gaps: [
          { answer: 'sollst', hint: 'La forme de du se termine par -st.' },
        ] },
        { cue: 'Tu expliques à quelqu’un d’autre ce que Kaya doit écrire dans son cahier.', sentence: 'Kaya ___ die Uhrzeit in ihr Heft ___.', gaps: [
          { answer: 'soll', hint: 'Kaya est à la troisième personne du singulier.' },
          { answer: 'schreiben', hint: 'Mme Meier dit Schreib. Dans le récit, utilise l’infinitif.' },
        ] },
        { cue: 'Kaya rappelle la consigne à Elin au nom des deux. Complète avec sollen et aufräumen.', sentence: 'Tarek sagt, wir ___ den Musikraum nach der Probe ___.', gaps: [
          { answer: 'sollen', hint: 'Kaya parle pour les deux élèves. Avec wir, garde la forme en -en.' },
          { answer: 'aufräumen', hint: 'Après le modal, rattache la particule auf- à l’infinitif.' },
        ] },
        { cue: 'Tu parles directement aux deux élèves. Conjugue sollen avec ihr.', sentence: 'Tarek sagt, ihr ___ den Musikraum aufräumen.', gaps: [
          { answer: 'sollt', hint: 'Avec ihr, le modal se termine par -t.' },
        ] },
        { cue: 'Rapporte la demande de la responsable au sujet de tous les jeunes de la troupe.', sentence: 'Die Leiterin sagt, die Jugendlichen ___ sich vor der Probe nicht ___.', gaps: [
          { answer: 'sollen', hint: 'Die Jugendlichen est le sujet au pluriel.' },
          { answer: 'streiten', hint: 'La demande est d’éviter les disputes. Reprends l’infinitif de streitet.' },
        ] },
        { cue: 'Elin rapporte ce que Kaya lui a demandé. Écris sollen et le verbe de l’appel.', sentence: 'Kaya sagt, ich ___ sie heute Abend ___.', gaps: [
          { answer: 'soll', hint: 'Elin parle à la première personne du singulier.' },
          { answer: 'anrufen', hint: 'Réunis an- et rufen à l’infinitif en fin de proposition.' },
        ] },
        { cue: 'Dans la même situation, Elin parle maintenant à Kaya. Qui Elin doit-elle appeler ? Écris le pronom.', sentence: 'Du sagst, ich soll ___ heute Abend anrufen.', gaps: [
          { answer: 'dich', hint: 'Elin s’adresse directement à Kaya. Kaya est la personne appelée.' },
        ] },
        { cue: 'Tu as envie de lire pendant la pause. Choisis le modal de l’envie.', sentence: 'Ich ___ in der Pause lesen. Ich habe ein spannendes Buch dabei.', gaps: [
          { answer: 'will', hint: 'Le verbe qui signifie vouloir indique ce que tu as envie de faire.' },
        ] },
        { cue: 'L’enseignante vous autorise à utiliser le téléphone. Choisis le modal du droit.', sentence: 'Wir ___ heute das Handy benutzen. Die Lehrerin hat es erlaubt.', gaps: [
          { answer: 'dürfen', hint: 'Erlaubt dit que vous avez la permission. Le sujet est wir.' },
        ] },
        { cue: 'Le dernier bus part dans deux minutes. Tu dois partir maintenant pour l’attraper.', sentence: 'Ich ___ jetzt losgehen. Der letzte Bus fährt gleich.', gaps: [
          { answer: 'muss', hint: 'Le départ du bus rend cette action nécessaire. Prends le modal de l’obligation.' },
        ] },
        { cue: 'Lina a appris le piano. Choisis le modal qui indique qu’elle sait en jouer.', sentence: 'Lina ___ Klavier spielen. Sie hat es gelernt.', gaps: [
          { answer: 'kann', hint: 'Il s’agit d’une capacité. Conjugue können à la troisième personne.' },
        ] },
      ],
    },
  },
  {
    id: 'gefuehle',
    menuLabel: 'Concert',
    titleDe: 'So geht es mir!',
    titleFr: 'Comprendre ce qu’une personne ressent',
    image: `${illustrations}/gefuehle.webp`,
    kursbuch: 'ex. 15 p. 34, ex. 16–17 p. 35 et bilan p. 36',
    arbeitsbuch: 'ex. 17–19 p. 29',
    objective: 'Tu distingues ce qu’une personne montre, ce qu’elle dit ressentir et ce qui l’aide à aller mieux.',
    rule: {
      title: 'Relier ce qu’on voit, ce qu’on apprend et ce qui change',
      explanation: 'Un sourire donne un premier indice. Lis aussi ce que la personne dit de ses sentiments et de leur cause. Les repères vor et nach aident à suivre l’évolution de son humeur.',
      examples: [
        { label: 'Comprendre le sentiment', rows: [
          { label: 'Ce qu’on voit', cells: ['Auf dem Foto lächelt Ari.'] },
          { label: 'Ce qu’il dit', cells: ['Ari sagt: «Ich bin enttäuscht. Mein Freund hat keine Zeit.»'] },
          { label: 'Ce que je retiens', cells: ['Ari lächelt, aber er ist enttäuscht.'] },
        ] },
        { label: 'Dire ce qui aide', rows: [
          { label: 'Une habitude', cells: ['Wenn ich traurig', { text: 'bin,', label: 'verbe de la situation', tone: 'verb' }, { text: 'höre', label: 'verbe de l’action', tone: 'verb' }, 'ich Musik.'] },
          { label: 'Un conseil', cells: ['Du', { text: 'sollst', label: 'modal conjugué', tone: 'verb' }, 'mit deiner Freundin', { text: 'reden.', label: 'action à l’infinitif', tone: 'verb' }] },
          { label: 'Un changement', cells: ['Jetzt geht es mir etwas besser.'] },
        ] },
      ],
      links: [
        { label: 'Les phrases avec wenn', href: '/theorie/syntaxe/wenn/' },
        { label: 'Les verbes modaux', href: '/theorie/conjugaison/verbes-de-modalite/' },
      ],
    },
    exercise: {
      title: 'Vor und nach dem Konzert',
      instruction: 'Lis les trois moments du récit, puis complète les phrases.',
      context: [
        { label: 'Vor dem Konzert', text: 'Beim Foto mit der Band lacht Nika. Kurz danach sitzt sie still im Musikraum. Sie sagt zu Linn: «Ich bin traurig. Meine beste Freundin ist krank und kann heute nicht kommen.»' },
        { label: 'Ein Tipp', text: 'Linn: «Ich bleibe bei dir. Wir können zusammen dein Lieblingslied hören.» Die beiden hören leise Musik. Nika sagt: «Jetzt geht es mir schon etwas besser.»' },
        { label: 'Nach dem Konzert', text: 'Nika sieht auf dem Handy eine Nachricht von ihrer Freundin: «Viel Erfolg! Ich will morgen alles hören.» Nika ist froh. Zu Hause ruft sie ihre Freundin an.' },
      ],
      items: [
        { cue: 'Que montre la photo ? Conjugue lachen.', sentence: 'Auf dem Foto mit der Band ___ Nika.', gaps: [
          { answer: 'lacht', hint: 'Repère la réaction visible sur la photo, avant la conversation.' },
        ] },
        { cue: 'Que ressent Nika dans la salle de musique ? Reprends l’adjectif qu’elle utilise.', sentence: 'Im Musikraum erzählt Nika, dass sie ___ ist.', gaps: [
          { answer: 'traurig', hint: 'Nika explique son sentiment dans sa première réplique.' },
        ] },
        { cue: 'La meilleure amie ne peut pas venir. Donne le mot qui dit pourquoi.', sentence: 'Nikas beste Freundin kann nicht kommen, weil sie ___ ist.', gaps: [
          { answer: 'krank', hint: 'Regarde ce que Nika raconte de son amie.' },
        ] },
        { cue: 'Transforme ce que dit Nika en une phrase avec können. Ajoute l’infinitif.', sentence: 'Nikas beste Freundin kann heute nicht zum Konzert ___.', gaps: [
          { answer: 'kommen', hint: 'Nika explique que son amie ne pourra pas être présente.' },
        ] },
        { cue: 'Qui propose de rester avec Nika ? Écris le prénom de cette personne.', sentence: '___ bleibt bei Nika im Musikraum.', gaps: [
          { answer: 'Linn', hint: 'Cherche la personne qui lui parle avant d’écouter la musique.' },
        ] },
        { cue: 'Avec l’aide de Linn, Nika n’a plus à attendre seule. Traduis « seule ».', sentence: 'Nika muss vor dem Konzert nicht ___ warten.', gaps: [
          { answer: 'allein', hint: 'Le mot signifie « sans personne avec elle ».', variants: ['alleine'] },
        ] },
        { cue: 'Comment écoutent-elles la musique ? Écris le contraire de laut.', sentence: 'Die beiden hören ___ Musik.', gaps: [
          { answer: 'leise', hint: 'Les deux gardent le volume bas.' },
        ] },
        { cue: 'Reprends ce que Nika dit de son état après avoir écouté la musique.', sentence: 'Danach geht es Nika etwas ___.', gaps: [
          { answer: 'besser', hint: 'Nika dit que ça va un peu mieux. Cherche la comparaison de gut.' },
        ] },
        { cue: 'Comme Nika, tu écoutes ta chanson préférée quand tu ne vas pas bien. Complète gehen et hören.', sentence: 'Wenn es mir schlecht ___, ___ ich mein Lieblingslied.', gaps: [
          { answer: 'geht', hint: 'Dans le groupe avec wenn, le verbe conjugué termine la situation.' },
          { answer: 'höre', hint: 'Juste après la virgule, place le verbe avant ich.' },
        ] },
        { cue: 'Transforme l’idée de Linn en une phrase avec sollen. Ajoute le modal et hören.', sentence: 'Nika ___ ihr Lieblingslied ___.', gaps: [
          { answer: 'soll', hint: 'On rapporte le conseil à la troisième personne du singulier.' },
          { answer: 'hören', hint: 'Après le modal, termine par l’action à l’infinitif.' },
        ] },
        { cue: 'Pourquoi Nika est-elle contente après le concert ? Mets schicken au parfait.', sentence: 'Nika freut sich, weil ihre Freundin ihr eine Nachricht ___.', gaps: [
          { answer: 'geschickt hat', hint: 'La copine lui a envoyé un message. Avec weil, termine par l’auxiliaire.' },
        ] },
        { cue: 'En rentrant, Nika appelle son amie. Conjugue anrufen en séparant les deux parties.', sentence: 'Zu Hause ___ Nika ihre Freundin ___.', gaps: [
          { answer: 'ruft', hint: 'Après Zu Hause, le verbe conjugué précède le sujet.' },
          { answer: 'an', hint: 'La particule indique qu’il s’agit d’un appel et s’écrit à la fin.' },
        ] },
      ],
    },
  },
];
