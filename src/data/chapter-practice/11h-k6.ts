import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/11h-k6';

export const chapterElevenSixPractice: ChapterPart[] = [
  {
    id: 'aktionen',
    menuLabel: 'Actions',
    titleDe: 'Dafür machen wir uns stark!',
    titleFr: 'Agir pour les autres',
    image: `${illustrations}/aktionen.webp`,
    kursbuch: 'ex. 1 p. 53',
    arbeitsbuch: 'ex. 1 p. 53 et ex. 2 p. 54',
    objective: 'Tu identifies une action bénévole et tu précises qui fait quoi, pour qui et à quelle fréquence.',
    rule: {
      title: 'Quel verbe va avec quelle action ?',
      explanation: 'Pour comprendre une annonce, cherche le verbe avec son complément. Par exemple, sammeln peut désigner une collecte d’argent ou de signatures. Le nom qui suit te dit ce qui est récolté.',
      examples: [
        {
          label: 'Une campagne',
          rows: [
            { label: 'Récolter des dons', cells: ['Wir', { text: 'sammeln', label: 'verbe conjugué', tone: 'verb' }, { text: 'Spenden.', label: 'des dons', tone: 'accusative' }] },
            { label: 'Récolter des signatures', cells: ['Wir', { text: 'sammeln', label: 'verbe conjugué', tone: 'verb' }, { text: 'Unterschriften.', label: 'des signatures', tone: 'accusative' }] },
            { label: 'Lancer une pétition', cells: ['Wir', { text: 'starten', label: 'verbe conjugué', tone: 'verb' }, { text: 'eine Petition.', label: 'accusatif', tone: 'accusative' }] },
          ],
          note: 'Pour dire qui bénéficie de l’action, ajoute für, par exemple für den Jugendtreff (« pour le local des jeunes »).',
        },
        {
          label: 'Du bénévolat',
          rows: [
            { label: 'Quand ? Qui ?', cells: [{ text: 'Jeden Mittwoch', label: 'chaque mercredi' }, { text: 'hilft', label: 'verbe conjugué', tone: 'verb' }, 'Ella', { text: 'den Kindern.', label: 'helfen + datif', tone: 'dative' }] },
            { label: 'Dans quel cadre ?', cells: ['Sie', { text: 'macht', label: 'verbe conjugué', tone: 'verb' }, 'im Sportverein', { text: 'mit.', label: 'particule de mitmachen', tone: 'tail' }] },
          ],
          note: 'Le groupe de temps compte comme un seul élément. Si tu commences par ce groupe, le verbe vient juste après, puis le sujet. Avec unterstützen (« soutenir »), utilise l’accusatif, par exemple Ella unterstützt die Kinder.',
        },
      ],
      links: [
        { label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
        { label: 'Les cas', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
      ],
    },
    exercise: {
      title: 'Un local pour les jeunes',
      instruction: 'Identifie les quatre actions sur la planche. Complète ensuite les phrases sur les bénévoles.',
      supportImage: {
        src: `${illustrations}/aktionen-planche.webp`,
        alt: 'En haut, une collecte de signatures à gauche et le tournage d’un film à droite. En bas, une manifestation à gauche et un envoi de lettre à droite.',
        caption: 'Quatre actions pour ouvrir un local de jeunes. Observe les gestes et les objets.',
        width: 960,
        height: 640,
      },
      items: [
        { cue: 'En haut à gauche. Que recueille le groupe auprès des passants ?', sentence: 'Die Jugendlichen sammeln ___ für den Jugendtreff.', gaps: [
          { answer: 'Unterschriften', hint: 'Chaque passant écrit son nom pour soutenir la demande.' },
        ] },
        { cue: 'En haut à droite. Nomme ce que les jeunes tournent avec la caméra. Utilise ein.', sentence: 'Sie drehen ___.', gaps: [
          { answer: 'einen Film', hint: 'Pense à l’expression einen … drehen. Film est masculin.', variants: ['einen Videofilm', 'ein Video'] },
        ] },
        { cue: 'En bas à gauche. Nomme la manifestation avec un article indéfini.', sentence: 'Die Klasse organisiert ___.', gaps: [
          { answer: 'eine Demonstration', hint: 'Le mot allemand ressemble à « démonstration ». C’est un nom féminin.', variants: ['eine Demo'] },
        ] },
        { cue: 'En bas à droite. Quel courrier contient cette enveloppe ? Utilise un article indéfini.', sentence: 'Der Schüler schickt der Stadt ___.', gaps: [
          { answer: 'einen Brief', hint: 'Le courrier est dans une enveloppe. Le nom est masculin.' },
        ] },
        { cue: 'Les jeunes lancent une pétition en ligne. Conjugue starten et nomme l’action avec eine.', sentence: 'Die Gruppe ___ im Internet ___.', gaps: [
          { answer: 'startet', hint: 'Die Gruppe est un sujet au singulier.' },
          { answer: 'eine Petition', hint: 'Une demande collective que l’on peut signer.' },
        ] },
        { cue: 'La récolte sert à payer les meubles. Nomme les dons au pluriel.', sentence: 'Für neue Möbel sammeln wir ___.', gaps: [
          { answer: 'Spenden', hint: 'Cette fois, les gens donnent de l’argent.', variants: ['Geldspenden'] },
        ] },
        { cue: 'Le club de sport cherche de l’aide. Complète avec mitmachen au présent.', sentence: '___ du beim Training der Kinder ___?', gaps: [
          { answer: 'Machst', hint: 'Dans une question sans mot interrogatif, commence par la partie conjuguée.' },
          { answer: 'mit', hint: 'La particule se détache de machen.' },
        ] },
        { cue: 'Chaque mardi, Jona aide les enfants. Place helfen et Jona après le jour.', sentence: 'Jeden Dienstag ___ den Kindern.', gaps: [
          { answer: 'hilft Jona', hint: 'Le e de helfen devient i avec er. Le prénom suit le verbe.' },
        ] },
        { cue: 'Jona les soutient pendant l’entraînement. Reprends Kinder avec l’article défini.', sentence: 'Jona unterstützt ___ beim Training.', gaps: [
          { answer: 'die Kinder', hint: 'Unterstützen demande l’accusatif. Au pluriel, l’article reste die.' },
        ] },
        { cue: 'Les jeunes s’engagent pour leur club. Utilise sich engagieren avec wir.', sentence: 'Wir ___ ___ für unseren Verein.', gaps: [
          { answer: 'engagieren', hint: 'La terminaison de wir est celle de l’infinitif.' },
          { answer: 'uns', hint: 'Qui s’engage ? Le pronom renvoie à wir.' },
        ] },
        { cue: 'Demande la fréquence. La réponse est « une fois par semaine ».', sentence: '___ hilfst du im Verein? – Einmal pro Woche.', gaps: [
          { answer: 'Wie oft', hint: 'La question porte sur le nombre de fois, pas sur le jour choisi.', variants: ['Wie häufig'] },
        ] },
        { cue: 'Des élèves manifestent contre la fermeture. Traduis « contre la fermeture » avec die Schliessung.', sentence: 'Sie demonstrieren ___.', gaps: [
          { answer: 'gegen die Schliessung', hint: 'Pour t’opposer à quelque chose, utilise gegen et l’accusatif.' },
        ] },
      ],
    },
  },
  {
    id: 'helfen',
    menuLabel: 'Entraide',
    titleDe: 'Wer hilft wem?',
    titleFr: 'Aider quelqu’un au quotidien',
    image: `${illustrations}/helfen.webp`,
    kursbuch: 'ex. 2 p. 54',
    arbeitsbuch: 'ex. 3 p. 54 et ex. 4 p. 55',
    objective: 'Tu identifies qui aide qui et tu sais quand ajouter un -n ou un -en au nom de la personne.',
    rule: {
      title: 'Pourquoi dit-on der Junge, mais dem Jungen ?',
      explanation: 'Certains noms masculins comme Junge, Kollege et Student prennent un -n ou un -en à l’accusatif, au datif et au génitif singulier. C’est la n-Deklination. Commence par trouver le rôle de la personne dans la phrase.',
      examples: [
        {
          label: 'Qui aide qui ?',
          rows: [
            { label: 'Qui aide ?', cells: [{ text: 'Der Junge', label: 'sujet · nominatif', tone: 'nominative' }, 'hilft Lina.'] },
            { label: 'Wem?', cells: ['Lina', { text: 'hilft', label: 'aide', tone: 'verb' }, { text: 'dem Jungen.', label: 'datif', tone: 'dative' }] },
            { label: 'Wen?', cells: ['Lina', { text: 'unterstützt', label: 'soutient', tone: 'verb' }, { text: 'den Jungen.', label: 'accusatif', tone: 'accusative' }] },
            { label: 'De qui ?', cells: ['Lina trägt die Tasche', { text: 'des Jungen.', label: 'génitif', tone: 'genitive' }] },
          ],
          note: 'Helfen demande le datif. Unterstützen et besuchen demandent l’accusatif. Dans les trois dernières phrases, on parle toujours d’un seul garçon.',
        },
        {
          label: 'Quelle terminaison ?',
          rows: [
            { label: 'Ajouter -n', cells: ['der Kollege →', { text: 'dem Kollegen', label: 'datif', tone: 'dative' }] },
            { label: 'Le voisin', cells: ['der Nachbar →', { text: 'dem Nachbarn', label: 'datif', tone: 'dative' }] },
            { label: 'Ajouter -en', cells: ['der Student →', { text: 'dem Studenten', label: 'datif', tone: 'dative' }] },
            { label: 'Sans article', cells: ['Herr Lang →', { text: 'Herrn Lang', label: 'datif', tone: 'dative' }] },
            { label: 'Nom ordinaire', cells: ['der Trainer →', { text: 'dem Trainer', label: 'datif', tone: 'dative' }] },
          ],
          note: 'Tous les noms masculins ne suivent pas ce modèle. Dans le dictionnaire, regarde les terminaisons indiquées après le nom. Pour Student, la forme des Studenten te signale le -en.',
        },
      ],
      links: [
        { label: 'Les cas', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
        { label: 'Le génitif', href: '/theorie/grammaire/le-genitif/' },
      ],
    },
    exercise: {
      title: 'Des coups de main dans le quartier',
      instruction: 'Lis les témoignages. Écris le groupe demandé au singulier, avec l’article défini sauf devant un nom de famille.',
      context: [
        { label: 'Mila', text: 'Herr Keller wohnt neben uns. Am Freitag trage ich seine Einkaufstaschen. Sein Sohn Leo ist erst acht. Am Mittwoch erkläre ich Leo die Matheaufgaben.' },
        { label: 'Sami', text: 'In unserem Sportverein arbeitet ein Student als Praktikant. Er macht die Plakate. Der Trainer organisiert das Turnier. Ich helfe beiden.' },
      ],
      items: [
        { cue: 'Qui habite à côté de chez Mila ? Donne son titre et son nom de famille.', sentence: '___ wohnt neben Mila.', gaps: [
          { answer: 'Herr Keller', hint: 'La personne est sujet. Le titre reste au nominatif.' },
        ] },
        { cue: 'Qui Mila aide-t-elle le vendredi ? Reprends le titre et le nom de famille.', sentence: 'Am Freitag hilft Mila ___.', gaps: [
          { answer: 'Herrn Keller', hint: 'Après hilft, le titre Herr prend un -n, même sans article.' },
        ] },
        { cue: 'Leo est le fils du voisin. Utilise Nachbar au génitif pour préciser de qui il est le fils.', sentence: 'Mila hilft dem Sohn ___.', gaps: [
          { answer: 'des Nachbarn', hint: 'Le père de Leo est le voisin de Mila. Le nom prend -n au génitif.', variants: ['des Nachbars'] },
        ] },
        { cue: 'À qui Mila explique-t-elle les exercices ? Emploie Junge, « garçon ».', sentence: 'Mila erklärt ___ die Matheaufgaben.', gaps: [
          { answer: 'dem Jungen', hint: 'La personne à qui on explique quelque chose est au datif. Junge prend un -n.' },
        ] },
        { cue: 'Mila soutient Leo dans son travail. Utilise Junge avec unterstützen.', sentence: 'Am Mittwoch unterstützt Mila ___ beim Lernen.', gaps: [
          { answer: 'den Jungen', hint: 'Pose la question Wen unterstützt Mila? Le nom prend la même terminaison qu’au datif.' },
        ] },
        { cue: 'Qui prépare les affiches ? Utilise Student comme sujet.', sentence: '___ macht die Plakate.', gaps: [
          { answer: 'Der Student', hint: 'Cherche le sujet au nominatif. Le nom garde sa forme de base.' },
        ] },
        { cue: 'Sami aide l’étudiant à préparer les affiches. Utilise Student.', sentence: 'Sami hilft ___ mit den Plakaten.', gaps: [
          { answer: 'dem Studenten', hint: 'Après hilft, mets l’article au datif et ajoute -en à Student.' },
        ] },
        { cue: 'Sami soutient le stagiaire. Utilise Praktikant.', sentence: 'Sami unterstützt ___ im Verein.', gaps: [
          { answer: 'den Praktikanten', hint: 'Après unterstützt, il faut l’accusatif. Praktikant se décline comme Student.' },
        ] },
        { cue: 'À qui Sami donne-t-il un coup de main pour le tournoi ? Reprends le nom de sa fonction dans le texte.', sentence: 'Beim Turnier hilft Sami ___.', gaps: [
          { answer: 'dem Trainer', hint: 'Cherche la personne qui organise le tournoi. Trainer garde sa forme au datif.' },
        ] },
        { cue: 'Précise de qui sont les affiches. Utilise Student au génitif.', sentence: 'Sami zeigt uns die Plakate ___.', gaps: [
          { answer: 'des Studenten', hint: 'Pour dire « de l’étudiant », emploie l’article du génitif masculin et la terminaison -en.' },
        ] },
        { cue: 'Après le tournoi, Sami tient la porte à un collègue du club. Utilise Kollege avec l’article défini.', sentence: 'Sami hält ___ die Tür auf.', gaps: [
          { answer: 'dem Kollegen', hint: 'À qui tient-il la porte ? Le complément est au datif. Ajoute -n au nom.' },
        ] },
        { cue: 'Le stagiaire aide le garçon. Utilise Praktikant puis Junge.', sentence: '___ hilft ___ beim Training.', gaps: [
          { answer: 'Der Praktikant', hint: 'Celui qui donne le coup de main est le sujet. Garde le nom au nominatif.' },
          { answer: 'dem Jungen', hint: 'Celui qui reçoit l’aide est au datif. Ajoute -n au nom.' },
        ] },
      ],
    },
  },
  {
    id: 'statistik',
    menuLabel: 'Sondage',
    titleDe: 'Wo engagieren sich Jugendliche?',
    titleFr: 'Commenter les résultats d’un sondage',
    image: `${illustrations}/statistik.webp`,
    kursbuch: 'ex. 3 p. 55',
    arbeitsbuch: 'ex. 5 p. 56',
    objective: 'Tu compares les chiffres d’un sondage et tu décris combien de jeunes s’engagent dans chaque domaine.',
    rule: {
      title: 'Quelle différence entre wenige et die wenigsten ?',
      explanation: 'Wenige signifie « peu de personnes ». Pour désigner le groupe le moins nombreux de tout le sondage, dis die wenigsten. Pour le groupe le plus nombreux, utilise die meisten. Dans ces phrases, le verbe est au pluriel.',
      examples: [
        {
          label: 'Comparer les groupes',
          rows: [
            { label: '60 sur 100', cells: [{ text: 'Die meisten', label: 'le plus grand groupe', tone: 'nominative' }, { text: 'helfen', label: 'pluriel', tone: 'verb' }, 'in der Schule.'] },
            { label: '8 sur 100', cells: [{ text: 'Nur wenige', label: 'seulement quelques-uns', tone: 'nominative' }, { text: 'helfen', label: 'pluriel', tone: 'verb' }, 'im Verein.'] },
            { label: '1 sur 100', cells: [{ text: 'Die wenigsten', label: 'le plus petit groupe', tone: 'nominative' }, { text: 'helfen', label: 'pluriel', tone: 'verb' }, 'im Tierheim.'] },
          ],
          note: 'Viele signifie « beaucoup ». Einige, manche et ein paar veulent dire « quelques-uns ». Il n’y a pas de pourcentage fixe pour ces mots.',
        },
        {
          label: 'Comparer deux chiffres',
          rows: [
            { label: '33 %', cells: [{ text: 'Mehr als 30 Prozent', label: 'plus de 30 %', tone: 'nominative' }, 'sind im Sportverein aktiv.'] },
            { label: '31 %', cells: [{ text: 'Fast genauso viele', label: 'presque autant', tone: 'nominative' }, 'helfen im Kindergarten.'] },
          ],
          note: 'Pour dire fast genauso viele, compare avec le chiffre de la phrase précédente. Ici, seuls deux points de pourcentage séparent les groupes.',
        },
      ],
      links: [
        { label: 'Le superlatif', href: '/theorie/grammaire/le-superlatif/' },
        { label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Les engagements de 100 jeunes',
      instruction: 'Lis les résultats fictifs et complète les phrases. Plusieurs réponses étaient possibles dans le sondage.',
      context: [
        { label: 'Umfrage', text: '100 Jugendliche, mehrere Antworten möglich' },
        { label: 'Bereiche', text: 'Sportverein 56 % · Schule 74 % · Feuerwehr 6 %' },
        { label: 'Weitere Bereiche', text: 'Tierschutz 54 % · Politik 2 % · Kultur 18 %' },
      ],
      items: [
        { cue: 'Identifie le lieu où le plus de jeunes s’engagent. Reprends un nom du sondage.', sentence: 'Die meisten helfen in der ___.', gaps: [
          { answer: 'Schule', hint: 'Cherche le pourcentage le plus élevé.' },
        ] },
        { cue: 'Quel domaine compte le moins de jeunes ? Reprends le nom du sondage.', sentence: 'Die wenigsten engagieren sich im Bereich ___.', gaps: [
          { answer: 'Politik', hint: 'Repère le chiffre le plus bas de la liste.' },
        ] },
        { cue: 'Écris « les plus nombreux » en deux mots, avec l’article.', sentence: '___ sind in der Schule aktiv.', gaps: [
          { answer: 'Die meisten', hint: 'Le groupe de 74 personnes arrive en tête. Pense au superlatif de viel.' },
        ] },
        { cue: 'Écris « les moins nombreux » en deux mots, avec l’article.', sentence: '___ sind politisch aktiv.', gaps: [
          { answer: 'Die wenigsten', hint: 'Tu compares le groupe de deux personnes avec tous les autres.' },
        ] },
        { cue: 'Quel domaine arrive juste après le club de sport ? Reprends le nom du sondage.', sentence: '56 Prozent helfen im Sportverein. 54 Prozent engagieren sich für den ___.', gaps: [
          { answer: 'Tierschutz', hint: 'Repère le domaine dont le résultat est inférieur de deux points à celui du sport.' },
        ] },
        { cue: 'Reprends l’expression en trois mots qui signifie « presque autant ».', sentence: '56 Prozent sind im Sportverein aktiv. ___ engagieren sich für den Tierschutz.', gaps: [
          { answer: 'Fast genauso viele', hint: 'Les pourcentages 56 et 54 sont proches. Commence par fast.', variants: ['Fast ebenso viele', 'Fast gleich viele', 'Fast genau so viele', 'Beinahe genauso viele', 'Beinahe ebenso viele', 'Beinahe gleich viele'] },
        ] },
        { cue: 'Précise que le résultat dépasse la moitié. Écris « plus de » en deux mots.', sentence: '___ 50 Prozent engagieren sich für den Tierschutz.', gaps: [
          { answer: 'Mehr als', hint: 'Le groupe compte 54 personnes sur 100. Utilise le comparatif de viel suivi de als.' },
        ] },
        { cue: 'Insiste sur le petit nombre de bénévoles. Utilise un mot de la famille de wenig.', sentence: 'Nur ___ helfen bei der Feuerwehr.', gaps: [
          { answer: 'wenige', hint: 'Le chiffre de 6 % est faible, mais ce n’est pas le plus faible.' },
        ] },
        { cue: 'Dis que quelques jeunes s’engagent dans le domaine de la culture. Utilise un pronom en un mot.', sentence: '___ engagieren sich im Bereich Kultur.', gaps: [
          { answer: 'Einige', hint: 'Cherche l’un des deux pronoms du rappel qui signifient « quelques-uns ».', variants: ['Manche'] },
        ] },
        { cue: 'Reformule « quelques-uns » en deux mots, en commençant par ein.', sentence: '___ sind bei der Feuerwehr aktiv.', gaps: [
          { answer: 'Ein paar', hint: 'Le deuxième mot commence par p et s’écrit normalement avec une minuscule.' },
        ] },
        { cue: 'Conjugue mithelfen au présent pour dire que beaucoup donnent un coup de main au club.', sentence: 'Viele ___ im Sportverein mit.', gaps: [
          { answer: 'helfen', hint: 'Viele désigne plusieurs personnes. Le verbe a la même forme qu’avec wir.' },
        ] },
        { cue: 'Utilise mitmachen et « les plus nombreux ». Attention à la place du verbe après le groupe de lieu.', sentence: 'Bei Aktionen in der Schule ___ ___ mit.', gaps: [
          { answer: 'machen', hint: 'La particule mit est déjà à la fin. Le verbe s’accorde au pluriel.' },
          { answer: 'die meisten', hint: 'Le résultat de l’école est le plus élevé. Écris l’article et le pronom.' },
        ] },
      ],
    },
  },
  {
    id: 'schule',
    menuLabel: 'À l’école',
    titleDe: 'Wer hilft bei Problemen?',
    titleFr: 'Le rôle des délégués et des médiateurs',
    image: `${illustrations}/schule.webp`,
    kursbuch: 'ex. 4 p. 56',
    arbeitsbuch: 'ex. 6–7 p. 57',
    objective: 'Tu expliques comment une déléguée défend les intérêts de sa classe et comment un médiateur aide deux élèves à s’entendre.',
    rule: {
      title: 'Quel verbe va avec Interessen, Streit ou Konflikt ?',
      explanation: 'Apprends le nom avec le verbe qui l’accompagne. Pour dire « défendre les intérêts », retiens die Interessen vertreten. Pour dire « régler une dispute », retiens einen Streit schlichten.',
      examples: [
        {
          label: 'Parler au nom de la classe',
          rows: [
            { label: 'Assumer une responsabilité', cells: ['Wir', { text: 'übernehmen', label: 'assumons', tone: 'verb' }, { text: 'Verantwortung.', label: 'une responsabilité', tone: 'accusative' }] },
            { label: 'Défendre des intérêts', cells: ['Mila', { text: 'vertritt', label: 'défend', tone: 'verb' }, { text: 'die Interessen der Klasse.', label: 'les intérêts de la classe', tone: 'accusative' }] },
          ],
          note: 'Avec er ou sie au singulier, vertreten devient vertritt et übernehmen devient übernimmt.',
        },
        {
          label: 'Aider à se mettre d’accord',
          rows: [
            { label: 'Servir de médiateur', cells: ['Wir', { text: 'vermitteln', label: 'servons de médiateurs', tone: 'verb' }, 'zwischen den beiden Schülern.'] },
            { label: 'Régler une dispute', cells: ['Wir', { text: 'schlichten', label: 'réglons', tone: 'verb' }, { text: 'den Streit.', label: 'la dispute', tone: 'accusative' }] },
            { label: 'Résoudre un conflit', cells: ['Wir', { text: 'lösen', label: 'résolvons', tone: 'verb' }, { text: 'den Konflikt.', label: 'le conflit', tone: 'accusative' }] },
          ],
          note: 'Avec vermitteln, indique entre qui tu interviens grâce à zwischen. Avec schlichten et lösen, nomme directement le problème que tu règles.',
        },
      ],
      links: [
        { label: 'Les verbes au présent', href: '/theorie/conjugaison/present/' },
        { label: 'Le verbe dans la phrase', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Deux problèmes à l’école',
      instruction: 'Lis les deux témoignages. Complète avec les expressions du rappel et les mots des textes.',
      context: [
        { label: 'Lea', text: 'Unsere Klasse hat mittags keinen ruhigen Platz für die Hausaufgaben. Als Klassensprecherin spreche ich mit der Direktorin. Jetzt dürfen wir in der Mittagspause die Bibliothek benutzen.' },
        { label: 'Sami', text: 'Zwei Schüler wollen beide am Freitag im Musikraum üben. Als Streitschlichter höre ich beiden aufmerksam zu und bleibe neutral. Sie finden zusammen eine Lösung. Einer übt jetzt am Donnerstag, der andere am Freitag.' },
      ],
      items: [
        { cue: 'Quel rôle permet à Lea de parler au nom de sa classe ?', sentence: 'Lea ist unsere ___.', gaps: [
          { answer: 'Klassensprecherin', hint: 'Reprends le nom féminin après als chez Lea.', variants: ['Klassenvertreterin'] },
        ] },
        { cue: 'Quel verbe exprime le fait de défendre les intérêts de la classe ?', sentence: 'Lea ___ die Interessen ihrer Klasse.', gaps: [
          { answer: 'vertritt', hint: 'Conjugue vertreten avec sie au singulier.' },
        ] },
        { cue: 'Avec qui Lea discute-t-elle pour obtenir une salle ? Indique la fonction.', sentence: 'Lea spricht mit der ___.', gaps: [
          { answer: 'Direktorin', hint: 'Relis la deuxième phrase de Lea.' },
        ] },
        { cue: 'Que pourront faire les élèves à la bibliothèque ? Reprends le nom de l’activité.', sentence: 'In der Bibliothek können die Schüler jetzt ihre ___ machen.', gaps: [
          { answer: 'Hausaufgaben', hint: 'Relis le problème au début du témoignage de Lea.' },
        ] },
        { cue: 'Dis que Lea assume des responsabilités. Complète avec le verbe du rappel.', sentence: 'Lea ___ Verantwortung für ihre Klasse.', gaps: [
          { answer: 'übernimmt', hint: 'Le verbe übernehmen change de voyelle avec Lea.' },
        ] },
        { cue: 'À présent, parle de tous les délégués. Quel nom manque ?', sentence: 'Die Klassensprecher vertreten die ___ ihrer Mitschüler.', gaps: [
          { answer: 'Interessen', hint: 'Ce nom pluriel désigne ce que les délégués défendent.' },
        ] },
        { cue: 'Quel rôle joue Sami dans la dispute ?', sentence: 'Sami ist ___.', gaps: [
          { answer: 'Streitschlichter', hint: 'Reprends le nom de sa fonction après als.', variants: ['Mediator'] },
        ] },
        { cue: 'À propos de quelle salle les élèves se disputent-ils ?', sentence: 'Die beiden Schüler streiten sich um den ___.', gaps: [
          { answer: 'Musikraum', hint: 'Cherche où ils veulent répéter.' },
        ] },
        { cue: 'Comment Sami écoute-t-il les deux élèves ? Et quelle attitude garde-t-il ?', sentence: 'Sami hört ___ zu und bleibt ___.', gaps: [
          { answer: 'aufmerksam', hint: 'Reprends l’adverbe qui décrit sa façon d’écouter.' },
          { answer: 'neutral', hint: 'Il ne prend parti pour personne.' },
        ] },
        { cue: 'Sami fait le lien entre les élèves. Conjugue le verbe du rappel au présent.', sentence: 'Sami ___ zwischen den beiden Schülern.', gaps: [
          { answer: 'vermittelt', hint: 'Quel verbe du rappel se construit avec zwischen ?' },
        ] },
        { cue: 'Quel nouveau jour de répétition aide à régler la dispute ? Complète aussi l’expression avec Streit.', sentence: 'Ein Schüler übt jetzt am ___. So kann Sami den Streit ___.', gaps: [
          { answer: 'Donnerstag', hint: 'Au début, les deux élèves voulaient le vendredi. Cherche l’autre jour.' },
          { answer: 'schlichten', hint: 'Après kann, termine par l’infinitif associé à Streit.', variants: ['lösen', 'beilegen'] },
        ] },
        { cue: 'Les élèves ont trouvé une solution. Exprime le résultat avec Konflikt et le verbe du rappel au passé composé.', sentence: 'Die beiden Schüler haben ihren Konflikt ___.', gaps: [
          { answer: 'gelöst', hint: 'Forme le participe passé de lösen avec ge- et -t.', variants: ['geschlichtet', 'beigelegt'] },
        ] },
      ],
    },
  },
  {
    id: 'streit',
    menuLabel: 'Disputes',
    titleDe: 'Lass uns darüber reden!',
    titleFr: 'Réagir à une dispute et proposer une solution',
    image: `${illustrations}/streit.webp`,
    kursbuch: 'ex. 5 p. 57 et bilan p. 60',
    arbeitsbuch: 'ex. 8 p. 58 et ex. 2 p. 60',
    objective: 'Tu dis ce qui te dérange, tu réponds à un reproche et tu proposes une solution à une ou plusieurs personnes.',
    rule: {
      title: 'Comment parler d’un problème sans accuser l’autre ?',
      explanation: 'Commence par dire ce que tu ressens. Après dass, précise le geste qui te dérange. Si tu as fait une erreur, tu peux t’excuser, puis proposer une solution.',
      examples: [
        {
          label: 'Dire ce qui te dérange',
          rows: [
            { label: 'Ça me dérange que…', cells: [{ text: 'Es stört mich,', label: 'ce que je ressens' }, 'dass du mich nicht', { text: 'fragst.', label: 'verbe à la fin', tone: 'verb' }] },
            { label: 'Ça m’énerve parce que…', cells: [{ text: 'Ich bin genervt,', label: 'ce que je ressens' }, 'weil du nie', { text: 'zuhörst.', label: 'verbe à la fin', tone: 'verb' }] },
          ],
          note: 'Tu peux aussi dire Es ärgert mich, dass … (« Ça me fâche que… »). Avec weil comme avec dass, le verbe conjugué se place à la fin.',
        },
        {
          label: 'Répondre à un reproche',
          rows: [
            { label: 'S’excuser', cells: [{ text: 'Das tut mir leid.', label: 'Je suis désolé.' }] },
            { label: 'Expliquer une erreur', cells: [{ text: 'Das war ein Versehen.', label: 'Je ne l’ai pas fait exprès.' }] },
            { label: 'Signaler qu’on ignorait un fait', cells: [{ text: 'Das habe ich nicht gewusst.', label: 'Je ne le savais pas.' }] },
          ],
          note: 'Si tu as pris le sac de quelqu’un par erreur, tu peux associer les deux premières phrases.',
        },
        {
          label: 'Proposer une solution',
          rows: [
            { label: 'À une personne', cells: ['Was', { text: 'hältst', label: 'verbe avec du', tone: 'verb' }, { text: 'du', label: 'une personne', tone: 'nominative' }, 'davon, wenn wir uns morgen', { text: 'treffen?', label: 'verbe à la fin', tone: 'verb' }] },
            { label: 'À un groupe', cells: ['Was', { text: 'haltet', label: 'verbe avec ihr', tone: 'verb' }, { text: 'ihr', label: 'plusieurs personnes', tone: 'nominative' }, 'davon, wenn wir uns morgen', { text: 'treffen?', label: 'verbe à la fin', tone: 'verb' }] },
            { label: 'On pourrait…', cells: ['Vielleicht', { text: 'könnten', label: 'pourrions', tone: 'verb' }, 'wir uns morgen', { text: 'treffen.', label: 'infinitif', tone: 'tail' }] },
          ],
          note: 'Dans la question, adapte halten à ton interlocuteur. Avec Vielleicht könnten wir …, termine par l’infinitif de l’action proposée.',
        },
      ],
      links: [
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
        { label: 'Les phrases avec weil', href: '/theorie/syntaxe/weil/' },
        { label: 'Les phrases avec wenn', href: '/theorie/syntaxe/wenn/' },
        { label: 'Le Konjunktiv II', href: '/theorie/conjugaison/konjunktiv-ii/' },
      ],
    },
    exercise: {
      title: 'Une clé, un sac et une répétition',
      instruction: 'Complète chaque réplique avec les expressions du rappel. Adapte les verbes à la situation.',
      items: [
        { cue: 'La clé. Noé dit à Mila que cela le dérange qu’elle garde toujours la clé. Utilise stören et behalten.', sentence: 'Es ___ mich, dass du immer den Schlüssel ___.', gaps: [
          { answer: 'stört', hint: 'Le sujet de stören est es.' },
          { answer: 'behältst', hint: 'Avec du, behalten prend un ä et se termine par -st.' },
        ] },
        { cue: 'Mila ignorait que Noé avait besoin de la clé. Complète sa réponse avec wissen au passé composé.', sentence: 'Ach so! Das ___ ich nicht ___.', gaps: [
          { answer: 'habe', hint: 'Choisis l’auxiliaire de wissen avec ich.', variants: ['hab'] },
          { answer: 'gewusst', hint: 'Le participe passé de wissen commence par ge- et contient un u.' },
        ] },
        { cue: 'Mila s’excuse avant de rendre la clé. Complète avec l’expression qui contient leid.', sentence: 'Das ___. Hier ist der Schlüssel.', gaps: [
          { answer: 'tut mir leid', hint: 'Place le verbe tun conjugué, puis le pronom au datif et enfin leid.', variants: ['tut mir sehr leid', 'tut mir echt leid', 'tut mir wirklich leid'] },
        ] },
        { cue: 'Mila propose de déposer la clé chez l’enseignante. Commence par « On pourrait peut-être… » avec vielleicht.', sentence: '___ den Schlüssel nach der Schule bei der Lehrerin abgeben.', gaps: [
          { answer: 'Vielleicht könnten wir', hint: 'Après Vielleicht, place le verbe de modalité au conditionnel puis wir.' },
        ] },
        { cue: 'Le sac. Inès est fâchée que Ben prenne son sac sans demander. Utilise ärgern et nehmen.', sentence: 'Es ___ mich, ___ du einfach meine Tasche ___.', gaps: [
          { answer: 'ärgert', hint: 'Accorde le verbe avec es.' },
          { answer: 'dass', hint: 'Après Es ärgert mich, introduis ce qui la fâche avec « que ».' },
          { answer: 'nimmst', hint: 'Avec du, nehmen change de voyelle et double le m.' },
        ] },
        { cue: 'Ben a confondu deux sacs. Utilise le nom qui indique que c’était involontaire.', sentence: 'Das war ___. Unsere Taschen sehen gleich aus.', gaps: [
          { answer: 'ein Versehen', hint: 'Versehen est neutre. Ajoute l’article indéfini.', variants: ['nur ein Versehen'] },
        ] },
        { cue: 'Ben veut en discuter calmement avec Inès. Emploie lassen à l’impératif et reden.', sentence: '___ in Ruhe darüber ___!', gaps: [
          { answer: 'Lass uns', hint: 'Ben s’adresse à une seule personne et l’invite à agir avec lui.', variants: ['Lass uns mal'] },
          { answer: 'reden', hint: 'Après Lass uns, place l’infinitif en fin de phrase.' },
        ] },
        { cue: 'Ben demande à Inès son avis sur une idée. Complète la question avec halten et le pronom sujet.', sentence: 'Was ___ davon, wenn wir unsere Namen auf die Taschen schreiben?', gaps: [
          { answer: 'hältst du', hint: 'Ben s’adresse à Inès seule. Avec du, le a de halten devient ä.' },
        ] },
        { cue: 'La répétition. Léo en a assez, car ses camarades arrivent en retard. Utilise genervt et kommen.', sentence: 'Ich bin ___, ___ ihr immer zu spät ___.', gaps: [
          { answer: 'genervt', hint: 'Reprends l’adjectif qui décrit l’agacement.' },
          { answer: 'weil', hint: 'Quel mot du rappel signifie « parce que » ?', variants: ['da'] },
          { answer: 'kommt', hint: 'Le sujet est ihr. Mets le verbe à la fin.' },
        ] },
        { cue: 'Léo explique que la salle de répétition ferme à dix-huit heures. Le groupe répond « Nous ne le savions pas ». Utilise wissen au passé composé.', sentence: 'Das ___ nicht ___. Tut uns leid!', gaps: [
          { answer: 'haben wir', hint: 'Le premier mot est Das. Place ensuite l’auxiliaire avant le sujet wir.' },
          { answer: 'gewusst', hint: 'Le participe de wissen reste identique avec wir.' },
        ] },
        { cue: 'Léo propose au groupe de commencer à cinq heures. Utilise la question avec halten et conjugue anfangen.', sentence: 'Was ___ davon, wenn wir um fünf Uhr ___?', gaps: [
          { answer: 'haltet ihr', hint: 'Il s’adresse à plusieurs camarades. Mets le verbe avant ihr.' },
          { answer: 'anfangen', hint: 'Dans la partie avec wenn, la particule an reste attachée au verbe.' },
        ] },
        { cue: 'Une élève propose de répéter le samedi. Utilise können au conditionnel, am Samstag et üben.', sentence: 'Vielleicht ___ wir ___.', gaps: [
          { answer: 'könnten', hint: 'Pour faire une suggestion, emploie la forme de können avec ö et la terminaison de wir.' },
          { answer: 'am Samstag üben', hint: 'Place le jour avant l’infinitif de l’action proposée.' },
        ] },
      ],
    },
  },
  {
    id: 'dieser',
    menuLabel: 'Ce projet',
    titleDe: 'Genau dieses Projekt!',
    titleFr: 'Désigner un projet précis',
    image: `${illustrations}/dieser.webp`,
    kursbuch: 'ex. 5a–b p. 57 et bilan p. 60',
    arbeitsbuch: 'ex. 9 p. 58',
    objective: 'Tu choisis la bonne forme de dies- pour préciser de quel objet ou de quelle action tu parles.',
    rule: {
      title: 'Comment passer de der, die, das à « ce » ou « cette » ?',
      explanation: 'Pour dire « ce », « cette » ou « ces », commence par retrouver l’article défini dans la phrase. Garde sa terminaison après dies-. Ainsi, der devient dieser, die devient diese et den devient diesen. Pour das, retiens dieses.',
      examples: [
        {
          label: 'Le même nom masculin',
          rows: [
            { label: 'Sujet', cells: [{ text: 'Dieser Plan', label: 'der Plan', tone: 'nominative' }, 'ist neu.'] },
            { label: 'Objet', cells: ['Wir lesen', { text: 'diesen Plan.', label: 'den Plan', tone: 'accusative' }] },
            { label: 'Avec mit', cells: ['Wir arbeiten mit', { text: 'diesem Plan.', label: 'dem Plan', tone: 'dative' }] },
          ],
          note: 'Repère d’abord le rôle de Plan dans la phrase. Le genre du nom ne change pas.',
        },
        {
          label: 'Féminin, neutre, pluriel',
          rows: [
            { label: 'Féminin', cells: ['Ich mag', { text: 'diese Idee.', label: 'die Idee', tone: 'accusative' }] },
            { label: 'Après bei', cells: ['Ich helfe bei', { text: 'dieser Aktion.', label: 'der Aktion', tone: 'dative' }] },
            { label: 'Neutre', cells: ['Ich kenne', { text: 'dieses Projekt.', label: 'das Projekt', tone: 'accusative' }] },
            { label: 'Pluriel', cells: ['Wir lesen', { text: 'diese Zettel.', label: 'die Zettel', tone: 'accusative' }] },
          ],
          note: 'Avec bei ou mit, utilise le datif. Au féminin, l’article au datif est der et le démonstratif est donc dieser.',
        },
      ],
      links: [
        { label: 'Les cas', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
        { label: 'Les tableaux de déclinaisons', href: '/theorie/grammaire/tableaux-de-declinaisons/' },
      ],
    },
    exercise: {
      title: 'Une semaine d’entraide',
      instruction: 'Remplace l’article par une forme de dies-. Adapte-la à la phrase et écris aussi le nom.',
      items: [
        { cue: 'der Zettel · Le billet indique le prénom de ton partenaire.', sentence: '___ liegt in meinem Fach.', gaps: [
          { answer: 'Dieser Zettel', hint: 'Le billet est le sujet. Pour der au masculin, reprends la terminaison -er.' },
        ] },
        { cue: 'der Zettel · Tu lis ce billet.', sentence: 'Ich lese ___.', gaps: [
          { answer: 'diesen Zettel', hint: 'Was lese ich? Le masculin passe ici de der à den.' },
        ] },
        { cue: 'der Zettel · Où le nom est-il écrit ?', sentence: 'Auf ___ steht ein Name.', gaps: [
          { answer: 'diesem Zettel', hint: 'Pour l’endroit où le nom est écrit, pense à auf dem.' },
        ] },
        { cue: 'die Person · Cette personne est nouvelle.', sentence: '___ ist neu in unserer Klasse.', gaps: [
          { answer: 'Diese Person', hint: 'Le sujet est féminin. Pars de die.' },
        ] },
        { cue: 'die Person · Tu veux aider cette personne.', sentence: 'Ich möchte ___ helfen.', gaps: [
          { answer: 'dieser Person', hint: 'Helfen demande le datif. Au féminin, pense à der Person.' },
        ] },
        { cue: 'das Projekt · Voici ce que la classe organise.', sentence: 'Unsere Klasse organisiert ___.', gaps: [
          { answer: 'dieses Projekt', hint: 'Au neutre, l’accusatif a la même forme que le nominatif.' },
        ] },
        { cue: 'das Projekt · Beaucoup participent à ce projet.', sentence: 'Bei ___ machen viele mit.', gaps: [
          { answer: 'diesem Projekt', hint: 'Bei impose le datif. L’article défini serait dem.' },
        ] },
        { cue: 'die Aktion · Cette action améliore l’ambiance.', sentence: '___ verbessert das Klassenklima.', gaps: [
          { answer: 'Diese Aktion', hint: 'Le nom est féminin et sujet.' },
        ] },
        { cue: 'die Idee · Nous trouvons cette idée intéressante.', sentence: 'Wir finden ___ interessant.', gaps: [
          { answer: 'diese Idee', hint: 'Au féminin, l’accusatif se construit comme le nominatif.' },
        ] },
        { cue: 'die Woche · Dans le courant de cette semaine, nous aidons les nouveaux.', sentence: 'In ___ helfen wir den Neuen.', gaps: [
          { answer: 'dieser Woche', hint: 'Le repère de temps se dit in der Woche. Transforme der.' },
        ] },
        { cue: 'die Regeln · La déléguée explique ces règles.', sentence: 'Die Klassensprecherin erklärt ___.', gaps: [
          { answer: 'diese Regeln', hint: 'À l’accusatif pluriel, pars de die.' },
        ] },
        { cue: 'der Test · Il faudrait repousser ce test.', sentence: 'Wir sollten ___ verschieben.', gaps: [
          { answer: 'diesen Test', hint: 'Le test est ce que l’on repousse. Utilise le masculin accusatif.' },
        ] },
      ],
    },
  },
  {
    id: 'petition',
    menuLabel: 'Pétition',
    titleDe: 'Ein Radweg zur Schule!',
    titleFr: 'Comprendre et défendre une demande',
    image: `${illustrations}/petition.webp`,
    kursbuch: 'ex. 6a–b p. 58 et ex. 7–8 p. 59',
    arbeitsbuch: 'ex. 10a et 10e p. 59 et ex. 3 p. 60',
    objective: 'Tu repères ce que demandent les élèves, tu expliques pourquoi et tu reconnais les arguments pour ou contre leur projet.',
    rule: {
      title: 'Qui doit agir et pourquoi ?',
      explanation: 'Lis la pétition en te posant quatre questions. Pour distinguer la demande de l’appel à l’aide, regarde à qui le texte s’adresse. Les élèves demandent une solution à la ville et un geste aux lecteurs.',
      examples: [
        {
          label: 'Les quatre questions',
          rows: [
            { label: 'Quel est le problème ?', cells: [{ text: 'Wir haben keinen Platz.', label: 'ce qui manque' }] },
            { label: 'Pourquoi agir maintenant ?', cells: ['Wir starten die Petition,', { text: 'weil die Halle schliesst.', label: 'la raison' }] },
            { label: 'Que demande-t-on ?', cells: ['Wir', { text: 'fordern', label: 'réclamons', tone: 'verb' }, 'eine neue Halle.'] },
            { label: 'Comment aider ?', cells: [{ text: 'Unterschreibt', label: 'signez', tone: 'verb' }, 'unsere Petition!'] },
          ],
          note: 'Pour t’adresser à plusieurs jeunes, pars de ihr unterschreibt. Enlève ihr et place le verbe en tête.',
        },
        {
          label: 'Pour ou contre ?',
          rows: [
            { label: 'Un avantage', cells: ['Ein Argument', { text: 'dafür', label: 'pour le projet' }, 'ist, dass wir auch im Winter trainieren', { text: 'können.', label: 'verbe conjugué', tone: 'verb' }] },
            { label: 'Un inconvénient', cells: ['Ein Argument', { text: 'dagegen', label: 'contre le projet' }, 'ist, dass der Bau viel Geld', { text: 'kostet.', label: 'verbe conjugué', tone: 'verb' }] },
          ],
          note: 'Après dass, place le verbe conjugué à la fin. Si tu as deux verbes, l’infinitif vient juste avant le verbe conjugué.',
        },
      ],
      links: [
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
        { label: 'L’impératif', href: '/theorie/conjugaison/imperatif/' },
      ],
    },
    exercise: {
      title: 'Un trajet plus sûr à vélo',
      instruction: 'Lis la pétition. Complète le résumé, puis les réactions et les slogans.',
      context: [
        { label: '1', text: 'Vom Bahnhof bis zur Schule fahren wir mit dem Rad auf der Strasse. Die Autos fahren dort viel zu schnell.' },
        { label: '2', text: 'Letztes Jahr hat die Stadt unseren Antrag abgelehnt. Wir geben nicht auf! Mit dieser Petition wollen wir zeigen, wie viele Menschen uns unterstützen.' },
        { label: '3', text: 'Wir fordern einen Radweg vom Bahnhof bis zur Schule. Die Stadt soll ihn noch vor dem Winter bauen.' },
        { label: '4', text: 'Unterschreibt am Freitag auf dem Schulhof! Erzählt auch euren Freunden von der Aktion. Jede Unterschrift zählt.' },
      ],
      items: [
        { cue: 'D’où part le trajet ? Reprends le lieu avec la préposition et l’article contractés.', sentence: 'Die Jugendlichen fahren ___ zur Schule.', gaps: [
          { answer: 'vom Bahnhof', hint: 'Le point de départ est au début du premier paragraphe. Contracte von et dem.' },
        ] },
        { cue: 'Quel est le danger ? Reprends les trois mots qui décrivent la vitesse.', sentence: 'Die Autos fahren dort ___.', gaps: [
          { answer: 'viel zu schnell', hint: 'Cherche le groupe qui signifie « beaucoup trop vite ».' },
        ] },
        { cue: 'Pourquoi cette pétition ? Reprends le nom de la première demande et le participe passé du verbe « refuser ».', sentence: 'Die Stadt hat den ___ im letzten Jahr ___.', gaps: [
          { answer: 'Antrag', hint: 'Reprends le nom masculin du deuxième paragraphe. La pétition vient après ce premier essai.' },
          { answer: 'abgelehnt', hint: 'Le participe de ablehnen se forme avec ge entre ab et le radical.' },
        ] },
        { cue: 'Pourquoi les élèves continuent-ils ? Remets wollen et aufgeben dans l’ordre.', sentence: 'Sie starten eine Petition, weil sie nicht ___.', gaps: [
          { answer: 'aufgeben wollen', hint: 'Avec weil, le verbe de modalité conjugué vient après l’infinitif.' },
        ] },
        { cue: 'Que réclament les élèves ? Donne l’article indéfini et le nom du projet.', sentence: 'Die Jugendlichen fordern ___.', gaps: [
          { answer: 'einen Radweg', hint: 'Repère la solution au paragraphe 3. Weg est masculin et c’est ici ce qu’on réclame.' },
        ] },
        { cue: 'Pour quand ? Reprends le délai de la pétition sans le mot noch.', sentence: 'Die Stadt soll den Radweg noch ___ bauen.', gaps: [
          { answer: 'vor dem Winter', hint: 'Cherche la saison après vor et garde l’article au datif.' },
        ] },
        { cue: 'Où signer vendredi ? Reprends le groupe de lieu du dernier paragraphe.', sentence: 'Am Freitag kann man ___ unterschreiben.', gaps: [
          { answer: 'auf dem Schulhof', hint: 'La collecte a lieu dans la cour de l’école. Reprends la préposition et l’article avec le nom.' },
        ] },
        { cue: 'Mia tient à la sécurité. Complète avec dafür ou dagegen et place können et fahren.', sentence: 'Ein Argument ___ ist, dass wir dann sicher zur Schule ___.', gaps: [
          { answer: 'dafür', hint: 'Un trajet plus sûr est un avantage du projet.' },
          { answer: 'fahren können', hint: 'Après dass, le verbe conjugué se place tout à la fin, après l’infinitif.' },
        ] },
        { cue: 'Leo trouve le projet trop cher. Choisis dafür ou dagegen et conjugue kosten au présent.', sentence: 'Ein Argument ___ ist, dass der Radweg zu viel Geld ___.', gaps: [
          { answer: 'dagegen', hint: 'Leo voit le prix comme un obstacle à la construction.' },
          { answer: 'kostet', hint: 'Le sujet der Radweg est au singulier. Le radical de kosten finit en t.' },
        ] },
        { cue: 'Nora veut protéger la nature. Écris « je suis pour » avec un mot en da-, puis emploie der Umweltschutz avec son article.', sentence: '___, weil der Radweg gut für ___ ist.', gaps: [
          { answer: 'Ich bin dafür', hint: 'Reprends le mot qui renvoie à un argument favorable avec ich et sein.' },
          { answer: 'den Umweltschutz', hint: 'Le mot composé finit par Schutz. Après für, mets l’article masculin à l’accusatif.' },
        ] },
        { cue: 'Sur l’affiche, demande à plusieurs élèves de signer. Utilise unterschreiben.', sentence: '___ am Freitag unsere Petition!', gaps: [
          { answer: 'Unterschreibt', hint: 'Pars du présent avec ihr, retire le pronom et garde le préfixe attaché.' },
        ] },
        { cue: 'Invite plusieurs élèves à aider la classe. Utilise helfen et complète avec le pluriel de Unterschrift.', sentence: '___ uns, ___ zu sammeln!', gaps: [
          { answer: 'Helft', hint: 'Pour parler à plusieurs personnes, garde le e du radical de helfen et ajoute la terminaison de ihr.' },
          { answer: 'Unterschriften', hint: 'On récolte des signatures. Le pluriel de ce nom féminin se termine par -en.' },
        ] },
      ],
    },
  },
  {
    id: 'verben',
    menuLabel: 'Prépositions',
    titleDe: 'Warten, träumen, sich engagieren',
    titleFr: 'Choisir la préposition et le cas après un verbe',
    image: `${illustrations}/verben.webp`,
    kursbuch: 'ex. 6c–d p. 58',
    arbeitsbuch: 'ex. 10b–d p. 59',
    objective: 'Tu retrouves la préposition qui va avec le verbe et tu mets le groupe nominal au bon cas.',
    rule: {
      title: 'Quelle préposition et quel cas après le verbe ?',
      explanation: 'En français, tu dis « J’attends le bus ». En allemand, il faut une préposition. Retiens warten auf avec l’accusatif. Tu peux alors passer de der Bus à Ich warte auf den Bus. Fais de même avec les autres verbes.',
      examples: [
        {
          label: 'Le même nom, deux cas',
          rows: [
            { label: 'Attendre', cells: ['Wir', { text: 'warten', label: 'attendons', tone: 'verb' }, { text: 'auf', label: 'préposition', tone: 'preposition' }, { text: 'einen Radweg.', label: 'accusatif', tone: 'accusative' }] },
            { label: 'Rêver de', cells: ['Wir', { text: 'träumen', label: 'rêvons', tone: 'verb' }, { text: 'von', label: 'préposition', tone: 'preposition' }, { text: 'einem Radweg.', label: 'datif', tone: 'dative' }] },
            { label: 'Parler de', cells: ['Wir', { text: 'erzählen', label: 'parlons', tone: 'verb' }, 'euch', { text: 'von', label: 'préposition', tone: 'preposition' }, { text: 'dem Projekt.', label: 'datif', tone: 'dative' }] },
          ],
          note: 'Après von, le masculin et le neutre prennent dem ou einem, et le féminin prend der ou einer. On peut dire vom au lieu de von dem.',
        },
        {
          label: 'Avec l’accusatif',
          rows: [
            { label: 'S’intéresser à', cells: ['Ich interessiere mich', { text: 'für', label: 'préposition', tone: 'preposition' }, { text: 'den Sport.', label: 'accusatif', tone: 'accusative' }] },
            { label: 'S’engager pour', cells: ['Ich engagiere mich', { text: 'für', label: 'préposition', tone: 'preposition' }, { text: 'den Tierschutz.', label: 'accusatif', tone: 'accusative' }] },
            { label: 'S’occuper de', cells: ['Ich kümmere mich', { text: 'um', label: 'préposition', tone: 'preposition' }, { text: 'die Plakate.', label: 'accusatif', tone: 'accusative' }] },
            { label: 'Penser à', cells: ['Ich denke', { text: 'an', label: 'préposition', tone: 'preposition' }, { text: 'das Treffen.', label: 'accusatif', tone: 'accusative' }] },
          ],
          note: 'À l’accusatif, seul le masculin change d’article au singulier. Der devient den et ein devient einen. Die et das restent identiques.',
        },
        {
          label: 'Réagir à une nouvelle',
          rows: [
            { label: 'Je suis content', cells: ['Ich freue mich', { text: 'über', label: 'préposition', tone: 'preposition' }, { text: 'den Erfolg.', label: 'accusatif', tone: 'accusative' }] },
            { label: 'Je m’énerve', cells: ['Ich ärgere mich', { text: 'über', label: 'préposition', tone: 'preposition' }, { text: 'den Lärm.', label: 'accusatif', tone: 'accusative' }] },
          ],
          note: 'Pour réagir à ce qui vient de se passer, les deux verbes se construisent ici avec über et l’accusatif.',
        },
      ],
      links: [
        { label: 'Les verbes à préposition', href: '/theorie/grammaire/verbes-a-preposition/' },
        { label: 'Les prépositions', href: '/theorie/grammaire/les-prepositions/' },
        { label: 'Les cas', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
      ],
    },
    exercise: {
      title: 'Des affiches à la réponse de la ville',
      instruction: 'Ajoute la préposition et tout le groupe indiqué. Adapte son article au cas demandé par le verbe.',
      items: [
        { cue: 'ein Radweg', sentence: 'Schon lange träumen wir ___.', gaps: [
          { answer: 'von einem Radweg', hint: 'Träumen se construit avec von. Au datif masculin, ein se termine par -em.' },
        ] },
        { cue: 'das Projekt', sentence: 'Auch die Eltern interessieren sich ___.', gaps: [
          { answer: 'für das Projekt', hint: 'On s’intéresse à quelque chose avec sich interessieren für. L’article neutre ne change pas à l’accusatif.' },
        ] },
        { cue: 'der Umweltschutz', sentence: 'Viele aus unserer Klasse engagieren sich ___.', gaps: [
          { answer: 'für den Umweltschutz', hint: 'Avec sich engagieren, la cause défendue suit für. Passe du masculin der à l’accusatif.' },
        ] },
        { cue: 'die Plakate (pluriel)', sentence: 'Wer kümmert sich ___ für die Demo?', gaps: [
          { answer: 'um die Plakate', hint: 'Sich kümmern va avec um. Le pluriel garde son article à l’accusatif.' },
        ] },
        { cue: 'unser Treffen', sentence: 'Denk bitte ___ am Freitag!', gaps: [
          { answer: 'an unser Treffen', hint: 'Même à l’impératif, denken garde an. L’accusatif du neutre unser Treffen ne prend pas de terminaison.' },
        ] },
        { cue: 'die Aktion (utilise le datif)', sentence: 'Auf dem Schulhof erzählen wir den anderen ___.', gaps: [
          { answer: 'von der Aktion', hint: 'Les destinataires sont déjà indiqués par den anderen. Le sujet dont on parle vient après von. Mets die Aktion au datif.' },
        ] },
        { cue: 'jede Unterschrift', sentence: 'Wir haben schon hundert Namen auf der Liste und freuen uns ___.', gaps: [
          { answer: 'über jede Unterschrift', hint: 'Les signatures sont déjà là. Utilise über et l’accusatif féminin.' },
        ] },
        { cue: 'der Verkehr', sentence: 'Die Eltern ärgern sich ___ vor der Schule.', gaps: [
          { answer: 'über den Verkehr', hint: 'Cherche la préposition de sich ärgern. Verkehr est masculin, à mettre à l’accusatif.' },
        ] },
        { cue: 'ein Gespräch', sentence: 'Seit zwei Wochen warten wir ___ mit der Stadtverwaltung.', gaps: [
          { answer: 'auf ein Gespräch', hint: 'Warten demande auf avec l’accusatif. Gespräch est neutre.' },
        ] },
        { cue: 'unser Antrag (penser à notre demande)', sentence: 'Bei der Sitzung denken die Politiker auch ___.', gaps: [
          { answer: 'an unseren Antrag', hint: 'Pour dire « penser à », utilise denken an. Le possessif unser prend la terminaison -en devant un nom masculin à l’accusatif.' },
        ] },
        { cue: 'der Erfolg (utilise le datif)', sentence: 'Die Stadt baut den Radweg! Wir erzählen unseren Freunden ___.', gaps: [
          { answer: 'vom Erfolg', hint: 'Pour raconter un succès, pense à erzählen von et mets der Erfolg au datif. Tu peux contracter von et l’article.', variants: ['von dem Erfolg'] },
        ] },
        { cue: 'dieser Radweg', sentence: 'Ihr habt so lange ___ geträumt. Jetzt ist er endlich da!', gaps: [
          { answer: 'von diesem Radweg', hint: 'Retrouve l’infinitif de geträumt. Après la préposition de ce verbe, dieser prend la même terminaison que dem.' },
        ] },
      ],
    },
  },
];
