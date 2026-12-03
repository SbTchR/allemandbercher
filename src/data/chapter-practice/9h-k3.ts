import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/9h-k3';

export const chapterThreePractice: ChapterPart[] = [
  {
    id: 'familienfotos',
    menuLabel: 'Famille',
    titleDe: 'Familienfotos',
    titleFr: 'Les liens de famille',
    image: `${illustrations}/familienfotos.webp`,
    kursbuch: 'ex. 1 p. 23 et ex. 2–3 p. 24',
    arbeitsbuch: 'ex. 1 p. 23 et ex. 2–3 p. 24',
    objective: 'Tu lis un arbre généalogique et tu dis quel lien unit deux personnes.',
    rule: {
      title: 'Trouver la bonne personne dans l’arbre',
      explanation: 'Pars de la personne après von et remonte ou descends dans l’arbre. Le même personnage peut être à la fois père, frère ou oncle, selon la personne dont on parle.',
      examples: [
        { label: 'Lire un lien', rows: [
          { label: 'On part de Sara', cells: ['Mehdi ist der Vater', { text: 'von Sara.', label: 'Personne de départ' }] },
          { label: 'On part de Mehdi', cells: ['Sara ist die Tochter', { text: 'von Mehdi.', label: 'Personne de départ' }] },
        ] },
        { label: 'Regrouper les mots', rows: [
          { label: 'Parents', cells: ['der Vater + die Mutter', { text: 'die Eltern', label: 'Le groupe' }] },
          { label: 'Frères et sœurs', cells: ['der Bruder + die Schwester', { text: 'die Geschwister', label: 'Le groupe' }] },
        ], note: 'Dans Grossvater et Grossmutter, gross- aide à reconnaître la génération des grands-parents.' },
      ],
    },
    exercise: {
      title: 'Qui est qui dans la famille de Lina ?',
      instruction: 'Lis les liens de parenté et complète en allemand.',
      supportImage: {
        src: `${illustrations}/stammbaum.webp`,
        alt: 'Trois rangées de portraits, de gauche à droite. En haut Ruth et Emil, au milieu Mara, David, Jonas et Nora, en bas Leo, Lina et Mia.',
        caption: 'Les portraits suivent l’ordre des prénoms dans chaque rangée.',
        width: 780,
        height: 520,
      },
      context: [
        { label: 'Oben', text: 'Ruth und Emil. Ihre Kinder sind Mara und Jonas.' },
        { label: 'Mitte', text: 'Mara und David sind die Eltern von Leo und Lina. Jonas und Nora sind die Eltern von Mia.' },
        { label: 'Unten', text: 'Leo, Lina und Mia.' },
      ],
      items: [
        { cue: 'Quel lien unit Ruth à Leo ? Pars de Leo et remonte deux générations.', sentence: 'Ruth ist Leos ___.', gaps: [
          { answer: 'Grossmutter', variants: ['Oma'], hint: 'Ruth est la mère de Mara. Mara est la mère de Leo.' },
        ] },
        { cue: 'Quel lien unit Emil à Mia ?', sentence: 'Emil ist der ___ von Mia.', gaps: [
          { answer: 'Grossvater', variants: ['Opa'], hint: 'Emil est le père de Jonas, le père de Mia.' },
        ] },
        { cue: 'Quel lien unit Mara à Mia ?', sentence: 'Mara ist die ___ von Mia.', gaps: [
          { answer: 'Tante', hint: 'Mara et Jonas sont frère et sœur. Quel est le lien entre la sœur du père et son enfant ?' },
        ] },
        { cue: 'Quel lien unit Jonas à Lina ?', sentence: 'Jonas ist der ___ von Lina.', gaps: [
          { answer: 'Onkel', hint: 'Remonte jusqu’à la mère de Lina. Jonas est le frère de Mara.' },
        ] },
        { cue: 'Leo et Lina ont les mêmes parents. Écris le nom collectif pour « frères et sœurs ».', sentence: 'Leo und Lina sind ___.', gaps: [
          { answer: 'Geschwister', hint: 'C’est le mot qui regroupe Bruder et Schwester.' },
        ] },
        { cue: 'Quel lien unit Lina à Mia ? Leurs parents sont frère et sœur.', sentence: 'Lina ist Mias ___.', gaps: [
          { answer: 'Cousine', variants: ['Kusine'], hint: 'Lina et Mia partagent des grands-parents, mais elles n’ont pas les mêmes parents.' },
        ] },
        { cue: 'Et quel lien unit Leo à Mia ?', sentence: 'Leo ist der ___ von Mia.', gaps: [
          { answer: 'Cousin', variants: ['Vetter'], hint: 'Pars de Mia. Leo est le fils de la sœur de son père.' },
        ] },
        { cue: 'Jonas a deux rôles dans l’arbre. Cherche son lien avec Mia, puis avec Leo.', sentence: 'Jonas ist Mias ___ und Leos ___.', gaps: [
          { answer: 'Vater', variants: ['Papa'], hint: 'Mia est l’enfant de Jonas et Nora.' },
          { answer: 'Onkel', hint: 'Leo est l’enfant de Mara, la sœur de Jonas.' },
        ] },
        { cue: 'Quel lien unit David à Lina ?', sentence: 'David ist Linas ___.', gaps: [
          { answer: 'Vater', variants: ['Papa'], hint: 'Cherche Lina en bas. David et Mara sont ses parents.' },
        ] },
        { cue: 'Que sont Ruth et Emil pour Mara et Jonas ? Écris le nom collectif.', sentence: 'Ruth und Emil sind die ___ von Mara und Jonas.', gaps: [
          { answer: 'Eltern', hint: 'Réunis ici les mots Vater et Mutter en un seul nom pluriel.' },
        ] },
      ],
    },
  },
  {
    id: 'possessivartikel',
    menuLabel: 'Possessifs',
    titleDe: 'Wem gehört das?',
    titleFr: 'Les déterminants possessifs',
    image: `${illustrations}/possessivartikel.webp`,
    kursbuch: 'ex. 4–5 p. 25',
    arbeitsbuch: 'ex. 4 p. 24–25',
    objective: 'Tu choisis un déterminant possessif en fonction de la personne qui possède et du nom qui suit.',
    rule: {
      title: 'Faire deux choix pour le possessif',
      explanation: 'Cherche d’abord qui possède. Regarde ensuite le nom qui suit. Dans les phrases de ce bloc, le masculin et le neutre gardent la base. Le féminin et le pluriel prennent -e. Avec euer, on écrit eure.',
      table: {
        caption: 'Les formes au nominatif',
        columns: ['À qui ?', 'Masculin ou neutre', 'Féminin ou pluriel'],
        rows: [
          ['ich', 'mein', { text: 'meine', tone: 'nominative' }],
          ['du', 'dein', { text: 'deine', tone: 'nominative' }],
          ['er', 'sein', { text: 'seine', tone: 'nominative' }],
          ['sie', 'ihr', { text: 'ihre', tone: 'nominative' }],
          ['wir', 'unser', { text: 'unsere', tone: 'nominative' }],
          ['ihr', 'euer', { text: 'eure', tone: 'nominative' }],
          ['Sie', 'Ihr', { text: 'Ihre', tone: 'nominative' }],
        ],
      },
      examples: [{
        rows: [
          { label: 'Son sac, à elle', cells: ['sie → ihr', { text: 'ihr Rucksack', label: 'Masculin', tone: 'nominative' }] },
          { label: 'Ses livres, à elle', cells: ['sie → ihr', { text: 'ihre Bücher', label: 'Pluriel', tone: 'nominative' }] },
        ],
        note: 'Le petit sie peut signifier « elle », « ils » ou « elles ». Les formes du possessif sont les mêmes. Au vouvoiement, écris Ihr ou Ihre avec une majuscule.',
      }],
      links: [{ label: 'Les déterminants possessifs', href: '/theorie/grammaire/les-pronoms-possessifs/' }],
    },
    exercise: {
      title: 'L’album change de mains',
      instruction: 'Identifie la personne qui possède, puis complète avec le possessif.',
      items: [
        { cue: 'Leo présente sa propre tante.', sentence: 'Ich bin Leo. Das ist ___ Tante.', gaps: [
          { answer: 'meine', hint: 'Leo parle en utilisant ich. Tante est un nom féminin.' },
        ] },
        { cue: 'Tu demandes à Noah si le vélo lui appartient. Tu le tutoies.', sentence: 'Noah, ist das ___ Fahrrad?', gaps: [
          { answer: 'dein', hint: 'Choisis la base de du. Fahrrad est neutre.' },
        ] },
        { cue: 'Mia est la fille de Jonas. Parle de Jonas.', sentence: 'Jonas hat eine Tochter. ___ Tochter heisst Mia.', gaps: [
          { answer: 'Seine', hint: 'Le père est Jonas. Pars de er, puis regarde le féminin Tochter.' },
        ] },
        { cue: 'Leo est le fils de Mara. Parle de Mara.', sentence: 'Mara hat einen Sohn. ___ Sohn heisst Leo.', gaps: [
          { answer: 'Ihr', hint: 'La mère est Mara. Pars de sie, puis regarde le masculin Sohn.' },
        ] },
        { cue: 'Leo et Lina présentent ensemble leurs grands-parents.', sentence: 'Wir sind Leo und Lina. ___ Grosseltern heissen Ruth und Emil.', gaps: [
          { answer: 'Unsere', hint: 'La base vient de wir. Grosseltern désigne plusieurs personnes.' },
        ] },
        { cue: 'Tu demandes à Leo et à Lina si c’est leur père. Tu leur parles directement.', sentence: 'Leo und Lina, ist das ___ Vater?', gaps: [
          { answer: 'euer', hint: 'Tu tutoies deux personnes. Pars de ihr et garde la base devant Vater.' },
        ] },
        { cue: 'Tu demandes aux deux mêmes personnes si c’est leur tante. Écris le possessif sous sa forme courte.', sentence: 'Leo und Lina, ist das ___ Tante?', gaps: [
          { answer: 'eure', hint: 'Tante est féminin. La forme en -e de euer est plus courte.' },
        ] },
        { cue: 'Tu parles de Mara et Jonas. Ruth est leur mère à tous les deux.', sentence: 'Mara und Jonas haben dieselben Eltern. ___ Mutter heisst Ruth.', gaps: [
          { answer: 'Ihre', hint: 'Les personnes de départ sont Mara et Jonas. Prends le possessif de sie au pluriel et regarde Mutter.' },
        ] },
        { cue: 'Tu demandes à Mme Frei si c’est sa chambre. Utilise le possessif de politesse.', sentence: 'Frau Frei, ist das ___ Zimmer?', gaps: [
          { answer: 'Ihr', caseSensitive: true, hint: 'Zimmer est neutre. Le possessif de politesse prend une majuscule.' },
        ] },
        { cue: 'Mara présente ses propres enfants.', sentence: 'Ich bin Mara. Das sind ___ Kinder.', gaps: [
          { answer: 'meine', hint: 'Mara dit ich. Kinder est au pluriel.' },
        ] },
        { cue: 'Lina présente son oncle et sa cousine avec le même possessif adapté à chaque nom.', sentence: 'Ich bin Lina. ___ Onkel heisst Jonas, und ___ Cousine heisst Mia.', gaps: [
          { answer: 'Mein', hint: 'Onkel est masculin. Garde la base de ich.' },
          { answer: 'meine', hint: 'Cousine est au féminin. Ajoute la terminaison à la base de ich.' },
        ] },
      ],
    },
  },
  {
    id: 'zu-hause',
    menuLabel: 'Maison',
    titleDe: 'Zu Hause',
    titleFr: 'Pièces et activités à la maison',
    image: `${illustrations}/zu-hause.webp`,
    kursbuch: 'ex. 6 p. 26',
    arbeitsbuch: 'ex. 5 p. 26',
    objective: 'Tu dis ce qu’on fait dans les pièces de la maison et dans quel ordre on les visite.',
    rule: {
      title: 'Situer une activité ou une étape',
      explanation: 'Pour situer une activité, utilise im devant un nom masculin ou neutre et in der devant un nom féminin. Im réunit in et dem. Pour raconter les étapes, commence par zuerst, dann, danach ou zum Schluss et place le verbe juste après.',
      examples: [
        { label: 'Où ?', rows: [
          { label: 'Cave · der Keller', cells: [{ text: 'Im Keller', tone: 'dative' }, 'steht ein Regal.'] },
          { label: 'Chambre à moi', cells: [{ text: 'In meinem Zimmer', tone: 'dative' }, 'höre ich Musik.'] },
        ] },
        { label: 'Dans quel ordre ?', rows: [
          { label: 'Début', cells: [
            { text: 'Zuerst', tone: 'time', label: 'Étape' }, { text: 'zeigt', tone: 'verb', label: 'Verbe' },
            { text: 'Pablo', tone: 'nominative', label: 'Sujet' }, 'den Garten.',
          ] },
          { label: 'Suite', cells: [
            { text: 'Dann', tone: 'time', label: 'Étape' }, { text: 'zeigt', tone: 'verb', label: 'Verbe' },
            { text: 'er', tone: 'nominative', label: 'Sujet' }, 'sein Zimmer.',
          ] },
        ] },
      ],
      links: [
        { label: 'Les prépositions', href: '/theorie/grammaire/les-prepositions/' },
        { label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
      ],
    },
    exercise: {
      title: 'Une visite chez Lina',
      instruction: 'Aide-toi du plan pour situer les activités et raconter la visite.',
      supportImage: {
        src: `${illustrations}/haus-plan.webp`,
        alt: 'Maison vue en coupe. En haut à gauche, canapé et télévision. En haut à droite, douche et miroir. En bas à gauche, four et cuisinière. En bas à droite, vélo et outils.',
        caption: 'La visite suit cet ordre · en haut à gauche, en haut à droite, en bas à gauche, en bas à droite.',
        width: 690,
        height: 589,
      },
      context: [
        { label: 'Oben links', text: 'ein Sofa und ein Fernseher' },
        { label: 'Oben rechts', text: 'eine Dusche und ein Spiegel' },
        { label: 'Unten links', text: 'ein Herd und ein Kochtopf' },
        { label: 'Unten rechts', text: 'ein Fahrrad und Werkzeug' },
      ],
      items: [
        { cue: 'En haut à gauche, dans quelle pièce la famille regarde-t-elle la télé ?', sentence: 'Oben links sieht die Familie ___ fern.', gaps: [
          { answer: 'im Wohnzimmer', variants: ['in dem Wohnzimmer'], hint: 'Cherche la pièce avec le canapé. Le nom est neutre.' },
        ] },
        { cue: 'En haut à droite, dans quelle pièce Lina se douche-t-elle ?', sentence: 'Lina duscht ___.', gaps: [
          { answer: 'im Bad', variants: ['im Badezimmer', 'in dem Bad', 'in dem Badezimmer'], hint: 'Cherche la douche. Pour ce nom neutre, in et dem se contractent.' },
        ] },
        { cue: 'En bas à gauche, dans quelle pièce prépare-t-on à manger ?', sentence: 'Lina kocht ___ mit ihrer Mutter.', gaps: [
          { answer: 'in der Küche', hint: 'Cherche la pièce avec la casserole. Le nom est féminin.' },
        ] },
        { cue: 'En bas à droite, dans quelle pièce se trouve le vélo ?', sentence: 'Das Fahrrad steht ___.', gaps: [
          { answer: 'in der Garage', hint: 'Regarde du côté des outils. Utilise in et l’article féminin de lieu.' },
        ] },
        { cue: 'La visite commence. Place le verbe zeigen et le prénom Lina.', sentence: 'Zuerst ___ das Wohnzimmer.', gaps: [
          { answer: 'zeigt Lina', hint: 'Zuerst occupe la première place. Quel mot doit venir juste après ?' },
        ] },
        { cue: 'Quelle pièce Lina montre-t-elle en deuxième ? Écris son nom avec l’article.', sentence: 'Dann zeigt sie ___.', gaps: [
          { answer: 'das Bad', variants: ['das Badezimmer'], hint: 'La deuxième pièce est en haut à droite. Elle a une douche.' },
        ] },
        { cue: 'Elle montre ensuite la cuisine. Remplace Lina par sie et place zeigen.', sentence: 'Danach ___ die Küche.', gaps: [
          { answer: 'zeigt sie', hint: 'Danach ouvre la phrase. Mets le verbe à la deuxième place.' },
        ] },
        { cue: 'La visite se termine. Quelle pièce montre-t-elle ? Écris son nom avec l’article.', sentence: 'Zum Schluss zeigt sie ___.', gaps: [
          { answer: 'die Garage', hint: 'Suis le parcours jusqu’à la dernière pièce, en bas à droite.' },
        ] },
        { cue: 'Situe le garage sur le plan et indique la pièce voisine.', sentence: 'Die Garage ist ___, neben der ___.', gaps: [
          { answer: 'unten rechts', variants: ['rechts unten'], hint: 'Donne la position en deux mots, avec la hauteur et le côté.' },
          { answer: 'Küche', hint: 'Cherche la pièce qui se trouve à côté, au même étage.' },
        ] },
        { cue: 'Lina parle d’une pièce hors du plan. Elle fait ses devoirs dans sa propre chambre. Utilise Zimmer et le possessif.', sentence: '___ mache ich Hausaufgaben.', gaps: [
          { answer: 'In meinem Zimmer', hint: 'Lina dit ich. Dans la tournure de lieu avec Zimmer, mein devient meinem.' },
        ] },
      ],
    },
  },
  {
    id: 'unregelmaessige-verben',
    menuLabel: 'Verbes',
    titleDe: 'Unregelmässige Verben',
    titleFr: 'Le présent des verbes à voyelle changeante',
    image: `${illustrations}/unregelmaessige-verben.webp`,
    kursbuch: 'ex. 7–8 p. 27',
    arbeitsbuch: 'ex. 6–7 p. 27',
    objective: 'Tu conjugues au présent les verbes du chapitre en repérant les sujets qui font changer la voyelle.',
    rule: {
      title: 'Repérer les deux formes qui changent',
      explanation: 'Pour ces verbes, la voyelle change avec du et er, sie ou es au singulier. Avec ich, wir, ihr et sie au pluriel, garde la voyelle de l’infinitif. Compare a → ä, e → i et e → ie.',
      table: {
        caption: 'Trois modèles à comparer',
        columns: ['Sujet', 'fahren', 'essen', 'lesen'],
        rows: [
          ['ich', 'fahre', 'esse', 'lese'],
          ['du', { text: 'fährst', tone: 'verb' }, { text: 'isst', tone: 'verb' }, { text: 'liest', tone: 'verb' }],
          ['er / sie / es', { text: 'fährt', tone: 'verb' }, { text: 'isst', tone: 'verb' }, { text: 'liest', tone: 'verb' }],
          ['ihr', 'fahrt', 'esst', 'lest'],
        ],
      },
      examples: [{
        rows: [
          { label: 'Une personne', cells: [{ text: 'Du', tone: 'nominative' }, { text: 'siehst', tone: 'verb' }, 'den Zug.'] },
          { label: 'Plusieurs personnes', cells: [{ text: 'Ihr', tone: 'nominative' }, { text: 'seht', tone: 'verb' }, 'den Zug.'] },
        ],
      }],
      links: [{ label: 'Le présent', href: '/theorie/conjugaison/present/' }],
    },
    exercise: {
      title: 'Des nouvelles de toute la famille',
      instruction: 'Repère le sujet et conjugue le verbe indiqué.',
      items: [
        { cue: 'Mara se rend au marché à vélo. Verbe fahren.', sentence: 'Mara ___ am Samstag mit dem Fahrrad zum Markt.', gaps: [
          { answer: 'fährt', hint: 'Mara correspond à sie au singulier. Le a devient ä.' },
        ] },
        { cue: 'Tu demandes à un ami s’il fait la grasse matinée. Verbe schlafen.', sentence: '___ du am Sonntag lange?', gaps: [
          { answer: 'Schläfst', hint: 'Avec du, le a de schlafen change comme celui de fahren.' },
        ] },
        { cue: 'Le grand-père mange une pomme. Verbe essen.', sentence: 'Unser Opa ___ in der Küche einen Apfel.', gaps: [
          { answer: 'isst', hint: 'Unser Opa correspond à er. Observe la forme de essen qui va avec ce sujet.' },
        ] },
        { cue: 'Tu interroges plusieurs personnes sur leur petit-déjeuner. Verbe essen.', sentence: '___ ihr zum Frühstück Brot?', gaps: [
          { answer: 'Esst', hint: 'Ihr garde la voyelle e et la terminaison -t.' },
        ] },
        { cue: 'Tu lis dans le jardin. Écris à la première personne. Verbe lesen.', sentence: 'Ich ___ ein Buch im Garten.', gaps: [
          { answer: 'lese', hint: 'Avec ich, garde la voyelle de lesen.' },
        ] },
        { cue: 'Tu demandes à un ami s’il lit le message. Verbe lesen.', sentence: '___ du die Nachricht auf dem Handy?', gaps: [
          { answer: 'Liest', hint: 'Pour du, le e de lesen devient ie.' },
        ] },
        { cue: 'Lina regarde un film le soir. Verbe sehen.', sentence: 'Lina ___ am Abend einen Film.', gaps: [
          { answer: 'sieht', hint: 'Avec un sujet singulier comme Lina, le e de sehen devient ie.' },
        ] },
        { cue: 'Tu demandes à plusieurs amis s’ils voient déjà le bus. Verbe sehen.', sentence: '___ ihr den Bus schon?', gaps: [
          { answer: 'Seht', hint: 'Avec ihr, garde la voyelle et ajoute -t au radical de sehen.' },
        ] },
        { cue: 'Leo retrouve sa cousine au parc. Verbe treffen.', sentence: 'Leo ___ heute seine Cousine im Park.', gaps: [
          { answer: 'trifft', hint: 'Treffen suit le même changement de voyelle que essen devant er.' },
        ] },
        { cue: 'Nous retrouvons nos cousins à midi. Verbe treffen.', sentence: 'Wir ___ unsere Cousins am Mittag.', gaps: [
          { answer: 'treffen', hint: 'Pour wir, la forme est identique à l’infinitif.' },
        ] },
        { cue: 'Nora parle allemand avec sa fille. Verbe sprechen.', sentence: 'Nora ___ Deutsch mit ihrer Tochter.', gaps: [
          { answer: 'spricht', hint: 'Nora correspond à sie au singulier. Le e du radical devient i.' },
        ] },
        { cue: 'Tu demandes de l’aide à un ami pour ton vélo. Verbe helfen.', sentence: '___ du mir mit dem kaputten Fahrrad?', gaps: [
          { answer: 'Hilfst', hint: 'Comme sprechen, helfen change de e à i avec du.' },
        ] },
      ],
    },
  },
  {
    id: 'berufe',
    menuLabel: 'Métiers',
    titleDe: 'Wer macht was?',
    titleFr: 'Reconnaître les métiers',
    image: `${illustrations}/berufe.webp`,
    kursbuch: 'ex. 9–11 p. 28',
    arbeitsbuch: 'ex. 8–10 p. 28',
    objective: 'Tu reconnais un métier à partir d’une activité et tu emploies le nom qui correspond à la personne.',
    rule: {
      title: 'Associer un métier à une action',
      explanation: 'Repère ce que la personne fait et où elle travaille. Pour annoncer son métier, tu peux utiliser ist … von Beruf, sans article. Beaucoup de noms prennent -in au féminin, parfois avec un changement de voyelle.',
      examples: [{
        rows: [
          { label: 'Une action', cells: ['Mila unterrichtet Deutsch.'] },
          { label: 'Le métier', cells: ['Sie ist', { text: 'Deutschlehrerin', label: 'Sans article' }, 'von Beruf.'] },
          { label: 'Deux formes', cells: ['der Sekretär → die Sekretärin', 'der Arzt → die Ärztin'] },
        ],
      }],
    },
    exercise: {
      title: 'À qui appartient ce badge ?',
      instruction: 'Lis les actions et complète avec les mots du chapitre.',
      items: [
        { cue: 'La phrase se termine par l’expression « de profession ». Écris-la en allemand.', sentence: 'Meine Tante ist Polizistin ___.', gaps: [
          { answer: 'von Beruf', hint: 'L’expression suit directement le nom du métier.' },
        ] },
        { cue: 'Aylin diagnostique des pannes de moteur et change des pneus.', sentence: 'Aylin wechselt Reifen und repariert Motoren. Sie ist ___ von Beruf.', gaps: [
          { answer: 'Mechanikerin', variants: ['Automechanikerin', 'Automobil-Mechatronikerin', 'Automobilmechatronikerin', 'Fahrzeugmechanikerin'], hint: 'Le nom du métier se rapporte à la mécanique. Emploie le féminin.' },
        ] },
        { cue: 'Tim prépare et cuit du pain pour ses clients.', sentence: 'Tim macht Teig und backt jeden Morgen Brot. Er ist ___ von Beruf.', gaps: [
          { answer: 'Bäcker', variants: ['Brotbäcker'], hint: 'Le verbe backen et le nom de ce métier se ressemblent.' },
        ] },
        { cue: 'Dans un film, Dana joue une reine.', sentence: 'Dana spielt eine Königin im Film. Sie ist ___ von Beruf.', gaps: [
          { answer: 'Schauspielerin', variants: ['Filmschauspielerin', 'Darstellerin'], hint: 'Le mot contient spielen au sens de jouer un rôle, avec la terminaison du féminin.' },
        ] },
        { cue: 'Lea travaille dans un salon où elle coupe et coiffe les cheveux.', sentence: 'Lea schneidet im Salon die Haare ihrer Kunden. Sie ist ___ von Beruf.', gaps: [
          { answer: 'Frisörin', variants: ['Friseurin', 'Coiffeuse', 'Coiffeurin'], hint: 'Cherche le nom du métier qui s’occupe des coiffures. Emploie le féminin.' },
        ] },
        { cue: 'M. Roth examine les enfants malades et prescrit un traitement.', sentence: 'Herr Roth arbeitet im Krankenhaus und untersucht kranke Kinder. Er ist ___ von Beruf.', gaps: [
          { answer: 'Arzt', variants: ['Kinderarzt', 'Doktor', 'Pädiater'], hint: 'C’est le terme masculin pour le métier de la personne qui soigne comme médecin.' },
        ] },
        { cue: 'Sara programme une application et teste son code.', sentence: 'Sara programmiert eine App. Sie ist ___ von Beruf.', gaps: [
          { answer: 'Informatikerin', variants: ['Programmiererin', 'Softwareentwicklerin', 'Entwicklerin', 'Applikationsentwicklerin'], hint: 'Cherche le nom lié à Informatik. Emploie le féminin.' },
        ] },
        { cue: 'Milo gagne sa vie sur scène, en utilisant sa voix.', sentence: 'Milo singt seine Lieder auf der Bühne. Er ist ___ von Beruf.', gaps: [
          { answer: 'Sänger', variants: ['Berufssänger', 'Vokalist'], hint: 'Le verbe singen donne un nom de métier avec ä.' },
        ] },
        { cue: 'Bea conseille les clients du magasin de chaussures et encaisse leurs achats.', sentence: 'Bea zeigt den Kunden Schuhe und kassiert im Geschäft. Sie ist ___ von Beruf.', gaps: [
          { answer: 'Verkäuferin', variants: ['Schuhverkäuferin', 'Detailhandelsfachfrau'], hint: 'Le verbe verkaufen donne le nom du métier, avec ä et la terminaison du féminin.' },
        ] },
        { cue: 'Pia porte un uniforme et contrôle les automobilistes.', sentence: 'Pia kontrolliert den Verkehr und hält Autos an. Sie ist ___ von Beruf.', gaps: [
          { answer: 'Polizistin', variants: ['Verkehrspolizistin', 'Polizeibeamtin'], hint: 'Le nom de l’institution est Polizei. Cherche le nom du métier au féminin.' },
        ] },
        { cue: 'Ivo s’occupe à plein temps du foyer et des enfants. Nomme son rôle en un mot.', sentence: 'Ivo kümmert sich zu Hause um den Haushalt und die Kinder. Er ist ___.', gaps: [
          { answer: 'Hausmann', hint: 'Le modèle est Hausfrau. Remplace la fin pour parler d’Ivo.' },
        ] },
      ],
    },
  },
  {
    id: 'morgen',
    menuLabel: 'Le matin',
    titleDe: 'Was für ein Morgen!',
    titleFr: 'Raconter les étapes du matin',
    image: `${illustrations}/morgen.webp`,
    kursbuch: 'ex. 12 p. 29 et bilan p. 30',
    arbeitsbuch: 'ex. 11 p. 29 et ex. 4 p. 30',
    objective: 'Tu remets les actions du matin dans l’ordre et tu t’aides des mots proches du français pour lire un récit.',
    rule: {
      title: 'Suivre les étapes et reconnaître les mots familiers',
      explanation: 'Pour raconter, place d’abord l’étape ou l’heure, puis le verbe conjugué et le sujet. Dans un récit à comprendre, les mots qui ressemblent au français peuvent t’aider à trouver de quoi il est question.',
      examples: [
        { label: 'Raconter dans l’ordre', rows: [
          { label: 'Première étape', cells: [
            { text: 'Zuerst', label: 'Étape', tone: 'time' }, { text: 'räume', label: 'Verbe', tone: 'verb' },
            { text: 'ich', label: 'Sujet', tone: 'nominative' }, 'mein Zimmer', { text: 'auf.', label: 'Particule', tone: 'verb' },
          ] },
          { label: 'Étape suivante', cells: [
            { text: 'Dann', label: 'Étape', tone: 'time' }, { text: 'höre', label: 'Verbe', tone: 'verb' },
            { text: 'ich', label: 'Sujet', tone: 'nominative' }, 'Musik.',
          ] },
        ], note: 'Avec un verbe à particule séparable comme aufräumen, la particule vient à la fin.' },
        { label: 'Reconnaître un mot', rows: [
          { label: 'Mot allemand', cells: ['das Theater', { text: 'le théâtre', lang: 'fr', label: 'Mot proche' }] },
          { label: 'Contexte', cells: ['Im Theater spielt Mila eine Rolle.'] },
        ], note: 'La ressemblance te met sur la piste. Vérifie que le sens proposé convient à la scène.' },
      ],
      links: [
        { label: 'La place du verbe', href: '/theorie/syntaxe/la-place-du-verbe-principal/' },
        { label: 'Le présent', href: '/theorie/conjugaison/present/' },
      ],
    },
    exercise: {
      title: 'Le réveil de Lina au cirque',
      instruction: 'Lis l’horaire et complète les phrases du récit.',
      context: [
        { label: 'Ort', text: 'Lina übernachtet bei ihrer Cousine Mia im Zirkus. Mia ist Artistin. Am Morgen muss Lina zur Schule.' },
        { label: '06:45', text: 'Der Wecker klingelt. Lina steht auf.' },
        { label: '07:00', text: 'Sie duscht und zieht sich an.' },
        { label: '07:15', text: 'Sie isst Müesli mit Milch.' },
        { label: '07:30', text: 'Lina packt ihre Schultasche und nimmt ihre Jacke mit.' },
        { label: '07:45', text: 'Linas Bus fährt. Mia bleibt dort und probt auf dem Trampolin.' },
      ],
      items: [
        { cue: 'Lina raconte son lever à 06 h 45. Écris le verbe conjugué et son sujet.', sentence: 'Um Viertel vor sieben ___ auf.', gaps: [
          { answer: 'stehe ich', hint: 'L’heure occupe la première place. Écris stehen conjugué, puis ich.' },
        ] },
        { cue: 'Que fait Lina à 07 h 00 avant de s’habiller ? Elle parle d’elle-même. Écris le verbe et le sujet.', sentence: 'Dann ___.', gaps: [
          { answer: 'dusche ich', hint: 'Repère le premier verbe de 07 h 00. Après Dann, écris d’abord le verbe conjugué.' },
        ] },
        { cue: 'Elle s’habille après sa douche. Complète avec anziehen.', sentence: 'Ich ___ mich an.', gaps: [
          { answer: 'ziehe', hint: 'La particule an est déjà à la fin. Il manque la forme de ziehen avec ich.' },
        ] },
        { cue: 'Lina raconte son petit-déjeuner. Écris le verbe et le sujet, puis ce qu’elle mange.', sentence: 'Danach ___ ___ mit Milch.', gaps: [
          { answer: 'esse ich', hint: 'Après Danach, place la forme de essen avec ich, puis le sujet.' },
          { answer: 'Müesli', variants: ['Müsli'], hint: 'Cherche à 07 h 15 le nom de l’aliment que Lina mange avec du lait.' },
        ] },
        { cue: 'À 07 h 30, Lina prépare son sac. Écris le verbe et le sujet.', sentence: 'Um halb acht ___ meine Schultasche.', gaps: [
          { answer: 'packe ich', hint: 'Pars de packt dans l’horaire et adapte le verbe au sujet ich.' },
        ] },
        { cue: 'Lina indique ce qu’elle emporte avec elle. Utilise mitnehmen.', sentence: 'Ich ___ meine Jacke ___.', gaps: [
          { answer: 'nehme', hint: 'Avec ich, le verbe nehmen garde le e.' },
          { answer: 'mit', hint: 'La particule de mitnehmen va à la fin.' },
        ] },
        { cue: 'À quelle heure part le bus ? Écris l’heure en lettres avec Viertel vor.', sentence: 'Mein Bus fährt um ___.', gaps: [
          { answer: 'Viertel vor acht', hint: '07 h 45 correspond à un quart d’heure avant huit heures.' },
        ] },
        { cue: 'Le départ termine le récit. Écris un repère équivalent à « pour finir ».', sentence: '___ fahre ich mit dem Bus zur Schule.', gaps: [
          { answer: 'Zum Schluss', variants: ['Am Schluss', 'Am Ende', 'Schliesslich', 'Zuletzt', 'Letztlich', 'Schlussendlich'],
            hint: 'Choisis un repère qui marque la dernière étape et qui peut se placer au début.' },
        ] },
        { cue: 'Quel mot ressemble à « cirque » et nomme le lieu où Lina passe la nuit ?', sentence: 'Lina übernachtet im ___.', gaps: [
          { answer: 'Zirkus', hint: 'Repère le lieu de travail de Mia dans la première ligne.' },
        ] },
        { cue: 'Quel mot proche du français désigne le matériel sur lequel Mia s’entraîne ?', sentence: 'Mia probt auf dem ___.', gaps: [
          { answer: 'Trampolin', hint: 'Relis la dernière ligne. On rebondit sur cet objet.' },
        ] },
      ],
    },
  },
];
