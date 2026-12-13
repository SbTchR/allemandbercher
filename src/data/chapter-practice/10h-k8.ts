import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/10h-k8';

export const chapterTenEightPractice: ChapterPart[] = [
  {
    id: 'wettbewerbe',
    menuLabel: 'Concours',
    titleDe: 'Shows und Wettbewerbe',
    titleFr: 'Relier un concours aux talents qu’il demande',
    image: `${illustrations}/wettbewerbe.webp`,
    kursbuch: 'ex. 1 p. 83',
    arbeitsbuch: 'ex. 1 p. 69',
    objective: 'Tu repères le type de concours, ce que les candidats doivent savoir faire et le rôle des personnes autour d’eux.',
    rule: {
      title: 'Associer chaque concours à une action',
      explanation: 'Pour reconnaître un concours, pars de l’action. Dans un quiz, on répond à des questions. Sur scène, on peut chanter, jouer d’un instrument ou réciter un texte. Avec man muss … können, tu exprimes ce qu’il faut savoir faire pour participer.',
      examples: [
        { label: 'Le talent', rows: [
          { label: 'Chanter', cells: ['Wer ein Lied vorträgt, muss gut', { text: 'singen können.', label: 'action à savoir faire', tone: 'tail' }] },
          { label: 'Répondre', cells: ['Bei der Quizshow muss man viel wissen.'] },
          { label: 'Présenter une idée', cells: ['Beim Forschungswettbewerb zeigt man eine Erfindung.'] },
        ] },
        { label: 'Les rôles', rows: [
          { label: 'Avant la prestation', cells: ['Die Moderatorin stellt die Kandidaten vor.'] },
          { label: 'Pendant la prestation', cells: ['Das Publikum schaut zu.'] },
          { label: 'À la fin', cells: ['Die Jury vergibt den ersten Preis.'] },
        ] },
      ],
      links: [
        { label: 'Les phrases avec un verbe de modalité', href: '/theorie/syntaxe/les-phrases-avec-verbe-de-modalite/' },
      ],
    },
    exercise: {
      title: 'Fünf Wettbewerbe in der Schule',
      instruction: 'Lis le programme, puis complète les phrases.',
      context: [
        { label: 'Musikshow', text: 'Die Kandidaten singen ein Lied oder spielen ein Instrument.' },
        { label: 'Quizshow', text: 'Die Moderatorin stellt Fragen zu Sport, Musik und Geografie.' },
        { label: 'Forschungstag', text: 'Die Schüler zeigen ihre Ideen und Erfindungen.' },
        { label: 'Sportwettbewerb', text: 'Die Teilnehmer laufen, springen und balancieren.' },
        { label: 'Poetry Slam', text: 'Die Teilnehmer tragen ihre eigenen Texte auf der Bühne vor.' },
      ],
      items: [
        { cue: 'Jari répond rapidement aux questions de géographie. Indique le concours adapté avec la préposition.', sentence: 'Jari möchte ___ teilnehmen.', gaps: [
          { answer: 'an der Quizshow', hint: 'Quizshow est féminin. Pour dire à quel concours il veut participer, utilise an der.' },
        ] },
        { cue: 'Maïa joue du piano. Complète son talent avec l’action « jouer d’un instrument ».', sentence: 'Bei der Musikshow will Maïa ___.', gaps: [
          { answer: 'ein Instrument spielen', hint: 'Un piano est un instrument. Après will, termine par l’infinitif.', variants: ['Klavier spielen'] },
        ] },
        { cue: 'De quelle capacité a-t-on besoin pour une épreuve sur trois thèmes ? Complète avec la tournure « savoir beaucoup de choses ».', sentence: 'Bei der Quizshow muss man ___.', gaps: [
          { answer: 'viel wissen', hint: 'Le quiz teste les connaissances. Place wissen à l’infinitif.' },
        ] },
        { cue: 'Mio apporte un nouveau dispositif qu’il a imaginé. Écris le mot allemand pour « invention ».', sentence: 'Mio zeigt beim Forschungstag seine ___.', gaps: [
          { answer: 'Erfindung', hint: 'Le nom vient de erfinden, qui signifie inventer.' },
        ] },
        { cue: 'Laïla court, saute et voudrait s’inscrire à l’épreuve qui lui correspond. Écris le nom du concours.', sentence: 'Laïla nimmt am ___ teil.', gaps: [
          { answer: 'Sportwettbewerb', hint: 'Dans le programme, rassemble Sport et le mot qui signifie « concours ».', variants: ['Sport-Wettbewerb'] },
        ] },
        { cue: 'Ilyas veut dire ses propres textes sur scène. Dans quel concours ? Complète le nom.', sentence: 'Ilyas meldet sich für den ___ an.', gaps: [
          { answer: 'Poetry Slam', hint: 'Cherche l’épreuve où les participants disent un texte qu’ils ont écrit.', variants: ['Poetry-Slam'] },
        ] },
        { cue: 'Qui présente les épreuves et pose les questions ? Écris le nom de ce rôle au féminin.', sentence: 'Die ___ begrüsst das Publikum und stellt die Fragen.', gaps: [
          { answer: 'Moderatorin', hint: 'Elle anime l’émission. Le féminin se termine par -in.' },
        ] },
        { cue: 'Qui regarde et applaudit les prestations ? Écris le nom collectif du chapitre.', sentence: 'Nach dem Lied klatscht das ___.', gaps: [
          { answer: 'Publikum', hint: 'Ce sont toutes les personnes qui assistent au spectacle.' },
        ] },
        { cue: 'Quel groupe attribue le prix ? Écris le nom allemand.', sentence: 'Nach dem Wettbewerb entscheidet die ___, wer den Preis bekommt.', gaps: [
          { answer: 'Jury', hint: 'C’est le groupe chargé d’évaluer les prestations.' },
        ] },
        { cue: 'Maïa monte sur la scène pour jouer. Complète avec le lieu.', sentence: 'Für ihr Lied geht Maïa auf die ___.', gaps: [
          { answer: 'Bühne', hint: 'Après auf die, écris le nom allemand de la scène.' },
        ] },
        { cue: 'Termine la phrase avec le mot désignant sa prestation.', sentence: 'Vor ihrem ersten ___ ist Maïa ein bisschen nervös.', gaps: [
          { answer: 'Auftritt', hint: 'Cherche le nom du moment où l’on se produit devant le public.' },
        ] },
        { cue: 'Jari décide de participer. Conjugue le verbe séparable teilnehmen.', sentence: 'Jari ___ an der Quizshow ___.', gaps: [
          { answer: 'nimmt', hint: 'Le sujet est à la troisième personne. Nehmen change de voyelle.' },
          { answer: 'teil', hint: 'La particule de teilnehmen vient en fin de phrase.' },
        ] },
      ],
    },
  },
  {
    id: 'werden',
    menuLabel: 'Parcours',
    titleDe: 'Endlich ein Star',
    titleFr: 'Décrire un parcours et dire ce qu’on devient',
    image: `${illustrations}/werden.webp`,
    kursbuch: 'ex. 2 p. 84',
    arbeitsbuch: 'ex. 2–3 p. 70 et ex. 4 p. 71',
    objective: 'Tu retrouves les étapes d’un parcours et emploies werden pour un métier, un âge ou un changement d’état.',
    rule: {
      title: 'Choisir et conjuguer werden pour dire « devenir »',
      explanation: 'Avec un nom, werden indique ce que devient une personne. Avec un adjectif, il indique un changement d’état, par exemple nervös werden. Pour un métier, on dit ici wird Sängerin, sans article. Après will ou möchte, werden reste à l’infinitif à la fin.',
      examples: [
        { label: 'Métier et âge', rows: [
          { label: 'Un métier', cells: ['Sie', { text: 'wird', label: 'verbe conjugué', tone: 'verb' }, 'Musikerin.'] },
          { label: 'Un âge', cells: ['Du', { text: 'wirst', label: 'verbe conjugué', tone: 'verb' }, 'bald 16.'] },
          { label: 'Un projet', cells: ['Er möchte Regisseur', { text: 'werden.', label: 'infinitif', tone: 'tail' }] },
        ] },
        { label: 'Changement d’état', rows: [
          { label: 'Avant le spectacle', cells: ['Ich', { text: 'werde', label: 'verbe conjugué', tone: 'verb' }, 'nervös.'] },
          { label: 'Quand on attend trop', cells: ['Wir', { text: 'werden', label: 'verbe conjugué', tone: 'verb' }, 'ungeduldig.'] },
        ] },
        { label: 'Les formes', rows: [
          { label: 'Singulier', cells: ['ich werde · du wirst · er, sie, es wird'] },
          { label: 'Pluriel', cells: ['wir werden · ihr werdet · sie werden'] },
        ] },
      ],
      links: [
        { label: 'La conjugaison de werden', href: '/theorie/conjugaison/futur/#conjugaison-de-werden' },
      ],
    },
    exercise: {
      title: 'Milas und Noés Talentgeschichten',
      instruction: 'Lis les deux parcours fictifs et complète les phrases.',
      context: [
        { label: 'Mila', text: 'Mila ist in Biel geboren. Mit zwölf spielt sie in der Schulband. Mit sechzehn gewinnt sie einen Musikpreis. Heute singt sie in Konzerten. Viele Leute kennen ihr erstes Lied.' },
        { label: 'Noé', text: 'Noé ist in Bern geboren. Mit dreizehn dreht er seinen ersten Kurzfilm. Ein Jahr später zeigt er ihn in seiner Schule. Sein Traum ist es, beim Film Regie zu führen. Morgen feiert er seinen sechzehnten Geburtstag.' },
      ],
      items: [
        { cue: 'Quel est le lieu de naissance de Mila ? Écris la préposition et la ville.', sentence: 'Mila ist ___ geboren.', gaps: [
          { answer: 'in Biel', hint: 'Le lieu suit ist dans la première phrase de Mila.', variants: ['in Bienne'] },
        ] },
        { cue: 'Dans quel groupe Mila joue-t-elle à douze ans ? Donne le lieu avec la préposition et le groupe nominal.', sentence: 'Mit zwölf spielt Mila ___.', gaps: [
          { answer: 'in der Schulband', hint: 'Repère le groupe de musique de l’école.', variants: ['in einer Schulband'] },
        ] },
        { cue: 'À seize ans, quel résultat Mila obtient-elle ? Conjugue gewinnen.', sentence: 'Mit sechzehn ___ Mila einen Musikpreis.', gaps: [
          { answer: 'gewinnt', hint: 'Mila remporte un prix. Le sujet est singulier.' },
        ] },
        { cue: 'Indique le métier que Mila exerce comme chanteuse. Conjugue werden et écris le nom du métier.', sentence: 'Mila ___ ___.', gaps: [
          { answer: 'wird', hint: 'Mila correspond à sie au singulier. Le e du radical devient i et la forme se termine par d.' },
          { answer: 'Sängerin', hint: 'Ajoute la marque du féminin au nom de métier Sänger.' },
        ] },
        { cue: 'Quel est le projet de Noé ? Écris « devenir réalisateur de films » après will.', sentence: 'Noé will ___.', gaps: [
          { answer: 'Filmregisseur werden', hint: 'Le nom du métier précède l’infinitif werden.', variants: ['Regisseur werden'] },
        ] },
        { cue: 'Noé a seize ans demain. Conjugue werden au présent.', sentence: 'Noé ___ morgen sechzehn.', gaps: [
          { answer: 'wird', hint: 'Werden a une forme particulière avec er.' },
        ] },
        { cue: 'Tu t’adresses à Noé. Complète la question avec la forme de du.', sentence: 'Wann ___ du sechzehn?', gaps: [
          { answer: 'wirst', hint: 'La forme de werden avec du est celle qui se termine par -st.' },
        ] },
        { cue: 'Mila devient nerveuse avant la scène. Donne la forme de ich et l’adjectif.', sentence: 'Mila sagt: «Vor dem Auftritt ___ ich ___.»', gaps: [
          { answer: 'werde', hint: 'Mila dit ich. Le e de werden reste dans la forme conjuguée.' },
          { answer: 'nervös', hint: 'Elle parle de son trac avant la prestation.' },
        ] },
        { cue: 'Tu t’adresses à plusieurs camarades qui s’impatientent. Conjugue werden avec ihr.', sentence: 'Warum ___ ihr nach zehn Minuten schon so ungeduldig?', gaps: [
          { answer: 'werdet', hint: 'Le sujet est ihr. La forme de werden se termine par -et.' },
        ] },
        { cue: 'Deux chanteuses disent qu’elles deviennent heureuses quand une chanson réussit. Conjugue werden.', sentence: 'Wir ___ glücklich, wenn unser Lied gelingt.', gaps: [
          { answer: 'werden', hint: 'Avec wir, la forme conjuguée est identique à l’infinitif.' },
        ] },
        { cue: 'Un groupe joue de plus en plus à la télévision. Conjugue werden pour indiquer le changement.', sentence: 'Die Musiker ___ immer bekannter.', gaps: [
          { answer: 'werden', hint: 'Die Musiker est pluriel. La forme conjuguée se termine par -en.' },
        ] },
        { cue: 'Beaucoup de gens connaissent la première chanson de Mila. Écris « célèbre » en allemand.', sentence: 'Mit ihrem ersten Lied wird Mila ___.', gaps: [
          { answer: 'berühmt', hint: 'Après wird, utilise l’adjectif « célèbre », sans terminaison.', variants: ['bekannt'] },
        ] },
      ],
    },
  },
  {
    id: 'castingshows',
    menuLabel: 'Avis',
    titleDe: 'Alles nur Show?',
    titleFr: 'Comparer des avis sur un casting',
    image: `${illustrations}/castingshows.webp`,
    kursbuch: 'ex. 3 p. 85',
    arbeitsbuch: 'ex. 5 p. 71',
    objective: 'Tu distingues un avantage d’un inconvénient et tu complètes un avis avec le fait qui le justifie.',
    rule: {
      title: 'Appuyer chaque avis sur un fait précis',
      explanation: 'Dans un avis sur une émission, souligne d’abord ce que la personne apprécie ou critique. Repère ensuite le détail qui justifie cet avis. Ich finde es gut, dass … permet de nommer un point positif. Avec weil, tu donnes une raison.',
      examples: [
        { label: 'Un avantage', rows: [
          { label: 'Le fait', cells: ['Auch die Teilnehmer ohne Preis lernen andere Musiker kennen.'] },
          { label: 'L’avis', cells: ['Ich finde es gut, dass die Kandidaten Erfahrungen sammeln', { text: 'können.', label: 'verbe à la fin', tone: 'verb' }] },
        ] },
        { label: 'Un inconvénient', rows: [
          { label: 'Le fait', cells: ['Die Jury lacht über einen Teilnehmer.'] },
          { label: 'L’avis', cells: ['Ich finde das unfair, weil die Jury über die Person', { text: 'lacht.', label: 'verbe à la fin', tone: 'verb' }] },
        ], note: 'Un avantage ou un inconvénient se comprend mieux quand tu cites ce qui s’est passé.' },
      ],
      links: [
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
        { label: 'Les phrases avec weil', href: '/theorie/syntaxe/weil/' },
      ],
    },
    exercise: {
      title: 'Was sagen die drei zur Show?',
      instruction: 'Lis les avis, puis complète les arguments et les réactions.',
      context: [
        { label: 'Eleni', text: 'Bei der Show habe ich mein Lied vor vielen Menschen gesungen. Ich habe keinen Preis bekommen, aber andere Musiker kennengelernt und viele Erfahrungen gesammelt. Bei der nächsten Show mache ich wieder mit.' },
        { label: 'Ruben', text: 'Ich bin vor Publikum schnell nervös. Ein Mitglied der Jury hat über einen Kandidaten gelacht. Deshalb möchte ich dort nicht mitmachen.' },
        { label: 'Lea', text: 'Bei der letzten Show durfte das Publikum Punkte geben. Viele Fans haben für ihre Lieblingskandidaten gestimmt. Für mich ist das Talent wichtiger als die Zahl der Fans.' },
      ],
      items: [
        { cue: 'Quel avantage Eleni cite-t-elle malgré l’absence de prix ? Écris l’expression « acquérir de l’expérience ».', sentence: 'Bei einer Show kann man ___.', gaps: [
          { answer: 'Erfahrungen sammeln', hint: 'Eleni a appris en participant. Utilise Erfahrungen et l’infinitif de gesammelt.', variants: ['Erfahrung sammeln'] },
        ] },
        { cue: 'Eleni a rencontré d’autres musiciens. Quel nom désigne les nouveaux contacts ?', sentence: 'Bei einer Show kann man neue ___ finden.', gaps: [
          { answer: 'Kontakte', hint: 'Ces rencontres peuvent devenir de nouveaux contacts.' },
        ] },
        { cue: 'Selon Lea, qui pouvait attribuer des points ? Donne le nom collectif.', sentence: 'Bei der letzten Show durfte das ___ Punkte geben.', gaps: [
          { answer: 'Publikum', hint: 'Lis la première phrase de Lea.' },
        ] },
        { cue: 'Pourquoi certains participants reçoivent-ils le soutien de beaucoup de gens ? Écris le nom de leurs admirateurs.', sentence: 'Manche Kandidaten haben sehr viele ___, die für sie stimmen.', gaps: [
          { answer: 'Fans', hint: 'Lea précise qui vote pour ses candidats préférés.' },
        ] },
        { cue: 'Qu’a fait un membre du jury ? Complète le parfait de lachen.', sentence: 'Ein Mitglied der Jury hat über einen Kandidaten ___.', gaps: [
          { answer: 'gelacht', hint: 'Ruben dit qu’un membre du jury a ri d’un candidat.' },
        ] },
        { cue: 'Ruben critique cette réaction. Écris l’adjectif « injuste » utilisé pour un tel jugement.', sentence: 'Ich finde es ___, dass die Jury über einen Kandidaten lacht.', gaps: [
          { answer: 'unfair', hint: 'L’adjectif allemand se construit avec un- et fair.', variants: ['ungerecht'] },
        ] },
        { cue: 'Qu’est-ce qui pourrait gêner Ruben avant une prestation ? Écris « je deviens nerveux » avec werden.', sentence: 'Ich möchte nicht mitmachen, weil ich vor Publikum ___.', gaps: [
          { answer: 'nervös werde', hint: 'Après weil, écris l’adjectif puis le verbe conjugué.' },
        ] },
        { cue: 'Complète un avis favorable à une scène ouverte à tous. Conjugue können.', sentence: 'Ich finde es gut, dass alle ihr Talent zeigen ___.', gaps: [
          { answer: 'können', hint: 'Le sujet alle est au pluriel et le modal se place après zeigen.' },
        ] },
        { cue: 'Lea préfère juger les prestations selon le talent. Écris « plus important ».', sentence: 'Für mich ist das Talent ___ als die Zahl der Fans.', gaps: [
          { answer: 'wichtiger', hint: 'Mets l’adjectif wichtig au comparatif devant als.' },
        ] },
        { cue: 'Même sans prix, Eleni veut continuer. Écris le verbe « abandonner » à l’infinitif.', sentence: 'Eleni will nicht ___.', gaps: [
          { answer: 'aufgeben', hint: 'Le verbe est séparable, mais il reste en un mot à l’infinitif après will.' },
        ] },
        { cue: 'Eleni raconte sa prestation et précise qu’elle n’a reçu aucun prix. Écris le complément complet.', sentence: 'Eleni hat ___ bekommen.', gaps: [
          { answer: 'keinen Preis', hint: 'Prix se dit der Preis. Pour dire « aucun prix » après bekommen, utilise kein à l’accusatif.' },
        ] },
        { cue: 'Tu donnes ton avis sur un critère de sélection. Écris le mot « avantage » avec l’article indéfini.', sentence: 'Dass viele Jugendliche ihr Talent zeigen dürfen, ist ___.', gaps: [
          { answer: 'ein Vorteil', hint: 'Montrer son talent est présenté comme un point positif. Le nom est masculin.', variants: ['ein grosser Vorteil'] },
        ] },
      ],
    },
  },
  {
    id: 'dativ',
    menuLabel: 'Datif',
    titleDe: 'Vor der Jury',
    titleFr: 'Décrire les candidats avec les adjectifs au datif',
    image: `${illustrations}/dativ.webp`,
    kursbuch: 'ex. 4 p. 85',
    arbeitsbuch: 'ex. 6 p. 71, ex. 7 p. 72 et ex. 3 p. 76 (bilan)',
    objective: 'Tu identifies les candidats grâce à leurs vêtements et écris les groupes au datif avec la terminaison -en.',
    rule: {
      title: 'Accorder l’adjectif après un article au datif',
      explanation: 'Mit demande le datif. Quand on indique où se trouve quelqu’un, on écrit aussi auf der Bühne ou vor der Jury. Dans ces groupes, l’adjectif devant le nom prend -en après dem, der, den, einem, einer ou un possessif au datif.',
      examples: [
        { label: 'Après mit', rows: [
          { label: 'Masculin', cells: [{ text: 'mit einem alten Hut', label: 'un chapeau', tone: 'dative' }] },
          { label: 'Féminin', cells: [{ text: 'mit der blauen Jacke', label: 'une veste', tone: 'dative' }] },
          { label: 'Neutre', cells: [{ text: 'mit einem neuen Mikrofon', label: 'un micro', tone: 'dative' }] },
          { label: 'Pluriel', cells: [{ text: 'mit den weissen Schuhen', label: 'des chaussures', tone: 'dative' }] },
        ], note: 'Au datif pluriel, Schuhe devient Schuhen. L’adjectif garde -en.' },
        { label: 'Lieu et durée', rows: [
          { label: 'Où ?', cells: [{ text: 'auf einer grossen Bühne', label: 'position sur la scène', tone: 'dative' }] },
          { label: 'Devant qui ?', cells: [{ text: 'vor der fairen Jury', label: 'position devant le jury', tone: 'dative' }] },
          { label: 'Depuis combien de temps ?', cells: [{ text: 'seit vielen Jahren', label: 'durée', tone: 'dative' }] },
        ], note: 'Le repère -en revient dans seit vielen Jahren.' },
      ],
      links: [
        { label: 'Les tableaux de déclinaison des adjectifs', href: '/theorie/grammaire/les-adjectifs/' },
        { label: 'Les prépositions et le datif', href: '/theorie/grammaire/les-prepositions/' },
      ],
    },
    exercise: {
      title: 'Wer ist wer auf der Bühne?',
      instruction: 'Observe les candidats et complète les groupes au datif.',
      supportImage: {
        src: `${illustrations}/dativ-planche.webp`,
        alt: 'À gauche, Lio porte une écharpe rouge et une veste beige. Au centre, Nora porte des lunettes vertes et un pull bleu marine. À droite, Samir porte un bonnet jaune et des chaussures noires.',
        caption: 'De gauche à droite, Lio, Nora et Samir.',
        width: 960,
        height: 640,
      },
      context: [
        { label: 'Für den Auftritt', text: 'Die Bühne ist hell. Die Jury ist streng. Für die nächste Probe gibt es ein neues Mikrofon.' },
        { label: 'Lios Notiz', text: 'Ich singe schon seit vielen Jahren. Heute ist mein guter Freund bei der Probe dabei.' },
      ],
      items: [
        { cue: 'Identifie Lio par son écharpe. Complète le groupe « avec l’écharpe rouge » après mit.', sentence: 'Der Junge mit ___ ist Lio.', gaps: [
          { answer: 'dem roten Schal', hint: 'Schal est masculin. Écris dem et la terminaison -en de rot.' },
        ] },
        { cue: 'Complète avec « une veste beige » après mit. Prends l’article indéfini.', sentence: 'Lio kommt mit ___ zur Probe.', gaps: [
          { answer: 'einer beigen Jacke', hint: 'Jacke est féminin. Mets l’article au datif et ajoute -en à beige.', variants: ['einer beigefarbenen Jacke'] },
        ] },
        { cue: 'Identifie Nora par ses lunettes. Utilise « les lunettes vertes », die Brille en allemand, avec l’article défini.', sentence: 'Das Mädchen mit ___ ist Nora.', gaps: [
          { answer: 'der grünen Brille', hint: 'Brille est féminin singulier en allemand. L’adjectif prend -en.' },
        ] },
        { cue: 'Décris le pull de Nora avec l’article indéfini. Utilise dunkelblau pour « bleu marine ».', sentence: 'Nora steht mit ___ auf der Bühne.', gaps: [
          { answer: 'einem dunkelblauen Pullover', hint: 'Pullover est masculin. Après mit, écris einem et l’adjectif terminé par -en.', variants: ['einem dunkelblauen Pulli'] },
        ] },
        { cue: 'Identifie Samir par le bonnet, avec l’article défini après mit.', sentence: 'Der Kandidat mit ___ ist Samir.', gaps: [
          { answer: 'der gelben Mütze', hint: 'Mütze est féminin. L’adjectif gelb prend -en.' },
        ] },
        { cue: 'De quelles chaussures s’agit-il ? Écris « avec les chaussures noires » sans répéter mit.', sentence: 'Samir steht mit ___ vor der Jury.', gaps: [
          { answer: 'den schwarzen Schuhen', hint: 'Au datif pluriel, écris den, l’adjectif en -en et Schuhen.' },
        ] },
        { cue: 'Samir est nerveux devant le jury strict. Donne l’article défini et l’adjectif accordé.', sentence: 'Vor ___ Jury ist Samir nervös.', gaps: [
          { answer: 'der strengen', hint: 'Jury est féminin. Il est devant elle, au datif.' },
        ] },
        { cue: 'Nora se tient sur une scène lumineuse. Complète avec « une scène lumineuse » après auf.', sentence: 'Nora steht auf ___.', gaps: [
          { answer: 'einer hellen Bühne', hint: 'On indique une position. Bühne est féminin, donc einer et hellen.' },
        ] },
        { cue: 'Depuis combien de temps Lio chante-t-il ? Complète « depuis de nombreuses années » après seit.', sentence: 'Lio singt seit ___.', gaps: [
          { answer: 'vielen Jahren', hint: 'Après seit, utilise vielen et la forme du datif pluriel Jahren.' },
        ] },
        { cue: 'Lio vient avec son bon ami. Écris « mon bon ami » du point de vue de Lio.', sentence: 'Lio sagt: «Ich bin mit ___ bei der Probe.»', gaps: [
          { answer: 'meinem guten Freund', hint: 'Freund est masculin. Avec mit, mein devient meinem et gut prend -en.' },
        ] },
        { cue: 'Pendant la répétition, Nora chante avec un nouveau micro. Écris le groupe avec l’article indéfini.', sentence: 'Nora singt bei der Probe mit ___.', gaps: [
          { answer: 'einem neuen Mikrofon', hint: 'Mikrofon est neutre. Au datif, utilise einem et neuen.' },
        ] },
        { cue: 'Samir parle avec une voix calme. Utilise ruhig devant Stimme, avec l’article indéfini.', sentence: 'Samir spricht mit ___.', gaps: [
          { answer: 'einer ruhigen Stimme', hint: 'Stimme est féminin. Après mit, tu as besoin de einer et de l’adjectif en -en.' },
        ] },
      ],
    },
  },
  {
    id: 'filme',
    menuLabel: 'Films',
    titleDe: 'Filme und Talente',
    titleFr: 'Comprendre et résumer une histoire de film',
    image: `${illustrations}/filme.webp`,
    kursbuch: 'ex. 5 p. 86 et ex. 6 p. 87',
    arbeitsbuch: 'ex. 8 p. 72',
    objective: 'Tu repères le personnage, son talent et l’obstacle qu’il rencontre, puis tu suis l’ordre des événements.',
    rule: {
      title: 'Retrouver le fil d’un film en quelques phrases',
      explanation: 'Commence par repérer le titre, le lieu et le genre. Pour distinguer deux histoires, cherche ensuite le talent ou le rêve du personnage et ce qui lui pose problème. Am Anfang, dann, später et am Ende remettent les événements dans l’ordre.',
      examples: [
        { label: 'Identifier le film', rows: [
          { label: 'Titre et genre', cells: ['Der Film heisst «Die Probe». Es ist eine Komödie.'] },
          { label: 'Lieu', cells: ['Der Film spielt in einer Schule.'] },
          { label: 'Personnage', cells: ['Die Hauptfigur ist Mira. Sie hat Talent für Musik.'] },
        ] },
        { label: 'Suivre l’intrigue', rows: [
          { label: 'Au départ', cells: ['Am Anfang singt Mira nur zu Hause.'] },
          { label: 'Le problème', cells: ['Dann verliert sie ihre Noten vor dem Konzert.'] },
          { label: 'La fin', cells: ['Am Ende hilft ihr ein Freund und sie kann auftreten.'] },
        ] },
      ],
    },
    exercise: {
      title: 'Drei Filme, drei Herausforderungen',
      instruction: 'Lis les trois résumés fictifs et complète les fiches de film.',
      context: [
        { label: 'Die letzte Runde', text: 'Der Sportfilm spielt in Winterthur. Juna ist gut in Tischtennis. Nach einer langen Pause traut sie sich nicht, bei einem Turnier mitzumachen. Eine Freundin trainiert mit ihr. Am Ende spielt Juna wieder vor Publikum.' },
        { label: 'Ein Platz im Chor', text: 'Das Drama spielt in Biel. Harun kann gut singen, singt aber zuerst nur zu Hause. In der Schule hat er Angst vor der Reaktion seiner Freunde. Später meldet er sich trotzdem beim Chor an. Am Schluss singt er mit der Gruppe.' },
        { label: 'Die verlorene Frage', text: 'Die Komödie spielt in Bern. Mina und Joris machen bei einer Quizshow mit. Vor der letzten Frage streiten sie sich. Danach hören sie einander zu und finden gemeinsam die Antwort.' },
      ],
      items: [
        { cue: 'Quel film raconte un retour au sport après une pause ? Écris son titre.', sentence: 'Der Film über Junas Comeback heisst «___».', gaps: [
          { answer: 'Die letzte Runde', hint: 'Cherche le récit qui commence par une longue pause dans une activité sportive.' },
        ] },
        { cue: 'Où se déroule ce film ? Donne la préposition et la ville.', sentence: 'Die Geschichte von Juna spielt ___.', gaps: [
          { answer: 'in Winterthur', hint: 'Le lieu se trouve dans la première phrase du résumé de Juna.' },
        ] },
        { cue: 'Mina et Joris sont les deux personnages principaux. Écris le nom au pluriel.', sentence: 'Mina und Joris sind die ___ des Films.', gaps: [
          { answer: 'Hauptfiguren', hint: 'Assemble le début Haupt- et le pluriel de Figur.' },
        ] },
        { cue: 'Quel est le genre de Die verlorene Frage ? Écris le mot avec l’article indéfini.', sentence: '«Die verlorene Frage» ist ___.', gaps: [
          { answer: 'eine Komödie', hint: 'Le genre est donné au début du troisième résumé. Komödie est féminin.' },
        ] },
        { cue: 'Quel est le talent de Harun ? Donne le verbe à l’infinitif.', sentence: 'Harun hat eine gute Stimme. Er kann gut ___.', gaps: [
          { answer: 'singen', hint: 'Le personnage souhaite rejoindre un chœur.' },
        ] },
        { cue: 'Qu’est-ce qui freine Harun au début ? Écris le mot qui complète « avoir peur ».', sentence: 'Harun hat ___ vor der Reaktion seiner Freunde.', gaps: [
          { answer: 'Angst', hint: 'Avoir peur se dit Angst haben.' },
        ] },
        { cue: 'Que font Mina et Joris avant la dernière question ? Conjugue streiten.', sentence: 'Vor der letzten Frage ___ sie sich.', gaps: [
          { answer: 'streiten', hint: 'Les deux personnages se disputent. Le sujet est pluriel.' },
        ] },
        { cue: 'Juna joue de nouveau devant des spectateurs. Écris le nom collectif du public.', sentence: 'Am Ende spielt Juna wieder vor ___.', gaps: [
          { answer: 'Publikum', hint: 'Le dernier passage indique que Juna rejoue devant le public.', variants: ['dem Publikum'] },
        ] },
        { cue: 'Harun chantait d’abord à la maison. Ajoute le repère du récit qui signifie « plus tard ».', sentence: 'Am Anfang singt Harun zu Hause. ___ meldet er sich beim Chor an.', gaps: [
          { answer: 'Später', hint: 'Ce repère annonce une étape qui arrive plus tard dans le résumé.', variants: ['Dann', 'Danach'] },
        ] },
        { cue: 'Après leur dispute, que font Mina et Joris ? Complète un verbe de résultat.', sentence: 'Danach hören sie einander zu und ___ zusammen die Antwort.', gaps: [
          { answer: 'finden', hint: 'Le texte dit comment ils parviennent ensemble à la réponse.' },
        ] },
        { cue: 'Résume le sujet du premier film avec la tournure es geht um.', sentence: 'In «Die letzte Runde» ___ ein sportliches Comeback.', gaps: [
          { answer: 'geht es um', hint: 'Après le lieu déjà placé en tête, écris geht es, puis la préposition.' },
        ] },
        { cue: 'Harun a réussi à chanter avec le chœur. Écris le nom du but atteint.', sentence: 'Zum Schluss hat Harun sein ___ erreicht.', gaps: [
          { answer: 'Ziel', hint: 'Le mot qui signifie « objectif » est neutre en allemand.' },
        ] },
      ],
    },
  },
  {
    id: 'erfindung',
    menuLabel: 'Questions',
    titleDe: 'Junge Forschende zeigen Talent',
    titleFr: 'Comprendre une invention et rapporter des questions',
    image: `${illustrations}/erfindung.webp`,
    kursbuch: 'ex. 7–8 p. 88',
    arbeitsbuch: 'ex. 9 p. 72 et ex. 10–11 p. 73',
    objective: 'Tu relèves à quoi sert une invention et tu transformes les questions directes en questions indirectes.',
    rule: {
      title: 'Garder le mot interrogatif ou utiliser ob',
      explanation: 'Après fragt ou möchte wissen, place une virgule. Garde wo, wann, wie ou wer si la question commence déjà par l’un de ces mots. Si l’on peut répondre par oui ou non, commence par ob. Le verbe conjugué de la question indirecte va à la fin.',
      examples: [
        { label: 'Avec un mot interrogatif', rows: [
          { label: 'Question directe', cells: ['Wo', { text: 'steht', label: 'verbe conjugué', tone: 'verb' }, 'die Lampe?'] },
          { label: 'Question rapportée', cells: ['Mira fragt, wo die Lampe', { text: 'steht.', label: 'verbe à la fin', tone: 'verb' }] },
        ] },
        { label: 'Avec ob', rows: [
          { label: 'Question directe', cells: [{ text: 'Kann', label: 'modal conjugué', tone: 'verb' }, 'man das Licht ausschalten?'] },
          { label: 'Question rapportée', cells: ['Mira fragt, ob man das Licht ausschalten', { text: 'kann.', label: 'modal à la fin', tone: 'verb' }] },
        ], note: 'Avec un verbe séparable, on écrit er nimmt teil dans la question directe et ob er teilnimmt dans la question rapportée.' },
      ],
      links: [
        { label: 'Les questions indirectes', href: '/theorie/syntaxe/les-questions-indirectes/' },
      ],
    },
    exercise: {
      title: 'Ein Ruhelicht für die Bibliothek',
      instruction: 'Lis la fiche de l’invention. Complète les réponses et les questions rapportées.',
      context: [
        { label: 'Wer und was?', text: 'Ari und Salomé haben für den Projekttag ein Ruhelicht gebaut. Es steht auf einem Tisch in der Schulbibliothek.' },
        { label: 'Wozu?', text: 'Wenn jemand Ruhe braucht, drückt er auf den Knopf. Eine Lampe leuchtet. Die anderen sehen so, dass man leise sprechen soll. Mit demselben Knopf kann man die Lampe wieder ausschalten.' },
        { label: 'Vorführung', text: 'Ari und Salomé stellen das Ruhelicht am Freitag um 14 Uhr vor. Es hat zwölf Franken gekostet. Man kann es noch nicht kaufen.' },
      ],
      items: [
        { cue: 'Quel objet Ari et Salomé ont-ils créé ? Donne le nom précis de leur invention.', sentence: 'Ari und Salomé haben ein ___ gebaut.', gaps: [
          { answer: 'Ruhelicht', hint: 'Cherche le nom composé au début de la fiche.' },
        ] },
        { cue: 'À quoi sert la lampe rouge ? Complète « parler doucement » avec le verbe du texte.', sentence: 'Die Lampe leuchtet, damit die anderen Schüler ___.', gaps: [
          { answer: 'leise sprechen', hint: 'Le signal indique qu’il faut baisser la voix.', variants: ['leise reden'] },
        ] },
        { cue: 'Rapporte la question « Wie funktioniert das Ruhelicht? ». Garde le mot interrogatif.', sentence: 'Nils fragt, ___ das Ruhelicht ___.', gaps: [
          { answer: 'wie', hint: 'La question porte sur la manière dont l’objet fonctionne.' },
          { answer: 'funktioniert', hint: 'Dans la question rapportée, le verbe se place après le sujet.' },
        ] },
        { cue: 'Rapporte « Wer hat das Ruhelicht gebaut? ». Ajoute le pronom interrogatif et le parfait.', sentence: 'Lina möchte wissen, ___ das Ruhelicht ___.', gaps: [
          { answer: 'wer', hint: 'La question porte sur l’identité des créateurs.' },
          { answer: 'gebaut hat', hint: 'Le participe vient avant hat, à la fin de la question indirecte.' },
        ] },
        { cue: 'Rapporte la question « Wo steht das Gerät? ».', sentence: 'Die Lehrerin fragt, ___ das Gerät ___.', gaps: [
          { answer: 'wo', hint: 'Garde le mot qui interroge sur un lieu.' },
          { answer: 'steht', hint: 'Après das Gerät, mets le verbe conjugué à la fin.' },
        ] },
        { cue: 'Rapporte « Kann man die Lampe wieder ausschalten? ».', sentence: 'Die Lehrerin fragt, ___ man die Lampe wieder ___.', gaps: [
          { answer: 'ob', hint: 'On peut répondre par oui ou non à la question directe.' },
          { answer: 'ausschalten kann', hint: 'Après l’infinitif, place le modal kann à la fin.' },
        ] },
        { cue: 'Intègre la question « Wie viel hat das Gerät gekostet? » au compte rendu.', sentence: 'Nils will wissen, ___.', gaps: [
          { answer: 'wie viel das Gerät gekostet hat', hint: 'Garde wie viel, puis le sujet. Termine par le participe et l’auxiliaire.' },
        ] },
        { cue: 'Rapporte « Wann stellen sie das Ruhelicht vor? ». Termine avec vorstellen.', sentence: 'Lina fragt, wann Ari und Salomé das Ruhelicht ___.', gaps: [
          { answer: 'vorstellen', hint: 'Dans la partie introduite par wann, la particule vor- rejoint le verbe à la fin.' },
        ] },
        { cue: 'Transforme la question « Kann man das Ruhelicht kaufen? ».', sentence: 'Ich weiss nicht, ___ man das Ruhelicht ___.', gaps: [
          { answer: 'ob', hint: 'Le début Kann man indique une question à réponse oui ou non.' },
          { answer: 'kaufen kann', hint: 'Kaufen reste à l’infinitif et kann termine la question indirecte.' },
        ] },
        { cue: 'Ari te demande « Kommst du am Freitag? ». Rapporte sa question en parlant de toi.', sentence: 'Ari fragt, ob ___.', gaps: [
          { answer: 'ich am Freitag komme', hint: 'Du devient ich de ton point de vue. Conjugue kommen et place-le à la fin.' },
        ] },
        { cue: 'Rapporte « Warum leuchtet die Lampe? ». Écris toute la question indirecte.', sentence: 'Lina möchte wissen, ___.', gaps: [
          { answer: 'warum die Lampe leuchtet', hint: 'Reprends warum, puis le sujet die Lampe et le verbe conjugué.' },
        ] },
        { cue: 'La classe veut savoir « Dürfen Gruppen beim Projekttag mitmachen? ». Complète les deux groupes.', sentence: 'Die Klasse fragt, ___ Gruppen beim Projekttag ___.', gaps: [
          { answer: 'ob', hint: 'La question directe commence par Dürfen et on peut y répondre par oui ou non.' },
          { answer: 'mitmachen dürfen', hint: 'Mets l’infinitif mitmachen avant le modal conjugué.' },
        ] },
      ],
    },
  },
  {
    id: 'ballakrobatik',
    menuLabel: 'Acrobatie',
    titleDe: 'Ballakrobatik',
    titleFr: 'Nommer les parties du corps en action',
    image: `${illustrations}/ballakrobatik.webp`,
    kursbuch: 'ex. 9 p. 89',
    arbeitsbuch: 'ex. 12–13 p. 74',
    objective: 'Tu repères la position du ballon et tu distingues la partie du corps qui le porte de celle qu’on utilise pour agir.',
    rule: {
      title: 'Répondre à wo et à womit',
      explanation: 'Pour dire sur quoi repose le ballon, utilise auf et le datif, par exemple auf dem Rücken. Pour dire avec quelle partie du corps on agit, utilise mit et le datif. Repère d’abord le nom, puis choisis dem, der ou den.',
      examples: [
        { label: 'Position', rows: [
          { label: 'Wo ist der Ball?', cells: ['Der Ball liegt', { text: 'auf dem Rücken.', label: 'où', tone: 'dative' }] },
          { label: 'Au féminin', cells: ['Ein Buch liegt', { text: 'auf der Hand.', label: 'où', tone: 'dative' }] },
        ] },
        { label: 'Moyen', rows: [
          { label: 'Womit schreibt sie?', cells: ['Sie schreibt', { text: 'mit der linken Hand.', label: 'avec quoi', tone: 'dative' }] },
          { label: 'Womit fängt er den Ball?', cells: ['Er fängt den Ball', { text: 'mit beiden Händen.', label: 'avec quoi', tone: 'dative' }] },
        ] },
      ],
      links: [
        { label: 'Les prépositions et le datif', href: '/theorie/grammaire/les-prepositions/' },
      ],
    },
    exercise: {
      title: 'Wo ist der Ball?',
      instruction: 'Observe la planche, puis complète la position ou l’action.',
      supportImage: {
        src: `${illustrations}/ballakrobatik-planche.webp`,
        alt: 'A, en haut à gauche, un ballon rouge en équilibre sur la tête. B, en haut à droite, un ballon bleu posé sur la paume ouverte. C, en bas à gauche, un garçon assis sur un banc avec un ballon doré posé sur le dessus du pied tendu. D, en bas à droite, un ballon orange posé sur l’avant-bras levé.',
        caption: 'En haut, A et B. En bas, C et D. Lis chaque rangée de gauche à droite.',
        width: 960,
        height: 640,
      },
      items: [
        { cue: 'Dans l’image A, où le ballon rouge tient-il en équilibre ? Écris le groupe avec auf.', sentence: 'In Bild A liegt der rote Ball ___.', gaps: [
          { answer: 'auf dem Kopf', hint: 'Kopf est masculin. Le ballon est déjà en position, donc auf dem.', variants: ['auf seinem Kopf'] },
        ] },
        { cue: 'Dans l’image B, où repose le ballon bleu ? Utilise Hand et auf.', sentence: 'In Bild B liegt der blaue Ball ___.', gaps: [
          { answer: 'auf der Hand', hint: 'La paume est ouverte et le ballon repose dessus. Hand est féminin.', variants: ['auf ihrer Hand', 'auf der Handfläche'] },
        ] },
        { cue: 'Dans l’image C, où repose le ballon doré ? Nomme la partie du corps avec auf.', sentence: 'Der goldene Ball liegt ___.', gaps: [
          { answer: 'auf dem Fuss', hint: 'Le ballon est posé sur le pied tendu. Fuss est masculin.', variants: ['auf seinem Fuss'] },
        ] },
        { cue: 'Dans l’image D, sur quoi le ballon repose-t-il ? Utilise Arm ou Unterarm.', sentence: 'Der orange Ball liegt ___.', gaps: [
          { answer: 'auf dem Arm', hint: 'Le bras est plié et le ballon repose sur l’avant-bras.', variants: ['auf dem Unterarm', 'auf ihrem Arm', 'auf ihrem Unterarm'] },
        ] },
        { cue: 'Où le garçon de l’image C est-il assis ? Écris seulement le nom du meuble.', sentence: 'Er sitzt auf einer ___.', gaps: [
          { answer: 'Bank', hint: 'Dans l’image C, le garçon s’assoit sur un banc.' },
        ] },
        { cue: 'Dans l’image C, quelle partie du corps le garçon tend-il ? Écris « jambe » en allemand.', sentence: 'Er streckt ein ___ nach vorne.', gaps: [
          { answer: 'Bein', hint: 'Utilise le nom neutre qui désigne la jambe.' },
        ] },
        { cue: 'Au football, on peut jouer le ballon de la tête. Donne le groupe de mots qui commence par mit.', sentence: 'Sie spielt den Ball ___.', gaps: [
          { answer: 'mit dem Kopf', hint: 'On indique le moyen, donc mit et le datif. Kopf est masculin.', variants: ['mit ihrem Kopf'] },
        ] },
        { cue: 'Il attrape la balle avec les deux mains. Traduis « avec les deux mains ».', sentence: 'Er fängt den Ball ___.', gaps: [
          { answer: 'mit beiden Händen', hint: 'Après mit, le pluriel Hände devient Händen.', variants: ['mit den beiden Händen'] },
        ] },
        { cue: 'Quelles parties du corps permettent d’entendre la musique ? Complète avec le nom pluriel au datif.', sentence: 'Mit den ___ hört man Musik.', gaps: [
          { answer: 'Ohren', hint: 'Le singulier est das Ohr. Le pluriel s’écrit Ohren.' },
        ] },
        { cue: 'Avant le numéro, elle ferme les yeux. Écris le nom allemand au pluriel.', sentence: 'Vor dem Trick macht sie die ___ zu.', gaps: [
          { answer: 'Augen', hint: 'Le singulier est das Auge. Écris le pluriel après die.' },
        ] },
        { cue: 'Dans un autre numéro, le ballon peut rester sur le dos. Écris la position complète avec auf.', sentence: 'Kannst du einen Ball ___ halten?', gaps: [
          { answer: 'auf dem Rücken', hint: 'Rücken est masculin. Après auf pour une position, écris dem.', variants: ['auf deinem Rücken'] },
        ] },
        { cue: 'Décris le talent de la personne dans l’image D. Emploie auf et l’infinitif balancieren.', sentence: 'In Bild D kann die Teilnehmerin einen Ball ___.', gaps: [
          { answer: 'auf dem Arm balancieren', hint: 'Écris d’abord la position du ballon, puis l’infinitif à la fin.', variants: ['auf dem Unterarm balancieren', 'auf ihrem Arm balancieren', 'auf ihrem Unterarm balancieren'] },
        ] },
      ],
    },
  },
  {
    id: 'talentshow',
    menuLabel: 'Sur scène',
    titleDe: 'Die Talentshow – wer macht mit?',
    titleFr: 'Identifier un talent et commenter une présentation',
    image: `${illustrations}/talentshow.webp`,
    kursbuch: 'ex. 10 p. 90, ex. 11 p. 91 et bilan p. 92',
    arbeitsbuch: 'ex. 14 p. 74–75, ex. 15–16 p. 75 et ex. 1 p. 76 (bilan)',
    objective: 'Tu retrouves un talent ou une qualité et appuies l’avis du jury sur un détail de la présentation.',
    rule: {
      title: 'Décrire un talent et donner un retour précis',
      explanation: 'Pour préparer une présentation, note ton prénom, ta qualité et ce que tu vas montrer. Pour commenter une prestation, relève un détail observable, comme le volume, les pauses ou le regard. Avec Mir hat … gefallen, weil …, relie ton avis à ce détail.',
      examples: [
        { label: 'Se présenter', rows: [
          { label: 'Se nommer', cells: ['Ich heisse Miro und bin in der Klasse 10B.'] },
          { label: 'Dire une qualité', cells: ['Ich bin geduldig.'] },
          { label: 'Annoncer le talent', cells: ['Ich kann gut jonglieren.'] },
        ] },
        { label: 'Donner un retour', rows: [
          { label: 'Pourquoi ça a plu ?', cells: ['Mir hat der Auftritt gefallen, weil Miro deutlich gesprochen', { text: 'hat.', label: 'auxiliaire à la fin', tone: 'verb' }] },
          { label: 'Quoi améliorer ?', cells: ['Er hat zu schnell gesprochen. Er soll mehr Pausen machen.'] },
          { label: 'Si on perd le fil', cells: ['Einen kleinen Moment bitte.'] },
        ], note: 'Les critères du jury portent sur la voix, le débit, l’intonation, le regard vers le public et le contenu.' },
      ],
      links: [
        { label: 'Les phrases avec weil', href: '/theorie/syntaxe/weil/' },
      ],
    },
    exercise: {
      title: 'Die Notizen der Jury',
      instruction: 'Lis les profils et les notes, puis complète les paroles du jury.',
      context: [
        { label: 'Enya, 14, 10B', text: 'Sie erzählt auf Deutsch Witze. Sie ist kreativ. Die Jury hört sie gut, aber Enya liest ihren Text von der Karte ab.' },
        { label: 'Nils, 15, 10A', text: 'Er zeigt Kartentricks und ist geduldig. Er spricht deutlich. Man versteht jedes Wort. Er macht aber keine Pausen und spricht sehr schnell.' },
        { label: 'Malik, 14, 10C', text: 'Er spielt Schlagzeug und ist musikalisch. Er schaut zum Publikum. Beim Sprechen ist seine Stimme so leise, dass man ihn hinten kaum hört.' },
      ],
      items: [
        { cue: 'Quel âge a Nils ? Écris le nombre en chiffres ou en lettres.', sentence: 'Nils ist ___ Jahre alt.', gaps: [
          { answer: '15', hint: 'Son âge figure dans l’en-tête de son profil.', variants: ['fünfzehn'] },
        ] },
        { cue: 'Quel est le talent d’Enya ? Donne l’expression composée du nom et du verbe.', sentence: 'Enya kann gut ___.', gaps: [
          { answer: 'Witze erzählen', hint: 'Cherche l’action qu’elle présente en allemand.' },
        ] },
        { cue: 'Quelle qualité est notée dans le profil de Nils ? Écris l’adjectif.', sentence: 'Beim Üben ist Nils ___.', gaps: [
          { answer: 'geduldig', hint: 'Son profil dit qu’il est patient.' },
        ] },
        { cue: 'Quel instrument Malik présente-t-il ? Écris le nom.', sentence: 'Malik spielt ___.', gaps: [
          { answer: 'Schlagzeug', hint: 'Relis la première phrase de Malik. Il joue de la batterie.' },
        ] },
        { cue: 'Pourquoi entend-on à peine Malik au fond ? Écris « trop bas » en allemand.', sentence: 'Malik hat ___ gesprochen.', gaps: [
          { answer: 'zu leise', hint: 'Le problème est le volume de sa voix. Ajoute zu avant leise.' },
        ] },
        { cue: 'Nils articule bien, mais le rythme gêne. Écris « trop vite ».', sentence: 'Nils hat ___ gesprochen.', gaps: [
          { answer: 'zu schnell', hint: 'La phrase lui reproche son débit. Il parle plus vite que ce qui convient.' },
        ] },
        { cue: 'Que fait Enya avec son texte ? Conjugue le verbe séparable ablesen.', sentence: 'Enya ___ ihren Text von der Karte ___.', gaps: [
          { answer: 'liest', hint: 'Avec sie, lesen devient liest.' },
          { answer: 'ab', hint: 'La particule de ablesen vient à la fin.' },
        ] },
        { cue: 'Pourquoi a-t-on compris chaque mot de Nils ? Complète le retour au parfait.', sentence: 'Mir hat Nils’ Präsentation gefallen, weil er deutlich ___.', gaps: [
          { answer: 'gesprochen hat', hint: 'Après weil, le participe de sprechen vient avant hat.' },
        ] },
        { cue: 'Malik regarde les gens qui l’écoutent. Écris « vers le public ».', sentence: 'Malik schaut ___.', gaps: [
          { answer: 'zum Publikum', hint: 'Utilise zu et l’article du nom neutre Publikum.', variants: ['zu den Zuschauern', 'zu den Zuschauerinnen und Zuschauern'] },
        ] },
        { cue: 'Donne à Nils le conseil de faire plus de pauses. Termine avec l’expression à l’infinitif.', sentence: 'Nils soll beim Sprechen ___.', gaps: [
          { answer: 'mehr Pausen machen', hint: 'Après soll, mets « faire plus de pauses » à l’infinitif.', variants: ['öfter Pausen machen'] },
        ] },
        { cue: 'Enya demande un instant pendant sa présentation. Complète « un petit moment, s’il vous plaît ».', sentence: 'Einen ___ bitte.', gaps: [
          { answer: 'kleinen Moment', hint: 'La formule du rappel se construit avec einen, l’adjectif accordé et Moment.' },
        ] },
        { cue: 'Quel conseil correspond au problème de Malik ? Complète « parler plus fort » avec sprechen.', sentence: 'Malik soll bei der nächsten Präsentation ___.', gaps: [
          { answer: 'lauter sprechen', hint: 'Avec laut, forme le comparatif. Après soll, garde sprechen à l’infinitif.' },
        ] },
      ],
    },
  },
];
