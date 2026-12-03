import type { ChapterPart } from './types';

const illustrations = '/assets/exercices/10h-k6';

export const chapterTenSixPractice: ChapterPart[] = [
  {
    id: 'buecher',
    menuLabel: 'Livres',
    titleDe: 'Was liest du gern?',
    titleFr: 'Reconnaître un genre et présenter un livre',
    image: `${illustrations}/buecher.webp`,
    kursbuch: 'ex. 1–2 p. 63',
    arbeitsbuch: 'ex. 1–2 p. 53 et ex. 3 p. 54',
    objective: 'Tu relies les indices d’une couverture ou d’un résumé au genre du livre et tu retrouves son titre, son auteur et ses personnages.',
    rule: {
      title: 'Utiliser la couverture et le résumé',
      explanation: 'Observe la couverture, puis vérifie ton idée dans le résumé. Une enquête suggère un Krimi. Le récit de la vie d’une personne suggère une Biografie. Pour présenter le livre, utilise heisst pour le titre, ist von pour l’auteur et erzählt von pour le sujet.',
      examples: [
        { label: 'Reconnaître un genre', rows: [
          { label: 'Une enquête', cells: [{ text: 'Eine Detektivin sucht einen Täter.', label: 'Indice du résumé' }, 'Das ist ein Krimi.'] },
          { label: 'Une vie racontée', cells: [{ text: 'Das Buch beschreibt das Leben eines Fotografen.', label: 'Indice du résumé' }, 'Das ist eine Biografie.'] },
        ] },
        { label: 'Présenter le livre', rows: [
          { label: 'Titre', cells: ['Das Buch heisst Die letzte Fähre.'] },
          { label: 'Auteur', cells: ['Es ist von Nino Reber.'] },
          { label: 'Sujet', cells: ['Es erzählt von einer Reise.'] },
          { label: 'Personnages', cells: ['Die Hauptfiguren heissen Lio und Elif.'] },
        ] },
      ],
    },
    exercise: {
      title: 'Les trois nouveautés de la bibliothèque',
      instruction: 'Observe les couvertures et lis les résumés. Complète les phrases.',
      supportImage: {
        src: `${illustrations}/cover-planche.webp`,
        alt: 'Trois couvertures. À gauche, une montagne et une boussole. Au milieu, une fenêtre sur un port et une loupe. À droite, un micro éclairé sur scène.',
        caption: 'Les fiches suivent l’ordre des couvertures, de gauche à droite.',
        width: 840,
        height: 280,
      },
      context: [
        { label: 'Links', text: 'Über den Wolkenpass · Nila Morel. Zoé und Ben überqueren einen unbekannten Pass. Sie haben nur eine Karte und einen Kompass.' },
        { label: 'Mitte', text: 'Das Fenster am Hafen · Mara Özdemir. Yunus und Sila verfolgen eine Spur. Am Hafen ist ein Notizbuch verschwunden.' },
        { label: 'Rechts', text: 'Ein Leben auf der Bühne · Jamil Rochat. Das Buch beschreibt das Leben der Sängerin Lia Bieri, von ihrer Kindheit bis zum ersten grossen Konzert.' },
      ],
      items: [
        { cue: 'Relie la montagne et la boussole au voyage de Zoé et Ben. Quel est le genre du livre de gauche ?', sentence: 'Das Buch links ist ein ___.', gaps: [
          { answer: 'Abenteuerroman', variants: ['Abenteuerbuch'], hint: 'Zoé et Ben explorent un passage inconnu. Le mot allemand pour « aventure » est Abenteuer.' },
        ] },
        { cue: 'Relie la loupe à ce que font Yunus et Sila. Quel est le genre du livre du milieu ?', sentence: 'Das Buch in der Mitte ist ein ___.', gaps: [
          { answer: 'Krimi', variants: ['Kriminalroman', 'Detektivroman'], hint: 'La loupe aide à reconnaître une enquête. Cherche le nom masculin du genre policier.' },
        ] },
        { cue: 'Le micro renvoie à la vie d’une chanteuse. Quel est le genre du livre de droite ?', sentence: 'Das Buch rechts ist eine ___.', gaps: [
          { answer: 'Biografie', variants: ['Biographie'], hint: 'Le résumé suit la vie d’une personne, de son enfance à son métier.' },
        ] },
        { cue: 'Donne le titre du livre écrit par Mara Özdemir.', sentence: 'Das Buch von Mara Özdemir heisst ___.', gaps: [
          { answer: 'Das Fenster am Hafen', hint: 'Cherche le titre qui précède le nom de l’autrice sur la fiche du milieu.' },
        ] },
        { cue: 'Qui a écrit l’histoire de Zoé et Ben ? Donne le prénom et le nom.', sentence: 'Das Buch Über den Wolkenpass ist von ___.', gaps: [
          { answer: 'Nila Morel', hint: 'Le nom de la personne qui a écrit le livre suit le titre sur la fiche de gauche.' },
        ] },
        { cue: 'Quel nom désigne le rôle de Yunus et Sila dans le livre du milieu ? Écris-le au pluriel.', sentence: 'Yunus und Sila sind die ___ im Krimi.', gaps: [
          { answer: 'Hauptfiguren', variants: ['Hauptpersonen', 'Protagonisten'], hint: 'Le récit suit surtout ces deux personnes. Cherche le mot qui contient Figur.' },
        ] },
        { cue: 'Le récit garde le mystère jusqu’à la fin. Utilise un adjectif qui signifie « plein de suspense ».', sentence: 'Die Geschichte bleibt bis zum Schluss ___.', gaps: [
          { answer: 'spannend', variants: ['fesselnd', 'aufregend'], hint: 'Quel adjectif oppose-t-on à langweilig dans ce contexte ?' },
        ] },
        { cue: 'Un autre livre raconte une histoire en dessins avec des bulles.', sentence: 'Das Buch hat viele Bilder und Sprechblasen. Es ist ein ___.', gaps: [
          { answer: 'Comic', variants: ['Comicbuch'], hint: 'Cherche le mot allemand employé pour une bande dessinée.' },
        ] },
        { cue: 'Quel genre reconnais-tu au début « Il était une fois » ?', sentence: '„Es war einmal ein König …“ Das ist der Anfang von einem ___.', gaps: [
          { answer: 'Märchen', hint: 'Cette formule ouvre souvent un conte.' },
        ] },
        { cue: 'Ce récit invente un monde où des maisons volent et où des personnages font de la magie.', sentence: 'Dieses Buch gehört zum Genre ___.', gaps: [
          { answer: 'Fantasy', variants: ['Fantasyroman'], hint: 'Dans ce genre, la magie fait partie du monde de l’histoire.' },
        ] },
        { cue: 'Un roman suit deux personnes qui tombent amoureuses. Nomme ce genre.', sentence: 'Dieses Buch erzählt von einer grossen Liebe. Es ist ein ___.', gaps: [
          { answer: 'Liebesroman', hint: 'Associe Liebe et Roman dans un seul mot.' },
        ] },
        { cue: 'Le récit raconte surtout le quotidien d’un chien à l’école. Quel genre du chapitre correspond ?', sentence: 'Der Hund ist die Hauptfigur. Das Buch ist eine ___.', gaps: [
          { answer: 'Tiergeschichte', variants: ['Hundegeschichte'], hint: 'Le genre porte le nom du type de personnage principal. Un chien est ein Tier.' },
        ] },
      ],
    },
  },
  {
    id: 'leseorte',
    menuLabel: 'Lieux',
    titleDe: 'Wo und warum lesen wir?',
    titleFr: 'Relier un texte, un lieu et une raison',
    image: `${illustrations}/leseorte.webp`,
    kursbuch: 'ex. 3 p. 64 et ex. 4 p. 64–65',
    arbeitsbuch: 'ex. 4 p. 54 et ex. 5 p. 54–55',
    objective: 'Tu identifies où et pourquoi plusieurs personnes lisent et tu compares les résultats d’une enquête sur les lieux de lecture.',
    rule: {
      title: 'Passer d’une habitude au résultat de l’enquête',
      explanation: 'Dans un témoignage, distingue ce que la personne lit, où elle lit et sa raison. Dans une enquête, compare les nombres avant de commenter. Die meisten désigne ici la majorité. Auf Platz zwei annonce le deuxième résultat.',
      examples: [
        { label: 'Une habitude de lecture', rows: [
          { label: 'Le texte', cells: ['Ich lese gern Zeitschriften.'] },
          { label: 'Le lieu', cells: [{ text: 'auf dem Sofa', label: 'Wo?', tone: 'dative' }, { text: 'im Garten', label: 'Wo?', tone: 'dative' }] },
          { label: 'La raison', cells: ['Ich lese Rezepte, weil ich gern', { text: 'koche.', label: 'Verbe à la fin', tone: 'verb' }] },
        ], note: 'Dans im, in et dem sont réunis. Après weil, mets le verbe conjugué à la fin.' },
        { label: 'Comparer les réponses', rows: [
          { label: 'Résultats', cells: ['Im Sessel · 8', 'Im Park · 3', 'Am Strand · 1'] },
          { label: 'La majorité', cells: ['Die meisten lesen im Sessel.'] },
          { label: 'Au deuxième rang', cells: ['Auf Platz zwei ist der Park.'] },
        ] },
      ],
      links: [{ label: 'Donner une raison avec weil', href: '/theorie/syntaxe/weil/' }],
    },
    exercise: {
      title: 'Le carnet des habitudes de lecture',
      instruction: 'Lis les témoignages et les résultats. Complète les phrases.',
      context: [
        { label: 'Eda', text: 'Ich lese im Zug oft den Fahrplan. Ich suche Informationen zur nächsten Verbindung.' },
        { label: 'Yanis', text: 'Im Wartezimmer lese ich manchmal Comics. Das macht mir Spass.' },
        { label: 'Liv', text: 'Auf dem Balkon lese ich am Wochenende Rezepte, weil ich gern koche.' },
        { label: 'Umfrage', text: '24 Jugendliche. Jede Person nennt nur einen Lieblingsort. Im Bett 13 · im Zug 6 · im Wartezimmer 3 · auf dem Balkon 2.' },
      ],
      items: [
        { cue: 'Où Eda lit-elle son horaire ? Écris le groupe de lieu complet.', sentence: 'Eda liest ___ den Fahrplan.', gaps: [
          { answer: 'im Zug', variants: ['in dem Zug'], hint: 'Eda indique le lieu avant le mot oft.' },
        ] },
        { cue: 'Quel document Eda utilise-t-elle pour retrouver une correspondance ?', sentence: 'Eda sucht Informationen im ___.', gaps: [
          { answer: 'Fahrplan', hint: 'Le nom de l’horaire des transports est déjà dans son témoignage.' },
        ] },
        { cue: 'À quelle fréquence Yanis lit-il des BD ? Reprends l’adverbe du texte.', sentence: 'Yanis liest im Wartezimmer ___ Comics.', gaps: [
          { answer: 'manchmal', hint: 'Il s’agit de « parfois » dans le témoignage de Yanis.' },
        ] },
        { cue: 'Pourquoi Yanis lit-il des BD ? Termine l’expression qui signifie qu’il s’amuse.', sentence: 'Er liest Comics, weil sie ihm ___ machen.', gaps: [
          { answer: 'Spass', variants: ['Freude', 'Vergnügen'], hint: 'Relis Das macht mir … et utilise le nom qui suit mir.' },
        ] },
        { cue: 'Où Liv lit-elle ses recettes ? Écris le groupe complet.', sentence: 'Liv liest ___ Rezepte.', gaps: [
          { answer: 'auf dem Balkon', hint: 'Regarde le début du témoignage de Liv. Garde la préposition et l’article.' },
        ] },
        { cue: 'Reprends la raison de Liv en parlant d’elle. Écris le sujet, le mot pour « volontiers » et le verbe.', sentence: 'Liv liest Rezepte, weil ___.', gaps: [
          { answer: 'sie gern kocht', variants: ['sie gerne kocht'], hint: 'Transforme ich en sie. L’activité conjuguée va à la fin après weil.' },
        ] },
        { cue: 'Quelle formule signifie « la plupart » dans le commentaire ? Reprends la tournure du chapitre.', sentence: '___ lesen am liebsten im Bett.', gaps: [
          { answer: 'Die meisten', variants: ['Die meisten Jugendlichen', 'Die meisten Leute', 'Die meisten Personen'], hint: 'Treize personnes sur vingt-quatre choisissent le même lieu.' },
        ] },
        { cue: 'Dans le sondage, quel lieu occupe la deuxième place ? Donne le nom.', sentence: 'Auf Platz zwei ist der ___.', gaps: [
          { answer: 'Zug', hint: 'Le deuxième lieu est celui qui a reçu six réponses. Le nom vient après der.' },
        ] },
        { cue: 'Selon le sondage, où deux jeunes préfèrent-ils lire ? Donne le groupe complet.', sentence: 'Zwei Jugendliche lesen am liebsten ___.', gaps: [
          { answer: 'auf dem Balkon', hint: 'Cherche le lieu qui a le plus petit effectif.' },
        ] },
        { cue: 'On demande l’endroit préféré. Écris le mot interrogatif et le verbe avec du.', sentence: '___ du am liebsten?', gaps: [
          { answer: 'Wo liest', hint: 'Le premier mot demande un lieu. Lire se dit lesen, avec un changement de voyelle devant du.' },
        ] },
      ],
    },
  },
  {
    id: 'medienfragen',
    menuLabel: 'Questions',
    titleDe: 'Welcher Film? Welches Buch?',
    titleFr: 'Choisir la forme de welch- dans une question',
    image: `${illustrations}/medienfragen.webp`,
    kursbuch: 'ex. 5–6 p. 65',
    arbeitsbuch: 'ex. 6–7 p. 55',
    objective: 'Tu poses des questions sur des livres, des films ou des séries et tu précises lequel ou lesquels avec welch-.',
    rule: {
      title: 'Choisir entre welcher et welchen',
      explanation: 'Pars de l’article du nom. Welch- prend la même terminaison que der, das, die ou den. Au masculin, utilise welcher quand le groupe est le sujet et welchen quand il désigne ce que quelqu’un regarde, lit ou préfère.',
      table: {
        caption: 'Welch- au nominatif (sujet) et à l’accusatif (objet)',
        columns: ['Nom', 'Sujet', 'Objet'],
        rows: [
          ['der Film', { text: 'welcher Film', tone: 'nominative' }, { text: 'welchen Film', tone: 'accusative' }],
          ['das Buch', { text: 'welches Buch', tone: 'nominative' }, { text: 'welches Buch', tone: 'accusative' }],
          ['die Serie', { text: 'welche Serie', tone: 'nominative' }, { text: 'welche Serie', tone: 'accusative' }],
          ['die Bücher', { text: 'welche Bücher', tone: 'nominative' }, { text: 'welche Bücher', tone: 'accusative' }],
        ],
      },
      examples: [{
        rows: [
          { label: 'Le sujet', cells: [{ text: 'Welcher Film', label: 'Le film commence', tone: 'nominative' }, { text: 'beginnt', tone: 'verb' }, 'gleich?'] },
          { label: 'Ce que tu regardes', cells: [{ text: 'Welchen Film', label: 'Le film est l’objet', tone: 'accusative' }, { text: 'siehst', tone: 'verb' },
            { text: 'du', label: 'Tu es le sujet', tone: 'nominative' }, 'heute?'] },
        ],
        note: 'Si une personne est déjà sujet, comme du dans la deuxième question, demande-toi si le groupe en welch- désigne l’objet du verbe.',
      }],
      links: [
        { label: 'Poser une question en allemand', href: '/theorie/syntaxe/les-questions/' },
        { label: 'Identifier le nominatif et l’accusatif', href: '/theorie/grammaire/les-cas-theorie-de-base/' },
      ],
    },
    exercise: {
      title: 'Questions pour le club des médias',
      instruction: 'Lis le message. Complète les questions et les réponses.',
      context: [
        { label: 'Ada', text: 'Hallo! Ich wohne in Solothurn. Ich lese gern Krimis und Comics. Jamil Rochat ist mein Lieblingsautor. Ich sehe die Serie Nebelstadt gern und spiele in der Freizeit Basketball.' },
      ],
      items: [
        { cue: 'Quel film commence à huit heures ? Le film est le sujet.', sentence: '___ Film beginnt um acht?', gaps: [
          { answer: 'Welcher', hint: 'Film est masculin. Comme le film commence, il prend la forme du sujet.' },
        ] },
        { cue: 'Quel film as-tu vu ? Le film est ce que tu as vu.', sentence: '___ Film hast du gesehen?', gaps: [
          { answer: 'Welchen', hint: 'Du est le sujet. Le masculin à l’accusatif suit le modèle de den.' },
        ] },
        { cue: 'Quel livre lis-tu en ce moment ?', sentence: '___ Buch liest du gerade?', gaps: [
          { answer: 'Welches', hint: 'Buch est neutre. Le groupe garde welches à l’accusatif.' },
        ] },
        { cue: 'Quelle série Ada aime-t-elle regarder ?', sentence: '___ Serie sieht Ada gern?', gaps: [
          { answer: 'Welche', hint: 'Serie est féminin. Ada est le sujet de sieht.' },
        ] },
        { cue: 'Quels livres lis-tu pendant les vacances ?', sentence: '___ Bücher liest du in den Ferien?', gaps: [
          { answer: 'Welche', hint: 'Bücher est au pluriel.' },
        ] },
        { cue: 'Quel auteur a écrit ce livre ? L’auteur est le sujet.', sentence: '___ Autor hat das Buch geschrieben?', gaps: [
          { answer: 'Welcher', hint: 'Autor est masculin et désigne la personne qui écrit.' },
        ] },
        { cue: 'Quel auteur Ada préfère-t-elle ? L’auteur est l’objet de mag.', sentence: '___ Autor mag Ada am liebsten?', gaps: [
          { answer: 'Welchen', hint: 'Ada est le sujet. Applique la forme masculine de l’accusatif à Autor.' },
        ] },
        { cue: 'Quel personnage aimes-tu le plus dans la série ? Utilise le féminin Figur.', sentence: '___ Figur magst du in der Serie am liebsten?', gaps: [
          { answer: 'Welche', hint: 'Figur a la même forme après welch- au nominatif et à l’accusatif.' },
        ] },
        { cue: 'Demande à un camarade quel est son passe-temps préféré. Écris le groupe « quel passe-temps ».', sentence: '___ magst du am liebsten?', gaps: [
          { answer: 'Welches Hobby', hint: 'Hobby est neutre. Écris welch- avec la terminaison de das, puis Hobby.' },
        ] },
        { cue: 'Demande quel livre Ada lit. Écris le groupe interrogatif, puis lesen et le sujet Ada.', sentence: '___ am liebsten?', gaps: [
          { answer: 'Welches Buch liest Ada', hint: 'Commence par le groupe neutre. Le verbe conjugué vient juste après, puis Ada.' },
        ] },
        { cue: 'Réponds à Wo wohnt Ada? en utilisant l’information du message.', sentence: 'Ada wohnt in ___.', gaps: [
          { answer: 'Solothurn', hint: 'Le nom de la ville suit wohne dans le message.' },
        ] },
      ],
    },
  },
  {
    id: 'vitrine',
    menuLabel: 'Enquête',
    titleDe: 'Die leere Vitrine',
    titleFr: 'Lire le début d’une enquête',
    image: `${illustrations}/vitrine.webp`,
    kursbuch: 'ex. 7–8 p. 66 et ex. 9–10 p. 67',
    arbeitsbuch: 'ex. 8 p. 56',
    objective: 'Tu émets une première idée à partir du titre et de l’image, puis tu retrouves les faits du récit avec des questions précises.',
    rule: {
      title: 'Passer d’une impression aux faits du récit',
      explanation: 'Avant de lire, regarde le titre et l’image pour faire une supposition. Après chaque paragraphe, note une personne, un lieu, un moment et une action si le texte les donne. Utilise ces notes pour répondre aux questions.',
      examples: [
        { label: 'Lire par étapes', rows: [
          { label: 'Avant de lire', cells: ['Titel: Ein Rätsel im Park.', 'Ich vermute, dass jemand etwas sucht.'] },
          { label: 'Dans le texte', cells: ['Um 16 Uhr findet Mira im Park ein Buch.'] },
          { label: 'Dans les notes', cells: ['Wann? Um 16 Uhr.', 'Wo? Im Park.', 'Wer? Mira.', 'Was? Ein Buch gefunden.'] },
        ], note: 'Une supposition aide à entrer dans le récit. Vérifie ensuite chaque information dans le paragraphe.' },
        { label: 'Wer, wen ou wem ?', rows: [
          { label: 'Qui fait l’action ?', cells: [{ text: 'Wer', tone: 'nominative' }, 'sieht Lio vor dem Kino? – Mina.'] },
          { label: 'Qui est vu ?', cells: [{ text: 'Wen', tone: 'accusative' }, 'sieht Mina vor dem Kino? – Lio.'] },
          { label: 'À qui ?', cells: [{ text: 'Wem', tone: 'dative' }, 'gehört das Buch? – Lio.'] },
        ], note: 'Wer demande le sujet, wen la personne qui est l’objet de l’action, et wem notamment la personne à qui appartient quelque chose.' },
      ],
      links: [{ label: 'Les mots interrogatifs', href: '/theorie/syntaxe/les-questions/' }],
    },
    exercise: {
      title: 'Le mystère de la clé du musée',
      instruction: 'Observe l’image, puis lis les trois paragraphes. Complète les notes et les questions.',
      supportImage: {
        src: `${illustrations}/vitrine-spur.webp`,
        alt: 'Une vitrine fermée en verre sur un socle de musée. À l’intérieur, un emplacement vide sur un tissu rouge.',
        caption: 'La vitrine au moment où la surveillante remarque l’emplacement vide.',
        width: 720,
        height: 480,
      },
      context: [
        { label: 'Das Rätsel um den alten Schlüssel', text: 'Um 14 Uhr sind Nora und Jaro im Stadtmuseum. Der alte Schlüssel gehört dem Museum und liegt noch im Glasschrank. Frau Berger hat heute Aufsicht.' },
        { label: 'Viertel nach zwei', text: 'Nora sieht Jaro mit einer kleinen Schachtel am Ausgang. Er geht zum Café. Nora weiss nicht, was in der Schachtel ist.' },
        { label: 'Halb drei', text: 'Frau Berger entdeckt einen leeren Platz im Glasschrank. Der alte Schlüssel ist weg. Sie meldet es der Museumsleiterin Frau Keller.' },
      ],
      items: [
        { cue: 'Observe le meuble de l’image. Écris le nom composé que le texte utilise pour cette vitrine.', sentence: 'Der ___ ist auf dem Bild leer.', gaps: [
          { answer: 'Glasschrank', hint: 'Le nom associe le matériau Glas et le mot « armoire ».' },
        ] },
        { cue: 'Le titre et la vitrine vide annoncent un mystère à résoudre. Termine l’hypothèse par le genre et son article.', sentence: 'Ich glaube, es ist ___.', gaps: [
          { answer: 'ein Krimi', variants: ['eine Krimigeschichte', 'eine Detektivgeschichte', 'ein Detektivroman', 'ein Kriminalroman'],
            hint: 'Un événement étrange et des indices annoncent un récit d’enquête.' },
        ] },
        { cue: 'Qui surveille le musée ? Donne le titre et le nom.', sentence: '___ hat heute Aufsicht.', gaps: [
          { answer: 'Frau Berger', hint: 'Cherche qui est responsable de l’Aufsicht dans le premier paragraphe.' },
        ] },
        { cue: 'À quelle heure la clé est-elle encore dans la vitrine ? Donne le chiffre indiqué.', sentence: 'Um ___ Uhr liegt der Schlüssel noch im Glasschrank.', gaps: [
          { answer: '14', hint: 'Relis la première phrase. Viertel nach zwei concerne ce que voit Nora ensuite.' },
        ] },
        { cue: 'Demande quelle personne Nora aperçoit. Nora est le sujet.', sentence: '___ sieht Nora am Ausgang?', gaps: [
          { answer: 'Wen', hint: 'Le mot interrogatif désigne la personne que Nora voit, à l’accusatif.' },
        ] },
        { cue: 'Cette fois, demande qui aperçoit Jaro. La réponse est Nora.', sentence: '___ sieht Jaro am Ausgang? – Nora.', gaps: [
          { answer: 'Wer', hint: 'Tu veux le sujet, la personne qui fait l’action de voir.' },
        ] },
        { cue: 'Demande à qui la clé appartient.', sentence: '___ gehört der Schlüssel? – Dem Stadtmuseum.', gaps: [
          { answer: 'Wem', hint: 'Avec gehören, le propriétaire est au datif.' },
        ] },
        { cue: 'À quel endroit Nora voit-elle Jaro ? Donne le groupe de lieu complet.', sentence: 'Nora sieht Jaro ___.', gaps: [
          { answer: 'am Ausgang', variants: ['beim Ausgang', 'an dem Ausgang'], hint: 'Ne confonds pas l’endroit où elle le voit et sa destination, le café.' },
        ] },
        { cue: 'Quel objet Jaro a-t-il avec lui ? Reprends le nom de l’objet.', sentence: 'Jaro hat eine ___ dabei.', gaps: [
          { answer: 'Schachtel', variants: ['kleine Schachtel'], hint: 'Relis comment Nora décrit ce que Jaro transporte.' },
        ] },
        { cue: 'Quel objet a disparu de la vitrine ?', sentence: 'Der ___ ist weg.', gaps: [
          { answer: 'Schlüssel', variants: ['alte Schlüssel'], hint: 'L’objet est cité dans le titre et dans le dernier paragraphe.' },
        ] },
        { cue: 'Que sait Nora du contenu de la boîte ? Complète le mot du récit.', sentence: 'Nora weiss ___, was in der Schachtel ist.', gaps: [
          { answer: 'nicht', variants: ['noch nicht'], hint: 'Nora a vu la boîte. Le texte indique que son contenu lui est inconnu.' },
        ] },
        { cue: 'Demande à quel moment l’emplacement vide est remarqué.', sentence: '___ entdeckt Frau Berger den leeren Platz? – Um halb drei.', gaps: [
          { answer: 'Wann', variants: ['Um wie viel Uhr', 'Um welche Uhrzeit'], hint: 'La réponse donne une heure.' },
        ] },
      ],
    },
  },
  {
    id: 'indizien',
    menuLabel: 'Indices',
    titleDe: 'Stimmt der Verdacht?',
    titleFr: 'Comparer les indices et formuler une hypothèse',
    image: `${illustrations}/indizien.webp`,
    kursbuch: 'ex. 11–13 p. 68 et ex. 14–15 p. 69',
    arbeitsbuch: 'ex. 9 p. 56, ex. 10–11 p. 57 et ex. 12 p. 58',
    objective: 'Tu compares des témoignages et des horaires pour distinguer ce qui est établi d’une explication possible.',
    rule: {
      title: 'Vérifier une hypothèse avec un autre indice',
      explanation: 'Relève ce que chaque personne a observé, puis compare les heures. Utilise Vielleicht ou Ich vermute, dass pour proposer une explication encore à vérifier. Pour justifier ta conclusion, cite un indice après weil. Avec dass et weil, le verbe conjugué va à la fin.',
      examples: [
        { label: 'Fait ou hypothèse ?', rows: [
          { label: 'Un fait observé', cells: ['Um 17 Uhr war die Tür offen.'] },
          { label: 'Une explication possible', cells: [{ text: 'Vielleicht', label: 'Hypothèse' }, 'hat jemand die Tür nicht geschlossen.'] },
          { label: 'La même hypothèse', cells: ['Ich vermute, dass jemand die Tür nicht', { text: 'geschlossen hat.', tone: 'verb', label: 'Auxiliaire à la fin' }] },
        ], note: 'La porte ouverte est un fait dans cet exemple. Pour savoir qui l’a laissée ouverte, il faut un autre indice.' },
        { label: 'Reconstituer l’ordre', rows: [
          { label: 'Le premier événement', cells: [{ text: '16.45 Uhr', tone: 'time' }, 'Lio verlässt das Kino.'] },
          { label: 'L’événement suivant', cells: [{ text: '17 Uhr', tone: 'time' }, 'Mina sieht die offene Tür.'] },
        ], note: 'Les heures disent ce qui se passe avant et après. Un événement ne suffit pas à expliquer l’autre.' },
      ],
      links: [
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
        { label: 'Donner une raison avec weil', href: '/theorie/syntaxe/weil/' },
      ],
    },
    exercise: {
      title: 'Trois documents pour résoudre l’affaire',
      instruction: 'Compare la note, le registre et le message. Complète les faits et les hypothèses.',
      context: [
        { label: 'Noras Notiz', text: '14.15 Uhr: Ich sehe Jaro mit einer Schachtel am Ausgang. Er geht zum Café. Ich habe den Schlüssel in der Schachtel nicht gesehen.' },
        { label: 'Eintrag im Museum', text: '14.20 Uhr: Ben nimmt den Schlüssel aus dem Glasschrank und bringt ihn für ein Foto ins Büro. Frau Keller hat es erlaubt. 14.45 Uhr: Der Schlüssel ist wieder im Glasschrank.' },
        { label: 'Nachricht von Jaro', text: 'In meiner Schachtel waren Kekse für meine Schwester. Ich habe sie von zu Hause mitgebracht.' },
      ],
      items: [
        { cue: 'À quelle heure Nora voit-elle Jaro ? Écris l’heure en chiffres.', sentence: 'Nora sieht Jaro um ___ Uhr. Ben nimmt den Schlüssel später.', gaps: [
          { answer: '14.15', variants: ['14:15'], hint: 'La note de Nora donne l’heure de sa rencontre avec Jaro.' },
        ] },
        { cue: 'Nora envisage une explication possible. Commence par un mot qui signifie « peut-être ».', sentence: '___ hat Jaro den Schlüssel in seiner Schachtel.', gaps: [
          { answer: 'Vielleicht', variants: ['Möglicherweise', 'Eventuell', 'Womöglich'], hint: 'Ce mot annonce quelque chose que Nora ne peut pas encore vérifier.' },
        ] },
        { cue: 'Complète le soupçon de Nora avec le participe de nehmen et son auxiliaire.', sentence: 'Nora vermutet, dass Jaro den Schlüssel ___.', gaps: [
          { answer: 'genommen hat', hint: 'Dans le groupe avec dass, l’auxiliaire vient après le participe.' },
        ] },
        { cue: 'Que contenait réellement la boîte, d’après Jaro ?', sentence: 'In der Schachtel waren ___.', gaps: [
          { answer: 'Kekse', variants: ['Plätzchen', 'Guetzli'], hint: 'Lis la réponse de Jaro. Ce sont des biscuits pour sa sœur.' },
        ] },
        { cue: 'Dans quel but Ben emporte-t-il la clé ? Écris « une photo » avec son article.', sentence: 'Ben bringt den Schlüssel für ___ ins Büro.', gaps: [
          { answer: 'ein Foto', variants: ['ein Photo', 'eine Aufnahme'], hint: 'L’inscription du musée donne la raison après für.' },
        ] },
        { cue: 'Reprends le registre avec dass. Conjugue bringen au passé composé.', sentence: 'Im Eintrag steht, dass Ben den Schlüssel ins Büro ___.', gaps: [
          { answer: 'gebracht hat', hint: 'Écris le participe de bringen, puis l’auxiliaire haben avec Ben.' },
        ] },
        { cue: 'Quel prénom le registre associe-t-il au déplacement de la clé ?', sentence: 'Um 14.20 Uhr bringt ___ den Schlüssel ins Büro.', gaps: [
          { answer: 'Ben', hint: 'Cherche qui agit après le départ de Jaro.' },
        ] },
        { cue: 'Compare les heures. Explique où la clé se trouvait encore à 14 h 15, avec noch, im Glasschrank et sein au prétérit.', sentence: 'Jaro hatte den Schlüssel um 14.15 Uhr nicht in seiner Schachtel, weil der Schlüssel ___.', gaps: [
          { answer: 'noch im Glasschrank war', variants: ['noch in dem Glasschrank war'], hint: 'Ben sort la clé à 14 h 20. Après weil, place war à la fin.' },
        ] },
        { cue: 'Où retrouve-t-on la clé à 14 h 45 ? Écris le groupe de lieu.', sentence: 'Um 14.45 Uhr ist der Schlüssel wieder ___.', gaps: [
          { answer: 'im Glasschrank', variants: ['in dem Glasschrank', 'in der Vitrine'], hint: 'Le registre mentionne son retour à l’endroit d’où Ben l’a prise.' },
        ] },
        { cue: 'De quoi Ben dispose-t-il avant de déplacer la clé ? Reprends l’idée de ce que lui a donné Mme Keller.', sentence: 'Ben hat die ___ von Frau Keller.', gaps: [
          { answer: 'Erlaubnis', variants: ['Genehmigung', 'Zustimmung'], hint: 'Dans le registre, Frau Keller hat es erlaubt signifie qu’elle a donné son accord.' },
        ] },
        { cue: 'Le registre montre que Nora s’était trompée sur Jaro. Complète l’expression du chapitre.', sentence: 'Nora hatte einen falschen ___.', gaps: [
          { answer: 'Verdacht', hint: 'Le nom signifie ici « soupçon ».' },
        ] },
        { cue: 'Donne un avis sur cette lecture avec un adjectif qui veut dire « palpitant ».', sentence: 'Die Geschichte ist ___, weil man die Lösung erst am Schluss erfährt.', gaps: [
          { answer: 'spannend', variants: ['fesselnd', 'aufregend'], hint: 'Le mot indique que le suspense donne envie de lire jusqu’à la fin.' },
        ] },
      ],
    },
  },
  {
    id: 'kurznachrichten',
    menuLabel: 'Messages',
    titleDe: 'Hab vor der Bibliothek gewartet',
    titleFr: 'Retrouver les mots omis dans un chat',
    image: `${illustrations}/kurznachrichten.webp`,
    kursbuch: 'ex. 16a p. 70',
    arbeitsbuch: 'ex. 13 p. 58',
    objective: 'Tu identifies qui écrit chaque message et tu rétablis le sujet ou la forme complète du verbe.',
    rule: {
      title: 'Lire une phrase abrégée dans un chat',
      explanation: 'Dans un message familier, le sujet peut manquer. Pour le retrouver, repère qui parle et observe le verbe. Dans les messages de cet exercice, l’auteur parle de lui-même et le sujet manquant est ich. La forme abrégée hab s’écrit habe dans la phrase complète.',
      table: {
        caption: 'Trois messages et leurs formes complètes',
        columns: ['Dans le chat', 'Dans la phrase complète'],
        rows: [
          ['Hab im Park gewartet.', 'Ich habe im Park gewartet.'],
          ['War im Zug.', 'Ich war im Zug.'],
          ['Bin gleich da.', 'Ich bin gleich da.'],
        ],
      },
      examples: [{
        rows: [
          { label: 'Le message de Mina', cells: ['Konnte nicht schreiben.'] },
          { label: 'La phrase rétablie', cells: [{ text: 'Ich', label: 'Mina parle d’elle-même', tone: 'nominative' },
            { text: 'konnte', tone: 'verb' }, 'nicht schreiben.'] },
        ],
        note: 'Quand tu résumes ce message, change de personne. Tu peux dire Mina konnte nicht schreiben.',
      }],
    },
    exercise: {
      title: 'Un rendez-vous manqué à la bibliothèque',
      instruction: 'Lis qui écrit chaque message. Complète les phrases dans leur forme entière.',
      context: [
        { label: 'Eda · 16.10 Uhr', text: 'Hab vor der Bibliothek gewartet. Wo warst du?' },
        { label: 'Kian · 16.14 Uhr', text: 'Sorry, konnte nicht kommen. Hatte einen Termin. Musste vorher meine Schwester abholen.' },
        { label: 'Eda · 16.15 Uhr', text: 'Hab dir eine Nachricht geschickt. Hast du sie gesehen?' },
        { label: 'Kian · 16.16 Uhr', text: 'Nee, mein Handy war kaputt. Konnte dir nicht schreiben. Bin jetzt zu Hause.' },
      ],
      items: [
        { cue: 'Qui écrit le premier message ?', sentence: '___ schreibt die erste Nachricht.', gaps: [
          { answer: 'Eda', hint: 'Le prénom de l’auteur est donné avec l’heure.' },
        ] },
        { cue: 'Réécris le début du premier message d’Eda. Donne le sujet et la forme entière du verbe.', sentence: '___ vor der Bibliothek gewartet.', gaps: [
          { answer: 'Ich habe', hint: 'Eda parle d’elle-même. Remets ich devant la forme longue de hab.' },
        ] },
        { cue: 'Réécris le début de Hatte einen Termin. Donne le sujet et le verbe.', sentence: '___ einen Termin.', gaps: [
          { answer: 'Ich hatte', hint: 'Kian explique ce qu’il avait. Remets le pronom de la première personne devant hatte.' },
        ] },
        { cue: 'Réécris le début de Musste vorher meine Schwester abholen. Donne le sujet et le verbe.', sentence: '___ vorher meine Schwester abholen.', gaps: [
          { answer: 'Ich musste', hint: 'Kian raconte ce qu’il a dû faire.' },
        ] },
        { cue: 'Eda explique ce que Kian devait faire. Qui devait-il aller chercher ?', sentence: 'Kian musste seine ___ abholen.', gaps: [
          { answer: 'Schwester', hint: 'Relis le dernier groupe du message de 16.14 Uhr.' },
        ] },
        { cue: 'Réécris le début du deuxième message d’Eda. Donne le sujet et la forme entière du verbe.', sentence: '___ dir eine Nachricht geschickt.', gaps: [
          { answer: 'Ich habe', hint: 'Eda indique qu’elle a envoyé le message. Développe hab comme dans le premier message.' },
        ] },
        { cue: 'Quel appareil empêchait Kian de répondre ?', sentence: 'Sein ___ war kaputt.', gaps: [
          { answer: 'Handy', variants: ['Smartphone', 'Mobiltelefon'], hint: 'Kian donne la raison dans son dernier message.' },
        ] },
        { cue: 'Rétablis le début de Konnte dir nicht schreiben.', sentence: '___ dir nicht schreiben.', gaps: [
          { answer: 'Ich konnte', hint: 'Garde konnte et ajoute le pronom de Kian quand il parle de lui-même.' },
        ] },
        { cue: 'Rétablis le début de Bin jetzt zu Hause.', sentence: '___ jetzt zu Hause.', gaps: [
          { answer: 'Ich bin', hint: 'Il manque le sujet devant bin.' },
        ] },
        { cue: 'Dans la dernière réponse, remplace le familier Nee par la forme standard.', sentence: '___, mein Handy war kaputt.', gaps: [
          { answer: 'Nein', hint: 'Kian répond négativement à la question Hast du sie gesehen?' },
        ] },
      ],
    },
  },
  {
    id: 'modalverben',
    menuLabel: 'Modaux',
    titleDe: 'Was war gestern los?',
    titleFr: 'Expliquer un empêchement au passé',
    image: `${illustrations}/modalverben.webp`,
    kursbuch: 'ex. 16b–d p. 70–71',
    arbeitsbuch: 'ex. 14 p. 58–59 et ex. 15–16 p. 59',
    objective: 'Tu choisis le verbe qui exprime une possibilité, une permission, une obligation, une consigne ou une envie, puis tu le conjugues au prétérit.',
    rule: {
      title: 'Choisir le bon modal et raconter au passé',
      explanation: 'Choisis le modal qui correspond à la situation. Une panne de bus peut t’empêcher de venir. Un règlement te dit si tu en as le droit. Accorde ensuite le modal au prétérit avec le sujet. Dans une phrase simple, il occupe la deuxième position et l’infinitif va à la fin.',
      table: {
        caption: 'Le prétérit des cinq modaux avec ich, er et sie',
        columns: ['Sens', 'Infinitif → prétérit'],
        rows: [
          [{ text: 'Une possibilité', lang: 'fr' }, { text: 'können → konnte', tone: 'verb' }],
          [{ text: 'Une permission', lang: 'fr' }, { text: 'dürfen → durfte', tone: 'verb' }],
          [{ text: 'Une obligation', lang: 'fr' }, { text: 'müssen → musste', tone: 'verb' }],
          [{ text: 'Une consigne reçue', lang: 'fr' }, { text: 'sollen → sollte', tone: 'verb' }],
          [{ text: 'Une envie', lang: 'fr' }, { text: 'wollen → wollte', tone: 'verb' }],
        ],
      },
      examples: [
        { label: 'Comprendre le sens', rows: [
          { label: 'Impossible', cells: ['Ich', { text: 'konnte', tone: 'verb' }, 'nicht', { text: 'kommen.', tone: 'tail' }, 'Mein Bus ist nicht gefahren.'] },
          { label: 'Interdit', cells: ['Ich', { text: 'durfte', tone: 'verb' }, 'nicht', { text: 'bleiben.', tone: 'tail' }, 'Die Bibliothek war schon zu.'] },
          { label: 'Facultatif', cells: ['Ich', { text: 'musste', tone: 'verb' }, 'nicht', { text: 'warten.', tone: 'tail' }, 'Ich konnte sofort gehen.'] },
        ], note: 'Dans le troisième exemple, musste nicht veut dire que tu pouvais partir tout de suite.' },
        { label: 'Choisir la terminaison', rows: [
          { label: 'ich, er, sie au singulier', cells: [{ text: 'konnte', tone: 'verb' }] },
          { label: 'du', cells: [{ text: 'konntest', tone: 'verb' }] },
          { label: 'wir, sie au pluriel', cells: [{ text: 'konnten', tone: 'verb' }] },
          { label: 'ihr', cells: [{ text: 'konntet', tone: 'verb' }] },
        ], note: 'Können, dürfen et müssen perdent leur tréma au prétérit. Pour raconter où quelqu’un était ou ce qu’il avait, utilise par exemple ich war, wir waren, ich hatte et wir hatten.' },
      ],
      links: [{ label: 'Conjuguer au prétérit', href: '/theorie/conjugaison/preterit/' }],
    },
    exercise: {
      title: 'Pourquoi le rendez-vous a-t-il changé ?',
      instruction: 'Lis chaque situation. Complète avec les formes du prétérit.',
      items: [
        { cue: 'Venir était impossible, car le bus n’a pas circulé.', sentence: 'Ich ___ nicht kommen. Mein Bus ist nicht gefahren.', gaps: [
          { answer: 'konnte', hint: 'Pour dire « je ne pouvais pas venir », utilise können au prétérit.' },
        ] },
        { cue: 'L’enseignante lui avait donné une consigne. Utilise sollen.', sentence: 'Ich ___ die Bücher zurückbringen. Das war der Auftrag meiner Lehrerin.', gaps: [
          { answer: 'sollte', hint: 'Le prétérit de sollen avec ich se termine en -te.' },
        ] },
        { cue: 'Jaro avait la permission de rester après 18 h.', sentence: 'Jaro ___ nach 18 Uhr in der Bibliothek bleiben. Die Leiterin hat es erlaubt.', gaps: [
          { answer: 'durfte', hint: 'Pour une permission, choisis dürfen. Au prétérit, le tréma disparaît.' },
        ] },
        { cue: 'Il n’y avait pas d’obligation de se lever tôt.', sentence: 'Gestern ___ wir nicht früh aufstehen. Es war schulfrei.', gaps: [
          { answer: 'mussten', hint: 'Utilise müssen avec wir. Mussten nicht veut dire « nous n’étions pas obligés ».' },
        ] },
        { cue: 'Le départ du train les obligeait à se presser.', sentence: 'Wir ___ sofort zum Bahnhof gehen. Unser Zug fuhr um acht Uhr.', gaps: [
          { answer: 'mussten', hint: 'Le groupe devait partir immédiatement. Le modal prend la terminaison de wir.' },
        ] },
        { cue: 'Une personne voulait aller au cinéma. Sa maladie l’en a empêchée.', sentence: 'Ich ___ ins Kino gehen, aber ich ___ nicht. Ich war krank.', gaps: [
          { answer: 'wollte', hint: 'L’envie d’y aller s’exprime avec wollen.' },
          { answer: 'konnte', hint: 'La maladie rendait la sortie impossible. Utilise können au prétérit.' },
        ] },
        { cue: 'L’usage du téléphone t’était interdit.', sentence: 'Du ___ das Handy nicht benutzen. Das war verboten.', gaps: [
          { answer: 'durftest', hint: 'Utilise dürfen sans tréma et avec la terminaison -test pour du.' },
        ] },
        { cue: 'Vous n’aviez pas la possibilité d’envoyer des messages. Écris le modal conjugué et le pronom ihr.', sentence: 'Gestern ___ keine Nachrichten schicken. Das WLAN war kaputt.', gaps: [
          { answer: 'konntet ihr', hint: 'Gestern est en première position. Le modal conjugué vient ensuite, puis ihr.' },
        ] },
        { cue: 'Les deux personnes avaient mal à la tête et elles étaient à la maison. Conjugue haben et sein.', sentence: 'Die beiden ___ Kopfschmerzen und ___ zu Hause.', gaps: [
          { answer: 'hatten', hint: 'Pour « avoir mal à la tête », conjugue haben au pluriel.' },
          { answer: 'waren', hint: 'Pour dire où se trouvaient les deux personnes, conjugue sein au pluriel.' },
        ] },
        { cue: 'Vous aviez reçu la consigne de rapporter les livres. Emploie sollen et zurückbringen.', sentence: 'Ihr ___ die Bücher nach dem Unterricht ___.', gaps: [
          { answer: 'solltet', hint: 'Avec ihr au prétérit, la terminaison est -tet.' },
          { answer: 'zurückbringen', hint: 'Après un modal, l’action vient à la fin à l’infinitif, en gardant zurück- soudé à bringen.' },
        ] },
        { cue: 'Les élèves avaient envie de lire les bandes dessinées.', sentence: 'Die Schüler ___ die Comics lesen.', gaps: [
          { answer: 'wollten', hint: 'Utilise wollen au prétérit avec un sujet pluriel.' },
        ] },
        { cue: 'Lina n’était pas à l’entraînement. Elle avait un rendez-vous.', sentence: 'Lina ___ nicht im Training. Sie ___ einen Termin.', gaps: [
          { answer: 'war', hint: 'Pour indiquer où Lina était, conjugue sein avec sie au singulier.' },
          { answer: 'hatte', hint: 'Pour dire qu’elle avait un rendez-vous, conjugue haben avec sie au singulier.' },
        ] },
      ],
    },
  },
  {
    id: 'entschuldigung',
    menuLabel: 'Excuses',
    titleDe: 'Es tut mir leid',
    titleFr: 'S’excuser et proposer une suite',
    image: `${illustrations}/entschuldigung.webp`,
    kursbuch: 'ex. 17 p. 71',
    arbeitsbuch: 'ex. 17 p. 59',
    objective: 'Tu reconnais et complètes les trois étapes d’un message d’excuses adressé à un camarade.',
    rule: {
      title: 'Dire ce qui s’est passé et proposer une suite',
      explanation: 'Commence par une formule courte comme Es tut mir leid. Explique ensuite ce qui s’est passé, avec weil si tu donnes une raison. Termine en disant ce que tu vas faire ou en proposant un autre rendez-vous.',
      examples: [{
        label: 'Les trois étapes', rows: [
          { label: '1. S’excuser', cells: ['Es tut mir leid.'] },
          { label: '2. Donner la raison', cells: ['Ich konnte nicht kommen, weil der Zug nicht', { text: 'gefahren ist.', tone: 'verb', label: 'Auxiliaire à la fin' }] },
          { label: '3. Proposer une suite', cells: ['Können wir uns morgen treffen?'] },
        ],
        note: 'À un camarade, tu peux aussi dire Entschuldige bitte ou Ich möchte mich bei dir entschuldigen.',
      }, {
        label: 'Préciser avec dass', rows: [
          { label: 'Avec un modal', cells: ['Entschuldige bitte, dass ich nicht', { text: 'kommen', tone: 'tail', label: 'Infinitif' },
            { text: 'konnte.', tone: 'verb', label: 'Modal conjugué à la fin' }] },
        ],
        note: 'Après Entschuldige bitte, dass, précise pourquoi tu t’excuses. Place le modal conjugué après l’infinitif, tout à la fin.',
      }],
      links: [
        { label: 'Donner une raison avec weil', href: '/theorie/syntaxe/weil/' },
        { label: 'Les phrases avec dass', href: '/theorie/syntaxe/dass/' },
      ],
    },
    exercise: {
      title: 'Deux messages pour rattraper le coup',
      instruction: 'Lis les situations et complète les formules d’excuses, la raison et la proposition.',
      context: [
        { label: 'Nora an Jaro', text: 'Nora hat Jaro verdächtigt. Jetzt weiss sie, was mit dem Schlüssel passiert ist. Sie will sich entschuldigen und morgen in der Pause mit ihm reden.' },
        { label: 'Mina an Lio', text: 'Mina konnte Lio sein Buch heute nicht zurückbringen. Der Bus kam nicht. Sie will ihm das Buch morgen mitbringen.' },
      ],
      items: [
        { cue: 'Nora commence par une salutation qui veut dire « Cher Jaro ».', sentence: '___ Jaro,', gaps: [
          { answer: 'Lieber', hint: 'À un garçon, fais précéder son prénom de la forme masculine de lieb.' },
        ] },
        { cue: 'Nora tutoie Jaro et lui dit « Excuse-moi, s’il te plaît ». Utilise entschuldigen.', sentence: '___ bitte.', gaps: [
          { answer: 'Entschuldige', variants: ['Entschuldige mich'], hint: 'Utilise la forme de la demande à une seule personne avec du.' },
        ] },
        { cue: 'Complète « Je voudrais m’excuser auprès de toi ». Écris le pronom à la forme utilisée après bei.', sentence: 'Ich möchte mich bei ___ entschuldigen.', gaps: [
          { answer: 'dir', hint: 'Bei demande le datif. Avec du, on emploie dir.' },
        ] },
        { cue: 'Retrouve le verbe de la formule « Je suis désolé·e ».', sentence: 'Es ___ mir leid.', gaps: [
          { answer: 'tut', hint: 'L’expression s’écrit avec le verbe tun, conjugué avec es.' },
        ] },
        { cue: 'Nora reconnaît qu’elle a soupçonné Jaro à tort. Complète « un faux soupçon ».', sentence: 'Ich hatte einen falschen ___.', gaps: [
          { answer: 'Verdacht', hint: 'Reprends le nom employé à la fin de l’enquête du musée.' },
        ] },
        { cue: 'Nora propose de parler à Jaro pendant la pause.', sentence: 'Ich möchte morgen in der Pause mit dir ___.', gaps: [
          { answer: 'reden', variants: ['sprechen'], hint: 'Après möchte, le verbe qui signifie « parler » reste à l’infinitif.' },
        ] },
        { cue: 'Quel contretemps Mina peut-elle citer ? Remets dans l’ordre les mots kam, nicht et der Bus.', sentence: 'Ich konnte das Buch nicht zurückbringen, weil ___.', gaps: [
          { answer: 'der Bus nicht kam', hint: 'Après weil, commence par le sujet puis place le verbe conjugué à la fin.' },
        ] },
        { cue: 'Mina propose d’apporter le livre demain. Complète mitbringen après Morgen.', sentence: 'Morgen ___ ich dein Buch mit.', gaps: [
          { answer: 'bringe', hint: 'Morgen ouvre la phrase. Le verbe conjugué vient ensuite, et mit reste à la fin.' },
        ] },
        { cue: 'Pour s’excuser, Mina dit qu’elle n’a pas pu rendre le livre. Ordonne konnte, nicht et zurückbringen.', sentence: 'Entschuldige bitte, dass ich das Buch ___.', gaps: [
          { answer: 'nicht zurückbringen konnte', hint: 'Après dass, l’infinitif se place avant le modal conjugué, qui termine la phrase.' },
        ] },
        { cue: 'Complète la formule finale « À bientôt ».', sentence: 'Bis ___! Mina', gaps: [
          { answer: 'bald', hint: 'Cherche le mot allemand qui signifie « bientôt ».' },
        ] },
        { cue: 'Dans une autre situation, tu veux reconnaître que tu as fait une grosse erreur. Quel est le nom ?', sentence: 'Ich habe einen grossen ___ gemacht.', gaps: [
          { answer: 'Fehler', hint: 'L’expression einen Fehler machen signifie « faire une erreur ».' },
        ] },
      ],
    },
  },
];
