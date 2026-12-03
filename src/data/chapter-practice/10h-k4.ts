import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/10h-k4';

export const chapterTenFourPractice: ChapterPart[] = [
  {
    id: 'modeschaueinladung',
    menuLabel: 'Invitation',
    titleDe: 'Eine Einladung zur Modeschau',
    titleFr: 'Comprendre une invitation à un défilé',
    image: `${illustrations}/modeschaueinladung.webp`,
    kursbuch: 'ex. 1 p. 37 et ex. 2 p. 38',
    arbeitsbuch: 'ex. 1–2 p. 31',
    objective: 'Tu repères les informations utiles dans une invitation et tu distingues acheter, vendre, emprunter et échanger.',
    rule: {
      title: 'Reconnaître le type de texte et repérer les détails utiles',
      explanation: 'Une invitation annonce un événement et donne les informations qui permettent d’y aller. Avant de lire chaque mot, repère la date, l’heure, le lieu et les personnes concernées.',
      examples: [{
        rows: [
          { label: 'Événement', cells: ['Wir laden euch zu einer Tauschbörse ein.'] },
          { label: 'Moment', cells: [{ text: 'Am 2. März um 14 Uhr', label: 'Wann?', tone: 'time' }] },
          { label: 'Lieu', cells: [{ text: 'Im Jugendzentrum', label: 'Wo?', tone: 'preposition' }] },
        ],
        note: 'Was? demande ce qui est organisé. Für wen? sert à identifier à qui l’événement ou l’argent est destiné.',
      }],
    },
    exercise: {
      title: 'Le rendez-vous du vendredi',
      instruction: 'Lis l’invitation et complète les questions et les phrases.',
      context: [
        { label: 'Einladung', text: 'Das Mode-Team lädt euch am Freitag, 22. November, zu einer Secondhand-Modeschau ein. Die Türen öffnen um 17.30 Uhr. Die Show beginnt um 18 Uhr in der Aula.' },
        { label: 'Programm', text: 'Danach könnt ihr Jacken, Röcke und Schuhe kaufen oder mit anderen tauschen. Für die Show leihen wir uns einige Kleider von einer Theatergruppe.' },
        { label: 'Eintritt', text: '4 Franken pro Person. Mit dem Eintrittsgeld helfen wir Jugendlichen in Not.' },
      ],
      items: [
        { cue: 'Quel type de message le Mode-Team a-t-il affiché ?', sentence: 'Das Mode-Team schreibt eine ___.', gaps: [
          { answer: 'Einladung', variants: ['Einladung zur Modeschau'], hint: 'Le texte annonce un événement et commence par une formule qui invite.' },
        ] },
        { cue: 'Écris le mot qui introduit la question sur l’événement.', sentence: '___ findet statt? – Eine Modeschau.', gaps: [
          { answer: 'Was', hint: 'Ce mot interrogatif demande ce qui est organisé.' },
        ] },
        { cue: 'Écris le mot qui introduit la question sur le lieu.', sentence: '___ findet die Modeschau statt? – In der Aula.', gaps: [
          { answer: 'Wo', hint: 'Cherche le mot interrogatif auquel répond un groupe comme in der Aula.' },
        ] },
        { cue: 'Relis le début du défilé. Écris le jour de la semaine, puis l’heure en chiffres.', sentence: 'Die Show beginnt am ___ um ___ Uhr.', gaps: [
          { answer: 'Freitag', hint: 'Le jour de la semaine est indiqué avant la date.' },
          { answer: '18', hint: 'Repère beginnt. L’heure d’ouverture des portes est indiquée séparément.' },
        ] },
        { cue: 'À qui l’argent va-t-il servir ? Reprends le nom allemand de la catégorie aidée.', sentence: 'Das Eintrittsgeld ist für ___ in Not.', gaps: [
          { answer: 'Jugendliche', variants: ['junge Leute', 'junge Menschen'], hint: 'Repère à qui l’équipe vient en aide dans la rubrique Eintritt.' },
        ] },
        { cue: 'Complète avec le verbe qui annonce le prix d’entrée.', sentence: 'Der Eintritt ___ vier Franken pro Person.', gaps: [
          { answer: 'kostet', hint: 'Le sujet Der Eintritt est au singulier. Utilise le verbe « coûter ».' },
        ] },
        { cue: 'Après le défilé, tu veux payer une veste et la garder. Utilise le verbe d’achat du chapitre.', sentence: 'Nach der Show möchte ich eine Jacke ___.', gaps: [
          { answer: 'kaufen', hint: 'Le prix est payé par la personne qui repart avec la veste.' },
        ] },
        { cue: 'Le groupe reçoit des robes du théâtre pour la soirée et les rendra. Utilise leihen.', sentence: 'Das Team ___ sich Kleider von der Theatergruppe.', gaps: [
          { answer: 'leiht', hint: 'Avec Das Team, conjugue le verbe à la troisième personne du singulier.' },
        ] },
        { cue: 'Deux personnes proposent chacune un vêtement en échange de l’autre. Complète avec le verbe d’échange.', sentence: 'Sie möchten einen Pullover gegen eine Jacke ___.', gaps: [
          { answer: 'tauschen', variants: ['eintauschen', 'austauschen'], hint: 'Le mot gegen relie les deux objets qui changent de propriétaire.' },
        ] },
        { cue: 'Écris le groupe interrogatif qui demande à qui l’argent est destiné.', sentence: '___ ist das Geld? – Für Jugendliche in Not.', gaps: [
          { answer: 'Für wen', hint: 'Garde le petit mot de la réponse et ajoute le mot interrogatif de personne.' },
        ] },
        { cue: 'Une élève propose sa paire de chaussures contre de l’argent. Elle veut la vendre.', sentence: 'Ich brauche die Schuhe nicht mehr und möchte sie ___.', gaps: [
          { answer: 'verkaufen', hint: 'Pars de kaufen et ajoute le préfixe du verbe de vente.' },
        ] },
      ],
    },
  },
  {
    id: 'kleidung-leihen',
    menuLabel: 'Tenues',
    titleDe: 'Wer trägt was?',
    titleFr: 'Décrire et emprunter des vêtements',
    image: `${illustrations}/kleidung-leihen.webp`,
    kursbuch: 'ex. 3 p. 38 et ex. 4–6 p. 39',
    arbeitsbuch: 'ex. 3–4 p. 32, ex. 5–6 p. 33 et ex. 7 p. 34',
    objective: 'Tu nommes le vêtement et tu accordes l’adjectif selon le genre et le rôle du groupe.',
    rule: {
      title: 'Changer l’accord quand le vêtement change de rôle',
      explanation: 'Repère d’abord le genre du vêtement et son rôle. Le sujet prend le nominatif. Après suchen, tragen ou haben, le vêtement recherché, porté ou possédé est à l’accusatif. Entre les deux, la forme change au masculin.',
      table: {
        caption: 'Avec ein ou eine au singulier',
        columns: ['Genre', 'Nominatif · sujet', 'Accusatif · objet'],
        rows: [
          ['der', { text: 'ein blauer Hut', tone: 'nominative' }, { text: 'einen blauen Hut', tone: 'accusative' }],
          ['das', { text: 'ein buntes Kleid', tone: 'nominative' }, { text: 'ein buntes Kleid', tone: 'accusative' }],
          ['die', { text: 'eine kurze Jacke', tone: 'nominative' }, { text: 'eine kurze Jacke', tone: 'accusative' }],
        ],
      },
      examples: [{
        rows: [
          { label: 'Avec mein', cells: [{ text: 'Mein grauer Schal', tone: 'nominative' }, 'liegt dort.'] },
          { label: 'Avec kein', cells: ['Ich habe', { text: 'keinen grauen Schal.', tone: 'accusative' }] },
        ],
        note: 'Au singulier, les adjectifs gardent les mêmes terminaisons après mein et kein qu’après ein. Au pluriel sans article, l’adjectif prend ici -e, comme dans weisse Schuhe.',
      }],
      links: [
        { label: 'L’accord des adjectifs', href: '/theorie/grammaire/les-adjectifs/' },
        { label: 'Les cas en allemand', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
      ],
    },
    exercise: {
      title: 'Un vêtement à chaque place',
      instruction: 'Observe la planche et lis la consigne. Écris le groupe du vêtement ou le mot manquant.',
      supportImage: {
        src: `${illustrations}/planche-tenues.webp`,
        alt: 'En haut, de gauche à droite, un manteau long bleu foncé, un pull rouge foncé et une chemise bleu clair. En bas, un chemisier blanc, un pantalon vert et des bottines noires.',
        caption: 'Les six vêtements sont disposés en deux rangées de trois.',
        width: 820,
        height: 547,
      },
      items: [
        { cue: 'En haut à gauche, écris « un long manteau ». Ce vêtement est le sujet.', sentence: '___ hängt links im Schaufenster.', gaps: [
          { answer: 'Ein langer Mantel', variants: ['Ein langer dunkelblauer Mantel', 'Ein langer, dunkelblauer Mantel'],
            hint: 'Mantel est masculin. Pour un sujet après ein, l’adjectif se termine par -er.' },
        ] },
        { cue: 'Cette fois, un client cherche un long manteau. Écris le groupe après suchen.', sentence: 'Ich suche ___.', gaps: [
          { answer: 'einen langen Mantel', variants: ['einen langen dunkelblauen Mantel', 'einen langen, dunkelblauen Mantel'],
            hint: 'Le manteau est l’objet recherché. Au masculin, écris einen et ajoute -en à l’adjectif.' },
        ] },
        { cue: 'Mila porte le pull rouge foncé en haut au milieu. Écris le groupe avec l’article indéfini et dunkelrot.', sentence: 'Mila trägt ___.', gaps: [
          { answer: 'einen dunkelroten Pullover', variants: ['einen dunkelroten Pulli'],
            hint: 'Le vêtement porté est à l’accusatif. Der Pullover prend einen devant l’adjectif.' },
        ] },
        { cue: 'Tu demandes à emprunter une chemise comme celle en haut à droite. Écris « une chemise bleu clair ».', sentence: 'Kannst du mir ___ leihen?', gaps: [
          { answer: 'ein hellblaues Hemd', hint: 'Hemd est neutre. L’adjectif après ein prend -es.' },
        ] },
        { cue: 'Le chemisier en bas à gauche est le tien. Écris « mon chemisier blanc ».', sentence: '___ liegt auf dem Stuhl.', gaps: [
          { answer: 'Meine weisse Bluse', hint: 'Bluse est féminin. Utilise meine et garde la terminaison -e après weiss.' },
        ] },
        { cue: 'Ton frère cherche un pantalon vert comme en bas au milieu.', sentence: 'Mein Bruder sucht ___.', gaps: [
          { answer: 'eine grüne Hose', variants: ['eine grüne lange Hose', 'eine lange grüne Hose', 'eine lange, grüne Hose'],
            hint: 'Hose est féminin. Choisis l’article et la terminaison qui vont ensemble.' },
        ] },
        { cue: 'En bas à droite, décris les bottes. Écris le groupe au pluriel sans article.', sentence: 'Sie trägt ___.', gaps: [
          { answer: 'schwarze Stiefel', variants: ['schwarze Stiefeletten', 'schwarze Ankle Boots'],
            hint: 'Avec un pluriel sans article, ajoute -e à schwarz.' },
        ] },
        { cue: 'Tu demandes à un ami de te prêter une écharpe jaune.', sentence: 'Leihst du mir ___?', gaps: [
          { answer: 'einen gelben Schal', hint: 'Schal est masculin. C’est l’objet prêté, donc utilise einen et -en.' },
        ] },
        { cue: 'Ton ami n’a pas d’écharpe jaune. Complète sa réponse avec kein et le vêtement.', sentence: 'Tut mir leid. Ich habe ___.', gaps: [
          { answer: 'keinen gelben Schal', hint: 'Les terminaisons du groupe masculin après haben sont les mêmes qu’avec einen.' },
        ] },
        { cue: 'Tu proposes de prêter ta ceinture noire. Accorde schwarz après meinen.', sentence: 'Meinen ___ Gürtel leihe ich dir gern.', gaps: [
          { answer: 'schwarzen', hint: 'Meinen indique ici un objet masculin. L’adjectif prend -en.' },
        ] },
        { cue: 'Un T-shirt gris est assorti à la jupe. Accorde grau.', sentence: 'Ein ___ T-Shirt passt zum Rock.', gaps: [
          { answer: 'graues', hint: 'T-Shirt est neutre. Au nominatif, l’adjectif après ein se termine par -es.' },
        ] },
        { cue: 'Pour la soirée, la personne choisit une jupe longue. Donne le groupe complet en allemand.', sentence: 'Für die Party ziehe ich ___ an.', gaps: [
          { answer: 'einen langen Rock', hint: 'Rock est masculin en allemand. C’est le vêtement que la personne enfile.' },
        ] },
      ],
    },
  },
  {
    id: 'shoppingcenter',
    menuLabel: 'Magasins',
    titleDe: 'Wo finde ich das?',
    titleFr: 'Trouver un magasin ou un produit',
    image: `${illustrations}/shoppingcenter.webp`,
    kursbuch: 'ex. 7–8 p. 40',
    arbeitsbuch: 'ex. 8 p. 34–35',
    objective: 'Tu identifies le magasin qui convient et tu formules la question utile pour te repérer ou acheter.',
    rule: {
      title: 'Écouter le mot qui indique ce qu’on cherche',
      explanation: 'Le produit aide à reconnaître le magasin. Quand tu demandes un renseignement, choisis une question qui correspond à ton besoin. Une réponse avec un lieu, une taille ou un prix donne un bon indice.',
      examples: [{
        rows: [
          { label: 'Un rayon', cells: ['Wo finde ich die Akkus?', { text: 'Im Regal neben der Kasse.', label: 'Lieu' }] },
          { label: 'Un prix', cells: ['Wie viel kostet der Rucksack?', { text: 'Er kostet 38 Franken.', label: 'Prix' }] },
        ],
      }],
      links: [{ label: 'Poser une question', href: '/theorie/syntaxe/les-questions/' }],
    },
    exercise: {
      title: 'Trois étages, plusieurs envies',
      instruction: 'Lis les enseignes et complète les renseignements donnés dans le centre.',
      context: [
        { label: 'Erdgeschoss', text: 'Schuhgeschäft neben der Boutique · Imbiss gegenüber vom Eingang' },
        { label: '1. Stock', text: 'Sportgeschäft mit Rucksäcken und Fussballschuhen · Buchhandlung mit Thrillern und Comics' },
        { label: '2. Stock', text: 'Media-Shop mit Kopfhörern und Akkus · Reisebüro für Zugreisen' },
      ],
      items: [
        { cue: 'Où trouver des bottes au rez-de-chaussée ? Reprends l’enseigne.', sentence: 'Stiefel findest du im ___.', gaps: [
          { answer: 'Schuhgeschäft', variants: ['Schuhladen'], hint: 'Choisis dans la première ligne le magasin consacré aux chaussures.' },
        ] },
        { cue: 'Où se trouve la boutique par rapport au magasin de chaussures ? Complète l’article.', sentence: 'Die Boutique ist neben ___ Schuhgeschäft.', gaps: [
          { answer: 'dem', hint: 'Schuhgeschäft est neutre. Ici, neben indique où se trouve la boutique.' },
        ] },
        { cue: 'Où trouver des chaussures de football et des sacs de sport ?', sentence: 'Im ___ gibt es Fussballschuhe und Rucksäcke.', gaps: [
          { answer: 'Sportgeschäft', variants: ['Sportladen'], hint: 'Regarde les deux enseignes du premier étage. L’une vend des articles de sport.' },
        ] },
        { cue: 'Noah veut acheter un roman policier. Quel magasin choisit-il ?', sentence: 'In der ___ findet Noah einen Thriller.', gaps: [
          { answer: 'Buchhandlung', hint: 'Un Thriller est un livre. Cherche le nom féminin de la librairie.' },
        ] },
        { cue: 'Quelle enseigne permet de prendre rapidement à manger face à l’entrée ?', sentence: 'Der ___ ist gegenüber vom Eingang.', gaps: [
          { answer: 'Imbiss', variants: ['Imbissstand'], hint: 'Au rez-de-chaussée, c’est le lieu qui sert des snacks.' },
        ] },
        { cue: 'Tu cherches un casque. Complète la question avec le mot interrogatif, finden et ich.', sentence: 'Entschuldigung, ___ Kopfhörer?', gaps: [
          { answer: 'wo finde ich', hint: 'Commence par Wo, puis place le verbe conjugué avant ich.' },
        ] },
        { cue: 'Où peut-on se renseigner sur les voyages en train ?', sentence: 'Im ___ bekommt man Informationen für eine Zugreise.', gaps: [
          { answer: 'Reisebüro', hint: 'Cette agence est mentionnée au même étage que le Media-Shop.' },
        ] },
        { cue: 'À quel étage est le Media-Shop ? Écris le groupe qui indique l’étage.', sentence: 'Der Media-Shop ist ___.', gaps: [
          { answer: 'im zweiten Stock', variants: ['im 2. Stock', 'in der zweiten Etage', 'in der 2. Etage', 'im zweiten Obergeschoss'],
            hint: 'Lis le numéro de l’étage dans la fiche et utilise im avec Stock.' },
        ] },
        { cue: 'Demande combien coûtent les chaussures. Conjugue kosten.', sentence: 'Was ___ die Schuhe?', gaps: [
          { answer: 'kosten', hint: 'Schuhe est au pluriel. Adapte le verbe au sujet.' },
        ] },
        { cue: 'Demande si ce modèle existe aussi en gris.', sentence: 'Haben Sie dieses Modell auch ___?', gaps: [
          { answer: 'in Grau', variants: ['in der Farbe Grau'], hint: 'Pour une variante de couleur, utilise in avant le nom de la couleur.' },
        ] },
      ],
    },
  },
  {
    id: 'jeansladen',
    menuLabel: 'Essayage',
    titleDe: 'Passt mir das?',
    titleFr: 'Essayer, choisir et payer un vêtement',
    image: `${illustrations}/jeansladen.webp`,
    kursbuch: 'ex. 9–10 p. 41',
    arbeitsbuch: 'ex. 9 p. 35',
    objective: 'Tu suis un échange en magasin, de la taille demandée jusqu’au choix et au paiement.',
    rule: {
      title: 'Construire l’échange à partir de ce qui manque',
      explanation: 'Demande d’abord la taille et où essayer. Emploie passen pour parler de la coupe ou de la taille, et stehen pour dire qu’un vêtement va bien à quelqu’un côté style. Pour annoncer ton choix avec nehme, tu peux reprendre le vêtement par den, die ou das.',
      examples: [
        { label: 'Essayer et commenter', rows: [
          { label: 'Demander à essayer', cells: ['Wo kann ich das Kleid anprobieren?'] },
          { label: 'Taille', cells: ['Das Kleid ist zu weit.', { text: 'Es passt mir nicht.', label: 'passen' }] },
          { label: 'Allure', cells: [{ text: 'Der Mantel steht dir gut.', label: 'stehen' }] },
        ] },
        { label: 'Choisir et payer', rows: [
          { label: 'Choisir', cells: [{ text: 'Den Mantel', tone: 'accusative', label: 'Vêtement choisi' },
            { text: 'nehme', tone: 'verb', label: 'Verbe' }, 'ich.'] },
          { label: 'Le reprendre', cells: [{ text: 'Den', tone: 'accusative', label: 'Le manteau' }, { text: 'nehme', tone: 'verb' }, 'ich.'] },
          { label: 'Payer', cells: ['Wo kann ich bezahlen?'] },
        ], note: 'Le mot de reprise garde le genre et le cas du vêtement. Le manteau est masculin et objet de nehme, d’où la forme den.' },
      ],
      links: [
        { label: 'Les cas en allemand', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
        { label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Samira compare deux modèles',
      instruction: 'Consulte les notes et complète l’échange.',
      context: [
        { label: 'Samira', text: 'sucht eine dunkle Jeans in Grösse M' },
        { label: 'Blaue Jeans', text: 'dunkelblau · Grösse M · 64 Franken · zu eng' },
        { label: 'Schwarze Hose', text: 'Grösse M · 49 Franken · passt gut · Samira mag die Farbe' },
        { label: 'Im Laden', text: 'Kabinen neben der Treppe · Kasse hinten links' },
      ],
      items: [
        { cue: 'La vendeuse tutoie Samira et lui propose de l’aider.', sentence: 'Hallo, kann ich ___ helfen?', gaps: [
          { answer: 'dir', hint: 'Pour proposer de l’aide à la personne que tu tutoies, utilise la forme au datif de du.' },
        ] },
        { cue: 'Samira cherche un jean bleu foncé. Accorde l’adjectif de couleur.', sentence: 'Ich suche eine ___ Jeans.', gaps: [
          { answer: 'dunkelblaue', hint: 'Associe dunkel et blau. Jeans est féminin au singulier.' },
        ] },
        { cue: 'La vendeuse demande la taille.', sentence: 'Welche ___ hast du?', gaps: [
          { answer: 'Grösse', hint: 'La réponse est une indication comme S, M ou L.' },
        ] },
        { cue: 'Samira demande où elle peut essayer le jean. Utilise le verbe d’essayage.', sentence: 'Wo kann ich die Jeans ___?', gaps: [
          { answer: 'anprobieren', hint: 'Le verbe du chapitre contient probieren. À l’infinitif, sa particule reste attachée.' },
        ] },
        { cue: 'La vendeuse indique ce qui se trouve à côté des cabines. Écris l’article et le nom.', sentence: 'Die Kabinen sind neben ___.', gaps: [
          { answer: 'der Treppe', hint: 'Treppe est féminin. Après neben, le groupe indique un emplacement.' },
        ] },
        { cue: 'Le jean ne lui va pas côté taille. Utilise passen, puis l’adjectif « étroit ».', sentence: 'Die Jeans ___ mir nicht. Sie ist zu ___.', gaps: [
          { answer: 'passt', hint: 'Le sujet Die Jeans est au singulier.' },
          { answer: 'eng', hint: 'L’autre forme, weit, signifie « large ».' },
        ] },
        { cue: 'Samira trouve que le pantalon noir lui va bien côté style. Utilise stehen.', sentence: 'Die schwarze Hose ___ mir gut.', gaps: [
          { answer: 'steht', hint: 'Accorde stehen avec le sujet Die schwarze Hose.' },
        ] },
        { cue: 'Samira demande le prix du pantalon noir. Écris le début interrogatif.', sentence: '___ kostet die schwarze Hose?', gaps: [
          { answer: 'Was', variants: ['Wie viel'], hint: 'Cherche une manière de demander combien coûte un article.' },
        ] },
        { cue: 'Donne le prix du modèle que Samira a retenu.', sentence: 'Sie kostet ___ Franken.', gaps: [
          { answer: '49', variants: ['neunundvierzig'], hint: 'Reprends la ligne Schwarze Hose.' },
        ] },
        { cue: 'Samira prend le pantalon noir. Reprends die Hose en un seul mot au début de la phrase.', sentence: '___ nehme ich!', gaps: [
          { answer: 'Die', variants: ['Diese'], hint: 'Le mot de reprise est féminin et vient avant le verbe.' },
        ] },
        { cue: 'Demande où régler l’achat.', sentence: 'Wo kann ich ___?', gaps: [
          { answer: 'bezahlen', variants: ['zahlen'], hint: 'Il s’agit du verbe « payer », à l’infinitif.' },
        ] },
        { cue: 'La vendeuse indique le côté et la position de la caisse.', sentence: 'Die Kasse ist ___.', gaps: [
          { answer: 'hinten links', variants: ['links hinten'], hint: 'Dans la dernière ligne, associe « au fond » et « à gauche ».' },
        ] },
      ],
    },
  },
  {
    id: 'lieblingsklamotten',
    menuLabel: 'Goûts',
    titleDe: 'Meine Lieblingsklamotten',
    titleFr: 'Décrire ses goûts avec le pluriel',
    image: `${illustrations}/lieblingsklamotten.webp`,
    kursbuch: 'ex. 11–12 p. 42',
    arbeitsbuch: 'ex. 10–11 p. 36',
    objective: 'Tu décris des vêtements au pluriel et tu adaptes l’adjectif selon le déterminant qui le précède.',
    rule: {
      title: 'Comparer -e et -en au pluriel',
      explanation: 'Dans les sujets et les objets de cet exercice, un adjectif au pluriel prend -e sans article. Après meine ou keine, il prend -en. Avec gefallen, ce sont les vêtements qui plaisent, et le verbe se met au pluriel quand il y en a plusieurs.',
      examples: [
        { label: 'Sans article', rows: [
          { label: 'Sujet', cells: [{ text: 'Bunte Schals', tone: 'nominative' }, { text: 'gefallen', tone: 'verb' }, 'mir.'] },
          { label: 'Objet', cells: ['Ich trage', { text: 'bunte Schals.', tone: 'accusative' }] },
        ] },
        { label: 'Après meine ou keine', rows: [
          { label: 'Mes vêtements', cells: [{ text: 'Meine bunten Schals', tone: 'nominative' }, 'sind bequem.'] },
          { label: 'Négation', cells: ['Ich trage', { text: 'keine bunten Schals.', tone: 'accusative' }] },
        ] },
      ],
      links: [{ label: 'L’accord des adjectifs', href: '/theorie/grammaire/les-adjectifs/' }],
    },
    exercise: {
      title: 'Trois styles dans le carnet de mode',
      instruction: 'Lis les profils. Complète les phrases avec le groupe de vêtements au pluriel.',
      context: [
        { label: 'Alma', text: 'trägt am liebsten weite Hosen und helle T-Shirts · mag keine hohen Schuhe' },
        { label: 'Yunus', text: 'trägt gern dunkle Jeans und bequeme Schuhe · seine alten Stiefel sind kaputt' },
        { label: 'Soraya', text: 'findet bunte Ketten toll · trägt im Winter schwarze Mützen' },
      ],
      items: [
        { cue: 'Écris quels pantalons Alma aime porter. Utilise un groupe sans article.', sentence: 'Alma trägt gern ___.', gaps: [
          { answer: 'weite Hosen', hint: 'Dans la fiche d’Alma, weite signifie « larges ». Garde -e au pluriel sans article.' },
        ] },
        { cue: 'Précise quels T-shirts plaisent davantage à Alma.', sentence: '___ gefallen Alma besser.', gaps: [
          { answer: 'Helle T-Shirts', hint: 'Ce sont les vêtements qui plaisent. Écris le groupe sujet sans article.' },
        ] },
        { cue: 'Alma dit qu’elle ne porte pas de chaussures hautes. Utilise keine.', sentence: 'Ich trage ___.', gaps: [
          { answer: 'keine hohen Schuhe', hint: 'Après keine au pluriel, hoch devient hohen.' },
        ] },
        { cue: 'Yunus parle de ses bottes à la première personne. Écris « mes vieilles bottes ».', sentence: '___ sind kaputt.', gaps: [
          { answer: 'Meine alten Stiefel', hint: 'Commence par meine, puis ajoute -en à alt.' },
        ] },
        { cue: 'Yunus dit que ses jeans foncés lui plaisent. Reprends « mes jeans foncés ».', sentence: '___ gefallen mir.', gaps: [
          { answer: 'Meine dunklen Jeans', hint: 'Le groupe est au pluriel. Avec meine, dunkel devient dunklen.' },
        ] },
        { cue: 'Quel genre de chaussures Yunus enfile-t-il volontiers ?', sentence: 'Yunus zieht gern ___ an.', gaps: [
          { answer: 'bequeme Schuhe', hint: 'Regarde le deuxième vêtement de son profil. Sans article, ajoute -e à bequem.' },
        ] },
        { cue: 'Quels colliers Soraya trouve-t-elle super ? Écris le groupe sans article.', sentence: '___ findet Soraya toll.', gaps: [
          { answer: 'Bunte Ketten', hint: 'Le collier se dit Kette. Mets le nom et l’adjectif au pluriel.' },
        ] },
        { cue: 'En hiver, quels bonnets Soraya porte-t-elle ?', sentence: 'Im Winter trägt Soraya gern ___.', gaps: [
          { answer: 'schwarze Mützen', hint: 'Lis la couleur dans la fiche. L’adjectif sans article se termine par -e.' },
        ] },
        { cue: 'Une autre élève dit qu’elle n’achète pas de pantalons étroits. Utilise keine.', sentence: 'Ich kaufe ___.', gaps: [
          { answer: 'keine engen Hosen', hint: 'Eng veut dire « étroit ». Après keine, écris la terminaison du pluriel -en.' },
        ] },
        { cue: 'Tu parles des chaussettes que tu viens d’acheter. Écris « mes nouvelles chaussettes ».', sentence: '___ liegen im Schrank.', gaps: [
          { answer: 'Meine neuen Socken', hint: 'Avec meine au pluriel, neu prend -en devant Socken.' },
        ] },
      ],
    },
  },
  {
    id: 'kleiderordnung',
    menuLabel: 'Avis',
    titleDe: 'Erlaubt ist, was gefällt?',
    titleFr: 'Comprendre et rapporter une opinion',
    image: `${illustrations}/kleiderordnung.webp`,
    kursbuch: 'ex. 13–15 p. 43',
    arbeitsbuch: 'ex. 12 p. 37',
    objective: 'Tu attribues une opinion à la bonne personne et tu la rapportes dans une phrase avec dass.',
    rule: {
      title: 'Rapporter des propos avec dass',
      explanation: 'Après sagt, findet, denkt ou erzählt, introduis ce qui est dit ou pensé avec une virgule et dass. Le verbe conjugué se place à la fin du groupe, comme après weil et wenn. Adapte le pronom si tu passes de « je » à « il » ou « elle ».',
      examples: [
        { label: 'Un verbe conjugué', rows: [
          { label: 'Propos directs', cells: ['Nila sagt', '„Ich mag die Jacke.“'] },
          { label: 'Propos rapportés', cells: ['Nila sagt, dass', { text: 'sie', tone: 'nominative' }, 'die Jacke',
            { text: 'mag.', label: 'Verbe conjugué', tone: 'verb' }] },
        ] },
        { label: 'Deux formes verbales', rows: [
          { label: 'Avec un modal', cells: ['Noor sagt, dass sie die Jacke',
            { text: 'kaufen möchte.', label: 'Infinitif + modal conjugué', tone: 'verb' }] },
          { label: 'Au passé composé', cells: ['Noor erzählt, dass sie die Jacke',
            { text: 'gekauft hat.', label: 'Participe + auxiliaire conjugué', tone: 'verb' }] },
        ] },
      ],
      links: [
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
        { label: 'La cause avec weil', href: '/theorie/syntaxe/weil/' },
        { label: 'Les phrases avec wenn', href: '/theorie/syntaxe/wenn/' },
      ],
    },
    exercise: {
      title: 'Les avis du forum de la classe',
      instruction: 'Lis les messages. Identifie qui parle puis complète les propos rapportés.',
      context: [
        { label: 'Regel', text: 'Im Klassenzimmer bleiben Mützen in der Tasche. Beim Sport trägt man Sportschuhe.' },
        { label: 'Dara', text: 'Ich finde die Regeln sinnvoll. Beim Sport sind feste Schuhe wichtig.' },
        { label: 'Noé', text: 'Ich mag keine Uniformen, weil ich meine Kleidung gern selbst wähle.' },
        { label: 'Mina', text: 'Mode ist für mich nicht so wichtig. Wenn es heiss ist, trage ich gern kurze Hosen.' },
        { label: 'Eren', text: 'Meine Klasse hat gestern über die Regeln diskutiert. Ich möchte meine Meinung sagen.' },
      ],
      items: [
        { cue: 'Qui dit que le règlement a du sens ?', sentence: '___ findet die Regeln sinnvoll.', gaps: [
          { answer: 'Dara', hint: 'Cherche le message qui contient le mot sinnvoll.' },
        ] },
        { cue: 'Quelle élève préfère porter des shorts quand il fait chaud ?', sentence: '___ trägt bei Hitze gern kurze Hosen.', gaps: [
          { answer: 'Mina', hint: 'Cherche la phrase qui commence par Wenn es heiss ist.' },
        ] },
        { cue: 'Rapporte l’opinion de Dara sur les chaussures de sport. Écris le mot de liaison et le verbe.', sentence: 'Dara findet, ___ feste Schuhe beim Sport wichtig ___.', gaps: [
          { answer: 'dass', hint: 'Tu introduces le contenu de l’opinion après findet.' },
          { answer: 'sind', hint: 'feste Schuhe est au pluriel. Place sein conjugué à la fin.' },
        ] },
        { cue: 'La mode a peu d’importance pour Mina. Transforme pour parler d’elle.', sentence: 'Mina erklärt, dass Mode für ___ nicht so wichtig ___.', gaps: [
          { answer: 'sie', hint: 'Remplace mich par le pronom qui désigne Mina.' },
          { answer: 'ist', hint: 'Mode est le sujet au singulier.' },
        ] },
        { cue: 'Rapporte ce que Noé dit des uniformes. Remplace ich et conjugue mögen.', sentence: 'Noé sagt, dass ___ keine Uniformen ___.', gaps: [
          { answer: 'er', hint: 'Tu parles de Noé à la troisième personne.' },
          { answer: 'mag', hint: 'La forme de mögen pour er est mag. Vérifie sa place dans la phrase.' },
        ] },
        { cue: 'Reprends la raison de Noé. Écris le sujet et « ses vêtements », puis le verbe wählen.', sentence: 'Noé mag keine Uniformen, weil ___ gern selbst ___.', gaps: [
          { answer: 'er seine Kleidung', variants: ['er seine Kleider', 'er seine Klamotten'],
            hint: 'Passe de ich meine à la troisième personne du singulier.' },
          { answer: 'wählt', hint: 'Comme après dass, le verbe conjugué se place à la fin.' },
        ] },
        { cue: 'Mina porte des shorts quand il fait chaud. Écris le mot qui indique la condition et le verbe.', sentence: 'Mina trägt kurze Hosen, ___ es heiss ___.', gaps: [
          { answer: 'wenn', hint: 'Ce mot signifie « quand » dans cette condition.' },
          { answer: 'ist', hint: 'Le sujet es est au singulier.' },
        ] },
        { cue: 'Eren rapporte la discussion d’hier. Écris le participe et l’auxiliaire de diskutieren au passé composé.', sentence: 'Eren erzählt, dass seine Klasse gestern über die Regeln ___.', gaps: [
          { answer: 'diskutiert hat', hint: 'L’auxiliaire conjugué vient après le participe dans ce groupe avec dass.' },
        ] },
        { cue: 'Eren dit qu’il aimerait donner son avis. Place sagen et möchten dans le bon ordre.', sentence: 'Eren schreibt, dass er seine Meinung ___.', gaps: [
          { answer: 'sagen möchte', hint: 'Dans ce groupe, écris l’infinitif avant le modal conjugué.' },
        ] },
        { cue: 'La règle impose le port de chaussures de sport. Place tragen et müssen.', sentence: 'Die Schule schreibt, dass man beim Sport Sportschuhe ___.', gaps: [
          { answer: 'tragen muss', hint: 'Le verbe conjugué avec man vient après l’infinitif dans la partie qui commence par dass.' },
        ] },
      ],
    },
  },
  {
    id: 'kleiderreise',
    menuLabel: 'Textile',
    titleDe: 'Eine lange Reise',
    titleFr: 'Suivre le parcours d’un vêtement',
    image: `${illustrations}/kleiderreise.webp`,
    kursbuch: 'ex. 16–17 p. 44',
    arbeitsbuch: 'ex. 12 p. 37 · en lien avec la production des vêtements',
    objective: 'Tu retrouves la matière, les lieux et les étapes de production d’un vêtement, puis une manière de le réutiliser.',
    rule: {
      title: 'Associer chaque étape à un lieu et à une action',
      explanation: 'Fais une ligne par étape avec la matière, le lieu et ce qui s’y passe. Regarde aussi le nom qui suit aus. Un nom de matière indique de quoi l’objet est fait. Un nom de lieu indique d’où il vient.',
      examples: [{
        rows: [
          { label: 'La matière', cells: ['Die Bluse ist', { text: 'aus Baumwolle.', label: 'Matériau', tone: 'preposition' }] },
          { label: 'La provenance', cells: ['Die Baumwolle kommt', { text: 'aus einem anderen Land.', label: 'Lieu', tone: 'preposition' }] },
          { label: 'Réutiliser', cells: ['Die Bluse passt mir nicht mehr. Ich kann sie', { text: 'tauschen.', label: 'Échanger' }] },
        ],
      }],
    },
    exercise: {
      title: 'Le trajet d’un T-shirt',
      instruction: 'Suis la fiche fictive et complète les étapes, de la matière à la réutilisation.',
      context: [
        { label: 'Baumwolle', text: 'Die Baumwolle für dieses T-Shirt kommt aus der Türkei. Beim Anbau braucht man Wasser.' },
        { label: 'Stoff', text: 'Eine Fabrik in Portugal macht daraus den Stoff und färbt ihn blau.' },
        { label: 'T-Shirt', text: 'Eine Werkstatt in Frankreich näht aus dem Stoff das T-Shirt. Danach kommt es in ein Geschäft in der Schweiz.' },
        { label: 'Danach', text: 'Das T-Shirt passt Mia nicht mehr. Sie möchte es mit jemandem tauschen. Ihr Bruder repariert lieber ein Loch in seiner Jacke.' },
      ],
      items: [
        { cue: 'De quelle matière est fait le T-shirt ?', sentence: 'Das T-Shirt ist aus ___.', gaps: [
          { answer: 'Baumwolle', hint: 'Cherche la matière première au début de la fiche.' },
        ] },
        { cue: 'De quel pays vient le coton ? Écris le groupe de provenance complet.', sentence: 'Die Baumwolle kommt ___.', gaps: [
          { answer: 'aus der Türkei', hint: 'Après aus, l’article de die Türkei devient der.' },
        ] },
        { cue: 'Qu’utilise-t-on pour cultiver le coton dans cet exemple ?', sentence: 'Beim Anbau braucht man ___.', gaps: [
          { answer: 'Wasser', hint: 'La première ligne indique ce dont la culture du coton a besoin.' },
        ] },
        { cue: 'Dans quel pays fabrique-t-on le tissu ?', sentence: 'In ___ entsteht der Stoff.', gaps: [
          { answer: 'Portugal', hint: 'La fabrication du tissu est la deuxième étape.' },
        ] },
        { cue: 'L’usine teint le tissu en bleu. Reprends le verbe de la fiche.', sentence: 'Die Fabrik ___ den Stoff blau.', gaps: [
          { answer: 'färbt', hint: 'Cherche le verbe lié à Farbe dans la deuxième ligne.' },
        ] },
        { cue: 'Dans quel pays l’atelier coud-il le T-shirt ?', sentence: 'Die Werkstatt in ___ näht das T-Shirt.', gaps: [
          { answer: 'Frankreich', hint: 'Cherche le lieu associé au mot Werkstatt.' },
        ] },
        { cue: 'Dans quel pays le vêtement arrive-t-il en magasin ? Ajoute l’article qui suit in.', sentence: 'Zum Schluss kommt das T-Shirt in ein Geschäft in ___.', gaps: [
          { answer: 'der Schweiz', hint: 'Le magasin se trouve dans le pays indiqué à la fin de l’étape T-Shirt.' },
        ] },
        { cue: 'Pourquoi le vêtement fait-il un long trajet ? Complète avec le pluriel de Land.', sentence: 'Die Arbeitsschritte finden in verschiedenen ___ statt.', gaps: [
          { answer: 'Ländern', hint: 'Les étapes se déroulent dans plusieurs pays. Dans ce groupe, Länder prend aussi -n.' },
        ] },
        { cue: 'Le T-shirt ne va plus à Mia. Que veut-elle faire avec une autre personne ?', sentence: 'Mia möchte das T-Shirt mit jemandem ___.', gaps: [
          { answer: 'tauschen', hint: 'L’action permet à deux personnes d’échanger quelque chose.' },
        ] },
        { cue: 'Son frère répare la veste et veut la garder. Complète avec le verbe « jeter ».', sentence: 'Er möchte seine Jacke nicht ___.', gaps: [
          { answer: 'wegwerfen', variants: ['wegschmeissen'], hint: 'Écris ensemble la particule weg et le verbe werfen.' },
        ] },
      ],
    },
  },
  {
    id: 'modeschauprojekt',
    menuLabel: 'Défilé',
    titleDe: 'Hinter den Kulissen',
    titleFr: 'Suivre et raconter les étapes d’un défilé',
    image: `${illustrations}/modeschauprojekt.webp`,
    kursbuch: 'ex. 18–19 p. 45',
    arbeitsbuch: 'ex. 1 et 4 p. 38 (bilan)',
    objective: 'Tu réutilises les formules d’annonce, de description et de bilan pour compléter un défilé.',
    rule: {
      title: 'Adapter la phrase au moment du défilé',
      explanation: 'Avant le défilé, l’annonce donne le lieu et l’heure. Pendant le défilé, une phrase présente la personne puis décrit les vêtements. Après, le bilan raconte ce qui s’est passé et combien de personnes sont venues.',
      examples: [{
        rows: [
          { label: 'Avant', cells: ['Die Modeschau findet', { text: 'am Samstag um 15 Uhr', tone: 'time' }, 'im Jugendzentrum statt.'] },
          { label: 'Pendant', cells: ['Jetzt kommt Lina. Sie trägt', { text: 'eine kurze Jacke.', tone: 'accusative' }] },
          { label: 'Après', cells: ['Nach der Show', { text: 'haben', tone: 'verb' }, 'wir Fotos', { text: 'gemacht.', tone: 'verb' }] },
        ],
        note: 'Garde la tournure du modèle et change les détails d’après ton programme.',
      }],
    },
    exercise: {
      title: 'De l’annonce au bilan',
      instruction: 'Lis le programme et complète les annonces et le compte rendu.',
      context: [
        { label: 'Planung', text: 'Freitag, 22. November · Aula · 18 Uhr · Eintritt 4 Franken' },
        { label: 'Aufgaben', text: 'Nora und Juri moderieren · Mina sucht die Musik aus · Ali kümmert sich um Licht und Stühle' },
        { label: 'Laufsteg', text: 'Enis trägt einen grauen Mantel, ein weisses Hemd und schwarze Stiefel.' },
        { label: 'Rückblick', text: 'rund 60 Besucherinnen und Besucher · nach der Show haben viele Leute Kleidung getauscht' },
      ],
      items: [
        { cue: 'Complète l’annonce avec le jour et le lieu.', sentence: 'Die Modeschau findet am ___ in der ___ statt.', gaps: [
          { answer: 'Freitag', hint: 'La première ligne indique le jour de la représentation.' },
          { answer: 'Aula', hint: 'L’article est déjà écrit. Reprends le nom de la salle.' },
        ] },
        { cue: 'Nomme les deux personnes qui présentent le défilé.', sentence: '___ moderieren die Show.', gaps: [
          { answer: 'Nora und Juri', variants: ['Juri und Nora'], hint: 'Dans les tâches, repère à qui se rapporte moderieren.' },
        ] },
        { cue: 'Que doit choisir Mina pour accompagner le défilé ?', sentence: 'Mina sucht die ___ aus.', gaps: [
          { answer: 'Musik', hint: 'Aussuchen signifie « choisir ». Repère ce que Mina choisit.' },
        ] },
        { cue: 'En plus de la lumière, de quoi Ali s’occupe-t-il ? Reprends le nom de la fiche.', sentence: 'Ali kümmert sich um das Licht und die ___.', gaps: [
          { answer: 'Stühle', hint: 'L’autre tâche d’Ali correspond au mobilier pour s’asseoir.' },
        ] },
        { cue: 'Le présentateur annonce Enis. Écris le groupe « un manteau gris ».', sentence: 'Jetzt kommt Enis. Er trägt ___.', gaps: [
          { answer: 'einen grauen Mantel', hint: 'Le manteau est masculin et objet de trägt. Vérifie l’article et la terminaison de grau.' },
        ] },
        { cue: 'Le présentateur décrit aussi la chemise blanche. Utilise l’article indéfini.', sentence: 'Er hat ___ an.', gaps: [
          { answer: 'ein weisses Hemd', hint: 'Hemd est neutre. Après ein, l’adjectif prend -es.' },
        ] },
        { cue: 'Quelles bottes complètent la tenue ? Écris le groupe sans article.', sentence: 'Dazu trägt er ___.', gaps: [
          { answer: 'schwarze Stiefel', hint: 'Après la couleur, ajoute le nom au pluriel. Sans article, l’adjectif prend -e.' },
        ] },
        { cue: 'Le présentateur dit que le manteau va bien à Enis côté style. Utilise stehen et le pronom qui reprend la personne.', sentence: 'Der Mantel ___ ___ gut.', gaps: [
          { answer: 'steht', hint: 'Mantel est le sujet au singulier.' },
          { answer: 'ihm', hint: 'Tu parles du style pour Enis à la troisième personne. Utilise le datif de er.' },
        ] },
        { cue: 'Le journal de l’école indique la taille du public. Donne le chiffre du bilan.', sentence: 'Es waren rund ___ Leute da.', gaps: [
          { answer: '60', variants: ['sechzig'], hint: 'Trouve le nombre dans la ligne Rückblick.' },
        ] },
        { cue: 'Après le défilé, beaucoup de personnes ont échangé des vêtements. Complète le passé composé de tauschen.', sentence: 'Nach der Show haben viele Leute Kleidung ___.', gaps: [
          { answer: 'getauscht', hint: 'Haben est déjà écrit. Place le participe passé à la fin.' },
        ] },
      ],
    },
  },
];
