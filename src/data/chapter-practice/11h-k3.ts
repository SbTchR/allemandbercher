import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/11h-k3';

export const chapterElevenThreePractice: ChapterPart[] = [
  {
    id: 'schlagzeilen',
    menuLabel: 'Actualités',
    titleDe: 'Umwelt in den Schlagzeilen',
    titleFr: 'L’environnement dans les titres d’actualité',
    image: `${illustrations}/schlagzeilen.webp`,
    kursbuch: 'ex. 1 p. 23',
    arbeitsbuch: 'ex. 1 p. 23',
    objective: 'Tu repères de quoi parle un titre et tu retrouves le mot qui correspond à la scène.',
    rule: {
      title: 'Retrouver le sujet d’un titre',
      explanation: 'Dans un titre d’actualité, cherche les noms que tu reconnais. Dans un mot composé, le dernier mot dit de quoi il s’agit. Windenergie désigne une énergie. Le début Wind indique qu’elle vient du vent.',
      examples: [
        { label: 'Comprendre un mot composé', rows: [
          { label: 'Énergie', cells: [{ text: 'Wind', label: 'vent' }, { text: 'Energie', label: 'énergie' }, { text: 'Windenergie', label: 'énergie éolienne' }] },
          { label: 'Protection', cells: [{ text: 'Umwelt', label: 'environnement' }, { text: 'Schutz', label: 'protection' }, { text: 'Umweltschutz', label: 'protection de l’environnement' }] },
        ] },
        { label: 'Comprendre ce qui se passe', rows: [
          { label: 'De quoi parle le titre ?', cells: [{ text: 'Die Zahl der Windräder', label: 'le nombre d’éoliennes', tone: 'nominative' }] },
          { label: 'Qu’est-ce qui change ?', cells: [{ text: 'nimmt zu.', label: 'augmente', tone: 'verb' }] },
        ], note: 'Dans ce titre, prends nimmt et zu ensemble. Le verbe zunehmen veut dire « augmenter ».' },
      ],
      links: [
        { label: 'Les verbes séparables dans la phrase', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Des titres pour quatre scènes',
      instruction: 'Observe les scènes quand une position est indiquée. Complète les titres et les brèves.',
      supportImage: {
        src: `${illustrations}/schlagzeilen-planche.webp`,
        alt: 'En haut à gauche, une rue envahie par l’eau jusque devant les maisons. En haut à droite, des éoliennes sur une colline. En bas à gauche, une personne roule sur une piste cyclable à côté de la route. En bas à droite, une main ramasse un gobelet avec une pince dans un parc.',
        caption: 'Les quatre scènes correspondent à des actualités fictives.',
        width: 960,
        height: 640,
      },
      items: [
        { cue: 'En haut à gauche. Donne le nom de l’événement.', sentence: 'Eine ___ setzt die Dorfstrasse unter Wasser.', gaps: [
          { answer: 'Überschwemmung', hint: 'Le nom désigne une inondation.', variants: ['Überflutung', 'Flut'] },
        ] },
        { cue: 'En haut à droite. Nomme la source d’énergie utilisée.', sentence: 'Die Gemeinde gewinnt Strom aus ___.', gaps: [
          { answer: 'Windenergie', hint: 'Compose un mot avec Wind et Energie.', variants: ['Windkraft'] },
        ] },
        { cue: 'En bas à gauche. Nomme la voie séparée des voitures.', sentence: 'Ein neuer ___ macht den Schulweg mit dem Fahrrad sicherer.', gaps: [
          { answer: 'Radweg', hint: 'Le mot se termine par Weg.', variants: ['Fahrradweg', 'Veloweg'] },
        ] },
        { cue: 'En bas à droite. Nomme ce que les gens ramassent.', sentence: 'Die Jugendlichen sammeln ___, der auf dem Boden liegt.', gaps: [
          { answer: 'Müll', hint: 'Les gobelets abandonnés en font partie.', variants: ['Abfall'] },
        ] },
        { cue: 'La campagne veut faire baisser la quantité de déchets en plastique. Complète avec un verbe à l’infinitif.', sentence: 'Die Kampagne soll den Plastikmüll ___.', gaps: [
          { answer: 'reduzieren', hint: 'Le verbe ressemble à « réduire ».', variants: ['verringern', 'senken'] },
        ] },
        { cue: 'Le titre annonce une augmentation des tempêtes. Conjugue zunehmen et place sa particule.', sentence: 'Laut Bericht ___ die Unwetter in dieser Region ___.', gaps: [
          { answer: 'nehmen', hint: 'Le sujet est au pluriel.' },
          { answer: 'zu', hint: 'La particule séparable se place à la fin.' },
        ] },
        { cue: 'Le manque de glace met les ours polaires en danger.', sentence: 'Wenig Eis ___ die Eisbären in der Arktis.', gaps: [
          { answer: 'bedroht', hint: 'Cherche le verbe du chapitre pour « menacer ».', variants: ['gefährdet'] },
        ] },
        { cue: 'Le titre parle des gaz qui sortent des voitures.', sentence: 'Mehr Autos bedeuten mehr ___ in der Luft.', gaps: [
          { answer: 'Abgase', hint: 'C’est le nom pluriel pour les gaz d’échappement.' },
        ] },
        { cue: 'Le soleil et le vent donnent de l’énergie renouvelable. Complète l’expression au pluriel.', sentence: 'Sonne und Wind liefern ___ Energien.', gaps: [
          { answer: 'erneuerbare', hint: 'Quel adjectif correspond à « renouvelables » ?' },
        ] },
        { cue: 'La brève annonce de fortes intempéries. Écris le nom au singulier.', sentence: 'Ein schweres ___ mit Sturm und Starkregen trifft die Region.', gaps: [
          { answer: 'Unwetter', hint: 'Ce mot réunit ici l’orage, le vent fort et la pluie.' },
        ] },
        { cue: 'Des élèves lancent une campagne contre les gobelets jetables.', sentence: 'Eine neue ___ gegen Einwegbecher beginnt an der Schule.', gaps: [
          { answer: 'Kampagne', hint: 'Quel nom désigne une action organisée pour défendre une idée ?', variants: ['Aktion'] },
        ] },
        { cue: 'Le titre annonce des mesures pour protéger l’environnement. Utilise le nom composé du chapitre.', sentence: 'Neue Ideen für den ___ in unserer Gemeinde.', gaps: [
          { answer: 'Umweltschutz', hint: 'Associe le mot pour environnement et celui pour protection.' },
        ] },
      ],
    },
  },
  {
    id: 'klima',
    menuLabel: 'Climat',
    titleDe: 'Der Klimawandel und seine Folgen',
    titleFr: 'Le climat et le génitif',
    image: `${illustrations}/klima.webp`,
    kursbuch: 'ex. 2 p. 24 et bilan p. 30',
    arbeitsbuch: 'ex. 2–3 p. 24 et ex. 5c p. 25',
    objective: 'Tu distingues des causes et des conséquences du réchauffement et tu formes des groupes au génitif.',
    rule: {
      title: 'Lire les causes et les conséquences du réchauffement',
      explanation: 'Une cause répond à « Pourquoi ? ». Une conséquence répond à « Qu’est-ce qui change ? ». Dans die Folgen des Klimawandels (« les conséquences du changement climatique »), le génitif répond à « les conséquences de quoi ? ».',
      examples: [
        { label: 'Cause et conséquence', rows: [
          { label: 'Pourquoi ?', cells: ['Bei der Verbrennung von Kohle entstehen', { text: 'Treibhausgase.', label: 'gaz à effet de serre' }] },
          { label: 'Que se passe-t-il ?', cells: ['Die Erde wird wärmer. In den Alpen', { text: 'schmelzen', label: 'fondent', tone: 'verb' }, 'Gletscher.'] },
        ], note: 'Le premier message te dit d’où viennent les gaz. Gletscher schmelzen décrit ce que le réchauffement entraîne dans les Alpes.' },
        { label: 'Avec der ou das', rows: [
          { label: 'Masculin', cells: ['der Klimawandel', { text: 'des Klimawandels', label: 'des + -s', tone: 'genitive' }] },
          { label: 'Neutre', cells: ['das Buch', { text: 'des Buches', label: 'des + -es', tone: 'genitive' }] },
        ], note: 'Pour ces noms masculins et neutres, l’article devient des. Regarde aussi la fin du nom, par exemple Klimawandels ou Buches.' },
        { label: 'Avec die', rows: [
          { label: 'Singulier', cells: ['die Erde', { text: 'der Erde', label: 'de la Terre', tone: 'genitive' }] },
          { label: 'Pluriel', cells: ['die Gletscher', { text: 'der Gletscher', label: 'des glaciers', tone: 'genitive' }] },
        ], note: 'Avec die, au féminin singulier et au pluriel, l’article devient der. Dans ces exemples, le nom garde sa forme.' },
      ],
      links: [
        { label: 'Le génitif', href: '/theorie/grammaire/le-genitif/' },
      ],
    },
    exercise: {
      title: 'Un court texte sur les Alpes',
      instruction: 'Lis le texte. Complète avec une information ou écris le groupe donné au génitif.',
      context: [
        { label: 'Ursachen', text: 'Wenn Menschen Kohle, Öl oder Gas verbrennen, entstehen Treibhausgase. Diese Gase tragen dazu bei, dass sich die Erde erwärmt.' },
        { label: 'Folgen', text: 'In den Alpen schmelzen Gletscher. Im Winter liegt in manchen Regionen weniger Schnee. Wenn Gletscher an Land schmelzen, gelangt Wasser ins Meer. Der Meeresspiegel steigt.' },
        { label: 'Ein Buch für die Schule', text: 'Ein Sachbuch erklärt diese Veränderungen mit Grafiken. Auf der letzten Seite findet die Klasse Fragen zum Text.' },
      ],
      items: [
        { cue: 'D’après le texte, quels gaz sont produits quand on brûle du charbon ? Utilise le terme général.', sentence: 'Beim Verbrennen von Kohle entstehen ___.', gaps: [
          { answer: 'Treibhausgase', hint: 'Relis le passage Ursachen.' },
        ] },
        { cue: 'Quel changement le texte décrit-il pour les glaciers des Alpes ?', sentence: 'In den Alpen ___ die Gletscher.', gaps: [
          { answer: 'schmelzen', hint: 'Cherche le verbe qui signifie « fondre ».' },
        ] },
        { cue: 'Quelle conséquence pour le niveau de la mer le texte indique-t-il ?', sentence: 'Der Meeresspiegel ___.', gaps: [
          { answer: 'steigt', hint: 'Reprends le verbe allemand de la dernière phrase du passage Folgen.' },
        ] },
        { cue: 'Les gaz contribuent au réchauffement. C’est une cause. Complète avec le nom du texte.', sentence: 'Treibhausgase sind eine ___ der Erwärmung.', gaps: [
          { answer: 'Ursache', hint: 'Le nom qui signifie « cause » commence par Ur-.' },
        ] },
        { cue: 'Mets der Klimawandel au génitif.', sentence: 'Die Grafik zeigt die Folgen ___.', gaps: [
          { answer: 'des Klimawandels', hint: 'Der devient des. Ajoute -s à Klimawandel.' },
        ] },
        { cue: 'Mets die Erde au génitif.', sentence: 'Die Schüler lesen einen Text über die Erwärmung ___.', gaps: [
          { answer: 'der Erde', hint: 'Pour ce nom féminin, seul l’article change.' },
        ] },
        { cue: 'Mets das Buch au génitif.', sentence: 'Auf der letzten Seite ___ stehen Fragen.', gaps: [
          { answer: 'des Buches', hint: 'Das devient des. Le nom prend -es ou -s.', variants: ['des Buchs'] },
        ] },
        { cue: 'Mets die Gletscher au génitif pluriel.', sentence: 'Die Klasse spricht über das Schmelzen ___.', gaps: [
          { answer: 'der Gletscher', hint: 'Die est au pluriel. Quel article prend-il au génitif ?' },
        ] },
        { cue: 'Mets das Klima au génitif.', sentence: 'Das Buch erklärt die Veränderungen ___.', gaps: [
          { answer: 'des Klimas', hint: 'Klima est neutre. Termine le nom par -s.' },
        ] },
        { cue: 'Mets die Treibhausgase au génitif pluriel.', sentence: 'Die zweite Grafik zeigt die Wirkung ___.', gaps: [
          { answer: 'der Treibhausgase', hint: 'Seul l’article change ici.' },
        ] },
        { cue: 'Mets die Jahreszeiten au génitif pluriel.', sentence: 'Im Unterricht besprechen wir die Veränderung ___.', gaps: [
          { answer: 'der Jahreszeiten', hint: 'Jahreszeiten est au pluriel.' },
        ] },
        { cue: 'Mets die Erwärmung au génitif.', sentence: 'Weniger Schnee kann eine Folge ___ sein.', gaps: [
          { answer: 'der Erwärmung', hint: 'Le nom Erwärmung est féminin.' },
        ] },
      ],
    },
  },
  {
    id: 'vorschlaege',
    menuLabel: 'Propositions',
    titleDe: 'Was können wir im Alltag tun?',
    titleFr: 'Proposer des gestes au quotidien',
    image: `${illustrations}/vorschlaege.webp`,
    kursbuch: 'ex. 3–4 p. 25',
    arbeitsbuch: 'ex. 4 p. 25 et ex. 1 p. 30',
    objective: 'Tu proposes un geste concret et tu expliques ce qu’il peut changer.',
    rule: {
      title: 'Proposer un geste et dire ce qu’il change',
      explanation: 'Pour faire une proposition, commence par Wir können doch versuchen … (« On pourrait essayer… »). Pour expliquer ce qui arriverait si on changeait une habitude, utilise Wenn wir … .',
      examples: [
        { label: 'Proposer d’essayer', rows: [
          { label: 'Une idée', cells: ['Wir können doch versuchen,', { text: 'Obst aus der Region', label: 'des fruits de la région', tone: 'accusative' }, { text: 'zu kaufen.', label: 'd’acheter', tone: 'tail' }] },
          { label: 'Un autre geste', cells: ['Wir können doch versuchen, das Licht früher', { text: 'auszumachen.', label: 'd’éteindre', tone: 'tail' }] },
        ], note: 'Après versuchen, indique ce que tu proposes avec zu et l’infinitif. Dans auszumachen, zu se place entre aus et machen.' },
        { label: 'Dire ce que le geste change', rows: [
          { label: 'Si nous…', cells: ['Wenn wir nur kurz', { text: 'lüften,', label: 'verbe à la fin du groupe avec wenn', tone: 'verb' }, 'dann', { text: 'sparen', label: 'verbe', tone: 'verb' }, 'wir Heizenergie.'] },
          { label: 'Je trouve important que…', cells: ['Ich finde es wichtig, dass wir Verpackung', { text: 'vermeiden.', label: 'verbe à la fin du groupe avec dass', tone: 'verb' }] },
        ], note: 'Avec wenn ou dass, le verbe conjugué termine le groupe. Après dann, écris le verbe puis le sujet.' },
      ],
      links: [
        { label: 'Les phrases avec wenn', href: '/theorie/syntaxe/wenn/' },
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
        { label: 'L’infinitif avec zu', href: '/theorie/syntaxe/les-infinitives/' },
      ],
    },
    exercise: {
      title: 'Des gestes à proposer',
      instruction: 'Complète le geste ou l’effet attendu. Utilise le verbe donné quand il y en a un.',
      items: [
        { cue: 'La boulangerie est juste à côté. Propose de s’y rendre à pied.', sentence: 'Zum Bäcker können wir zu ___ gehen.', gaps: [
          { answer: 'Fuss', hint: 'Zu … gehen signifie « aller à pied ».' },
        ] },
        { cue: 'Pour choisir des pommes cultivées près de chez toi, utilise l’expression « de la région ».', sentence: 'Auf dem Markt kaufe ich Äpfel aus der ___.', gaps: [
          { answer: 'Region', hint: 'Le nom ressemble au français.', variants: ['Umgebung'] },
        ] },
        { cue: 'Avec un sac réutilisable, on peut éviter les cornets en plastique. Complète avec un verbe à l’infinitif.', sentence: 'Wir nehmen eine Stofftasche mit. So können wir Plastiktüten ___.', gaps: [
          { answer: 'vermeiden', hint: 'Cherche l’infinitif qui signifie « éviter ».', variants: ['einsparen', 'sparen'] },
        ] },
        { cue: 'Tu quittes la salle. Formule le conseil à l’impératif avec ausmachen.', sentence: 'Wenn du gehst, ___ das Licht ___!', gaps: [
          { answer: 'mach', hint: 'C’est un conseil qu’on adresse à du.', variants: ['mache'] },
          { answer: 'aus', hint: 'Cette particule signifie qu’on éteint.' },
        ] },
        { cue: 'En hiver, on entrouvre les fenêtres un court moment. Emploie le verbe qui signifie « aérer ».', sentence: 'Wenn wir nur kurz ___, bleibt es im Zimmer warm.', gaps: [
          { answer: 'lüften', hint: 'Relis le conseil du rappel avec wenn.' },
        ] },
        { cue: 'Propose d’aller à la piscine à vélo. Écris fahren avec zu.', sentence: 'Wir können doch versuchen, mit dem Fahrrad ins Schwimmbad ___.', gaps: [
          { answer: 'zu fahren', hint: 'Fahren est un verbe simple.' },
        ] },
        { cue: 'Propose d’éteindre l’écran en partant. Utilise ausschalten avec zu.', sentence: 'Wir können doch versuchen, den Bildschirm in der Pause ___.', gaps: [
          { answer: 'auszuschalten', hint: 'Sépare aus et schalten pour placer zu.' },
        ] },
        { cue: 'Les élèves viennent avec une gourde. Explique l’effet avec brauchen et wir après dann.', sentence: 'Wenn alle eine Flasche mitbringen, dann ___ weniger Becher.', gaps: [
          { answer: 'brauchen wir', hint: 'Après dann, le verbe conjugué vient avant wir.' },
        ] },
        { cue: 'Donne ton avis avec « que » et conjugue kaufen dans la deuxième partie.', sentence: 'Ich finde es wichtig, ___ wir Produkte aus der Region ___.', gaps: [
          { answer: 'dass', hint: 'Quelle conjonction introduit ce qu’on trouve important ?' },
          { answer: 'kaufen', hint: 'Wir commande la forme de la première personne du pluriel.' },
        ] },
        { cue: 'Explique comment économiser la lumière. Utilise ausmachen avec du à la fin du groupe avec wenn.', sentence: 'Es ist besser für die Umwelt, wenn du das Licht beim Gehen ___.', gaps: [
          { answer: 'ausmachst', hint: 'Dans le groupe avec wenn, le verbe séparable reste attaché à sa particule.' },
        ] },
        { cue: 'La classe choisit de réduire ses emballages. Conjugue vermeiden dans le groupe avec dass.', sentence: 'Ich bin dafür, dass die Klasse Plastikverpackungen ___.', gaps: [
          { answer: 'vermeidet', hint: 'Die Klasse est au singulier. Termine le groupe avec ce verbe.' },
        ] },
        { cue: 'Évite des déchets en achetant en vrac. Place sparen et wir juste après la virgule.', sentence: 'Wenn wir Gemüse ohne Verpackung kaufen, ___ Verpackungsmaterial.', gaps: [
          { answer: 'sparen wir', hint: 'Après le groupe avec wenn, place d’abord le verbe.' },
        ] },
      ],
    },
  },
  {
    id: 'schulprojekt',
    menuLabel: 'Projet d’école',
    titleDe: 'Ein Schulprojekt gegen Müll',
    titleFr: 'Lire le bilan d’une action à l’école',
    image: `${illustrations}/schulprojekt.webp`,
    kursbuch: 'ex. 5 p. 26',
    arbeitsbuch: 'ex. 6a p. 26, ex. 8 p. 27 et ex. 5 p. 30',
    objective: 'Tu retrouves le problème, les mesures prises et les résultats à partir de notes sur un projet.',
    rule: {
      title: 'Mettre les informations dans le bon ordre',
      explanation: 'Pour résumer un projet, commence par le problème observé. Note ensuite ce que les élèves ont fait et ce qui a changé. Pour comparer deux mesures, vérifie qu’elles parlent de la même durée et utilisent la même unité.',
      examples: [
        { label: 'Du problème au résultat', rows: [
          { label: 'Le problème', cells: ['Nach der Pause liegen viele Becher auf dem Hof.'] },
          { label: 'Ce que la classe fait', cells: ['Die Klasse sammelt die Becher und', { text: 'zählt', label: 'compte', tone: 'verb' }, 'sie.'] },
          { label: 'Ce qu’elle découvre', cells: ['Am Montag sind es 20 Becher, am Freitag noch 12.'] },
        ], note: 'Les élèves ont compté le même type de déchet deux fois. Ils peuvent dire que vendredi, il y avait huit gobelets de moins.' },
        { label: 'Le bon verbe avec Müll', rows: [
          { label: 'Rassembler', cells: [{ text: 'Müll sammeln', label: 'ramasser les déchets' }] },
          { label: 'Séparer', cells: [{ text: 'Müll trennen', label: 'trier les déchets' }] },
          { label: 'Transformer pour réutiliser', cells: [{ text: 'Papier recyceln', label: 'recycler le papier' }] },
        ], note: 'Si les élèves mettent le papier seul dans une poubelle, ils le trient. Le papier peut être recyclé ensuite.' },
      ],
    },
    exercise: {
      title: 'Zwei Wochen an der Schule',
      instruction: 'Lis les notes du projet. Complète le bilan avec les détails qui correspondent.',
      context: [
        { label: 'Problem', text: 'Nach der grossen Pause liegen Becher und Verpackungen auf dem Schulhof. Das Papier und das Plastik landen oft im gleichen Mülleimer.' },
        { label: 'Woche 1', text: 'Die Klasse 11b sammelt fünf Tage lang alle Abfälle auf dem Hof. Am Freitag wiegt sie den Müll. Es sind acht Kilo. Fünf Kilo davon sind Papier und Plastik.' },
        { label: 'Woche 2', text: 'Die Schüler stellen drei Mülleimer auf den Hof, einen für Papier, einen für Plastik und einen für Restmüll. Sie bringen ihre eigenen Trinkflaschen mit und brauchen weniger Becher.' },
        { label: 'Ergebnis', text: 'Nach weiteren fünf Tagen wiegt die Klasse noch einmal alle Abfälle vom Hof. Diesmal sind es insgesamt fünf Kilo. Die Klasse will die Aktion weiterführen.' },
      ],
      items: [
        { cue: 'À quel moment se rapportent les déchets qui posent problème ? Reprends le mot du texte.', sentence: 'Nach der grossen ___ liegen viele Verpackungen auf dem Hof.', gaps: [
          { answer: 'Pause', hint: 'C’est la grande récréation.' },
        ] },
        { cue: 'Dans quel lieu les élèves ramassent-ils les déchets ? Utilise le nom du texte.', sentence: 'Die Klasse sammelt den Müll auf dem ___.', gaps: [
          { answer: 'Schulhof', hint: 'C’est la cour de l’école.', variants: ['Hof', 'Pausenhof'] },
        ] },
        { cue: 'Pendant combien de jours dure chaque mesure ? Tu peux écrire le nombre en chiffres.', sentence: 'Die Klasse sammelt den Müll jeweils ___ Tage lang.', gaps: [
          { answer: 'fünf', hint: 'Vérifie la durée de chaque semaine dans les notes.', variants: ['5'] },
        ] },
        { cue: 'Combien de kilos de déchets ont-ils collectés lors de la première mesure ?', sentence: 'In Woche 1 wiegt der Müll ___ Kilo.', gaps: [
          { answer: 'acht', hint: 'Cherche le poids total dans Woche 1.', variants: ['8'] },
        ] },
        { cue: 'Avec le papier, quel matériau représente une grande partie des déchets ?', sentence: 'Fünf Kilo sind Papier und ___.', gaps: [
          { answer: 'Plastik', hint: 'Reprends le matériau de la semaine 1.', variants: ['Kunststoff'] },
        ] },
        { cue: 'Quel dispositif la classe ajoute-t-elle dans la cour ?', sentence: 'Die Klasse stellt drei ___ auf.', gaps: [
          { answer: 'Mülleimer', hint: 'Il y en a un pour chaque sorte de déchet.', variants: ['Abfalleimer', 'Eimer'] },
        ] },
        { cue: 'Quel verbe signifie répartir le papier et le plastique dans des poubelles séparées ?', sentence: 'Mit den drei Eimern kann man den Müll ___.', gaps: [
          { answer: 'trennen', hint: 'Le rappel donne le verbe pour trier.', variants: ['sortieren'] },
        ] },
        { cue: 'Quel mot désigne les déchets qui vont dans la troisième poubelle ?', sentence: 'Die Abfälle aus dem dritten Eimer sind ___.', gaps: [
          { answer: 'Restmüll', hint: 'Ils restent après le tri du papier et du plastique.' },
        ] },
        { cue: 'Quel objet apporte chaque élève pour éviter d’utiliser des gobelets ?', sentence: 'Die Schüler bringen ihre eigenen ___ mit.', gaps: [
          { answer: 'Trinkflaschen', hint: 'Reprends le nom pluriel dans Woche 2.', variants: ['Wasserflaschen', 'Flaschen'] },
        ] },
        { cue: 'Le papier trié pourra être transformé pour être utilisé à nouveau. Complète avec le verbe du chapitre.', sentence: 'Das Papier aus dem ersten Eimer kann man ___.', gaps: [
          { answer: 'recyceln', hint: 'Il s’agit de recycler le papier.', variants: ['wiederverwerten'] },
        ] },
        { cue: 'Compare les deux mesures. De combien de kilos le poids total a-t-il baissé ?', sentence: 'In Woche 2 sammelt die Klasse ___ Kilo weniger.', gaps: [
          { answer: 'drei', hint: 'Soustrais le total de la semaine 2 du total de la semaine 1.', variants: ['3'] },
        ] },
        { cue: 'La classe souhaite faire baisser la quantité de déchets sur la durée. Complète avec un verbe à l’infinitif.', sentence: 'Die Klasse will ihren Müll dauerhaft ___.', gaps: [
          { answer: 'reduzieren', hint: 'Ce verbe signifie « réduire ».', variants: ['verringern'] },
        ] },
      ],
    },
  },
  {
    id: 'ziele',
    menuLabel: 'Objectifs',
    titleDe: 'Wozu machen wir das?',
    titleFr: 'Expliquer le but d’une action',
    image: `${illustrations}/ziele.webp`,
    kursbuch: 'ex. 6 p. 26 et bilan p. 30',
    arbeitsbuch: 'ex. 6b–7 p. 26 et ex. 2 p. 30',
    objective: 'Tu relies un geste à son but avec um … zu, y compris quand le verbe est séparable.',
    rule: {
      title: 'Répondre à « Dans quel but ? » avec um … zu',
      explanation: 'Commence par le geste. Après la virgule, ajoute um pour introduire ce que la même personne veut obtenir. Termine ce groupe par l’infinitif avec zu.',
      examples: [
        { label: 'Placer um et zu', rows: [
          { label: 'Le geste', cells: ['Die Klasse benutzt mehrere Mülleimer,'] },
          { label: 'Le but', cells: [{ text: 'um', label: 'pour' }, { text: 'den Müll', label: 'les déchets', tone: 'accusative' }, { text: 'zu trennen.', label: 'trier', tone: 'tail' }] },
        ], note: 'Place um au début du groupe du but et zu juste devant l’infinitif trennen.' },
        { label: 'Un verbe séparable', rows: [
          { label: 'Infinitif', cells: ['aufräumen'] },
          { label: 'But', cells: ['um den Hof', { text: 'aufzuräumen', label: 'auf + zu + räumen', tone: 'tail' }] },
        ], note: 'Pour aufräumen, écris zu entre auf et räumen. Aufzuräumen s’écrit en un seul mot.' },
        { label: 'Si le but vient en premier', rows: [
          { label: 'Le but puis le geste', cells: [{ text: 'Um Strom zu sparen,', label: 'pour économiser l’électricité', tone: 'time' }, { text: 'machen', label: 'verbe conjugué', tone: 'verb' }, { text: 'wir', label: 'sujet', tone: 'nominative' }, 'das Licht', { text: 'aus.', label: 'particule', tone: 'tail' }] },
        ], note: 'Après le groupe du but et la virgule, place d’abord le verbe conjugué.' },
      ],
      links: [
        { label: 'Les groupes avec um … zu', href: '/theorie/syntaxe/les-infinitives/' },
        { label: 'La place du verbe dans la phrase', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Le geste et son objectif',
      instruction: 'Complète le but avec um … zu et le verbe donné. Quand le but ouvre la phrase, complète le geste.',
      items: [
        { cue: 'La classe veut trier ses déchets. Utilise trennen.', sentence: 'Die Klasse stellt drei Eimer auf, ___ den Müll ___.', gaps: [
          { answer: 'um', hint: 'Ce mot introduit le but.' },
          { answer: 'zu trennen', hint: 'Le verbe simple vient après zu.' },
        ] },
        { cue: 'Noah veut analyser les emballages. Utilise untersuchen.', sentence: 'Noah sammelt die Verpackungen, um sie ___.', gaps: [
          { answer: 'zu untersuchen', hint: 'Cherche où se place zu devant ce verbe.' },
        ] },
        { cue: 'On utilise les deux faces des feuilles afin de consommer moins de papier. Utilise verbrauchen.', sentence: 'Wir schreiben auf beide Seiten, ___ weniger Papier ___.', gaps: [
          { answer: 'um', hint: 'Introduis le but après la virgule.' },
          { answer: 'zu verbrauchen', hint: 'Le préfixe ver- reste attaché au verbe.' },
        ] },
        { cue: 'Mira vient à vélo pour économiser du CO₂. Utilise sparen avec zu.', sentence: 'Mira fährt mit dem Fahrrad zur Schule, um CO₂ ___.', gaps: [
          { answer: 'zu sparen', hint: 'Place zu avant l’infinitif.' },
        ] },
        { cue: 'Tim revient dans la classe pour éteindre la lumière. Utilise ausmachen.', sentence: 'Tim geht noch einmal ins Klassenzimmer, um das Licht ___.', gaps: [
          { answer: 'auszumachen', hint: 'Place zu entre aus et machen.' },
        ] },
        { cue: 'Les élèves se retrouvent après les cours pour ranger la cour. Utilise aufräumen.', sentence: 'Die Schüler treffen sich nach dem Unterricht, um den Hof ___.', gaps: [
          { answer: 'aufzuräumen', hint: 'Aufräumen se sépare en auf et räumen.' },
        ] },
        { cue: 'Lina réutilise sa bouteille pour éviter de jeter un gobelet. Écris wegwerfen avec zu.', sentence: 'Lina benutzt ihre Flasche wieder, um keinen Becher ___.', gaps: [
          { answer: 'wegzuwerfen', hint: 'Insère zu après la particule weg.' },
        ] },
        { cue: 'La famille achète des produits en vrac pour éviter les emballages. Utilise vermeiden.', sentence: 'Die Familie kauft lose Produkte, um Verpackung ___.', gaps: [
          { answer: 'zu vermeiden', hint: 'Vermeiden garde son préfixe. Zu précède le mot.' },
        ] },
        { cue: 'Pour réduire les déchets, nous faisons nos achats au marché. Conjugue einkaufen et place sa particule.', sentence: 'Um Müll zu vermeiden, ___ wir auf dem Markt ___.', gaps: [
          { answer: 'kaufen', hint: 'Après la virgule, place le verbe conjugué avec wir.' },
          { answer: 'ein', hint: 'La particule termine la proposition principale.' },
        ] },
        { cue: 'Pour ranger la cour, la classe ramasse les vieux gobelets. Conjugue sammeln.', sentence: 'Um den Hof aufzuräumen, ___ die Klasse alte Becher.', gaps: [
          { answer: 'sammelt', hint: 'Die Klasse est au singulier. Place le verbe avant le sujet.' },
        ] },
        { cue: 'Pour économiser du papier, je garde les feuilles déjà utilisées. Place behalten et ich après la virgule.', sentence: 'Um Papier zu sparen, ___ die alten Blätter.', gaps: [
          { answer: 'behalte ich', hint: 'Le groupe avec um occupe déjà la première place.' },
        ] },
        { cue: 'Écris le but complet en allemand avec Strom sparen (« économiser de l’électricité »).', sentence: '___, machen wir abends den Computer aus.', gaps: [
          { answer: 'Um Strom zu sparen', hint: 'Commence par um, écris ce qu’on économise, puis place zu devant l’infinitif.' },
        ] },
      ],
    },
  },
  {
    id: 'aktionen',
    menuLabel: 'Actions',
    titleDe: 'Wie findest du diese Aktion?',
    titleFr: 'Évaluer une action et comparer des options',
    image: `${illustrations}/aktionen.webp`,
    kursbuch: 'ex. 7 p. 27',
    arbeitsbuch: 'ex. 9–10 p. 28 et ex. 3 p. 30',
    objective: 'Tu retrouves les détails d’une annonce et tu appuies ton avis sur une raison ou sur une comparaison.',
    rule: {
      title: 'Appuyer ton avis sur un détail de l’annonce',
      explanation: 'Repère ce qu’on propose, où et quand. Pour donner ton avis, choisis ensuite un détail concret. Un échange de livres, par exemple, permet à d’autres de les lire.',
      examples: [
        { label: 'Retrouver les détails', rows: [
          { label: 'Quoi ?', cells: ['Bücher tauschen.'] },
          { label: 'Où ?', cells: ['In der Bibliothek.'] },
          { label: 'Quand ?', cells: ['Am Mittwoch ab 14 Uhr.'] },
        ] },
        { label: 'Donner une raison', rows: [
          { label: 'C’est utile parce que…', cells: ['Die Aktion ist sinnvoll,', { text: 'weil', label: 'parce que' }, 'wir Bücher weitergeben', { text: 'können.', label: 'verbe conjugué', tone: 'verb' }] },
          { label: 'J’apprécie que…', cells: ['Besonders gut finde ich,', { text: 'dass', label: 'que' }, 'die Bibliothek lange geöffnet', { text: 'ist.', label: 'verbe conjugué', tone: 'verb' }] },
        ], note: 'Avec weil et dass, le verbe conjugué se place à la fin du groupe.' },
        { label: 'Comparer des trajets', rows: [
          { label: 'Durée', cells: ['Der Zug ist', { text: 'schneller als', label: 'plus rapide que' }, 'der Bus.'] },
          { label: 'Prix', cells: ['Der Bus kostet', { text: 'weniger als', label: 'moins que' }, 'der Zug.'] },
        ], note: 'Als introduit ce qu’on compare. Plus rapide se dit schneller et moins se dit weniger.' },
      ],
      links: [
        { label: 'Les phrases avec weil', href: '/theorie/syntaxe/weil/' },
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
        { label: 'Former le comparatif', href: '/theorie/grammaire/le-comparatif/' },
      ],
    },
    exercise: {
      title: 'Deux annonces et un choix de trajet',
      instruction: 'Lis les annonces puis les données fictives par personne pour le voyage scolaire. Complète chaque phrase.',
      context: [
        { label: 'Tauschnachmittag', text: 'Am Dienstag von 15 bis 17 Uhr im Jugendtreff. Bring ein Buch oder ein Spiel mit und tausch es gegen etwas anderes. Die Teilnahme kostet nichts.' },
        { label: 'Mit dem Rad zur Schule', text: 'Am Freitag trifft sich die Gruppe um 7.40 Uhr am Bahnhof. Von dort fährt sie zusammen mit dem Fahrrad zur Schule. Wer in der Nähe wohnt, darf auch zu Fuss kommen.' },
        { label: 'Schulreise · Zug', text: '70 Minuten, 18 Franken und 3 kg CO₂' },
        { label: 'Schulreise · Bus', text: '105 Minuten, 12 Franken und 8 kg CO₂' },
        { label: 'Schulreise · Auto', text: '50 Minuten, 24 Franken und 12 kg CO₂' },
      ],
      items: [
        { cue: 'Que peut-on faire avec les livres et les jeux au centre de jeunesse ?', sentence: 'Im Jugendtreff kann man Bücher und Spiele ___.', gaps: [
          { answer: 'tauschen', hint: 'Le titre Tauschnachmittag donne le verbe.', variants: ['austauschen'] },
        ] },
        { cue: 'Où le groupe à vélo se retrouve-t-il ?', sentence: 'Am Freitag trifft sich die Gruppe am ___.', gaps: [
          { answer: 'Bahnhof', hint: 'Relis la première phrase de la deuxième annonce.' },
        ] },
        { cue: 'Comment les élèves qui habitent tout près peuvent-ils également venir ?', sentence: 'Wer in der Nähe wohnt, kann auch zu ___ kommen.', gaps: [
          { answer: 'Fuss', hint: 'Cherche l’expression « à pied ».' },
        ] },
        { cue: 'Utilise la conjonction « parce que » pour expliquer l’intérêt de l’échange.', sentence: 'Den Tauschnachmittag finde ich sinnvoll, ___ man Sachen weiterbenutzen kann.', gaps: [
          { answer: 'weil', hint: 'Le groupe donne la raison de cet avis.', variants: ['da'] },
        ] },
        { cue: 'Tu apprécies la gratuité. Relie les deux groupes avec « que » et conjugue sein.', sentence: 'Besonders gut finde ich, ___ die Teilnahme gratis ___.', gaps: [
          { answer: 'dass', hint: 'Cherche la conjonction après ich finde.' },
          { answer: 'ist', hint: 'Die Teilnahme est au singulier.' },
        ] },
        { cue: 'Le départ à 7 h 40 est tôt. Écris « si tôt » dans le groupe qui explique l’inconvénient.', sentence: 'Ich finde es nicht so gut, dass die Gruppe ___ startet.', gaps: [
          { answer: 'so früh', hint: 'Reprends « si » et l’adverbe qui s’oppose à spät.', variants: ['so zeitig'] },
        ] },
        { cue: 'Si la classe vélo fonctionne, moins d’enfants viennent en voiture. Termine avec le verbe fahren.', sentence: 'Die Aktion ist gut für die Umwelt, weil weniger Kinder mit dem Auto zur Schule ___.', gaps: [
          { answer: 'fahren', hint: 'Le sujet weniger Kinder est au pluriel. Le verbe va à la fin.' },
        ] },
        { cue: 'J’ai déjà un rendez-vous le mardi. Termine la phrase avec haben.', sentence: 'Ich kann nicht mitmachen, weil ich am Dienstag schon einen Termin ___.', gaps: [
          { answer: 'habe', hint: 'Le verbe se conjugue avec ich.' },
        ] },
        { cue: 'Compare les durées du train et du bus. Complète avec « moins longtemps » en un mot.', sentence: 'Die Fahrt mit dem Zug dauert ___ als die Fahrt mit dem Bus.', gaps: [
          { answer: 'kürzer', hint: 'Mets kurz au comparatif. Pense au changement de voyelle avant -er.' },
        ] },
        { cue: 'Compare les prix. Complète kostet … als avec un seul mot.', sentence: 'Der Bus kostet ___ als der Zug.', gaps: [
          { answer: 'weniger', hint: 'Compare 12 et 18 francs.' },
        ] },
        { cue: 'Compare les émissions de la voiture et du train dans cet exemple.', sentence: 'Das Auto produziert hier ___ CO₂ als der Zug.', gaps: [
          { answer: 'mehr', hint: 'Compare les émissions du train et de la voiture dans les données.' },
        ] },
        { cue: 'Nora veut payer moins de 20 francs et arriver en moins d’une heure et demie. Quel moyen peut-elle prendre ?', sentence: 'Für die Schulreise nimmt Nora den ___.', gaps: [
          { answer: 'Zug', hint: 'Élimine le trajet trop cher et celui qui dure plus de 90 minutes.' },
        ] },
      ],
    },
  },
  {
    id: 'upcycling',
    menuLabel: 'Upcycling',
    titleDe: 'Aus Alt mach Neu',
    titleFr: 'Donner une nouvelle vie aux objets',
    image: `${illustrations}/upcycling.webp`,
    kursbuch: 'ex. 8 p. 28 et bilan p. 30',
    arbeitsbuch: 'ex. 11 p. 29 et ex. 4 p. 30',
    objective: 'Tu désignes l’objet de départ après aus et tu dis ce qu’on peut en faire.',
    rule: {
      title: 'Dire ce qu’on fabrique à partir d’un objet',
      explanation: 'Commence avec aus (« à partir de ») et le nom de l’objet qu’on réutilise. Après aus, ce nom est au datif. Indique ensuite le nouvel objet avec kann man … machen ou avec haben … gemacht si tu l’as déjà fabriqué.',
      examples: [
        { label: 'Un objet de départ', rows: [
          { label: 'Die Dose', cells: [{ text: 'Aus', label: 'à partir de', tone: 'preposition' }, { text: 'einer alten Dose', label: 'datif', tone: 'dative' }, 'kann man', { text: 'einen Stiftehalter', label: 'ce qu’on fabrique', tone: 'accusative' }, { text: 'machen.', label: 'infinitif', tone: 'tail' }] },
          { label: 'Das Glas', cells: [{ text: 'Aus', label: 'à partir de', tone: 'preposition' }, { text: 'einem alten Glas', label: 'datif', tone: 'dative' }, 'kann man', { text: 'eine Vase', label: 'ce qu’on fabrique', tone: 'accusative' }, { text: 'machen.', label: 'infinitif', tone: 'tail' }] },
        ], note: 'Avec die Dose, écris einer alten Dose. Avec das Glas ou der Stiefel, écris einem alten Glas ou einem alten Stiefel.' },
        { label: 'Plusieurs objets de départ', rows: [
          { label: 'Die Stiefel', cells: [{ text: 'Aus', label: 'à partir de', tone: 'preposition' }, { text: 'alten Stiefeln', label: 'datif pluriel', tone: 'dative' }, 'kann man Blumentöpfe machen.'] },
        ], note: 'Au pluriel sans article, écris alten Stiefeln. Stiefel prend un -n au datif pluriel.' },
        { label: 'Une réalisation terminée', rows: [
          { label: 'Ce qu’on a fait', cells: ['Wir', { text: 'haben', label: 'verbe conjugué', tone: 'verb' }, { text: 'aus einer leeren Flasche', label: 'objet de départ', tone: 'dative' }, 'eine Lampe', { text: 'gebaut.', label: 'participe passé', tone: 'tail' }] },
        ], note: 'Pour raconter ce qu’on a fabriqué, utilise haben … gemacht, haben … gebastelt ou haben … gebaut.' },
      ],
      links: [
        { label: 'Les prépositions avec le datif', href: '/theorie/grammaire/les-prepositions/' },
        { label: 'Les terminaisons des adjectifs', href: '/theorie/grammaire/les-adjectifs/' },
        { label: 'Former le participe passé', href: '/theorie/conjugaison/passe-compose/' },
      ],
    },
    exercise: {
      title: 'Avant et après',
      instruction: 'Observe la planche. Complète le nom de l’objet, le groupe après aus ou le verbe donné.',
      supportImage: {
        src: `${illustrations}/upcycling-planche.webp`,
        alt: 'En haut à gauche, une boîte de conserve devient un pot à crayons. En haut à droite, un bocal en verre devient un vase. En bas à gauche, une botte en caoutchouc devient un pot de fleurs. En bas à droite, un jean devient un sac avec deux anses.',
        caption: 'Chaque flèche relie l’objet de départ à l’objet fabriqué.',
        width: 960,
        height: 640,
      },
      items: [
        { cue: 'En haut à gauche. Nomme le nouvel objet.', sentence: 'Aus einer alten Dose kann man einen ___ machen.', gaps: [
          { answer: 'Stiftehalter', hint: 'C’est l’objet qui tient les crayons.', variants: ['Stiftebecher', 'Stifteköcher'] },
        ] },
        { cue: 'En haut à droite. Nomme l’objet de départ.', sentence: 'Aus dem alten ___ machen wir eine Vase.', gaps: [
          { answer: 'Glas', hint: 'Il a un rebord fileté pour un couvercle.', variants: ['Schraubglas', 'Einmachglas', 'Konservenglas'] },
        ] },
        { cue: 'En bas à gauche. Nomme ce que la botte devient.', sentence: 'Aus einem alten Gummistiefel kann man einen ___ machen.', gaps: [
          { answer: 'Blumentopf', hint: 'On y met de la terre et une plante.', variants: ['Pflanzentopf'] },
        ] },
        { cue: 'En bas à droite. Nomme ce qu’on fabrique avec le jean.', sentence: 'Aus einer alten Jeans kann man eine ___ machen.', gaps: [
          { answer: 'Tasche', hint: 'Elle a deux anses pour la porter.', variants: ['Tragetasche', 'Jeanstasche', 'Einkaufstasche', 'Stofftasche'] },
        ] },
        { cue: 'Ajoute l’article indéfini de der Eierkarton après aus.', sentence: 'Aus ___ alten Eierkarton basteln wir kleine Figuren.', gaps: [
          { answer: 'einem', hint: 'Après aus, un nom masculin prend einem.' },
        ] },
        { cue: 'Ajoute l’article indéfini de die Plastikflasche après aus.', sentence: 'Aus ___ Plastikflasche kann man eine kleine Giesskanne machen.', gaps: [
          { answer: 'einer', hint: 'Après aus, le groupe féminin est au datif.' },
        ] },
        { cue: 'Les bottes sont au pluriel. Écris Stiefel à la forme demandée après aus.', sentence: 'Mia macht Blumentöpfe aus alten ___.', gaps: [
          { answer: 'Stiefeln', hint: 'Au datif pluriel, Stiefel prend -n.' },
        ] },
        { cue: 'Écris « un vieux bocal » avec alt et das Glas, au datif.', sentence: 'Aus ___ machen wir ein Windlicht.', gaps: [
          { answer: 'einem alten Glas', hint: 'Garde einem, puis ajoute la terminaison de alt dans ce groupe.' },
        ] },
        { cue: 'Tu racontes la fabrication d’un vase avec machen.', sentence: 'Wir haben aus einer Glasflasche eine Vase ___.', gaps: [
          { answer: 'gemacht', hint: 'Après haben, il faut le participe passé.' },
        ] },
        { cue: 'Les élèves ont bricolé des marionnettes avec de vieilles chaussettes. Utilise basteln.', sentence: 'Die Klasse hat aus zwei alten Socken Handpuppen ___.', gaps: [
          { answer: 'gebastelt', hint: 'Mets au participe passé le verbe basteln.' },
        ] },
        { cue: 'Quel était le but ? Termine avec bauen et zu.', sentence: 'Man kann das alte Glas nutzen, um eine kleine Lampe ___.', gaps: [
          { answer: 'zu bauen', hint: 'Avec um, place zu devant l’infinitif bauen.' },
        ] },
        { cue: 'Écris « une canette vide » avec leer et die Getränkedose, au datif.', sentence: 'Aus ___ haben wir einen kleinen Blumentopf gebaut.', gaps: [
          { answer: 'einer leeren Getränkedose', hint: 'Après aus et pour un nom féminin, utilise einer. L’adjectif prend -en.' },
        ] },
      ],
    },
  },
  {
    id: 'tagebuch',
    menuLabel: 'Journal',
    titleDe: 'Unser Umwelttagebuch',
    titleFr: 'Lire et commenter un journal de bord',
    image: `${illustrations}/tagebuch.webp`,
    kursbuch: 'ex. 9 p. 29 et bilan p. 30',
    arbeitsbuch: 'ex. 12 p. 29',
    objective: 'Tu repères ce qui a été fait, puis tu formules un avis ou un objectif pour les jours suivants.',
    rule: {
      title: 'Réagir à un geste et annoncer ce qu’on veut changer',
      explanation: 'Dans le journal, relève le jour et ce que la personne a fait. Pour dire ce que tu apprécies, commence par Mir gefällt, dass. Pour annoncer ton propre objectif, tu peux utiliser Ich möchte ou Mein Ziel ist.',
      examples: [
        { label: 'Commenter ce qui a été fait', rows: [
          { label: 'Cela me plaît', cells: ['Mir gefällt, dass du mit dem Rad zur Schule', { text: 'fährst.', label: 'verbe conjugué', tone: 'verb' }] },
          { label: 'Cela me plaît moins', cells: ['Ich finde es schade, dass du so viel Papier', { text: 'verbrauchst.', label: 'verbe conjugué', tone: 'verb' }] },
        ], note: 'Avec dass, écris le verbe conjugué à la fin. Quand tu t’adresses à la personne, utilise du.' },
        { label: 'Dire ce qu’on va essayer', rows: [
          { label: 'Je voudrais', cells: ['Ich', { text: 'möchte', label: 'verbe conjugué', tone: 'verb' }, 'weniger Wasser', { text: 'verbrauchen.', label: 'infinitif', tone: 'tail' }] },
          { label: 'J’essaie', cells: ['Ich versuche, mehr Produkte aus der Region', { text: 'zu kaufen.', label: 'zu + infinitif', tone: 'tail' }] },
          { label: 'Mon objectif', cells: ['Mein Ziel ist, das Licht rechtzeitig', { text: 'auszumachen.', label: 'aus + zu + machen', tone: 'tail' }] },
        ], note: 'Avec möchte, mets l’infinitif à la fin. Avec Ich versuche et Mein Ziel ist, ajoute zu.' },
      ],
      links: [
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
        { label: 'Les formes avec zu', href: '/theorie/syntaxe/les-infinitives/' },
      ],
    },
    exercise: {
      title: 'Elifs Woche',
      instruction: 'Lis les notes d’Elif. Complète les détails du journal, les avis et les objectifs.',
      context: [
        { label: 'Montag', text: 'Ich bin mit dem Fahrrad zur Schule gefahren. Das hat 20 Minuten gedauert. Auf dem Rückweg habe ich beim Bäcker eingekauft.' },
        { label: 'Dienstag', text: 'In der grossen Pause habe ich meine Trinkflasche benutzt. Nach dem Unterricht habe ich das Licht im Klassenzimmer leider angelassen.' },
        { label: 'Mittwoch', text: 'Ich war auf dem Markt. Ich habe Äpfel aus der Region ohne Verpackung gekauft und meine Stofftasche mitgenommen.' },
        { label: 'Nächste Woche', text: 'An zwei Tagen möchte ich zu Fuss zur Schule gehen. Nach dem Unterricht will ich immer daran denken, das Licht auszumachen.' },
      ],
      items: [
        { cue: 'Comment Elif est-elle allée à l’école lundi ?', sentence: 'Am Montag ist Elif mit dem ___ zur Schule gefahren.', gaps: [
          { answer: 'Fahrrad', hint: 'Elle a roulé à vélo.', variants: ['Rad', 'Velo'] },
        ] },
        { cue: 'Combien de minutes a duré le trajet ? Tu peux écrire le nombre en chiffres.', sentence: 'Für den Schulweg hat sie ___ Minuten gebraucht.', gaps: [
          { answer: 'zwanzig', hint: 'Relis le premier extrait.', variants: ['20'] },
        ] },
        { cue: 'Quel objet a-t-elle utilisé pendant la grande récréation ?', sentence: 'In der Pause hat Elif ihre ___ benutzt.', gaps: [
          { answer: 'Trinkflasche', hint: 'Elle emporte de quoi boire.', variants: ['Flasche', 'Wasserflasche'] },
        ] },
        { cue: 'Qu’a-t-elle oublié d’éteindre le mardi ?', sentence: 'Am Dienstag hat Elif das ___ im Klassenzimmer angelassen.', gaps: [
          { answer: 'Licht', hint: 'Il est resté allumé dans la classe.' },
        ] },
        { cue: 'D’où viennent les pommes qu’elle a achetées mercredi ?', sentence: 'Auf dem Markt hat Elif Äpfel aus der ___ gekauft.', gaps: [
          { answer: 'Region', hint: 'Cherche l’expression dans l’entrée du mercredi.' },
        ] },
        { cue: 'Tu apprécies qu’Elif ait apporté un sac en tissu. Écris « que » et le participe de mitnehmen.', sentence: 'Mir gefällt, ___ du eine Stofftasche ___ hast.', gaps: [
          { answer: 'dass', hint: 'La conjonction introduit ce que tu apprécies.' },
          { answer: 'mitgenommen', hint: 'Le participe de nehmen est genommen. Ajoute mit.' },
        ] },
        { cue: 'Tu trouves dommage que la lumière soit encore allumée après les cours. Termine par « est allumée ».', sentence: 'Ich finde es nicht so gut, dass das Licht nach dem Unterricht noch ___.', gaps: [
          { answer: 'an ist', hint: 'An indique que la lumière est allumée. Après dass, ist se place à la fin.', variants: ['brennt', 'eingeschaltet ist'] },
        ] },
        { cue: 'Tu trouves bien qu’Elif achète des pommes de la région. Conjugue kaufen avec du.', sentence: 'Ich finde es gut, dass du Äpfel aus der Region ___.', gaps: [
          { answer: 'kaufst', hint: 'Le verbe se place en dernier et prend la terminaison de du.' },
        ] },
        { cue: 'Elif veut aller deux fois à pied à l’école. Termine avec gehen.', sentence: 'Nächste Woche möchte ich an zwei Tagen zu Fuss zur Schule ___.', gaps: [
          { answer: 'gehen', hint: 'Après möchte, laisse le deuxième verbe à l’infinitif.' },
        ] },
        { cue: 'Elif dit qu’elle veut penser à la lumière. Utilise wollen avec ich.', sentence: 'Nach dem Unterricht ___ ich daran denken, das Licht auszumachen.', gaps: [
          { answer: 'will', hint: 'La forme de wollen avec ich est courte.' },
        ] },
        { cue: 'Elif essaie de continuer à emporter son sac. Écris mitnehmen avec zu.', sentence: 'Ich versuche, meine Stofftasche zum Markt ___.', gaps: [
          { answer: 'mitzunehmen', hint: 'Mitnehmen est séparable. Insère zu après mit.' },
        ] },
        { cue: 'Une autre élève souhaite utiliser moins de papier. Termine avec verbrauchen et zu.', sentence: 'Mein Ziel ist, diese Woche weniger Papier ___.', gaps: [
          { answer: 'zu verbrauchen', hint: 'Place zu devant l’infinitif complet.' },
        ] },
      ],
    },
  },
];
