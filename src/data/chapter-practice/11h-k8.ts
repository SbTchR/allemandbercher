import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/11h-k8';

export const chapterElevenEightPractice: ChapterPart[] = [
  {
    id: 'plaene',
    menuLabel: 'Projets',
    titleDe: 'Nach der Schule',
    titleFr: 'Parler de ses projets',
    image: `${illustrations}/plaene.webp`,
    kursbuch: 'ex. 1 p. 69',
    arbeitsbuch: 'ex. 1 p. 69 et ex. 1 p. 76',
    objective: 'Tu distingues stage, emploi de vacances et formation, puis tu exprimes une intention ou un espoir.',
    rule: {
      title: 'Que dire quand ton projet est encore incertain ?',
      explanation: 'Pour annoncer ton intention, utilise Ich habe vor, … zu + infinitif. Pour dire ce que tu espères, commence par Ich hoffe, dass … et place le verbe conjugué à la fin. Pour une question encore ouverte, utilise Ich weiss noch nicht, ob … (« Je ne sais pas encore si… »).',
      examples: [
        {
          label: 'Ce que je prévois',
          rows: [
            { label: 'Mon projet', cells: ['Ich', { text: 'habe', label: 'verbe conjugué', tone: 'verb' }, 'vor, im Juli', { text: 'zu arbeiten.', label: 'zu + infinitif', tone: 'tail' }] },
            { label: 'Avec möchte', cells: ['Im Juli', { text: 'möchte', label: 'verbe conjugué', tone: 'verb' }, 'ich', { text: 'arbeiten.', label: 'sans zu', tone: 'tail' }] },
          ],
          note: 'Dans la première phrase, c’est toujours moi qui ferai le travail. Après la virgule, je ne répète donc pas ich.',
        },
        {
          label: 'Ce que j’espère',
          rows: [
            { label: 'Un espoir', cells: ['Ich hoffe, dass ich den Job', { text: 'bekomme.', label: 'verbe à la fin', tone: 'verb' }] },
            { label: 'Un doute', cells: ['Ich weiss noch nicht, ob ich den Job', { text: 'bekomme.', label: 'verbe à la fin', tone: 'verb' }] },
          ],
          note: 'Dans les deux phrases, écris le sujet après dass ou ob. Tu peux aussi changer de sujet, par exemple Ich hoffe, dass du mitkommst.',
        },
        {
          label: 'Un souhait qui se réalise',
          rows: [
            { label: 'Je réalise un souhait.', cells: ['Ich', { text: 'erfülle', label: 'verbe', tone: 'verb' }, { text: 'mir', label: 'pour moi', tone: 'dative' }, { text: 'einen Wunsch.', label: 'quoi ?', tone: 'accusative' }] },
            { label: 'Tu réalises un souhait.', cells: ['Du', { text: 'erfüllst', label: 'verbe', tone: 'verb' }, { text: 'dir', label: 'pour toi', tone: 'dative' }, 'einen Wunsch.'] },
          ],
          note: 'Dans sich einen Wunsch erfüllen, le souhait est à l’accusatif. Pour dire qui en profite, utilise le datif (mir, dir).',
        },
      ],
      links: [
        { label: 'Les phrases infinitives', href: '/theorie/syntaxe/les-infinitives/' },
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
        { label: 'Les questions indirectes', href: '/theorie/syntaxe/les-questions-indirectes/' },
      ],
    },
    exercise: {
      title: 'Trois parcours après la dernière sonnerie',
      instruction: 'Lis les projets de Noa, de Selin et de Jo. Complète avec le vocabulaire et les tournures du rappel.',
      context: [
        { label: 'Noa', text: 'Ich bin für fünf Tage in einer Bäckerei und lerne den Beruf kennen. Im August beginnt dort meine Ausbildung.' },
        { label: 'Selin', text: 'Im Juli arbeite ich im Café am See. Mit dem Geld möchte ich mir eine Reise nach Italien bezahlen.' },
        { label: 'Jo', text: 'Ich mache bald die Matura. Danach möchte ich studieren. Vielleicht gehe ich nach Bern.' },
      ],
      items: [
        { cue: 'Noa découvre le métier pendant quelques jours. De quoi s’agit-il ? Donne le nom avec un article indéfini.', sentence: 'Noa macht in der Bäckerei ___.', gaps: [
          { answer: 'ein Praktikum', hint: 'Ce stage permet de découvrir le métier avant de choisir sa formation.', variants: ['ein Schnupperpraktikum', 'ein Kurzpraktikum', 'ein Betriebspraktikum'] },
        ] },
        { cue: 'En août, Noa commencera à apprendre le métier. Reprends le nom de la formation avec un article indéfini.', sentence: 'Im August beginnt Noa dort ___.', gaps: [
          { answer: 'eine Ausbildung', hint: 'En Suisse, on parle aussi de Lehre. Le nom du texte commence par Aus-.', variants: ['eine Lehre', 'eine Berufsausbildung'] },
        ] },
        { cue: 'Selin a trouvé un travail payé pour l’été. Quel nom composé désigne ce job ?', sentence: 'Selin hat einen ___ gefunden.', gaps: [
          { answer: 'Ferienjob', hint: 'Combine le mot qui désigne les vacances et le mot Job.', variants: ['Sommerjob'] },
        ] },
        { cue: 'Selin parle de son voyage. Emploie sich einen Wunsch erfüllen au présent. Place le verbe et ich dans le premier trou, puis le pronom au datif.', sentence: 'Mit dem Geld ___ ___ einen Wunsch.', gaps: [
          { answer: 'erfülle ich', hint: 'L’indication Mit dem Geld vient en premier. Ajoute le verbe conjugué puis ich.' },
          { answer: 'mir', hint: 'Selin réalise son propre souhait. Le pronom de ich est ici au datif.' },
        ] },
        { cue: 'Jo aimerait étudier. Complète avec le nom allemand de l’université.', sentence: 'Jo möchte später an der ___ studieren.', gaps: [
          { answer: 'Universität', hint: 'Le nom ressemble au français et se termine par -tät.', variants: ['Uni'] },
        ] },
        { cue: 'Comment s’appelle la maturité en Suisse, puis en Allemagne ?', sentence: 'Jo macht in der Schweiz die ___. In Deutschland heisst dieser Abschluss ___.', gaps: [
          { answer: 'Matura', hint: 'Le mot suisse du chapitre commence par Mat-.', variants: ['Maturität'] },
          { answer: 'Abitur', hint: 'Le mot allemand commence par Ab-.', variants: ['das Abitur'] },
        ] },
        { cue: 'Noa exprime son intention. Utilise arbeiten après vor.', sentence: 'Ich habe vor, später in einer Bäckerei ___.', gaps: [
          { answer: 'zu arbeiten', hint: 'Ajoute le petit mot qui précède l’infinitif après vorhaben.' },
        ] },
        { cue: 'Selin dit ce qu’elle aimerait faire. Place ich et möchte, puis utilise reisen.', sentence: 'Im Herbst ___ nach Italien ___.', gaps: [
          { answer: 'möchte ich', hint: 'Après Im Herbst, le verbe passe devant ich.' },
          { answer: 'reisen', hint: 'Après möchte, utilise l’infinitif seul.' },
        ] },
        { cue: 'Jo espère réussir. Ajoute le mot qui introduit l’espoir et conjugue bestehen.', sentence: 'Ich hoffe, ___ ich die Prüfung ___.', gaps: [
          { answer: 'dass', hint: 'L’espoir s’exprime avec hoffen suivi d’une subordonnée.' },
          { answer: 'bestehe', hint: 'Avec ich, la forme de bestehen se termine par -e.' },
        ] },
        { cue: 'Jo hésite encore. Utilise « si » et le verbe studieren au présent.', sentence: 'Ich weiss noch nicht, ___ ich in Bern ___.', gaps: [
          { answer: 'ob', hint: 'C’est une question à laquelle on répondrait par oui ou non.' },
          { answer: 'studiere', hint: 'À la fin de la subordonnée, conjugue studieren avec ich.' },
        ] },
        { cue: 'Selin prévoit de gagner de l’argent. Utilise vorhaben avec ich, puis verdienen.', sentence: 'Ich ___ vor, im Sommer Geld ___.', gaps: [
          { answer: 'habe', hint: 'La partie conjuguée de vorhaben est celle de haben.' },
          { answer: 'zu verdienen', hint: 'Après la virgule, fais précéder l’infinitif de zu.' },
        ] },
        { cue: 'Selin veut devenir indépendante de ses parents. Écris « indépendante », puis « de mes parents » avec von.', sentence: 'Wenn ich selbst Geld verdiene, bin ich ___ ___.', gaps: [
          { answer: 'unabhängig', hint: 'Ce mot de la famille de abhängig commence par un préfixe négatif.' },
          { answer: 'von meinen Eltern', hint: 'Après von, mets le possessif au datif pluriel.' },
        ] },
      ],
    },
  },
  {
    id: 'fragen',
    menuLabel: 'Questions',
    titleDe: 'Woran oder an wen?',
    titleFr: 'Poser une question sur un évènement ou une personne',
    image: `${illustrations}/fragen.webp`,
    kursbuch: 'ex. 2 p. 70',
    arbeitsbuch: 'ex. 2–3 p. 70',
    objective: 'Tu demandes de quoi ou de qui on parle en gardant la préposition du verbe.',
    rule: {
      title: 'De quoi te souviens-tu ? De qui te souviens-tu ?',
      explanation: 'Repère la préposition du verbe. Pour une chose ou un évènement, ajoute-la à wo en un seul mot. Si elle commence par une voyelle, glisse un r entre les deux. Pour une personne, place la préposition devant wen à l’accusatif ou wem au datif.',
      examples: [
        {
          label: 'Avec an',
          rows: [
            { label: 'Un évènement', cells: [{ text: 'Woran', label: 'wo + r + an' }, 'erinnerst du dich?'] },
            { label: 'La réponse', cells: [{ text: 'An', label: 'préposition', tone: 'preposition' }, { text: 'den Ausflug.', label: 'accusatif', tone: 'accusative' }] },
            { label: 'Une personne', cells: [{ text: 'An', label: 'préposition', tone: 'preposition' }, { text: 'wen', label: 'accusatif', tone: 'accusative' }, 'erinnerst du dich?'] },
            { label: 'La réponse', cells: [{ text: 'An', label: 'préposition', tone: 'preposition' }, { text: 'unseren Lehrer.', label: 'accusatif', tone: 'accusative' }] },
          ],
          note: 'Apprends sich erinnern an avec l’accusatif. La question sur une personne garde le même cas que la réponse.',
        },
        {
          label: 'Avec von',
          rows: [
            { label: 'Un rêve de voyage', cells: [{ text: 'Wovon', label: 'wo + von' }, 'träumst du?'] },
            { label: 'La réponse', cells: [{ text: 'Von', label: 'préposition', tone: 'preposition' }, { text: 'einer Reise.', label: 'datif', tone: 'dative' }] },
            { label: 'Une personne', cells: [{ text: 'Von', label: 'préposition', tone: 'preposition' }, { text: 'wem', label: 'datif', tone: 'dative' }, 'träumst du?'] },
            { label: 'La réponse', cells: [{ text: 'Von', label: 'préposition', tone: 'preposition' }, { text: 'meiner Freundin.', label: 'datif', tone: 'dative' }] },
          ],
          note: 'Von commence par une consonne, comme mit et vor. On dit donc wovon, womit et wovor. Ces trois prépositions prennent ici le datif.',
        },
        {
          label: 'Auf ou über ?',
          rows: [
            { label: 'La sortie est prévue', cells: [{ text: 'Worauf', label: 'wo + r + auf' }, 'freust du dich?'] },
            { label: 'J’ai hâte d’y aller.', cells: ['Ich freue mich', { text: 'auf', label: 'préposition', tone: 'preposition' }, { text: 'den Ausflug.', label: 'accusatif', tone: 'accusative' }] },
            { label: 'Une photo vient d’arriver', cells: [{ text: 'Worüber', label: 'wo + r + über' }, 'freust du dich?'] },
            { label: 'Elle me fait plaisir.', cells: ['Ich freue mich', { text: 'über', label: 'préposition', tone: 'preposition' }, { text: 'das Foto.', label: 'accusatif', tone: 'accusative' }] },
          ],
          note: 'Avec sich freuen, choisis auf pour ce que tu attends avec plaisir et über pour ce qui te fait déjà plaisir. Les deux prennent l’accusatif.',
        },
      ],
      links: [
        { label: 'Les verbes à préposition', href: '/theorie/grammaire/verbes-a-preposition/' },
        { label: 'Les questions', href: '/theorie/syntaxe/les-questions/' },
        { label: 'Les prépositions', href: '/theorie/grammaire/les-prepositions/' },
      ],
    },
    exercise: {
      title: 'Les souvenirs de la classe',
      instruction: 'Complète la question. Quand la réponse est à compléter, ajoute la préposition et le groupe indiqué au bon cas.',
      items: [
        { cue: 'Lia se souvient du camp de ski. Dans la réponse, utilise das Skilager avec la bonne préposition.', sentence: '___ erinnerst du dich besonders gern? – ___.', gaps: [
          { answer: 'Woran', hint: 'Retrouve la préposition de sich erinnern. Elle commence par une voyelle, il faut donc un r après wo.' },
          { answer: 'An das Skilager', hint: 'Garde an et ajoute le nom du camp avec son article. À l’accusatif, le neutre das reste inchangé.', variants: ['Ans Skilager'] },
        ] },
        { cue: 'Lia parle cette fois de sa prof de sport. Interroge-la sur cette personne.', sentence: '___ erinnerst du dich noch? – An meine Sportlehrerin.', gaps: [
          { answer: 'An wen', hint: 'Garde la préposition de la réponse, puis le mot interrogatif pour une personne à l’accusatif.' },
        ] },
        { cue: 'Noé raconte le tournoi de foot à ses parents. Demande-lui de quel évènement il leur parle avec erzählen von.', sentence: '___ erzählst du deinen Eltern? – Vom Fussballturnier.', gaps: [
          { answer: 'Wovon', hint: 'Le tournoi est un évènement. Ajoute von directement à wo.' },
        ] },
        { cue: 'Noé parle de son entraîneur. Pose la question avec erzählen von et complète la réponse avec mein Trainer au bon cas.', sentence: '___ erzählst du so oft? – ___.', gaps: [
          { answer: 'Von wem', hint: 'Dans la question sur une personne, von est suivi du datif.' },
          { answer: 'Von meinem Trainer', hint: 'La préposition von demande le datif. Ajoute -em à mein devant le nom masculin.' },
        ] },
        { cue: 'La pluie énerve un élève pendant la course d’école. Utilise der Regen avec la bonne préposition dans la réponse.', sentence: '___ ärgerst du dich? – ___.', gaps: [
          { answer: 'Worüber', hint: 'Pense à sich ärgern über. Pour la pluie, utilise wo suivi d’un r et de la préposition.' },
          { answer: 'Über den Regen', hint: 'Sich ärgern über demande l’accusatif. L’article masculin der change de forme.' },
        ] },
        { cue: 'Cette fois, l’élève s’énerve contre deux camarades. Pose la question sur les personnes.', sentence: '___ ärgerst du dich? – Über zwei Mitschüler.', gaps: [
          { answer: 'Über wen', hint: 'Même pour plusieurs personnes, garde le mot interrogatif de l’accusatif après über.' },
        ] },
        { cue: 'Vous vous occupez des textes de l’album. La question porte sur les textes.', sentence: '___ kümmert ihr euch? – Um die Texte für unser Souvenirbuch.', gaps: [
          { answer: 'Worum', hint: 'Sich kümmern va avec um. Ajoute cette préposition à wo sans oublier la lettre de liaison.' },
        ] },
        { cue: 'On va commencer par les photos du concert. Demande par quoi commencer.', sentence: '___ fangen wir an? – Mit den Fotos vom Schulkonzert.', gaps: [
          { answer: 'Womit', hint: 'An est la particule de anfangen. La préposition recherchée est au début de la réponse.' },
        ] },
        { cue: 'Mila a peur du premier concert devant l’école. Interroge-la sur ce qui lui fait peur.', sentence: '___ hast du Angst? – Vor dem ersten Schulkonzert.', gaps: [
          { answer: 'Wovor', hint: 'Angst haben se construit avec vor. Le concert est un évènement.' },
        ] },
        { cue: 'Son frère a peur d’un professeur. Dans la réponse, utilise mein Chemielehrer avec la bonne préposition.', sentence: '___ hast du Angst? – ___.', gaps: [
          { answer: 'Vor wem', hint: 'Dans Angst haben vor, la préposition est suivie du datif. Demande de qui il s’agit.' },
          { answer: 'Vor meinem Chemielehrer', hint: 'Après Angst haben vor, mets le possessif au datif masculin.' },
        ] },
        { cue: 'Le tournoi aura lieu samedi prochain. Tu te réjouis d’y participer. Ajoute le groupe avec das Turnier dans la réponse.', sentence: '___ freust du dich schon? – ___ am nächsten Samstag.', gaps: [
          { answer: 'Worauf', hint: 'Le tournoi est encore à venir. Relie wo à la préposition qui exprime « avoir hâte de ».' },
          { answer: 'Auf das Turnier', hint: 'L’évènement est à venir. Avec auf, mets das Turnier à l’accusatif.', variants: ['Aufs Turnier'] },
        ] },
        { cue: 'Le tournoi est terminé. Votre victoire te fait plaisir. Utilise unser Sieg avec la bonne préposition dans la réponse.', sentence: '___ freust du dich gerade? – ___!', gaps: [
          { answer: 'Worüber', hint: 'La victoire est déjà là. Utilise la préposition de sich freuen qui exprime cette joie, avec wo et un r.' },
          { answer: 'Über unseren Sieg', hint: 'Choisis über pour cette bonne nouvelle. Le possessif prend -en à l’accusatif masculin.' },
        ] },
      ],
    },
  },
  {
    id: 'album',
    menuLabel: 'Album',
    titleDe: 'Unser Souvenirbuch',
    titleFr: 'Raconter ses souvenirs et faire le bilan',
    image: `${illustrations}/album.webp`,
    kursbuch: 'ex. 2c p. 70 et ex. 3–4 p. 71',
    arbeitsbuch: 'ex. 2c–d p. 70',
    objective: 'Tu reprends un évènement ou une personne sans répéter son nom et tu précises ce que les élèves ont appris.',
    rule: {
      title: 'Comment éviter de répéter le nom ?',
      explanation: 'Repère ce que tu veux reprendre et retrouve la préposition du verbe. Pour une chose ou un évènement, remplace wo par da dans le mot interrogatif. Pour une personne, garde la préposition et choisis le pronom au bon cas.',
      examples: [
        {
          label: 'Un évènement',
          rows: [
            { label: 'Le camp', cells: ['Ich erinnere mich', { text: 'an', label: 'préposition', tone: 'preposition' }, { text: 'das Skilager.', label: 'accusatif', tone: 'accusative' }] },
            { label: 'Woran ?', cells: [{ text: 'Daran', label: 'da + r + an' }, 'erinnere ich mich gern.'] },
            { label: 'Les photos', cells: ['Ich freue mich', { text: 'über', label: 'préposition', tone: 'preposition' }, { text: 'die Fotos.', label: 'accusatif', tone: 'accusative' }] },
            { label: 'Worüber ?', cells: [{ text: 'Darüber', label: 'da + r + über' }, 'freue ich mich sehr.'] },
          ],
          note: 'Même si tu reprends plusieurs photos, darüber ne change pas. Comme pour wo, ajoute un r devant une voyelle. Devant une consonne, tu obtiens par exemple dafür ou damit.',
        },
        {
          label: 'Une personne',
          rows: [
            { label: 'Le joueur', cells: ['Ich ärgere mich', { text: 'über', label: 'préposition', tone: 'preposition' }, { text: 'den Spieler.', label: 'accusatif', tone: 'accusative' }] },
            { label: 'Über wen ?', cells: ['Ich ärgere mich', { text: 'über', label: 'préposition', tone: 'preposition' }, { text: 'ihn.', label: 'accusatif', tone: 'accusative' }] },
            { label: 'La photographe', cells: ['Ich arbeite', { text: 'mit', label: 'préposition', tone: 'preposition' }, { text: 'der Fotografin.', label: 'datif', tone: 'dative' }] },
            { label: 'Mit wem ?', cells: ['Ich arbeite', { text: 'mit', label: 'préposition', tone: 'preposition' }, { text: 'ihr.', label: 'datif', tone: 'dative' }] },
          ],
          note: 'Avec sich ärgern über et sich erinnern an, emploie ihn pour un garçon et sie pour une fille. Avec mit, emploie ihm ou ihr.',
        },
        {
          label: 'Le bilan',
          rows: [
            { label: 'Un progrès', cells: ['Ich kann jetzt', { text: 'auf Deutsch', label: 'en allemand' }, 'ein Lied', { text: 'singen.', label: 'infinitif', tone: 'tail' }] },
            { label: 'Un plaisir', cells: [{ text: 'Das Singen', label: 'sujet', tone: 'nominative' }, 'hat mir', { text: 'am meisten Spass', label: 'le plus de plaisir' }, 'gemacht.'] },
            { label: 'Un objectif', cells: ['Ich möchte noch besser', { text: 'singen lernen.', label: 'apprendre à chanter', tone: 'tail' }] },
          ],
          note: 'Distingue ce que tu sais déjà faire avec ich kann jetzt de ce que tu veux encore apprendre avec ich möchte noch … lernen.',
        },
      ],
      links: [
        { label: 'Les verbes à préposition', href: '/theorie/grammaire/verbes-a-preposition/' },
        { label: 'Les pronoms personnels', href: '/theorie/grammaire/les-pronoms-personnels/' },
        { label: 'Les verbes de modalité dans la phrase', href: '/theorie/syntaxe/les-phrases-avec-verbe-de-modalite/' },
      ],
    },
    exercise: {
      title: 'Trois années dans un album',
      instruction: 'Lis les témoignages. Reprends les mots indiqués sans les répéter, puis complète le bilan.',
      context: [
        { label: 'Eli', text: 'Beim Schulkonzert hat Leo meine Gitarre vergessen. Ich war sauer auf ihn. Zum Glück hat mein Bruder sie gebracht. Am Ende haben alle mitgesungen!' },
        { label: 'Aylin', text: 'An den Projekttagen habe ich mit Nora im Labor gearbeitet. Das Beste waren unsere Experimente. Jetzt erkläre ich sie selbst auf Deutsch!' },
        { label: 'Für das Souvenirbuch', text: 'Nora hat die Fotos geschickt. Eli schreibt bis Freitag die Texte unter die Bilder. Aylin ist mit ihren eigenen Fotos noch nicht zufrieden und möchte einen Fotokurs machen.' },
      ],
      items: [
        { cue: 'Retrouve dans le récit le nom composé du concert, puis reprends ce souvenir en un seul mot.', sentence: 'Beim ___ haben alle mitgesungen. ___ erinnere ich mich gern.', gaps: [
          { answer: 'Schulkonzert', hint: 'Retrouve le nom de l’évènement dans la première phrase d’Eli.' },
          { answer: 'Daran', hint: 'L’évènement se reprend avec da, un r et la préposition de sich erinnern.' },
        ] },
        { cue: 'Eli parle maintenant du frère qui l’a aidé. Remplace le groupe an meinen Bruder.', sentence: 'Mein Bruder hat die Gitarre gebracht. Auch ___ erinnere ich mich gut.', gaps: [
          { answer: 'an ihn', hint: 'Le frère est une personne. Après an, il te faut le pronom masculin à l’accusatif.' },
        ] },
        { cue: 'La guitare manquait. Reprends toute la situation avec un seul mot.', sentence: 'Die Gitarre war nicht da. ___ habe ich mich geärgert.', gaps: [
          { answer: 'Darüber', hint: 'Utilise la préposition de sich ärgern. La situation entière se reprend par da suivi d’un r devant la voyelle.' },
        ] },
        { cue: 'Cette fois, Eli en veut à Leo. Remplace son prénom par un pronom avec la préposition.', sentence: 'Leo hat meine Gitarre vergessen. Ich habe mich ___ geärgert.', gaps: [
          { answer: 'über ihn', hint: 'Il s’agit d’un garçon. Après sich ärgern über, choisis le pronom à l’accusatif.' },
        ] },
        { cue: 'Aylin se rappelle les journées à thème. Reprends ces journées sans répéter leur nom.', sentence: 'Die Projekttage waren spannend. Ich erinnere mich gern ___.', gaps: [
          { answer: 'daran', hint: 'Même au pluriel, les journées restent des évènements. Relie da à an.' },
        ] },
        { cue: 'Aylin parle de sa partenaire de laboratoire. Nomme-la, puis reprends-la avec mit et un pronom.', sentence: 'Meine Partnerin war ___. ___ habe ich viel gelernt.', gaps: [
          { answer: 'Nora', hint: 'Qui a travaillé avec Aylin lors des journées à thème ?' },
          { answer: 'Mit ihr', hint: 'La partenaire est une personne. Mit demande le pronom féminin au datif.' },
        ] },
        { cue: 'La classe est contente d’avoir reçu les photos. Remplace le groupe über die Fotos par un seul mot.', sentence: 'Die Fotos sind da! Wir freuen uns sehr ___.', gaps: [
          { answer: 'darüber', hint: 'Les photos sont déjà arrivées. Reprends-les avec da et la préposition de sich freuen über.' },
        ] },
        { cue: 'Les légendes sont encore à faire. Écris le prénom de l’élève responsable et reprends les légendes avec un seul mot.', sentence: 'Die Bildunterschriften fehlen noch. ___ kümmert sich bis Freitag ___.', gaps: [
          { answer: 'Eli', hint: 'Cherche qui doit écrire les textes sous les images.' },
          { answer: 'darum', hint: 'Sich kümmern demande um. Relie cette préposition à da.' },
        ] },
        { cue: 'Aylin fait le bilan. Reprends le nom de ce qu’elle a aimé au laboratoire, puis traduis « le plus de » en deux mots.', sentence: 'Die ___ haben mir ___ Spass gemacht.', gaps: [
          { answer: 'Experimente', hint: 'Reprends le nom pluriel des activités scientifiques d’Aylin.' },
          { answer: 'am meisten', hint: 'Après am, forme le superlatif de viel. Il commence par meist-.' },
        ] },
        { cue: 'Que sait faire Aylin maintenant ? Écris « expliquer en allemand » dans le bon ordre.', sentence: 'Ich kann die Experimente jetzt ___.', gaps: [
          { answer: 'auf Deutsch erklären', hint: 'Indique d’abord la langue, puis place l’infinitif après le groupe de langue.' },
        ] },
        { cue: 'Aylin reprend les expériences avec un mot en da-.', sentence: 'Ich mache gern Experimente. Ich interessiere mich sehr ___.', gaps: [
          { answer: 'dafür', hint: 'Sich interessieren demande für. Ajoute la préposition à da sans r.' },
        ] },
        { cue: 'D’après son projet de cours, qu’aimerait apprendre Aylin ? Écris « apprendre à photographier » avec deux infinitifs.', sentence: 'Ich möchte noch besser ___.', gaps: [
          { answer: 'fotografieren lernen', hint: 'Commence par l’activité qui consiste à prendre des photos. Le verbe « apprendre » vient en dernier.' },
        ] },
      ],
    },
  },
  {
    id: 'angebote',
    menuLabel: 'Séjours',
    titleDe: 'Welches Angebot passt zu mir?',
    titleFr: 'Comparer les offres de vacances et se renseigner',
    image: `${illustrations}/angebote.webp`,
    kursbuch: 'ex. 5 p. 72',
    arbeitsbuch: 'ex. 4 p. 71 et ex. 5 p. 72',
    objective: 'Tu choisis un séjour qui répond à tes besoins et tu demandes les renseignements qui te manquent.',
    rule: {
      title: 'Quelle question poser pour obtenir le bon renseignement ?',
      explanation: 'Repère ce qui compte pour toi dans l’annonce. Wie viel signifie « combien » et wie lange signifie « combien de temps ». Pour poser ta question, place le verbe conjugué juste après le mot ou le groupe interrogatif.',
      examples: [
        {
          label: 'Le prix, la durée ou la date ?',
          rows: [
            { label: 'Le prix', cells: [{ text: 'Wie viel', label: 'combien' }, { text: 'kostet', label: 'verbe', tone: 'verb' }, 'das Camp?'] },
            { label: 'La durée', cells: [{ text: 'Wie lange', label: 'combien de temps' }, { text: 'dauert', label: 'verbe', tone: 'verb' }, 'das Camp?'] },
            { label: 'Le début', cells: [{ text: 'Wann', label: 'quand' }, { text: 'fängt', label: 'verbe', tone: 'verb' }, 'das Camp', { text: 'an?', label: 'particule', tone: 'tail' }] },
          ],
          note: '« Une semaine » répond à la question sur la durée. « Le 8 juillet » répond à la question sur la date de début.',
        },
        {
          label: 'Le logement et les activités',
          rows: [
            { label: 'Le logement', cells: [{ text: 'Wo', label: 'où' }, { text: 'kann', label: 'verbe conjugué', tone: 'verb' }, 'ich', { text: 'wohnen?', label: 'infinitif', tone: 'tail' }] },
            { label: 'Les activités', cells: [{ text: 'Welche Aktivitäten', label: 'quelles activités' }, { text: 'bietet', label: 'verbe', tone: 'verb' }, 'ihr', { text: 'an?', label: 'particule', tone: 'tail' }] },
          ],
          note: 'Quelle que soit la longueur du groupe interrogatif, le verbe vient juste après. Dans la question avec anbieten, an reste à la fin.',
        },
      ],
      links: [
        { label: 'Poser une question en allemand', href: '/theorie/syntaxe/les-questions/' },
        { label: 'Les verbes de modalité dans la phrase', href: '/theorie/syntaxe/les-phrases-avec-verbe-de-modalite/' },
      ],
    },
    exercise: {
      title: 'Trois annonces pour cet été',
      instruction: 'Lis les annonces fictives. Reprends les mots utiles, puis complète les questions.',
      context: [
        { label: 'Bern · Filmcamp', text: 'Du möchtest einen Kurzfilm drehen? Ab 14 Jahren kannst du bei uns mitmachen, auch ohne Vorkenntnisse. Sechs Tage kosten 390 Franken. Die Ausrüstung stellen wir zur Verfügung.' },
        { label: 'Luzern · Sprachkurs', text: 'Zwei Wochen Deutsch lernen und bei einer Gastfamilie wohnen! Am Nachmittag bieten wir Ausflüge an. Die Anmeldung ist bis zum 15. Mai möglich.' },
        { label: 'Sion · Ferienjob', text: 'Du bist mindestens 16 und arbeitest gern draussen? Hilf uns im August bei der Apfelernte! Du verdienst 90 Franken pro Tag. Unterkunft und Verpflegung sind gratis.' },
      ],
      items: [
        { cue: 'Alina a 14 ans et n’a encore jamais filmé. Reprends la ville et le nom qui désigne les connaissances préalables.', sentence: 'In ___ kann Alina ohne ___ einen Kurzfilm drehen.', gaps: [
          { answer: 'Bern', hint: 'Cherche l’annonce qui accepte les jeunes dès 14 ans.' },
          { answer: 'Vorkenntnisse', hint: 'Regarde ce qui suit ohne dans l’annonce du camp.' },
        ] },
        { cue: 'Quel mot de l’annonce désigne le matériel de tournage fourni par le camp ?', sentence: 'Alina muss die ___ nicht selbst kaufen.', gaps: [
          { answer: 'Ausrüstung', hint: 'Cherche ce que les organisateurs mettent à disposition.' },
        ] },
        { cue: 'Rami veut gagner de l’argent sans payer son logement. Indique la ville et le mot allemand pour le logement.', sentence: 'In ___ ist die ___ für Rami kostenlos.', gaps: [
          { answer: 'Sion', hint: 'Quelle annonce indique un salaire par jour ?' },
          { answer: 'Unterkunft', hint: 'Dans cette offre, le premier nom avant und désigne le logement.' },
        ] },
        { cue: 'Les repas sont aussi gratuits. Retrouve le nom qui désigne les repas fournis.', sentence: 'Auch die ___ ist in Sion gratis.', gaps: [
          { answer: 'Verpflegung', hint: 'Reprends le deuxième nom de la dernière phrase de l’annonce de Sion.' },
        ] },
        { cue: 'Maeva veut parler allemand aussi après le cours. Où peut-elle séjourner et chez qui ?', sentence: 'In ___ kann Maeva bei einer ___ wohnen.', gaps: [
          { answer: 'Luzern', hint: 'Cherche le lieu où le programme inclut un cours de langue.' },
          { answer: 'Gastfamilie', hint: 'C’est la famille qui accueille une élève pendant son séjour.' },
        ] },
        { cue: 'Quelle démarche Maeva doit-elle faire au plus tard le 15 mai ? Donne le nom de cette démarche.', sentence: 'Der letzte Tag für die ___ ist der 15. Mai.', gaps: [
          { answer: 'Anmeldung', hint: 'Relis la dernière phrase de l’annonce de Lucerne.' },
        ] },
        { cue: 'Demande le prix du cours de langue avec kosten. Écris aussi le verbe.', sentence: '___ der Sprachkurs?', gaps: [
          { answer: 'Wie viel kostet', hint: 'Le groupe interrogatif de deux mots précède le verbe au singulier.', variants: ['Was kostet'] },
        ] },
        { cue: 'La réponse est « six jours ». Pose la question sur le camp avec dauern.', sentence: '___ das Filmcamp?', gaps: [
          { answer: 'Wie lange dauert', hint: 'Cherche la durée, puis accorde le verbe avec das Filmcamp.', variants: ['Wie lang dauert', 'Wie viele Tage dauert'] },
        ] },
        { cue: 'Demande la date de début du travail avec anfangen.', sentence: '___ der Ferienjob ___?', gaps: [
          { answer: 'Wann fängt', hint: 'Place le mot qui demande « quand » avant le verbe avec ä.', variants: ['An welchem Tag fängt', 'An welchem Datum fängt'] },
          { answer: 'an', hint: 'La particule de anfangen reste à la fin.' },
        ] },
        { cue: 'Demande où tu peux loger à Berne. Emploie können et wohnen avec ich.', sentence: '___ ich in Bern ___?', gaps: [
          { answer: 'Wo kann', hint: 'Commence par le mot interrogatif qui signifie « où », puis conjugue können avec ich.' },
          { answer: 'wohnen', hint: 'Après können, le deuxième verbe reste à l’infinitif.' },
        ] },
        { cue: 'Demande quelles excursions le cours propose. Utilise Ausflüge et anbieten avec ihr.', sentence: '___ ihr am Nachmittag ___?', gaps: [
          { answer: 'Welche Ausflüge bietet', hint: 'Quel groupe signifie « quelles excursions » ? Ajoute le verbe au présent avec ihr.', variants: ['Was für Ausflüge bietet'] },
          { answer: 'an', hint: 'Sépare la particule de anbieten.' },
        ] },
        { cue: 'Demande qui aide en cas de problème. Emploie helfen au présent.', sentence: '___ bei Problemen?', gaps: [
          { answer: 'Wer hilft', hint: 'Pour interroger sur une personne, utilise wer. Conjugue helfen à la troisième personne du singulier.', variants: ['Wer hilft mir', 'Wer hilft uns'] },
        ] },
      ],
    },
  },
  {
    id: 'entweder',
    menuLabel: 'Alternatives',
    titleDe: 'Entweder … oder …',
    titleFr: 'Présenter deux possibilités',
    image: `${illustrations}/entweder.webp`,
    kursbuch: 'ex. 5 p. 72',
    arbeitsbuch: 'ex. 6 p. 72',
    objective: 'Tu présentes deux possibilités avec entweder … oder … et tu évites de répéter les mots communs aux deux choix.',
    rule: {
      title: 'Que faut-il répéter après oder ?',
      explanation: 'Entweder … oder … signifie « soit… soit… ». Compare les deux possibilités. Si le sujet et le verbe sont les mêmes, tu peux les dire une seule fois et placer entweder juste avant le premier choix.',
      examples: [
        {
          label: 'Deux groupes de mots',
          rows: [
            { label: 'Le même début', cells: ['Wir wohnen im Internat. Wir wohnen bei einer Gastfamilie.'] },
            { label: 'En une phrase', cells: ['Wir wohnen', { text: 'entweder', label: 'soit' }, 'im Internat', { text: 'oder', label: 'soit' }, 'bei einer Gastfamilie.'] },
          ],
          note: 'Le début Wir wohnen est commun. Garde la préposition de chaque lieu, im pour l’internat et bei pour la famille.',
        },
        {
          label: 'Deux phrases complètes',
          rows: [
            { label: 'Premier choix', cells: ['Entweder', { text: 'ich', label: 'sujet', tone: 'nominative' }, { text: 'jobbe', label: 'verbe', tone: 'verb' }, 'in Bern'] },
            { label: 'Deuxième choix', cells: ['oder', { text: 'ich', label: 'sujet', tone: 'nominative' }, { text: 'besuche', label: 'verbe', tone: 'verb' }, 'einen Sprachkurs.'] },
          ],
          note: 'Dans ce modèle du livre, commence chaque partie par le sujet suivi du verbe conjugué. Après oder, tu gardes l’ordre d’une phrase principale.',
        },
      ],
      links: [
        { label: 'Relier deux phrases avec oder', href: '/theorie/syntaxe/und-oder-aber-denn-also/' },
        { label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Deux projets pour les vacances',
      instruction: 'Suis le modèle indiqué. Garde l’ordre des choix et réutilise les mots proposés.',
      items: [
        { cue: 'Le bus ou le train. Ajoute mit dem Bus et les deux mots qui marquent le choix.', sentence: 'Wir fahren ___ mit dem Zug nach Bern.', gaps: [
          { answer: 'entweder mit dem Bus oder', hint: 'Place entweder avant le premier groupe avec mit et oder avant le second.' },
        ] },
        { cue: 'Deux dates possibles. Utilise im Juli et im August sans répéter le verbe.', sentence: 'Der Kurs beginnt entweder ___.', gaps: [
          { answer: 'im Juli oder im August', hint: 'Reprends im devant chaque mois.', variants: ['im Juli oder August'] },
        ] },
        { cue: 'Deux logements. Relie im Hotel et bei Freunden avec entweder … oder.', sentence: 'Ich übernachte ___ im Hotel ___.', gaps: [
          { answer: 'entweder', hint: 'Le premier mot du duo introduit le premier logement.' },
          { answer: 'oder bei Freunden', hint: 'Introduis le second choix et garde bei devant Freunden.' },
        ] },
        { cue: 'Relie les deux lieux de stage, in einem Büro et in einem Labor.', sentence: 'Nora macht ihr Praktikum entweder ___.', gaps: [
          { answer: 'in einem Büro oder in einem Labor', hint: 'Écris le premier lieu, puis oder et le second lieu.', variants: ['in einem Büro oder einem Labor'] },
        ] },
        { cue: 'Relie les deux destinations nach Luzern et ins Tessin.', sentence: 'Wir reisen entweder ___.', gaps: [
          { answer: 'nach Luzern oder ins Tessin', hint: 'La ville se construit ici avec nach et la région avec ins.' },
        ] },
        { cue: 'Relie les activités einen Kurzfilm et einen Ausflug en utilisant les deux mots du choix.', sentence: 'Wir machen ___ einen Kurzfilm ___.', gaps: [
          { answer: 'entweder', hint: 'Introduis le premier choix juste avant l’article einen.' },
          { answer: 'oder einen Ausflug', hint: 'Le second choix commence par « ou ». Garde l’article de Ausflug.' },
        ] },
        { cue: 'Complète avec ich et arbeiten au présent. Répète le sujet.', sentence: 'Entweder ich verreise im Juli oder ___ im August.', gaps: [
          { answer: 'ich arbeite', hint: 'Après oder, écris d’abord le sujet puis la forme de arbeiten avec ich.' },
        ] },
        { cue: 'Conjugue verreisen au présent, puis complète avec wir et bleiben.', sentence: 'Entweder wir ___ im Sommer oder ___ zu Hause.', gaps: [
          { answer: 'verreisen', hint: 'Avec wir, le présent de verreisen se termine par -en.' },
          { answer: 'wir bleiben', hint: 'Reprends le sujet avant de conjuguer bleiben au pluriel.' },
        ] },
        { cue: 'Nora hésite. Emploie chaque fois sie au singulier. Conjugue besuchen puis machen au présent.', sentence: 'Entweder ___ einen Kurs oder ___ ein Praktikum.', gaps: [
          { answer: 'sie besucht', hint: 'Avec sie au singulier, la forme de besuchen se termine par -t.', variants: ['besucht sie'] },
          { answer: 'sie macht', hint: 'Après oder, écris le sujet au singulier avant le verbe.' },
        ] },
        { cue: 'Deux groupes différents. Mets « wir / filmen » puis « ihr / fotografieren » au présent.', sentence: 'Entweder ___ die Band oder ___ sie.', gaps: [
          { answer: 'wir filmen', hint: 'Avec wir, la forme conjuguée de filmen se termine par -en.', variants: ['filmen wir'] },
          { answer: 'ihr fotografiert', hint: 'Après oder, le sujet ihr précède le verbe en -t.' },
        ] },
        { cue: 'Complète le second choix. Reprends le sujet du et emploie mitmachen au présent avec sa particule.', sentence: 'Entweder du besuchst einen Sprachkurs oder ___ beim Filmcamp ___.', gaps: [
          { answer: 'du machst', hint: 'Après oder, le sujet du précède le verbe conjugué.' },
          { answer: 'mit', hint: 'La particule de mitmachen va à la fin.' },
        ] },
        { cue: 'Commence par wir, puis emploie besuchen au présent et unsere Freunde.', sentence: 'Entweder wir fahren in die Berge oder ___.', gaps: [
          { answer: 'wir besuchen unsere Freunde', hint: 'Respecte l’ordre du modèle du livre, sujet puis verbe conjugué puis complément.' },
        ] },
      ],
    },
  },
  {
    id: 'blog',
    menuLabel: 'Au camp',
    titleDe: 'Ein Tag im Filmcamp',
    titleFr: 'Une journée au camp de cinéma',
    image: `${illustrations}/blog.webp`,
    kursbuch: 'ex. 6 p. 73',
    arbeitsbuch: 'ex. 7 p. 73',
    objective: 'Tu retrouves le programme du camp dans un blog et tu utilises une relative pour préciser qui fait quoi.',
    rule: {
      title: 'Qui filme qui ? Choisir entre der et den',
      explanation: 'Regarde ce qui se passe dans la relative. Si le garçon filme, il est sujet et tu écris der. Si quelqu’un filme le garçon, il est complément direct et tu écris den. Place le verbe conjugué à la fin de la relative.',
      examples: [
        {
          label: 'Le garçon',
          rows: [
            { label: 'Il me filme.', cells: ['Das ist der Junge,', { text: 'der', label: 'sujet · nominatif', tone: 'nominative' }, { text: 'mich', label: 'qui est filmé ?', tone: 'accusative' }, { text: 'filmt.', label: 'verbe', tone: 'verb' }] },
            { label: 'Je le filme.', cells: ['Das ist der Junge,', { text: 'den', label: 'complément · accusatif', tone: 'accusative' }, { text: 'ich', label: 'sujet', tone: 'nominative' }, { text: 'filme.', label: 'verbe', tone: 'verb' }] },
          ],
          note: 'Dans la deuxième phrase, ich est déjà le sujet de filme. Le pronom den remplace le garçon que je filme.',
        },
        {
          label: 'Les autres formes',
          rows: [
            { label: 'Féminin', cells: ['Die Kamera,', { text: 'die', label: 'accusatif', tone: 'accusative' }, 'wir', { text: 'benutzen,', label: 'verbe', tone: 'verb' }, 'ist neu.'] },
            { label: 'Neutre', cells: ['Das Kind,', { text: 'das', label: 'nominatif', tone: 'nominative' }, 'hier', { text: 'spielt,', label: 'verbe', tone: 'verb' }, 'ist acht.'] },
            { label: 'Pluriel', cells: ['Die Kinder,', { text: 'die', label: 'nominatif', tone: 'nominative' }, 'hier', { text: 'spielen,', label: 'verbe', tone: 'verb' }, 'sind acht.'] },
          ],
          note: 'Au nominatif et à l’accusatif, seule la forme masculine change. Garde die au féminin, das au neutre et die au pluriel. Accorde le verbe avec le sujet de la relative.',
        },
      ],
      links: [
        { label: 'Les subordonnées relatives', href: '/theorie/syntaxe/les-subordonnees-relatives/' },
        { label: 'Le nominatif et l’accusatif', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
      ],
    },
    exercise: {
      title: 'Le blog de Jo',
      instruction: 'Lis le blog. Retrouve les horaires et les activités, puis complète les relatives avec une forme de der, die, das et le verbe au présent.',
      context: [
        { label: 'Morgens', text: 'Hallo aus dem Filmcamp! Um acht frühstücken wir im Garten. Von neun bis zwölf drehen wir einen Krimi am See. Unser Trainer Ben zeigt uns, wie die Kamera funktioniert. Ich spiele eine Reporterin!' },
        { label: 'Nachmittags', text: 'Um zwölf gibt es Mittagessen. Wir kochen abwechselnd, immer zu zweit. Nach der Pause schneiden wir ab 14 Uhr den Film am Computer. Um fünf gehen wir schwimmen.' },
        { label: 'Abends', text: 'Um 20 Uhr zeigen wir den anderen Gruppen unsere Szenen. Alle lachen über den Hund, der immer ins Wasser springt. Bis morgen!' },
      ],
      items: [
        { cue: 'Dans quel lieu le groupe prend-il son premier repas ? Reprends le groupe de lieu du blog.', sentence: 'Um acht frühstücken die Jugendlichen ___.', gaps: [
          { answer: 'im Garten', hint: 'Cherche frühstücken dans le premier paragraphe.', variants: ['in dem Garten'] },
        ] },
        { cue: 'Combien de temps dure le tournage du matin ? Écris la durée en heures.', sentence: 'Das Team dreht am Vormittag ___.', gaps: [
          { answer: 'drei Stunden', hint: 'Compte le nombre d’heures entre le début du tournage et le repas de midi.', variants: ['3 Stunden', 'drei Stunden lang', '3 Stunden lang'] },
        ] },
        { cue: 'Quel personnage Jo joue-t-elle ? Donne son métier en un mot.', sentence: 'Jo spielt eine ___.', gaps: [
          { answer: 'Reporterin', hint: 'Lis la dernière phrase du matin. Cherche le métier au féminin.' },
        ] },
        { cue: 'Comment les participants se répartissent-ils la cuisine ? Reprends le mot qui signifie « à tour de rôle ».', sentence: 'Wir kochen ___ für die Gruppe.', gaps: [
          { answer: 'abwechselnd', hint: 'Regarde comment les jeunes s’organisent pour préparer les repas. L’adverbe se trouve après kochen.' },
        ] },
        { cue: 'À quelle heure commence le montage ? Écris l’heure en chiffres.', sentence: 'Um ___ Uhr schneidet die Gruppe den Film.', gaps: [
          { answer: '14', hint: 'Repère schneiden et l’heure qui suit ab.', variants: ['14.00', '14:00'] },
        ] },
        { cue: 'Que fait le groupe à 17 h ? Utilise les deux verbes du blog.', sentence: 'Um 17 Uhr ___ die Jugendlichen ___.', gaps: [
          { answer: 'gehen', hint: 'Repère um fünf dans le programme de l’après-midi. Conjugue le premier verbe au pluriel.' },
          { answer: 'schwimmen', hint: 'Après gehen, écris l’activité à l’infinitif.' },
        ] },
        { cue: 'Le moniteur nous montre la caméra. Utilise zeigen.', sentence: 'Ben ist der Trainer, ___ uns die Kamera ___.', gaps: [
          { answer: 'der', hint: 'Le moniteur est celui qui montre. Le pronom est sujet au masculin.' },
          { answer: 'zeigt', hint: 'Le sujet de zeigen reprend der Trainer, au singulier.' },
        ] },
        { cue: 'L’équipe tourne un film policier. Utilise drehen.', sentence: 'Der Krimi, ___ wir am See ___, ist spannend.', gaps: [
          { answer: 'den', hint: 'Wir est sujet. Le pronom remplace der Krimi à l’accusatif.' },
          { answer: 'drehen', hint: 'Accorde le verbe avec wir.' },
        ] },
        { cue: 'Jo joue le rôle de la journaliste. Utilise spielen.', sentence: 'Die Reporterin, ___ Jo im Film ___, ist sehr neugierig.', gaps: [
          { answer: 'die', hint: 'Jo est sujet. Le pronom reprend die Reporterin à l’accusatif.' },
          { answer: 'spielt', hint: 'Jo désigne une seule personne.' },
        ] },
        { cue: 'L’équipe présente ses scènes à 20 h. Utilise zeigen.', sentence: 'Das sind die Szenen, ___ wir um 20 Uhr ___.', gaps: [
          { answer: 'die', hint: 'Le nom Szenen est au pluriel. Wir est déjà le sujet.' },
          { answer: 'zeigen', hint: 'Le verbe conjugué avec wir termine la relative.' },
        ] },
        { cue: 'Le chien saute dans l’eau. Utilise springen.', sentence: 'Alle lachen über den Hund, ___ ins Wasser ___.', gaps: [
          { answer: 'der', hint: 'Dans la relative, le chien fait l’action. Ignore le den de la première partie.' },
          { answer: 'springt', hint: 'Le pronom sujet remplace un seul chien.' },
        ] },
        { cue: 'L’équipe filme le chien. Utilise filmen.', sentence: 'Der Hund, ___ die Jugendlichen ___, ist schon ganz nass.', gaps: [
          { answer: 'den', hint: 'Les jeunes filment le chien. Le pronom masculin est complément direct.' },
          { answer: 'filmen', hint: 'Le sujet de la relative est die Jugendlichen, au pluriel.' },
        ] },
      ],
    },
  },
  {
    id: 'reisen',
    menuLabel: 'Voyages',
    titleDe: 'Meine Traumreise',
    titleFr: 'Décrire le voyage de ses rêves',
    image: `${illustrations}/reisen.webp`,
    kursbuch: 'ex. 6c et 7 p. 73 et bilan p. 76',
    arbeitsbuch: 'ex. 8 p. 73 et ex. 2 p. 76',
    objective: 'Tu utilises une préposition suivie d’un pronom relatif pour préciser où tu vas, où tu séjournes et avec qui tu voyages.',
    rule: {
      title: 'La ville où je vais ou la ville où je suis ?',
      explanation: 'Reconstitue la phrase avec le nom complet. « Je vais dans la ville » donne ich fahre in die Stadt. Pour dire « la ville où je vais », garde in die au début de la relative et place fahre à la fin.',
      examples: [
        {
          label: 'Destination ou séjour ?',
          rows: [
            { label: 'Où vais-je ?', cells: ['die Stadt,', { text: 'in', label: 'préposition', tone: 'preposition' }, { text: 'die', label: 'destination · accusatif', tone: 'accusative' }, 'ich', { text: 'fahre', label: 'verbe', tone: 'verb' }] },
            { label: 'Où suis-je ?', cells: ['die Stadt,', { text: 'in', label: 'préposition', tone: 'preposition' }, { text: 'der', label: 'lieu · datif', tone: 'dative' }, 'ich', { text: 'wohne', label: 'verbe', tone: 'verb' }] },
          ],
          note: 'Avec in, an et auf, une destination se construit ici à l’accusatif. Pour dire où se déroule une activité, utilise le datif, même si on bouge sur place.',
        },
        {
          label: 'Avec qui ?',
          rows: [
            { label: 'Avec mon ami', cells: ['der Freund,', { text: 'mit', label: 'avec', tone: 'preposition' }, { text: 'dem', label: 'datif masculin', tone: 'dative' }, 'ich', { text: 'reise', label: 'verbe', tone: 'verb' }] },
            { label: 'Avec mes amis', cells: ['die Freunde,', { text: 'mit', label: 'avec', tone: 'preposition' }, { text: 'denen', label: 'datif pluriel', tone: 'dative' }, 'ich', { text: 'reise', label: 'verbe', tone: 'verb' }] },
          ],
          note: 'Mit demande toujours le datif. Au pluriel, le pronom relatif est denen. Pour passer de mit den Freunden à la relative, écris mit denen.',
        },
        {
          label: 'Travailler à un projet',
          rows: [
            { label: 'Phrase simple', cells: ['Wir arbeiten', { text: 'an', label: 'préposition', tone: 'preposition' }, { text: 'dem Projekt.', label: 'datif neutre', tone: 'dative' }] },
            { label: 'Relative', cells: ['das Projekt,', { text: 'an', label: 'préposition', tone: 'preposition' }, { text: 'dem', label: 'datif neutre', tone: 'dative' }, 'wir', { text: 'arbeiten', label: 'verbe', tone: 'verb' }] },
          ],
          note: 'Apprends arbeiten an avec le datif. Dans la relative, garde la préposition et le pronom séparés. Écris an dem en deux mots.',
        },
      ],
      links: [
        { label: 'Les subordonnées relatives', href: '/theorie/syntaxe/les-subordonnees-relatives/' },
        { label: 'Les prépositions', href: '/theorie/grammaire/les-prepositions/' },
      ],
    },
    exercise: {
      title: 'De la montagne à la mer',
      instruction: 'Écris la préposition et une forme du pronom relatif der, die, das sans les contracter. Dans le deuxième trou, ajoute le verbe au présent.',
      items: [
        { cue: 'La ville est notre destination. Utilise in.', sentence: 'Das ist die Stadt, ___ wir morgen fahren.', gaps: [
          { answer: 'in die', hint: 'Le voyage a pour destination die Stadt. Avec in, garde l’accusatif féminin.' },
        ] },
        { cue: 'On passe la nuit dans cette ville. Utilise in.', sentence: 'Das ist die Stadt, ___ wir übernachten.', gaps: [
          { answer: 'in der', hint: 'On y passe la nuit. La ville est le lieu du séjour, au datif féminin.' },
        ] },
        { cue: 'Nous montons sur cette montagne. Utilise auf.', sentence: 'Der Berg, ___ wir steigen, ist fast 3000 Meter hoch.', gaps: [
          { answer: 'auf den', hint: 'Le sommet est la destination. Der Berg est masculin, à l’accusatif.' },
        ] },
        { cue: 'Nous faisons une pause sur cette montagne. Utilise auf.', sentence: 'Das ist der Berg, ___ wir eine Pause machen.', gaps: [
          { answer: 'auf dem', hint: 'La pause se déroule sur la montagne. Auf est ici suivi du datif masculin.' },
        ] },
        { cue: 'Je pars à la mer avec deux amies. Utilise mit et fahren.', sentence: 'Die Freundinnen, ___ ich ans Meer ___, kommen aus Bern.', gaps: [
          { answer: 'mit denen', hint: 'Garde mit, puis emploie le pronom relatif au datif pluriel.' },
          { answer: 'fahre', hint: 'Le sujet de la relative est ich. Termine la relative avec la forme correspondante de fahren.' },
        ] },
        { cue: 'Nous dormons dans une chambre avec balcon. Utilise in et schlafen.', sentence: 'Das Zimmer, ___ wir ___, hat einen Balkon.', gaps: [
          { answer: 'in dem', hint: 'On dort dans la chambre. Écris le datif neutre après in, sans contraction.' },
          { answer: 'schlafen', hint: 'Le sujet de la relative est wir. Le verbe garde la même forme que l’infinitif.' },
        ] },
        { cue: 'Nous allons à la plage. Utilise an.', sentence: 'Der Strand, ___ wir gehen, ist gleich neben der Jugendherberge.', gaps: [
          { answer: 'an den', hint: 'Le déplacement mène à la plage. Utilise an avec l’accusatif masculin.' },
        ] },
        { cue: 'Nous jouons au volley sur la plage. Utilise an et spielen.', sentence: 'Ich liebe den Strand, ___ wir Volleyball ___.', gaps: [
          { answer: 'an dem', hint: 'On joue déjà sur la plage. Le nom der Strand est masculin. Utilise le datif.' },
          { answer: 'spielen', hint: 'Qui joue au volley ? Wir demande la forme du pluriel.' },
        ] },
        { cue: 'On peut danser dans ces petits clubs. Utilise in.', sentence: 'In der Stadt gibt es kleine Clubs, ___ wir tanzen können.', gaps: [
          { answer: 'in denen', hint: 'Les clubs sont les lieux où se déroule l’activité. Emploie le datif pluriel.' },
        ] },
        { cue: 'Je m’entends bien avec ma famille d’accueil. Utilise mit et verstehen.', sentence: 'Meine Gastfamilie, ___ ich mich gut ___, wohnt am See.', gaps: [
          { answer: 'mit der', hint: 'Mit demande le datif et die Gastfamilie est au féminin singulier.' },
          { answer: 'verstehe', hint: 'Le sujet est ich. Le pronom mich est déjà en place.' },
        ] },
        { cue: 'Nous travaillons sur un film au camp. Utilise an et arbeiten.', sentence: 'Der Film, ___ wir im Camp ___, spielt in den Bergen.', gaps: [
          { answer: 'an dem', hint: 'Arbeiten an se construit avec le datif. Film est masculin.' },
          { answer: 'arbeiten', hint: 'Le verbe au présent avec wir termine la relative.' },
        ] },
        { cue: 'Par ce temps, on peut manger dehors. Utilise bei.', sentence: 'Wir wünschen uns Wetter, ___ wir draussen essen können.', gaps: [
          { answer: 'bei dem', hint: 'Bei impose le datif. Cherche le pronom qui reprend das Wetter.' },
        ] },
      ],
    },
  },
  {
    id: 'prognosen',
    menuLabel: 'Prévisions',
    titleDe: 'Wie werden wir leben?',
    titleFr: 'Faire des prévisions',
    image: `${illustrations}/prognosen.webp`,
    kursbuch: 'ex. 8a p. 74 et bilan p. 76',
    arbeitsbuch: 'ex. 9a et 9d p. 74',
    objective: 'Tu annonces ce qui arrivera en utilisant le présent avec un repère de temps ou le futur avec werden.',
    rule: {
      title: 'Comment annoncer ce qui arrivera ?',
      explanation: 'Le présent peut suffire si un mot comme bald (« bientôt ») indique déjà le futur. Pour former le Futur I dans une phrase déclarative, conjugue werden en deuxième position et place le verbe de l’action à l’infinitif à la fin.',
      examples: [
        {
          label: 'Une prévision, deux possibilités',
          rows: [
            { label: 'Présent', cells: [{ text: 'Bald', label: 'bientôt', tone: 'time' }, { text: 'lernen', label: 'présent', tone: 'verb' }, 'wir zu Hause.'] },
            { label: 'Futur I', cells: [{ text: 'Bald', label: 'bientôt', tone: 'time' }, { text: 'werden', label: 'avec wir', tone: 'verb' }, 'wir zu Hause', { text: 'lernen.', label: 'infinitif', tone: 'tail' }] },
          ],
          note: 'Si tu commences par le moment, place le verbe conjugué avant le sujet. Même en plusieurs mots, In fünf Jahren occupe une seule position.',
        },
        {
          label: 'Quelle forme de werden ?',
          rows: [
            { label: 'Je et tu', cells: ['Ich', { text: 'werde', label: 'verbe conjugué', tone: 'verb' }, 'reisen. Du', { text: 'wirst', label: 'verbe conjugué', tone: 'verb' }, 'reisen.'] },
            { label: 'Avec man', cells: ['Man', { text: 'wird', label: 'verbe conjugué', tone: 'verb' }, 'anders', { text: 'reisen.', label: 'infinitif', tone: 'tail' }] },
            { label: 'Nous et vous', cells: ['Wir', { text: 'werden', label: 'verbe conjugué', tone: 'verb' }, 'reisen. Ihr', { text: 'werdet', label: 'verbe conjugué', tone: 'verb' }, 'reisen.'] },
            { label: 'Plusieurs personnes', cells: ['Mia und Leo', { text: 'werden', label: 'verbe conjugué', tone: 'verb' }, 'zusammen', { text: 'reisen.', label: 'infinitif', tone: 'tail' }] },
          ],
          note: 'Avec er, sie au singulier, es, man et niemand, choisis wird. Avec sie au pluriel, choisis werden.',
        },
      ],
      links: [
        { label: 'Le futur', href: '/theorie/conjugaison/futur/' },
        { label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'La classe imagine demain',
      instruction: 'Passe au Futur I, sauf si le présent est demandé. Garde le verbe de départ.',
      items: [
        { cue: 'Ich lerne zu Hause.', sentence: 'Ich ___ zu Hause ___.', gaps: [
          { answer: 'werde', hint: 'Commence par la forme de werden avec ich.' },
          { answer: 'lernen', hint: 'Retrouve l’infinitif de lerne.' },
        ] },
        { cue: 'Du arbeitest im Labor.', sentence: 'Du ___ im Labor ___.', gaps: [
          { answer: 'wirst', hint: 'Avec du, le e de werden change en i.' },
          { answer: 'arbeiten', hint: 'Le verbe qui exprime l’action passe à l’infinitif.' },
        ] },
        { cue: 'Ein Roboter kocht für uns.', sentence: 'Ein Roboter ___ für uns ___.', gaps: [
          { answer: 'wird', hint: 'Un seul robot est le sujet.' },
          { answer: 'kochen', hint: 'Écris le verbe de cuisine à l’infinitif.' },
        ] },
        { cue: 'Ihr reist mit dem Zug.', sentence: 'Ihr ___ mit dem Zug ___.', gaps: [
          { answer: 'werdet', hint: 'La forme avec ihr se termine par -et.' },
          { answer: 'reisen', hint: 'Retrouve l’infinitif de reist.' },
        ] },
        { cue: 'Die Schülerinnen besuchen den Mars.', sentence: 'Die Schülerinnen ___ den Mars ___.', gaps: [
          { answer: 'werden', hint: 'Le sujet est au pluriel.' },
          { answer: 'besuchen', hint: 'À la fin, écris le verbe qui signifie « visiter ».' },
        ] },
        { cue: 'Wir machen im Labor Experimente. Ajoute le sujet dans le premier trou.', sentence: 'Nächstes Jahr ___ im Labor Experimente ___.', gaps: [
          { answer: 'werden wir', hint: 'Place d’abord la forme de werden, puis wir.' },
          { answer: 'machen', hint: 'Le verbe de l’action reste à l’infinitif.' },
        ] },
        { cue: 'Es gibt weniger Autos. Place le sujet avec le verbe conjugué.', sentence: 'Bald ___ weniger Autos ___.', gaps: [
          { answer: 'wird es', hint: 'Le sujet est es. Après Bald, le verbe conjugué vient avant es.' },
          { answer: 'geben', hint: 'Retrouve l’infinitif de gibt dans es gibt.' },
        ] },
        { cue: 'Niemand braucht mehr eine Brille.', sentence: 'Niemand ___ mehr eine Brille ___.', gaps: [
          { answer: 'wird', hint: 'Niemand commande le singulier.' },
          { answer: 'brauchen', hint: 'L’action qui signifie « avoir besoin » termine la phrase.' },
        ] },
        { cue: 'Die Drohne bringt das Paket. Ajoute le sujet dans le premier trou.', sentence: 'In zehn Jahren ___ das Paket ___.', gaps: [
          { answer: 'wird die Drohne', hint: 'Le sujet est au singulier et vient après le verbe.' },
          { answer: 'bringen', hint: 'L’infinitif exprime ici le transport du paquet.' },
        ] },
        { cue: 'Die Roboter gewinnen gegen uns. Ajoute le sujet dans le premier trou.', sentence: 'In einigen Jahren ___ gegen uns ___.', gaps: [
          { answer: 'werden die Roboter', hint: 'Commence par la forme du pluriel, puis place le sujet.' },
          { answer: 'gewinnen', hint: 'Écris à la fin le verbe de la victoire.' },
        ] },
        { cue: 'Man wird im Labor Fleisch herstellen. Reformule au présent avec bald. Ajoute le sujet.', sentence: 'Bald ___ im Labor Fleisch ___.', gaps: [
          { answer: 'stellt man', hint: 'Herstellen est séparable. Conjugue stellen avec man et ajoute le sujet.' },
          { answer: 'her', hint: 'Place la particule du verbe à la fin.' },
        ] },
        { cue: 'Wir werden weniger Energie verbrauchen. Utilise le présent après « dans cinq ans ».', sentence: 'In fünf Jahren ___ weniger Energie.', gaps: [
          { answer: 'verbrauchen wir', hint: 'Le repère temporel suffit. Place le verbe au présent avant wir.' },
        ] },
      ],
    },
  },
  {
    id: 'zukunft',
    menuLabel: 'Réactions',
    titleDe: 'Ein Montag im Jahr 2045',
    titleFr: 'Réagir à une vision du futur',
    image: `${illustrations}/zukunft.webp`,
    kursbuch: 'ex. 8b–d p. 74 et ex. 9 p. 75',
    arbeitsbuch: 'ex. 9b–c p. 74, ex. 10 p. 75 et ex. 3 p. 76',
    objective: 'Tu décris la journée de Lea en 2045 et tu réagis à des prévisions en exprimant ton accord, ton incertitude ou ton désaccord.',
    rule: {
      title: 'Comment dire à quel point tu y crois ?',
      explanation: 'Un camarade imagine que des robots feront la cuisine. Si tu partages son avis, dis Das denke ich auch. Si tu trouves son idée possible sans en être sûr, dis Das ist gut möglich. Pour dire que tu n’y crois pas, termine par nicht dans Das glaube ich nicht.',
      examples: [
        {
          label: 'Accord ou désaccord ?',
          rows: [
            { label: 'Je le pense aussi.', cells: ['Das', { text: 'denke', label: 'verbe conjugué', tone: 'verb' }, 'ich auch.'] },
            { label: 'Je ne le crois pas.', cells: ['Das', { text: 'glaube', label: 'verbe conjugué', tone: 'verb' }, 'ich nicht.'] },
            { label: 'En aucun cas !', cells: ['Auf keinen Fall!'] },
          ],
          note: 'Das reprend toute la prévision. Il vient en premier, donc le verbe conjugué précède ich.',
        },
        {
          label: 'De la possibilité au doute',
          rows: [
            { label: 'C’est bien possible.', cells: ['Das ist gut möglich.'] },
            { label: 'Ça se peut bien.', cells: ['Das kann schon sein.'] },
            { label: 'Je n’en suis pas sûr.', cells: ['Da', { text: 'bin', label: 'verbe conjugué', tone: 'verb' }, 'ich mir nicht sicher.'] },
            { label: 'Je n’en ai aucune idée.', cells: ['Ich habe keine Ahnung!'] },
          ],
          note: 'Pour dire « je ne suis pas sûr », pense à mir dans ich bin mir nicht sicher. Si tu commences par Da, inverse bin et ich.',
        },
      ],
      links: [
        { label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
        { label: 'Le futur', href: '/theorie/conjugaison/futur/' },
      ],
    },
    exercise: {
      title: 'Une journée de Lea en 2045',
      instruction: 'Lis les quatre cases de gauche à droite. Complète le récit au futur, puis les réactions de la classe.',
      supportImage: {
        src: `${illustrations}/zukunft-planche.webp`,
        alt: 'En haut à gauche, un robot tend le petit-déjeuner à Lea. À droite, elle va à l’école à vélo. En bas à gauche, elle observe un échantillon au microscope dans un laboratoire. À droite, elle regarde Mars avec un télescope.',
        caption: 'Lea en 2045 · Du petit-déjeuner au ciel étoilé.',
        width: 960,
        height: 640,
      },
      items: [
        { cue: 'Case 1. Qui apporte le petit-déjeuner à Lea ? Écris le sujet avec un article indéfini, puis le verbe bringen.', sentence: '___ wird Lea das Frühstück ___.', gaps: [
          { answer: 'Ein Roboter', hint: 'Le personnage qui porte le plateau est une machine. Le nom allemand ressemble au français.' },
          { answer: 'bringen', hint: 'Après wird, écris l’action à l’infinitif.' },
        ] },
        { cue: 'Case 2. Comment ira-t-elle à l’école ? Utilise mit et l’article défini, puis fahren.', sentence: 'Lea wird ___ zur Schule ___.', gaps: [
          { answer: 'mit dem Fahrrad', hint: 'Repère les deux roues. Après mit, mets l’article au datif.', variants: ['mit dem Velo', 'mit dem Rad'] },
          { answer: 'fahren', hint: 'Le verbe du déplacement se place à la fin, à l’infinitif.' },
        ] },
        { cue: 'Case 3. Dans quelle salle Lea fera-t-elle ses expériences ? Écris le lieu avec im, puis utilise machen.', sentence: 'Lea wird ___ Experimente ___.', gaps: [
          { answer: 'im Labor', hint: 'Reconnais la salle de sciences avec ses éprouvettes. Son nom commence par L.', variants: ['im Laboratorium'] },
          { answer: 'machen', hint: 'L’expression pour « faire des expériences » commence par Experimente.' },
        ] },
        { cue: 'Case 3 ou 4 ? Choisis l’instrument qui sert à voir les choses minuscules. Ajoute l’article indéfini, puis utilise schauen.', sentence: 'Im Labor wird Lea durch ___ ___.', gaps: [
          { answer: 'ein Mikroskop', hint: 'Le nom de l’instrument est neutre et commence par Mikro-.' },
          { answer: 'schauen', hint: 'Le verbe « regarder » reste à l’infinitif.' },
        ] },
        { cue: 'Case 4. Quelle planète rouge Lea observera-t-elle ? Écris le nom avec l’article défini et utilise beobachten.', sentence: 'Am Abend wird Lea ___ ___.', gaps: [
          { answer: 'den Mars', hint: 'Le nom de la planète est masculin. Elle est le complément direct de beobachten.' },
          { answer: 'beobachten', hint: 'Mets l’infinitif après le nom de la planète.' },
        ] },
        { cue: 'Tu es du même avis. Complète avec denken et « aussi ».', sentence: 'Roboter werden uns im Alltag helfen. – Das ___!', gaps: [
          { answer: 'denke ich auch', hint: 'Après Das, place le verbe, puis le sujet et le mot pour « aussi ».' },
        ] },
        { cue: 'Tu trouves cela bien possible. Utilise möglich avec un mot qui renforce cette idée.', sentence: 'Viele Jugendliche werden noch mit dem Velo fahren. – Das ___!', gaps: [
          { answer: 'ist gut möglich', hint: 'Le rappel propose une expression où gut précède möglich.', variants: ['ist sehr gut möglich', 'ist durchaus möglich'] },
        ] },
        { cue: 'Tu doutes de cette idée. Dis « Je n’en suis pas sûr » en commençant par Da.', sentence: 'Alle werden zu Hause ein Labor haben. – Da ___ nicht sicher.', gaps: [
          { answer: 'bin ich mir', hint: 'Place d’abord sein avec ich, puis le sujet et le pronom au datif.' },
        ] },
        { cue: 'Tu n’en as aucune idée. Utilise Ahnung.', sentence: 'Wann werden wir auf dem Mars leben? – Ich ___!', gaps: [
          { answer: 'habe keine Ahnung', hint: 'Le nom Ahnung est féminin. Utilise haben et la négation de eine.', variants: ['hab keine Ahnung'] },
        ] },
        { cue: 'Tu n’y crois pas. Utilise glauben avec ich et la négation.', sentence: 'Bald lernen wir nur noch mit Robotern. – Das ___!', gaps: [
          { answer: 'glaube ich nicht', hint: 'Après le verbe et le sujet, ajoute le mot qui nie l’affirmation.', variants: ['glaub ich nicht'] },
        ] },
        { cue: 'Tu rejettes complètement l’idée. Dis « En aucun cas ! » avec Fall.', sentence: 'Wir werden alle mit Drohnen zur Schule fliegen. – Auf ___!', gaps: [
          { answer: 'keinen Fall', hint: 'Dans cette expression, le nom masculin Fall est à l’accusatif.', variants: ['gar keinen Fall'] },
        ] },
        { cue: 'Tu admets que c’est possible. Utilise können, schon et sein.', sentence: 'Vielleicht gibt es bald Ausflüge ins All. – Das ___.', gaps: [
          { answer: 'kann schon sein', hint: 'Conjugue le verbe de modalité avec das et place sein à la fin.' },
        ] },
      ],
    },
  },
];
